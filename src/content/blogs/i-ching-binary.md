---
title: "Yin is 0, yang is 1"
date: 2024-12-15
teaser: "The I Ching as the oldest surviving two-symbol encoding, and why it is not binary arithmetic."
summary: "The I Ching wrote every combination of six two-valued lines more than two thousand years before Leibniz wrote binary arithmetic. What it had, what it did not, and how its numbers became two."
draft: false
---

In the spring of 1703 Gottfried Leibniz opened a letter from Joachim Bouvet, a French Jesuit at the Kangxi court in Beijing. It was dated 4 November 1701. Inside was a diagram of the sixty-four hexagrams of the I Ching, the <span class="zh">易经</span>, laid out in the order the Song philosopher Shao Yong <span class="zh">邵雍</span> had given them six centuries earlier.

Leibniz had worked out binary arithmetic in 1679 and had written to Bouvet about it. Reading each broken line as 0 and each solid line as 1, he saw Shao Yong's diagram count from 0 to 63. He finished the paper he owed the Paris Academy and gave it a long title: <em>Explication de l'Arithmétique Binaire, qui se sert des seuls caractères 0 et 1; avec des remarques sur son utilité, et sur ce qu'elle donne le sens des anciennes figures chinoises de Fohy</em>. Binary arithmetic, he wrote, explains the old Chinese figures of Fuxi <span class="zh">伏羲</span>.

That story usually ends with the I Ching as an early computer. I think the true version is narrower and more interesting. The I Ching is the oldest surviving system that sorts the world into exactly two values and writes out every combination of them. It is not binary arithmetic: nobody in the tradition added two hexagrams or carried a digit. What the tradition built, in stages over two thousand years, was the encoding. The arithmetic came last, and from outside.

## Two symbols, three places

There are two kinds of line. Yang <span class="zh">阳</span> is unbroken. Yin <span class="zh">阴</span> is broken in the middle. Stack three of them and you get a trigram, a <span class="zh">卦</span>; there are 2 × 2 × 2 = 8 of them, the <span class="zh">八卦</span>. Stack two trigrams and you get a hexagram: 2⁶ = 64.

Lines are read from the bottom up, the way a plant grows. If you write yang as 1 and yin as 0 and treat the bottom line as the highest bit, each trigram is a three-bit number. Click the lines below to flip them.

<figure>
<div class="toy" id="toy">
<div class="lines" role="group" aria-label="Trigram lines, top to bottom">
<button class="ln" data-i="2" aria-pressed="true" aria-label="Top line"><i></i><span>top · bit 0</span></button>
<button class="ln" data-i="1" aria-pressed="true" aria-label="Middle line"><i></i><span>middle · bit 1</span></button>
<button class="ln" data-i="0" aria-pressed="true" aria-label="Bottom line"><i></i><span>bottom · bit 2</span></button>
</div>
<dl class="read" aria-live="polite">
<dt>trigram</dt><dd><span class="big" id="t-zh">乾</span> <span class="py" id="t-py">qián, heaven</span></dd>
<dt>bits</dt><dd class="bits" id="t-bits">111</dd>
<dt>value</dt><dd id="t-val">7</dd>
<dt>xiantian order</dt><dd><span id="t-ord">1</span> = 8 − <span id="t-val2">7</span></dd>
<dt>opposite</dt><dd id="t-opp">坤 000</dd>
</dl>
<p class="toy-hint">Each line is one bit. Three clicks reach every one of the eight.</p>
</div>
<figcaption><b>Fig. 1</b> A trigram as a three-bit register. "Xiantian order" is the traditional numbering explained below.</figcaption>
</figure>

Tradition gives the eight trigrams a fixed order, memorised as <span class="zh">乾一兑二离三震四巽五坎六艮七坤八</span>: qian one, dui two, li three, and so on down to kun eight. Put the bits next to it and the order turns out to be a countdown.

