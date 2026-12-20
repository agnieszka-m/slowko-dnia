// Junior – kostiumy dziewczyny (manga), część 1 (wzór dla outfits-2.js ...). Format i kotwice: komentarz na górze shared/avatar.js.
// viewBox 0 0 200 260, kontur #1f1b2e (stroke-width 1.2), skóra #f1d3bd / cień #e3b99c.
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#1f1b2e" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const NAVY = "#2a3158", NAVY2 = "#394382", VIOLET = "#3d3a78", LINING = "#5b4b93", TEAL = "#3f8f94", TEAL2 = "#6fb8bb", GOLD = "#d9b45a", SKIN = "#f1d3bd";
  const star4 = (x, y, r, fill) => `<path d="M${x} ${y - r}Q${x + r * .22} ${y - r * .22} ${x + r} ${y}Q${x + r * .22} ${y + r * .22} ${x} ${y + r}Q${x - r * .22} ${y + r * .22} ${x - r} ${y}Q${x - r * .22} ${y - r * .22} ${x} ${y - r}Z" fill="${fill}" stroke="none"/>`;
  // rurka (rękaw, nogawka): ciemny kontur + wypełnienie
  const tube = (d, w, fill) => `<path d="${d}" stroke="#1f1b2e" stroke-width="${w + 2.2}"/><path d="${d}" stroke="${fill}" stroke-width="${w}"/>`;

  Avatar.add("junior", {
    id: "czarodziejka",
    name: "Czarodziejka",
    pieces: [
      { // spiczasty kapelusz: brzeg na wysokości grzywki (y ~ 36), czubek zgięty w prawo (miejsca nad głową jest ~22)
        id: "czar-hat", slot: "hat", name: "Spiczasty kapelusz",
        svg: G(`<ellipse cx="100" cy="36" rx="39" ry="8.2" fill="${NAVY}"/>
          <path d="M78 35Q80 22 92 14Q108 9 133 3Q125 9 122 18Q119 28 122 35Q100 41 78 35Z" fill="${NAVY}"/>
          <path d="M79 33Q100 40 121.6 33L122 28Q100 35 78.6 28Z" fill="${TEAL}" stroke-width="1"/>
          <path d="M88 15Q101 10 118 7" stroke="${NAVY2}" stroke-width="1.6"/>
          <path d="M98 31.2l1.7 3.2 3.5.4-2.6 2.4.7 3.5-3.3-1.8-3.3 1.8.7-3.5-2.6-2.4 3.5-.4z" fill="${GOLD}" stroke-width=".8" transform="translate(5 -3.6)"/>
          ${star4(136, 22, 5, GOLD)}${star4(60, 20, 3.4, TEAL2)}`)
      },
      { // płaszcz-żakiet: od barków (y ~ 75) do bioder (y ~ 134), długie rękawy do nadgarstków
        id: "czar-jacket", slot: "top", name: "Płaszcz czarodziejki",
        svg: G(`${tube("M81 78Q74.7 100.6 73.8 113.6Q73.2 120 72.2 126", 10.4, NAVY)}${tube("M118.7 78Q125.2 100.5 128 111.7Q131 118.4 134.4 122", 10.4, NAVY)}
          <path d="M72.9 121L71.7 127M131.4 117.6L135.4 122.8" stroke="${TEAL}" stroke-width="10.6" stroke-linecap="butt"/>
          <path d="M80 77Q100 84 120 77L121.5 102Q118.5 116 121.5 134Q100 141 78.5 134Q81.5 116 78.5 102Z" fill="${NAVY}"/>
          <path d="M112 84L121 78L121.5 102Q119 116 121.5 134Q114 136 108 137Q112 112 112 84Z" fill="#232948" stroke="none"/>
          <path d="M100 85V138" stroke="${TEAL}" stroke-width="2"/>
          <circle cx="104.6" cy="98" r="1.7" fill="${GOLD}" stroke-width=".8"/><circle cx="104.6" cy="108" r="1.7" fill="${GOLD}" stroke-width=".8"/>
          <path d="M79 118Q100 126 121 118L121.4 124Q100 132 78.6 124Z" fill="${TEAL}" stroke-width="1"/><path d="M96.8 119.6h6.4l-.6 6h-5.2z" fill="${GOLD}" stroke-width=".9"/>
          <path d="M86 71Q100 78 114 71L131 82Q134 93 127 97Q119 92 109 94Q100 91 91 94Q81 92 73 97Q66 93 69 82Z" fill="${NAVY2}"/>
          <path d="M70 90Q74 96 80 97Q86 95 91 95Q96 97 100 94Q104 97 109 95Q114 95 120 97Q126 96 130 90" stroke="${GOLD}" stroke-width="1" fill="none"/>
          <path d="M91 67L100 75L109 67L111 74Q100 82 89 74Z" fill="${NAVY}" stroke-width="1.1"/><path d="M93.5 71Q100 77 106.5 71" stroke="${TEAL2}" stroke-width="1.1"/>
          ${star4(78, 87, 2.6, GOLD)}${star4(122, 87, 2.6, GOLD)}`)
      },
      { // spódnica: talia y ~ 117, rąbek y ~ 168 (pod nią widać gołe nogi)
        id: "czar-skirt", slot: "legs", name: "Plisowana spódnica",
        svg: G(`<path d="M87 116H113L128 168Q100 177 72 168Z" fill="${VIOLET}"/>
          <path d="M94 118L88 172M100 118L100 175M106 118L112 172M90 118L79 170M110 118L121 170" stroke="#2a2760" stroke-width="1.1" fill="none"/>
          <path d="M72.4 166Q100 175 127.6 166L128 169Q100 178 72 169Z" fill="${TEAL}" stroke-width="1"/>
          ${star4(84, 156, 2.6, GOLD)}${star4(114, 150, 2.2, TEAL2)}${star4(100, 163, 2.2, GOLD)}`)
      },
      { // botki: obejmują stopę (x 83..99 / 101..117) i kostkę od y ~ 214
        id: "czar-boots", slot: "feet", name: "Botki ze sprzączką",
        svg: (() => {
          const boot = `<path d="M82.4 214H99.6L99.8 236Q104 238 102.6 244Q101.6 248 95 248H86Q80 248 80.6 242Q81.4 238 84 236Z" fill="${NAVY}"/>
            <path d="M82.2 214H99.8L99.9 220H82Z" fill="${TEAL}" stroke-width="1"/><rect x="88" y="226" width="6" height="5" rx="1" fill="${GOLD}" stroke-width=".8"/><path d="M91 221V226M91 231V236" stroke-width=".9"/>
            <path d="M81 245Q91 248.4 102 245" stroke="${NAVY2}" stroke-width="1.6"/><path d="M85 218.5L98 218.5" stroke="${TEAL2}" stroke-width=".9" opacity=".8"/>`;
          return G(boot + `<g transform="matrix(-1 0 0 1 200 0)">${boot}</g>`);
        })()
      },
      { // długa peleryna: za ciałem i włosami, od barków (y ~ 70) do y ~ 190
        id: "czar-cape", slot: "back", name: "Peleryna z gwiazdami",
        svg: G(`<path d="M84 68Q100 62 116 68L140 90Q151 140 145 192Q132 196 122 190Q111 198 100 192Q89 198 78 190Q68 196 55 192Q49 140 60 90Z" fill="${NAVY}"/>
          <path d="M60 90Q49 140 55 192Q68 196 78 190Q70 140 74 100Z" fill="${LINING}" stroke="none"/><path d="M140 90Q151 140 145 192Q132 196 122 190Q130 140 126 100Z" fill="${LINING}" stroke="none"/>
          <path d="M60 90Q49 140 55 192M140 90Q151 140 145 192" stroke="${GOLD}" stroke-width="1.1"/>
          <path d="M78 190Q68 196 55 192M122 190Q132 196 145 192" stroke="#1f1b2e"/>
          ${star4(64, 130, 3.2, GOLD)}${star4(138, 150, 2.8, TEAL2)}${star4(70, 172, 2.4, TEAL2)}${star4(132, 118, 2.2, GOLD)}${star4(100, 182, 2.6, GOLD)}`)
      },
      { // różdżka w prawej pięści (z prawej strony obrazka); HAND = (138,124), czubek świeci
        id: "czar-wand", slot: "hand", name: "Różdżka ze światłem",
        svg: G(`<path d="M129 158L162 60" stroke="#1f1b2e" stroke-width="5"/><path d="M129 158L162 60" stroke="#6b4a36" stroke-width="3"/>
          <path d="M142.4 118.4L146 107.8" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="butt"/><path d="M155.4 79.4L158.4 70.4" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="butt"/>
          <circle cx="163" cy="56" r="14" fill="${TEAL2}" fill-opacity=".2" stroke="none"/><circle cx="163" cy="56" r="9.4" fill="${TEAL2}" fill-opacity=".35" stroke="none"/>
          <circle cx="163" cy="56" r="5.2" fill="#e8fbfb" stroke="${TEAL}" stroke-width="1.1"/>
          ${star4(163, 56, 11, "#ffffff")}${star4(181, 42, 4, TEAL2)}${star4(150, 38, 3, GOLD)}${star4(180, 70, 2.6, "#ffffff")}
          <path d="M133 120Q138 115.6 144.4 119.6Q146.8 124 144 128.2Q139 131 134 128Q131.2 124.4 133 120Z" fill="${SKIN}"/>
          <path d="M135.2 121.4Q139.4 119.6 143.6 121.4M135 125Q139.4 123.4 144 125" stroke="#c99a84" stroke-width=".8"/><path d="M133.4 123.6Q131 121.4 133.6 119.2" stroke="#e3b99c" stroke-width="1.6"/>`)
      }
    ]
  });
})();
