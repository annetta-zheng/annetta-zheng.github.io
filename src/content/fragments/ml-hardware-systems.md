---
title: "Machine learning hardware and systems"
when: "2024.03"
sort: 2024-03-01
summary: "Roofline plots, keyword spotting on a microcontroller with quantization and pruning, hand-scheduled TVM kernels on CPU and GPU, and convolution and matrix multiply done several ways: im2col, Winograd, FFT, low-rank SVD and the log domain."
cover: ./covers/ml-hardware-systems-v2.webp
---

A model is only as fast as the hardware under it and the code that maps one onto the other. Machine learning systems is the study of that mapping: what the hardware can do, how much of it a model actually uses, and how to close the gap.

Four pieces of work, each one a layer further down the stack.

- **Roofline plots and benchmarking.** Peak compute and memory bandwidth for a range of chips, then the FLOPs, memory footprint and operational intensity of a set of CNNs, plotted against those roofs and checked against measured latency on CPU and GPU.
- **Keyword spotting on a microcontroller.** An audio model trained on a few keywords, sized against the board's memory, deployed to an Arduino Nano 33 BLE, then compressed with quantization-aware training, post-training quantization and pruning, and measured again on the device.
- **Compiling with TVM.** 1D convolution, GEMM and depthwise separable convolution, scheduled by hand for CPU and GPU: tiling, blocking, threading, vectorization and unrolling, benchmarked against an unoptimized baseline.
- **One primitive, several implementations.** Convolution as im2col, Winograd and FFT; matrix multiply as a low-rank SVD and in the log domain. For each, how much error it adds at lower precision, and for SVD, what rank costs in accuracy and buys in speed on a small MNIST network.
