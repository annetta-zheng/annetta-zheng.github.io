---
title: "Ratings I could predict, recommendations I could not grade"
when: "2022.08"
sort: 2022-08-01
summary: "A deep learning recommender for Amazon music reviews. The rating model's error came in under 0.4 stars; whether its recommendations were any good, the data could not say."
stat:
  - { k: "sentiment accuracy", v: "91%" }
  - { k: "rating MAE", v: "< 0.4" }
cover: ./covers/deep-learning-recommender-v2.webp
---

Recommender systems decide what we see next: which album, which product, which post. Most of them learn from what people did before, their ratings and their purchases, and the hard part is often not the model but whether the data can tell you it works.

The data here was Amazon's music reviews: 74,347 albums and about 1.6 million reviews, cut down after cleaning to 182,826 samples with 14 features, split 70/30. It all ran on Kaggle's free tier.

Three models.

- **Sentiment.** A 1D convolutional network over the review summaries, positive above three stars and negative at three or below. Its best accuracy was above 91%. The classes were badly imbalanced, so accuracy alone says little; precision, recall and F-score sat next to it.
- **An autoencoder** to squeeze 70 features down to 5.
- **A dense network** to predict the rating itself, with batch normalization against overfitting. Its mean absolute error came in under 0.4 stars.

The finding is in the last paragraph of the report. Very few people in the data bought from the store more than once, so there was almost nothing to check a recommendation against. I could measure how well the model predicted a rating, and I could not measure whether the albums it recommended were ones anyone would have bought.

That is the gap I still look for first in any recommender: the metric that is easy to compute, next to the one that answers the question.
