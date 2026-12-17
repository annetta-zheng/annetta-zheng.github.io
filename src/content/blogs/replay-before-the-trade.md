---
title: "A correct fill doesn't make a good trade"
date: 2026-01-01
teaser: "Change a buy to a skip. Why does the account still own the option on the next row?"
summary: "Two accounts see the same market. One buys a call. What does the other one get to do with the money?"
draft: false
---

Imagine a spreadsheet with one row per minute. At 10:01 an order to buy a call on SPY fills. Change "buy" to "skip" and read the 10:02 row.

The account still owns the option.

The arithmetic is fine. Only the decision changed. The balance sheet still belongs to the original trade.

The engineering question is easy to turn into a test. An order goes out for two contracts. One fills. The account should gain one contract and cash should fall by the premium paid for it plus the fee. The test works no matter where SPY goes next.

The finance question comes one step earlier. Why pay the ask for that contract in the first place?

## What did the call have to beat?

Suppose SPY rallies that afternoon and the call sells at a profit. Was the timing good? Was this the right trade to pick out of a dozen possibilities? Did the exit catch the best part of the move?

Or would a buyer who picked a time at random have done just as well?

Start with the signal. It names an instrument, a time and a direction. The baseline submits an order every time the signal fires, using the same sizing rule and exit plan throughout.

If that plan holds up after costs, there are two ways to try to improve it. Would it help to skip some trades? Or could a different exit earn more from the same entries? The examples below use hypothetical trades.

<figure class="replay" aria-labelledby="replay-1">
<div class="rp-step">
<span class="rp-number">1</span>
<div><strong id="replay-1">Is the signal worth trading?</strong>
Compare net returns from following the signal, trading without it and staying in cash.</div>
</div>
<div class="rp-fork">
<div class="rp-step">
<span class="rp-number">2</span>
<div><strong>Which entries should be skipped?</strong>
Choose whether to take each trade.<br>Keep the size and exit rules fixed.</div>
</div>
<div class="rp-step">
<span class="rp-number">3</span>
<div><strong>When should the trade end?</strong>
Start from the same baseline fills.<br>At each step, hold or exit.</div>
</div>
</div>
<figcaption><b>Figure 1.</b> Test either branch against the original plan. The exit test includes every baseline fill, even on trades the entry rule would skip. All comparisons use the same prices and fill rules.</figcaption>
</figure>

**The signal.** It's surprisingly easy to build a control that still knows the answer. Suppose the signal claims to tell *when* to buy. A "no signal" strategy that buys at all the same timestamps gets the timing for free.

For a timing test, the control draws from all eligible minutes without seeing the trigger. It trades the same side and size, uses the same exit and trades about as often. For a *direction* test, the timestamps stay fixed and the control picks the side at random.

Cash belongs in both comparisons. A strategy can beat a bad alternative and still lose money.

**The entry.** Once a signal fires, the choice is whether to take it or pass. An entry selector has two benchmarks. One takes every signal. The other skips about as often as the selector does, at random.

**The exit.** Both accounts start from the same fill. One follows the written stop or time limit. The other lets a model decide each minute whether to hold or sell. Suppose the model does better and usually sells early. Could a timer do just as well?

At entry, the timer draws a holding period at random from the model's trades on earlier dates. If the model can stay past the planned exit, the timer gets that freedom too. That makes it possible to ask how much the model earns by choosing the moment to sell and how much it gets simply by spending less time at risk.

## What does skipping two trades buy?

Take four independent opportunities with equal initial risk. In order, they pay +$3, −$3, +$1 and −$1 before costs. Each round trip costs $1. The entry selector takes the first two.

For comparison, a blind rule picks two slots at random before the payoffs are known. All six possible pairs are equally likely.

<div class="scroll rp-table" tabindex="0" role="region" aria-label="Entry decisions and costs">
<table>
<thead><tr><th scope="col">Decision rule</th><th scope="col" class="r">Trades</th><th scope="col" class="r">Gross ($)</th><th scope="col" class="r">Costs paid ($)</th><th scope="col" class="r">Net ($)</th></tr></thead>
<tbody>
<tr><td>Take all four</td><td class="num">4</td><td class="num">0</td><td class="num">4</td><td class="num">−4</td></tr>
<tr><td>Selector: take the first two</td><td class="num">2</td><td class="num">0</td><td class="num">2</td><td class="num">−2</td></tr>
<tr><td>Blind rule: choose two (mean of all six pairs)</td><td class="num">2</td><td class="num">0</td><td class="num">2</td><td class="num">−2</td></tr>
<tr><td>Take none</td><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num">0</td></tr>
</tbody>
</table>
</div>

The first two rows make a good case for the selector. **It cut the loss in half.** How much of that came from choosing the right trades?

Of the six blind pairs, two beat the selector, two tied it and two did worse. The entire $2 improvement came from paying for two fewer trades. A blind pick saved just as much on average. Cash did better still.

Picking two of four works on paper because the number of opportunities is known in advance. At the opening bell, nobody knows how many signals the day will bring.

The replay can use the selector's acceptance rate on earlier dates. If it took 40% of the opportunities, the blind rule gets a 40% chance of saying yes as each new signal arrives. Across many runs with the same risk limits, how often does the blind rule beat the selector on total net profit over the same dates? Each skip contributes zero.

That's why gross profit and costs deserve separate columns. A rule that consistently avoids wide spreads might earn its keep even if it can't predict the next price move.

## Which loss did you mean?

The entry test assumes the payoff on each trade is known. Even with a fixed exit, that number can be badly wrong.