<figure>
<div class="scroll">
<table>
<thead><tr><th>Lines</th><th>Trigram</th><th>Image</th><th class="r">Bits</th><th class="r">Value</th><th class="r">Order</th></tr></thead>
<tbody>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="乾 111"><rect x="0.0" y="0.0" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="26.0" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">乾</span> <span class="py">qián</span></td><td>heaven</td><td class="num">111</td><td class="num">7</td><td class="num">1</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="兑 110"><rect x="0.0" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="26.0" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">兑</span> <span class="py">duì</span></td><td>lake</td><td class="num">110</td><td class="num">6</td><td class="num">2</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="离 101"><rect x="0.0" y="0.0" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="26.0" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">离</span> <span class="py">lí</span></td><td>fire</td><td class="num">101</td><td class="num">5</td><td class="num">3</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="震 100"><rect x="0.0" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="26.0" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">震</span> <span class="py">zhèn</span></td><td>thunder</td><td class="num">100</td><td class="num">4</td><td class="num">4</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="巽 011"><rect x="0.0" y="0.0" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="15.1" width="10.9" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">巽</span> <span class="py">xùn</span></td><td>wind</td><td class="num">011</td><td class="num">3</td><td class="num">5</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="坎 010"><rect x="0.0" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="15.1" width="10.9" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">坎</span> <span class="py">kǎn</span></td><td>water</td><td class="num">010</td><td class="num">2</td><td class="num">6</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="艮 001"><rect x="0.0" y="0.0" width="26.0" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="15.1" width="10.9" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">艮</span> <span class="py">gèn</span></td><td>mountain</td><td class="num">001</td><td class="num">1</td><td class="num">7</td></tr>
<tr><td><svg class="tri" viewBox="0 0 26.0 19.2" width="26" height="19" role="img" aria-label="坤 000"><rect x="0.0" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="0.0" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="7.5" width="10.9" height="4.2" fill="#11161f"/><rect x="0.0" y="15.1" width="10.9" height="4.2" fill="#11161f"/><rect x="15.1" y="15.1" width="10.9" height="4.2" fill="#11161f"/></svg></td><td><span class="zh">坤</span> <span class="py">kūn</span></td><td>earth</td><td class="num">000</td><td class="num">0</td><td class="num">8</td></tr>
</tbody>
</table>
</div>
<figcaption><b>Fig. 2</b> The traditional order runs 7, 6, 5 … 0. Order = 8 − value. Bits are written bottom line first.</figcaption>
</figure>

One caveat before going further. "Bottom line is the high bit" is my choice, not the text's. Read the lines top-down, or call yin 1, and you get a different but equally regular numbering. The structure is binary under any consistent convention; the specific numbers depend on the convention. Historians of mathematics have argued about exactly this point when deciding how much credit Shao Yong deserves.

## Opposites are complements

The same eight trigrams are traditionally drawn on a circle, the "earlier heaven" or xiantian <span class="zh">先天</span> arrangement attributed to Fuxi. South is at the top, as on old Chinese maps. Qian, all yang, sits in the south; kun, all yin, sits in the north.

