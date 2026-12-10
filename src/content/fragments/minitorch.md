---
title: "Torch from scratch"
when: "2023.10"
sort: 2023-10-01
summary: "MiniTorch: autodiff, tensor broadcasting, parallel CPU ops and CUDA kernels, then training it on MNIST and sentiment."
repo: "https://github.com/Cornell-Tech-ML/minitorch-annetta"
cover: ./covers/minitorch-v2.webp
---

Deep learning frameworks hide most of what they do: automatic differentiation, tensors that broadcast, kernels that run in parallel on CPUs and GPUs. Building one from scratch is the quickest way to see what is underneath.

[MiniTorch](https://minitorch.github.io) is a pure Python re-implementation of the Torch API, built one module at a time: scalar autodiff first, then tensors and broadcasting, then parallel CPU operations and CUDA kernels, and at the end a convolutional network trained on MNIST and a sentiment classifier on GloVe embeddings.
