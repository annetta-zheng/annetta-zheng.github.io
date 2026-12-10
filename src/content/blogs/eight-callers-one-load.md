---
title: "Eight callers said yes to one load"
date: 2026-12-09
teaser: "What happens behind the yes: negotiation as state, one winner from a partial unique index, a commit path where every crash has an owner, and alarms that must read zero."
summary: "A sales call mixes fast reads, rounds under a limit the model never sees, and one write that cannot be taken back. One winner from a partial unique index, a commit path where every crash leaves exactly one owner, an unclear reply sent to a person instead of retried, and alarms that must read zero."
draft: false
---

The [previous post](/blogs/voice-agent-harness/) was about the conversation: how a caller's words become values the engine can trust, and why the model only proposes. This one is about what the engine does with them. Where the state lives, who wins when two callers want the same thing, how a booking survives a crash, and how anyone can tell afterwards that it did.

## Three kinds of work on one call

A sales call is not one kind of work. It mixes three, and they want opposite things from the system.

| | Query | Negotiation | Booking |
|---|---|---|---|
| The caller | Asks what is available, where, when, for how much | Counters the price, often while still asking questions | Says yes |
| The engine | Reads the backend and returns only the fields the caller may hear | Judges the offer against a limit the model never sees, and records the round | Takes the hold, sends the commit once, records the outcome |
| Writes | None | One small write per round | One write that cannot be taken back |
| What matters most | Latency, and what may be disclosed to whom | The limit stays hidden, rounds are bounded, a misheard number costs nothing | One winner, at most one send, proof of the yes |
| Database cost | One read, often from cache | One transaction, no outside call | Three short transactions around one outside call |

A query has to be fast and careful about disclosure. A booking has to be slow enough to be right. Negotiation sits between them.

## Negotiation is state, not a phase

Callers do not wait for a negotiation stage. They counter while they are still asking: "what does it pay, can you do twenty-four hundred, where does it pick up?"

So negotiation is not a phase of the conversation. It is state that belongs to one caller and one item.

- **A counter can arrive on any turn** after the item was pitched, and a question in the middle of a negotiation resets nothing.
- **The model never computes a price.** It passes the caller's words. The engine reads them into an amount, and its strategy answers: accept, counter at a given number, hold, or final offer. The line to say comes back with the answer.
- **The limit is a column the agent's view is built without.** It is never in the model's context, in a tool result, in the journal or on a rep's dashboard. A constraint refuses any offer or agreement beyond it.
- **Each round is a row keyed by the tool call,** so a redelivered call cannot use a round twice. The cap is a constraint, and there is one negotiation per caller and item across calls, so hanging up and calling back starts nothing over.
- **Every offer carries a quote version.** A booking must reference the agreed price and that version, so a yes to an old number books nothing.

A round is judged from state already in the database. Negotiation makes no call to the system of record, which keeps each round to one transaction and one model round trip. And a booking attempted without an agreed price is refused by a foreign key, not by a line in the prompt.

## The race for one item

Several callers are negotiating on the same item. Two say yes within the same second.

```mermaid
sequenceDiagram
  participant A as Caller A's call
  participant B as Caller B's call
  participant DB as PostgreSQL
  A->>DB: insert hold for item X
  B->>DB: insert hold for item X
  Note over DB: holds_one_active_per_item<br/>B's insert waits for A's transaction
  DB-->>A: commit: A holds X
  DB-->>B: unique violation
  Note over B: item_taken<br/>offer the next matching item
```

The database picks the winner, not the application. A partial unique index admits one active hold per item, where active means `held`, `committed` or `unknown`. The first transaction to commit wins. Every other insert waits for it, then fails with a unique violation. The loser's call hears that the item was just taken and is offered the next one. Nothing was sent anywhere on the loser's behalf.

The state is the lock. There is no lock lifetime to manage and no orphaned lock after a crash. What it gives up is fairness: there is no queue among callers, and the loser pays for a failed insert.

The hold is taken at the caller's yes to the read-back, not when the item is first pitched. Holding at the pitch would let one silent caller freeze inventory. The cost is that a caller can negotiate the whole way and still lose the item at the last step. Search leaves held items out, so nobody is pitched something already claimed.

The chaos suite has this as its first fixture: 8 callers, 1 booked, 7 told it is gone, and 1 booking in the system of record. The race test pushes it further with real concurrent sessions that start at the same instant. With 24 callers: 1 won, 23 were refused, 1 active hold. The same script delivers one tool call 24 times at once; the handler runs once and the other 23 deliveries find the ledger row.

Test calls get their own lane. A dry-run hold excludes other dry-run holds and never blocks a live one, so testing cannot take real inventory out of play.

## The commit path, crash point by crash point

The commit is the one step that cannot be taken back, and it goes over the network to a system the harness does not own. A slow outside system must not hold a database connection or a row lock, so the commit is split into three short transactions, with the network call outside all of them:

1. **T1** writes the ledger row and the hold, with a send counter at 0.
2. A fresh read checks that the item is still there and unchanged. If not, the hold is released and the caller is told.
3. **T2** moves the send counter from 0 to 1 with a conditional update, before anything is sent. It can succeed only once.
4. The commit is sent, bounded by a timeout.
5. **T3** records the outcome: `committed` with the reference, `released` if the system of record refused, or `unknown` if no clear answer came back.

