// Junior – oryginalne ilustracje w stylu dojrzałej mangi / japońskiego filmu animowanego (inline SVG, cel-shading, cienki kontur).
"use strict";

window.MANGA_ART = window.MANGA_ART || {};

(function () {
  const INK = "#1f1b2e", IND = "#1d2336", NAVY = "#243b55", PLUM = "#4a3a5c", TEAL = "#3f8f94", SEA = "#5fa8a0",
    VERM = "#c8452f", ROSE = "#d9788a", BLUSH = "#f0c6c0", AMBER = "#e8a55a", GOLD = "#d9a441", CREAM = "#faf6ec",
    MOON = "#efe9d6", UNI = "#2b3a5a", HBR = "#4a3228", HBK = "#20202e", RIM = "#8fd6d0";
  const svg = b => `<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'><g stroke='${INK}' stroke-width='.9' stroke-linejoin='round' stroke-linecap='round'>${b}</g></svg>`;
  const P = (d, f, x) => `<path d='${d}' fill='${f}'${x ? " " + x : ""}/>`;
  const N = (d, f, o) => `<path d='${d}' fill='${f}' stroke='none'${o ? ` opacity='${o}'` : ""}/>`;
  const L = (d, c, w, o) => `<path d='${d}' fill='none' stroke='${c}' stroke-width='${w || .8}'${o ? ` opacity='${o}'` : ""}/>`;
  const C = (x, y, r, f, x2) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${f}'${x2 ? " " + x2 : ""}/>`;
  const D = (x, y, r, f, o) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${f}' stroke='none'${o ? ` opacity='${o}'` : ""}/>`;
  const E = (x, y, rx, ry, f, x2) => `<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='${ry}' fill='${f}'${x2 ? " " + x2 : ""}/>`;
  const R = (x, y, w, h, f, x2) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' fill='${f}'${x2 ? " " + x2 : ""}/>`;
  const f1 = v => Math.round(v * 10) / 10;
  const halftone = (x, y, cols, rows, s, col, o) => { let d = ""; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) d += `M${x + i * s} ${y + j * s}h0`; return `<path d='${d}' fill='none' stroke='${col}' stroke-width='1' opacity='${o}'/>`; };

  const A = {};

  A.girlUmbrella = svg(
    L("M6 8l-2 6M52 2l-2 6M60 24l-2 6M10 34l-2 6M56 42l-2 6M4 50l-2 6", "#9fc7d0", .6, .8) +
    P("M14 25Q16 6 37 5Q58 6 60 25Q54 20 48.5 25Q43 19 37 25Q31 19 25.5 25Q20 20 14 25Z", "#bfe4ea", "fill-opacity='.3' stroke='#cfeff2'") +
    L("M37 5L14 25M37 5L25.5 25M37 5V25M37 5L48.5 25M37 5L60 25", "#cfeff2", .45) +
    L("M37 25V37", "#e8e2d0", 1.1) +
    P("M25 31Q24 24 30 24.5Q36 25 35 32Q36 38 33 40Q27 39 25 31Z", HBR) +
    P("M26 30Q16 29 7 38Q8 42 12 41Q20 42 26 38Z", HBR) + L("M24 33Q16 35 10 39", "#7a5a48", .6) +
    R(28.5, 36.5, 3, 4, BLUSH) +
    P("M25 40Q30 38 36 40L37 51H24Z", UNI) + P("M25.5 40Q30 38.5 36 40L37 45H24.5Z", "#dfe6ee") + L("M25 43H37", UNI, .6) + P("M28 40.5L31 45L34 40.5", ROSE) +
    P("M25 40L22 50H25L27 42Z", UNI) + P("M36 40Q41 41 39.5 35L38 36Q39 39 35 38Z", UNI) + C(38, 35.5, 1.5, BLUSH) +
    P("M24 50H37L41 59H20Z", UNI) + L("M27 51L25 59M31 51V59M34 51L36 59", INK, .5) +
    R(25, 59, 3, 3.5, BLUSH) + R(32, 59, 3, 3.5, BLUSH) + R(24.5, 62, 4, 1.5, INK) + R(31.5, 62, 4, 1.5, INK) +
    L("M25 25Q24 31 26 36M24.5 41L22.5 50M36.5 41L37 50", RIM, .7)
  );

  A.girlHeadphones = svg(
    D(8, 8, .8, MOON) + D(55, 10, .7, MOON) + D(50, 4, .6, MOON) + halftone(44, 44, 5, 4, 3, TEAL, .5) +
    P("M22 20Q22 11 32 11Q41 11 40 21Q34 15 28 19Q28 30 31 41L34 59Q22 60 15 52Q13 36 22 20Z", HBK) +
    P("M26 15Q31 11 37 14", "none") + L("M25 19Q22 31 21 45", "#4a4a66", .8) +
    P("M13 60Q17 43 31 41Q42 43 48 60Z", PLUM) + P("M26 41L31 50L37 42", CREAM) +
    P("M25 17Q38 13 39 23L41.5 27L39.5 28Q40 31 37 33Q33 36 29 34L27 41Q30 44 33 41L33 34Z", BLUSH) +
    P("M24 17Q27 12 36 13Q40 15 39 23Q34 16 28 20Z", HBK) +
    L("M33.5 22.5Q36 20.8 39 22.5", INK, 1.2) + E(36, 24.3, 1.6, 2.1, TEAL, "stroke='none'") + D(36.3, 23.4, .6, "#fff") + L("M36 28.5q1.5.8 3 0", ROSE, .6) +
    L("M24 26Q22 8 33 9Q39 10 40 18", "#2b3a5a", 2.2) + L("M24 26Q22 8 33 9Q39 10 40 18", TEAL, 1) +
    E(28.5, 25.5, 3.6, 4.8, TEAL) + E(28.5, 25.5, 2, 3, INK, "stroke='none'") +
    L("M27 22Q22 28 24 36", RIM, .6) + L("M20 46Q18 52 21 56", RIM, .7)
  );

  A.girlYukata = svg(
    halftone(4, 6, 4, 4, 3, PLUM, .35) +
    P("M24 25L40 25L43 62L21 62Z", "#2f4a78") + N("M33 25L43 62H33Z", "#243b55", .6) +
    [[26, 52], [37, 54], [29, 31], [38, 33], [32, 59]].map(p => C(p[0], p[1], 1.4, ROSE, "stroke='none'") + D(p[0], p[1], .5, CREAM)).join("") +
    P("M24 25Q16 34 18 49L25 47L26 30Z", "#2f4a78") + L("M18 49L25 47", ROSE, 1.2) +
    P("M32 41Q18 31 16 43Q19 52 32 43Z", VERM) + P("M32 41Q46 31 48 43Q45 52 32 43Z", "#a8361f") + L("M32 41L24 50M32 43L40 51", VERM, 1.6) +
    R(24, 38.5, 16, 7, GOLD) + L("M24 42H40", "#b98a2f", .5) + R(30, 38.5, 4, 7, VERM) +
    P("M40 27Q46 30 46 27L44 25Z", "#2f4a78") + L("M40 27Q46 29 46 28", "#2f4a78", 3) + C(46.5, 28, 1.7, BLUSH) +
    P("M46 28L40.2 17.6A12 12 0 0 1 56.4 22Z", CREAM) + L("M46 28L42 18.7M46 28L45 15.6M46 28L49.5 16.5M46 28L53 19.5", GOLD, .5) + D(47, 21, 1.2, ROSE) + D(51, 23, 1, ROSE) + D(44, 22, 1, ROSE) +
    R(29, 20, 6, 6, BLUSH) +
    E(32, 15, 6.2, 7, HBK) + C(32, 6.5, 3.8, HBK) + L("M28 10Q31 7 34 8", RIM, .6) + L("M26 16Q26 23 28 26", RIM, .7) +
    L("M36 8l4-3", GOLD, 1) + C(40.5, 4.5, 1.2, VERM) + P("M26 24L28 26L25 30Z", HBK)
  );

  A.girlRooftop = svg(
    D(12, 10, 5, MOON, .9) + D(46, 8, .7, MOON) + D(54, 16, .6, MOON) + D(6, 22, .6, MOON) +
    L("M34 16l22-3M36 22l24 0M38 28l20 4", "#cfc8e0", .5, .7) +
    R(0, 46, 64, 18, IND) + R(0, 46, 64, 2.4, "#3a4f6b") + L("M0 46H64", AMBER, .8) + L("M0 54H64M0 60H64", "#34507a", .5) +
    P("M18 27Q10 36 3 44Q14 42 22 34Z", HBK) +
    P("M25 31Q20 38 22 46H34Q37 38 32 30Z", UNI) + P("M21 45L23 58L28 59L30 46ZM30 45L35 56L40 54L35 44Z", UNI) + P("M23 58L28 59L28 62H22Z", INK) + P("M35 56L40 54L42 58H36Z", INK) +
    P("M21 22Q21 16 27 16Q33 16 33 23Q33 28 31 30L26 30Q21 29 21 22Z", HBK) + P("M21 22Q12 24 6 33Q15 31 22 28Z", HBK) +
    R(25, 28, 4, 4, BLUSH) +
    P("M22 29Q27 34 33 29L33 33Q27 37 22 33Z", VERM) + P("M32 30Q45 24 56 28Q50 31 45 31Q52 36 62 37Q50 41 40 36Q36 36 33 33Z", VERM) +
    L("M36 31Q46 27 54 28M40 35Q50 38 58 37", "#e8806a", .5) +
    L("M22 18Q20 23 22 28M27 16.5Q31 17 32 21", AMBER, .8) + L("M24 32Q21 40 23 45M33 34Q35 40 33 45", RIM, .6)
  );

  // kitsune – ogony generowane po okręgu
  let tails = "", flames = "";
  for (let i = 0; i < 9; i++) {
    const a = (-80 + i * 20) * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), len = 36 - Math.abs(i - 4) * 1.5, bx = 32, by = 54;
    const at = (t, w) => [f1(bx + s * len * t + c * w), f1(by - c * len * t + s * w)];
    const tip = at(1, 0), c1 = at(.5, 6), c2 = at(.5, -6), t0 = at(.72, 0), f1p = at(.85, 3.3), f2p = at(.85, -3.3);
    tails += P(`M${bx} ${by}Q${c1} ${tip}Q${c2} ${bx} ${by}Z`.replace(/,/g, " "), i % 2 ? "#f1dcb8" : "#ecd0a0");
    flames += P(`M${t0}Q${f1p} ${tip}Q${f2p} ${t0}Z`.replace(/,/g, " "), VERM, "stroke-width='.6'");
  }
  A.kitsune = svg(
    tails + flames +
    P("M23 54Q22 44 27 40H37Q42 44 41 54Q32 58 23 54Z", CREAM) + N("M34 41Q42 44 41 54Q38 56 34 56Z", "#e0d6c0") +
    P("M23 30L21 13L29 19Q32 18 35 19L43 13L41 30Q38 38 32 40Q26 38 23 30Z", "#e8a55a") +
    P("M23 30Q27 34 32 31Q37 34 41 30Q38 38 32 40Q26 38 23 30Z", CREAM) + P("M23 14L22 21L26 18ZM41 14L42 21L38 18Z", HBK) +
    L("M25 27Q28 29 30.5 27.5M39 27Q36 29 33.5 27.5", INK, 1) + L("M25 25.5Q28 25 30.5 27M39 25.5Q36 25 33.5 27", VERM, .8) + L("M23.5 29L21 31M40.5 29L43 31", VERM, .8) +
    P("M30.5 32.5L33.5 32.5L32 34.5Z", INK) + L("M29 14Q32 17 35 14", VERM, .8) +
    L("M24 41Q32 45 40 41", VERM, 1.6) + C(32, 45.5, 2.6, GOLD) + L("M29.5 45.5H34.5", "#a7792a", .5) + D(32, 47.5, .6, INK) +
    P("M25 54L24 58H30L29 54ZM35 54L34 58H40L39 54Z", CREAM) + D(8, 8, .8, MOON) + D(57, 8, .8, MOON)
  );

  A.tsuru = svg(
    D(48, 52, 10, ROSE, .25) +
    P("M30 33Q18 14 3 9Q9 21 11 30Q16 33 26 36Z", CREAM) + P("M3 9Q11 11 17 18Q8 16 3 9Z", HBK) + L("M7 12Q15 22 20 28M12 15Q18 24 22 30", "#b9b4a8", .5) +
    P("M31 37Q28 52 11 60Q27 59 38 42Z", "#e6e1d2") + P("M11 60Q19 54 24 52Q22 58 11 60Z", HBK) +
    P("M24 34Q32 28 40 33Q44 38 36 41Q28 42 24 34Z", CREAM) + N("M27 39Q34 41 40 37Q36 42 28 41Z", "#cfc9b8") +
    P("M24 35Q10 38 5 44L12 40Q18 40 25 38Z", HBK) +
    L("M17 42L3 52M20 43L8 56", INK, .6) +
    L("M38 32Q47 28 47 21Q47 17 51 17", INK, 2.8) + L("M38 32Q47 28 47 21Q47 17 51 17", CREAM, 1.7) +
    P("M47 20L52 15L52 21L57 19L53 16Z", "none") +
    E(51, 16.5, 2.6, 2.2, CREAM) + D(52, 14.6, 1.1, VERM) + P("M52.5 17L60 18.5L53 19.3Z", GOLD) + D(52.5, 16.6, .5, INK) + L("M48.6 17.4Q50 19 51 18", INK, .5) + L("M47 23Q45 19 49 17", INK, 1) +
    L("M8 10Q18 20 26 36M30 36Q42 40 44 32", RIM, .6, .8)
  );

  A.torii = svg(
    D(10, 8, .8, MOON) + D(52, 6, .8, MOON) + halftone(2, 40, 3, 5, 3, MOON, .45) + halftone(48, 44, 4, 4, 3, MOON, .45) +
    R(15, 22, 6, 36, VERM) + N("M19 22H21V58H19Z", "#8f2c20") + R(43, 22, 6, 36, VERM) + N("M47 22H49V58H47Z", "#8f2c20") +
    R(14, 57, 8, 3, "#3b3550") + R(42, 57, 8, 3, "#3b3550") +
    R(10, 28, 44, 4, VERM) + N("M10 31H54V32H10Z", "#8f2c20") + R(30, 19, 4, 9, GOLD, "stroke-width='.6'") +
    P("M4 12Q32 20 60 12L58 17Q32 24 6 17Z", "#2b2438") + P("M7 17Q32 24 57 17L56 20Q32 27 8 20Z", VERM) + L("M5 13Q32 20 59 13", RIM, .8) +
    P("M52 58V49H61V58Z", "#6d6a7c") + R(55, 40, 3, 9, "#7d7a8c") + R(52.5, 33, 8, 8, "#8a879a") + R(54, 35, 5, 5, AMBER, "stroke-width='.5'") + D(56.5, 37.5, 5, AMBER, .3) +
    P("M50 33L56.5 27L63 33Z", "#6d6a7c") + C(56.5, 26.3, 1, "#8a879a") +
    P("M0 60H64V64H0Z", IND) + L("M16 60l4 4M30 60l4 4M44 60l4 4", "#34507a", .6)
  );

  A.shrine = svg(
    D(8, 7, .8, MOON) + D(56, 12, .7, MOON) + C(52, 8, 4, MOON, "stroke-width='.6'") +
    P("M0 64V42Q18 32 36 38Q50 42 64 34V64Z", NAVY) + L("M0 42Q18 32 36 38Q50 42 64 34", RIM, .8) +
    P("M-1 50L8 38L16 64H-1ZM48 64L56 36L65 46V64Z", "#17304a") + P("M2 46L8 34L14 46ZM52 44L57 32L62 44Z", "#1b4a52") +
    P("M28 64L30 46H38L42 64Z", "#34507a") + L("M28.5 60H41M29.5 55H40M30 50H39", "#8fa6c4", .5) +
    R(17, 43, 32, 3, "#6a5a7c") + R(20, 33, 26, 10, PLUM) + R(23, 36, 5, 7, AMBER, "stroke-width='.6'") + R(38, 36, 5, 7, AMBER, "stroke-width='.6'") + R(30, 36, 6, 7, VERM) +
    D(25.5, 40, 6, AMBER, .25) + D(40.5, 40, 6, AMBER, .25) +
    P("M11 34Q28 32 33 20Q38 32 55 34Q33 29 11 34Z", "#2b2438") + L("M12 34Q28 31 33 21Q38 31 54 34", RIM, .7) +
    L("M20 38Q33 42 46 38", "#e8dcc0", 1.1) + P("M26 39l-1.6 3 2 .8-1 3M33 40.5l-1.6 3 2 .8-1 3M40 39l-1.6 3 2 .8-1 3", CREAM, "stroke-width='.5'") +
    R(10.5, 46, 3, 5, VERM) + R(52.5, 46, 3, 5, VERM) + D(12, 48.5, 6, AMBER, .3) + D(54, 48.5, 6, AMBER, .3) + R(11.2, 47, 1.6, 3, AMBER, "stroke='none'") + R(53.2, 47, 1.6, 3, AMBER, "stroke='none'")
  );

  const blossoms = [[32, 14, 8], [22, 20, 7.5], [43, 21, 7.5], [14, 28, 6], [50, 29, 6], [31, 28, 8], [21, 33, 5], [42, 34, 5.5]];
  A.sakuraTree = svg(
    P("M29 64Q31 52 28 44Q24 38 15 34L17 31Q26 35 30 40Q32 32 38 24L40 26Q35 33 35 42Q38 52 38 64Z", HBR) + L("M29 44Q31 52 29 64", RIM, .7) +
    P("M36 38Q44 34 50 30L51 32Q45 37 37 41Z", HBR) +
    blossoms.map(b => C(b[0], b[1], b[2], ROSE)).join("") +
    blossoms.map(b => D(b[0] - 1.5, b[1] - 1.8, b[2] * .7, BLUSH)).join("") +
    [[26, 12, 2], [37, 16, 2.2], [17, 24, 1.8], [46, 25, 2], [30, 25, 2]].map(b => D(b[0], b[1], b[2], "#fff3f0", .8)).join("") +
    L("M20 38Q25 41 30 38M34 36Q40 40 46 36", "#b35a72", .7) +
    [[8, 42, 20], [54, 40, 50], [14, 54, 80], [48, 52, 120], [38, 47, 10], [58, 58, 40], [22, 47, 70], [5, 30, 150]].map(p => `<ellipse cx='${p[0]}' cy='${p[1]}' rx='2' ry='1.1' fill='${BLUSH}' transform='rotate(${p[2]} ${p[0]} ${p[1]})' stroke-width='.5'/>`).join("") +
    P("M0 62Q20 58 40 61T64 60V64H0Z", NAVY) + D(12, 61, 1, BLUSH) + D(30, 62, 1, BLUSH) + D(50, 61, 1, BLUSH)
  );

  A.fujiMoon = svg(
    C(34, 21, 17, "#faf3dc", "stroke='#d8cfae'") + N("M24 12Q30 8 38 10Q30 14 24 22Q22 18 24 12Z", MOON) + D(40, 28, 3, "#e3dbbd") + D(29, 25, 2, "#e3dbbd") + D(42, 17, 1.6, "#e3dbbd") +
    P("M-2 54L17 36L21.5 31Q28 27 34 31L38 36L66 54Z", NAVY) + P("M17 36L21.5 31Q28 27 34 31L38 36L34.5 34L31.5 37L28 34L24 37L21 34Z", CREAM) +
    L("M17 36L21.5 31Q28 27 34 31L38 36", RIM, .9) + L("M24 40L22 54M33 40L36 54", "#34507a", .5) +
    P("M0 45Q10 42 21 44Q34 41 47 44Q58 42 64 44Q52 47 42 46Q26 48 12 46Q6 47 0 45Z", ROSE, "stroke-width='.7'") + L("M6 45Q20 44 30 45", BLUSH, .6) +
    P("M0 54H64V64H0Z", IND) + L("M0 54H64", RIM, .6) + L("M28 57h12M25 60h18M30 63h8", MOON, .8) + L("M6 58h8M50 59h8", "#34507a", .6)
  );

  let win = "", wd = "";
  [[2, 36, 9], [11, 28, 8], [19, 40, 8], [27, 32, 7], [50, 34, 7], [57, 24, 7], [34, 44, 6]].forEach((b, k) => {
    win += P(`M${b[0]} 62V${b[1]}H${b[0] + b[2]}V62Z`, k % 2 ? IND : "#26304a") + L(`M${b[0]} ${b[1]}H${b[0] + b[2]}`, RIM, .8);
    for (let y = b[1] + 3; y < 60; y += 4) for (let x = b[0] + 1.5; x < b[0] + b[2] - 1; x += 2.6) if ((x * 7 + y * 3 + k) % 5 < 2) wd += `M${f1(x)} ${y}h1.2v1.7h-1.2z`;
  });
  win += `<path d='${wd}' fill='${AMBER}' stroke='none'/>`;
  A.skyline = svg(
    N("M0 62Q32 36 64 62Z", ROSE, .35) + C(12, 12, 4.5, MOON, "stroke-width='.6'") + D(30, 6, .6, MOON) + D(56, 8, .6, MOON) + halftone(36, 4, 4, 3, 3, MOON, .4) +
    win +
    P("M45 8L41.5 62H48.5Z", "#b53b28") + P("M44.6 18L45.4 18L46.5 40H43.5Z", CREAM) + L("M43 38H47.5M42.4 50H48.6M42.8 28H46.6", CREAM, .8) + L("M44 40L48 50M47 40L42.6 50M43.5 28L47 38", INK, .4) + L("M45 8V2", INK, .9) + D(45, 2, 1, VERM) +
    R(40, 36, 10, 2.2, GOLD, "stroke-width='.6'") + D(45, 37, 8, AMBER, .22) + L("M0 62H64", RIM, .8) + R(0, 62, 64, 2, IND)
  );

  A.railCrossing = svg(
    D(52, 8, 1, MOON) + D(8, 6, .8, MOON) +
    P("M0 36Q20 32 40 35Q54 33 64 36V64H0Z", "#1a2236") + P("M0 34L4 28L8 34ZM12 36L18 29L24 36ZM52 36L58 28L64 36Z", "#1b2a40") +
    D(40, 34, 9, AMBER, .3) + R(37, 31, 7, 4, "#33405a") + C(40, 33.5, 1.6, "#fff6d0", "stroke='none'") +
    P("M10 64L38 35H42L38 64Z", "#2a3350") + L("M13 64L38 36M33 64L41 36", "#a9b4cc", .9) + L("M20 58H34M26 51H37M31 45H39M35 40H40", "#6d7896", .7) +
    L("M0 14Q30 22 64 14", INK, .5) + L("M0 20Q30 28 64 20", INK, .5, .6) +
    R(7, 14, 4, 46, "#e8e2d0") + L("M7 20L11 24M7 28L11 32M7 36L11 40M7 44L11 48M7 52L11 56", INK, 1.2) +
    P("M3 18L15 28M15 18L3 28", "none") + L("M3 18L15 28M15 18L3 28", CREAM, 2.2) + L("M3 18L15 28M15 18L3 28", VERM, 1) +
    R(4, 29, 10, 9, "#2b2438") + D(9, 33.5, 11, VERM, .22) + C(7, 33.5, 2, "#ff6a4d") + C(11, 33.5, 2, "#7a2a20") +
    R(9, 40, 28, 2.6, CREAM) + L("M13 40V42.6M17 40V42.6M21 40V42.6M25 40V42.6M29 40V42.6M33 40V42.6", VERM, 2.2) + C(37, 41.3, 1.4, VERM) +
    R(0, 60, 64, 4, IND) + L("M0 60H64", AMBER, .6, .8)
  );

  let lan = "";
  [[.08, VERM], [.28, AMBER], [.5, VERM], [.72, AMBER], [.92, VERM]].forEach(p => {
    const t = p[0], x = f1(2 * (1 - t) * t * 32 + t * t * 66 + (1 - t) * (1 - t) * -2), y = f1((1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * 30 + t * t * 12);
    lan += D(x, y + 9, 10, p[1], .28) + L(`M${x} ${y}V${y + 3}`, INK, .6) + R(f1(x - 2.5), y + 3, 5, 1.6, INK) +
      E(x, y + 10, 5.4, 6.4, p[1]) + L(`M${x - 4} ${y + 6}Q${x} ${y + 8} ${x + 4} ${y + 6}M${x - 5} ${y + 10}H${x + 5}`, INK, .4) +
      R(f1(x - 2.5), y + 16, 5, 1.6, INK) + L(`M${x} ${y + 17.6}V${y + 22}`, GOLD, .8);
  });
  A.lanternString = svg(
    halftone(2, 44, 6, 3, 3, MOON, .3) + D(10, 52, 2, AMBER, .35) + D(34, 58, 2.6, ROSE, .3) + D(56, 50, 2, AMBER, .35) + D(50, 4, .7, MOON) +
    L("M-2 12Q32 30 66 12", INK, .9) + L("M-2 12Q32 30 66 12", MOON, .35) + lan
  );

  A.koi = svg(
    E(32, 34, 26, 12, "none", `stroke='${TEAL}' stroke-width='.7' opacity='.8' transform='rotate(-30 32 34)'`) +
    E(34, 38, 17, 7.5, "none", `stroke='${SEA}' stroke-width='.6' opacity='.7' transform='rotate(-30 34 38)'`) +
    L("M46 10C54 22 36 30 38 42", INK, 9.4) + L("M38 42Q36 48 34 52", INK, 5) +
    P("M38 42Q30 46 24 58Q32 56 34 52Q36 60 44 62Q40 52 41 44Z", CREAM, "fill-opacity='.85'") + L("M34 52L28 58M36 53L40 60", "#b8b2a4", .4) +
    P("M40 20Q34 20 33 24Q38 24 42 22ZM44 33Q50 34 51 38Q46 38 42 35Z", "#f1e6cf") +
    L("M46 10C54 22 36 30 38 42", CREAM, 8.4) + L("M38 42Q36 48 34 52", CREAM, 4.2) +
    L("M46 10C54 22 36 30 38 42", VERM, 6, "") + `<path d='M46 10C54 22 36 30 38 42' fill='none' stroke='${CREAM}' stroke-width='9' stroke-dasharray='3 8' stroke-dashoffset='-2' opacity='.95'/>` +
    `<path d='M46 10C54 22 36 30 38 42' fill='none' stroke='${INK}' stroke-width='4' stroke-dasharray='1.5 14' stroke-dashoffset='-8'/>` +
    D(44, 7.5, 1, INK) + D(48.6, 8.8, 1, INK) + L("M50 14Q52 18 51 21", RIM, .6)
  );

  A.bamboo = svg(
    P("M43 6A9 9 0 1 0 53 21A7.5 7.5 0 1 1 43 6Z", MOON, "stroke-width='.7'") + D(10, 8, .7, MOON) + D(26, 4, .6, MOON) +
    [[8, 3, "#3a7a7e"], [30, 3.4, "#3f8f94"], [57, 3, "#3a7a7e"]].map(s => R(s[0], 0, s[1], 64, s[2]) + L(`M${s[0]} 14H${s[0] + s[1]}M${s[0]} 34H${s[0] + s[1]}M${s[0]} 52H${s[0] + s[1]}`, INK, .8)).join("") +
    [[17, 6, 0], [43, 6.4, 5]].map(s => R(s[0], 0, s[1], 64, SEA) + R(s[0] + 1, 0, 1.4, 64, "#a5d3c6", "stroke='none'") + N(`M${s[0] + s[1] - 1.6} 0H${s[0] + s[1]}V64H${s[0] + s[1] - 1.6}Z`, TEAL) +
      [10 + s[2], 28 + s[2], 46 + s[2], 62 + s[2]].map(y => R(s[0] - .6, y, s[1] + 1.2, 1.8, "#4f9088")).join("") + L(`M${s[0] - 1} 0V64`, RIM, .7)).join("") +
    P("M23 20Q32 16 37 22Q28 22 23 20ZM23 20Q30 26 38 25Q31 18 23 20Z", TEAL) + P("M49 30Q56 27 62 32Q55 33 49 30ZM49 30Q55 36 61 36Q56 29 49 30Z", SEA) + P("M11 38Q4 35 0 40Q6 41 11 38ZM11 38Q5 43 0 44Q7 46 11 38Z", TEAL) +
    P("M23 46Q18 42 12 46Q18 49 23 46Z", SEA) + R(0, 60, 64, 4, IND) + L("M0 60H64", RIM, .7)
  );

  const segs = [["M5 54C9 50 12 50 16 52", 2.4], ["M16 52C24 56 30 50 34 44", 4], ["M34 44C40 36 28 32 26 26", 5.4], ["M26 26C24 18 36 14 44 18", 6.4]];
  const cloud = (x, y, s) => P(`M${x} ${y}q0-${3 * s} ${3 * s}-${3 * s}q${1.5 * s}-${3 * s} ${4 * s}-${1.2 * s}q${3 * s}-${2 * s} ${5 * s} ${1.2 * s}q${3 * s} 0 ${3 * s} ${3 * s}z`, "#e6ddea", "stroke-width='.7'");
  A.easternDragon = svg(
    cloud(2, 62, 2) + cloud(38, 63, 1.8) + cloud(44, 44, 1.2) + D(6, 12, .7, MOON) + D(58, 6, .8, MOON) + halftone(6, 20, 4, 4, 3, MOON, .35) +
    segs.map(s => L(s[0], INK, s[1] + 1.6)).join("") + segs.map(s => L(s[0], SEA, s[1])).join("") +
    segs.map(s => L(s[0], CREAM, f1(s[1] * .3), ".7").replace("stroke-width", "stroke-dasharray='1 2.4' stroke-width")).join("") +
    L("M16 52C24 56 30 50 34 44C40 36 28 32 26 26", RIM, .6, .8) +
    P("M33 46L38 43L35 49ZM25 28L21 24L26 31Z", VERM, "stroke-width='.6'") + L("M5 54l-3-3M5 54l-3 1", VERM, 1.2) +
    P("M30 36L35 32L33 40ZM35 31L38 29L37 36Z", GOLD, "stroke-width='.5'") +
    P("M38 20Q44 12 54 14Q60 15 62 18Q58 22 52 21Q48 25 40 23Z", SEA) + P("M42 22Q50 22 56 20Q58 22 52 24Q46 26 40 24Z", "#dfe9d6", "stroke-width='.6'") +
    P("M42 17L44 10L46 17ZM46 16L50 9L50 16Z", AMBER, "stroke-width='.6'") +
    P("M36 20L33 15L38 17L37 11L42 16Z", VERM) + L("M58 18Q62 22 60 28M56 20Q58 26 55 30", GOLD, .7) +
    E(48.6, 17, 1.6, 1.2, GOLD, "stroke-width='.5'") + D(48.8, 17, .5, INK) + D(60, 16.8, .5, INK) + L("M44 20Q50 19 56 18", RIM, .5)
  );

  Object.assign(window.MANGA_ART, A);
})();