Suppose a trader buys a stock at $100 with a stop at $98 and a target of $104. The plan allows trading only during regular hours. The stock gaps down overnight, the stop fills at $96 on the open, and the stock closes at $104.

The spreadsheet shows **+4%** from entry to close. The account shows **−2R** before costs. The trader lost $4 a share, twice the $2 initially at risk. By the time the stock recovered, the position was gone.

Mark Kritzman gives a striking example in ["The Likelihood of Loss"](https://www.dmf.unisalento.it/~straf/allow_listing/fabio/fabio2.pdf#page=52) (*The Handbook of Risk*, ed. Ben Warwick, Wiley, 2003, pp. 35–41). He assumes a 10% expected annual return and 20% annual volatility. In his model, the probability of finishing ten years at least 10% below the starting value is 5.81%. The probability of touching that same threshold at any point in those ten years, measured continuously, is 58.85%.

The second question matters for a stop. Even a replay that advances one minute at a time can miss the answer. Suppose a single minute's range covers both the stop and a standing take-profit order. Which came first? Run the comparison both ways. If the winner changes, minute bars can't settle it.

Even when the timing is clear, the fill price matters. On [MES, the Micro E-mini S&P 500 future](https://www.cmegroup.com/markets/equities/sp/micro-e-mini-sandp-500), one index point is worth $5 per contract. One tick is a quarter of a point, or $1.25.

For a market order placed at a bar's close, suppose a buy fills one tick above the next bar's open and a sell one tick below it. That's $2.50 per contract for a round trip before commissions and exchange fees. One tick is a guess. If doubling it reverses the ranking, the choice of exit depends on how good that guess was.

## Ten winners or ninety?

Give two exit rules the same 100 entries at the same sizes. Every trade closes. One rule shows a gross profit on ten trades. The other does it ninety times.

<div class="scroll rp-table" tabindex="0" role="region" aria-label="Exit rule payoffs">
<table>
<thead><tr><th scope="col">Win rate</th><th scope="col" class="r">Average winner</th><th scope="col" class="r">Average loser</th><th scope="col" class="r">Gross P&amp;L on 100 trades</th><th scope="col" class="r">Gross per trade</th></tr></thead>
<tbody>
<tr><td>10%</td><td class="num">+$1,000</td><td class="num">−$100</td><td class="num">+$1,000</td><td class="num">+$10</td></tr>
<tr><td>90%</td><td class="num">+$100</td><td class="num">−$1,000</td><td class="num">−$1,000</td><td class="num">−$10</td></tr>
</tbody>
</table>
</div>

Before costs, one big winner in the first row pays for ten losses. In the second row it takes ten wins to cover one loss. The break-even win rates are 9.09% and 90.91%. Both rules are less than one percentage point from breaking even, on opposite sides.

For this example, charge $10 per round trip. The first rule gives up its entire profit. The second loses $20 a trade.

<figure class="replay" aria-labelledby="replay-2">
<div class="label">PAYOFF MODEL / BEFORE COSTS</div>
<div class="rp-title" id="replay-2">Win rate, payoff, and expected P&amp;L</div>
<div class="rp-eq"><i>z</i> = <i>p</i> × <i>r</i> − (1 − <i>p</i>)</div>
<div>p = win fraction, r = average win / average loss size</div>
<svg id="rp-surface" class="fig-svg" viewBox="0 0 680 550" role="img" tabindex="0" aria-describedby="rp-camera" aria-label="Expected gross P&amp;L per dollar of average loss. The surface crosses zero at p = 1 / (1 + r). At 10% wins with a payoff ratio of 10, the result is +0.10. At 90% wins with a ratio of 0.1, it is −0.01.">
<defs>
<linearGradient id="rp-blue" x1="0%" y1="80%" x2="100%" y2="0%">
<stop stop-color="#ecf5ff"/><stop offset=".45" stop-color="#94c2ff"/><stop offset="1" stop-color="#2860da"/>
</linearGradient>
<linearGradient id="rp-amber" x1="0%" y1="40%" x2="100%" y2="70%">
<stop stop-color="#ed995e"/><stop offset="1" stop-color="#fff1da"/>
</linearGradient>
</defs>
<g class="rp-plot" text-anchor="middle" fill="#3b4452" stroke-linejoin="round">
<path d="M108.6,365.8 108.6,145.6 269.8,22.5 269.8,242.7Z" fill="#f3f6fa" stroke="#cbd5e0" stroke-width="1" />
<path d="M269.8,242.7 269.8,22.5 591.4,134.2 591.4,354.4Z" fill="#eaf0f7" stroke="#cbd5e0" stroke-width="1" />
<path d="M108.6,365.8 269.8,242.7 591.4,354.4 430.2,477.5Z" fill="#e4ebf6" stroke="#8798b2" stroke-width="1" />
<path d="M108.6,365.8 269.8,242.7 591.4,354.4" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 369.8) rotate(0)" text-anchor="end">−1</text>
<path d="M108.6,345.8 269.8,222.7 591.4,334.4" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="5 4"/>
<text transform="translate(97.6 349.8) rotate(0)" text-anchor="end">0</text>
<path d="M108.6,305.7 269.8,182.6 591.4,294.3" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 309.7) rotate(0)" text-anchor="end">+2</text>
<path d="M108.6,265.7 269.8,142.6 591.4,254.3" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 269.7) rotate(0)" text-anchor="end">+4</text>
<path d="M108.6,225.7 269.8,102.6 591.4,214.3" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 229.7) rotate(0)" text-anchor="end">+6</text>
<path d="M108.6,185.6 269.8,62.5 591.4,174.3" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 189.6) rotate(0)" text-anchor="end">+8</text>
<path d="M108.6,145.6 269.8,22.5 591.4,134.2" fill="none" stroke="#c1ccda" stroke-width="1" />
<text transform="translate(97.6 149.6) rotate(0)" text-anchor="end">+10</text>
<path d="M140.8,377 302,253.8 302,33.7M446.3,465.2 124.7,353.5 124.7,133.3M172.9,388.1 334.1,265 334.1,44.8M462.4,452.9 140.8,341.2 140.8,121M205.1,399.3 366.3,276.2 366.3,56M478.6,440.6 157,328.8 157,108.7M237.2,410.5 398.5,287.4 398.5,67.2M494.7,428.3 173.1,316.5 173.1,96.4M269.4,421.6 430.6,298.5 430.6,78.4M510.8,415.9 189.2,304.2 189.2,84.1M301.5,432.8 462.8,309.7 462.8,89.5M526.9,403.6 205.3,291.9 205.3,71.7M333.7,444 494.9,320.9 494.9,100.7M543,391.3 221.4,279.6 221.4,59.4M365.9,455.2 527.1,332 527.1,111.9M559.2,379 237.6,267.3 237.6,47.1M398,466.3 559.2,343.2 559.2,123M575.3,366.7 253.7,255 253.7,34.8" fill="none" stroke="#aec0d5" stroke-width="0.8" opacity=".55"/>
<path d="M430.2,457.5 591.4,134.2 591.4,354.4 430.2,477.5Z" fill="#c6dcff" stroke="#6386bd" stroke-width="1" fill-opacity=".55"/>
<path d="M108.6,365.8 430.2,457.5 430.2,477.5Z" fill="#f6d0aa" stroke="#c68653" stroke-width="1" fill-opacity=".6"/>
<path d="M446.3,465.2 446.3,425.2M462.4,452.9 462.4,392.8M478.6,440.6 478.6,360.5M494.7,428.3 494.7,328.2M510.8,415.9 510.8,295.9M526.9,403.6 526.9,263.5M543,391.3 543,231.2M559.2,379 559.2,198.9M575.3,366.7 575.3,166.5M591.4,134.2 591.4,354.4" fill="none" stroke="#6a8fbf" stroke-width="1" stroke-dasharray="3 4"/>
<path d="M108.6,365.8 269.8,242.7 591.4,134.2 430.2,457.5Z" fill="url(#rp-blue)" stroke="#234d95" stroke-width="1.4" />
<path d="M299.1,232.8 293.8,238.1 288.7,243.2 283.7,248.3 279,253.4 274.5,258.3 270.2,263.2 266.1,268 262.3,272.8 258.6,277.5 255.2,282.1 252.1,286.6 249.2,291.1 246.5,295.6 244.2,300 242.1,304.4 240.3,308.7 238.9,313 237.7,317.3 237,321.5 236.5,325.7 236.5,330 236.9,334.2 237.7,338.4 239,342.6 240.8,346.9 243.1,351.2 245.9,355.6 249.3,360 253.4,364.5 258.1,369 263.5,373.7 269.6,378.5 276.4,383.4 284,388.4 292.4,393.5 301.5,398.7 311.4,404.1 321.9,409.6 333.1,415.1 344.8,420.6 356.7,426.2 368.8,431.6 380.6,436.8 392,441.6 402.6,446.1 411.9,450 419.6,453.2 425.4,455.5 429,457 430.2,457.5 108.6,365.8 269.8,242.7Z" fill="url(#rp-amber)" stroke="#ae6431" stroke-width="1.2" />
<path d="M140.8,374.9 302,231.8M124.7,353.5 446.3,425.2M172.9,384.1 334.1,221M140.8,341.2 462.4,392.8M205.1,393.3 366.3,210.1M157,328.8 478.6,360.5M237.2,402.5 398.5,199.3M173.1,316.5 494.7,328.2M269.4,411.6 430.6,188.4M189.2,304.2 510.8,295.9M301.5,420.8 462.8,177.6M205.3,291.9 526.9,263.5M333.7,430 494.9,166.8M221.4,279.6 543,231.2M365.9,439.1 527.1,155.9M237.6,267.3 559.2,198.9M398,448.3 559.2,145.1M253.7,255 575.3,166.5" fill="none" stroke="#143a68" stroke-width="1" stroke-opacity=".52"/>
<path d="M299.1,232.8 293.8,238.1 288.7,243.2 283.7,248.3 279,253.4 274.5,258.3 270.2,263.2 266.1,268 262.3,272.8 258.6,277.5 255.2,282.1 252.1,286.6 249.2,291.1 246.5,295.6 244.2,300 242.1,304.4 240.3,308.7 238.9,313 237.7,317.3 237,321.5 236.5,325.7 236.5,330 236.9,334.2 237.7,338.4 239,342.6 240.8,346.9 243.1,351.2 245.9,355.6 249.3,360 253.4,364.5 258.1,369 263.5,373.7 269.6,378.5 276.4,383.4 284,388.4 292.4,393.5 301.5,398.7 311.4,404.1 321.9,409.6 333.1,415.1 344.8,420.6 356.7,426.2 368.8,431.6 380.6,436.8 392,441.6 402.6,446.1 411.9,450 419.6,453.2 425.4,455.5 429,457 430.2,457.5" fill="none" stroke="#fff" stroke-width="5" />
<path d="M299.1,232.8 293.8,238.1 288.7,243.2 283.7,248.3 279,253.4 274.5,258.3 270.2,263.2 266.1,268 262.3,272.8 258.6,277.5 255.2,282.1 252.1,286.6 249.2,291.1 246.5,295.6 244.2,300 242.1,304.4 240.3,308.7 238.9,313 237.7,317.3 237,321.5 236.5,325.7 236.5,330 236.9,334.2 237.7,338.4 239,342.6 240.8,346.9 243.1,351.2 245.9,355.6 249.3,360 253.4,364.5 258.1,369 263.5,373.7 269.6,378.5 276.4,383.4 284,388.4 292.4,393.5 301.5,398.7 311.4,404.1 321.9,409.6 333.1,415.1 344.8,420.6 356.7,426.2 368.8,431.6 380.6,436.8 392,441.6 402.6,446.1 411.9,450 419.6,453.2 425.4,455.5 429,457 430.2,457.5" fill="none" stroke="#13263e" stroke-width="2.8" />
<text transform="translate(49.6 255.7) rotate(-90)" class="rp-axis-title">P&L per $1 of loss (z)</text>
<text transform="translate(100.6 386.8) rotate(0)" >0%</text>
<text transform="translate(181 414.7) rotate(0)" >25%</text>
<text transform="translate(261.4 442.6) rotate(0)" >50%</text>
<text transform="translate(341.8 470.6) rotate(0)" >75%</text>
<text transform="translate(422.2 498.5) rotate(0)" >100%</text>
<text transform="translate(478.4 464.9) rotate(0)" >2</text>
<text transform="translate(510.7 440.3) rotate(0)" >4</text>
<text transform="translate(542.9 415.6) rotate(0)" >6</text>
<text transform="translate(575.2 391) rotate(0)" >8</text>
<text transform="translate(607.4 366.4) rotate(0)" >10</text>
<text transform="translate(252.4 468.6) rotate(19.2)" class="rp-axis-title">Win rate (p)</text>
<text transform="translate(553.8 452.9) rotate(-37.4)" class="rp-axis-title">Payoff ratio (r)</text>
<path d="M302,231.8 302,192.8" fill="none" stroke="#144dcc" stroke-width="1.7" /><circle cx="302" cy="231.8" r="6.5" fill="#144dcc" stroke="white" stroke-width="2.5"/>
<text transform="translate(302 185.8) rotate(0)" class="rp-dot" fill="#144dcc">+0.10</text>
<path d="M399.6,445.3 399.6,406.3" fill="none" stroke="#a54816" stroke-width="1.7" /><circle cx="399.6" cy="445.3" r="6.5" fill="#a54816" stroke="white" stroke-width="2.5"/>
<text transform="translate(399.6 399.3) rotate(0)" class="rp-dot" fill="#a54816">−0.01</text>
</g>
</svg>
<div class="rp-tools" id="rp-camera" hidden>
<span>Drag to rotate or use the arrow keys</span>
<button type="button">Reset view</button>
</div>
<div class="rp-key">
<span><i style="background:#f3b37f"></i>Negative</span>
<span><i style="background:#82b4ff"></i>Positive</span>
<span><i style="background:var(--ink);height:3px"></i>Break-even: z = 0</span>
</div>
<div class="rp-pairs">
<strong>The two example rules</strong>
<div><b style="color:var(--accent)">10% wins · 10:1 payoff</b><br>z = +0.10 per $1 of average loss<br>$100 loss unit → +$10 per trade</div>
<div><b style="color:var(--rp-loss)">90% wins · 1:10 payoff</b><br>z = −0.01 per $1 of average loss<br>$1,000 loss unit → −$10 per trade</div>
</div>
<figcaption><b>Figure 2.</b> The dark line marks break-even. Height measures gross P&L per dollar of average loss. The blue dot is 0.10 above zero and the brown dot just 0.01 below it. Both are $10 from break-even per trade because the two loss sizes differ by a factor of ten.</figcaption>
</figure>

