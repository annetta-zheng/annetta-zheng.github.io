---
title: "Most of machine learning happens after the first model"
date: 2023-09-15
teaser: "Training a model is one line of code. Knowing whether it is any good, and what to do next when it isn't, is the actual job."
summary: "Training a model is one line of code. The work is everything around it: splitting the data so the score means something, picking a metric that matches the cost of being wrong, beating a dumb baseline, and reading the gap between training and validation error to decide what to try next."
draft: false
---

Machine learning is the study of programs that improve with data instead of being written rule by rule. In the supervised case you hand the program examples of inputs and the outputs you want, and it learns a mapping that should hold on inputs it has never seen. The field runs from linear regression to deep networks, through trees, kernels, probabilistic models, clustering and dimensionality reduction.

That catalogue is the easy part to learn, because a library hands it to you. `fit` and `predict` look the same for every model. What the library cannot tell you is whether the number at the end means anything, and what to change when it is not good enough. This post is about that part.

## Three choices behind every algorithm

Almost every supervised algorithm is the same three decisions with different answers.

| Choice | Question it answers | Examples |
|---|---|---|
| Model family | Which functions are we allowed to learn? | Lines, trees, kernel machines, neural networks |
| Objective | What counts as a good fit? | Squared error, log loss, hinge loss, plus a penalty on complexity |
| Optimizer | How do we find the best function in the family? | Closed-form solution, gradient descent, greedy splits |

Seen this way, the catalogue gets smaller. Logistic regression and a linear SVM share a model family and differ in the loss. Ridge regression is least squares with a penalty added to the objective. A gradient-boosted ensemble is a family of trees built by an optimizer that adds one tree at a time. When a model misbehaves, the question becomes which of the three to change.

## A score is only as honest as the split

The goal is not to fit the data you have. It is to do well on data you will see later, drawn from the same distribution. The training error says almost nothing about that, because a flexible enough model can memorise its training set.

So the data gets split before anything is fitted:

- **Training set:** what the model learns from.
- **Validation set:** what you compare models and settings on. Every decision you make by looking at it leaks a little of it into your choices.
- **Test set:** touched once, at the end, to report a number you did not tune toward.

When the data is small, cross-validation reuses it: train on all folds but one, score on the one left out, rotate, average. When the data has time in it, the split has to respect time. A model validated on a random shuffle of the past has quietly been allowed to see the future.

## The metric is a decision about cost

Accuracy is the default and often the wrong one. If one example in a hundred is positive, a model that always says "no" is 99% accurate and useless.

The metric should match what a mistake costs. Precision asks how many of the flagged cases were real. Recall asks how many real cases got flagged. Which one matters more depends on whether a false alarm or a miss is worse for whoever uses the model. For regression, squared error punishes a few large misses heavily, while absolute error treats every unit of error alike. Picking between them is a statement about the problem, not a technical detail.

## Beat something simple first

Before tuning anything, it helps to know what a model with no skill would score. Predict the majority class. Predict the mean. Predict yesterday's value. Fit a plain linear model.

Two things come out of this. A clever model that barely beats the dumb one is not clever. And when a sophisticated model scores worse than a simple one, that is usually a bug in the pipeline, not a property of the data.

For some tasks there is a third reference point: how well a person does. A model far below human performance has room to grow. A model near it will be hard to push further, and the remaining errors may be noise in the labels.

## Read the gap

With a baseline and a validation score in hand, the most useful diagnostic is to put training error and validation error side by side.

| What you see | What it usually means | What to try |
|---|---|---|
| Training error high, validation error about the same | Underfitting: the model family cannot express the pattern | A richer model, better features, less regularisation |
| Training error low, validation error much higher | Overfitting: the model learned the training set, not the pattern | More data, a simpler model, more regularisation |
| Both low, but the test score or live performance is worse | A mismatch between the data you trained on and the data you face | Look at how the new data differs; validate on data that resembles it |

This is the bias and variance trade-off in practical form. The two failure modes call for opposite fixes, which is why guessing wastes so much time. Adding data does almost nothing for an underfitting model. Adding capacity makes an overfitting one worse.

Learning curves make the diagnosis sharper. Train on increasing amounts of data and plot both errors. If the curves have met and flattened, more data will not help. If a gap remains and validation error is still falling, it probably will.

## Look at the mistakes

Aggregate scores say how often a model is wrong. Only the errors themselves say why.

Take a sample of the validation examples the model got wrong and sort them by hand into groups: blurry images, short texts, a rare class, mislabelled examples, inputs from one source. Count each group. The largest group is where the next week of work should go, and sometimes the largest group turns out to be bad labels, in which case no model change will help.

This is slow and unglamorous, and it beats changing hyperparameters at random.

## The loop

Put together, applied machine learning is a loop, not a pipeline.

```mermaid
flowchart LR
  A["Define the metric<br/>and the split"] --> B["Simple baseline"]
  B --> C["Train a model"]
  C --> D["Compare training and<br/>validation error"]
  D --> E["Look at the errors"]
  E --> F["Change one thing:<br/>data, features, model,<br/>objective or optimizer"]
  F --> C
  D -->|"good enough"| G["Score the test set once"]
```

The model in the middle is the part that gets the attention. The boxes around it decide whether the result can be trusted. A good number from a leaky split, the wrong metric, or a missing baseline is not a result. It is a number.