<figure class="circle-fig">
<svg viewBox="0 0 560 560" role="img" aria-label="Xiantian arrangement of the eight trigrams. Each trigram sits opposite its bitwise complement." class="fig-svg">
<circle cx="280.0" cy="280.0" r="190" fill="none" stroke="#c9d1dc" stroke-width="1"/>
<line x1="280.0" y1="128.0" x2="280.0" y2="432.0" stroke="#1a56f0" stroke-width="1" stroke-dasharray="3 4"/>
<line x1="172.5" y1="172.5" x2="387.5" y2="387.5" stroke="#1a56f0" stroke-width="1" stroke-dasharray="3 4"/>
<line x1="128.0" y1="280.0" x2="432.0" y2="280.0" stroke="#1a56f0" stroke-width="1" stroke-dasharray="3 4"/>
<line x1="172.5" y1="387.5" x2="387.5" y2="172.5" stroke="#1a56f0" stroke-width="1" stroke-dasharray="3 4"/>
<circle cx="280.0" cy="280.0" r="22" fill="#fbfcfd" stroke="#1a56f0" stroke-width="1"/>
<text x="280.0" y="284.0" text-anchor="middle" class="t-mono" fill="#1a56f0">111</text>
<g transform="rotate(0.0 280.0 90.0)"><rect x="257.0" y="73.5" width="46.0" height="7.0" fill="#11161f"/><rect x="257.0" y="86.5" width="46.0" height="7.0" fill="#11161f"/><rect x="257.0" y="99.5" width="46.0" height="7.0" fill="#11161f"/></g>
<text x="280.0" y="42.0" text-anchor="middle" class="t-zh" fill="#11161f">乾</text>
<text x="280.0" y="59.0" text-anchor="middle" class="t-mono" fill="#5a6472">111</text>
<g transform="rotate(-45.0 145.6 145.6)"><rect x="122.6" y="129.1" width="19.3" height="7.0" fill="#11161f"/><rect x="149.3" y="129.1" width="19.3" height="7.0" fill="#11161f"/><rect x="122.6" y="142.1" width="46.0" height="7.0" fill="#11161f"/><rect x="122.6" y="155.1" width="46.0" height="7.0" fill="#11161f"/></g>
<text x="113.1" y="111.1" text-anchor="middle" class="t-zh" fill="#11161f">兑</text>
<text x="113.1" y="128.1" text-anchor="middle" class="t-mono" fill="#5a6472">110</text>
<g transform="rotate(-90.0 90.0 280.0)"><rect x="67.0" y="263.5" width="46.0" height="7.0" fill="#11161f"/><rect x="67.0" y="276.5" width="19.3" height="7.0" fill="#11161f"/><rect x="93.7" y="276.5" width="19.3" height="7.0" fill="#11161f"/><rect x="67.0" y="289.5" width="46.0" height="7.0" fill="#11161f"/></g>
<text x="44.0" y="278.0" text-anchor="middle" class="t-zh" fill="#11161f">离</text>
<text x="44.0" y="295.0" text-anchor="middle" class="t-mono" fill="#5a6472">101</text>
<g transform="rotate(-135.0 145.6 414.4)"><rect x="122.6" y="397.9" width="19.3" height="7.0" fill="#11161f"/><rect x="149.3" y="397.9" width="19.3" height="7.0" fill="#11161f"/><rect x="122.6" y="410.9" width="19.3" height="7.0" fill="#11161f"/><rect x="149.3" y="410.9" width="19.3" height="7.0" fill="#11161f"/><rect x="122.6" y="423.9" width="46.0" height="7.0" fill="#11161f"/></g>
<text x="113.1" y="444.9" text-anchor="middle" class="t-zh" fill="#11161f">震</text>
<text x="113.1" y="461.9" text-anchor="middle" class="t-mono" fill="#5a6472">100</text>
<g transform="rotate(45.0 414.4 145.6)"><rect x="391.4" y="129.1" width="46.0" height="7.0" fill="#11161f"/><rect x="391.4" y="142.1" width="46.0" height="7.0" fill="#11161f"/><rect x="391.4" y="155.1" width="19.3" height="7.0" fill="#11161f"/><rect x="418.0" y="155.1" width="19.3" height="7.0" fill="#11161f"/></g>
<text x="446.9" y="111.1" text-anchor="middle" class="t-zh" fill="#11161f">巽</text>
<text x="446.9" y="128.1" text-anchor="middle" class="t-mono" fill="#5a6472">011</text>
<g transform="rotate(90.0 470.0 280.0)"><rect x="447.0" y="263.5" width="19.3" height="7.0" fill="#11161f"/><rect x="473.7" y="263.5" width="19.3" height="7.0" fill="#11161f"/><rect x="447.0" y="276.5" width="46.0" height="7.0" fill="#11161f"/><rect x="447.0" y="289.5" width="19.3" height="7.0" fill="#11161f"/><rect x="473.7" y="289.5" width="19.3" height="7.0" fill="#11161f"/></g>
<text x="516.0" y="278.0" text-anchor="middle" class="t-zh" fill="#11161f">坎</text>
<text x="516.0" y="295.0" text-anchor="middle" class="t-mono" fill="#5a6472">010</text>
<g transform="rotate(135.0 414.4 414.4)"><rect x="391.4" y="397.9" width="46.0" height="7.0" fill="#11161f"/><rect x="391.4" y="410.9" width="19.3" height="7.0" fill="#11161f"/><rect x="418.0" y="410.9" width="19.3" height="7.0" fill="#11161f"/><rect x="391.4" y="423.9" width="19.3" height="7.0" fill="#11161f"/><rect x="418.0" y="423.9" width="19.3" height="7.0" fill="#11161f"/></g>
<text x="446.9" y="444.9" text-anchor="middle" class="t-zh" fill="#11161f">艮</text>
<text x="446.9" y="461.9" text-anchor="middle" class="t-mono" fill="#5a6472">001</text>
<g transform="rotate(180.0 280.0 470.0)"><rect x="257.0" y="453.5" width="19.3" height="7.0" fill="#11161f"/><rect x="283.7" y="453.5" width="19.3" height="7.0" fill="#11161f"/><rect x="257.0" y="466.5" width="19.3" height="7.0" fill="#11161f"/><rect x="283.7" y="466.5" width="19.3" height="7.0" fill="#11161f"/><rect x="257.0" y="479.5" width="19.3" height="7.0" fill="#11161f"/><rect x="283.7" y="479.5" width="19.3" height="7.0" fill="#11161f"/></g>
<text x="280.0" y="514.0" text-anchor="middle" class="t-zh" fill="#11161f">坤</text>
<text x="280.0" y="531.0" text-anchor="middle" class="t-mono" fill="#5a6472">000</text>
<text x="280.0" y="6.0" text-anchor="middle" class="t-mono" fill="#5a6472">S</text>
<text x="280.0" y="562.0" text-anchor="middle" class="t-mono" fill="#5a6472">N</text>
<text x="2.0" y="284.0" text-anchor="middle" class="t-mono" fill="#5a6472">E</text>
<text x="558.0" y="284.0" text-anchor="middle" class="t-mono" fill="#5a6472">W</text>
</svg>
<figcaption><b>Fig. 3</b> The xiantian circle. Each trigram faces the one with every bit flipped, so each opposite pair adds up to 111.</figcaption>
</figure>

