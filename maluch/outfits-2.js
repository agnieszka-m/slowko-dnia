// Maluch – kostiumy wydry, część 2: Pirat, Czarodziej, Kucharz. Format i kotwice: komentarz na górze shared/avatar.js.
// viewBox 0 0 200 260, kontur #4a3b32 (stroke-width 2), kolory bazy: #b08d6a #d9bf9e #f4ecdf #6b4f3c.
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#4a3b32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const MIR = s => `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  const CREAM = "#f4ecdf", WHITE = "#fffaf0", BLUE = "#7f9bb2", SKY = "#a9bfd0", RED = "#c9694f", GOLD = "#e0b95c",
    COCOA = "#6b4f3c", PINK = "#e3b5a8", SAGE = "#a8b89a", INDIGO = "#5b6b8c", NIGHT = "#46547a", DARK = "#4f4640";
  const star = (cx, cy, R, r) => {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R;
      d += (i ? "L" : "M") + (cx + rad * Math.cos(a)).toFixed(1) + " " + (cy + rad * Math.sin(a)).toFixed(1);
    }
    return d + "Z";
  };
  const starEl = (cx, cy, R, fill, sw) => `<path d="${star(cx, cy, R, R * 0.45)}" fill="${fill || GOLD}" stroke-width="${sw || 1.2}"/>`;
  // wspólny kształt korpusu (od y 121 do 212) i rękawów, jak w kosmo-suit
  const BODY = `M58 140C58 127 76 121 100 121C124 121 142 127 142 140L142 190C142 205 124 212 100 212C76 212 58 205 58 190Z`;
  const SLEEVES = (fill, extra) => `<ellipse cx="60" cy="154" rx="12.5" ry="26" fill="${fill}" transform="rotate(10 60 154)"/><ellipse cx="140" cy="154" rx="12.5" ry="26" fill="${fill}" transform="rotate(-10 140 154)"/>${extra || ""}`;
  // nogawki (od bioder y 196 do kostek)
  const HIPS = fill => `<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${fill}"/>`;

  Avatar.add("maluch", {
    id: "pirat",
    name: "Pirat",
    pieces: [
      { // trójgraste nakrycie głowy z gwiazdką; czubek głowy y=45
        id: "pirat-hat", slot: "hat", name: "Kapelusz pirata",
        svg: G(`<path d="M44 58Q44 38 70 33Q100 20 130 33Q156 38 156 58Q128 48 100 50Q72 48 44 58Z" fill="${DARK}"/>
          <path d="M44 58Q72 48 100 50Q128 48 156 58" stroke="${GOLD}" stroke-width="3.4"/>
          <path d="M70 33Q100 38 130 33" stroke="#7a6a5e" stroke-width="1.6"/>
          <path d="M52 46Q48 40 56 38" stroke="#7a6a5e" stroke-width="1.5"/>
          ${starEl(100, 39, 8, CREAM, 1.4)}
          <circle cx="146" cy="52" r="3.4" fill="${RED}" stroke-width="1.4"/>`)
      },
      { // pasiasta koszulka z otwartą kamizelką; zaczyna się y ~121
        id: "pirat-shirt", slot: "top", name: "Pasiasta koszulka",
        svg: G(`<path d="${BODY}" fill="${CREAM}"/>
          <path d="M59 134H141M59 146H141M59 158H141M59 170H141M59 182H141" stroke="${BLUE}" stroke-width="5" stroke-linecap="butt"/>
          <path d="${BODY}"/>
          <path d="M60 135Q62 126 80 123L93 124L90 160L92 205Q72 205 62 192Z" fill="${RED}"/>
          <path d="M140 135Q138 126 120 123L107 124L110 160L108 205Q128 205 138 192Z" fill="${RED}"/>
          <circle cx="82" cy="172" r="2.4" fill="${GOLD}" stroke-width="1.2"/><circle cx="118" cy="172" r="2.4" fill="${GOLD}" stroke-width="1.2"/>
          <circle cx="82" cy="188" r="2.4" fill="${GOLD}" stroke-width="1.2"/><circle cx="118" cy="188" r="2.4" fill="${GOLD}" stroke-width="1.2"/>
          ${SLEEVES(CREAM, `<path d="M49 140Q56 148 71 147M51 156Q58 163 71 162M151 140Q144 148 129 147M149 156Q142 163 129 162" stroke="${BLUE}" stroke-width="4.5" stroke-linecap="butt"/><ellipse cx="60" cy="154" rx="12.5" ry="26" transform="rotate(10 60 154)"/><ellipse cx="140" cy="154" rx="12.5" ry="26" transform="rotate(-10 140 154)"/><path d="M47 175Q57 182 67 177" stroke="${RED}" stroke-width="7" stroke-linecap="butt"/><path d="M153 175Q143 182 133 177" stroke="${RED}" stroke-width="7" stroke-linecap="butt"/>`)}
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${GOLD}"/>`)
      },
      { // spodnie do kolan z łatą i strzępiastą nogawką: biodra y 196, koniec y ~224
        id: "pirat-pants", slot: "legs", name: "Połatane spodnie",
        svg: G(`${HIPS(BLUE)}
          <path d="M66 204H95V222l-4 4-4-4-4 4-4-4-4 4-4-4-4 4-3-4Z" fill="${BLUE}"/>
          <path d="M105 204H134V222l-3 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4Z" fill="${BLUE}"/>
          <path d="M64 200H136" stroke="${CREAM}" stroke-width="5" stroke-linecap="butt"/><path d="M64 200H136" stroke-width="1.2" stroke-dasharray="2 6" stroke="${COCOA}"/>
          <rect x="72" y="208" width="13" height="11" rx="2" fill="${GOLD}" stroke-width="1.6"/><path d="M75 213h7M75 216h7" stroke-width="1.1" stroke-dasharray="2 2"/>
          <path d="M112 214l8 6M120 214l-8 6" stroke-width="1.6"/>`)
      },
      { // buty z klamrą: zakrywają stopę i kostkę y 222..250
        id: "pirat-boots", slot: "feet", name: "Buty z klamrą",
        svg: (() => {
          const boot = `<path d="M65 222H93V234Q99 235 98 244Q97 250 91 250H62Q54 250 54 243Q54 236 65 235Z" fill="#7a5640"/>
            <path d="M63 222H94V231H63Z" fill="#8e6a52"/><path d="M55 247H97" stroke="${DARK}" stroke-width="3" stroke-linecap="butt"/>
            <rect x="72" y="237" width="14" height="7" rx="2" fill="${GOLD}" stroke-width="1.5"/><path d="M79 237v7" stroke-width="1.2"/>`;
          return G(boot + MIR(boot));
        })()
      },
      { // przepaska na oko (prawe oko 119,78) ze sznurkiem przez głowę
        id: "pirat-patch", slot: "face", name: "Przepaska na oko",
        svg: G(`<path d="M110 71L64 58" stroke-width="2.4"/><path d="M128 72Q137 71 139 72" stroke-width="2.4"/>
          <ellipse cx="119" cy="78" rx="10" ry="9" fill="${DARK}" transform="rotate(-8 119 78)"/><path d="M114 74Q117 72 121 73" stroke="#7a6a5e" stroke-width="1.6"/>`)
      },
      { // lunetka w prawej łapce (z prawej strony obrazka); HAND = (147,181)
        id: "pirat-telescope", slot: "hand", name: "Lunetka",
        svg: G(`<g transform="translate(147 181) rotate(24)"><rect x="-5" y="-48" width="10" height="46" rx="2" fill="#8e6a52"/>
          <rect x="-7" y="-76" width="14" height="30" rx="2" fill="${GOLD}"/><rect x="-9.5" y="-96" width="19" height="22" rx="3" fill="#7a5640"/>
          <path d="M-9.5 -90H9.5M-7 -60H7" stroke-width="1.6"/><ellipse cx="0" cy="-96" rx="9.5" ry="3" fill="${SKY}" stroke-width="1.6"/></g>
          <circle cx="147" cy="181" r="8.8" fill="${COCOA}"/><path d="M142 184l2-4M147 185l0-5M152 184l-2-4" stroke-width="1.3"/>`)
      }
    ]
  });

  Avatar.add("maluch", {
    id: "czarodziej",
    name: "Czarodziej",
    pieces: [
      { // wysoki kapelusz w gwiazdki; brzeg na y ~52, czubek zagięty
        id: "czar-hat", slot: "hat", name: "Kapelusz czarodzieja",
        svg: G(`<path d="M68 52C74 36 82 24 92 16C100 8 112 6 120 12C124 17 120 24 112 22C110 30 118 42 132 52Z" fill="${INDIGO}"/>
          <ellipse cx="100" cy="53" rx="52" ry="11" fill="${NIGHT}"/>
          <path d="M72 46Q100 56 130 46" stroke="${GOLD}" stroke-width="6" stroke-linecap="butt"/><path d="M72 46Q100 56 130 46" stroke-width="1.4" opacity=".6"/>
          ${starEl(96, 33, 6)}${starEl(110, 40, 4.2)}${starEl(88, 21, 3.6)}${starEl(116, 24, 3.2)}`)
      },
      { // szata ze gwiazdami i paskiem; zaczyna się y ~121
        id: "czar-robe", slot: "top", name: "Szata ze gwiazdami",
        svg: G(`<path d="${BODY}" fill="${BLUE}"/>
          <path d="M100 124V170" stroke-width="1.5" opacity=".5"/>
          ${starEl(76, 142, 5.5)}${starEl(124, 150, 6.5)}${starEl(82, 190, 5)}${starEl(116, 196, 4)}${starEl(70, 162, 3.5)}
          <path d="M59 180Q100 192 141 180" stroke="${COCOA}" stroke-width="8" stroke-linecap="butt"/><path d="M59 180Q100 192 141 180" stroke-width="1.2" stroke-dasharray="3 6" stroke="${GOLD}"/>
          <rect x="91" y="181" width="18" height="13" rx="3" fill="${GOLD}"/><rect x="96" y="185" width="8" height="5" rx="1.5" stroke-width="1.4"/>
          <path d="M60 204Q100 215 140 204" stroke="${GOLD}" stroke-width="5" stroke-linecap="butt"/>
          <path d="${BODY}"/>
          ${SLEEVES(BLUE, `<path d="M46 170Q56 180 70 175" stroke="${CREAM}" stroke-width="9" stroke-linecap="butt"/><path d="M154 170Q144 180 130 175" stroke="${CREAM}" stroke-width="9" stroke-linecap="butt"/><path d="M47 177l1 6M54 181l0 6M62 181l-1 5M153 177l-1 6M146 181l0 6M138 181l1 5" stroke-width="1.3"/>`)}
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${CREAM}"/>`)
      },
      { // peleryna za ciałem: widać po bokach i pod korpusem
        id: "czar-cloak", slot: "back", name: "Gwiaździsta peleryna",
        svg: G(`<path d="M64 122Q36 150 26 232Q100 250 174 232Q164 150 136 122Z" fill="${INDIGO}"/>
          <path d="M26 232Q100 250 174 232" stroke-width="2"/><path d="M28 224Q100 242 172 224" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="butt"/>
          <path d="M64 122Q44 160 40 200M136 122Q156 160 160 200" stroke="${NIGHT}" stroke-width="1.6"/>
          ${starEl(38, 168, 6)}${starEl(166, 150, 5)}${starEl(34, 204, 4)}${starEl(160, 192, 6.5)}${starEl(150, 222, 3.6)}${starEl(48, 138, 3.6)}`)
      },
      { // pantofle z zakręconymi czubkami: czubek zawija się na zewnątrz
        id: "czar-slippers", slot: "feet", name: "Zawijane pantofle",
        svg: (() => {
          const sl = `<path d="M65 224H93V234Q99 235 98 244Q97 250 90 250H58Q46 252 38 246Q31 238 38 231Q45 228 46 234Q46 240 52 240Q54 236 65 235Z" fill="${RED}"/>
            <path d="M65 226H93" stroke="${GOLD}" stroke-width="4" stroke-linecap="butt"/><path d="M57 248H97" stroke="${COCOA}" stroke-width="3" stroke-linecap="butt"/>
            <circle cx="39" cy="231" r="4" fill="${GOLD}" stroke-width="1.5"/>`;
          return G(sl + MIR(sl));
        })()
      },
      { // okrągłe okulary na oczach (81,78) i (119,78)
        id: "czar-glasses", slot: "face", name: "Okrągłe okulary",
        svg: G(`<circle cx="81" cy="78" r="12" fill="${SKY}" fill-opacity=".22" stroke="${COCOA}" stroke-width="2.4"/><circle cx="119" cy="78" r="12" fill="${SKY}" fill-opacity=".22" stroke="${COCOA}" stroke-width="2.4"/>
          <path d="M93 77Q100 72 107 77" stroke="${COCOA}" stroke-width="2.4"/><path d="M69 76L58 72M131 76L142 72" stroke="${COCOA}" stroke-width="2.2"/>
          <path d="M73 72Q76 69 80 69M111 72Q114 69 118 69" stroke="#fff" stroke-width="1.8" opacity=".85"/>`)
      },
      { // różdżka z gwiazdą w prawej łapce; HAND = (147,181)
        id: "czar-wand", slot: "hand", name: "Różdżka",
        svg: G(`<g transform="translate(147 181) rotate(20)"><rect x="-3.2" y="-72" width="6.4" height="76" rx="3" fill="${COCOA}"/><path d="M-3.2 -16H3.2M-3.2 -50H3.2" stroke="${GOLD}" stroke-width="4" stroke-linecap="butt"/>
          <path d="${star(0, -88, 17, 7.6)}" fill="${GOLD}"/><path d="${star(0, -88, 8, 3.4)}" fill="#fbe08a" stroke="none"/></g>
          <path d="M176 98l3-3M184 112l4 0M172 92l0-4" stroke="${GOLD}" stroke-width="1.6"/>
          <circle cx="147" cy="181" r="8.8" fill="${COCOA}"/><path d="M142 184l2-4M147 185l0-5M152 184l-2-4" stroke-width="1.3"/>`)
      }
    ]
  });

  Avatar.add("maluch", {
    id: "kucharz",
    name: "Kucharz",
    pieces: [
      { // wysoka biała czapka kucharska; czubek głowy y=45
        id: "kucharz-toque", slot: "hat", name: "Czapka kucharza",
        svg: G(`<path d="M66 48C50 46 48 26 66 22C66 6 92 2 100 12C108 2 134 6 134 22C152 26 150 46 134 48Z" fill="${WHITE}"/>
          <path d="M84 42Q82 28 86 16M116 42Q118 28 114 16M100 14Q100 30 100 42" stroke="#d9d2c2" stroke-width="1.6"/>
          <path d="M63 46Q100 56 137 46V58Q100 66 63 58Z" fill="${WHITE}"/><path d="M63 53Q100 62 137 53" stroke="${SKY}" stroke-width="3.4" stroke-linecap="butt"/>`)
      },
      { // kucharska kurtka dwurzędowa; zaczyna się y ~121
        id: "kucharz-jacket", slot: "top", name: "Kucharska kurtka",
        svg: G(`<path d="${BODY}" fill="${WHITE}"/>
          <path d="M100 124L78 128L74 206M100 124L122 128L126 206" stroke-width="1.6" opacity=".55"/>
          <path d="M84 126Q70 150 74 205" stroke="#d9d2c2" stroke-width="1.6"/>
          <path d="M88 123L112 160L112 208" stroke-width="1.6" opacity=".55"/>
          <g fill="${RED}" stroke-width="1.3"><circle cx="86" cy="142" r="3.4"/><circle cx="114" cy="142" r="3.4"/><circle cx="86" cy="159" r="3.4"/><circle cx="114" cy="159" r="3.4"/><circle cx="86" cy="176" r="3.4"/><circle cx="114" cy="176" r="3.4"/><circle cx="86" cy="193" r="3.4"/><circle cx="114" cy="193" r="3.4"/></g>
          <path d="${BODY}"/>
          <path d="M70 162H82V172H70Z" stroke-width="1.4" opacity=".7"/>
          ${SLEEVES(WHITE, `<path d="M47 175Q57 182 67 177" stroke="${SKY}" stroke-width="7" stroke-linecap="butt"/><path d="M153 175Q143 182 133 177" stroke="${SKY}" stroke-width="7" stroke-linecap="butt"/>`)}
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${SKY}"/>`)
      },
      { // spodnie w kratkę: biodra y 196, kostki y ~233
        id: "kucharz-pants", slot: "legs", name: "Spodnie w kratkę",
        svg: (() => {
          const grid = (x0, x1) => `<path d="M${x0 + 6} 200V233M${x0 + 14} 200V233M${x0 + 22} 200V233M${x0} 210H${x1}M${x0} 220H${x1}M${x0} 230H${x1}" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="butt" opacity=".75"/>`;
          return G(`${HIPS(SKY)}<path d="M64 204H136" stroke="${BLUE}" stroke-width="1" opacity="0"/>
            <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z" fill="${SKY}"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z" fill="${SKY}"/>
            ${grid(66, 95)}${grid(105, 134)}
            <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z"/>
            <path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z"/>`);
        })()
      },
      { // drewniaki: stopa (78,238)/(122,238), kostka y 222
        id: "kucharz-clogs", slot: "feet", name: "Drewniaki",
        svg: (() => {
          const clog = `<path d="M65 228H93V235Q99 236 98 244Q97 250 91 250H62Q54 250 54 243Q54 236 65 236Z" fill="#d9a860"/>
            <path d="M65 228H93V237H65Z" fill="#c28f58"/><path d="M55 247H97" stroke="${COCOA}" stroke-width="3" stroke-linecap="butt"/>
            <path d="M70 240h14" stroke-width="1.4"/><circle cx="62" cy="243" r="1.2" fill="${COCOA}" stroke="none"/>`;
          return G(clog + MIR(clog));
        })()
      },
      { // wąsy kucharza pod nosem (100,90), nad pyszczkiem y 95..105
        id: "kucharz-moustache", slot: "face", name: "Wąsy kucharza",
        svg: G(`<path d="M100 97Q94 93 87 97Q81 100 78 94Q76 103 86 104Q94 104 100 101Q106 104 114 104Q124 103 122 94Q119 100 113 97Q106 93 100 97Z" fill="${COCOA}"/>
          <path d="M88 98Q93 97 97 99M112 98Q107 97 103 99" stroke="${PINK}" stroke-width="1.2" opacity=".7"/>`)
      },
      { // drewniana łyżka i pokrywka w prawej łapce; HAND = (147,181)
        id: "kucharz-spoon", slot: "hand", name: "Łyżka i pokrywka",
        svg: G(`<g transform="translate(147 181) rotate(18)"><rect x="-3.4" y="-62" width="6.8" height="66" rx="3.2" fill="#d9a860"/>
          <ellipse cx="0" cy="-76" rx="11" ry="16" fill="#d9a860"/><path d="M-5 -82Q0 -88 5 -82" stroke="#fff" stroke-width="1.8" opacity=".6"/></g>
          <g transform="translate(160 150)"><ellipse cx="0" cy="0" rx="17" ry="17" fill="${SKY}"/><ellipse cx="0" cy="0" rx="10" ry="10" stroke-width="1.4" opacity=".6"/><circle cx="0" cy="-17" r="3.4" fill="${RED}" stroke-width="1.4"/></g>
          <circle cx="147" cy="181" r="8.8" fill="${COCOA}"/><path d="M142 184l2-4M147 185l0-5M152 184l-2-4" stroke-width="1.3"/>`)
      }
    ]
  });
})();
