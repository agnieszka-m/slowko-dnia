// Junior – kostiumy dziewczyny (manga), część 2: Yukata festiwalowa, Miko, Walkiria. Format i kotwice: komentarz na górze shared/avatar.js.
// viewBox 0 0 200 260, kontur #1f1b2e (stroke-width 1.2), skóra #f1d3bd / cień #e3b99c. Kolory dojrzałe, przygaszone.
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#1f1b2e" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const SKIN = "#f1d3bd", SKIN2 = "#e3b99c";
  const INDIGO = "#243b55", INDIGO2 = "#34527a", INDIGO3 = "#182a40", PLUM = "#4a3a5c", PLUM2 = "#62507a";
  const BRICK = "#b5483a", BRICK2 = "#8f3428", BRICK3 = "#cc6a56", ROSE = "#d9788a", BLUSH = "#f0c6c0", CREAM = "#faf6ec", CREAM2 = "#e5dcc9", CREAM3 = "#cfc4ac";
  const GOLD = "#d9a441", GOLD2 = "#f0cf86", TEAL = "#3f8f94", SEA = "#5fa8a0", FOREST = "#2f4a3a", SILVER = "#b9c2cc", SILVER2 = "#e3e8ed", STEEL = "#7f8b99", STEEL2 = "#5d6877", BROWN = "#6b4f3c", BROWN2 = "#85644d", BROWN3 = "#4b3629";
  const tube = (d, w, fill) => `<path d="${d}" stroke="#1f1b2e" stroke-width="${w + 2.2}"/><path d="${d}" stroke="${fill}" stroke-width="${w}"/>`;
  const mir = s => `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  const f1 = n => (+n.toFixed(2));
  // kwiat o 5 płatkach (sakura); sw = 0 -> bez konturu (wzór na tkaninie)
  const fl = (x, y, r, fill, cen, sw, rot) => {
    let s = "";
    for (let i = 0; i < 5; i++) s += `<ellipse cx="${x}" cy="${f1(y - r * .6)}" rx="${f1(r * .5)}" ry="${f1(r * .62)}" transform="rotate(${i * 72 + (rot || 0)} ${x} ${y})"/>`;
    return `<g fill="${fill}" ${sw ? `stroke-width="${sw}"` : 'stroke="none"'}>${s}</g><circle cx="${x}" cy="${y}" r="${f1(r * .26)}" fill="${cen}" stroke="none"/>`;
  };
  // pojedynczy płatek
  const petal = (x, y, r, a, fill) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r * .6)}" fill="${fill}" stroke="none" transform="rotate(${a} ${x} ${y})"/>`;
  // pięść z wyciągniętym punktem HAND (138,124), jak w wzorze
  const FIST = `<path d="M133 120Q138 115.6 144.4 119.6Q146.8 124 144 128.2Q139 131 134 128Q131.2 124.4 133 120Z" fill="${SKIN}"/>
    <path d="M135.2 121.4Q139.4 119.6 143.6 121.4M135 125Q139.4 123.4 144 125" stroke="#c99a84" stroke-width=".8"/><path d="M133.4 123.6Q131 121.4 133.6 119.2" stroke="${SKIN2}" stroke-width="1.6"/>`;

  /* ============================================================ 1. YUKATA FESTIWALOWA ============================================================ */
  // wzór: sakura na głębokim indygo
  const sak = (x, y, r, k) => fl(x, y, r, k ? BLUSH : ROSE, k ? ROSE : GOLD, 0, x * 7);

  const yukataTop = () => {
    const sleeveL = `<path d="M81 74Q68 74 61 80Q58 97 59 112Q59 117 64.5 116.6Q72 116 78.5 113Q80 100 80 90Z" fill="${INDIGO}"/>
      <path d="M59.2 111Q59 117 64.5 116.6Q72 116 78.5 113L78.7 109.6Q69 113 59.2 111Z" fill="${BRICK}" stroke="none"/><path d="M59 112Q59 117 64.5 116.6Q72 116 78.5 113" fill="none"/>
      <path d="M63.5 83Q60.6 98 61.6 108" stroke="${INDIGO2}" stroke-width="1.4"/>`;
    const sleeveR = `<path d="M119 74Q132 74 139 80Q142 97 141 112Q141 117 135.5 116.6Q128 116 121.5 113Q120 100 120 90Z" fill="${INDIGO}"/>
      <path d="M140.8 111Q141 117 135.5 116.6Q128 116 121.5 113L121.3 109.6Q131 113 140.8 111Z" fill="${BRICK}" stroke="none"/><path d="M141 112Q141 117 135.5 116.6Q128 116 121.5 113" fill="none"/>
      <path d="M121 100Q123 106 122 110" stroke="${INDIGO3}" stroke-width="1.6"/>`;
    const sk = sak(66, 92, 5, 1) + sak(71, 105, 3.8, 0) + sak(63.5, 105, 2.6, 1) + sak(136, 93, 5, 1) + sak(130, 104, 3.6, 0) + sak(140, 105, 2.4, 1) + petal(70, 86, 1.8, 30, ROSE) + petal(133, 84, 1.8, -20, BLUSH);
    const torso = `<path d="M90 68Q100 73 110 68L121 74Q119.5 90 119.7 104L119 124Q100 129.4 81 124L80.3 104Q80.5 90 79 74Z" fill="${INDIGO}"/>
      <path d="M110 68L121 74Q119.5 90 119.7 104L119 124Q113 126 108.4 127Q112 100 110 68Z" fill="${INDIGO3}" stroke="none"/>
      <path d="M82 80Q81.5 92 82.6 103" stroke="${INDIGO2}" stroke-width="1.2"/>`;
    const tors = sak(88, 86, 3.8, 1) + sak(112, 91, 3.6, 0) + sak(88, 98, 2.6, 0) + sak(115, 80, 2.4, 1) + petal(94, 96, 1.6, 40, ROSE);
    const vee = `<path d="M91 68Q100 74 109 68L102.2 106L99.4 106Z" fill="${SKIN}"/><path d="M99.4 106L102.2 106L104.4 87Q106.4 78 109 68Q100 74 91 68Q95 78 99.4 106Z" fill="${SKIN2}" stroke="none" opacity=".55"/>
      ${tube("M91.2 68Q94 90 101 106", 2.4, CREAM)}${tube("M108.8 68Q106 88 101.4 105", 2.4, CREAM)}`;
    const obi = `<path d="M80.4 105Q100 110.8 119.6 105L119.2 123.4Q100 129 80.8 123.4Z" fill="${BRICK}"/>
      <path d="M80.4 105Q100 110.8 119.6 105L119.5 108.6Q100 114.4 80.5 108.6Z" fill="${BLUSH}" stroke-width="1"/>
      <path d="M81 118.6Q100 124.2 119 118.6" stroke="${GOLD}" stroke-width=".9"/><path d="M81 113.4Q100 119 119 113.4" stroke="${BRICK2}" stroke-width="1"/>
      <path d="M110 110.6Q116 112 119.3 109.6L119.2 123.4Q113 125 108 126Q111 118 110 110.6Z" fill="${BRICK2}" stroke="none" opacity=".7"/>
      <circle cx="100" cy="116.6" r="3.6" fill="${GOLD}" stroke-width="1"/><circle cx="100" cy="116.6" r="1.4" fill="${ROSE}" stroke="none"/>
      <path d="M96 118.4Q92 122 93.6 126M104 118.4Q108 122 106.4 126" stroke="${GOLD}" stroke-width="1.1"/>
      <circle cx="93.6" cy="127" r="1.2" fill="${ROSE}" stroke-width=".7"/><circle cx="106.4" cy="127" r="1.2" fill="${ROSE}" stroke-width=".7"/>`;
    return G(sleeveL + sleeveR + torso + tors + sk + vee + obi);
  };

  const yukataLegs = () => {
    let fls = "";
    [[89, 140, 4, 1], [111, 134, 3.4, 0], [92, 162, 3.2, 0], [112, 170, 4.2, 1], [88, 186, 4.4, 1], [110, 200, 3.6, 0], [92, 210, 3.4, 0], [111, 220, 4, 1], [87, 226, 2.6, 0]].forEach(a => { fls += sak(a[0], a[1], a[2], a[3]); });
    return G(`<path d="M85 118L115 118Q118 140 118.6 165Q119.4 200 119.8 232Q100 236.4 80.2 232Q80.6 200 81.4 165Q82 140 85 118Z" fill="${INDIGO}"/>
      <path d="M108 118Q106 170 102.6 235Q112 236 119.8 232Q119.4 200 118.6 165Q118 140 115 118Z" fill="${INDIGO3}" stroke="none" opacity=".8"/>
      <path d="M107 124Q105 176 102.6 234" stroke="#0f1c2e" stroke-width="1"/><path d="M83.6 150Q82.6 200 82 228" stroke="${INDIGO2}" stroke-width="1.3"/>
      ${fls}${petal(98, 150, 1.6, 20, BLUSH)}${petal(96, 196, 1.6, -30, ROSE)}
      <path d="M80.6 223.6Q100 228 119.4 223.6L119.8 232Q100 236.4 80.2 232Z" fill="${PLUM}" stroke-width="1"/>
      <path d="M81 227.4Q100 231.8 119 227.4" stroke="${GOLD}" stroke-width=".8"/>`);
  };

  const yukataGeta = () => {
    const foot = `<path d="M83.2 232.2L98.8 232.2L99 238.6Q99.4 243 97 243.4L85 243.4Q82.6 243 83 238.6Z" fill="${CREAM}"/>
      <path d="M85 233.6L85.4 241M97 233.6L96.6 241" stroke="${CREAM3}" stroke-width="1" opacity=".8"/>
      <path d="M91 238.4L91 243.4" stroke="#8c8372" stroke-width=".9"/>
      <path d="M83 241.4Q91 239.8 99 241.4L99.6 244.8Q99 247 97 247L85 247Q83 247 82.4 244.8Z" fill="#b08358"/>
      <path d="M83.6 242.2Q91 240.8 98.4 242.2" stroke="#d3a979" stroke-width="1" opacity=".9"/>
      <path d="M85.6 247L86 249.6L96 249.6L96.4 247" fill="#8a6342"/>
      <path d="M91 241L85.4 233.6M91 241L96.6 233.6" stroke="#1f1b2e" stroke-width="3.2"/><path d="M91 241L85.4 233.6M91 241L96.6 233.6" stroke="${BRICK}" stroke-width="1.8"/>
      <circle cx="91" cy="241" r="1.6" fill="${GOLD}" stroke-width=".7"/>`;
    return G(foot + mir(foot));
  };

  const yukataKanzashi = () => {
    const tassel = (x, y0, y1, bead, col) => `<path d="M${x} ${y0}Q${x + 1.4} ${(y0 + y1) / 2} ${x} ${y1}" stroke="${GOLD}" stroke-width="1"/><circle cx="${x}" cy="${y1 + 1.6}" r="2" fill="${bead}" stroke-width=".8"/>
      <path d="M${x} ${y1 + 3.4}L${x - 1.8} ${y1 + 9}M${x} ${y1 + 3.4}L${x} ${y1 + 10}M${x} ${y1 + 3.4}L${x + 1.8} ${y1 + 9}" stroke="${col}" stroke-width="1"/>`;
    return G(`<path d="M104 14.6L121 30" stroke="#1f1b2e" stroke-width="3.4"/><path d="M104 14.6L121 30" stroke="${GOLD}" stroke-width="1.8"/><circle cx="103.2" cy="13.8" r="2.4" fill="${TEAL}" stroke-width=".9"/>
      ${tassel(124, 36, 46, ROSE, ROSE)}${tassel(128.4, 37, 52, BLUSH, BLUSH)}${tassel(132.4, 35.4, 43, TEAL, SEA)}
      <path d="M118 25Q125 28 127 35" stroke="${GOLD}" stroke-width="1.1"/>
      ${fl(124, 33, 6.2, BLUSH, GOLD, 1, 10)}${fl(112, 22.4, 7.4, ROSE, GOLD2, 1.05, 34)}${fl(119, 17.4, 4.4, CREAM, GOLD, .9, 5)}
      <path d="M104.6 24Q101 25 100.2 28.4Q104.6 28.6 106.8 25.6Z" fill="${SEA}" stroke-width=".9"/><path d="M120 39.4Q124 41.6 123 45.4Q119 44 118.2 40.6Z" fill="${SEA}" stroke-width=".9"/>`);
  };

  const yukataFan = () => G(`<path d="M135 129L152.5 93.6" stroke="#1f1b2e" stroke-width="5.4"/><path d="M135 129L152.5 93.6" stroke="#c9a46a" stroke-width="3.2"/>
      <path d="M137.4 123.6L141 116.4M143.6 111L147 104" stroke="${BROWN}" stroke-width="3.2" stroke-linecap="butt" opacity=".7"/>
      <circle cx="160.6" cy="76.4" r="20.4" fill="${CREAM}"/>      <path d="M160.6 56L152.8 94M160.6 56L160.6 97M160.6 56L168.4 94M160.6 56L145 90.4M160.6 56L176 90.4" stroke="${CREAM3}" stroke-width=".7"/>
      <path d="M142 85Q150 92 160.6 88Q171 92 179 85Q177 94 170 95L151 95Q144 93 142 85Z" fill="${INDIGO}" stroke="none"/>
      <path d="M144 84.8Q150 91 160.6 87.6Q171 91 177 84.8" stroke="${TEAL}" stroke-width="1" opacity=".9"/>
      <path d="M149 90Q158 78 166 70Q172 64 176 63" stroke="${BROWN}" stroke-width="1.8"/><path d="M158 80Q154 74 152 72M165 71Q166 68 166 66" stroke="${BROWN}" stroke-width="1.2"/>
      ${fl(152, 72, 4.4, ROSE, GOLD, .9, 12)}${fl(166.4, 64, 4, BLUSH, ROSE, .9, 40)}${fl(173, 68.4, 3.6, ROSE, GOLD, .9, 20)}${fl(157, 83, 3.4, BLUSH, GOLD, .8, 8)}
      ${petal(148, 62, 1.6, 20, ROSE)}${petal(171, 80, 1.6, -30, BLUSH)}
      <circle cx="160.6" cy="76.4" r="20.4" stroke-width="1.5"/><circle cx="160.6" cy="76.4" r="18.6" stroke="${GOLD}" stroke-width=".8"/>
      <path d="M148.4 95.6L156.6 95.6L155 99.4L150 99.4Z" fill="${BROWN2}" stroke-width=".9"/>
      ${FIST}`);

  const yukataMask = () => G(`<g transform="translate(79.5 29) rotate(-24)">
      <path d="M-8 -6L-10.6 -17L-2.6 -10Z" fill="${CREAM}"/><path d="M8 -6L10.6 -17L2.6 -10Z" fill="${CREAM}"/>
      <path d="M-7.6 -8.6L-8.8 -13.6L-4.6 -10.2ZM7.6 -8.6L8.8 -13.6L4.6 -10.2Z" fill="${BRICK}" stroke="none"/>
      <path d="M-9 -6Q0 -12.4 9 -6Q10.6 2 5.4 7.6Q2.4 11.4 0 14Q-2.4 11.4 -5.4 7.6Q-10.6 2 -9 -6Z" fill="${CREAM}"/>
      <path d="M4 -9Q8.8 -6 8.6 0Q9 4 5.6 7.4Q4.6 3 4.8 -2Z" fill="${CREAM2}" stroke="none"/>
      <path d="M-6.4 -2.6Q-4 -4.4 -1.6 -2" stroke="${INDIGO3}" stroke-width="1.1"/><path d="M6.4 -2.6Q4 -4.4 1.6 -2" stroke="${INDIGO3}" stroke-width="1.1"/>
      <path d="M-8.6 -2.6Q-9.4 1 -7.4 3.6M8.6 -2.6Q9.4 1 7.4 3.6" stroke="${BRICK}" stroke-width="1.1"/><path d="M-7.6 5Q-5 6 -3.6 4.6M7.6 5Q5 6 3.6 4.6" stroke="${BRICK}" stroke-width=".9"/>
      <path d="M0 -10.6Q2 -7.4 0 -4.6Q-2 -7.4 0 -10.6Z" fill="${BRICK}" stroke="none"/>
      <path d="M-1.8 9.4Q0 8 1.8 9.4Q0 12 -1.8 9.4Z" fill="${INDIGO3}" stroke="none"/>
      </g>
      <path d="M71.6 33Q69 40 70.6 48M73 34.6Q74 42 73.4 52" stroke="#1f1b2e" stroke-width="2.6"/><path d="M71.6 33Q69 40 70.6 48M73 34.6Q74 42 73.4 52" stroke="${BRICK}" stroke-width="1.2"/>
      <circle cx="73.4" cy="52.6" r="1.6" fill="${GOLD}" stroke-width=".7"/><circle cx="70.6" cy="48.8" r="1.4" fill="${GOLD}" stroke-width=".7"/>`);

  Avatar.add("junior", {
    id: "yukata",
    name: "Yukata festiwalowa",
    pieces: [
      { id: "yukata-top", slot: "top", name: "Yukata z pasem obi", svg: yukataTop() },
      { id: "yukata-skirt", slot: "legs", name: "Długa yukata w sakury", svg: yukataLegs() },
      { id: "yukata-kanzashi", slot: "hat", name: "Kanzashi z kwiatów", svg: yukataKanzashi() },
      { id: "yukata-geta", slot: "feet", name: "Sandały geta i tabi", svg: yukataGeta() },
      { id: "yukata-fan", slot: "hand", name: "Wachlarz uchiwa", svg: yukataFan() },
      { id: "yukata-mask", slot: "face", name: "Maska lisa kitsune", svg: yukataMask() }
    ]
  });

  /* ============================================================ 2. MIKO ============================================================ */
  const mikoTop = () => {
    const slL = `<path d="M81 74Q68 74 61 80Q58 97 59 112Q59 117 64.5 116.6Q72 116 78.5 113Q80 100 80 90Z" fill="${CREAM}"/>
      <path d="M62.4 79Q59.4 97 60.4 112" stroke="${BRICK}" stroke-width="2.2"/>
      <path d="M59.6 112.4Q59.4 117 64.5 116.6Q72 116 78.5 113" stroke="${BRICK}" stroke-width="2.2"/>
      <path d="M72 76Q66 77 64 82M74.6 100Q76.6 106 76 112" stroke="${CREAM3}" stroke-width="1"/>
      <path d="M78 108L79.4 116" stroke="${BRICK}" stroke-width="1.6"/><circle cx="79.4" cy="117" r="1.6" fill="${GOLD}" stroke-width=".7"/>`;
    const slR = `<path d="M119 74Q132 74 139 80Q142 97 141 112Q141 117 135.5 116.6Q128 116 121.5 113Q120 100 120 90Z" fill="${CREAM}"/>
      <path d="M137.6 79Q140.6 97 139.6 112" stroke="${BRICK}" stroke-width="2.2"/>
      <path d="M140.4 112.4Q140.6 117 135.5 116.6Q128 116 121.5 113" stroke="${BRICK}" stroke-width="2.2"/>
      <path d="M128 76Q134 77 136 82M125.4 100Q123.4 106 124 112" stroke="${CREAM3}" stroke-width="1"/>
      <path d="M122 108L120.6 116" stroke="${BRICK}" stroke-width="1.6"/><circle cx="120.6" cy="117" r="1.6" fill="${GOLD}" stroke-width=".7"/>`;
    const body = `<path d="M90 68Q100 73 110 68L121 74Q119.5 90 120 104Q121 118 123.4 128Q100 133.6 76.6 128Q79 118 80 104Q80.5 90 79 74Z" fill="${CREAM}"/>
      <path d="M110 68L121 74Q119.5 90 120 104Q121 118 123.4 128Q114 130 108 131Q113 100 110 68Z" fill="${CREAM2}" stroke="none"/>
      <path d="M84 112Q82 120 79.6 126M116 112Q118 120 120.4 126M92 118L90 128M108 118L110 128" stroke="${CREAM3}" stroke-width="1"/>`;
    const collar = `<path d="M91 68Q100 74 109 68L102.4 108L99.2 108Z" fill="${BRICK}"/>
      ${tube("M91 67.6Q94.6 90 101 108", 3, CREAM)}${tube("M109 67.6Q106.4 88 101.6 107", 3, CREAM)}
      <path d="M92 68.4Q100 75 108 68.4" stroke="${BRICK2}" stroke-width="1"/>`;
    const tie = `<path d="M80.4 112.6Q100 118.6 119.6 112.6L119.8 116.4Q100 122.4 80.2 116.4Z" fill="${BRICK}" stroke-width="1"/>
      <path d="M81 114.6Q100 120.6 119 114.6" stroke="${BRICK3}" stroke-width=".8"/>
      <path d="M99.4 118.6L94.6 130M100.6 118.6L106 129.6" stroke="#1f1b2e" stroke-width="3.4"/><path d="M99.4 118.6L94.6 130M100.6 118.6L106 129.6" stroke="${BRICK}" stroke-width="2"/>
      <path d="M99.6 117.4Q93 112.8 93.6 117.6Q94.4 121 99.6 118.2ZM100.4 117.4Q107 112.8 106.4 117.6Q105.6 121 100.4 118.2Z" fill="${BRICK}" stroke-width="1"/>
      <circle cx="100" cy="117.6" r="2.6" fill="${GOLD}" stroke-width=".9"/>`;
    return G(slL + slR + body + collar + tie);
  };

  const mikoHakama = () => {
    let pl = "", hi = "";
    const tops = [87, 93.4, 100, 106.6, 113], hems = [78.4, 89.4, 100, 110.6, 121.6];
    for (let i = 0; i < 5; i++) {
      pl += `M${tops[i]} 122Q${(tops[i] + hems[i]) / 2 - 0.4 * (i - 2)} 180 ${hems[i]} 231.4`;
      hi += `M${tops[i] - 1.7} 122Q${(tops[i] + hems[i]) / 2 - 2 - 0.4 * (i - 2)} 180 ${hems[i] - 3.2} 231`;
    }
    return G(`<path d="M84 112L116 112Q119 135 123 165Q126 200 127.4 230Q114 236 101 232.6Q100 233.4 99 232.6Q86 236 72.6 230Q74 200 77 165Q81 135 84 112Z" fill="${BRICK}"/>
      <path d="M${hi}" stroke="${BRICK3}" stroke-width="1.4" opacity=".75"/>
      <path d="M116 112Q119 135 123 165Q126 200 127.4 230Q122 233 117 234Q116 190 112.4 150Q113 130 112 112Z" fill="${BRICK2}" stroke="none" opacity=".75"/>
      <path d="${pl}" stroke="${BRICK2}" stroke-width="1.3"/>
      <path d="M73 224.6Q86 229.4 99.4 227.6M100.6 227.6Q114 229.4 127 224.6" stroke="${GOLD}" stroke-width=".9"/>`);
  };

  const mikoRibbon = () => G(`<path d="M113 25Q119 33 120.6 42" stroke="#1f1b2e" stroke-width="3.6"/><path d="M113 25Q119 33 120.6 42" stroke="${BRICK}" stroke-width="2.2"/>
      <path d="M113 25Q122 29 126 38" stroke="#1f1b2e" stroke-width="3.6"/><path d="M113 25Q122 29 126 38" stroke="${BRICK2}" stroke-width="2.2"/>
      <path d="M112 25Q106 14 98 18.6Q94 24 100.6 28.6Q107 29.4 112 25Z" fill="${BRICK}"/>
      <path d="M114 25Q121 14 128 18.6Q131 24.6 124.4 28.4Q118 29.4 114 25Z" fill="${BRICK}"/>
      <path d="M110 24.6Q105 17.4 99.4 19.4M116 24.4Q121 17.4 126.6 19.4" stroke="${CREAM}" stroke-width="1.5"/>
      <path d="M109 26.6Q102.6 28 100.6 26M117.6 26.4Q123.6 28 125.6 25.8" stroke="${BRICK2}" stroke-width="1"/>
      <rect x="110.6" y="21.6" width="5.8" height="7" rx="2.4" fill="${BRICK2}" stroke-width="1"/><path d="M111.4 23.6H115.6" stroke="${CREAM}" stroke-width="1"/>
      <path d="M119.4 36Q123.4 40 123.2 46" stroke="${GOLD}" stroke-width="1"/>
      <circle cx="123.2" cy="49.4" r="3.6" fill="${GOLD}" stroke-width="1"/><path d="M120.4 50Q123.2 51.6 126 50M123.2 52.6V53.2" stroke="#1f1b2e" stroke-width=".8"/><path d="M121 47.2Q122.2 46 123.6 46.2" stroke="${GOLD2}" stroke-width=".9"/>`);

  const mikoZori = () => {
    const foot = `<path d="M83.2 232.2L98.8 232.2L99 238.6Q99.4 243 97 243.4L85 243.4Q82.6 243 83 238.6Z" fill="${CREAM}"/>
      <path d="M85 233.6L85.4 241M97 233.6L96.6 241" stroke="${CREAM3}" stroke-width="1" opacity=".8"/><path d="M91 238.4L91 243.4" stroke="#8c8372" stroke-width=".9"/>
      <path d="M82 241.2Q91 239.8 100 241.2L101 244.6Q100 246.6 97 246.6L85 246.6Q82 246.6 81 244.6Z" fill="#c8b184"/>
      <path d="M82.6 242.2Q91 240.8 99.4 242.2" stroke="#e0cfa6" stroke-width=".9"/><path d="M82 245.2Q91 246.6 100 245.2" stroke="${BROWN}" stroke-width="1.1"/>
      <path d="M91 241L85.4 233.6M91 241L96.6 233.6" stroke="#1f1b2e" stroke-width="3.2"/><path d="M91 241L85.4 233.6M91 241L96.6 233.6" stroke="${BRICK}" stroke-width="1.8"/>
      <path d="M91.2 240.6L91 237.4" stroke="${BRICK}" stroke-width="1.4"/><circle cx="91" cy="241" r="1.5" fill="${CREAM}" stroke-width=".7"/>`;
    return G(foot + mir(foot));
  };

  const gohei = () => {
    const strip = (x0, dir, y0) => {
      const L = [], R = [];
      for (let i = 0; i < 6; i++) { const x = x0 + (i % 2 ? dir * 6 : 0), y = y0 + i * 7.6; L.push(x + " " + y); R.unshift((x + 6.4) + " " + y); }
      return `<path d="M${L.join("L")}L${R.join("L")}Z" fill="${CREAM}"/>`;
    };
    return G(`${strip(137.8, -1, 62)}${strip(146.6, 1, 62)}
      <path d="M133 152L148.2 55" stroke="#1f1b2e" stroke-width="5.2"/><path d="M133 152L148.2 55" stroke="#d8c7a0" stroke-width="3"/>
      <path d="M133.6 148L135 138" stroke="${BROWN}" stroke-width="3" stroke-linecap="butt" opacity=".55"/>
      <path d="M142.4 105.6L143.4 99.2" stroke="${GOLD}" stroke-width="3.6" stroke-linecap="butt"/>
      <path d="M144.6 82.4L145.8 74.6" stroke="${BRICK}" stroke-width="3.6" stroke-linecap="butt"/><path d="M144.9 80.6L146 73" stroke="${CREAM}" stroke-width="1" stroke-linecap="butt"/>
      <circle cx="148.4" cy="53.4" r="2.8" fill="${GOLD}" stroke-width="1"/>
      <path d="M143.2 99.2L142.4 106.6" stroke="${BRICK}" stroke-width="1"/>
      ${FIST}`);
  };

  const mikoBack = () => G(`<path d="M84 68Q100 62 116 68L138 84Q149 132 147 200Q139 206 130 202Q120 209 110 203Q100 210 90 203Q80 209 70 202Q61 206 53 200Q51 132 62 84Z" fill="${CREAM}"/>
      <path d="M62 84Q51 132 53 200Q61 206 70 202Q76 160 73 106Z" fill="${CREAM2}" stroke="none"/><path d="M138 84Q149 132 147 200Q139 206 130 202Q124 160 127 106Z" fill="${CREAM2}" stroke="none"/>
      <path d="M85 124Q86 170 90 203M115 124Q114 170 110 203" stroke="${CREAM3}" stroke-width="1"/>
      <path d="M63.4 90Q53.4 134 55.4 196M136.6 90Q146.6 134 144.6 196" stroke="${BRICK}" stroke-width="2.6" stroke-linecap="butt"/>
      <path d="M54.6 196.6Q61 202.4 70 198.4Q80 205 90 199.4Q100 206 110 199.4Q120 205 130 198.4Q139 202.4 145.4 196.6" stroke="${BRICK}" stroke-width="2.4"/>`);

  Avatar.add("junior", {
    id: "miko",
    name: "Miko — strażniczka świątyni",
    pieces: [
      { id: "miko-top", slot: "top", name: "Biała kosode z czerwonym wykończeniem", svg: mikoTop() },
      { id: "miko-hakama", slot: "legs", name: "Czerwone hakama", svg: mikoHakama() },
      { id: "miko-ribbon", slot: "hat", name: "Wstążka z dzwoneczkiem", svg: mikoRibbon() },
      { id: "miko-zori", slot: "feet", name: "Sandały zori i białe tabi", svg: mikoZori() },
      { id: "miko-gohei", slot: "hand", name: "Gohei ze wstęgami shide", svg: gohei() },
      { id: "miko-haori", slot: "back", name: "Długie białe haori", svg: mikoBack() }
    ]
  });

  /* ============================================================ 3. WALKIRIA ============================================================ */
  const wing = () => {
    // lewe skrzydełko hełmu (prawe = lustro); pióra od dolnego do górnego
    const feather = (bx, by, tx, ty, w, fill) => {
      const mx = (bx + tx) / 2, my = (by + ty) / 2, dx = tx - bx, dy = ty - by, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
      return `<path d="M${bx} ${by}Q${f1(mx + nx * w)} ${f1(my + ny * w)} ${tx} ${ty}Q${f1(mx - nx * w * .5)} ${f1(my - ny * w * .5)} ${bx} ${by}Z" fill="${fill}"/>`;
    };
    return feather(80, 29.4, 58, 34.6, 5.4, STEEL) + feather(80, 28.4, 54, 26.6, 6, SILVER) + feather(80, 27.4, 53, 18.4, 6, SILVER2) + feather(80, 26.4, 59, 10.4, 5, SILVER);
  };
  const valkHelm = () => G(`${wing()}${mir(wing())}
      <path d="M77 36Q76.4 20 88 15.4Q94 12.6 100 12.6Q106 12.6 112 15.4Q123.6 20 123 36Q100 31.4 77 36Z" fill="${SILVER}"/>
      <path d="M100 12.6Q106 12.6 112 15.4Q123.6 20 123 36Q114 33.6 109 32.8Q112 24 100 12.6Z" fill="${STEEL}" stroke="none" opacity=".75"/>
      <path d="M82.6 24Q86 17.6 94 15.6" stroke="${SILVER2}" stroke-width="1.6"/>
      <path d="M100 12.8L100 31.8" stroke="${GOLD}" stroke-width="2.4"/><path d="M100 12.8L100 31.8" stroke="#1f1b2e" stroke-width=".6"/>
      <path d="M76.8 33.4Q100 39 123.2 33.4L123.4 28Q100 33.6 76.6 28Z" fill="${GOLD}" stroke-width="1.1"/>
      <path d="M78 31.4Q100 37 122 31.4" stroke="${GOLD2}" stroke-width=".8"/>
      <path d="M97 30.4L100 27.4L103 30.4L100 34.2Z" fill="${TEAL}" stroke-width="1"/><path d="M99 30.2L100 29" stroke="${SILVER2}" stroke-width=".8"/>
      <circle cx="82" cy="31.6" r="1.1" fill="${SILVER2}" stroke-width=".6"/><circle cx="118" cy="31.6" r="1.1" fill="${SILVER2}" stroke-width=".6"/>`);

  const valknut = (cx, cy, k) => {
    let s = "";
    for (let i = 0; i < 3; i++) {
      const a = (-90 + i * 120) * Math.PI / 180, px = cx + Math.cos(a) * 3.2 * k, py = cy + Math.sin(a) * 3.2 * k;
      const v = [0, 1, 2].map(j => { const b = a + Math.PI + (j - 1) * 2.0944 + 0; return [f1(px + Math.cos(b + Math.PI) * 4.6 * k), f1(py + Math.sin(b + Math.PI) * 4.6 * k)]; });
      s += `<path d="M${v.map(p => p.join(" ")).join("L")}Z" fill="none"/>`;
    }
    return `<g stroke="${STEEL2}" stroke-width="1.1">${s}</g>`;
  };

  const valkTop = () => {
    const armL = tube("M81 78Q74.7 100.6 73.8 113.6Q73.2 120 72.2 126", 9.6, PLUM) + tube("M72.9 112.4Q72.4 119 71.4 125.6", 10.6, BROWN).replace(/stroke-width="12.8"/, 'stroke-width="12.8" stroke-linecap="butt"').replace(/stroke-width="10.6"/, 'stroke-width="10.6" stroke-linecap="butt"');
    const armR = tube("M118.7 78Q125.2 100.5 128 111.7Q131 118.4 134.4 122", 9.6, PLUM) + tube("M129 112.6Q131.6 118.4 134.2 121.6", 10.6, BROWN).replace(/stroke-width="12.8"/, 'stroke-width="12.8" stroke-linecap="butt"').replace(/stroke-width="10.6"/, 'stroke-width="10.6" stroke-linecap="butt"');
    const paul = `<path d="M82.4 71Q71 69.6 65.4 80.6Q65.4 90.6 76.6 91.6Q78.4 82 85 76Z" fill="${SILVER}"/><path d="M65.8 81Q71.6 84 77.6 82.6M67 86.6Q72.4 89 77 88.6" stroke="${STEEL}" stroke-width="1"/><path d="M69 75Q74 71.8 80 72.6" stroke="${SILVER2}" stroke-width="1.2"/>
      <path d="M66 82.6Q65.6 88 70 91" stroke="${GOLD}" stroke-width="1.1"/>`;
    return G(`${armL}${armR}
      <path d="M85 70Q100 79 115 70L119 86Q117.6 100 114.4 111Q113.4 117 113 123Q100 127 87 123Q86.6 117 85.6 111Q82.4 100 81 86Z" fill="${BROWN}"/>
      <path d="M110 76L115 70L119 86Q117.6 100 114.4 111Q113.4 117 113 123Q108 124.4 104 125Q110 100 110 76Z" fill="${BROWN3}" stroke="none" opacity=".8"/>
      <path d="M89.4 77Q100 85 110.6 77L113.2 95Q108.6 106.4 100 108.6Q91.4 106.4 86.8 95Z" fill="${SILVER}"/>
      <path d="M104 83Q110 80 110.6 77L113.2 95Q111 101 106.6 105Q108 92 104 83Z" fill="${STEEL}" stroke="none" opacity=".6"/>
      <path d="M91 79.6Q93 87 90.4 94" stroke="${SILVER2}" stroke-width="1.3"/>
      <path d="M92.4 83.4Q100 90.6 107.6 83.4M91 90Q100 97 109 90" stroke="${STEEL}" stroke-width=".8" opacity=".55"/>
      ${valknut(100, 93.6, 1)}
      <path d="M86.4 111.6Q100 116.6 113.6 111.6M87 118Q100 122.8 113 118" stroke="${BROWN3}" stroke-width="1"/>
      <path d="M85.8 111Q100 116.4 114.2 111L113.6 117.6Q100 122.4 86.4 117.6Z" fill="${BROWN2}" stroke-width="1"/>
      <path d="M86 118.4L113.8 118.4L113 124Q100 128 87 124Z" fill="${BROWN3}"/>
      <circle cx="100" cy="121" r="3.8" fill="${SILVER}" stroke-width="1"/><circle cx="100" cy="121" r="1.6" fill="${GOLD}" stroke-width=".7"/>
      <circle cx="91" cy="114.4" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="109" cy="114.4" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="91" cy="121.4" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="109" cy="121.4" r=".9" fill="${SILVER2}" stroke-width=".5"/>
      <path d="M91 68Q100 74 109 68L112 72Q100 80 88 72Z" fill="${PLUM2}" stroke-width="1.1"/><path d="M93 71Q100 76 107 71" stroke="${GOLD}" stroke-width=".9"/>
      ${paul}${mir(paul)}
      <circle cx="72" cy="117" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="72.8" cy="121.4" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="131.4" cy="118" r=".9" fill="${SILVER2}" stroke-width=".5"/><circle cx="133" cy="121" r=".9" fill="${SILVER2}" stroke-width=".5"/>`);
  };

  const valkKilt = () => {
    let pl = "", tabs = "";
    for (let i = 0; i < 6; i++) { const t = 87 + i * 5.2, h = 76 + i * 9.6; pl += `M${f1(t)} 120Q${f1((t + h) / 2)} 144 ${f1(h)} 166`; }
    for (let i = 0; i < 5; i++) { const x = 77.6 + i * 9.7, y = 165 + 2.4 * Math.sin(i * Math.PI / 4); tabs += `<path d="M${f1(x)} ${f1(y)}h9.2v6.6Q${f1(x + 4.6)} ${f1(y + 11)} ${f1(x)} ${f1(y + 6.6)}Z" fill="${BROWN2}" stroke-width="1"/><circle cx="${f1(x + 4.6)}" cy="${f1(y + 3.6)}" r=".9" fill="${SILVER2}" stroke-width=".5"/>`; }
    const wrap = cx => {
      let s = tube(`M${cx} 186L${cx} 214`, 14, BROWN3).replace(/stroke-width="16.2"/, 'stroke-width="16.2" stroke-linecap="butt"').replace(/stroke-width="14"/, 'stroke-width="14" stroke-linecap="butt"');
      for (let i = 0; i < 8; i++) { const y = 188 + i * 3.6; s += `<path d="M${cx - 7} ${f1(y + 4)}L${cx + 7} ${f1(y)}" stroke="#1f1b2e" stroke-width="3.6" stroke-linecap="butt"/><path d="M${cx - 7} ${f1(y + 4)}L${cx + 7} ${f1(y)}" stroke="${BROWN2}" stroke-width="2.2" stroke-linecap="butt"/>`; }
      return s + `<path d="M${cx - 7} 187L${cx + 7} 187" stroke="${SILVER}" stroke-width="2" stroke-linecap="butt"/><circle cx="${cx}" cy="187" r="1.4" fill="${GOLD}" stroke-width=".6"/>`;
    };
    return G(`${wrap(92.4)}${wrap(107.6)}
      <path d="M86 116L114 116Q119.4 140 125.6 166Q100 172 74.4 166Q80.6 140 86 116Z" fill="${BROWN}"/>
      <path d="M109 118Q115 142 122 168Q123.8 167.6 125.6 166Q119.4 140 114 116Z" fill="${BROWN3}" stroke="none" opacity=".8"/>
      <path d="${pl}" stroke="${BROWN3}" stroke-width="1.1"/>
      <path d="M85 118.4Q92 119 93 150M107 119Q107 140 111 156" stroke="${BROWN2}" stroke-width="1.2" opacity=".8"/>
      ${tabs}
      <path d="M74.6 160Q100 166.6 125.4 160L125.6 166Q100 172.4 74.4 166Z" fill="${PLUM}" stroke-width="1"/>
      <path d="M75 163Q100 169.4 125 163" stroke="${SILVER}" stroke-width="1" stroke-dasharray="1.6 2.8"/>`);
  };

  const valkBoots = () => {
    const boot = `<path d="M82.2 212H99.8L99.9 236Q104 238 102.6 244Q101.6 248 95 248H86Q80 248 80.6 242Q81.4 238 84 236Z" fill="${BROWN}"/>
      <path d="M92 214Q97 226 99.9 236Q104 238 102.6 244Q101.6 248 95 248L94 248Q94 236 92 214Z" fill="${BROWN3}" stroke="none" opacity=".7"/>
      <path d="M81 245.4Q91 248.6 102 245.4" stroke="${BROWN3}" stroke-width="1.6"/>
      <path d="M91 216L91 236" stroke="${BROWN3}" stroke-width="1.1"/>
      <path d="M86 219.4L96 223M96 219.4L86 223M86 225L96 228.6M96 225L86 228.6M86 230.6L96 234" stroke="${CREAM2}" stroke-width="1.1"/>
      <circle cx="86" cy="219.4" r=".8" fill="${GOLD}" stroke-width=".4"/><circle cx="96" cy="219.4" r=".8" fill="${GOLD}" stroke-width=".4"/><circle cx="86" cy="225" r=".8" fill="${GOLD}" stroke-width=".4"/><circle cx="96" cy="225" r=".8" fill="${GOLD}" stroke-width=".4"/>
      <path d="M82 236.6Q91 239.4 100 236.6" stroke="${BROWN3}" stroke-width="1"/>
      <path d="M80.8 214.6Q79.6 209.4 83.4 208.6Q84.4 205.4 88 207Q91 204.6 94 207Q98.4 205.4 99.4 209Q102 211.4 100.8 214.6Q91 218 80.8 214.6Z" fill="#ece5d6"/>
      <path d="M84 210.4l1.6 2.6M88.6 208.8l.8 3.2M93.2 209l-.2 3.2M97.4 210.4l-1.4 2.6M82.6 213.4l3 1M97.6 213.6l-2.8 1" stroke="${CREAM3}" stroke-width=".8"/>`;
    return G(boot + mir(boot));
  };

  const valkCloak = () => {
    let sc = "", hem = "";
    // rzędy piór (łuski) w dół peleryny
    for (let r = 0; r < 4; r++) {
      const y = 134 + r * 15.6, off = r % 2 ? 6 : 0, xl = 60 - 12.6 * (y - 82) / 114 + 3, xr = 200 - xl;
      for (let x = 48 + off; x + 12 < 160; x += 12) if (x >= xl && x + 12 <= xr) sc += `M${x} ${y}Q${x + 6} ${y + 12} ${x + 12} ${y}`;
    }
    // pióra na brzegu
    for (let i = 0; i < 9; i++) { const x = 48.6 + i * 11.6; hem += `<path d="M${f1(x)} 196Q${f1(x + 5.8)} 214 ${f1(x + 11.6)} 196Z" fill="${i % 2 ? SEA : TEAL}" stroke-width="1"/>`; }
    return G(`<path d="M80 64Q100 58 120 64L140 82Q153 140 152.6 196L47.4 196Q47 140 60 82Z" fill="#2d5272"/>
      <path d="M60 82Q47 140 47.4 196L60 196Q64 150 70 100Z" fill="#22405c" stroke="none"/><path d="M140 82Q153 140 152.6 196L140 196Q136 150 130 100Z" fill="#22405c" stroke="none"/>
      <path d="${sc}" stroke="#4d7ea0" stroke-width="1.1" opacity=".9"/>
      ${hem}
      <path d="M47.4 196L152.6 196" stroke="#1f1b2e" stroke-width=".8" opacity=".6"/>
      <path d="M64 66Q60 74 65 79Q60 86 67 91Q64 98 74 98L126 98Q136 98 133 91Q140 86 135 79Q140 74 136 66Q126 58 100 58Q74 58 64 66Z" fill="#ece5d6"/>
      <path d="M65 70Q69 70 70.6 74M66 83Q70 82 72 86M68.4 92.6Q72 92 73.6 95.6M135 70Q131 70 129.4 74M134 83Q130 82 128 86M131.6 92.6Q128 92 126.4 95.6" stroke="${CREAM3}" stroke-width="1"/>
      <path d="M84 60Q100 66 116 60L122 78Q100 90 78 78Z" fill="#2d5272" stroke="none"/>`);
  };

  const valkShield = () => {
    const cx = 157, cy = 124, R = 24.6;
    let studs = "", wedges = "", pet = "", pet2 = "";
    for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; studs += `<circle cx="${f1(cx + Math.cos(a) * 20.6)}" cy="${f1(cy + Math.sin(a) * 20.6)}" r="1.1" fill="${GOLD}" stroke-width=".5"/>`; }
    for (let i = 0; i < 8; i += 2) { const a1 = i * 45 * Math.PI / 180, a2 = (i + 1) * 45 * Math.PI / 180; wedges += `M${cx} ${cy}L${f1(cx + Math.cos(a1) * 19)} ${f1(cy + Math.sin(a1) * 19)}A19 19 0 0 1 ${f1(cx + Math.cos(a2) * 19)} ${f1(cy + Math.sin(a2) * 19)}Z`; }
    for (let i = 0; i < 8; i++) { pet += `<path d="M0 0Q4.6 -6.4 0 -15.6Q-4.6 -6.4 0 0Z" transform="translate(${cx} ${cy}) rotate(${i * 45})"/>`; pet2 += `<path d="M0 -2Q2 -6.4 0 -11Q-2 -6.4 0 -2Z" transform="translate(${cx} ${cy}) rotate(${i * 45})"/>`; }
    return G(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${SILVER}"/>
      <circle cx="${cx}" cy="${cy}" r="21.4" fill="${INDIGO}"/>
      <path d="${wedges}" fill="${INDIGO2}" stroke="none" opacity=".7"/>
      <circle cx="${cx}" cy="${cy}" r="19" stroke="${TEAL}" stroke-width="1.2"/>
      <path d="M${cx - 21.6} ${cy - 6}A23 23 0 0 1 ${cx - 9} ${cy - 20.6}" stroke="${SILVER2}" stroke-width="1.6" opacity=".8"/>
      ${studs}
      <g fill="${GOLD}" stroke-width="1">${pet}</g><g fill="${BRICK}" stroke-width=".8">${pet2}</g>
      <circle cx="${cx}" cy="${cy}" r="5.6" fill="${SILVER}" stroke-width="1.1"/><circle cx="${cx}" cy="${cy}" r="2.4" fill="${GOLD}" stroke-width=".8"/>
      <path d="M${cx - 3.4} ${cy - 3.2}Q${cx - 1.4} ${cy - 4.8} ${cx + .6} ${cy - 4.2}" stroke="${SILVER2}" stroke-width="1"/>
      ${FIST}`);
  };

  Avatar.add("junior", {
    id: "walkiria",
    name: "Walkiria",
    pieces: [
      { id: "walk-armor", slot: "top", name: "Napierśnik z nordyckim węzłem", svg: valkTop() },
      { id: "walk-helm", slot: "hat", name: "Srebrny hełm ze skrzydłami", svg: valkHelm() },
      { id: "walk-kilt", slot: "legs", name: "Skórzana spódnica i owijki", svg: valkKilt() },
      { id: "walk-boots", slot: "feet", name: "Sznurowane buty z futrem", svg: valkBoots() },
      { id: "walk-cloak", slot: "back", name: "Błękitna peleryna z futrem", svg: valkCloak() },
      { id: "walk-shield", slot: "hand", name: "Tarcza z nordycką rozetą", svg: valkShield() }
    ]
  });
})();