Each trigram faces its bitwise complement. 111 faces 000, 110 faces 001, 101 faces 010, 100 faces 011. Every diameter joins x and NOT x. The <span class="zh">说卦传</span>, one of the commentaries bound into the book, names these same four pairs in a single sentence:

<blockquote class="quote">
<p class="zhq">天地定位，山泽通气，雷风相薄，水火不相射</p>
<p>Heaven and earth set the positions; mountain and lake exchange breath; thunder and wind press on each other; water and fire do not fight.</p>
<p class="src">Shuogua, ch. 3</p>
</blockquote>

Heaven–earth, mountain–lake, thunder–wind, water–fire: 111/000, 001/110, 100/011, 010/101. The commentary does not know about bits, but it pairs the trigrams by the one relation that a bit-level reader would also pick.

## The numbers came first

The lines were not always two-valued. A line is cast by sorting yarrow stalks, and the procedure in the <span class="zh">系辞</span> commentary ends in one of four numbers.

<figure>
<div class="scroll">
<table>
<thead><tr><th>Number</th><th>Name</th><th>Drawn as</th><th>Parity bit</th><th>Change bit</th></tr></thead>
<tbody>
<tr><td class="num">6</td><td><span class="zh">老阴</span> <span class="py">old yin</span></td><td><svg class="tri" viewBox="0 0 44 8" width="44" height="8" aria-hidden="true"><rect x="0.0" y="0.0" width="18.5" height="7.0" fill="#11161f"/><rect x="25.5" y="0.0" width="18.5" height="7.0" fill="#11161f"/></svg></td><td class="num">0</td><td class="num">1 · becomes yang</td></tr>
<tr><td class="num">7</td><td><span class="zh">少阳</span> <span class="py">young yang</span></td><td><svg class="tri" viewBox="0 0 44 8" width="44" height="8" aria-hidden="true"><rect x="0.0" y="0.0" width="44.0" height="7.0" fill="#11161f"/></svg></td><td class="num">1</td><td class="num">0</td></tr>
<tr><td class="num">8</td><td><span class="zh">少阴</span> <span class="py">young yin</span></td><td><svg class="tri" viewBox="0 0 44 8" width="44" height="8" aria-hidden="true"><rect x="0.0" y="0.0" width="18.5" height="7.0" fill="#11161f"/><rect x="25.5" y="0.0" width="18.5" height="7.0" fill="#11161f"/></svg></td><td class="num">0</td><td class="num">0</td></tr>
<tr><td class="num">9</td><td><span class="zh">老阳</span> <span class="py">old yang</span></td><td><svg class="tri" viewBox="0 0 44 8" width="44" height="8" aria-hidden="true"><rect x="0.0" y="0.0" width="44.0" height="7.0" fill="#11161f"/></svg></td><td class="num">1</td><td class="num">1 · becomes yin</td></tr>
</tbody>
</table>
</div>
<figcaption><b>Fig. 4</b> A cast line carries two bits. The written hexagram keeps only the first.</figcaption>
</figure>