<script>
(() => {
  const chart = document.getElementById('rp-surface');
  const controls = document.getElementById('rp-camera');
  const radians = Math.PI / 180;
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const round = x => Math.round(x * 10) / 10;
  let yaw, tilt, drag;
  function draw(angle = 34, elevation = 31) {
    yaw = clamp(angle, 12, 68);
    const a = Math.sin(yaw * radians), b = Math.cos(yaw * radians);
    // Keep the far edge visible as the surface turns.
    tilt = clamp(elevation, Math.atan(245 * a / 370) / radians + 2, 58);
    const s = Math.sin(tilt * radians), c = Math.cos(tilt * radians);
    const scale = Math.min(1.1, 455 / ((370 * a + 275 * b) * s + 245 * c));
    // Orthographic projection. One unit along the vertical axis is $1 per $1 of average loss.
    function point(p, r, z = p * (r + 1) - 1) {
      const x = (p - .5) * 370, y = (r - 5) * 27.5, h = (z - 4.5) * 245 / 11;
      return [round(350 + scale * (x * b + y * a)), round(250 + scale * ((x * a - y * b) * s - h * c))];
    }
    const line = (...pts) => 'M' + pts.join(' ');
    const polygon = (...pts) => line(...pts) + 'Z';
    const origin = point(0, 0), back = point(0, 10), peak = point(1, 10), front = point(1, 0);
    const base = point(1, 10, -1), foot = point(1, 0, -1);
    let art = '';
    function path(d, fill, stroke = 'none', width = 1, extra = '') {
      art += '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" ' + extra + '/>';
    }
    function label([x,y], value, dx = 0, dy = 0, angle = 0, extra = '') {
      art += '<text transform="translate(' + round(x+dx) + ' ' + round(y+dy) + ') rotate(' + round(angle) + ')" ' + extra + '>' + value + '</text>';
    }
    // Rear walls, level guides and the footprint of the surface.
    path(polygon(origin, point(0,0,10), point(0,10,10), back), '#f3f6fa', '#cbd5e0');
    path(polygon(back, point(0,10,10), peak, base), '#eaf0f7', '#cbd5e0');
    path(polygon(origin, back, base, foot), '#e4ebf6', '#8798b2');
    for (const z of [-1,0,2,4,6,8,10]) {
      const left = point(0,0,z);
      path(line(left, point(0,10,z), point(1,10,z)), 'none', z === 0 ? '#64748b' : '#c1ccda', 1, z === 0 ? 'stroke-dasharray="5 4"' : '');
      label(left, z > 0 ? '+' + z : z === -1 ? '−1' : '0', -11, 4, 0, 'text-anchor="end"');
    }
    let grid = '', mesh = '', ribs = '';
    for (let i = 1; i < 10; i++) {
      const p = i / 10;
      grid += line(point(p,0,-1), point(p,10,-1), point(p,10,10)) + line(point(1,i,-1), point(0,i,-1), point(0,i,10));
      mesh += line(point(p,0),point(p,10)) + line(point(0,i),point(1,i));
      ribs += line(point(1,i,-1),point(1,i));
    }
    path(grid, 'none', '#aec0d5', .8, 'opacity=".55"');
    path(polygon(front,peak,base,foot), '#c6dcff', '#6386bd', 1, 'fill-opacity=".55"');
    path(polygon(origin,front,foot), '#f6d0aa', '#c68653', 1, 'fill-opacity=".6"');
    path(ribs + line(peak,base), 'none', '#6a8fbf', 1, 'stroke-dasharray="3 4"');
    path(polygon(origin,back,peak,front), 'url(#rp-blue)', '#234d95', 1.4);
    // The zero contour has p = 1 / (1 + r). Sample more finely near r = 0.
    const zero = Array.from({length: 51}, (_, i) => {
      const r = 10 * (1 - i / 50) ** 2;
      return point(1 / (1 + r), r, 0);
    });
    path(polygon(...zero,origin,back), 'url(#rp-amber)', '#ae6431', 1.2);
    path(mesh, 'none', '#143a68', 1, 'stroke-opacity=".52"');
    path(line(...zero), 'none', '#fff', 5);
    path(line(...zero), 'none', '#13263e', 2.8);
    // Labels follow each projected axis.
    label(point(0,0,4.5), 'P&L per $1 of loss (z)', -59, 0, -90, 'class="rp-axis-title"');
    const pAngle = Math.atan2(a*s, b) / radians, rAngle = Math.atan2(-b*s, a) / radians;
    for (const p of [0,.25,.5,.75,1]) label(point(p,0,-1), p*100+'%', -8, 21);
    for (const r of [2,4,6,8,10]) label(point(1,r,-1), r, 16, 12);
    label(point(.5,0,-1), 'Win rate (p)', -17, 47, pAngle, 'class="rp-axis-title"');
    label(point(1,5,-1), 'Payoff ratio (r)', 43, 37, rAngle, 'class="rp-axis-title"');
    for (const [p,r,color] of [[.1,10,'#144dcc'],[.9,.1,'#a54816']]) {
      const [x,y] = point(p,r), z = p * (r+1) - 1;
      path(line([x,y],[x,y-39]),'none',color,1.7);
      art += '<circle cx="'+x+'" cy="'+y+'" r="6.5" fill="'+color+'" stroke="white" stroke-width="2.5"/>';
      label([x,y], (z > 0 ? '+' : '−') + Math.abs(z).toFixed(2), 0,-46,0,'class="rp-dot" fill="'+color+'"');
    }
    chart.querySelector('.rp-plot').innerHTML = art;
  }
  chart.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    chart.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, yaw, tilt };
  });
  chart.addEventListener('pointermove', e => {
    if (!drag || !chart.hasPointerCapture(e.pointerId)) return;
    draw(drag.yaw - (e.clientX - drag.x) / 4, drag.tilt - (e.clientY - drag.y) / 4);
  });
  chart.addEventListener('lostpointercapture', () => { drag = null; });
  chart.addEventListener('keydown', e => {
    const delta = {ArrowLeft:[4,0],ArrowRight:[-4,0],ArrowUp:[0,4],ArrowDown:[0,-4]}[e.key];
    if (!delta) return;
    e.preventDefault();
    draw(yaw + delta[0], tilt + delta[1]);
  });
  controls.querySelector('button').addEventListener('click', () => draw());
  draw();
  controls.hidden = false;
})();
</script>

