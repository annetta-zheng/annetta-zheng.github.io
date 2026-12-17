---
title: "Predictions that have to sum to zero"
date: 2023-12-01
teaser: "Optiver asked for each stock's move against an index built from the same stocks, so at every moment the answers cancel out. One line in my notebook uses that fact."
summary: "My entry to Optiver's Trading at the Close on Kaggle finished 178th of 4,436 teams. The target is a stock's move against an index made of the same stocks, so at every moment the targets cancel out, and a model that predicts each stock on its own does not know that. One line makes the predictions cancel too. Reading the notebook again, I also found a validation split that leaked, a neural network that was switched off, and a second version of that line that I wrote and never called."
draft: false
---

In late 2023 I entered [Optiver – Trading at the Close](https://www.kaggle.com/competitions/optiver-trading-at-the-close) on Kaggle. [The notebook](https://www.kaggle.com/code/annettazheng/optiver-2023) finished 178th of 4,436 teams, a silver medal, with a mean absolute error of 5.4715 on the private leaderboard. It started from a public notebook by Alex Wang, which it credits.

This post is about the last step of that notebook, which is one line long. It is also a correction. When I first wrote this project up, I said the predictions were shifted by a volume-weighted rule and blended with a small neural network. Reading the code again, neither is what the scored version does. What it does is simpler, and the reason for it says more about the problem than the model does.

## The task

Every Nasdaq trading day ends with a ten-minute closing auction. For each of about 200 stocks, every ten seconds of the auction gets a row: the auction's imbalance and matched size, the reference, near and far prices, the best bid and ask in the regular book with their sizes, and the book's weighted average price, the WAP. Prices are given relative to the stock's WAP at the start of the auction.

The target is what happens over the next 60 seconds:

```
target = (stock_wap[t+60] / stock_wap[t] − index_wap[t+60] / index_wap[t]) × 10,000
```

It is the stock's move minus the move of a synthetic index, in basis points. The data page describes the index only as a custom weighted index of Nasdaq-listed stocks. Submissions were scored by mean absolute error, and the private leaderboard used market data collected after the submission period closed, so nobody could tune toward it.

Two things about this target matter. It is small and noisy: a good model is still off by five or six basis points on a typical row. And it is relative. Nobody is asked whether the market goes up in the next minute. They are asked which stocks beat the others.

## Why the answers cancel

Write a stock's 60-second return as `r_i` and the index's as `R`. The target is `r_i − R`, scaled. If the index return is a weighted average of the stocks' returns, `R = Σ w_i r_i` with weights that add up to 1, then at any moment:

```
Σ w_i · target_i  =  Σ w_i r_i − R · Σ w_i  =  R − R  =  0
```

The weighted targets cancel exactly. The notebook carries a hard-coded list of 200 per-stock weights that it treats as the index weights. They run from 0.001 to 0.04 and add up to exactly 1. With those weights, the targets at each moment lie on a plane.

A gradient-boosted model does not know that. It sees one row at a time, one stock at one moment, and predicts that stock's target alone. Training on a relative target pushes against a shared lean, but nothing stops its predictions at a given moment from all leaning the same way. And they can, because the rows at one moment share a market: if the auction looks heavy across the board, every stock's features can say up.

That shared lean is mostly the part the target removed. Whatever the market does in the next minute is in `R`, and `R` is subtracted. If every prediction is two basis points too high, the error doesn't grow by two, because some rows get closer while others get further away. With typical errors around 5.5, it grows by roughly 0.2 to 0.3. That is still a lot here: 0.07 separated first place from mine. I never logged how big the lean in my own predictions was.

So the fix is to take the shared lean out after predicting.

## One line

This is the line in the scored notebook:

```python
final_predictions = predictions - np.mean(predictions)
clipped_predictions = np.clip(final_predictions, y_min, y_max)  # ±64 bp
```

At each moment the API hands over one batch of rows, one per stock. The notebook predicts all of them, subtracts the batch's mean, and clips to ±64 basis points. After that, the predictions at each moment sum to zero, unless the clip changes one.

That is not quite the plane the targets live on. The targets cancel when weighted by the index weights. Subtracting the plain mean makes the predictions cancel with equal weights. The two differ, because the largest stock's weight is 40 times the smallest's. But both remove a lean that every stock shares equally. I never scored the notebook without this line, so I can't say how much it was worth.

There are three ways to make the predictions cancel, and the notebook contains two of them.

| Shift | What it makes zero | In the notebook |
|---|---|---|
| Subtract the plain mean | `Σ p_i` | Used |
| Spread the sum over stocks in proportion to √volume | `Σ p_i` | Written as `zero_sum`, never called |
| Subtract the index-weighted mean | `Σ w_i p_i` | Not tried |

The second is the version I described in my first write-up:

```python
def zero_sum(prices, volumes):
    std_error = np.sqrt(volumes)
    step = np.sum(prices) / np.sum(std_error)
    out = prices - std_error * step
    return out
```

It makes the same sum zero but splits the correction unevenly: each stock takes a share in proportion to the square root of its volume. The function sits at the top of the cell that runs inference. The loop below it never calls it.

The third is the one the algebra asks for. Subtracting the weighted mean `Σ w_i p_i` from every prediction leaves `Σ w_i p'_i = 0`, the same plane the targets are on. I didn't try it, and I can't tell from here whether it would have scored better. Under absolute error there is no clean argument for which projection wins; it has to be measured. That is the experiment I would run first now: no shift and the three shifts side by side, on a split that doesn't leak.

Which brings me to the split.

## The split I thought I had

The notebook validates with five folds cut by date. Each fold holds out a block of 96 days and trains on the days around it, with a purge window at the boundary so that features computed near the edge don't leak. That was the intent. This is the code:

```python
purged_start = end - 2
purged_end = end + gap + 2          # gap = 5
train_indices = (date_ids >= start) & (date_ids < purged_start) | (date_ids > purged_end)
test_indices = (date_ids >= end) & (date_ids < end + fold_size)
```

In Python, `&` binds tighter than `|`. The training set is "the days before the test window" or "every day more than seven days after the test window starts". The test window is 96 days long, so 88 of its 96 days are also in training, in each of the first four folds. The fifth fold's test window starts on the last day in the file, so it scores a single day.

The training log shows what that does. In the first four folds, validation error falls for all 6,000 trees and early stopping never fires:

| Fold | Validation MAE | Early stopping |
|---|---|---|
| 1 | 6.673 | never fired |
| 2 | 6.068 | never fired |
| 3 | 5.897 | never fired |
| 4 | 5.439 | never fired |
| 5 | 4.799 (one day) | fired |

Those numbers look like a model getting better. Mostly they are a model being graded on days it trained on. The folds also cover different months, so the rows can't be compared with each other either. The code also computes the average best iteration across folds, to size the final model, and then never uses it: the final model trains 6,000 trees on everything. With the folds leaking, that average would not have meant much anyway.

The one number in this project I trust is the private leaderboard's, scored on days that did not exist yet when I submitted. A clean version of the split takes the test window out of training entirely, and drops the one-day fold:

```python
for end in (96, 192, 288, 384):
    train_indices = date_ids < end - gap
    test_indices = (date_ids >= end) & (date_ids < end + fold_size)
```

The per-stock statistics need the same care. The notebook computes them once, from every day in the file, so each fold's features have already seen its test window.

## The model

The model itself is LightGBM, on 212 features.

| Feature family | Examples |
|---|---|
| Pairwise price imbalances | `(a − b) / (a + b)` for all 15 pairs of reference, far, near, bid, ask and WAP |
| Triplet imbalances | `(max − mid) / (mid − min)` over three prices or three sizes, compiled with Numba |
| Book and auction pressure | liquidity imbalance, matched against imbalance size, price pressure, market urgency (spread × liquidity imbalance), micro-price |
| Index weights | each stock's WAP times its index weight, and that product's changes. The 6-step momentum is a percentage change, so there the weight cancels out |
| History | lags, returns and differences at 1, 2, 3, 5 and 10 steps, with rolling means and standard deviations in Polars |
| Time and stock | time to the close, minute, day of week, and per-stock statistics of sizes and prices from the training set |

The lines marked `# new feat` in the code are where I changed the public notebook: the ratio of imbalance size to matched size, per-stock minimum and maximum sizes, and the set of lag windows.

The trees use an absolute-error objective, to match the metric, with 256 leaves, depth 11, a learning rate of 0.01, column subsampling at 0.8, and L1 and L2 penalties of 0.2 and 3.25, trained on a GPU. The code also asks for row subsampling at 0.6, but it never sets `subsample_freq`, and without that LightGBM uses every row.

My first write-up said a small neural network sat next to the trees. The notebook does have one, an MLP with embeddings for the categorical columns, and a flag at the top turns it off: `NN = False`. The scored predictions are LightGBM only.

## Six models, weighted toward the end

Inference blends six LightGBM models: the five fold models and one trained on all the data. The weights come from a small helper:

```python
def weighted_average(a):
    w = []
    n = len(a)
    for j in range(1, n + 1):
        j = 2 if j == 1 else j
        w.append(1 / (2**(n + 1 - j)))
    return w
```

For six models that gives 1/32, 1/32, 1/16, 1/8, 1/4 and 1/2. Each model counts twice as much as the one before it, and the first two tie so that the weights add up to 1. The model trained on all the data gets half the vote, and the fifth fold model gets a quarter. That fold model trained on only 96 days at the end of the training data, so the blend leans toward recent days.

Since the folds leaked, I can't use them to say whether this blend beat the full model alone. That is one more question for the clean split.

## Running it live

The test data came through an API, one moment at a time: about 200 rows, one per stock, then the next ten seconds. Many features need history, so the notebook keeps a cache of the last 21 rows per stock and rebuilds the features over it at every step. That covers the longest chain with one row to spare: a 10-step rolling statistic of a 10-step difference needs the current row and the 19 before it.

One feature doesn't mean what its name says. `mid_price_movement` is meant to say whether a stock's mid price rose over the last five steps, but the difference isn't grouped by stock:

```python
df['mid_price_movement'] = df['mid_price'].diff(periods=5).apply(...)
```

The rows are sorted by moment and then by stock, so this compares each stock with the stock five rows above it at the same moment. Training and inference sort the same way, so it is not a leak and the model sees the same thing in both. It is just a different feature from the one I thought I had, and nothing raised an error.

Each step took about 1.5 seconds in the notebook's own run of the API, and the whole notebook, training included, ran for 3 hours 24 minutes on a P100.

## What I'd change

- **Fix the split first.** Every other question here needs a validation score that means something.
- **Measure the shifts.** None, plain mean, √volume and index-weighted mean, on the clean split.
- **Check every feature's grouping.** One `diff` without a `groupby` changed what a feature meant, silently.
- **Use the best iteration, or delete the code that computes it.** A number that is computed and ignored reads like a decision nobody made.

## What it taught me

The part of this project I'd keep isn't the model. The trees were a strong default. The line after them came from knowing what the target is made of. A model that predicts one row at a time cannot learn a fact about all the rows at once, so you write that fact in afterwards. Then you measure what it was worth, which is the step I skipped.

The other lesson is about writing up old work. My first write-up described the notebook I meant to have: a volume-weighted shift and a neural network. The code had a plain mean, and the network was off. The leaderboard number was real all along. Everything around it needed rereading.