Odd numbers are yang and even numbers are yin. The "old" lines, 6 and 9, are about to turn into their opposite. So a cast hexagram is really twelve bits: six for the present state and six that say which lines are moving. Flip the moving lines and you get a second hexagram, the one the situation is turning into. In software terms the book stores a state and a diff, and the drawn figure is the state with the diff thrown away.

The archaeology points the same way. In 1978 the palaeographer Zhang Zhenglang <span class="zh">张政烺</span> argued that small groups of three or six numbers on Shang and Western Zhou oracle bones and bronzes were divination results, and that reading each number as odd or even turns them into trigrams and hexagrams. They came to be called numerical hexagrams, <span class="zh">数字卦</span>. On this reading the lines began as integers, and the two-valued line is what is left after each integer is reduced to its parity. That is exactly the step from a number to a bit.

The reading is influential but not settled. Some scholars hold that line drawings and number groups were two separate notations from the start, and Ding Sixin <span class="zh">丁四新</span> argued in 2018 that the numerical-hexagram research programme should be wound down. What is not in dispute is the end state. The Mawangdui silk manuscript of the Zhouyi, buried in 168 BC, writes every line with one of two marks.

## Shao Yong puts them in counting order

Two values and complete enumeration still do not make a number line. The received order of the sixty-four hexagrams, the King Wen <span class="zh">文王</span> sequence the book is bound in, is not numeric. It has a rule, though, and the rule is bit-level too: the hexagrams come in pairs, and the second of each pair is the first turned upside down, which reverses its six bits. For the eight hexagrams that look the same upside down, the partner is the complement instead. Reverse or NOT. That is all the structure the received order has.

Counting order arrives in the Song dynasty. A set of diagrams credited to the Daoist Chen Tuan <span class="zh">陈抟</span> passed through several hands to Shao Yong, who built the "earlier heaven" diagrams by repeated doubling, his <span class="zh">加一倍法</span>: one becomes two, two become four, four become eight, and so on up to sixty-four. Splitting every branch into a yin half and a yang half, again and again, is how you generate the integers in binary. Lay the sixty-four results side by side and they run 0 to 63.

