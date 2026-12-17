// Junior – oryginalne rysunki w stylu anime/kawaii, część 1: postacie (zwykłe inline SVG, płaskie kolory).
"use strict";

window.ANIME_ART = window.ANIME_ART || {};

(function () {
  const INK = "#2b1b3d";
  const svg = body => `<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'><g stroke='${INK}' stroke-width='1.6' stroke-linejoin='round' stroke-linecap='round'>${body}</g></svg>`;
  const P = (d, fill) => `<path d='${d}' fill='${fill}'/>`;
  const C = (x, y, r, fill) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}'/>`;
  const E = (x, y, rx, ry, fill) => `<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='${ry}' fill='${fill}'/>`;
  const dot = (x, y, r, fill) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}' stroke='none'/>`;

  // duże błyszczące oko
  const eye = (x, y, col) => E(x, y, 4.2, 5.6, INK)
    + `<ellipse cx='${x}' cy='${y + 2}' rx='3' ry='2.8' fill='${col}' stroke='none'/>`
    + dot(x - 1.4, y - 2.4, 1.9, "#fff") + dot(x + 1.6, y + 2.2, .9, "#fff");
  const blush = (x, y) => `<ellipse cx='${x}' cy='${y}' rx='3.4' ry='2' fill='#ff7aa2' opacity='.6' stroke='none'/>`;
  const face = (col, y) => eye(24, y, col) + eye(40, y, col) + blush(18.5, y + 6.5) + blush(45.5, y + 6.5)
    + P(`M29 ${y + 7}q3 4 6 0z`, "#d9486e");

  // ---------- włosy ----------
  const BACK = {
    long: h => P("M12 26Q10 5 32 5Q54 5 52 26L57 50Q50 57 43 50H21Q14 57 7 50Z", h),
    bob: h => P("M12 26Q10 5 32 5Q54 5 52 26L55 41Q49 48 43 42H21Q15 48 9 41Z", h),
    twin: h => P("M16 14Q1 12 2 32Q2 46 12 54Q9 40 18 27Z", h) + P("M48 14Q63 12 62 32Q62 46 52 54Q55 40 46 27Z", h),
    pony: h => P("M42 9Q61 2 62 25Q63 39 53 47Q57 30 45 20Z", h),
    buns: h => C(13, 12, 8, h) + C(51, 12, 8, h),
    none: () => ""
  };
  const BANGS = "M13.5 30Q9 7 32 7Q55 7 50.5 30Q48 22 44 18Q43 23 38 25Q38 20 36 17Q30 25 19 25Q22 22 23 19Q16 22 13.5 30Z";
  const SPIKY = "M13 31L8 23L14 20L10 10L21 12L23 3L31 9L40 1L42 10L54 7L50 16L58 22L50 31L47 20L42 25L39 18L32 24L29 18L21 25L20 20Z";

  // ---------- dodatki ----------
  const ACC = {
    bow: c => P("M45 11L34 5V17ZM45 11L56 5V17Z", c) + C(45, 11, 3, c),
    flower: c => [[46, 9], [51, 13], [49, 18], [43, 18], [41, 13]].map(p => C(p[0], p[1], 3.4, c)).join("") + C(46, 14, 2.6, "#ffd23f"),
    phones: c => `<path d='M13 29Q11 3 32 3Q53 3 51 29' fill='none' stroke-width='5'/><path d='M13 29Q11 3 32 3Q53 3 51 29' fill='none' stroke='${c}' stroke-width='2.4'/>`
      + E(12.5, 31, 5, 7.5, c) + E(51.5, 31, 5, 7.5, c),
    chef: () => P("M19 14Q9 10 15 4Q20 -1 25 3Q32 -3 39 3Q45 -1 49 4Q55 10 45 14V18H19Z", "#fff"),
    witch: c => P("M22 13Q30 2 46 0Q41 5 43 13Z", c) + E(32, 15, 25, 5, c) + P("M23 11H43L44 15H22Z", "#ffd23f"),
    cap: c => P("M13 20Q14 3 32 3Q50 3 51 20Z", c) + P("M30 17Q48 13 62 21Q48 24 30 20Z", c) + C(32, 4, 2.4, "#fff"),
    crown: () => P("M21 13L19 1L27 7L32 0L37 7L45 1L43 13Z", "#ffd23f") + C(32, 9, 2, "#ff5d8f"),
    glasses: () => `<g fill='none' stroke-width='1.4'><circle cx='24' cy='31' r='7'/><circle cx='40' cy='31' r='7'/><path d='M31 30h2'/></g>`,
    helmet: () => `<circle cx='32' cy='28' r='26' fill='#bfe8ff' fill-opacity='.08' stroke='#fff' stroke-width='3'/><circle cx='32' cy='28' r='27.6' fill='none'/><path d='M13 17Q18 9 26 6' fill='none' stroke='#fff' stroke-width='2.5'/>`
  };

  function chibi(o) {
    const skin = o.skin || "#ffe0c7", hair = o.hair, top = o.top;
    return svg(BACK[o.style || "none"](hair)
      // nogi, sukienka/bluza, ręce
      + P("M24 55V62H30V55ZM34 55V62H40V55Z", o.legs || skin)
      + P("M23 43Q32 39 41 43L48 58Q32 63 16 58Z", top)
      + P("M28 43L32 49L36 43Z", "#fff")
      + C(17, 51, 3.4, skin) + C(47, 51, 3.4, skin)
      + E(32, 28, 18, 17, skin)
      + face(o.eye, 31)
      + P(o.spiky ? SPIKY : BANGS, hair)
      + (o.acc ? ACC[o.acc](o.col) : "") + (o.acc2 ? ACC[o.acc2](o.col) : ""));
  }

  Object.assign(window.ANIME_ART, {
    girlPink: chibi({ style: "twin", hair: "#ff7fb4", eye: "#c13584", top: "#5ec8f2", acc: "bow", col: "#ffd23f" }),
    girlBlue: chibi({ style: "bob", hair: "#4f8ff0", eye: "#2563eb", top: "#ffb347", acc: "flower", col: "#fff" }),
    girlViolet: chibi({ style: "long", hair: "#9b6bf2", eye: "#7c3aed", top: "#ff6f91", acc: "bow", col: "#ff4d6d" }),
    girlBrown: chibi({ style: "pony", hair: "#9a5530", eye: "#8a4b12", top: "#4ade80", acc: "bow", col: "#ff6f91" }),
    girlMint: chibi({ style: "buns", hair: "#35c9a5", eye: "#0f766e", top: "#f472b6" }),
    boyOrange: chibi({ spiky: true, hair: "#ff8c32", eye: "#b45309", top: "#3b82f6", legs: "#34495e" }),
    boyCap: chibi({ spiky: true, hair: "#4a3428", eye: "#15803d", top: "#facc15", legs: "#2563eb", acc: "cap", col: "#ef4444" }),
    boyPhones: chibi({ spiky: true, hair: "#38405f", eye: "#0891b2", top: "#8b5cf6", legs: "#1f2937", acc: "phones", col: "#22d3ee" }),
    boyMage: chibi({ spiky: true, hair: "#e8eefc", eye: "#7c3aed", top: "#3730a3", legs: "#1e1b4b", acc: "witch", col: "#4c1d95" }),
    astro: chibi({ style: "bob", hair: "#ff9a5a", eye: "#2563eb", top: "#f1f5f9", legs: "#cbd5e1", acc: "helmet" }),
    chef: chibi({ style: "bob", hair: "#c2410c", eye: "#15803d", top: "#fff", legs: "#475569", acc: "chef" }),
    princess: chibi({ style: "long", hair: "#ffd166", eye: "#0284c7", top: "#c084fc", acc: "crown" }),
    scholar: chibi({ style: "twin", hair: "#5b3a78", eye: "#6d28d9", top: "#1e3a8a", acc: "glasses" }),

    cat: svg(P("M46 56Q62 56 58 40Q56 36 53 39Q56 50 44 50Z", "#ffb45e")
      + E(32, 50, 15, 12, "#ffb45e") + E(32, 53, 8, 8, "#fff3e0")
      + P("M12 27L10 4L27 13ZM52 27L54 4L37 13Z", "#ffb45e") + P("M14 17L13 9L20 13ZM50 17L51 9L44 13Z", "#ff9bb3")
      + E(32, 29, 22, 18, "#ffb45e") + P("M28 12L32 19L36 12Z", "#e07b24")
      + eye(23, 29, "#16a34a") + eye(41, 29, "#16a34a") + blush(15, 36) + blush(49, 36)
      + P("M30 35h4l-2 2.4z", "#d9486e") + `<path d='M27 39q2.5 3 5 0q2.5 3 5 0M4 30l9 3M4 39l9-2M60 30l-9 3M60 39l-9-2' fill='none'/>`
      + C(24, 60, 3.6, "#fff3e0") + C(40, 60, 3.6, "#fff3e0")),
    fox: svg(P("M42 57Q64 60 62 36Q61 24 52 22Q57 36 45 45Z", "#ff7a2f") + P("M62 36Q61 24 52 22Q55 29 54 35Q58 33 62 36Z", "#fff")
      + P("M22 42Q32 38 42 42L45 61H19Z", "#ff7a2f") + P("M25 43L32 58L39 43Z", "#fff")
      + P("M13 28L5 2L27 14ZM51 28L59 2L37 14Z", "#ff7a2f") + P("M11 12L9 7L16 11ZM53 12L55 7L48 11Z", INK)
      + P("M32 10Q52 10 54 30L61 36L50 38Q44 47 32 47Q20 47 14 38L3 36L10 30Q12 10 32 10Z", "#ff7a2f")
      + P("M10 33L3 36L14 38Q20 47 32 47Q44 47 50 38L61 36L54 33Q42 30 32 40Q22 30 10 33Z", "#fff")
      + P("M32 13L29 19L32 23L35 19Z", "#e11d48")
      + eye(23, 28, "#f59e0b") + eye(41, 28, "#f59e0b")
      + P("M29.5 39h5l-2.5 3z", INK)),
    bunny: svg(E(22, 16, 6.5, 15, "#fff") + E(42, 16, 6.5, 15, "#fff") + E(22, 17, 2.8, 10, "#ffb3c8") + E(42, 17, 2.8, 10, "#ffb3c8")
      + E(32, 52, 14, 11, "#fff") + E(32, 36, 20, 17, "#fff")
      + face("#e11d74", 35) + C(23, 61, 3.4, "#fff") + C(41, 61, 3.4, "#fff")
      + P("M46 24L38 19V29ZM46 24L54 19V29Z", "#ff6f91") + C(46, 24, 2.6, "#ff6f91")),
    dragon: svg(P("M18 42Q0 40 4 22Q9 30 14 28Q14 34 22 34ZM46 42Q64 40 60 22Q55 30 50 28Q50 34 42 34Z", "#c4a7ff")
      + P("M40 55Q55 62 60 50L54 52Q52 46 44 46Z", "#5fd68b")
      + E(32, 50, 13, 12, "#5fd68b") + E(32, 53, 7.5, 9, "#fff1b8")
      + P("M19 17L14 3L27 11ZM45 17L50 3L37 11Z", "#ffd23f")
      + E(32, 27, 20, 17, "#5fd68b") + E(32, 37, 10, 6.5, "#8ee8ae")
      + eye(23, 26, "#f97316") + eye(41, 26, "#f97316") + blush(17, 34) + blush(47, 34)
      + dot(29, 35, 1.1, INK) + dot(35, 35, 1.1, INK) + `<path d='M28 39q4 3 8 0' fill='none'/>`
      + E(24, 61, 5, 2.8, "#5fd68b") + E(40, 61, 5, 2.8, "#5fd68b")),
    robot: svg(`<path d='M32 12V6' fill='none'/>` + C(32, 5, 3.5, "#ff5d8f")
      + P("M21 45H43L46 60H18Z", "#8fd3ff") + C(14, 50, 4, "#cbd5e1") + C(50, 50, 4, "#cbd5e1")
      + C(32, 53, 4, "#ffd23f") + E(8, 29, 4, 7, "#8fd3ff") + E(56, 29, 4, 7, "#8fd3ff")
      + `<rect x='9' y='12' width='46' height='34' rx='14' fill='#eef4ff'/><rect x='14' y='18' width='36' height='23' rx='9' fill='#24305e'/>`
      + E(24, 28, 4, 5.5, "#5ef2ff") + E(40, 28, 4, 5.5, "#5ef2ff") + dot(22.6, 26, 1.6, "#fff") + dot(38.6, 26, 1.6, "#fff")
      + blush(18, 36) + blush(46, 36) + `<path d='M29 35q3 3 6 0' fill='none' stroke='#5ef2ff'/>`)
  });
})();
