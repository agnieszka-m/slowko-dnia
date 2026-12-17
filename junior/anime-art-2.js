// Junior – rysunki anime/kawaii, część 2: przedmioty i krajobrazy (płaskie kolory, ciemny kontur).
"use strict";

window.ANIME_ART = window.ANIME_ART || {};

(function () {
  const INK = "#2b1b3d";
  const svg = body => `<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'><g stroke='${INK}' stroke-width='1.6' stroke-linejoin='round' stroke-linecap='round'>${body}</g></svg>`;
  const P = (d, fill) => `<path d='${d}' fill='${fill}'/>`;
  const L = (d, col, w) => `<path d='${d}' fill='none' stroke='${col || INK}' stroke-width='${w || 1.6}'/>`;
  const C = (x, y, r, fill) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}'/>`;
  const E = (x, y, rx, ry, fill) => `<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='${ry}' fill='${fill}'/>`;
  const R = (x, y, w, h, r, fill) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='${r}' fill='${fill}'/>`;
  const dot = (x, y, r, fill) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}' stroke='none'/>`;
  // mała buźka kawaii
  const cute = (x, y, d) => dot(x - d, y, 2.3, INK) + dot(x + d, y, 2.3, INK) + dot(x - d - .7, y - .8, .9, "#fff") + dot(x + d - .7, y - .8, .9, "#fff")
    + L(`M${x - 2} ${y + 2.5}q2 2.5 4 0`, INK, 1.3)
    + `<ellipse cx='${x - d - 3}' cy='${y + 3}' rx='2.4' ry='1.5' fill='#ff6f91' opacity='.65' stroke='none'/><ellipse cx='${x + d + 3}' cy='${y + 3}' rx='2.4' ry='1.5' fill='#ff6f91' opacity='.65' stroke='none'/>`;
  const sparkle = (x, y, r, fill) => P(`M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, fill);
  const blossom = (x, y, s) => `<g transform='translate(${x} ${y}) scale(${s})'>`
    + [0, 72, 144, 216, 288].map(a => `<path transform='rotate(${a})' d='M0 0C-7 -4 -6 -11 -2 -11L0 -9L2 -11C6 -11 7 -4 0 0Z' fill='#ffb0cc'/>`).join("")
    + C(0, 0, 2.2, "#ffe066") + "</g>";
  const petal = (x, y, a) => `<path transform='translate(${x} ${y}) rotate(${a})' d='M0 9C-9 4 -8 -8 -3 -9L0 -6L3 -9C8 -8 9 4 0 9Z' fill='#ffa8c8'/>`;
  const note = (x, y, c) => L(`M${x + 5} ${y}V${y - 20}q8 2 8 10`, c, 3.4) + E(x, y, 6, 4.8, c);

  Object.assign(window.ANIME_ART, {
    sakura: svg(L("M2 60Q22 44 34 30T62 8M28 37Q30 48 44 50M42 22Q34 14 34 8", "#7a4228", 4)
      + blossom(16, 46, 1) + blossom(33, 30, 1.2) + blossom(50, 17, 1.1) + blossom(46, 50, .9) + blossom(33, 10, .8)),
    petals: svg(petal(17, 16, -35) + petal(45, 12, 40) + petal(31, 34, 15) + petal(52, 40, -60) + petal(15, 50, 70) + petal(39, 54, -20)),
    torii: svg(P("M2 8Q32 18 62 8L60 17Q32 25 4 17Z", "#e8402f") + P("M2 8Q32 18 62 8L62 6Q32 15 2 6Z", INK)
      + R(8, 27, 48, 6, 1, "#e8402f") + R(28, 20, 8, 8, 0, "#e8402f") + P("M13 20H21L20 60H12ZM43 20H51L52 60H44Z", "#e8402f")
      + R(10, 55, 12, 7, 2, "#4a3b52") + R(42, 55, 12, 7, 2, "#4a3b52")),
    pagoda: svg(L("M32 2V12", "#ffd23f", 3) + R(23, 20, 18, 10, 0, "#fff1d6") + R(20, 35, 24, 10, 0, "#fff1d6") + R(17, 50, 30, 11, 0, "#fff1d6")
      + [[11, 14], [26, 18], [41, 22]].map(([y, w]) => P(`M${32 - w - 6} ${y + 10}Q${32 - w + 2} ${y + 8} ${32 - w / 2} ${y}H${32 + w / 2}Q${32 + w - 2} ${y + 8} ${32 + w + 6} ${y + 10}Z`, "#e8485c")).join("")
      + R(28, 53, 8, 8, 1, "#8a4b2a")),
    lantern: svg(L("M32 1V9", INK, 2) + E(32, 31, 21, 22, "#ff5340") + L("M22 12Q9 31 22 50M42 12Q55 31 42 50M32 9V53", "#c22a20", 1.4)
      + R(21, 6, 22, 7, 2, "#3b2b45") + R(21, 49, 22, 7, 2, "#3b2b45") + L("M27 57v6M32 57v7M37 57v6", "#ffc83d", 2.5) + cute(32, 30, 8)),
    fuji: svg(P("M1 58L23 14Q26 9 32 11Q38 9 41 14L63 58Z", "#5b76d6") + P("M23 14Q26 9 32 11Q38 9 41 14L48 28L42 25L37 32L31 25L25 31L22 25L16 28Z", "#fff")
      + cute(32, 43, 8) + P("M2 58Q10 50 18 56Q26 50 34 57Q44 50 50 56Q58 52 63 58Q32 64 2 58Z", "#ffd1e3")),
    moon: svg(P("M42 4C20 4 6 18 6 33S20 61 40 61Q52 60 59 51C40 56 28 45 28 32S33 10 42 4Z", "#ffe27a")
      + L("M13 30q3 3 6 0", INK, 2) + `<ellipse cx='15' cy='38' rx='3' ry='1.8' fill='#ff8fab' stroke='none'/>` + L("M20 42q3 3 6 1", INK, 1.6)
      + sparkle(48, 22, 9, "#fff") + sparkle(55, 40, 5, "#fff")),
    stars: svg(P("M27 8L33 25L51 26L37 37L42 55L27 45L12 55L17 37L3 26L21 25Z", "#ffd84d") + cute(27, 33, 5)
      + sparkle(52, 12, 10, "#fff") + sparkle(54, 48, 7, "#8ff0ff") + sparkle(8, 10, 6, "#ff9ed2")),
    wand: svg(L("M10 58L36 30", INK, 8) + L("M10 58L36 30", "#ff7ab8", 4.4) + P("M42 4L47 17L61 18L50 27L54 41L42 33L30 41L34 27L23 18L37 17Z", "#ffd84d")
      + dot(39, 19, 2.5, "#fff") + sparkle(14, 20, 8, "#8ff0ff") + sparkle(52, 52, 7, "#fff") + sparkle(27, 8, 4, "#fff")),
    crystal: svg(P("M32 2L50 20L45 50L32 62L19 50L14 20Z", "#7ee8ff") + P("M32 2L39 22L32 62L25 22Z", "#c9f7ff")
      + P("M14 20L25 22L32 62L19 50Z", "#4fc3f7") + L("M14 20L25 22L32 2M25 22H39L50 20") + sparkle(52, 9, 8, "#fff") + sparkle(10, 48, 6, "#fff")),
    heart: svg(P("M20 26Q10 10 1 14Q7 19 2 24Q10 25 5 32Q13 33 11 39Q18 40 22 36ZM44 26Q54 10 63 14Q57 19 62 24Q54 25 59 32Q51 33 53 39Q46 40 42 36Z", "#fff")
      + P("M32 56C18 45 14 36 14 28C14 16 27 13 32 23C37 13 50 16 50 28C50 36 46 45 32 56Z", "#ff4f86") + cute(32, 31, 7) + sparkle(32, 8, 6, "#ffe066")),
    crane: svg(P("M28 38L3 10L22 46Z", "#8fd8ff") + P("M36 38L62 10L44 46Z", "#8fd8ff") + P("M18 42L32 20L44 44L32 56Z", "#fff")
      + P("M18 42L32 56L2 54Z", "#c9ecff") + P("M44 44L32 56L54 36L63 40L56 40L45 55Z", "#fff") + L("M32 20V56")),
    koi: svg(P("M43 32Q54 16 62 14Q57 26 60 32Q57 40 62 52Q52 48 43 34Z", "#ff6a2b") + P("M24 18Q34 6 42 18ZM24 46Q32 58 40 46Z", "#ff9a3d")
      + P("M4 32Q12 14 30 17Q42 20 48 32Q42 44 30 47Q12 50 4 32Z", "#fff") + P("M22 18Q33 16 38 23Q34 33 25 28Q20 23 22 18ZM33 46Q29 37 39 35L46 36Q42 43 33 46Z", "#ff6a2b")
      + C(13, 28, 4.2, INK) + dot(11.6, 26.6, 1.6, "#fff") + L("M5 36q4 2 7 0") + C(9, 8, 4, "#bfefff") + C(19, 5, 2.5, "#bfefff")),
    parasol: svg(L("M32 30V56q0 7 -9 5", "#8a4b2a", 4) + P("M2 32Q6 6 32 5Q58 6 62 32Q55 26 47 32Q40 26 32 32Q24 26 17 32Q9 26 2 32Z", "#ff6fa5")
      + P("M32 5Q20 14 17 32Q24 26 32 32ZM32 5Q48 12 47 32Q55 26 62 32Q58 6 32 5Z", "#ffd0e2") + L("M32 2V6", INK, 3) + blossom(20, 16, .6) + blossom(46, 19, .5)),
    ramen: svg(L("M38 30L60 3M45 31L63 10", "#b5713a", 3) + L("M14 18q-5-6 0-12M25 16q-5-6 0-12", "#fff", 2.4) + E(32, 31, 29, 10, "#ffd98a")
      + L("M9 30q5-5 10 0t10 0M20 36q5-4 10 0", "#e3a62f", 2) + C(43, 29, 6.5, "#fff") + L("M43 29a2 2 0 1 1-2 2a4 4 0 0 1 4-5", "#ff5d8f", 1.4)
      + R(8, 23, 9, 11, 1, "#2f7d4a") + P("M3 31Q32 46 61 31Q58 54 42 58V62H22V58Q6 54 3 31Z", "#ef4444") + cute(32, 48, 8)),
    onigiri: svg(P("M32 5Q39 5 48 21Q62 45 56 54Q50 61 32 61Q14 61 8 54Q2 45 16 21Q25 5 32 5Z", "#fff") + P("M20 43H44V61H20Z", "#24463a") + cute(32, 30, 9)),
    dango: svg(L("M6 61L56 8", "#c08a4a", 4) + C(19, 47, 12.5, "#8ee08a") + C(32, 33, 12.5, "#fff7ec") + C(45, 19, 12.5, "#ff9cc0") + cute(32, 32, 5) + cute(45, 18, 5) + cute(19, 46, 5)),
    book: svg(P("M32 18Q20 9 3 14V54Q20 49 32 58Q44 49 61 54V14Q44 9 32 18Z", "#8b5cf6") + P("M32 20Q21 12 7 16V49Q21 46 32 53Z", "#fff8e7") + P("M32 20Q43 12 57 16V49Q43 46 32 53Z", "#fff8e7")
      + L("M12 24q7-2 14 2M12 32q7-2 14 2M12 40q7-2 14 2", "#8b7aa8") + sparkle(45, 32, 10, "#ffd84d") + sparkle(32, 7, 6, "#fff")),
    planet: svg(L("M5 44Q-2 36 14 28M59 22Q66 30 48 39", "#ffd84d", 4) + C(32, 32, 20, "#b48cff") + L("M15 22q16 6 34 0", "#d9c2ff", 4)
      + cute(32, 30, 7) + L("M5 44Q14 52 48 39", INK, 7) + L("M5 44Q14 52 48 39", "#ffd84d", 4) + sparkle(8, 10, 6, "#fff") + sparkle(56, 53, 7, "#fff")),
    rocket: svg(`<g transform='rotate(40 32 32)'>` + P("M25 46Q32 68 39 46Z", "#ffb020") + P("M28 46Q32 58 36 46Z", "#ffe866")
      + P("M20 30L9 50L22 46ZM44 30L55 50L42 46Z", "#ff5d8f") + P("M32 1Q48 16 43 47H21Q16 16 32 1Z", "#fff") + P("M32 1Q39 7 42 15H22Q25 7 32 1Z", "#ff5d8f")
      + C(32, 28, 9, "#6fd3ff") + dot(29, 25, 2.6, "#fff") + "</g>" + sparkle(10, 12, 7, "#fff")),
    train: svg(R(8, 6, 48, 46, 14, "#4ade80") + R(14, 14, 36, 18, 6, "#bfefff") + L("M32 14V32") + R(8, 36, 48, 6, 0, "#fff")
      + cute(32, 45, 10) + C(18, 55, 6, "#3b2b45") + C(46, 55, 6, "#3b2b45") + L("M2 63H62", INK, 2.4) + L("M18 20l6-4", "#fff", 2.5)),
    balloons: svg(L("M19 34Q24 48 31 61M45 32Q38 48 31 61M32 24V61", INK, 1.2) + E(18, 21, 13, 15, "#ff5d8f") + E(46, 19, 13, 15, "#5ec8f2")
      + E(32, 17, 13, 15, "#ffd23f") + cute(32, 17, 5) + L("M11 16q1-5 5-7M40 12q2-4 5-5", "#fff", 2) + P("M31 57L22 52V62ZM31 57L40 52V62Z", "#b58cff")),
    clock: svg(C(14, 12, 9, "#ffd23f") + C(50, 12, 9, "#ffd23f") + L("M17 55l-6 7M47 55l6 7", INK, 4) + C(32, 34, 27, "#ff6f91") + C(32, 34, 21, "#fff")
      + L("M32 34V18M32 34L43 28", INK, 2.6) + cute(32, 42, 8)),
    gift: svg(R(9, 27, 46, 34, 3, "#5ec8f2") + R(5, 19, 54, 11, 3, "#8fdcff") + R(27, 19, 10, 42, 0, "#ff5d8f")
      + P("M32 19Q14 16 15 7Q22 0 32 19Q42 0 49 7Q50 16 32 19Z", "#ff5d8f") + cute(17, 43, 3) + sparkle(46, 45, 6, "#fff")),
    cake: svg(R(7, 36, 50, 24, 5, "#ffd9a0") + P("M7 41Q7 29 14 29H50Q57 29 57 41Q52 47 47 41Q42 49 37 41Q32 47 27 41Q22 49 17 41Q12 47 7 41Z", "#ff8fbf")
      + R(19, 14, 5, 15, 1, "#8fdcff") + R(30, 11, 5, 18, 1, "#b58cff") + R(41, 14, 5, 15, 1, "#8fdcff")
      + [[21.5, 9], [32.5, 6], [43.5, 9]].map(([x, y]) => E(x, y, 2.8, 4.2, "#ffb020")).join("") + cute(32, 50, 8) + E(32, 61, 30, 2.5, "#fff")),
    notes: svg(note(14, 48, "#ff5d8f") + note(40, 54, "#5ec8f2") + L("M27 24V7L52 3V20", "#ffd23f", 3.6) + E(23, 24, 5, 4, "#ffd23f") + E(48, 20, 5, 4, "#ffd23f") + sparkle(8, 14, 7, "#fff")),
    dress: svg(P("M22 6L27 4Q32 11 37 4L42 6L54 16L48 25L42 21L43 29L57 58Q32 66 7 58L21 29L22 21L16 25L10 16Z", "#ff7fb4")
      + R(20, 27, 24, 6, 2, "#7c4dff") + P("M32 30L23 25V36ZM32 30L41 25V36Z", "#7c4dff") + blossom(22, 46, .7) + blossom(41, 51, .8) + blossom(37, 39, .5)),
    tree: svg(P("M27 40H37L40 62H24Z", "#9a5b32") + P("M14 46Q0 43 6 31Q0 19 14 16Q17 2 32 4Q47 2 50 16Q64 19 58 31Q64 43 50 46Q41 52 32 45Q23 52 14 46Z", "#4ccf6a")
      + cute(32, 27, 9) + dot(16, 24, 2.4, "#b9f27c") + dot(47, 20, 2.4, "#b9f27c") + blossom(48, 39, .5) + blossom(17, 37, .5)),
    mushroom: svg(P("M20 34H44Q48 60 40 61H24Q16 60 20 34Z", "#fff1d6") + P("M3 34Q5 6 32 5Q59 6 61 34Q32 44 3 34Z", "#ff5340")
      + E(18, 21, 5.5, 5, "#fff") + E(38, 14, 6, 4.5, "#fff") + E(50, 28, 4.5, 4, "#fff") + cute(32, 47, 7)),
    house: svg(R(43, 8, 8, 16, 0, "#8a4b2a") + R(11, 30, 42, 31, 2, "#fff1d6") + P("M2 33L32 5L62 33Z", "#ff6f91")
      + R(26, 43, 12, 18, 6, "#8a5cf0") + R(15, 39, 8, 9, 1, "#6fd3ff") + R(41, 39, 8, 9, 1, "#6fd3ff") + cute(32, 25, 6)),
    city: svg(R(3, 26, 17, 35, 2, "#8b7cf6") + R(23, 7, 19, 54, 2, "#ff7ab8") + R(45, 20, 16, 41, 2, "#4fc3f7") + L("M32 7V1")
      + [[7, 31], [13, 31], [7, 41], [13, 41], [7, 51], [13, 51], [27, 13], [34, 13], [27, 23], [34, 23], [49, 26], [55, 26], [49, 37], [55, 37], [49, 48], [55, 48]].map(([x, y]) => R(x, y, 4, 5, 0, "#ffe866")).join("")
      + cute(32.5, 43, 4.5) + L("M1 61H63", INK, 2.4)),
    bag: svg(L("M21 24Q21 5 32 5T43 24", INK, 6) + L("M21 24Q21 5 32 5T43 24", "#ffd23f", 3) + P("M11 20H53L59 61H5Z", "#b58cff") + cute(32, 40, 10) + sparkle(48, 29, 6, "#fff"))
  });
})();