<figure>
<div class="scroll">
<svg viewBox="0 0 558 564" role="img" aria-label="All 64 hexagrams in counting order, 0 to 63. Rows are the lower trigram, columns the upper trigram." class="fig-svg">
<text x="85.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">坤</text>
<text x="38.0" y="87.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">坤</text>
<text x="147.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">艮</text>
<text x="38.0" y="149.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">艮</text>
<text x="209.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">坎</text>
<text x="38.0" y="211.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">坎</text>
<text x="271.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">巽</text>
<text x="38.0" y="273.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">巽</text>
<text x="333.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">震</text>
<text x="38.0" y="335.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">震</text>
<text x="395.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">离</text>
<text x="38.0" y="397.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">离</text>
<text x="457.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">兑</text>
<text x="38.0" y="459.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">兑</text>
<text x="519.0" y="22" text-anchor="middle" class="t-zh-s" fill="#5a6472">乾</text>
<text x="38.0" y="521.0" text-anchor="middle" class="t-zh-s" fill="#5a6472">乾</text>
<text x="302.0" y="40" text-anchor="middle" class="t-mono-s" fill="#5a6472">upper trigram = low 3 bits</text>
<text x="14" y="302.0" text-anchor="middle" class="t-mono-s" fill="#5a6472" transform="rotate(-90 14 302.0)">lower trigram = high 3 bits</text>
<rect x="55" y="55" width="60" height="60" fill="#eef3ff" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="61.0" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="61.0" width="13.4" height="3.2" fill="#1a56f0"/><rect x="69.0" y="66.8" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="66.8" width="13.4" height="3.2" fill="#1a56f0"/><rect x="69.0" y="72.6" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="72.6" width="13.4" height="3.2" fill="#1a56f0"/><rect x="69.0" y="78.4" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="78.4" width="13.4" height="3.2" fill="#1a56f0"/><rect x="69.0" y="84.2" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="84.2" width="13.4" height="3.2" fill="#1a56f0"/><rect x="69.0" y="90.0" width="13.4" height="3.2" fill="#1a56f0"/><rect x="87.6" y="90.0" width="13.4" height="3.2" fill="#1a56f0"/>
<text x="85.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">0</text>
<rect x="117" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="61.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="147.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">1</text>
<rect x="179" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="66.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="209.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">2</text>
<rect x="241" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="61.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="66.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="72.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="271.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">3</text>
<rect x="303" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="72.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="333.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">4</text>
<rect x="365" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="61.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="66.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="72.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="395.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">5</text>
<rect x="427" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="61.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="66.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="72.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="457.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">6</text>
<rect x="489" y="55" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="61.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="66.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="72.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="78.4" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="84.2" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="90.0" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="90.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="519.0" y="110.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">7</text>
<rect x="55" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="85.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">8</text>
<rect x="117" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="123.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="147.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">9</text>
<rect x="179" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="128.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="209.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">10</text>
<rect x="241" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="123.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="128.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="134.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="271.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">11</text>
<rect x="303" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="134.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="333.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">12</text>
<rect x="365" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="123.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="128.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="134.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="395.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">13</text>
<rect x="427" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="123.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="128.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="134.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="457.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">14</text>
<rect x="489" y="117" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="123.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="128.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="134.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="140.4" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="146.2" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="152.0" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="152.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="519.0" y="172.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">15</text>
<rect x="55" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="85.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">16</text>
<rect x="117" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="185.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="147.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">17</text>
<rect x="179" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="190.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="209.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">18</text>
<rect x="241" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="185.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="190.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="196.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="271.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">19</text>
<rect x="303" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="196.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="333.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">20</text>
<rect x="365" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="185.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="190.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="196.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="395.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">21</text>
<rect x="427" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="185.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="190.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="196.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="457.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">22</text>
<rect x="489" y="179" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="185.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="190.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="196.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="202.4" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="208.2" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="214.0" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="214.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="519.0" y="234.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">23</text>
<rect x="55" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="85.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">24</text>
<rect x="117" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="247.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="147.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">25</text>
<rect x="179" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="252.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="209.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">26</text>
<rect x="241" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="247.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="252.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="258.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="271.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">27</text>
<rect x="303" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="258.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="333.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">28</text>
<rect x="365" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="247.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="252.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="258.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="395.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">29</text>
<rect x="427" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="247.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="252.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="258.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="457.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">30</text>
<rect x="489" y="241" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="247.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="252.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="258.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="264.4" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="270.2" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="276.0" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="276.0" width="13.4" height="3.2" fill="#11161f"/>
<text x="519.0" y="296.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">31</text>
<rect x="55" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="85.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">32</text>
<rect x="117" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="309.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="147.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">33</text>
<rect x="179" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="314.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="209.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">34</text>
<rect x="241" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="309.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="314.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="320.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="271.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">35</text>
<rect x="303" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="320.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="333.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">36</text>
<rect x="365" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="309.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="314.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="320.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="395.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">37</text>
<rect x="427" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="309.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="314.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="320.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="457.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">38</text>
<rect x="489" y="303" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="309.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="314.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="320.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="326.4" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="332.2" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="338.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="519.0" y="358.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">39</text>
<rect x="55" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="85.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">40</text>
<rect x="117" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="371.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="147.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">41</text>
<rect x="179" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="376.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="209.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">42</text>
<rect x="241" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="371.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="376.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="382.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="271.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">43</text>
<rect x="303" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="382.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="333.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">44</text>
<rect x="365" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="371.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="376.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="382.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="395.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">45</text>
<rect x="427" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="371.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="376.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="382.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="457.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">46</text>
<rect x="489" y="365" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="371.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="376.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="382.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="388.4" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="394.2" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="400.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="519.0" y="420.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">47</text>
<rect x="55" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="85.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">48</text>
<rect x="117" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="433.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="147.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">49</text>
<rect x="179" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="438.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="209.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">50</text>
<rect x="241" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="433.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="438.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="444.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="271.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">51</text>
<rect x="303" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="444.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="333.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">52</text>
<rect x="365" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="433.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="438.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="444.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="395.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">53</text>
<rect x="427" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="433.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="438.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="444.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="457.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">54</text>
<rect x="489" y="427" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="433.0" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="438.8" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="444.6" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="521.6" y="450.4" width="13.4" height="3.2" fill="#11161f"/><rect x="503.0" y="456.2" width="32.0" height="3.2" fill="#11161f"/><rect x="503.0" y="462.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="519.0" y="482.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">55</text>
<rect x="55" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="69.0" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="87.6" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="69.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="69.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="85.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">56</text>
<rect x="117" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="131.0" y="495.0" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="149.6" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="131.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="131.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="147.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">57</text>
<rect x="179" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="193.0" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="500.8" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="211.6" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="193.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="193.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="209.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">58</text>
<rect x="241" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="255.0" y="495.0" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="500.8" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="273.6" y="506.6" width="13.4" height="3.2" fill="#11161f"/><rect x="255.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="255.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="271.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">59</text>
<rect x="303" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="317.0" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="335.6" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="317.0" y="506.6" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="317.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="333.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">60</text>
<rect x="365" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="379.0" y="495.0" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="397.6" y="500.8" width="13.4" height="3.2" fill="#11161f"/><rect x="379.0" y="506.6" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="379.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="395.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">61</text>
<rect x="427" y="489" width="60" height="60" fill="none" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="441.0" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="459.6" y="495.0" width="13.4" height="3.2" fill="#11161f"/><rect x="441.0" y="500.8" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="506.6" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="512.4" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="518.2" width="32.0" height="3.2" fill="#11161f"/><rect x="441.0" y="524.0" width="32.0" height="3.2" fill="#11161f"/>
<text x="457.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">62</text>
<rect x="489" y="489" width="60" height="60" fill="#eef3ff" stroke="#c9d1dc" stroke-width="0.6"/>
<rect x="503.0" y="495.0" width="32.0" height="3.2" fill="#1a56f0"/><rect x="503.0" y="500.8" width="32.0" height="3.2" fill="#1a56f0"/><rect x="503.0" y="506.6" width="32.0" height="3.2" fill="#1a56f0"/><rect x="503.0" y="512.4" width="32.0" height="3.2" fill="#1a56f0"/><rect x="503.0" y="518.2" width="32.0" height="3.2" fill="#1a56f0"/><rect x="503.0" y="524.0" width="32.0" height="3.2" fill="#1a56f0"/>
<text x="519.0" y="544.0" text-anchor="middle" class="t-mono-xs" fill="#5a6472">63</text>
</svg>
</div>
<figcaption><b>Fig. 5</b> All sixty-four hexagrams in counting order under the convention of Fig. 2. Row is the lower trigram, column the upper trigram, so value = 8 × row + column. Kun is 0 and qian is 63 (shaded). The square is close to Shao Yong's own square diagram, though orientation and reading direction differ between editions.</figcaption>
</figure>

