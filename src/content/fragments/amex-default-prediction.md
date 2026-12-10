---
title: "One customer, 169 rows"
when: "2023.09"
sort: 2023-09-14
summary: "Risk modeling from monthly card statements. LightGBM won my comparison with validation scores near 1, then scored 0.698 on the leaderboard. The reason was a join that turned each customer into 169 near-copies, on both sides of the split."
stat:
  - { k: "private leaderboard score", v: "0.6983" }
repo: "https://github.com/annetta-zheng/Amex_Time_Series"
cover: ./covers/amex-default-prediction-v2.webp
---

Risk modeling is one of the oldest uses of machine learning in finance: from how someone has behaved so far, estimate how likely something is to go wrong next. The same tools score a missed payment, a fraudulent charge or a loan that is never repaid; only the label changes.

Each customer comes as a series of monthly statements, up to 13 of them, with 188 anonymized features in five families: delinquency, spend, payment, balance and risk. The metric is not accuracy. It averages a weighted Gini with the share of defaults caught in the riskiest 4% of customers, and it weights each non-default 20 times, so a model is judged on how well it ranks, not on how often it is right.

- **Data:** the first 40,000 statement rows of the training file, because the full file was too big to load in the notebook.
- **Features:** each customer's mean for 44 features and latest value for 20 more, plus statement month, weekday and two categorical fields, one-hot encoded.
- **Models:** a logistic regression baseline, then a random forest, XGBoost and LightGBM, each tuned by randomized search. LightGBM scored best and made the submission.

It scored 0.6983 on the private leaderboard. My own comparison had put every model so close to perfect that the chart's axis ran from 0.988 to 1.

The gap came from the feature step. The per-customer averages were joined on customer ID to the month and weekday columns, which have one row per statement, and then joined again to the categorical columns, which also have one row per statement. Two joins like that multiply: a customer with 13 statements became 13 × 13 = 169 rows with almost the same features. The split into training and validation was then random by row, so nearly every validation customer had near-copies of themselves in training. The models were being asked to recognise customers they had already seen.

The fix is one row per customer, built before any split, and a split by customer, never by row. The leaderboard number was the honest one all along; validation is only as honest as the split behind it.
