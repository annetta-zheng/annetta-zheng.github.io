---
title: "The model is the easy box: a guide to agent harness design"
date: 2026-03-01
teaser: "The model proposes; the harness decides what runs. How I design the code around an agent: the loop, the tools, the context, retrieval and evals."
summary: "On the diagram, the model is one box. In production, almost nothing breaks inside it: tools time out and arrive twice, retrieval misses the one chunk that mattered, and the judge grades its own homework."
draft: false
---

Every agent architecture diagram has a box in the middle labeled LLM. Arrows go in, arrows come out, and most of the page is left blank.

That box is the part you didn't build, and it is rarely the part that fails. When an agent does something wrong in production, the model usually made a reasonable call with what it was given. The failure lives around it: what it was shown, what it was allowed to do, what happened when a tool didn't answer, and whether anyone could tell afterwards which step went wrong.

All of that is the harness. The sentence I keep coming back to is simple: **the model proposes; the harness decides what runs.** The model suggests a reply or a tool call. Code decides whether the call is allowed, runs it, records it, and decides what the model sees next.

This is a guide to that code, in the order I'd design it: the loop, the tools, the context, retrieval, and the evals that tell you which of them broke.

## 1. Pick the loop before the prompt

The first decision is not which model or which prompt. It is what shape the work takes.

My default is the least agentic option that works. If the path is known in advance, it's a workflow: a chain of steps, a router, or a fan-out with a merge. Workflows are the cheapest to run and the easiest to test. An agent earns its place only when you can't predict the steps ahead of time.

