---
title: "Micro-F1 0.71, macro-F1 0.24"
when: "2025.09"
sort: 2025-09-04
summary: "A multilabel classifier for review text that looks fine on average and misses every rare label. The gap between the two scores is the finding."
stat:
  - { k: "micro-F1", v: "0.71" }
  - { k: "macro-F1", v: "0.24" }
repo: "https://github.com/annetta-zheng/react-llm-multilabel"
cover: ./covers/multilabel-micro-macro-v2.webp
---

The task is to tag review text with expression patterns, several per review. A fine-tuned DistilBERT reached 0.71 micro-F1 on the test split, which reads as a working model.

Macro-F1 was 0.24. The most common label, with 85 test examples, scored 0.84. Every label with four or fewer test examples scored 0. Micro-F1 is dominated by the frequent labels, so it hid that the model had simply never learned the rare ones. The label set had its own problem too: "WRONG SPELLING" and "WRONG_SPELLING" were two different labels.

What I report now for multilabel work: per-label scores and macro next to micro, and a pass over the label set before any training.
