---
title: "Why a voice agent needs its own harness"
date: 2026-12-08
teaser: "What a caller says is a claim, not a value. Four ways a phone call differs from a chat, the design that follows from each, and why the model talks but does not decide."
summary: "What a caller says is a claim, not a value. There is no screen to confirm on, tool calls time out and arrive twice, and silence sounds like a dropped line. Four ways a phone call differs from a chat, the design that follows from each, and what a plain ReAct loop gets wrong when the actions move money or inventory."
draft: false
---

The agent in this post works a sales call end to end. It verifies the caller, finds something to sell, negotiates under a limit the caller never sees, and books it. The booking is real and cannot be taken back.

A chat agent doing the same job can lean on the screen. The customer types the number, sees the price, clicks the button, and the typed field is what they meant. A voice agent has none of that. Four things are different on a phone call, and almost every decision in the harness follows from one of them.

This post is about the conversation side: how the caller's words become something the engine will act on, and what the model is allowed to do along the way. What the engine does after the caller says yes is in [the next post](/blogs/eight-callers-one-load/).

## 1. What was heard is a claim, not a value

"Two fifty" is 250 dollars, or 2.50 a mile. "Nine oh double-seven" is a number only after someone has turned the words into digits. An email address can be wrong by one letter and still sound right when it is read back.

So nothing the caller says goes into the system as a value. It goes in as words, and the engine decides what they can mean.

The model's job is to pass the caller's words through, as said: `"twenty one fifty"`, `"nine nine oh, double zero, one"`. A reader in the engine turns them into values. There is one reader per kind of input: digits, amounts, dates, emails, names, and yes or no. Each one returns every plausible reading, never a best guess.

I gave up the model's tolerance for odd phrasing to get this. A few more questions get asked than if the model had been trusted to parse. What I get back is that the same words always produce the same reading, and every reader can be unit tested without a model in the loop.

A heard value moves through a few states, and each step is a row in the database:

```mermaid
stateDiagram-v2
  [*] --> resolved: one plausible reading
  [*] --> ambiguous: none, several, or low confidence
  ambiguous --> [*]: one question, then a new heard value
  resolved --> read_back: said back to the caller
  read_back --> confirmed: the caller says yes
```

A few rules come out of this.

- **Ambiguous costs nothing.** An amount with two readings gets one question back. No negotiation round is used and nothing is agreed.
- **Implausible is ambiguous.** "Two fifty" against a 2,000 offer over 800 miles has one plausible reading: 2.50 a mile. On a short run, both readings survive, so the agent asks. An offer far outside what the item could cost is not a low offer to accept. It is probably a misheard number.
- **Low confidence is a question, then a person.** Audio below the confidence floor gets a re-ask, up to a limit. After that the call goes to a human. A mumbled yes books nothing.
- **A used value cannot be withdrawn.** Once a round or a booking rests on a heard value, the database refuses to take it back. A correction is a new value.

## 2. There is no screen

On a phone call the caller cannot look a form over before submitting it. Confirmation has to be spoken: read the terms back, hear the yes, and keep the words.

The harness treats that yes as evidence, not as a flag. The database accepts a confirmation only with the text that was read back, the caller's own words, and a time that is not before the read-back. The booking itself can only be inserted against a confirmed value from the same call. "The agent thought the caller agreed" is not something that can book anything.

It also refuses a yes that arrives faster than the terms could have been said. If the model calls the booking tool a second after the price was agreed, the read-back has not happened yet, whatever the transcript says. The tool returns `needs_confirmation`, and the agent reads the terms back.

Two smaller decisions come from the same place.

- **The engine writes the spoken form.** Digits one by one, money in whole units, times with the zone's name. The model does not rephrase numbers, because a number the model rephrases is a number it can change.
- **Times carry a zone.** "9 AM" on the phone means the caller's 9 AM. "Tomorrow at nine" is resolved in the caller's zone, or the item's, and said back as a full date with the zone's name.

No screen also means no login. Who is calling has to be established by voice too, and the order is fixed: a registry check that the caller may operate, a one-time code sent to the contact already on file, the caller reads it back, and only then is anything about an item said. A new caller can give an email by voice. It is read back letter by letter, marked as self-asserted, and sent to a person for vetting. Verification lasts for one call and is not remembered.

That costs about a minute on every call. The item data and the limit are worth more to a stranger than a minute is to a real customer.

## 3. The call is live

A phone call does not wait while things go wrong, and the platform does not either.

- **Tool calls arrive twice.** A call that times out is sent again. Every tool call goes through a ledger first, so a repeat gets the stored reply back and changes nothing twice.
- **Callers hang up and call back.** The negotiation belongs to the caller and the item, not to the call, so calling back to start the rounds over finds them already used.
- **Two callers say yes at once.** Only one gets the booking.
- **Replies get lost.** If the booking went out and no clear answer came back, it is never sent again.

None of these is settled in the conversation. They are settled in the database, and they are most of [the next post](/blogs/eight-callers-one-load/). Each one has a named test fixture, so a regression shows up as a failing line and not as a story someone tells after a bad call.

## 4. Silence is a failure

A second of dead air sounds like a dropped line, and on a sales call a caller who is kept waiting can ring the next seller. So latency is treated as part of correctness, and budgeted like it.