This is the diagram that reached Leibniz. The doubling method is the sharpest idea in the whole history: it produces the order of a counter without ever writing a digit. It still stops short of arithmetic. Shao Yong used the order to model the growth and decline of cosmic cycles, not to compute.

## What it was not

Calling the I Ching "the first binary number system" claims more than the evidence supports, for three reasons.

First, there is no arithmetic. Nothing in the tradition adds, carries or multiplies hexagrams. A number system is an encoding plus operations, and the operations are missing.

Second, someone else got closer to arithmetic. The Indian prosodist Pingala, usually dated to around the second century BC, listed every metre made of short and long syllables and gave procedures for turning a pattern into its position in the list and back. Those procedures use place value. His numbering starts at one rather than zero and runs in the opposite direction from ours, but it is a computation, which the I Ching never had.

Third, Leibniz did not learn binary from China. He had the full arithmetic, conversion and addition included, in 1679, more than twenty years before Bouvet's letter. What the hexagrams gave him was confirmation and a story.

So the defensible claim is this. The I Ching is the oldest surviving system that describes everything in two symbols, enumerates all combinations, treats opposition as bitwise complement, and records state change as a second bit field. In the Song dynasty it acquired an order that is exactly the binary counting order. That is the encoding half of binary, three thousand years old at its roots, without the arithmetic half.