Andrew B. Weisman gives a more uncomfortable example in the same *Handbook* (pp. 249–251). His hypothetical manager sells fairly valued options every month. In Weisman's example the expected gain from selling the options is zero, yet the premiums can make the manager look talented for years before a large loss arrives.

Go back to the hundred trades and pause the replay after nine. Suppose the first rule has lost $100 each time and the second has made $100 each time. One account is down $900. The other is up $900 with a perfect record.

Advance one trade. The first makes $1,000 and the second loses $1,000. The same ten entries now show +$100 and −$100 before costs.

<figure class="replay" aria-labelledby="replay-3">
<div class="label">ILLUSTRATION / NOT BACKTEST DATA</div>
<div class="rp-title" id="replay-3">The P&amp;L behind the win rate</div>
<div>Cumulative gross P&L in dollars, after each trade closes.</div>
<div class="rp-series">
<span><i></i>10% win rate: +$1,000 on a win / −$100 on a loss</span>
<span><i></i>90% win rate: +$100 on a win / −$1,000 on a loss</span>
</div>
<!-- Illustrative large moves on trades 10, 16, 31, 43, 49, 62, 68, 82, 89, 98. Both panels use the same sequence. -->
<strong>First ten trades</strong>
<svg class="fig-svg" viewBox="-8 0 616 250" role="img" aria-label="At trade 9 the 10% rule is down $900 and the 90% rule is up $900. Trade 10 reverses their ranking to +$100 and −$100.">
<path d="M76 32H516 M76 72H516 M76 152H516 M76 192H516" stroke="var(--rule)"/>
<path d="M76 112H516" stroke="#8490a0"/>
<g class="rp-axis" text-anchor="end">
<text x="64" y="37">+$1,000</text><text x="64" y="117">$0</text><text x="64" y="197">−$1,000</text>
<text x="55" y="236" text-anchor="end">Trade</text>
<text x="76" y="236" text-anchor="middle">0</text>
<text x="120" y="236" text-anchor="middle">1</text>
<text x="164" y="236" text-anchor="middle">2</text>
<text x="208" y="236" text-anchor="middle">3</text>
<text x="252" y="236" text-anchor="middle">4</text>
<text x="296" y="236" text-anchor="middle">5</text>
<text x="340" y="236" text-anchor="middle">6</text>
<text x="384" y="236" text-anchor="middle">7</text>
<text x="428" y="236" text-anchor="middle">8</text>
<text x="472" y="236" text-anchor="middle">9</text>
<text x="516" y="236" text-anchor="middle">10</text>
</g>
<g font-weight="600">
<path d="M76,112 472,184 516,104" stroke="var(--accent)" fill="none" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="120" cy="120" r="3.8" fill="var(--accent)"/>
<circle cx="164" cy="128" r="3.8" fill="var(--accent)"/>
<circle cx="208" cy="136" r="3.8" fill="var(--accent)"/>
<circle cx="252" cy="144" r="3.8" fill="var(--accent)"/>
<circle cx="296" cy="152" r="3.8" fill="var(--accent)"/>
<circle cx="340" cy="160" r="3.8" fill="var(--accent)"/>
<circle cx="384" cy="168" r="3.8" fill="var(--accent)"/>
<circle cx="428" cy="176" r="3.8" fill="var(--accent)"/>
<circle cx="472" cy="184" r="3.8" fill="var(--accent)"/>
<text x="472" y="207" text-anchor="middle" fill="var(--accent)">−$900</text>
<circle cx="516" cy="104" r="4" fill="var(--accent)"/>
<text x="526" y="103" fill="var(--accent)">+$100</text>
<path d="M76,112 472,40 516,120" stroke="var(--rp-loss)" fill="none" stroke-width="2.8" stroke-linejoin="round" stroke-dasharray="6 3"/>
<circle cx="120" cy="104" r="3.8" fill="var(--rp-loss)"/>
<circle cx="164" cy="96" r="3.8" fill="var(--rp-loss)"/>
<circle cx="208" cy="88" r="3.8" fill="var(--rp-loss)"/>
<circle cx="252" cy="80" r="3.8" fill="var(--rp-loss)"/>
<circle cx="296" cy="72" r="3.8" fill="var(--rp-loss)"/>
<circle cx="340" cy="64" r="3.8" fill="var(--rp-loss)"/>
<circle cx="384" cy="56" r="3.8" fill="var(--rp-loss)"/>
<circle cx="428" cy="48" r="3.8" fill="var(--rp-loss)"/>
<circle cx="472" cy="40" r="3.8" fill="var(--rp-loss)"/>
<text x="472" y="27" text-anchor="middle" fill="var(--rp-loss)">+$900</text>
<circle cx="516" cy="120" r="4" fill="var(--rp-loss)"/>
<text x="526" y="131" fill="var(--rp-loss)">−$100</text>
</g>
</svg>
<strong>Same sequence, all 100 trades</strong>
<svg class="fig-svg" viewBox="-8 0 616 250" role="img" aria-label="Across the same 100 trades the two paths mirror each other. The 10% rule finishes at +$1,000 and the 90% rule at −$1,000.">
<rect x="76" y="12" width="44" height="200" fill="#eaf0fc"/>
<path d="M76 32H516 M76 72H516 M76 152H516 M76 192H516" stroke="var(--rule)"/>
<path d="M76 112H516" stroke="#8490a0"/>
<g class="rp-axis" text-anchor="end">
<text x="64" y="37">+$1,000</text><text x="64" y="117">$0</text><text x="64" y="197">−$1,000</text>
<text x="55" y="236" text-anchor="end">Trade</text>
<text x="76" y="236" text-anchor="middle">0</text>
<text x="120" y="236" text-anchor="middle">10</text>
<text x="164" y="236" text-anchor="middle">20</text>
<text x="208" y="236" text-anchor="middle">30</text>
<text x="252" y="236" text-anchor="middle">40</text>
<text x="296" y="236" text-anchor="middle">50</text>
<text x="340" y="236" text-anchor="middle">60</text>
<text x="384" y="236" text-anchor="middle">70</text>
<text x="428" y="236" text-anchor="middle">80</text>
<text x="472" y="236" text-anchor="middle">90</text>
<text x="516" y="236" text-anchor="middle">100</text>
</g>
<g font-weight="600">
<path d="M76,112 115.6,184 120,104 142,144 146.4,64 208,176 212.4,96 260.8,184 265.2,104 287.2,144 291.6,64 344.4,160 348.8,80 370.8,120 375.2,40 432.4,144 436.8,64 463.2,112 467.6,32 502.8,96 507.2,16 516,32" stroke="var(--accent)" fill="none" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="516" cy="32" r="4" fill="var(--accent)"/>
<text x="526" y="37" fill="var(--accent)">+$1,000</text>
<path d="M76,112 115.6,40 120,120 142,80 146.4,160 208,48 212.4,128 260.8,40 265.2,120 287.2,80 291.6,160 344.4,64 348.8,144 370.8,104 375.2,184 432.4,80 436.8,160 463.2,112 467.6,192 502.8,128 507.2,208 516,192" stroke="var(--rp-loss)" fill="none" stroke-width="2.8" stroke-linejoin="round" stroke-dasharray="6 3"/>
<circle cx="516" cy="192" r="4" fill="var(--rp-loss)"/>
<text x="526" y="197" fill="var(--rp-loss)">−$1,000</text>
</g>
</svg>
<div>All trades taken. No trading costs or drawdown halt.</div>
<figcaption><b>Figure 3.</b> The top chart zooms in on the shaded part of the lower one. In this example the large wins and losses occur on the same trades. Rearranging them can change the drawdowns along the way while leaving final gross P&L unchanged.</figcaption>
</figure>

