---
title: "LLMs made 30% in a day. On days they couldn't remember, a coin flip."
date: 2026-11-15
teaser: "18 LLMs, 15,004 simulated trading days, no directional edge. Then came November."
summary: "On one day in 2025 an LLM trading same-day SPY options made up to 30%, on a date the model remembers. Across 15,004 simulated trading days, with the pass bar set first and fills repriced, 18 models called direction no better than chance, and the same protocol left one survivor among eleven simpler ideas. Then came November 2026: on days none of them could remember, all thirteen models in the main run were right more often than wrong. Part of that has an explanation."
draft: false
unlock:
  price: "$29.90"
  url: "https://buy.polar.sh/polar_cl_yMLjTxV3RzHf0s56BIrESuZnRAQjLIRDmWshs1qi6J1"
  about: "The prompts, model outputs and eval results behind this post."
  includes:
    - "Every prompt version used in the replay and trading runs"
    - "Per-model, per-day results across all 15,004 model-days"
    - "Fill-corrected returns and the memory-cutoff probes"
  note: "All results are from backtests and simulation. No live orders were placed."
  preparing: true
---

AlphaPro is a sandbox with one question: starting from nothing, can a model find a real, usable edge in US equities, or be one? Claude did the engineering. My job was the protocol: what counts as evidence, and what happens to a result that doesn't clear the bar.

This post is the state of that sandbox on November 20, 2026: 12 registered research families, 52 studies and plans. All of it is backtest and simulation. No live orders were placed.

## The day it looked like a genius

