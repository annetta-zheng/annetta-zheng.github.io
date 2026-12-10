---
title: "The easy number and the real one"
when: "2024.03"
sort: 2024-03-18
summary: "Language models on three jobs: picking the right speech transcript, turning words into vectors, and turning questions into SQL. On the first, a plain counting model can beat the transformers, and lower perplexity meant more errors, not fewer."
stat:
  - { k: "transformer WER", v: "0.185" }
  - { k: "character 5-gram WER", v: "0.135" }
repo: "https://github.com/annetta-zheng/nlp-transformer"
cover: ./covers/character-ngrams-v2.webp
---

Natural language processing is about letting computers use human language as input, output, or both. Language modeling sits at the heart of much of it, from machine translation to conversational assistants to internet search. Building one well takes three things: the machine learning, the design of the problem, and a way to tell whether it worked. This fragment is about the third.

Most models are tuned against a number that is cheap to compute, and judged on a task that is not. When the two agree, nobody notices. This is a small example of when they don't.

For a language model, the cheap number is perplexity: how surprised the model is by text it has not seen. Lower is better, and it is easy to keep pushing down. The task here was different. A speech recognizer offers several guesses for each recording, the language model helps choose between them, and the result is scored by how many words the chosen transcript gets wrong.

I compared n-gram models, which only count which letters or words tend to follow which, with a character-level transformer. On the held-out recordings:

| Model | Word error rate |
|---|---|
| Character 5-gram, smoothed | 0.135 |
| Subword 3-gram | 0.174 |
| Character transformer | 0.185 |
| Word 3-gram | 0.190 |

The test set is small, 30 recordings, so the gaps show a direction rather than a precise size.

Two things came out of it, and both travel well beyond language models.

- **Lower perplexity, more errors.** For the subword models, each step up in n, from 1 to 4, lowered perplexity and raised the error rate. Optimising the easy number made the real one worse.
- **The simple model won.** A well-smoothed counting model beat the transformer on the task that mattered. The newer architecture is not automatically the better tool; the task decides.

## Where BERT and GPT fit

My transformer was the GPT kind. It reads left to right and predicts what comes next, which is exactly what this task needs: the probability of a whole transcript is the product of its next-character probabilities, one pass per candidate.

BERT is the other kind. It reads in both directions at once and is trained to fill in words that were masked out. That makes it strong at understanding a sentence it can already see, for classifying it or comparing it with another, but it has no direct way to say how likely a sentence is. To score a candidate transcript with it, you mask each word in turn and add up how well it fills the gap back in: one pass per word instead of one per sentence.

So the two do not even share an easy number. GPT has a perplexity; BERT has no true one, only a stand-in built from those masked guesses. Which one is better depends on what you need from it, and the only fair comparison is on the task itself.

## The same words, as vectors

Language models also turn words into vectors, and how they do it differs. I compared token representations from word2vec, BERT and GPT-2. word2vec gives each word one vector, whatever sentence it sits in. BERT and GPT-2 give the same word a different vector in every context, so "bank" by a river and "bank" with a loan come apart. The comparison ran on word similarity both ways: words on their own, and words inside sentences.

## From questions to SQL

The last piece put a language model to work: turning a question in plain English into a SQL query over a flight database, the ATIS benchmark. I built it three ways: prompting a large language model with examples in the prompt, fine-tuning a small pretrained T5 model, and training the same T5 from scratch. Text to SQL has its own easy number and real one: whether the generated query reads like the reference, and whether running it returns the right rows.

The habit all of this left me with is the same one behind the [micro and macro F1](/fragments/multilabel-micro-macro/) fragment: put the number you optimise next to the number you care about, and look at both.