As planning figures: a turn costs about a second before any tool runs, and every tool call adds another model round trip of about a second, whether the tool itself takes 5 milliseconds or 500. The engine's own step is one database transaction, with a target of p95 under 50 milliseconds. Next to a model round trip, that is noise. So the first rule is fewer tool calls per turn, not faster tools.

- **One tool does a whole step.** A search runs the query and reads the details of the top results inside one call, and returns only what the agent may say.
- **The reply names what can come next,** so the model does not spend a call finding out.
- **A slow read has a deadline.** At three seconds the tool answers `pending`, the agent says its one filler line, and the next call picks up the same read in flight. After eight seconds in all, the caller is offered a person or a callback.
- **Identical reads become one.** A short-lived cache with a single read in flight per key. The cache decides how fast an answer comes. It never decides who wins a booking, which always reads fresh.

In the test suite, a slow read answered `pending` in 208 milliseconds, and three asks from two callers cost one backend read. A counter-offer was answered in 119 milliseconds while an 816 millisecond search was still running.

Waiting that cannot be cut can sometimes be hidden. Each tool has one fixed filler line, and a filler never states a result. A one-time code can take 5 to 20 seconds to arrive, so the agent uses that time for a question it had to ask anyway, as long as the answer discloses nothing.

A read can also start early, while the agent is still reading a value back. The trade has a simple shape. If `h` is the share of early reads whose value is still right when the turn ends, and `t` is how long the read takes, each early read saves about `h × t` of waiting and wastes `1 − h` of a backend request. Early fetch pays when the read is slow and the value is unlikely to change, and costs most exactly where speech is least reliable.

So it runs only during the read-back, when `h` is high, only on read-only tools, and never before the caller is verified: an instant first search is not worth having undisclosed data one bug away from being spoken. Every early read is logged with whether it was used. It is off by default and switched on per tool, where that number justifies it.

## What follows from all four

Put together, the four differences say the same thing. The model is an untrusted narrator, and the caller's words are untrusted input. State moves only on a tool result the engine accepted, never on what the agent said.

That shapes the interface between the two.

- **Every tool returns the same envelope,** refusals included, always with HTTP 200, and with a line ready to speak. Voice platforms retry or give up on anything else, and some learn a tool's result shape from a single sample, which may well be a refusal.
- **The prompt guides; the gate decides.** A rules file lists the stages of a call and the tools each stage may use. The envelope advertises only what can be called now, and the engine refuses the rest anyway.
- **A hidden field is never read into the agent's view.** A value that was never in context cannot leak, whatever the caller says or a tool result injects.
- **A call keeps the rules it started with.** A rule that changes mid-negotiation is a different deal.

The harness checks this even after the call. If the transcript has the agent saying "you're booked" and the database has no booking behind it, the call is flagged when it closes.

## The model talks. It does not decide.

The usual way to build an agent is a ReAct loop. The model reasons, picks a tool, reads the result, and repeats until it decides it is done. The state is the context window, and the tools act directly.

This harness does not remove the loop. The model still chooses the next tool on every turn. What changes is what a tool call is: a proposal to an engine that may refuse it, and that owns the state, the order of steps, the limit and the record. It is a ReAct loop with the authority taken out.

The difference shows up step by step.

| Step | Plain ReAct loop | This harness |
|---|---|---|
| Query | Works, but the model may chain several lookups in one turn, each a round trip the caller hears as silence. Whatever a tool returns is in context and may be spoken | One tool call per step, returning only the fields the caller may hear. The engine checks verification; the prompt does not |
| Negotiation | Weakest here. The limit has to be in context for the model to bargain, so a caller can talk it out. The model does the arithmetic, remembers the round count, and takes a misheard amount at face value. A new call starts from zero | The limit is never in context. The engine judges each offer and writes the round. The cap is a constraint, an unclear amount is a question, and rounds survive a hang-up |
| Booking | A tool call that timed out looks like a failure, so the loop tries again and may book twice. Two calls cannot see each other. A crash mid-call leaves nothing that knows a booking was in flight | One hold per item, the send recorded before it happens, at most one send, and an owner for every state a crash can leave |

I also went through the harness's fourteen guarantees and asked which a plain loop could hold. Three it cannot hold at all: one hold per item, at most one send, and an unknown outcome reaching a person. Five hold only while the model follows instructions: verify before disclosing, never reveal the limit, never guess a heard value, tie the booking to the yes, cap the rounds. The rest can hold, but only if every tool is written to enforce them.

A loop with carefully written tools can get those last ones. Put that code in one place, add one schema and a rules file, and you have this harness.

The same split decides who can answer for a call afterwards. With a plain loop, "why was this price agreed" means reconstructing the model's reasoning from its own narration. Here each round is a row: what was heard, how it was read, what the strategy answered.

A plain loop is still the right tool for a lot of work: anything read-only or easy to undo, steps that cannot be listed in advance, results a person reviews before they take effect, one user with nothing two sessions can both claim. It is also how I would prototype, to learn what the stages are. Inside this harness, a read-only tool may run its own loop, because whatever it does, it can change nothing.

What the harness gives up is flexibility, since a request outside the stages goes to a person, and cost, since every new ability needs a tool, a rule and often a constraint. It fits calls that follow stages and end in a booking, and nothing else. It is not meant for typed chat either: typed input deserves different trust rules, and forcing read-backs on it would be the wrong design.

That is the line this site keeps coming back to: what a machine should decide, what it should only say, and who stays awake to tell the difference. On a phone call the model talks. The engine decides. And anything neither of them can settle goes to a person.
