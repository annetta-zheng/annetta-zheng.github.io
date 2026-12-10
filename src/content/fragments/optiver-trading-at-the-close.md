---
title: "Predictions that have to sum to zero"
when: "2023.12"
sort: 2023-12-01
summary: "Optiver's Trading at the Close on Kaggle: a LightGBM and neural network ensemble for the closing auction, with one step that matters more than it looks: making each moment's predictions cancel out."
stat:
  - { k: "private leaderboard MAE", v: "5.4715" }
cover: ./covers/optiver-trading-at-the-close-v2.webp
---

My entry to [Optiver – Trading at the Close](https://www.kaggle.com/code/annettazheng/optiver-2023) on Kaggle, December 2023. The task is to predict how each Nasdaq stock moves during the closing auction, from the order book and auction imbalance data. The notebook builds on a public notebook by Alex Wang, credited in it.

- **Features** from the auction itself: imbalance sizes, price spreads and a market urgency signal.
- **Validation** with a custom splitter that cuts the data by time, not at random.
- **Models**: several LightGBM models blended by weight, next to a small neural network.

The step I keep coming back to is the last one. The target is a stock's move measured against an index built from the same stocks, so at any one moment the targets across stocks roughly cancel out. Raw model predictions do not know that. Before submitting, each moment's predictions are shifted so they sum to zero, with each stock's share of the shift weighted by the square root of its volume.

It scored a mean absolute error of 5.4715 on the private leaderboard.