When I do need an agent, I start with one: a single model with tools in a loop, for tasks where the path is uncertain but short, roughly ten tool calls or fewer. That isn't a magic number. Anthropic's [rule of thumb](https://www.anthropic.com/engineering/multi-agent-research-system) puts simple fact-finding at one agent with 3 to 10 tool calls. The OpenAI Agents SDK stops a run after 10 turns by default, though [a turn there](https://openai.github.io/openai-agents-python/ref/run/) is one model call and can include several tool calls. The real limit comes from compounding errors: if each step is right 99% of the time and nothing catches the misses, ten steps in a row are right about 90% of the time, and thirty about 74%. An agent that notices its own mistakes does better than that, but the longer a bare loop runs, the more it drifts.

For longer tasks there are two shapes, and they solve different problems:

- **Planner + Executor.** A strong model writes a structured plan, each step with a success criterion. A cheap model, or plain code, runs the steps in order, and a verifier checks each one. Use it when steps depend on each other, when there are writes, or when a human should approve the plan before anything runs.
- **Orchestrator + Workers.** The orchestrator looks at the input, decides how to split it, and sends independent sub-tasks to workers that each run their own loop in their own context. Use it when the sub-tasks are independent, read-only, and each needs a lot of raw material.

The rule that ties them together: parallel reads, single-threaded writes. Multi-agent systems cost a lot more tokens ([Anthropic measured](https://www.anthropic.com/engineering/multi-agent-research-system) about 15 times a chat), and workers can't see each other's implicit decisions, which is Cognition's argument in [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents). Investigate in parallel if you must. Change things in one place.

## 2. Tools are where the agent touches the world

A tool call is the model asking to do something. Every one goes through the same path in code: validate the arguments against a schema, check permissions, execute with a timeout, write a trace. The model never skips a step, because the model never runs anything itself.

A few rules make that path hold up.

**Write tool definitions for the model, not for yourself.** Say when to use the tool and when not to. Type the arguments strictly and use enums. Keep tools few and non-overlapping, because two tools that can do the same thing invite the wrong one. When a call fails, return an error the model can act on: "date must be YYYY-MM-DD", not a stack trace, and never an empty result that looks like a real answer.

**Sort actions by risk.** Reads run automatically, inside the user's own permissions. Reversible writes, like a draft or a tag, run automatically and are logged. Anything irreversible, involving money, or sent outside the system needs a human approval, or has to fit inside a policy allowlist and an amount threshold.

**Plan for the timeout.** A read that times out gets a plain reply and a follow-up task; the agent doesn't sit and wait. A write that times out is worse, because you don't know whether it happened. Every write carries an idempotency key, so a retry returns the first result instead of acting twice, and an unknown result is reconciled against the system of record by that key.

Take a refund agent. The customer's email is untrusted input, so it can't set the amount. The refund tool accepts only a `payment_id` the system looked up itself, and never more than the refundable balance. A deterministic rules engine checks the policy. If the amount is under the threshold and every rule passes, the agent issues the refund with an idempotency key. Otherwise it goes to a review queue with the evidence attached. The metric that matters most is the wrong-refund rate, and the model is only one of several places it is decided.

## 3. Decide what the model sees

Context is the model's whole world for one call. Most of the work is deciding what stays out of it.

**Assemble the prompt in a fixed order.** The platform prompt (role, rules, output schema, tool usage) is code: it lives in the repo, it is changed only after evals pass, and it always comes first, so the prefix cache can reuse it. Per-customer configuration comes next, as data, wrapped so it can't override the platform rules. Then retrieved documents, then recent turns, then the current task.

**Hard rules don't live in the prompt.** "Refunds over the limit need a human" is a line in the permission check, not a sentence the model is asked to remember. A prompt can describe a rule. Only code can enforce it.

**Treat everything you retrieve as data.** Tool output, web pages, documents and customer messages can contain instructions, and none of them get followed. Watch for what Simon Willison calls [the lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/): private data, untrusted content and a way to send things out, all in one agent. When all three are present, remove one.

**Keep state outside the context.** Plans, progress and intermediate results go in a state store, checkpointed after every step, so a crash resumes where it stopped instead of starting over. The context holds a pointer and a summary. Long tool outputs are trimmed to a summary plus a handle the model can use to fetch the full text.

Context rots quietly. Each step appends another tool result, and at a couple of thousand tokens a step, thirty steps is sixty thousand tokens. Compact before you reach the limit, or hand exploration to a sub-agent and keep only its conclusion.

## 4. When the answer is wrong, find which layer broke

The on-call agent I built is a retrieval agent at heart. An alert comes in. It pulls the relevant dashboards, recent deploys and config changes, and similar past incidents. It works through the runbook with read-only tools, and it posts a likely cause, links to evidence and a suggested action to the incident channel. A human confirms before anything runs, and a rollback or restart always needs a person.

When an agent like this suggests the wrong fix, the tempting diagnosis is that the model made something up. The useful question is which layer failed, because a retrieval answer passes through three:

- **Recall.** Did the right chunk come back at all? If the runbook section for this alert isn't in the candidates, no prompt will fix the answer. Measure recall@k on questions where you know which chunk holds the answer.
- **Ranking.** The chunk came back but too far down to make it into the prompt. That is a re-ranking problem: retrieve the top 50 to 100, score them with a cross-encoder, keep the top 5 to 10. Measure MRR or nDCG.
- **Generation.** The right chunk was in the prompt and the answer still went past it. Only now is it the model, and the fix is grounding: require citations, check that the cited passage supports the claim, and allow "I don't know".

Most of the fixes live below the model. If IDs, service names and error codes don't match, dense search alone is the problem; add BM25 and merge the two lists with reciprocal rank fusion. If the answer is right in one chunk and its trigger condition in another, the chunking is the problem; split along the document's own headings and steps, keep tables whole, and prefix each chunk with its title and section path. If recall is high but answers are still wrong, look at what reached the prompt. If the right chunk was cut or buried in noise, rerank and cut k; if it was there and ignored, go back to grounding.

## 5. Evals that can tell you which part broke

One end-to-end score tells you something got worse. It doesn't tell you what. Evals need the same layers as the system, and the cheap checks run first.

**Grade what the agent did, not what it said it was thinking.** Tool calls, arguments and final state are all visible, and they are the ground truth. For an agent with side effects, check the end state. For the refund agent: was exactly one refund issued against the right payment, or none when the policy said no?

**Use code before a judge.** Most checks are deterministic: the intent, the extracted fields, the permission decision, the number of writes, the order of events. Only the question of whether a reply is grounded goes to an LLM judge.

**Don't trust the judge until you've measured it.** A judge is good at "does this answer follow from this context?" and blind to whether it was the right context. A fluent answer built on the wrong runbook section can score well. So the judge comes from a different model family than the agent, writes its reasoning before its score, and is calibrated against human labels; if agreement is low, it doesn't ship.

**Build the gold set from real failures.** [Anthropic's advice](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) is to start with 20 to 50 simple tasks drawn from real failures. A small set of real cases beats a large synthetic one. For the on-call agent, the gold set is past incidents replayed, scored against the root cause confirmed in the postmortem. The metric I'd watch first isn't accuracy. It is how often a wrong suggestion was actually carried out.

If you go multi-agent, compare against a single agent with the same token budget. Anthropic [found](https://www.anthropic.com/engineering/multi-agent-research-system) that token usage alone explained 80% of the performance variance on one benchmark, BrowseComp, so a multi-agent win may only mean more tokens were spent.

## The rest of the diagram

Redraw the agent diagram with all of this in it: a loop with a step limit, a permission check in code, an idempotency key on every write, a fixed-order prompt, a state store, three retrieval layers, and an eval attached to each. The model is still one box in the middle. It is the easiest one to swap.

If I had to keep one invariant, it would be this: no binding action runs without a recorded authorization, either a person's approval or the policy rule that allowed it, even when the model, the policy store or a downstream system is down. The metric that proves the design wrong is a single write with no authorization on record.

Voice agents make all of this stricter, because the turn budget is under a second and the caller can't scroll back. That has its own post: [Why a voice agent needs its own harness](/blogs/voice-agent-harness/).