The first experiment replicated the 0DTE task from [LiveOption](https://liveoption.github.io/), a benchmark that gives an LLM agent an options account and lets it trade SPY contracts that expire the same day. I matched the benchmark's prompts to 0.998 similarity, then replayed two days from 2025 with ten versions of the prompt.

On April 9, 2025, eight of the ten made between +11% and +30%. The benchmark's eight publicly recorded runs for that day ranged from −3.6% to +2.5%.

April 9 was the day the S&P 500 rose more than 9% in an afternoon, and all eight winners had bought same-day calls before the move. On a quiet day in January the same ten versions finished between −0.65% and +1.79%. And on April 9 itself, two versions that differed only in how the volatility surface was described finished at +30.4% and −37.3%.

Same model, same day, ten wordings, and outcomes from +30% to −37%. The size of the win came from the day.

I can't prove what happened on April 9. But the model can recall SPY's daily moves through March 2026. Buying calls hours before one of the largest one-day rallies on record, on a date the model remembers, is not evidence I'm willing to count. Everything after this was about taking away what a backtest hands a model for free.

## Test 1: only days it can't remember

Models don't know what they remember. Asked for its latest knowledge, Fable 5.2 named a month five months earlier than a direct probe found.

So I probed instead: ask each model about SPY's daily moves, month by month, and see where recall falls to chance. Across 13 models the horizon ran from late 2023 to June 2026. Two open-weight models, Llama 3.3 70B and GPT-OSS 120B, could not recall any period.

Two things surprised me:

- **Memory is strong.** On earnings it remembered, the model called the direction of 95% of the big moves without being shown the press release.
- **Company news is remembered later than the index.** The index probe put the cutoff in March. The model still got 76% and 83% of April and May earnings reactions right, and fell to chance only in June.

Memory shows up in the trading task too. In January to March, five models that remember those months scored about 5 points above five that don't (t 2.0 to 2.4 in three of four arms), though not significantly above 50% themselves.

## Test 2: a bar set before looking

The full run had 13 models and eight arms: three versions of the prompt, two of them repeated at two higher reasoning-effort settings, and one with the trading playbook removed so each model picks its own side. It covered four windows from January 2 to November 20, 2026, plus five more models on the last window. That is 15,004 model-days in 292 cells, where a cell is one model in one arm in one window.

The score is the hit rate: how often a model's directional calls were right. A cell passes if its hit rate averages above 50% with t ≥ 2, a bar that chance alone clears about 2.3% of the time.

Six cells passed. Chance alone predicts 6.7. Window by window, the averages sit at a coin flip or below.

| Window | Trading days | Mean hit rate |
|---|---|---|
| Jan – Mar | 61 | 49.7% |
| Apr – Jun | 62 | 49.6% |
| Jul – Sep | 64 | 50.1% |
| Oct 1 – Nov 20 | 37 | 43.1% |

Most arms cover only October in the last window, which is why it sits lowest. None of the five added models passed.

Prompting didn't produce an edge. Every prompt version carried the same trend-following playbook. Removing it moved the average by −1.04 points in July to September (t −0.85) and +4.38 in October (t 2.79), a month in which that arm still averaged 45.2%. Either way the models mostly followed the move the day had already made: 83% of calls without the playbook, 85% with it. More reasoning effort moved the average by between −0.5 and +1.2 points, never significantly.

## Test 3: the dumbest baseline

A hit rate means little until it is set against a constant bet. The models lean bearish: bullish calls were between 19% and 54% of all calls, and 30% to 40% in most months. So their score follows the market.

- **October.** "Always bullish" was right 56% of the time. The 13 models in the no-playbook arm averaged 45.2%, and across all arms 22 of 82 cells were significantly worse than a coin flip.
- **April.** "Always bullish" was right 80% of the time. One prompt arm averaged 47.8%.
- **June.** "Always bearish" was right 62% of the time. The same arm averaged 55.6%.

A model can sit above or below 50% for a whole month, and all that tells you is which way the market went.

## Test 4: fills at real prices

The replay engine's account returns were positive on average. Then every fill in 287 cells was matched against the option's own minute prices. Net is raw minus the advantage the engine's fill rule handed out, which ran from +0.2% to +2.8% per model-day and grew with the number of trades.

| Arm | Raw, per day | Net, per day |
|---|---|---|
| Prompt v9 | +0.60% | −0.13% |
| Prompt v7 | +0.72% | −0.11% |
| Prompt v2 | +0.58% | −0.34% |
| Prompt v7, high effort | +0.59% | −0.14% |
| Prompt v2, high effort | +0.16% | −0.56% |
| No playbook | +1.06% | +0.38% |

None of the 287 cells had a significantly positive net return, and 14 were significantly negative. The one positive row is the no-playbook arm. Its last-window gains come from November, which gets its own section at the end. Net still leaves out real bid-ask spreads, fees and market impact.

One model combined low hit rates with raw returns of +1.5% to +2.5% a day. After correction it landed between −0.17% and +0.29%.

## Test 5: follow the one lead until it breaks

All six passing cells belonged to one model, Llama 3.3 70B. In July to September five of its arms passed, between 58.5% and 62.2%. So I tried to break it.

- **New dates.** In October and November only the no-playbook arm passed: 63.7% over 37 days. That splits into 55.5% in October and 75.6% in November, against 68.2% for "always bearish" in November. Only November's 15 days were new. July to September had been re-cut from days already replayed.
- **New context.** I took all 5,676 moments at which the model had been asked (86 days, 66 a day) and asked again with an empty book. With the same prompt it scored 50.2%. With candles only and the date and ticker hidden, 46.0%: nine calls in ten followed the move since the open, which was right 47.0% of the time.

In the replay it held a position 96% of the time and offered a direction at only 7% of moments. When flat, its calls hit 54.4%. When restating the side it already held, mostly while that position was losing, 66.3%. That split was made after the fact, so it is a lead and not a result. If there is anything here, it is in managing a position and not in reading the tape.

## The same protocol on everything else

LLMs were one column. The others were fixed rules and small predictive models. A registered idea has a hypothesis, a frozen plan and a power calculation before any data is read. If it fails on the development years it stops there, and its held-out test period stays sealed. If it passes, the test period is read once. (1 bp is 0.01%.)

| Idea | Verdict |
| --- | --- |
| Overnight persistence in large caps | Passed every registered test, too thin to trade |
| Same-half-hour periodicity | Real, smaller than the spread |
| Opening-range breakout, long only | Not there |
| Post-earnings drift | Not there in large caps |
| Buy before earnings, sell after | Failed |
| Five-day reversal | Not there |
| Following 13F stock pickers | Failed |
| 12-month trend allocation in ETFs | Cuts drawdown, no clear alpha |
| Month-end rebalancing | Stopped in development, as planned |
| Minute-level ridge and GRU models | Significant, uneconomic |
| SPY intraday and overnight rules | None hold |

Only overnight persistence and 13F had their test periods opened; the other verdicts come from development data. The last two rows were not registered and are looser evidence: the predictive models' US test set was read three times.

The survivor is small. Rank 150 large caps by their last 21 overnight returns, buy the top fifth at the closing auction, sell at the next opening auction. The signal held in a test period read once (rank correlation +0.022, t 3.2). After a 1 bp cost it beats the same stocks' average by 1.4 bp a day (t 1.3) and holding SPY overnight by 0.8 bp (t 0.5). Another 0.7 bp of slippage per side erases it.

Four notes on those results:

- **A lookahead that looked like alpha.** The first 13F version showed +9.5% a year. The stock universe had been chosen with hindsight. Fixed, the same years fell from +8.1% to +0.8%.
- **A bar I moved.** The trend rule missed the bar I wrote down (t ≥ 2) and passed only one I loosened after seeing the result (t ≥ 1). It has no held-out period either. It is recorded as useful for drawdown and not as evidence of alpha, with the loosening on the page.
- **Nulls with a size.** The breakout test had an 88% chance of detecting a 20 bp-a-day effect, so an effect that large is ruled out. A null without a power calculation says nothing.
- **Costs measured, not assumed.** Median half-spreads in the 150 large caps were 5.8 bp at 09:35 and 1.4 bp at 15:30, so a rule that trades the open pays the widest spread of the day. The vendor's daily "open" is the first trade, not the auction print, and the two differ by 5 bp or more on a fifth of stock-days.

One LLM experiment belongs here too. Five models each read 1,105 earnings press releases and predicted the stock's reaction. For the main model, the correlation with the overnight gap was 0.88 on events it remembered and +0.31 on the 311 events past its measured cutoff (t 4.5). Dropping May, which it turned out to still remember, leaves +0.24, and October and November alone give +0.05. Against the open-to-close return, the only part I could have traded, it was −0.003. The model reads the release; by the open, the price already has. A forward test on about 170 releases that did not exist when the plan was frozen will be read once, after April 1, 2027.

## What is still untested

The LLM result is about direction, on one instrument. Sizing, exits and volatility calls were not tested, and neither were LLMs on overnight or allocation questions. The one lead above points at position management.

A model that never sleeps will run three hundred backtests before breakfast, and on the right day a handful of them will look like genius. The protocol is the part that can't be delegated.

## Then came November

One month doesn't fit the coin flip. From November 2 to 20, on days no model could remember, all 13 models in the no-playbook arm were right more often than wrong: 63.1% on average. Every one of them finished the last window net positive after the fill correction, between +0.10% and +2.28% a day.

Part of it is Test 3 again. The market fell, the models lean bearish, and a constant "bearish" was right 68.2% of the time. That beat 11 of the 13, and none of the 13 returns clears t = 2.

The rest is open. Two models did better than the constant bet, and one of them is the model whose lead broke in Test 5. The hit-rate baseline doesn't say whether a mechanical bearish account would have made as much money. Nothing here explains why models from different labs share the same lean. And fifteen trading days can't separate a lean that got lucky from a model that knows something.
