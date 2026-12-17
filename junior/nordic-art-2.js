// Junior – oryginalne rysunki w stylu nordyckim (skandynawski folk, płaskie wycinanki, bez obrysów), część 2.
"use strict";

window.NORDIC_ART = window.NORDIC_ART || {};

(function () {
  const IND = "#1d2336", NAV = "#243b55", PLU = "#4a3a5c", BRI = "#b5483a", TER = "#c9694f", MUS = "#d9a441",
    SAG = "#8da08b", FOR = "#4e6b57", BLU = "#7f9bb3", TEA = "#5fa8a0", CRE = "#faf6ec", SAN = "#d9bf9e",
    COC = "#6b4f3c", INK = "#2c2a3a", SNO = "#e8eef2";
  const svg = body => `<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'>${body}</svg>`;
  const P = (d, f, o) => `<path d='${d}' fill='${f}'${o ? ` opacity='${o}'` : ""}/>`;
  const C = (x, y, r, f, o) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${f}'${o ? ` opacity='${o}'` : ""}/>`;
  const E = (x, y, rx, ry, f, o) => `<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='${ry}' fill='${f}'${o ? ` opacity='${o}'` : ""}/>`;
  const R = (x, y, w, h, f, o) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='${f}'${o ? ` opacity='${o}'` : ""}/>`;
  const L = (d, s, w, o) => `<path d='${d}' fill='none' stroke='${s}' stroke-width='${w || 1}' stroke-linecap='round' stroke-linejoin='round'${o ? ` opacity='${o}'` : ""}/>`;
  const f1 = n => Math.round(n * 10) / 10;
  // gwiazda n-ramienna
  const star = (cx, cy, ro, ri, n, rot) => {
    let d = "";
    for (let i = 0; i < n * 2; i++) {
      const a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, r = i % 2 ? ri : ro;
      d += (i ? "L" : "M") + f1(cx + r * Math.cos(a)) + " " + f1(cy + r * Math.sin(a));
    }
    return d + "Z";
  };
  // listek (kropla)
  const leaf = (x, y, a, s, f) => `<path d='M0 0Q${s * .7} ${-s * .5} 0 ${-s}Q${-s * .7} ${-s * .5} 0 0Z' fill='${f}' transform='translate(${x} ${y}) rotate(${a})'/>`;
  const snowG = (y, f) => P(`M0 ${y}Q16 ${y - 4} 32 ${y - 1}T64 ${y - 2}V64H0Z`, f || SNO);

  Object.assign(window.NORDIC_ART, {
    longship: svg(
      P("M0 50Q8 46 16 50T32 50T48 50T64 50V64H0Z", NAV) + P("M0 55Q8 51 16 55T32 55T48 55T64 55V64H0Z", TEA, .8)
      + R(31, 8, 2.2, 32, SAN) + R(14, 8, 36, 2.4, COC)
      + R(17, 10, 30, 22, CRE) + R(17, 10, 30, 22, SAN, .0)
      + [20, 28, 36, 44].map(x => R(x, 10, 3.5, 22, BRI)).join("") + R(17, 20, 30, 2.6, MUS, .9)
      + P("M17 32H47V29Q32 33 17 29Z", SAN, .8)
      + P("M4 40Q-1 30 5 22Q8 19 11 21L9 24Q7 26 9 30Q11 36 13 40Z", COC) + P("M5 22Q6 18 10 18L13 21L9 24Z", COC) + C(8.5, 21, 1, MUS)
      + P("M60 40Q64 33 61 27Q58 33 54 40Z", COC)
      + P("M3 38H61Q56 53 32 54Q8 53 3 38Z", COC) + P("M3 38H61L59 42H5Z", BRI) + P("M7 49Q32 56 57 49Q50 54 32 54Q14 54 7 49Z", IND, .35)
      + [11, 19, 27, 35, 43, 51].map((x, i) => C(x + 1, 45, 2.7, i % 2 ? CRE : MUS) + C(x + 1, 45, 1, i % 2 ? BRI : COC)).join("")
      + L("M4 38H60", SAN, 1)),
    cabin: svg(
      snowG(54) + E(32, 57, 26, 4, SNO)
      + R(41, 12, 6, 14, BRI) + R(40, 11, 8, 3, COC) + C(44, 7, 2.4, SNO, .8) + C(47, 3.5, 2, SNO, .55)
      + R(10, 30, 44, 24, BRI) + [34, 38, 42, 46, 50].map(y => L(`M10 ${y}H54`, "#8f3329", .8)).join("")
      + R(10, 50, 44, 4, "#8f3329", .6)
      + P("M5 33L32 13L59 33Z", FOR) + P("M5 33L32 13L32 33Z", "#3e5846", .8)
      + P("M7 31.5L32 14L57 31.5Q52 29 47 31.5Q42 28 37 31.5Q32 27 27 31.5Q22 28 17 31.5Q12 29 7 31.5Z", SNO)
      + R(15, 37, 13, 11, CRE) + R(17, 39, 9, 7, MUS) + R(21, 39, .9, 7, CRE) + R(17, 42.5, 9, .9, CRE)
      + R(38, 36, 11, 18, CRE) + R(40, 38, 7, 16, COC) + C(45, 47, .8, MUS)
      + C(32, 25, 2.6, MUS) + C(32, 25, 1, CRE)),
    staveChurch: svg(
      snowG(57) + R(8, 38, 48, 19, COC) + R(8, 52, 48, 5, "#52392b") + R(8, 38, 48, 2.6, SAN)
      + P("M4 39L32 24L60 39Z", PLU) + P("M4 39L32 24L32 39Z", NAV, .5) + L("M8 38.5L32 26L56 38.5", SAN, 1)
      + R(24, 23, 16, 5, COC) + P("M22 24L32 12L42 24Z", PLU) + L("M25 23L32 14L39 23", SAN, .8)
      + R(28, 8, 8, 5, COC) + P("M26 9L32 -1L38 9Z", PLU)
      + P("M32 -1L32 -1", PLU) + P("M32 0V-0", PLU)
      + P("M30 3Q27 1 25 3Q27 4 28 5Z", MUS) + P("M34 3Q37 1 39 3Q37 4 36 5Z", MUS)
      + P("M4 39Q0 36 -1 31Q3 33 6 37Z", MUS) + P("M60 39Q64 36 65 31Q61 33 58 37Z", MUS)
      + P("M22 24Q18 22 17 18Q20 20 24 22Z", MUS) + P("M42 24Q46 22 47 18Q44 20 40 22Z", MUS)
      + P("M26 41h12v16H26z", INK) + P("M26 41Q32 34 38 41Z", INK) + P("M27.5 44Q32 39 36.5 44V57H27.5Z", MUS, .85)
      + [12, 17, 47, 52].map(x => R(x, 43, 3, 6, MUS)).join("")
      + [0, 1, 2, 3, 4, 5].map(i => C(11 + i * 8.4, 54.5, 1, SAN)).join("")),
    lighthouse: svg(
      P("M32 17L-2 4V30Z", MUS, .25).replace("M32 17L-2 4V30Z", "M32 17L0 6V28Z") + P("M32 17L64 6V28Z", MUS, .25)
      + P("M0 54Q10 50 20 54T44 54T64 54V64H0Z", TEA, .85) + P("M0 59Q10 55 20 59T44 59T64 59V64H0Z", NAV)
      + P("M10 58Q14 46 26 46H40Q50 46 54 58Z", COC) + P("M10 58Q14 50 22 48Q16 52 16 58Z", "#52392b")
      + P("M23 48L26 20H38L41 48Z", CRE) + P("M24.2 40L25 33H39L39.8 40Z", BRI) + P("M25.3 27L26 20H38L38.7 27Z", BRI)
      + P("M33 20H38L41 48H35Z", SAN, .55)
      + R(30, 42, 4, 6, COC) + R(30.5, 34, 3, 3, MUS) + R(30.5, 27, 3, 3, MUS)
      + R(22, 17, 20, 3.4, INK) + L("M22 17H42", SAN, .9) + R(26, 10, 12, 7, MUS) + R(31.4, 10, 1.2, 7, COC, .5)
      + P("M25 10Q32 2 39 10Z", BRI) + C(32, 3.5, 1.4, MUS)),
    pineTrio: svg(
      snowG(60)
      + [[13, 24, 13, FOR, 57], [51, 28, 12, SAG, 58], [32, 4, 19, FOR, 59]].map(([x, top, hw, col, base]) => {
        let s = R(x - 2, base - 8, 4, 10, COC);
        const n = 4, step = (base - 6 - top) / n;
        for (let i = 0; i < n; i++) {
          const y = top + i * step * .92, w = hw * (.45 + .55 * (i + 1) / n), h = step * 1.5;
          s += P(`M${x} ${f1(y)}L${f1(x + w)} ${f1(y + h)}H${f1(x - w)}Z`, col)
            + P(`M${x} ${f1(y)}L${f1(x + w)} ${f1(y + h)}H${x}Z`, INK, .2)
            + P(`M${x} ${f1(y)}L${f1(x + w * .5)} ${f1(y + h * .5)}Q${f1(x + w * .2)} ${f1(y + h * .4)} ${x} ${f1(y + h * .55)}Q${f1(x - w * .25)} ${f1(y + h * .4)} ${f1(x - w * .5)} ${f1(y + h * .5)}Z`, SNO);
        }
        return s;
      }).join("")),
    birch: svg(
      snowG(60) + L("M30 40Q22 32 15 30", CRE, 2) + L("M33 30Q42 24 49 22", CRE, 2) + L("M31 20Q27 14 24 10", CRE, 1.6)
      + P("M29 60Q30 40 29.5 8H34.5Q34 40 36 60Z", CRE) + P("M33 8H34.5Q34 40 36 60H32.5Q33.5 40 33 8Z", SAN, .7)
      + [14, 24, 33, 43, 52].map((y, i) => R(i % 2 ? 31 : 29.4, y, 3 + i % 3, 1.6, INK)).join("")
      + [[12, 28, -40], [17, 31, 30], [24, 32, -70], [48, 20, 40], [52, 24, 80], [45, 27, -30], [24, 8, -20], [22, 12, -60], [27, 6, 20], [36, 6, 10], [33, 11, 50]]
        .map(([x, y, a], i) => leaf(x, y + 2, a, 6, i % 3 ? MUS : TER)).join("")),
    mushroom: svg(
      snowG(60, SAG) + E(32, 60, 28, 3, FOR, .7)
      + P("M14 56Q15 46 18 42H26Q27 48 29 56Z", CRE) + P("M24 42H26Q27 48 29 56H25Q25 48 24 42Z", SAN, .6)
      + P("M5 42Q6 22 22 22Q38 22 38 42Q22 46 5 42Z", BRI) + P("M30 24Q38 30 38 42Q32 44 27 44Q34 36 30 24Z", INK, .18)
      + C(12, 35, 2.4, CRE) + C(21, 29, 2.6, CRE) + C(29, 35, 2.2, CRE) + C(19, 39, 1.4, CRE) + C(33, 29, 1.3, CRE)
      + P("M40 56Q40 44 44 40H50Q51 46 52 56Z", CRE) + P("M48 40H50Q51 46 52 56H48Q48 46 48 40Z", SAN, .6)
      + P("M32 40Q33 28 46 28Q58 28 59 40Q46 43 32 40Z", TER) + C(41, 33, 1.8, CRE) + C(49, 31.5, 2, CRE) + C(54, 36, 1.4, CRE)
      + leaf(8, 58, -30, 9, FOR) + leaf(10, 58, 20, 7, SAG) + leaf(58, 58, 30, 8, FOR) + C(6, 52, 1.6, MUS)),
    crescentMoon: svg(
      P("M42 7A25 25 0 1 0 57 46A21 21 0 1 1 42 7Z", SAN, .55).replace("M42 7", "M44 9").replace("A25 25 0 1 0 57 46", "A25 25 0 1 0 59 48")
      + P("M40 6A25 25 0 1 0 55 45A20 20 0 1 1 40 6Z", CRE)
      + [[14, 20], [11, 28], [10, 36], [12, 44], [17, 50], [24, 54]].map(([x, y]) => C(x + 5, y, .9, SAN)).join("")
      + P("M50 10L51.4 14.6L56 16L51.4 17.4L50 22L48.6 17.4L44 16L48.6 14.6Z", MUS)
      + P("M54 30L54.9 32.6L57.5 33.5L54.9 34.4L54 37L53.1 34.4L50.5 33.5L53.1 32.6Z", MUS)
      + P("M42 44L42.7 46.3L45 47L42.7 47.7L42 50L41.3 47.7L39 47L41.3 46.3Z", TER)
      + C(46, 22, 1, SNO) + C(58, 22, .9, SNO) + C(47, 38, .9, SNO)
      + L("M26 12Q20 22 20 32", SAN, 1.2, .8)),
    sunRosette: svg(
      P(star(32, 32, 30, 20, 16), TER) + P(star(32, 32, 26, 17, 16, -78.75), MUS)
      + C(32, 32, 15, BRI) + C(32, 32, 12.5, TER) + C(32, 32, 9.5, MUS) + C(32, 32, 5, CRE) + C(32, 32, 2.2, BRI)
      + Array.from({ length: 16 }, (_, i) => { const a = (i * 22.5 - 90) * Math.PI / 180; return C(f1(32 + 13.8 * Math.cos(a)), f1(32 + 13.8 * Math.sin(a)), 1, CRE); }).join("")
      + Array.from({ length: 16 }, (_, i) => { const a = (i * 22.5 - 90) * Math.PI / 180; return C(f1(32 + 24 * Math.cos(a)), f1(32 + 24 * Math.sin(a)), 1, BRI); }).join("")),
    aurora: svg(
      P("M0 38Q16 22 32 30T64 12V26Q48 42 32 44T0 54Z", PLU, .65)
      + P("M0 30Q16 12 32 22T64 4V18Q48 34 32 36T0 46Z", SAG, .75)
      + P("M0 22Q16 4 32 14T64 -4V10Q48 26 32 28T0 38Z", TEA, .85)
      + P("M0 34Q14 20 30 28T64 12V16Q46 30 30 32T0 40Z", TEA, .55)
      + L("M0 26Q16 8 32 18T64 2", SNO, 1, .6) + L("M0 40Q16 24 32 32T64 16", CRE, .8, .35)
      + P("M0 64V54Q16 46 30 52T64 48V64Z", NAV) + P("M0 64V59Q20 53 34 58T64 55V64Z", IND) + L("M0 54Q16 46 30 52T64 48", BLU, .9, .8)
      + P("M10 52L14 43L18 52Z", FOR) + P("M48 49L52 40L56 49Z", FOR)
      + [[8, 8], [22, 4], [50, 14], [58, 28], [40, 6], [4, 24]].map(([x, y], i) => C(x, y, i % 2 ? .9 : 1.3, CRE)).join("")
      + P("M30 6L30.8 8.2L33 9L30.8 9.8L30 12L29.2 9.8L27 9L29.2 8.2Z", MUS)),
    rosette: svg(
      P(star(32, 32, 30, 15, 8), BLU) + P(star(32, 32, 30, 15, 8, -67.5), NAV, .55)
      + P(star(32, 32, 25, 12, 8), SNO) + P(star(32, 32, 19, 9, 8, -67.5), BRI)
      + C(32, 32, 9, CRE) + C(32, 32, 6, MUS) + C(32, 32, 2.6, BRI)
      + Array.from({ length: 8 }, (_, i) => { const a = (i * 45 - 90) * Math.PI / 180; return C(f1(32 + 20.5 * Math.cos(a)), f1(32 + 20.5 * Math.sin(a)), 1.2, CRE) + C(f1(32 + 28.6 * Math.cos(a)), f1(32 + 28.6 * Math.sin(a)), 1.2, CRE); }).join("")),
    mountains: svg(
      P("M0 46L16 20L30 40L42 26L64 52V64H0Z", NAV) + P("M16 20L30 40L22 40Z", IND, .3)
      + P("M-2 54L20 22L40 54Z", BLU) + P("M20 22L40 54H26Z", NAV, .35)
      + P("M20 22L27.5 33Q24 31 21.5 34Q19 31 16 33Q14 31 11.5 34Z", SNO)
      + P("M26 54L46 14L66 54Z", SAG) + P("M46 14L66 54H52Z", FOR, .6)
      + P("M46 14L54.5 31Q51 29 48.5 33Q45.5 29 42 33Q40 30 37.5 31Z", CRE)
      + P("M0 64V56Q16 50 30 56T64 54V64Z", FOR) + P("M0 64V60Q18 56 34 61T64 59V64Z", IND, .8)
      + L("M0 56Q16 50 30 56T64 54", SAG, .9, .8)
      + P("M8 58L11 51L14 58Z", IND) + P("M52 57L55 50L58 57Z", IND)),
    runeStone: svg(
      snowG(60, SAG) + E(32, 59, 22, 3, FOR, .8)
      + P("M16 58L14 24Q14 6 32 5Q50 6 50 24L48 58Z", PLU) + P("M32 5Q50 6 50 24L48 58H36Q40 30 32 5Z", NAV, .75)
      + L("M16.5 56L14.8 24Q14.8 8 32 6.5Q49 8 49.2 24L47.5 56", BLU, 1.1, .85)
      + L("M22 20V46M22 24L29 30M22 30L29 36", MUS, 2.2) + L("M38 18L45 26L38 34M38 18V46", MUS, 2.2)
      + L("M26 51H38", MUS, 1.4, .7) + C(32, 13, 1.6, MUS)
      + P("M14 56Q18 51 22 55Q26 52 28 57Z", FOR) + P("M40 57Q44 52 48 55L49 58Z", FOR) + C(18, 53, .9, MUS)),
    lantern: svg(
      C(32, 34, 28, MUS, .14) + C(32, 34, 20, MUS, .18)
      + L("M25 12Q25 3 32 3Q39 3 39 12", SAN, 2) + C(32, 3.5, 1.6, SAN)
      + P("M20 20Q32 6 44 20Z", BRI) + R(18, 19, 28, 3, INK) + L("M18 20.5H46", SAN, .8)
      + R(20, 22, 24, 28, MUS) + P("M26 50Q22 40 32 30Q30 38 38 44Q38 48 36 50Z", TER) + P("M32 46Q28 42 32 36Q36 42 32 46Z", CRE)
      + R(20, 22, 24, 28, MUS, .0) + R(19, 22, 3, 28, INK) + R(42, 22, 3, 28, INK) + R(31, 22, 2, 28, INK, .85)
      + P("M17 50H47L44 56H20Z", INK) + L("M17 50H47", SAN, .9) + R(22, 56, 20, 3, COC)
      + C(25, 25, .9, CRE) + C(39, 25, .9, CRE)),
    sled: svg(
      snowG(58) + L("M6 52Q2 52 3 47Q4 45 7 46", SAN, 2.2)
      + L("M7 53Q32 55 58 53Q62 52 61 47", INK, 2.6) + L("M7 52Q32 54 58 52", SAN, 1)
      + R(14, 46, 2.6, 7, COC) + R(32, 46, 2.6, 7, COC) + R(50, 46, 2.6, 7, COC)
      + R(8, 42, 52, 5, SAN) + R(8, 45, 52, 2, COC, .5) + [14, 24, 34, 44, 54].map(x => C(x, 44, .9, BRI)).join("")
      + L("M52 42L58 14", COC, 2.2) + L("M55 17H62", SAN, 2.2)
      + R(18, 26, 22, 16, BRI) + R(18, 26, 22, 3, "#8f3329") + R(27, 26, 4, 16, MUS) + R(18, 33, 22, 3, MUS)
      + P("M29 26Q22 18 25 21Q28 22 29 26Q30 20 36 20Q31 22 29 26Z", MUS) + C(29, 26, 1.6, TER)
      + L("M20 38H24M34 38H38", CRE, 1, .0)),
    candle: svg(
      C(32, 20, 17, MUS, .16) + C(32, 20, 11, MUS, .2)
      + P("M32 4Q40 14 36 21Q34 24 32 24Q30 24 28 21Q24 14 32 4Z", MUS) + P("M32 10Q36 16 34.5 20Q33 22 32 22Q31 22 29.5 20Q28 16 32 10Z", TER) + P("M32 15Q34 18 32 21Q30 18 32 15Z", CRE)
      + L("M32 23V26", INK, 1.2) + R(26, 26, 12, 24, CRE) + R(33, 26, 5, 24, SAN, .7)
      + P("M26 26Q28 32 29 28Q30 34 31 28Q32 26 34 26Z", CRE)
      + P("M19 50H45Q47 50 46 52L43 54H21L18 52Q17 50 19 50Z", MUS) + R(29, 54, 6, 3, COC)
      + P("M20 62Q22 57 32 57Q42 57 44 62Z", MUS) + P("M32 57Q42 57 44 62H36Z", COC, .35)
      + P("M10 56Q18 53 22 58Q16 59 10 56Z", FOR) + P("M54 56Q46 53 42 58Q48 59 54 56Z", FOR)
      + C(14, 53, 1.4, BRI) + C(50, 53, 1.4, BRI) + C(17, 52, 1.2, BRI)),
    bookStack: svg(
      E(32, 59, 26, 3, INK, .25)
      + R(10, 44, 44, 13, FOR) + R(12, 46, 40, 9, CRE) + R(10, 44, 44, 13, FOR, 0) + P("M10 44H18V57H10Z", FOR) + R(10, 44, 9, 13, "#3e5846")
      + R(10, 47, 9, 1.4, MUS) + R(10, 53, 9, 1.4, MUS) + L("M23 50H50", SAN, .8)
      + R(14, 30, 38, 14, BRI) + R(16, 32, 36, 10, CRE, 0) + R(14, 30, 6, 14, "#8f3329") + R(52, 31, 2, 12, CRE) + R(14, 30, 38, 14, BRI)
      + R(14, 32.5, 38, 1.4, MUS) + R(14, 40, 38, 1.4, MUS)
      + [20, 26, 32, 38, 44].map((x, i) => C(x + 3, 36.2, 1.1, i % 2 ? CRE : MUS)).join("")
      + R(8, 18, 40, 12, NAV) + R(8, 18, 8, 12, IND, .5) + R(48, 19, 3, 10, CRE)
      + L("M20 24Q24 20 28 24T36 24T44 24", MUS, 1.3) + L("M8 18.5H48", BLU, .8)
      + L("M30 18Q30 11 36 8", FOR, 1.2) + leaf(33, 13, 60, 6, SAG) + leaf(36, 9, -30, 6, SAG) + leaf(31, 15, -60, 5, FOR) + C(40, 8, 1.6, BRI)
      + R(10, 55, 44, 2, INK, .25)),
    compass: svg(
      C(32, 33, 29, COC, .35) + C(32, 32, 29, MUS) + C(32, 32, 25.5, COC) + C(32, 32, 24, CRE)
      + C(32, 6, 3, MUS) + C(32, 6, 1.4, COC) + P("M29 4Q32 -1 35 4", "none") + L("M28 5Q32 -2 36 5", MUS, 1.8)
      + Array.from({ length: 16 }, (_, i) => { const a = (i * 22.5) * Math.PI / 180; return C(f1(32 + 21.5 * Math.sin(a)), f1(32 - 21.5 * Math.cos(a)), .85, i % 4 ? SAN : BRI); }).join("")
      + P(star(32, 32, 19, 5, 8, -90), BLU) + P(star(32, 32, 19, 5, 4, -90).replace(/./, c => c), BRI)
      + P("M32 13L35 29L32 32L29 29Z", BRI) + P("M32 51L29 35L32 32L35 35Z", NAV) + P("M13 32L29 29L32 32L29 35Z", NAV, .85) + P("M51 32L35 35L32 32L35 29Z", NAV, .85)
      + C(32, 32, 3, MUS) + C(32, 32, 1.2, COC)
      + P("M32 13L35 29L32 32Z", "#8f3329", .6)),
  });
})();