Those ten big winners are the first fills worth checking in a backtest. Replace just one with a $100 loss and the win rate falls a single point, from 10% to 9%. Gross profit goes from +$1,000 to −$100.

Could the account even have taken trade ten? If a $900 drawdown had halted trading after trade nine, the recovery would exist only on the worksheet.

## Take the trade or wait?

Pause the replay at 10:01. A signal fires for a call on SPY. The account has room for one position. How good does this trade have to be to use that spot?

If every trade were independent, the calculation would be fairly simple. Hold size and exit fixed, estimate what the trade would earn after costs, and compare it with zero for passing. A shallow decision tree could learn that estimate from earlier trades. Only trades that opened and closed inside the training period would supply labels. Missing prices would leave a trade unlabeled.

With room for one position, passing keeps the account free to trade later. **What is waiting worth at 10:01?**

One way to estimate it is to look for similar mornings on earlier dates. Match them on the spread, recent volatility and signal strength as they stood at 10:01. Replay each morning twice from the same starting account.

- **Take the call.** Submit the order. If it fills, the account has to free up the spot before it can take another trade.
- **Wait.** Skip this signal. When the next one arrives, the account can take it or pass again. Some days nothing else comes along.

After that first decision, both accounts follow the same rules for the rest of the day. Each keeps its own cash, positions, working orders and remaining risk budget. At the close, mark any open positions to market and compare how much each account gained or lost since 10:01, after costs.

