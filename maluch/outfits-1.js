// Maluch – kostiumy wydry, część 1 (wzór dla outfits-2.js ...). Format i kotwice: komentarz na górze shared/avatar.js.
// viewBox 0 0 200 260, kontur #4a3b32 (stroke-width 2), kolory bazy: #b08d6a #d9bf9e #f4ecdf #6b4f3c.
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#4a3b32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const CREAM = "#f4ecdf", BLUE = "#7f9bb2", SKY = "#a9bfd0", RED = "#c9694f", GOLD = "#e0b95c";

  Avatar.add("maluch", {
    id: "kosmonauta",
    name: "Kosmonauta",
    pieces: [
      { // hełm ze szybą: czubek głowy y=45, broda y=119
        id: "kosmo-helmet", slot: "hat", name: "Hełm kosmonauty",
        svg: G(`<path d="M100 28V16" stroke-width="2.4"/><circle cx="100" cy="14" r="4.5" fill="${RED}"/>
          <ellipse cx="100" cy="79" rx="53" ry="51" fill="#dbe8ef" fill-opacity=".13" stroke-width="2.4"/>
          <path d="M62 56Q68 38 88 31M58 72Q58 66 60 62" stroke="#fff" stroke-width="3.4" opacity=".85"/>
          <path d="M134 40Q146 52 148 68" stroke="#fff" stroke-width="2" opacity=".5"/>
          <ellipse cx="100" cy="123" rx="45" ry="9.5" fill="${BLUE}"/><path d="M60 123l0-4M72 126v-5M86 128v-5M100 128.5v-5M114 128v-5M128 126v-5M140 123v-4" stroke="${CREAM}" stroke-width="2.4"/>
          <ellipse cx="46" cy="84" rx="5" ry="9" fill="${GOLD}"/><ellipse cx="154" cy="84" rx="5" ry="9" fill="${GOLD}"/>`)
      },
      { // kombinezon z naszywką; zaczyna się pod brodą (y ~121), rękawy kończą się mankietem przy łapkach (55,181)/(145,181)
        id: "kosmo-suit", slot: "top", name: "Kombinezon",
        svg: G(`<path d="M58 140C58 127 76 121 100 121C124 121 142 127 142 140L142 190C142 205 124 212 100 212C76 212 58 205 58 190Z" fill="${CREAM}"/>
          <path d="M60 184Q100 197 140 184" stroke="${BLUE}" stroke-width="9" stroke-linecap="butt"/><path d="M60 184Q100 197 140 184" stroke="${CREAM}" stroke-width="1.6" stroke-dasharray="3 7"/>
          <rect x="93" y="186" width="14" height="11" rx="3" fill="${GOLD}"/>
          <path d="M100 124V184" stroke-width="1.6" opacity=".6"/>
          <rect x="72" y="140" width="22" height="20" rx="5" fill="${SKY}"/><circle cx="79" cy="147" r="2.6" fill="${RED}"/><circle cx="88" cy="147" r="2.6" fill="${GOLD}"/><path d="M76 154h14" stroke-width="1.6"/>
          <circle cx="119" cy="150" r="11" fill="${RED}"/><circle cx="119" cy="150" r="7.6" fill="${CREAM}" stroke-width="1.4"/><path d="M119 143l2 4.6 5 .4-3.8 3.2 1.2 4.8-4.4-2.6-4.4 2.6 1.2-4.8-3.8-3.2 5-.4z" fill="${GOLD}" stroke-width="1.2"/>
          <ellipse cx="60" cy="154" rx="12.5" ry="26" fill="${CREAM}" transform="rotate(10 60 154)"/><ellipse cx="140" cy="154" rx="12.5" ry="26" fill="${CREAM}" transform="rotate(-10 140 154)"/>
          <path d="M47 175Q57 182 67 177" stroke="${BLUE}" stroke-width="7" stroke-linecap="butt"/><path d="M153 175Q143 182 133 177" stroke="${BLUE}" stroke-width="7" stroke-linecap="butt"/>
          <ellipse cx="100" cy="123" rx="29" ry="6.5" fill="${BLUE}"/>`)
      },
      { // spodnie kombinezonu: od bioder (y 198) do kostek (y 232)
        id: "kosmo-pants", slot: "legs", name: "Spodnie kosmonauty",
        svg: G(`<path d="M64 196H136V208Q136 212 132 212H68Q64 212 64 208Z" fill="${CREAM}"/>
          <path d="M66 204H95V230Q95 233 92 233H70Q66 233 66 230Z" fill="${CREAM}"/><path d="M105 204H134V230Q134 233 130 233H108Q105 233 105 230Z" fill="${CREAM}"/>
          <rect x="72" y="211" width="17" height="9" rx="4" fill="${SKY}" stroke-width="1.6"/><rect x="111" y="211" width="17" height="9" rx="4" fill="${SKY}" stroke-width="1.6"/>
          <path d="M66 226H95M105 226H134" stroke="${BLUE}" stroke-width="6" stroke-linecap="butt"/>`)
      },
      { // buty: obejmują stopę (78,238)/(122,238) i kostkę y 222
        id: "kosmo-boots", slot: "feet", name: "Buty kosmonauty",
        svg: (() => {
          const boot = `<path d="M65 222H92V234Q99 235 98 244Q97 250 91 250H62Q54 250 54 243Q54 236 65 235Z" fill="${RED}"/>
            <path d="M55 246H97" stroke="${CREAM}" stroke-width="3.6" stroke-linecap="butt"/><path d="M65 227H92" stroke="${GOLD}" stroke-width="4" stroke-linecap="butt"/><path d="M71 238h14" stroke-width="1.5"/>`;
          return G(boot + `<g transform="matrix(-1 0 0 1 200 0)">${boot}</g>`);
        })()
      },
      { // plecak rakietowy: zbiorniki po bokach korpusu (widać z obu stron), płomienie pod nimi
        id: "kosmo-jetpack", slot: "back", name: "Plecak rakietowy",
        svg: (() => {
          const tank = `<rect x="34" y="116" width="28" height="78" rx="13" fill="#e8e2d4"/><path d="M34 140H62M34 176H62" stroke="${BLUE}" stroke-width="7" stroke-linecap="butt"/>
            <path d="M42 194H54L56 204H40Z" fill="#6b4f3c"/><path d="M42 206Q41 220 48 230Q55 220 54 206Z" fill="${RED}"/><path d="M45 207Q45 217 48 223Q51 217 51 207Z" fill="${GOLD}" stroke="none"/>
            <circle cx="48" cy="125" r="3" fill="${RED}" stroke-width="1.4"/>`;
          return G(`<rect x="56" y="132" width="88" height="22" rx="8" fill="${BLUE}"/>` + tank + `<g transform="matrix(-1 0 0 1 200 0)">${tank}</g>`);
        })()
      },
      { // mała rakietka w prawej łapce (z prawej strony obrazka); HAND = (147,181)
        id: "kosmo-rocket", slot: "hand", name: "Rakietka",
        svg: G(`<g transform="translate(148 182) rotate(20) scale(.9) translate(-148 -182)"><path d="M133 198L140 178L148 190L156 178L163 198L156 196L148 202L140 196Z" fill="${RED}" stroke="none"/>
          <path d="M148 112Q164 128 163 166L163 182H133V166Q132 128 148 112Z" fill="${CREAM}"/><path d="M148 112Q160 120 162 136H134Q136 120 148 112Z" fill="${RED}"/>
          <circle cx="148" cy="152" r="8" fill="${SKY}"/><path d="M143 149Q145 146 149 147" stroke="#fff" stroke-width="1.8"/><path d="M133 176H163" stroke="${BLUE}" stroke-width="6" stroke-linecap="butt"/>
          <path d="M133 192L140 176M163 192L156 176" stroke-width="2"/></g>
          <circle cx="147" cy="181" r="8.8" fill="#6b4f3c"/><path d="M142 184l2-4M147 185l0-5M152 184l-2-4" stroke-width="1.3"/>`)
      }
    ]
  });
})();
