---
title: "A group is not an item"
when: "2026.09"
sort: 2026-09-21
summary: "A recommender for social circles. Recommending a group is closer to an introduction than a product: it has to fit, be alive, have room, and be safe to say yes to."
stat:
  - { k: "hit@5, every version", v: "0.266 to 0.276" }
  - { k: "random baseline", v: "0.190" }
repo: "https://github.com/annetta-zheng/circle-recommendations"
cover: ./covers/circle-recommendations-v2.webp
---

A recommender for social circles: small groups that meet around a shared topic, like negotiation or changing careers. The API takes a user and returns five circles to join, each with a reason the user can read: "You're interested in Negotiation — 13 posts this month and 10 open spots."

Recommending a group is closer to an introduction than to a product. A song the user skips costs nothing; a group the user joins means turning up among strangers. So the question is not whether the user will click but whether they will join and stay, and that changes what counts.

- **Fit, life and room.** A circle has to be on the user's topic, active this month, and open. A full circle is dropped outright, since no one can join it; a quiet one is only scored lower. Size has a sweet spot: small enough that everyone talks, big enough to survive a few absences.
- **Likeness helps, until it exposes the user.** People join groups of people like them: shared interests, the same city. Some likeness is private, though. A count of coworkers would tell the user who from their office is in a working mothers' circle, so company is only a filter the user can turn on, never a score or a number they are shown.
- **The network pulls toward the popular.** People in the user's circles who also belong to a candidate are a real signal, shown as a count, never names. It also favors big circles and people who join everything, so each co-member is discounted by how many circles they belong to, the signal stays small, and every list is judged on exposure, how many lists the most-shown circle lands in, as well as accuracy.
- **Near-duplicates crowd out choice.** Three negotiation circles are one choice, not three, so each further circle on the same topic is scaled down.
- **30% of users arrive with nothing stated.** The ranker steps down to interests read from the circles they are in and their bio, then to a sampler of healthy, open circles, one per topic.

The pipeline follows from that: filter, score, diversify, backfill, explain. The score is topic 0.45, activity 0.25, social 0.20, availability 0.05, co-membership 0.05, and every reason the user reads comes from a factor of their score.

The hard part is measurement. I also built leader signals and an exploration slot, and measured every version with leave-one-out over 384 held-out memberships. Every version scored between 0.266 and 0.276 hit@5, and a paired sign test separated none of them; only picking at random, at 0.190, fell clearly behind. Generated memberships follow topic and little else, so they cannot show whether a good leader or a nudge to explore makes anyone stay. So the plain ranker ships, and the rest waits behind a switch for real joins and departures to judge it.

The lesson I keep: a group is judged by who stays. Until you can see that, build the thing, measure it honestly, and ship it off when the numbers cannot tell it apart.