Suppose the account that buys the call gains $12 on average by the close. The one that waits gains $8. If both choices fit the risk limits, a rule that favors the higher expected net profit would buy. The interesting number is **the $4 difference**. If the spread widens before the order goes out and adds $5 to the cost of buying, all else equal, the comparison becomes $7 against $8. The same rule now says wait.

That's a decision a trader, a fixed rule or an autonomous agent could make. Before the clock advances, the replay should record the choice, the information behind it and what would have changed it.

Now let the clock run. A few minutes later, while the first account still holds the call, a signal fires in MES. The account that waited takes it. By the close the call has made $40 and the futures trade has made $100, both after costs.

Waiting won by $60 that day. At 10:01 nobody knew the MES signal was coming.

To test the decision, replay both choices on fresh dates and group the mornings by what the rule chose at 10:01. When it says wait, does waiting earn more on average? When it says buy, does the call earn enough to justify giving up the spot?

## Who's on the other side?

The experiment so far starts with three words. *A signal appears.* That leaves out the hardest question. Why would anyone on the other side offer a good price?

Suppose a seller has to finish a large order by a deadline. A buyer can afford to wait. The seller might accept a lower price to get the order done. If the price recovers once the selling stops, how much of that recovery could the buyer keep after paying the spread?

The buyer can't see the seller's deadline on a price chart. A testable rule has to say what would be visible while the selling is still underway, when to buy, how soon the price should recover and what would invalidate the idea.