## Code and calendar

There is a second arrangement of the trigrams on a circle, the "later heaven" or houtian <span class="zh">后天</span> arrangement attributed to King Wen. It puts li, fire, in the south and kan, water, in the north, and it is the one that sits on top of the Luoshu nine palaces: kan 1, kun 2, zhen 3, xun 4, the centre 5, qian 6, dui 7, gen 8, li 9. Qimen charts and most feng shui compasses are built on it.

The later arrangement is not binary at all. Opposite trigrams are no longer complements, and walking around the circle no longer counts. It follows the year instead: thunder in the east at the spring equinox, fire in the south at midsummer, metal trigrams in the west at harvest, water in the north at midwinter. Going from the earlier circle to the later one is a permutation that splits into two four-cycles: qian to gen's place, gen to zhen's, zhen to li's, li to qian's; and kun to xun's place, xun to dui's, dui to kan's, kan to kun's.

I find it useful to read the two circles as two jobs. Xiantian is the code: the set of states and the relations between them, complement and count. Houtian is that code deployed onto time and space, to name seasons, directions and the nine palaces. The tradition kept both, and it kept them apart. Leibniz found the first one. Almost everything Chinese astronomy and medicine did with the trigrams was built on the second.

## Sources

<ol>
<li>G. W. Leibniz, <em>Explication de l'Arithmétique Binaire</em>, Mémoires de l'Académie Royale des Sciences, 1703. <a href="https://www.historyofinformation.com/detail.php?id=395">Overview</a>.</li>
<li>Bouvet to Leibniz, 4 November 1701, in the <a href="https://archive.swarthmore.edu/leibniz-bouvet/index.html">Leibniz–Bouvet correspondence archive</a>, Swarthmore College.</li>
<li>On whether Shao Yong's square and circle diagram is "binary", and under which conventions: <a href="https://www.cambridge.org/core/journals/science-in-context/article/abs/is-the-fuxi-liushisi-gua-fangwei-diagram-attributed-to-shao-yong-binary-clarifying-a-consequence-of-its-analogy-with-the-binary-arithmetic-of-leibniz/9BA1DB9CFF13D5BEADCAF8FF954108AC"><em>Science in Context</em></a>.</li>
<li>Sun Hang and Luo Yang, <a href="https://www.aisixiang.com/data/157206.html">论数字卦名称的动态发展过程</a>, <em>Zhouyi Yanjiu</em> 2024 no. 5, on Zhang Zhenglang's 1978 identification and how the term spread.</li>
<li>Ding Sixin, <a href="https://www.rujiazg.com/article/17023">数字卦研究应当走向终结</a>.</li>
<li>On Pingala's enumeration of metres: <a href="https://arxiv.org/pdf/math/0703658">Recursion and Combinatorial Mathematics in Chandaśāstra</a>; <a href="https://en.wikipedia.org/wiki/Binary_number">Binary number, history</a>.</li>
</ol>

<script>
(function(){
  var N={7:['乾','qián, heaven'],6:['兑','duì, lake'],5:['离','lí, fire'],4:['震','zhèn, thunder'],3:['巽','xùn, wind'],2:['坎','kǎn, water'],1:['艮','gèn, mountain'],0:['坤','kūn, earth']};
  var bits=[1,1,1]; // bottom, middle, top
  var btns=document.querySelectorAll('#toy .ln');
  function s(v){return ((v>>2)&1)+''+((v>>1)&1)+''+(v&1)}
  function render(){
    var v=bits[0]*4+bits[1]*2+bits[2], o=7-v;
    document.getElementById('t-zh').textContent=N[v][0];
    document.getElementById('t-py').textContent=N[v][1];
    document.getElementById('t-bits').textContent=s(v);
    document.getElementById('t-val').textContent=v;
    document.getElementById('t-val2').textContent=v;
    document.getElementById('t-ord').textContent=8-v;
    document.getElementById('t-opp').textContent=N[o][0]+' '+s(o);
    btns.forEach(function(b){b.setAttribute('aria-pressed',bits[+b.dataset.i]?'true':'false')});
  }
  btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;bits[i]=bits[i]?0:1;render()})});
  render();
})();
</script>