The point of the split is that a crash anywhere leaves a state with exactly one owner.

| Crash after | What is left | Who picks it up | Result |
|---|---|---|---|
| T1 | Hold taken, nothing sent | A sweeper, after the hold times out | Released. The item is free again |
| T2 | Send recorded, maybe not sent | The reconciler | A fresh read finds the booking under this call: `committed`. Anything else: `unknown`, to a person |
| The send | Sent, reply lost | The reconciler | Same as above |
| T3 | Outcome stored, agent not told | The platform redelivers the tool call | The ledger returns the stored reply |

The rule that matters most is in the second and third rows. Once the counter says the commit may have gone out, nothing sends it again. The system of record may have no idempotency key and no way to cancel, so a retry that books twice has nothing to undo it. If it does take a key, the harness passes one and still does not rely on it.

The hold, as a state machine:

```mermaid
stateDiagram-v2
  [*] --> held: the caller's yes to the read-back
  held --> released: never sent
  held --> committed: the system of record booked it
  held --> released: the system of record refused
  held --> unknown: no clear reply
  unknown --> committed: the reconciler finds the booking
  unknown --> released: a person resolves it
  committed --> [*]
  released --> [*]
```

A hold that was sent never goes back to `held`, and no timer ever releases it. Only an explicit refusal from the system of record, or a person, can. A redelivery that arrives while the commit is in flight is answered `in_progress` and sends nothing.

## Two kinds of side effect

The booking is not the only thing a call sends. There is a confirmation message afterwards, and a one-time code before anything starts. They get opposite treatment.

| Effect | Delivery | Why |
|---|---|---|
| The booking | At most once, recorded before it is sent. An unclear outcome goes to a person | A duplicate cannot be undone |
| A confirmation or notice | At least once, through an outbox row written in the same transaction as the decision. One row per business fact, and that fact is also the provider's idempotency key | The decision and the intent to notify cannot come apart. A duplicate is harmless when its key is the fact |
| A one-time code | Sent right away, never queued, stored only as a keyed hash | A queued code is a secret at rest. The caller is waiting, so "sent" has to be true, or the agent says it failed |

Outside production, every message goes through an allowlist per environment, checked before a code even exists. An empty list means nobody, so a test run cannot message a real person.

## Every stuck state has one owner

Calls end badly all the time: the caller hangs up mid-commit, the platform never reports the end, a worker dies. The rule is that every state that is not final has exactly one owner. The sweeper owns holds that were never sent. The reconciler owns holds that were. Close-out owns calls.

With two owners, a recovery path can race the request path. The price of one owner is speed: an abandoned hold blocks its item until the next sweep.

Ending a call is one function. It writes the outcome, the exit reason, the failure flag and any work for a person, and the sweeper runs it for a call whose end was never reported. Outcomes written in five places are written wrong in at least one.

Outside failures get the same plainness. Reads are retried inside a budget. A malformed reply is withheld, never spoken. A breaker counts failed operations, not attempts. The commit is never retried. During an outage the call goes to a person, because speaking half a record is worse than saying "let me get someone".

## How anyone can tell it held

Every tool call writes its state change and an event in the same transaction, into a journal that cannot be updated or deleted. Every number on a dashboard is a SQL view over that journal, so it can be traced back to rows and cannot drift from the audit trail. An exporter sends only committed facts out as OpenTelemetry, so a slow collector never slows a call.

The alarms are three views that must be empty: `audit_gaps`, `work_gaps`, `stale_holds`. A number that must be zero needs no baseline and no threshold tuning.

Every call is marked live or test, and every hold live or dry-run, and reports split on both. A dry-run booking in a conversion rate is a lie.

After every chaos fixture, the same invariants run over the whole tenant: the three alarm views are empty, the journal has no hole and folds back into the current rows, no hidden field appears in any reply or message, no offer crossed its limit, and the system of record holds at most one booking per item. The suite runs 35 fixtures. The harness is judged on outcomes the database can prove, not on the model's wording.

## What it does not promise

- **No lock on the system of record.** The hold stops two calls through the harness from taking one item. Someone working directly in the system of record can still take it. The fresh read narrows that window and does not close it.
- **No exactly-once across systems.** At most once, then reconciliation. An `unknown` is a real outcome, and it costs a person a look.
- **The agent never cancels.** There may be no cancel to call, and a spoken "cancel that" is the easiest request to fake. A change after the booking is a callback from a person.
- **Probing across identities is bounded, not prevented.** One verified caller cannot learn the limit. Several colluding callers each get their own rounds, but each one has to pass the registry and control its own contact.

## Why the rules live in the database

Every rule in this post is in the schema: the unique index, the send counter that can only go from 0 to 1, the foreign key from a booking to an agreed price, the constraint on the limit, the views that must be empty. Each rule has a statement the database must accept and one it must refuse.

The database is the one component every call shares and no model can talk around. Two calls cannot see each other's context, but they both hit the same index.