<figure class="replay" aria-labelledby="replay-4">
<div class="rp-title" id="replay-4">What triggers a signal?</div>
<div class="rp-sequence">
<div class="rp-step">
<span class="rp-number">1</span>
<div><strong>Freeze one definition</strong>
Who pays, and over what horizon?<br>One rule for stocks, index ETFs, MES and MNQ.</div>
</div>
<div class="rp-step">
<span class="rp-number">2</span>
<div><strong>Scan each completed bar</strong>
Update features using only available prices.<br>No new pattern? Wait for the next bar.</div>
</div>
<div class="rp-step">
<span class="rp-number">3</span>
<div><strong>Emit one event</strong>
Instrument · visible time · direction · invalidation</div>
</div>
</div>
<figcaption><b>Figure 4.</b> The rule stays fixed. The scanner updates the inputs every minute and records an event only when the condition first becomes true.</figcaption>
</figure>

Can the same rule work on individual stocks, index ETFs and two micro futures, MES and its Nasdaq-100 counterpart, MNQ? A two-point move means different things across those markets. One way to compare them is to measure each move against what's usual for that instrument at that time of day, using only earlier data. Picking four thresholds after seeing four backtests gives each market a different rule.

The timestamp matters. A minute bar stamped 10:00 by its opening time has no final high until 10:01. A signal that needs the completed bar can first fire at 10:01. If the close confirms the signal, it's already too late to claim a fill at that close. And if the condition stays true for five more minutes, that's still one signal.

There's a cheap test for this. Cut the price feed at noon and run the scanner again. Every morning signal should appear at exactly the same time for exactly the same reason. If one moves or disappears, the afternoon has somehow found its way into a morning decision.

## The next row

