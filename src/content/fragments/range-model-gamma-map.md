---
title: "A range model and a gamma map"
when: "2026.08"
sort: 2026-08-01
summary: "Two inputs to my pre-market plan in TradePro that answer different questions about the same open."
draft: false
cover: ./covers/range-model-gamma-map-v2.webp
---

Both feed the SPX plan I write before the open. One says how far the day is likely to go, the other says which prices are likely to matter along the way.

**The range model: how far.** A LightGBM model trained on SPX daily bars and VIX estimates, before the open, how far the session will travel above its open and how far below. Each side gets its own threshold, set so the day's high stays under the upper one about 80% of the time, and the low stays above the lower one about as often. Before the open it works from the previous close. Once the first one-minute bar prints, it re-anchors on the real open. Each morning's prediction is frozen before the bell and scored against the session afterwards, so the record can't be quietly revised.

One thing I had to learn to say carefully: two 80% sides do not make an 80% band. Out of sample, the two together have held the whole day only about 59% of the time.

**The gamma map: where.** From options open interest it estimates how much hedging dealers would need at each strike. It marks the flip, where their net gamma changes sign, and the call and put walls, where it piles up. Above the flip, that hedging tends to lean against moves. Below it, the hedging tends to push with them. The map names prices but says nothing about how far the day will go. It also rests on an assumption about which side of each option dealers hold, so I keep FlashAlpha, Barchart and my own OPRA-derived version side by side rather than averaging them.

**Together.** The range sets how much room the day probably has. The map marks which levels inside that room deserve attention, and which ones sit too far out to matter today. For now the model sees only price and volatility. A second version with gamma features is waiting for enough sessions to train on, so putting the two together is still my job.
