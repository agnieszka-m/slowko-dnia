// Maluch – kostiumy wydry, część 3: Strażak, Dinozaur, Rycerz, Pszczółka. Format i kotwice: komentarz na górze shared/avatar.js.
// viewBox 0 0 200 260, kontur #4a3b32 (stroke-width 2), kolory bazy: #b08d6a #d9bf9e #f4ecdf #6b4f3c.
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#4a3b32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const M = s => `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`; // odbicie lustrzane względem x = 100
  const CREAM = "#f4ecdf", BLUE = "#7f9bb2", SKY = "#a9bfd0", RED = "#c9694f", DRED = "#a8503b", GOLD = "#e0b95c",
    INK = "#4a3b32", COCOA = "#6b4f3c", BROWN = "#b08d6a", SAGE = "#a8b89a", PINK = "#e3b5a8";
  // łapka trzymająca przedmiot (HAND = 147,181)
  const PAW = `<circle cx="147" cy="181" r="8.8" fill="${COCOA}"/><path d="M142 184l2-4M147 185l0-5M152 184l-2-4" stroke-width="1.3"/>`;

  // rękaw: elipsa przy ramieniu (strona lewa), dekor rysowany we współrzędnych rękawa (obrócone o 10 st.)
  const sleeve = (fill, deco) => `<g transform="rotate(10 60 154)"><ellipse cx="60" cy="154" rx="12.5" ry="26" fill="${fill}"/>${deco || ""}<ellipse cx="60" cy="154" rx="12.5" ry="26"/></g>`;
  const sleeves = (fill, deco) => sleeve(fill, deco) + `<g transform="matrix(-1 0 0 1 200 0)">${sleeve(fill, deco)}</g>`;
  const BODY = "M58 140C58 127 76 121 100 121C124 121 142 127 142 140L142 190C142 205 124 212 100 212C76 212 58 205 58 190Z";

  // ======================================== STRAŻAK ========================================
  const NAVY = "#5a6a85", DNAVY = "#3f4a60", BOOT = "#5b4a47";
  const fireBoot = `<path d="M65 219H92V234Q99 235 98 244Q97 250 91 250H62Q54 250 54 243Q54 236 65 235Z" fill="${BOOT}"/>
    <path d="M65 223H92" stroke="${GOLD}" stroke-width="5" stroke-linecap="butt"/><path d="M55 246H97" stroke="${GOLD}" stroke-width="3.4" stroke-linecap="butt"/>
    <path d="M70 230v9" stroke="${CREAM}" stroke-width="2.2" opacity=".5"/><path d="M71 238h14" stroke-width="1.5"/>`;

  Avatar.add("maluch", {
    id: "strazak",
    name: "Strażak",
    pieces: [
      { // hełm: kopuła na głowie (czubek y=45), tył kołnierza po bokach, plakietka z płomykiem
        id: "straz-helmet", slot: "hat", name: "Hełm strażaka",
        svg: G(`<path d="M46 67Q46 59 56 59H144Q154 59 154 67Q150 72 140 72H60Q50 72 46 67Z" fill="${DRED}"/>
          <path d="M54 64C50 34 74 24 100 24C126 24 150 34 146 64Z" fill="${RED}"/>
          <path d="M92 25C92 38 92 52 91 64H109C108 52 108 38 108 25Z" fill="${DRED}" stroke-width="1.6"/>
          <path d="M60 52Q64 38 80 31" stroke="#fff" stroke-width="3" opacity=".45"/>
          <path d="M53 57H147" stroke="${GOLD}" stroke-width="5" stroke-linecap="butt"/>
          <g transform="translate(100 36) scale(.85) translate(-100 -38)"><path d="M100 38C109 38 114 44 114 50L114 57Q114 64 100 69Q86 64 86 57L86 50C86 44 91 38 100 38Z" fill="${GOLD}"/>
          <path d="M100 63C95 61 94 56 97 52C98 55 100 55 100 51C103 52 105 58 100 63Z" fill="${RED}" stroke-width="1.3"/></g>`)
      },
      { // kurtka z odblaskowymi pasami; zaczyna się pod brodą, rękawy do łapek
        id: "straz-jacket", slot: "top", name: "Kurtka strażaka",
        svg: G(`<path d="${BODY}" fill="${NAVY}"/>
          <path d="M58 168H142M58 184H142" stroke="${GOLD}" stroke-width="7" stroke-linecap="butt"/><path d="M58 168H142M58 184H142" stroke="${CREAM}" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="butt"/>
          <path d="${BODY}"/>
          <path d="M100 124V212" stroke-width="1.8"/><circle cx="100" cy="142" r="2.3" fill="${GOLD}" stroke-width="1.3"/><circle cx="100" cy="156" r="2.3" fill="${GOLD}" stroke-width="1.3"/>
          <rect x="72" y="138" width="19" height="16" rx="4" fill="${DNAVY}"/><path d="M75 143h13" stroke="${GOLD}" stroke-width="1.8"/>
          <circle cx="119" cy="147" r="8" fill="${GOLD}"/><path d="M119 152C114 150 114 144 117 141C118 144 119 144 119 141C123 143 124 149 119 152Z" fill="${RED}" stroke-width="1.2"/>
          ${sleeves(NAVY, `<path d="M45 166H75" stroke="${GOLD}" stroke-width="6" stroke-linecap="butt"/><path d="M45 166H75" stroke="${CREAM}" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="butt"/>`)}
          <path d="M47 177Q57 184 67 179" stroke="${DNAVY}" stroke-width="6" stroke-linecap="butt"/><path d="M153 177Q143 184 133 179" stroke="${DNAVY}" stroke-width="6" stroke-linecap="butt"/>
          <ellipse cx="100" cy="123" rx="30" ry="7" fill="${DNAVY}"/>`)
      },
      { // ciemne spodnie z odblaskowym paskiem na kostkach (y 208..222) i szelkami przy pasie
        id: "straz-pants", slot: "legs", name: "Spodnie strażaka",
        svg: G(`<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${DNAVY}"/>
          <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z" fill="${DNAVY}"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z" fill="${DNAVY}"/>
          <path d="M66 215H95M105 215H134" stroke="${GOLD}" stroke-width="5" stroke-linecap="butt"/><path d="M66 215H95M105 215H134" stroke="${CREAM}" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="butt"/>
          <path d="M78 197V210M122 197V210" stroke="${RED}" stroke-width="4" stroke-linecap="butt"/>`)
      },
      { // wysokie gumowe kalosze
        id: "straz-boots", slot: "feet", name: "Gumowe kalosze",
        svg: G(fireBoot + M(fireBoot))
      },
      { // czerwony plecak: wystaje po bokach korpusu
        id: "straz-backpack", slot: "back", name: "Czerwony plecak",
        svg: (() => {
          const side = `<rect x="39" y="122" width="26" height="76" rx="12" fill="${RED}"/><rect x="43" y="152" width="18" height="28" rx="5" fill="${DRED}" stroke-width="1.6"/>
            <path d="M39 138H65" stroke="${GOLD}" stroke-width="5" stroke-linecap="butt"/><path d="M39 138H65" stroke="${CREAM}" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="butt"/>`;
          return G(`<path d="M80 114Q100 104 120 114V126H80Z" fill="${DRED}"/><rect x="56" y="124" width="88" height="62" rx="14" fill="${RED}"/>` + side + M(side) + `<path d="M64 168H136" stroke="${DRED}" stroke-width="1.6"/>`);
        })()
      },
      { // prądownica zabawkowej węża: wylot do góry-na zewnątrz, krople wody
        id: "straz-nozzle", slot: "hand", name: "Prądownica",
        svg: G(`<g transform="translate(147 181) rotate(24)"><rect x="-5.5" y="-34" width="11" height="34" rx="5" fill="${RED}"/>
          <rect x="-8" y="-56" width="16" height="26" rx="4" fill="${GOLD}"/><path d="M-8 -45H8M-8 -37H8" stroke-width="1.5"/>
          <path d="M-8 -56L-5 -68H5L8 -56Z" fill="${BROWN}"/><path d="M-6 -62H6" stroke-width="1.2"/>
          <path d="M0 -28Q-14 -20 -22 -6" stroke="${INK}" stroke-width="6.4"/><path d="M0 -28Q-14 -20 -22 -6" stroke="${RED}" stroke-width="3.6"/></g>
          <g fill="${SKY}" stroke-width="1.6"><path d="M172 112C168 118 166 121 166 124A6 6 0 0 0 178 124C178 121 176 118 172 112Z"/><path d="M158 100C155 105 154 107 154 109A4.6 4.6 0 0 0 163 109C163 107 161 105 158 100Z"/><path d="M183 100C180 105 179 107 179 109A4.6 4.6 0 0 0 188 109C188 107 186 105 183 100Z"/></g>` + PAW)
      }
    ]
  });

  // ======================================== DINOZAUR ========================================
  const DG = "#8da08b", DGD = "#6f8a5a", DGL = "#b6c7a4", BELLY = "#e8dfb8";
  const spots = (pts, r) => pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${r || 3}" fill="${DGD}" stroke="none"/>`).join("");
  const dinoShoe = `<path d="M60 238Q60 226 78 226Q96 226 96 238Q97 248 78 248Q59 248 60 238Z" fill="${DG}"/>
    <path d="M62 242Q70 247 78 242Q86 247 94 242" stroke-width="1.5"/>
    <path d="M62 248L64 253L68 248M73 248L75 254L79 248M85 248L87 254L91 248" fill="${BELLY}" stroke-width="1.6"/>
    <circle cx="70" cy="233" r="2.4" fill="${DGD}" stroke="none"/><circle cx="85" cy="231" r="2.8" fill="${DGD}" stroke="none"/><circle cx="79" cy="238" r="2" fill="${DGD}" stroke="none"/>`;

  Avatar.add("maluch", {
    id: "dinozaur",
    name: "Dinozaur",
    pieces: [
      { // kaptur: zielony pierścień wokół buzi, oczka na górze, grzebień
        id: "dino-hood", slot: "hat", name: "Kaptur dinozaura",
        svg: G(`<path d="M91 40L95 21L100 36L105 18L109 38L117 23L119 42Z" fill="${DGD}" stroke-width="1.8"/>
          <path d="M48 80a52 46 0 1 0 104 0a52 46 0 1 0 -104 0ZM60 90a40 33 0 1 0 80 0a40 33 0 1 0 -80 0Z" fill="${DG}" fill-rule="evenodd"/>
          <circle cx="76" cy="41" r="11" fill="${CREAM}"/><circle cx="124" cy="41" r="11" fill="${CREAM}"/>
          <circle cx="78" cy="43" r="5.6" fill="${INK}" stroke="none"/><circle cx="122" cy="43" r="5.6" fill="${INK}" stroke="none"/>
          <circle cx="80" cy="41" r="1.8" fill="#fff" stroke="none"/><circle cx="124" cy="41" r="1.8" fill="#fff" stroke="none"/>
          ${spots([[56, 66], [66, 53], [100, 49], [144, 66], [134, 53], [50, 90], [150, 90], [60, 108], [140, 108]], 3.2)}
          <path d="M60 90a40 33 0 1 0 80 0" stroke-width="1.6" stroke="${DGD}" transform="translate(0 2)"/>`)
      },
      { // jednoczęściowy dres: zielony z jasną łatą na brzuchu, rękawy do łapek
        id: "dino-onesie", slot: "top", name: "Zielony kombinezon",
        svg: G(`<path d="${BODY}" fill="${DG}"/>
          ${spots([[72, 140], [66, 160], [70, 188], [130, 144], [134, 168], [129, 192]], 3.4)}
          <ellipse cx="100" cy="168" rx="26" ry="35" fill="${BELLY}"/>
          <path d="M80 152Q100 158 120 152M76 166Q100 172 124 166M77 180Q100 186 123 180M84 194Q100 199 116 194" stroke="${DGL}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="${BODY}"/>
          ${sleeves(DG, spots([[56, 145], [62, 160], [58, 172]], 3))}
          <path d="M47 177Q57 184 67 179M153 177Q143 184 133 179" stroke="${DGD}" stroke-width="6" stroke-linecap="butt"/>
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${DGD}"/>`)
      },
      { // legginsy w kropki
        id: "dino-leggings", slot: "legs", name: "Legginsy w kropki",
        svg: G(`<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${DG}"/>
          <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z" fill="${DG}"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z" fill="${DG}"/>
          ${spots([[74, 216], [86, 222], [78, 228], [114, 222], [125, 216], [121, 228], [76, 202], [124, 202]], 3)}`)
      },
      { // kapcie z trzema pazurkami
        id: "dino-slippers", slot: "feet", name: "Dinokapcie",
        svg: G(dinoShoe + M(dinoShoe))
      },
      { // ogon z kolcami po prawej stronie, za ciałem
        id: "dino-tail", slot: "back", name: "Dinoogon",
        svg: G(`<path d="M128 180L136 164L141 178L152 164L156 182L168 172L168 192L184 190L178 208Z" fill="${DGD}" stroke-width="1.8"/>
          <path d="M126 184C158 180 188 198 192 224C194 236 186 244 178 240C174 238 174 230 170 226C160 214 146 216 126 222Z" fill="${DG}"/>
          <path d="M156 195Q166 204 168 216M176 212Q181 220 181 230" stroke="${DGD}" stroke-width="1.8"/>
          ${spots([[146, 203], [162, 211], [180, 227]], 2.8)}`)
      },
      { // listek paproci w łapce
        id: "dino-fern", slot: "hand", name: "Liść paproci",
        svg: (() => {
          let l = "";
          for (let i = 0; i < 5; i++) {
            const y = -16 - i * 10, w = 11 - i * 1.2;
            l += `<ellipse cx="${-(w - 1)}" cy="${y}" rx="${w}" ry="4.2" fill="${DGD}" transform="rotate(-32 ${-(w - 1)} ${y})"/><ellipse cx="${w - 1}" cy="${y}" rx="${w}" ry="4.2" fill="${DGD}" transform="rotate(32 ${w - 1} ${y})"/>`;
          }
          return G(`<g transform="translate(147 181) rotate(10)"><path d="M0 0Q4 -34 0 -72" stroke="${INK}" stroke-width="4.6"/>${l}<ellipse cx="0" cy="-72" rx="4.4" ry="7.5" fill="${DGD}"/><path d="M0 0Q4 -34 0 -70" stroke="${DGL}" stroke-width="2"/></g>` + PAW);
        })()
      }
    ]
  });

  // ======================================== RYCERZ ========================================
  const SIL = "#c9d0d4", SILD = "#9aa5ab", SILL = "#e6ebed", MAIL = "#838e95";
  const knightBoot = `<path d="M65 219H92V234Q99 235 98 244Q97 250 91 250H62Q54 250 54 243Q54 236 65 235Z" fill="${SIL}"/>
    <path d="M64 224H93" stroke="${SILD}" stroke-width="5" stroke-linecap="butt"/><path d="M56 245Q75 242 97 245" stroke-width="1.6"/>
    <circle cx="70" cy="224" r="1.5" fill="${INK}" stroke="none"/><circle cx="78.5" cy="224" r="1.5" fill="${INK}" stroke="none"/><circle cx="87" cy="224" r="1.5" fill="${INK}" stroke="none"/>
    <path d="M71 230v8" stroke="#fff" stroke-width="2.4" opacity=".7"/>`;
  const star = (cx, cy, R, r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return d + "Z"; };

  Avatar.add("maluch", {
    id: "rycerz",
    name: "Rycerz",
    pieces: [
      { // hełm z pióropuszem: kopuła, obrzeże nad oczami, osłony policzków, nosal
        id: "rycerz-helmet", slot: "hat", name: "Hełm rycerza",
        svg: G(`<path d="M90 30C76 12 100 0 134 12C124 14 118 22 112 30Z" fill="${RED}"/><path d="M92 26C98 12 112 8 126 12" stroke-width="1.4"/>
          <path d="M51 70Q50 92 58 106Q65 98 65 72Z" fill="${SIL}"/><path d="M149 70Q150 92 142 106Q135 98 135 72Z" fill="${SIL}"/>
          <path d="M54 66C50 36 74 25 100 25C126 25 150 36 146 66Z" fill="${SIL}"/>
          <path d="M60 52Q64 38 80 31" stroke="#fff" stroke-width="3.4" opacity=".7"/>
          <path d="M100 26V60" stroke-width="1.6" stroke="${SILD}"/>
          <path d="M51 61H149V72Q100 76 51 72Z" fill="${SILD}"/>
          <circle cx="66" cy="66" r="1.6" fill="${INK}" stroke="none"/><circle cx="134" cy="66" r="1.6" fill="${INK}" stroke="none"/><circle cx="100" cy="66" r="1.6" fill="${INK}" stroke="none"/>
          <rect x="95.5" y="68" width="9" height="15" rx="4" fill="${SIL}"/>`)
      },
      { // napierśnik z gwiazdą na tarczy, naramienniki (rękawy), pas
        id: "rycerz-armour", slot: "top", name: "Srebrna zbroja",
        svg: G(`<path d="${BODY}" fill="${SIL}"/>
          <path d="M58 188H142" stroke="${SILD}" stroke-width="8" stroke-linecap="butt"/>
          <path d="${BODY}"/>
          <path d="M66 136Q68 126 78 128M66 148Q66 143 70 141" stroke="#fff" stroke-width="3" opacity=".75"/>
          <path d="M100 124V184" stroke="${SILD}" stroke-width="1.6"/>
          <path d="M100 138C112 138 122 142 122 154C122 166 112 176 100 182C88 176 78 166 78 154C78 142 88 138 100 138Z" fill="${RED}"/><path d="${star(100, 157, 13, 5.6)}" fill="${GOLD}" stroke-width="1.5"/>
          <circle cx="66" cy="196" r="1.6" fill="${INK}" stroke="none"/><circle cx="134" cy="196" r="1.6" fill="${INK}" stroke="none"/><circle cx="100" cy="190" r="2" fill="${GOLD}" stroke-width="1.2"/>
          ${sleeves(SIL, `<path d="M46 140Q60 134 74 140" stroke="${SILD}" stroke-width="7" stroke-linecap="butt"/><path d="M45 168H75" stroke="${SILD}" stroke-width="6" stroke-linecap="butt"/>`)}
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${SILD}"/>`)
      },
      { // spódniczka z płytek i kolczugi, ochraniacze kolan
        id: "rycerz-tassets", slot: "legs", name: "Kolczuga i nagolenniki",
        svg: G(`<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${MAIL}"/>
          <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z" fill="${MAIL}"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z" fill="${MAIL}"/>
          <path d="M70 212l4 4 4-4 4 4 4-4 4 4M70 220l4 4 4-4 4 4 4-4 4 4M110 212l4 4 4-4 4 4 4-4 4 4M110 220l4 4 4-4 4 4 4-4 4 4" stroke="${SILL}" stroke-width="1.2" opacity=".7"/>
          <path d="M64 205Q64 220 82 220Q100 214 100 205ZM136 205Q136 220 118 220Q100 214 100 205Z" fill="${SIL}"/>
          <circle cx="82" cy="215" r="1.5" fill="${INK}" stroke="none"/><circle cx="118" cy="215" r="1.5" fill="${INK}" stroke="none"/>`)
      },
      { // zbroje buty
        id: "rycerz-boots", slot: "feet", name: "Buty rycerza",
        svg: G(knightBoot + M(knightBoot))
      },
      { // czerwona peleryna: od barków, rozszerza się do dołu
        id: "rycerz-cape", slot: "back", name: "Czerwona peleryna",
        svg: G(`<path d="M62 120C46 142 34 190 30 234Q46 244 64 236Q82 244 100 238Q118 244 136 236Q154 244 170 234C166 190 154 142 138 120Z" fill="${RED}"/>
          <path d="M62 120C52 150 46 190 46 238M138 120C148 150 154 190 154 238" stroke="${DRED}" stroke-width="1.8" opacity=".8"/>
          <path d="M30 234Q46 244 64 236M136 236Q154 244 170 234" stroke="${GOLD}" stroke-width="4" stroke-linecap="butt"/>`)
      },
      { // tarcza z gwiazdą w prawej łapce (uchwyt przy HAND)
        id: "rycerz-shield", slot: "hand", name: "Tarcza",
        svg: G(`<g transform="translate(167 156)"><path d="M-21 -26H21V0Q21 22 0 34Q-21 22 -21 0Z" fill="${RED}"/>
          <path d="M-15.5 -20.5H15.5V0Q15.5 17 0 27Q-15.5 17 -15.5 0Z" fill="${CREAM}" stroke-width="1.4"/>
          <path d="M-11 -16H11V0Q11 13 0 21Q-11 13 -11 0Z" fill="${SKY}" stroke="none"/>
          <path d="${star(0, -2, 10.5, 4.6)}" fill="${GOLD}" stroke-width="1.5"/></g>` + PAW)
      }
    ]
  });

  // ======================================== PSZCZÓŁKA ========================================
  const BEE = GOLD, WING = "#dbe8ef";
  const stripeLines = (ys, x1, x2, w) => ys.map(y => `<path d="M${x1} ${y}H${x2}" stroke="${INK}" stroke-width="${w || 7}" stroke-linecap="butt"/>`).join("");
  const beeShoe = `<path d="M60 238Q60 227 78 227Q96 227 96 238Q97 249 78 249Q59 249 60 238Z" fill="${BEE}"/>
    <path d="M60 241Q78 245 96 241" stroke-width="1.5"/>
    <path d="M78 231L66 225L66 237Z M78 231L90 225L90 237Z" fill="${INK}" stroke-width="1.6"/><circle cx="78" cy="231" r="3" fill="${INK}" stroke-width="1.4"/>`;

  Avatar.add("maluch", {
    id: "pszczolka",
    name: "Pszczółka",
    pieces: [
      { // opaska z czułkami: łuk wzdłuż czubka głowy (czubek y=45), pomponiki
        id: "bee-antennae", slot: "hat", name: "Czułki pszczółki",
        svg: G(`<path d="M84 46Q76 28 70 15M116 46Q124 28 130 15" stroke="${INK}" stroke-width="2.4"/>
          <path d="M60 68Q100 18 140 68" stroke="${INK}" stroke-width="8"/><path d="M60 68Q100 18 140 68" stroke="${BEE}" stroke-width="4.6"/>
          <path d="M72 55Q74 52 77 50M88 44Q91 43 94 43M123 52Q126 55 128 58" stroke="${INK}" stroke-width="2.4" stroke-dasharray="4 8" stroke-linecap="butt"/>
          <circle cx="70" cy="13" r="8" fill="${BEE}"/><circle cx="130" cy="13" r="8" fill="${BEE}"/>
          <path d="M65 10Q68 6 72 7M125 10Q128 6 132 7" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="73" cy="17" r="1.6" fill="${INK}" stroke="none"/><circle cx="133" cy="17" r="1.6" fill="${INK}" stroke="none"/>`)
      },
      { // sweterek w paski; paski zachodzą na krawędź korpusu i rękawów
        id: "bee-sweater", slot: "top", name: "Sweterek w paski",
        svg: G(`<path d="${BODY}" fill="${BEE}"/>${stripeLines([150, 168, 186], 58, 142, 8)}
          <path d="${BODY}"/>
          <path d="M60 202Q100 213 140 202" stroke="${INK}" stroke-width="7" stroke-linecap="butt"/>
          ${sleeves(BEE, stripeLines([142, 160], 46, 74, 7))}
          <path d="M47 177Q57 184 67 179M153 177Q143 184 133 179" stroke="${COCOA}" stroke-width="6" stroke-linecap="butt"/>
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${COCOA}"/><path d="M80 123v-3M90 125v-4M100 125.5v-4M110 125v-4M120 123v-3" stroke="${BEE}" stroke-width="2" opacity=".7"/>`)
      },
      { // legginsy w paski
        id: "bee-leggings", slot: "legs", name: "Legginsy w paski",
        svg: G(`<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${BEE}"/>
          <path d="M68 204H95V232Q95 235 91 235H72Q68 235 68 232Z" fill="${BEE}"/><path d="M105 204H132V232Q132 235 128 235H109Q105 235 105 232Z" fill="${BEE}"/>
          ${stripeLines([216, 226], 68, 95, 5)}${stripeLines([216, 226], 105, 132, 5)}
          <path d="M68 204H95V232Q95 235 91 235H72Q68 235 68 232Z"/><path d="M105 204H132V232Q132 235 128 235H109Q105 235 105 232Z"/>`)
      },
      { // żółte pantofelki z czarnymi kokardkami
        id: "bee-shoes", slot: "feet", name: "Żółte pantofelki",
        svg: G(beeShoe + M(beeShoe))
      },
      { // przezroczyste skrzydełka po bokach pleców
        id: "bee-wings", slot: "back", name: "Skrzydełka",
        svg: (() => {
          const w = `<g transform="rotate(-24 50 138)"><ellipse cx="50" cy="132" rx="19" ry="42" fill="${WING}" fill-opacity=".7"/><path d="M50 98V168M50 120L40 108M50 136L38 126" stroke="#7f9bb2" stroke-width="1.2" opacity=".7"/></g>
            <g transform="rotate(12 54 178)"><ellipse cx="54" cy="176" rx="12" ry="24" fill="${WING}" fill-opacity=".7"/><path d="M54 156V196" stroke="#7f9bb2" stroke-width="1.2" opacity=".7"/></g>`;
          return G(w + M(w));
        })()
      },
      { // drewniany chochelka do miodu z kroplą
        id: "bee-dipper", slot: "hand", name: "Łyżka do miodu",
        svg: G(`<g transform="translate(147 181) rotate(14)"><path d="M0 0V-62" stroke="${INK}" stroke-width="6"/><path d="M0 0V-62" stroke="${BROWN}" stroke-width="3.2"/>
          <ellipse cx="0" cy="-74" rx="11" ry="14" fill="${BEE}"/><path d="M-10 -80H10M-11 -74H11M-10 -68H10" stroke-width="1.6"/>
          <path d="M-5 -82Q-6 -86 -3 -88" stroke="#fff" stroke-width="2" opacity=".7"/>
          <path d="M5 -61C5 -53 3 -50 3 -45A3.6 3.6 0 0 0 10 -45C10 -50 8 -53 5 -61Z" fill="${BEE}" stroke-width="1.5"/></g>` + PAW)
      }
    ]
  });
})();
