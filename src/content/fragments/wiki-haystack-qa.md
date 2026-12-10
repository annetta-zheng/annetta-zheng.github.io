---
title: "Answer with a quote, or say I don't know"
when: "2026.10"
sort: 2026-10-05
summary: "Grounded multi-hop QA LLM over a large, noisy corpus. Every hop is backed by a verbatim quote that code can check, and when the chain breaks, the answer is \"I don't know\". 126 of 130 on held-out questions."
stat:
  - { k: "held-out questions", v: "126 / 130" }
repo: "https://github.com/annetta-zheng/wiki-haystack-qa-rag"
cover: ./covers/wiki-haystack-qa-v2.webp
---

Question answering over a big corpus gets hard when the facts that matter are a sliver of it, when one question chains across several documents, and when some questions have no answer at all. Then a confident wrong answer and a wrong refusal cost the same, and the system has to know which one it is about to give.

To test that, I used a 1.07 GB Wikipedia dump of 26,424 pages with 28 fictional pages planted inside. Fiction means nothing can be answered from the model's memory: every fact has to come from the text.

- **Shrink the haystack first.** The planted pages carry an extra attribute on their `<page>` tag, so only they get indexed. The general move: find what separates the documents that matter, and stop paying to search the rest.
- **Recall from two sides.** BM25 catches exact names, embeddings catch paraphrase, and reciprocal rank fusion merges the two lists.
- **Hop, then prove each hop.** A planner walks up to four hops, and the answer must come with a chain of verbatim quotes, one per hop. Code checks that every quote appears in the passage it cites, then an entailment check confirms the passages support the answer.
- **One wider look, then stop.** If the chain fails, one more pass with all 28 pages in context; if that fails too, "I don't know".

The traps are the interesting part. One animal is linked from a page but has no page of its own, while the population count of another animal from the same valley sits right there to borrow. One infobox has an empty sponsor field, while the body text names the sponsor. An empty field or a dangling link looks like a reason to abstain and is not one, so those signals are hints, never early returns.

On held-out questions, run once at the end: 126 of 130. Easy 79 of 79, medium 15 of 17, hard 32 of 34.

The lesson I keep: make the model show its work in a form code can check. A quote either appears in the passage or it doesn't, and that is a better gate than asking the model how sure it is.