Once the signal, trading rules and cost assumptions are fixed, the test moves to fresh dates. For each market, how much did the strategy earn after costs compared with each alternative? How much of the difference came from a handful of days?

SPY and MES both follow the S&P 500. Agreement between them counts as one lead. What's interesting is whether the rule survives the change in trading hours, contract size and costs without any retuning.

If blind entries do just as well after costs, what happened to the supposed advantage of buying from a seller in a hurry? Maybe the price recovered too slowly. Maybe the spread ate the entire recovery. Either explanation gives the next experiment a question to answer. The old result stands.

Back in the spreadsheet, start two accounts with the same cash and no positions. At 10:01 one buys the call and the other passes. Suppose the 10:02 row says "sell to close."

Only one account has an option to sell. The other still has the money and the rest of the day to do something with it. Both accounts see the same next price. Each needs its own next row.

The fill shows what the buyer paid for the call. The second account shows what the buyer gave up.

<style>
.rp-table { container-type: inline-size; }
@container (max-width: 640px) {
  .prose .rp-table th, .prose .rp-table td:first-child { white-space: normal; line-height: 1.4; }
  .prose .rp-table th, .prose .rp-table td { padding-right: 6px; }
  .prose .rp-table th { vertical-align: bottom; }
  .prose .rp-table td { font-size: 14px; }
  .prose .rp-table td.num { font-size: 11px; }
}
.replay {
  --rp-loss: #a54816;
  container-type: inline-size;
  border-top: 1px solid var(--ink);
  padding-top: 16px;
  font-size: 15px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.replay .label { letter-spacing: .05em; }
.replay .rp-title { margin: 4px 0 16px; font: 500 23px/1.2 var(--display); letter-spacing: -.015em; }
.replay strong { display: block; font-size: 17px; font-weight: 600; }
.replay > .rp-step strong { font: 500 23px/1.3 var(--display); margin-bottom: 4px; }
.replay figcaption { border-top: 1px solid var(--rule); padding-top: 10px; }
.replay .rp-step { display: flex; gap: 14px; align-items: baseline; padding: 14px 12px; background: #eef3fb; }
.replay .rp-number { flex: none; text-align: center; font: 500 13px/26px var(--mono); width: 26px; color: white; background: var(--accent); border-radius: 50%; }
.replay .rp-fork, .replay .rp-pairs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.replay .rp-fork { position: relative; padding-top: 32px; }
.replay .rp-fork::before, .replay .rp-fork::after { content: ""; position: absolute; top: 0; height: 16px; left: 50%; border-left: 1px solid var(--accent); }
.replay .rp-fork::after { top: 16px; left: 25%; right: 25%; border: 1px solid var(--accent); border-bottom: 0; }
.replay .rp-sequence .rp-step { position: relative; margin-bottom: 23px; }
.replay .rp-sequence .rp-step:not(:last-child)::before { position: absolute; content: "↓"; left: 18px; bottom: -23px; font: 20px/23px var(--sans); color: var(--accent); }
#rp-surface { font-size: 14px; cursor: grab; touch-action: none; user-select: none; }
#rp-surface:active { cursor: grabbing; }
#rp-surface:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
#rp-surface .rp-axis-title { font-weight: 600; font-size: 16px; fill: var(--ink); }
#rp-surface .rp-dot { font-weight: 700; font-size: 18px; stroke: var(--paper); stroke-width: 6px; paint-order: stroke; }
.replay .rp-tools:not([hidden]) { display: flex; align-items: center; justify-content: center; gap: 16px; color: var(--muted); font-size: 13px; margin: 8px 0 14px; }
.replay .rp-tools button { background: transparent; border: none; padding: 3px 0; font: inherit; color: var(--accent); cursor: pointer; }
.replay .rp-tools button:hover { text-decoration: underline; }
.replay .rp-eq { font: 21px/1.6 Georgia, serif; }
.replay .fig-svg { font-size: clamp(12px, calc(25px - 1.8cqw), 19px); }
.replay .rp-axis { fill: var(--soft); }
.replay .rp-key, .replay .rp-series { display: flex; flex-wrap: wrap; gap: 6px 20px; font-size: 14px; }
.replay .rp-key { justify-content: center; }
.replay .rp-key i, .replay .rp-series i { display: inline-block; vertical-align: middle; width: 22px; height: 11px; margin-right: 7px; }
.replay .rp-pairs { border-top: 1px solid var(--rule); padding-top: 12px; margin-top: 18px; row-gap: 6px; }
.replay .rp-pairs strong { grid-column: 1 / -1; }
.replay .rp-series { margin-top: 8px; }
.replay .rp-series i { border-top: 3px solid var(--accent); height: 3px; }
.replay .rp-series span + span i { border-top: 3px dashed var(--rp-loss); }
.replay > strong { margin-top: 20px; }
@container (max-width: 540px) {
  .replay .rp-pairs, .replay .rp-fork { grid-template-columns: 1fr; row-gap: 12px; }
  .replay .rp-fork { padding: 12px 0 0 25px; }
  .replay .rp-fork::before, .replay .rp-fork::after { display: none; }
  .replay .rp-fork .rp-step { position: relative; }
  .replay .rp-fork .rp-step::before { content: ""; position: absolute; top: -12px; bottom: 50%; left: -16px; width: 16px; border: solid var(--accent); border-width: 0 0 1px 1px; }
  .replay .rp-fork .rp-step:first-child::after { content: ""; position: absolute; top: 50%; bottom: 0; left: -16px; border-left: 1px solid var(--accent); }
  .replay .rp-key { font-size: 12px; column-gap: 10px; }
}
</style>
