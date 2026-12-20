// Junior – kostiumy dziewczyny (manga), część 3: Strój słowiański, Pilotka, Miejski streetwear, Szkolny mundurek.
// Format i kotwice: komentarz na górze shared/avatar.js. Konwencje jak w outfits-1.js (kontur #1f1b2e 1.2, cel-shading).
"use strict";
(function () {
  const G = body => `<g fill="none" stroke="#1f1b2e" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const SKIN = "#f1d3bd";
  const CREAM = "#faf6ec", CREAM2 = "#e6dfcf", GOLD = "#d9a441", GOLD2 = "#b8862e", BRICK = "#b5483a", BRICK2 = "#8f3429", ROSE = "#d9788a", BLUSH = "#f0c6c0";
  const FOREST = "#2f4a3a", FOREST2 = "#24392d", FOREST3 = "#4a6a52", INDIGO = "#243b55", INDIGO2 = "#34506f", INDIGO3 = "#1b2c40", PLUM = "#4a3a5c", PLUM2 = "#3a2d4a", PLUM3 = "#65537c";
  const TEAL = "#3f8f94", SADDLE = "#8a5a3a", SADDLE2 = "#6b4f3c", SADDLE3 = "#a8764f", DENIM = "#4a6a8a";
  // rurka (rękaw, nogawka): ciemny kontur + wypełnienie
  const tube = (d, w, fill) => `<path d="${d}" stroke="#1f1b2e" stroke-width="${w + 2.2}"/><path d="${d}" stroke="${fill}" stroke-width="${w}"/>`;
  const ARM_L = "M81 78Q74.7 100.6 73.8 113.6Q73.2 120 72.2 126";
  const ARM_R = "M118.7 78Q125.2 100.5 128 111.7Q131 118.4 134.4 122";
  const CUFF_L = "M72.9 119.5L71.8 127", CUFF_R = "M130.6 116.8L135.4 122.8";
  const mirror = s => `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  // pięść w prawej dłoni (HAND = 138,124)
  const FIST = `<path d="M133 120Q138 115.6 144.4 119.6Q146.8 124 144 128.2Q139 131 134 128Q131.2 124.4 133 120Z" fill="${SKIN}"/>
    <path d="M135.2 121.4Q139.4 119.6 143.6 121.4M135 125Q139.4 123.4 144 125" stroke="#c99a84" stroke-width=".8"/><path d="M133.4 123.6Q131 121.4 133.6 119.2" stroke="#e3b99c" stroke-width="1.6"/>`;
  // krzyżykowy haft: rząd małych x
  const xs = (x, y, n, dx, c, dy) => { let s = ""; for (let i = 0; i < n; i++) s += `M${x + i * dx - 1} ${y + i * (dy || 0) - 1}l2 2m0-2l-2 2`; return `<path d="${s}" stroke="${c}" stroke-width=".7"/>`; };
  const flower = (x, y, r, petal, core) => { let s = ""; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.5708; s += `<circle cx="${(x + Math.cos(a) * r * .8).toFixed(1)}" cy="${(y + Math.sin(a) * r * .8).toFixed(1)}" r="${(r * .62).toFixed(1)}" fill="${petal}" stroke-width=".7"/>`; } return s + `<circle cx="${x}" cy="${y}" r="${(r * .42).toFixed(1)}" fill="${core}" stroke-width=".6"/>`; };

  // ===================================================================================== 1. SŁOWIAŃSKI
  Avatar.add("junior", {
    id: "slowianski",
    name: "Strój słowiański",
    pieces: [
      { // wianek na głowie (brzeg y ~ 28..38) + wstążki za uszami
        id: "slow-hat", slot: "hat", name: "Wianek z wstążkami",
        svg: G(`<path d="M77.4 38Q74 70 77.6 96Q79.4 108 75 120L80.4 122Q85 108 82.6 96Q80 70 82.4 38Z" fill="${BRICK}"/>
          <path d="M77.6 96Q79.4 108 75 120L77.4 120.6Q80.4 108 79.6 96Z" fill="${BRICK2}" stroke="none"/>
          <path d="M73 40Q69 70 71.4 92Q72.6 104 69 114L74 115.6Q78.4 104 76.8 92Q75 70 77.4 40Z" fill="${CREAM}"/>
          <path d="M75 100L69.2 114L74 115.6L77 106Z" fill="${CREAM2}" stroke="none"/>
          <path d="M122.6 38Q126 70 122.4 96Q120.6 108 125 120L119.6 122Q115 108 117.4 96Q120 70 117.6 38Z" fill="${BRICK}"/>
          <path d="M122.4 96Q120.6 108 125 120L122.6 120.6Q119.6 108 120.4 96Z" fill="${BRICK2}" stroke="none"/>
          <path d="M127 40Q131 70 128.6 92Q127.4 104 131 114L126 115.6Q121.6 104 123.2 92Q125 70 122.6 40Z" fill="${CREAM}"/>
          <path d="M125 100L130.8 114L126 115.6L123 106Z" fill="${CREAM2}" stroke="none"/>
          <path d="M77 39Q100 17 123 39" stroke="#1f1b2e" stroke-width="7.6"/><path d="M77 39Q100 17 123 39" stroke="${FOREST}" stroke-width="5.4"/>
          <path d="M80 35Q100 18.6 120 35" stroke="${FOREST3}" stroke-width="1.2"/>
          <path d="M84 31.6l-3.6-3.2 5-1zM96 25.4l-3-3.8 4.8.4zM108 25.4l3-3.8-4.8.4zM116 31.6l3.6-3.2-5-1z" fill="${FOREST3}" stroke-width=".8"/>
          ${flower(81.6, 35.6, 4.6, ROSE, GOLD)}${flower(91, 29.6, 4, CREAM, GOLD)}${flower(109, 29.6, 4, BLUSH, GOLD)}${flower(118.4, 35.6, 4.6, CREAM, GOLD)}
          ${flower(100, 26.4, 5.8, BRICK, GOLD)}
          <circle cx="86" cy="34.4" r="1.7" fill="${TEAL}" stroke-width=".6"/><circle cx="114" cy="34.4" r="1.7" fill="${TEAL}" stroke-width=".6"/><circle cx="95.4" cy="27.6" r="1.4" fill="${GOLD}" stroke-width=".5"/><circle cx="104.6" cy="27.6" r="1.4" fill="${GOLD}" stroke-width=".5"/>`)
      },
      { // haftowana bluzka (szerokie rękawy, czerwone mankiety) + gorset-kamizelka
        id: "slow-top", slot: "top", name: "Haftowana bluzka z gorsetem",
        svg: G(`${tube(ARM_L, 12.6, CREAM)}${tube(ARM_R, 12.6, CREAM)}
          <path d="M75.6 92Q72.4 106 73.4 114M124 91Q128 104 128.6 112" stroke="${CREAM2}" stroke-width="3" stroke-linecap="butt"/>
          <path d="${CUFF_L}" stroke="#1f1b2e" stroke-width="13.4" stroke-linecap="butt"/><path d="${CUFF_L}" stroke="${BRICK}" stroke-width="11.2" stroke-linecap="butt"/>
          <path d="${CUFF_R}" stroke="#1f1b2e" stroke-width="13.4" stroke-linecap="butt"/><path d="${CUFF_R}" stroke="${BRICK}" stroke-width="11.2" stroke-linecap="butt"/>
          ${xs(72.6, 121.4, 2, 0, CREAM, 4)}${xs(133.2, 118.8, 2, 2.2, CREAM, 2.6)}
          <path d="M76.6 99.6Q75.2 104 75.4 107.6M123.4 98.6Q125.6 102 126.6 105.6" stroke="${BRICK}" stroke-width="1.1"/>
          <path d="M80 77Q100 84 120 77L121.5 102Q118.5 114 121 128Q100 133 79 128Q81.5 114 78.5 102Z" fill="${CREAM}"/>
          <path d="M112 84L121 78L121.5 102Q119 114 121 128Q115 130 109 131Q113 108 112 84Z" fill="${CREAM2}" stroke="none"/>
          <path d="M88 70Q100 80 112 70" stroke="${BRICK}" stroke-width="1.6"/>${xs(91, 72.6, 5, 4.4, BRICK, 1.4)}
          <path d="M85 74L93 73Q96 88 100 91Q104 88 107 73L115 74L119.6 85Q122 104 119.4 116Q121.4 122 119.6 129Q100 135 80.4 129Q78.6 122 80.6 116Q78 104 80.4 85Z" fill="${BRICK}"/>
          <path d="M107 73L115 74L119.6 85Q122 104 119.4 116Q121.4 122 119.6 129Q113 131 108 131.6Q112 108 107 73Z" fill="${BRICK2}" stroke="none"/>
          <path d="M82 124Q100 130 118 124" stroke="${GOLD}" stroke-width="1.1"/><path d="M96 92Q100 94 104 92" stroke="${GOLD}" stroke-width="1"/>
          <path d="M96 97L104 101M104 97L96 101M96 104L104 108M104 104L96 108M96 111L104 115M104 111L96 115M96 118L104 122M104 118L96 122" stroke="${GOLD}" stroke-width=".95"/>
          <path d="M100 93V123" stroke="${BRICK2}" stroke-width=".8"/>
          ${xs(84.2, 100, 3, 3.6, GOLD, 5)}${xs(115.8, 100, 3, -3.6, GOLD, 5)}`)
      },
      { // spódnica: talia y ~ 117, rąbek y ~ 170 + halka z koronką
        id: "slow-skirt", slot: "legs", name: "Warstwowa spódnica",
        svg: G(`<path d="M72.6 166Q100 175 127.4 166L130 176Q100 188 70 176Z" fill="${CREAM}"/>
          <path d="M70 176Q75 181 80 177.6Q85 184 90 180Q95 186 100 182Q105 186 110 180Q115 184 120 177.6Q125 181 130 176" stroke="${CREAM2}" stroke-width="1"/>
          <path d="M87 116H113L128 168Q100 177 72 168Z" fill="${FOREST}"/>
          <path d="M105 116L113 116L128 168Q116 172 108 173Q112 140 105 116Z" fill="${FOREST2}" stroke="none"/>
          <path d="M94 118L88 171M100 118L100 174M106 118L112 171M90.4 118L79.4 169M109.6 118L120.6 169" stroke="${FOREST2}" stroke-width="1.1"/>
          <path d="M74 158Q100 167 126 158L128 168Q100 177 72 168Z" fill="${BRICK}"/>
          <path d="M73.2 160.2Q100 169 126.8 160.2" stroke="${GOLD}" stroke-width=".9"/><path d="M72.6 165.8Q100 174.6 127.4 165.8" stroke="${GOLD}" stroke-width=".9"/>
          <path d="M80 163.6l1.6-2 1.6 2-1.6 2zM90 166l1.6-2 1.6 2-1.6 2zM100 167l1.6-2 1.6 2-1.6 2zM110 166l1.6-2 1.6 2-1.6 2zM120 163.6l1.6-2 1.6 2-1.6 2z" fill="${CREAM}" stroke="none"/>
          <path d="M86 116Q100 121 114 116" stroke="${GOLD}" stroke-width="1.1"/>`)
      },
      { // skórzane botki z czerwonymi sznurówkami
        id: "slow-boots", slot: "feet", name: "Skórzane botki",
        svg: (() => {
          const boot = `<path d="M82.4 212H99.6L99.8 236Q104.4 238 103 244Q102 248 95 248H86Q80 248 80.6 242Q81.4 238 84 236Z" fill="${SADDLE}"/>
            <path d="M92 214L99.8 214L99.8 236Q96 232 94 224Z" fill="${SADDLE2}" stroke="none"/>
            <path d="M82.2 212H99.8L99.9 217H82Z" fill="${SADDLE2}" stroke-width="1"/><path d="M84 214.6h2M88 214.6h2M92 214.6h2M96 214.6h2" stroke="${BLUSH}" stroke-width=".8"/>
            <path d="M84.6 219.6L97.4 224M97.4 219.6L84.6 224M84.6 225L97.4 229.4M97.4 225L84.6 229.4" stroke="${BRICK}" stroke-width="1.3"/>
            <circle cx="84.6" cy="219.6" r=".9" fill="${GOLD}" stroke="none"/><circle cx="97.4" cy="219.6" r=".9" fill="${GOLD}" stroke="none"/><circle cx="84.6" cy="225" r=".9" fill="${GOLD}" stroke="none"/><circle cx="97.4" cy="225" r=".9" fill="${GOLD}" stroke="none"/>
            <path d="M81 245Q91 248.4 102 245" stroke="#4a3426" stroke-width="1.8"/><path d="M83 239.4Q91 242 100 239.4" stroke="${SADDLE3}" stroke-width=".9"/>`;
          return G(boot + mirror(boot));
        })()
      },
      { // długi haftowany szal za ramionami
        id: "slow-shawl", slot: "back", name: "Haftowany szal",
        svg: G(`<path d="M84 68Q100 62 116 68L140 90Q150 140 142 184L134 178L124 192L116 180L106 194L100 184L94 194L84 180L76 192L66 178L58 184Q50 140 60 90Z" fill="${PLUM}"/>
          <path d="M60 90Q50 140 58 184L66 178L76 192L84 180L82 150Q76 120 74 100Z" fill="${PLUM3}" stroke="none"/>
          <path d="M140 90Q150 140 142 184L134 178L124 192L116 180L118 150Q124 120 126 100Z" fill="${PLUM2}" stroke="none"/>
          <path d="M62.4 94Q53 140 60.4 180M137.6 94Q147 140 139.6 180" stroke="${BRICK}" stroke-width="3.6" stroke-linecap="butt"/>
          <path d="M60 94Q51.4 140 58.6 180M140 94Q148.6 140 141.4 180M64.8 94Q54.6 140 62.2 180M135.2 94Q145.4 140 137.8 180" stroke="${GOLD}" stroke-width=".7"/>
          ${flower(57, 122, 3.6, CREAM, GOLD)}${flower(55.6, 146, 3.6, ROSE, GOLD)}${flower(58.4, 168, 3.4, CREAM, GOLD)}${flower(143, 122, 3.6, ROSE, GOLD)}${flower(144.4, 146, 3.6, CREAM, GOLD)}${flower(141.6, 168, 3.4, ROSE, GOLD)}
          <path d="M66 178L76 192L84 180L94 194L100 184L106 194L116 180L124 192L134 178" stroke="${BRICK}" stroke-width="1.4"/>
          <path d="M70 184v6M80 186v6M90 188v6M110 188v6M120 186v6M130 184v6" stroke="${GOLD}" stroke-width=".9"/>`)
      },
      { // bukiet polnych kwiatów i kłosów w prawej pięści; HAND = (138,124)
        id: "slow-bouquet", slot: "hand", name: "Bukiet polnych kwiatów",
        svg: G(`<path d="M139 126L152 70M139 126L162 82M139 126L140 66M139 126L170 100M139 126L148 94" stroke="#1f1b2e" stroke-width="3.4"/>
          <path d="M139 126L152 70M139 126L162 82M139 126L140 66M139 126L170 100M139 126L148 94" stroke="${FOREST3}" stroke-width="1.8"/>
          <path d="M152 70L148 60M152 70L157 61M152 70L152 56M162 82L170 77M162 82L169 85" stroke="${GOLD2}" stroke-width="1"/>
          <g fill="${GOLD}" stroke-width=".9"><ellipse cx="149" cy="64" rx="2" ry="4" transform="rotate(-18 149 64)"/><ellipse cx="156" cy="65" rx="2" ry="4" transform="rotate(18 156 65)"/><ellipse cx="152" cy="60" rx="2" ry="4.2"/><ellipse cx="151" cy="70" rx="1.9" ry="3.6" transform="rotate(-8 151 70)"/>
          <ellipse cx="167" cy="79" rx="2" ry="4" transform="rotate(62 167 79)"/><ellipse cx="168" cy="84" rx="2" ry="3.8" transform="rotate(110 168 84)"/></g>
          ${flower(140, 66, 5.4, CREAM, GOLD)}${flower(148, 94, 4.6, ROSE, GOLD)}${flower(170, 100, 4.6, DENIM, CREAM)}${flower(158, 92, 3.6, BLUSH, GOLD)}
          <path d="M141 112l6-6M146 102l-4-3" stroke="${FOREST3}" stroke-width="1.2"/>
          <path d="M133.4 113L146 119.4L145 123.4L132.4 118.4Z" fill="${BRICK}"/><path d="M132.4 118.4L128 126.6L131.4 127L134.8 121Z" fill="${BRICK2}"/><path d="M146 119.4L151 126L147.4 127.4L144 122.6Z" fill="${BRICK}"/>
          ${FIST}`)
      }
    ]
  });

  // ===================================================================================== 2. PILOTKA
  Avatar.add("junior", {
    id: "pilotka",
    name: "Pilotka",
    pieces: [
      { // skórzana kurtka z futrzanym kołnierzem i naszywkami
        id: "pil-jacket", slot: "top", name: "Skórzana kurtka lotnicza",
        svg: G(`${tube(ARM_L, 11.6, SADDLE)}${tube(ARM_R, 11.6, SADDLE)}
          <path d="M77.4 96Q75.4 108 75.2 116M126.4 98Q128.6 108 130 114" stroke="${SADDLE3}" stroke-width="2" opacity=".85"/>
          <path d="${CUFF_L}" stroke="#1f1b2e" stroke-width="12.4" stroke-linecap="butt"/><path d="${CUFF_L}" stroke="#4a3a2e" stroke-width="10.2" stroke-linecap="butt"/>
          <path d="${CUFF_R}" stroke="#1f1b2e" stroke-width="12.4" stroke-linecap="butt"/><path d="${CUFF_R}" stroke="#4a3a2e" stroke-width="10.2" stroke-linecap="butt"/>
          <path d="M70.6 121.6L74.4 123M70 124.6L73.6 126M131 117.4L133.6 120M133 119.4L136 122.2" stroke="#2c211a" stroke-width=".8"/>
          <path d="M80 77Q100 84 120 77L121.5 100Q119 118 122 138Q100 144 78 138Q81 118 78.5 100Z" fill="${SADDLE}"/>
          <path d="M111 84L121 78L121.5 100Q119 118 122 138Q115 140 108 141Q113 112 111 84Z" fill="${SADDLE2}" stroke="none"/>
          <path d="M84 96Q90 108 88 128M92 92Q97 106 95 124" stroke="${SADDLE3}" stroke-width="1.4" opacity=".8"/>
          <path d="M78.4 128Q100 135 121.6 128L122 138Q100 144 78 138Z" fill="#4a3a2e"/><path d="M80 131.6Q100 137.6 120 131.6" stroke="#6b5444" stroke-width=".9"/>
          <path d="M100 88V140" stroke="${GOLD2}" stroke-width="2.2"/><path d="M100 90V139" stroke="#1f1b2e" stroke-width=".6" stroke-dasharray="1.2 1.6"/><rect x="98.4" y="95" width="3.2" height="4.4" rx="1" fill="${GOLD}" stroke-width=".7"/>
          <path d="M84 112h9l-.8 9h-7.6zM107 112h9l-.8 9h-7.6z" fill="${SADDLE2}" stroke-width="1"/><path d="M84.6 114h7.8M107.6 114h7.8" stroke="${SADDLE3}" stroke-width=".8"/>
          <circle cx="90" cy="98" r="5.4" fill="${TEAL}" stroke-width="1"/><circle cx="90" cy="98" r="3.6" fill="${INDIGO}" stroke="${GOLD}" stroke-width=".7"/><path d="M85.6 98.4L90 95.6L94.4 98.4L90 97.4Z" fill="${GOLD}" stroke="none"/><path d="M90 98.6v2.6" stroke="${GOLD}" stroke-width=".9"/>
          <path d="M124.4 86.4L129.6 88.4L128.4 94.4L123 92.6Z" fill="${BRICK}" stroke-width=".9" /><path d="M124.6 89.6l4 1.2" stroke="${CREAM}" stroke-width=".7"/>
          <path d="M104 100h8" stroke="${CREAM}" stroke-width=".8" opacity="0"/>
          <path d="M86 71Q100 78 114 71L128 78Q134 86 126 90Q124 98 113 92Q106 98 100 94Q94 98 87 92Q76 98 74 90Q66 86 72 78Z" fill="${CREAM2}"/>
          <path d="M72 78Q66 86 74 90Q76 98 87 92Q94 98 100 94Q106 98 113 92Q124 98 126 90Q134 86 128 78" stroke="#1f1b2e" stroke-width="1.2"/>
          <path d="M80 84l2 3.4M86 88l1 3.6M94 90.6l.4 3M106 90.6l-.4 3M114 88l-1 3.6M120 84l-2 3.4M76 80l-1.6 2.6M124 80l1.6 2.6" stroke="#cfc3a6" stroke-width="1"/>
          <path d="M91 67L100 75L109 67L111 74Q100 82 89 74Z" fill="#3a2a22" stroke-width="1.1"/>`)
      },
      { // czapka pilotki: skóra, nauszniki z futerkiem, gogle na czole
        id: "pil-cap", slot: "hat", name: "Skórzana czapka z goglami",
        svg: G(`<path d="M75.4 38Q71 16 100 15Q129 16 124.6 38Q122 31 114 30Q100 26 86 30Q78 31 75.4 38Z" fill="${SADDLE}"/>
          <path d="M100 15Q112 16 117 22Q120 28 124.6 38Q122 31 114 30L110 27Q112 20 100 15Z" fill="${SADDLE2}" stroke="none"/>
          <path d="M100 15L100 27M89 17Q86 22 86 29M111 17Q114 22 114 29" stroke="${SADDLE2}" stroke-width="1"/>
          <path d="M76 36Q71 46 74 58Q77 64 83 60Q86 52 84 38Z" fill="${SADDLE}"/>
          <path d="M124 36Q129 46 126 58Q123 64 117 60Q114 52 116 38Z" fill="${SADDLE}"/>
          <path d="M74 56Q76 63 83 60L84 55Q79 58 74 56Z" fill="${CREAM2}"/><path d="M126 56Q124 63 117 60L116 55Q121 58 126 56Z" fill="${CREAM2}"/>
          <path d="M74.6 57.6l1 2.2M77 60l.4 2M79.4 61l-.2 -2M117 60l.4-2M120.6 61l.2-2M123.4 57.8l-1 2.2" stroke="#cfc3a6" stroke-width=".8"/>
          <path d="M75 29Q100 20 125 29L125.4 33Q100 24 74.6 33Z" fill="#4a3a2e"/>
          <path d="M75 29Q100 20 125 29" stroke="#6b5444" stroke-width=".8"/>
          <circle cx="90.6" cy="25.4" r="7.6" fill="${GOLD2}"/><circle cx="109.4" cy="25.4" r="7.6" fill="${GOLD2}"/>
          <circle cx="90.6" cy="25.4" r="5.4" fill="#8fc2c4" stroke-width="1"/><circle cx="109.4" cy="25.4" r="5.4" fill="#8fc2c4" stroke-width="1"/>
          <path d="M87 27Q89 22.4 94 23.4Q92 28.4 87 27Z" fill="${TEAL}" stroke="none" opacity=".8"/><path d="M106 27Q108 22.4 113 23.4Q111 28.4 106 27Z" fill="${TEAL}" stroke="none" opacity=".8"/>
          <path d="M88 22.6Q90 21 92.4 21.6M107 22.6Q109 21 111.4 21.6" stroke="#ffffff" stroke-width="1" opacity=".9"/>
          <path d="M98.2 25.4h3.6" stroke="${GOLD2}" stroke-width="2.4"/>`)
      },
      { // spodnie lotnicze z wysokim stanem
        id: "pil-trousers", slot: "legs", name: "Spodnie lotnicze",
        svg: G(`<path d="M83 114H117Q121 130 121 146Q119.4 184 118.6 218H101.6Q101 190 100 158Q99 190 98.4 218H81.4Q80.6 184 79 146Q79 130 83 114Z" fill="#6e6a4c"/>
          <path d="M100 158Q101 190 101.6 218H118.6Q119.4 184 121 146Q121 130 117 114H112Q114 138 109 150Q104 154 100 158Z" fill="#58553b" stroke="none"/>
          <path d="M84 118Q80.6 146 82 216M116 118Q119.6 146 118 216" stroke="#85805d" stroke-width="1" opacity=".7"/>
          <path d="M83 112.6H117L117.4 120Q100 124 82.6 120Z" fill="${SADDLE2}"/><rect x="95.4" y="114" width="9.2" height="6.2" rx="1.2" fill="${GOLD}" stroke-width="1"/><rect x="98" y="116" width="4" height="2.4" rx=".6" stroke-width=".7"/>
          <path d="M86.4 138h9l-.8 12h-7.4zM104.6 138h9l-.8 12h-7.4z" fill="#58553b" stroke-width="1"/><path d="M87 140h7.6M105.2 140h7.6" stroke="#85805d" stroke-width=".8"/>
          <path d="M83 166h12v10h-12zM105 166h12v10h-12z" fill="#7a7656" stroke-width="1"/><circle cx="89" cy="171" r="1.2" fill="${GOLD}" stroke-width=".6"/><circle cx="111" cy="171" r="1.2" fill="${GOLD}" stroke-width=".6"/>
          <path d="M82 208Q90 211 98 208M102 208Q110 211 118 208" stroke="#58553b" stroke-width="1.2"/>`)
      },
      { // sznurowane buty
        id: "pil-boots", slot: "feet", name: "Sznurowane buty",
        svg: (() => {
          const boot = `<path d="M81.4 207H100L100.2 236Q105 238 103.4 244Q102.2 248 95 248H86Q79.4 248 80 242Q80.8 238 83.4 236Z" fill="${SADDLE2}"/>
            <path d="M92 209H100L100.2 236Q96 232 94 222Z" fill="#4a3a2e" stroke="none"/>
            <path d="M80.8 237Q91 233 102.4 237.6Q104.4 243 102.4 245Q95 247 86 247Q80 246.4 80 242Q79.8 239.4 80.8 237Z" fill="${SADDLE}" stroke="none"/>
            <path d="M81 237Q91 233.6 102.4 237.8" stroke="#1f1b2e" stroke-width="1"/>
            <path d="M85.2 211.4L96.6 216.4M96.6 211.4L85.2 216.4M85.2 217.4L96.6 222.4M96.6 217.4L85.2 222.4M85.2 223.4L96.6 228.4M96.6 223.4L85.2 228.4" stroke="#e6dfcf" stroke-width="1.2"/>
            <circle cx="85" cy="211.4" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="96.8" cy="211.4" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="85" cy="217.4" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="96.8" cy="217.4" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="85" cy="223.4" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="96.8" cy="223.4" r="1.1" fill="${GOLD}" stroke-width=".6"/>
            <path d="M80.4 245Q91 248.6 102.6 245" stroke="#2c211a" stroke-width="2"/><path d="M82.4 207.6Q91 210 99.8 207.6" stroke="${SADDLE3}" stroke-width="1"/>`;
          return G(boot + mirror(boot));
        })()
      },
      { // plecak z paczką spadochronową + zrolowany koc
        id: "pil-pack", slot: "back", name: "Plecak ze spadochronem",
        svg: G(`<path d="M64 80Q64 74 70 74H130Q136 74 136 80V88Q136 94 130 94H70Q64 94 64 88Z" fill="${SADDLE2}"/>
          <path d="M64 88Q64 94 70 94H130Q136 94 136 88V84Q100 90 64 84Z" fill="#4a3a2e" stroke="none"/>
          <path d="M72 74V94M128 74V94" stroke="${SADDLE3}" stroke-width="1.6"/><path d="M66 80Q100 84 134 80" stroke="#4a3a2e" stroke-width=".9" opacity=".8"/>
          <path d="M66 92Q62 120 64 152Q66 164 78 166H122Q134 164 136 152Q138 120 134 92Z" fill="#7c7556"/>
          <path d="M134 92Q138 120 136 152Q134 164 122 166H112Q126 150 128 124Q130 104 124 92Z" fill="#5d5840" stroke="none"/>
          <path d="M66 112H134M66 138H134" stroke="${SADDLE2}" stroke-width="4" stroke-linecap="butt"/><path d="M66 112H134M66 138H134" stroke="#1f1b2e" stroke-width=".7" stroke-dasharray="1.4 1.6"/>
          <rect x="60" y="120" width="12" height="26" rx="3" fill="#6e6a4c" stroke-width="1.1"/><rect x="128" y="120" width="12" height="26" rx="3" fill="#58553b" stroke-width="1.1"/>
          <rect x="62" y="130" width="8" height="4" rx="1" fill="${GOLD}" stroke-width=".7"/><rect x="130" y="130" width="8" height="4" rx="1" fill="${GOLD}" stroke-width=".7"/>
          <path d="M78 152h44" stroke="${BRICK}" stroke-width="2.4"/>`)
      },
      { // mosiężny kompas w prawej pięści; HAND = (138,124)
        id: "pil-compass", slot: "hand", name: "Mosiężny kompas",
        svg: G(`<path d="M141 109Q143 100 146 98" stroke="${GOLD2}" stroke-width="1.8"/><path d="M143 112Q152 100 150 90" stroke="${GOLD2}" stroke-width="1.1" stroke-dasharray="2 1.4"/>
          <circle cx="147" cy="98" r="14" fill="${GOLD}"/><circle cx="147" cy="98" r="14" stroke="${GOLD2}" stroke-width="2.2" transform="rotate(0)"/>
          <path d="M135 92Q142 82 156 84" stroke="#f1d58a" stroke-width="1.6"/>
          <circle cx="147" cy="98" r="10.6" fill="${CREAM}" stroke-width="1.1"/>
          <circle cx="147" cy="98" r="8" stroke="#cfc3a6" stroke-width=".6"/>
          <path d="M147 88.6v2.4M147 105v2.4M137.6 98h2.4M154 98h2.4" stroke="#1f1b2e" stroke-width=".9"/>
          <path d="M147 98L151.4 91.4L149.4 98Z" fill="${BRICK}" stroke-width=".8"/><path d="M147 98L142.6 104.6L144.6 98Z" fill="${INDIGO}" stroke-width=".8"/><circle cx="147" cy="98" r="1.1" fill="${GOLD}" stroke-width=".5"/>
          <rect x="144.6" y="81" width="4.8" height="4.4" rx="1" fill="${GOLD}" stroke-width="1"/><circle cx="147" cy="79" r="2.4" stroke-width="1.1"/>
          ${FIST}`)
      }
    ]
  });

  // ===================================================================================== 3. STREETWEAR
  Avatar.add("junior", {
    id: "streetwear",
    name: "Miejski streetwear",
    pieces: [
      { // oversize bluza z kapturem i grafiką
        id: "street-hoodie", slot: "top", name: "Oversize bluza",
        svg: G(`${tube("M80 78Q72 100 71.4 114Q71 122 70.6 128", 13.4, PLUM)}${tube("M120 78Q128 100 129 112Q131 120 135.6 124", 13.4, PLUM)}
          <path d="M71.6 100Q72.6 110 71.6 120M128 100Q128 108 130 116" stroke="${PLUM2}" stroke-width="2" opacity=".8"/>
          <path d="M70.8 122L70.4 129" stroke="#1f1b2e" stroke-width="12.2" stroke-linecap="butt"/><path d="M70.8 122L70.4 129" stroke="${PLUM2}" stroke-width="10" stroke-linecap="butt"/>
          <path d="M131.8 119.2L136.6 124.6" stroke="#1f1b2e" stroke-width="12.2" stroke-linecap="butt"/><path d="M131.8 119.2L136.6 124.6" stroke="${PLUM2}" stroke-width="10" stroke-linecap="butt"/>
          <path d="M69.4 123.4v4M72 123.4v4.6M133 120.6l2.6 3M135 118.6l2.6 3.4" stroke="#241b32" stroke-width=".8"/>
          <path d="M79 77Q100 84 121 77L127 92L128.4 138Q100 146 71.6 138L73 92Z" fill="${PLUM}"/>
          <path d="M111 84L121 77L127 92L128.4 138Q118 141 108 142Q113 112 111 84Z" fill="${PLUM2}" stroke="none"/>
          <path d="M72 130Q100 139 128 130L128.4 140Q100 148.4 71.6 140Z" fill="${PLUM2}"/><path d="M74 134Q100 142.6 126 134" stroke="${PLUM3}" stroke-width=".8"/>
          <path d="M84 118L116 118L120 134Q100 138 80 134Z" fill="${PLUM3}" stroke-width="1.1"/><path d="M88 120Q82 128 82 133M112 120Q118 128 118 133" stroke="${PLUM2}" stroke-width=".9"/>
          <circle cx="100" cy="106" r="8" fill="${GOLD}" stroke-width="1.1"/><path d="M100 98A8 8 0 0 1 100 114A5 5 0 0 0 100 98Z" fill="${CREAM}" stroke="none"/><circle cx="100" cy="106" r="8" stroke-width="1.1"/>
                    <path d="M92 116.4H108" stroke="${CREAM}" stroke-width="1.5"/>
          <path d="M82 92l3 -3M115 90l3 3" stroke="${CREAM}" stroke-width="1.2" opacity=".9"/>
          <path d="M83 71Q86 64 94 66Q100 74 106 66Q114 64 117 71Q124 82 112 85Q100 90 88 85Q76 82 83 71Z" fill="${PLUM}"/>
          <path d="M94 66Q100 74 106 66Q108 69 105 72Q100 78 95 72Q92 69 94 66Z" fill="${PLUM2}" stroke-width="1"/>
          <path d="M84 74Q92 80 100 83Q108 80 116 74" stroke="${PLUM3}" stroke-width=".9"/>
          <path d="M95.4 78.6L94.4 94M104.6 78.6L105.6 94" stroke="${CREAM}" stroke-width="1.3"/><circle cx="94.4" cy="95.4" r="1.4" fill="${GOLD}" stroke-width=".7"/><circle cx="105.6" cy="95.4" r="1.4" fill="${GOLD}" stroke-width=".7"/>`)
      },
      { // beanie z przypinką
        id: "street-beanie", slot: "hat", name: "Czapka beanie z przypinką",
        svg: G(`<path d="M74.4 34Q69 11 98 11Q106 8 116 12Q130 20 125.6 34Z" fill="${GOLD}"/>
          <path d="M112 12Q130 20 125.6 34L116 34Q121 24 112 12Z" fill="${GOLD2}" stroke="none"/>
          <path d="M82 31Q80 20 90 14M92 31Q91 19 98 12.6M102 31Q102 19 106 12M112 31Q113 21 112 14" stroke="${GOLD2}" stroke-width=".9"/>
          <path d="M73 32Q100 41 127 32L128 41Q100 50 72 41Z" fill="#e8bf68"/>
          <path d="M73 32Q100 41 127 32L128 41Q100 50 72 41Z" fill="none"/>
          <path d="M72.4 37Q100 46 127.6 37" stroke="${GOLD2}" stroke-width=".9"/>
          <path d="M75 34.6l.4 5.2M81 36.6l.4 5.4M87 38l.2 5.4M93 39l0 5.4M99 39.4l0 5.4M105 39.2l0 5.4M111 38.4l0 5.4M117 37.4l-.2 5.4M123 36l-.4 5" stroke="${GOLD2}" stroke-width=".8"/>
          <circle cx="114" cy="38" r="3.6" fill="${TEAL}" stroke-width="1"/><path d="M114 35.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="${CREAM}" stroke="none"/>
          <path d="M80 15Q86 12 92 12.6" stroke="#f1d58a" stroke-width="1.2" opacity=".8"/>`)
      },
      { // legginsy + spodenki bojówki
        id: "street-cargo", slot: "legs", name: "Bojówki na legginsach",
        svg: G(`<path d="M80.4 146C80.4 172 82.4 188 84.4 204C85.4 216 85.4 226 84.4 234.4L98.4 234.4C98.4 226 99 214 100 202C101 184 100.6 168 100.4 148Z" fill="#2b2a44"/>
          <path d="M119.6 146C119.6 172 117.6 188 115.6 204C114.6 216 114.6 226 115.6 234.4L101.6 234.4C101.6 226 101 214 100 202C99 184 99.4 168 99.6 148Z" fill="#2b2a44"/>
          <path d="M89 176Q88.6 196 90 214M110 176Q111 196 110 214" stroke="#40405f" stroke-width="1.4" opacity=".9"/><path d="M96.4 160C97 182 96.6 200 95.4 216" stroke="#1d1c32" stroke-width="2" opacity=".8"/>
          <path d="M84 114H116L128.6 168Q114 174.6 100.8 170L100 150L99.2 170Q86 174.6 71.4 168Z" fill="#7d7658"/>
          <path d="M101 150L100.8 170Q114 174.6 128.6 168L116 114H108Q112 138 105 148Z" fill="#665f45" stroke="none"/>
          <path d="M84 114H116L117 122Q100 127 83 122Z" fill="#665f45"/><path d="M83.4 118Q100 123 116.6 118" stroke="#1f1b2e" stroke-width=".8" stroke-dasharray="1.4 1.6"/>
          <path d="M72.4 140H86L87.4 160H74.2Z" fill="#8d8666" stroke-width="1.1"/><path d="M127.6 140H114L112.6 160H125.8Z" fill="#716a4e" stroke-width="1.1"/>
          <path d="M72.8 144.4H86.4M127.2 144.4H113.6" stroke="#665f45" stroke-width="1"/><circle cx="79.6" cy="144.6" r="1.1" fill="${GOLD}" stroke-width=".6"/><circle cx="120.4" cy="144.6" r="1.1" fill="${GOLD}" stroke-width=".6"/>
          <path d="M71.4 164Q86 170.6 99.4 166M100.6 166Q114 170.6 128.6 164" stroke="#665f45" stroke-width="1.2"/><circle cx="100" cy="124" r="1.6" fill="${BRICK}" stroke-width=".7" opacity="0"/>`)
      },
      { // masywne sneakersy z kolorowymi sznurówkami
        id: "street-sneakers", slot: "feet", name: "Masywne sneakersy",
        svg: (() => {
          const shoe = `<path d="M81.2 221H100L100.6 234Q107.4 236.4 107.2 243Q107 248.6 100 248.6H84Q76.6 248.6 77 242Q77.6 236 81.6 234Z" fill="${CREAM}"/>
            <path d="M92 223L100 222L100.6 234Q107.4 236.4 107.2 243Q107 248.6 100 248.6H94Q99 238 92 223Z" fill="${CREAM2}" stroke="none"/>
            <path d="M81 233.6Q91 238 100.6 233.6Q107.4 236.4 107.2 243L98 243Q92 238.4 82 241Z" fill="${TEAL}" stroke-width="1"/>
            <path d="M80.8 221.4H100.2L100.4 227H80.8Z" fill="${INDIGO2}" stroke-width="1"/>
            <path d="M84.6 222.4Q90.6 226 96.8 222.4" stroke="${CREAM}" stroke-width=".9"/>
            <path d="M85 227.6L97 231.4M97 227.6L85 231.4" stroke="${GOLD}" stroke-width="1.3"/><circle cx="85" cy="227.6" r=".8" fill="${INDIGO}" stroke="none"/><circle cx="97" cy="227.6" r=".8" fill="${INDIGO}" stroke="none"/>
            <path d="M76.8 244.4Q92 249.8 107.4 244.4L107.2 248.4Q100 251 92 251Q82 251 77 248.4Z" fill="${CREAM}" stroke-width="1.1"/><path d="M77.6 246.8Q92 251.8 106.6 246.8" stroke="${BRICK}" stroke-width=".9"/>`;
          return G(shoe + mirror(shoe));
        })()
      },
      { // okulary przeciwsłoneczne (okrągłe, nisko na nosie)
        id: "street-shades", slot: "face", name: "Okrągłe okulary",
        svg: G(`<path d="M87 52L84.4 51.4Q81 51 79 49.4M113 52L115.6 51.4Q119 51 121 49.4" stroke="#1f1b2e" stroke-width="1.4"/>
          <circle cx="92.8" cy="53.2" r="5.9" fill="#3a3050" fill-opacity=".92" stroke="#1f1b2e" stroke-width="2.6"/><circle cx="107.2" cy="53.2" r="5.9" fill="#3a3050" fill-opacity=".92" stroke="#1f1b2e" stroke-width="2.6"/>
          <circle cx="92.8" cy="53.2" r="5.9" fill="none" stroke="${GOLD}" stroke-width="1.2"/><circle cx="107.2" cy="53.2" r="5.9" fill="none" stroke="${GOLD}" stroke-width="1.2"/>
          <path d="M98.6 51.6Q100 50.2 101.4 51.6" stroke="${GOLD}" stroke-width="1.6"/>
          <path d="M89.4 50.6Q90.8 48.8 93 48.6M103.8 50.6Q105.2 48.8 107.4 48.6" stroke="#ffffff" stroke-width="1.2" opacity=".75"/>
          <path d="M90.4 56.6Q92.8 58 95.4 56.8M104.6 56.8Q107.2 58 109.6 56.6" stroke="#7a6a96" stroke-width=".8"/>`)
      },
      { // kubek bubble tea w prawej pięści; HAND = (138,124)
        id: "street-tea", slot: "hand", name: "Bubble tea",
        svg: G(`<path d="M147 90L152 66" stroke="#1f1b2e" stroke-width="5.2"/><path d="M147 90L152 66" stroke="${ROSE}" stroke-width="3.2"/>
          <path d="M131.4 94L135 128Q136 131 140 131H147Q151 131 151.6 128L155 94Z" fill="#e9d6bd" fill-opacity=".92"/>
          <path d="M132.6 106L134.6 126Q135.4 129 138.4 129H148.6Q151 129 151.4 126L153.6 106Z" fill="#c4a07c"/>
          <path d="M132.6 106Q143 109.6 153.6 106L153.2 111Q143 114.6 133 111Z" fill="#d9b794" stroke="none"/>
          <path d="M143 106L142.6 129.4Q148.4 129.4 151 127.6L152.6 111Z" fill="#a98562" stroke="none"/>
          <g fill="#3a2a2e" stroke="none"><circle cx="137.4" cy="125.4" r="1.9"/><circle cx="141.4" cy="127.4" r="1.9"/><circle cx="145.6" cy="126.4" r="1.9"/><circle cx="149.4" cy="125.4" r="1.9"/><circle cx="139.4" cy="121.8" r="1.9"/><circle cx="143.6" cy="122.6" r="1.9"/><circle cx="147.6" cy="121.8" r="1.9"/><circle cx="141.4" cy="118.8" r="1.7"/><circle cx="146" cy="118.4" r="1.7"/></g>
          <path d="M136.2 108L137.6 123" stroke="#ffffff" stroke-width="1.2" opacity=".7"/>
          <path d="M131 94Q143 88 155.4 94L155 97.6Q143 92.4 131.4 97.6Z" fill="#f4f1ea"/>
          <path d="M140.4 98.8L141.6 112M151 98.6L149.6 112" stroke="${TEAL}" stroke-width="3.4" stroke-linecap="butt" opacity="0"/>
          <circle cx="143.4" cy="106.6" r="3.6" fill="${TEAL}" stroke-width=".8"/><path d="M141.8 106.6h3.2M143.4 105v3.2" stroke="${CREAM}" stroke-width=".8"/>
          <path d="M147 90L148.4 84" stroke="#1f1b2e" stroke-width=".8"/>
          ${FIST}`)
      }
    ]
  });

  // ===================================================================================== 4. MUNDUREK
  Avatar.add("junior", {
    id: "mundurek",
    name: "Szkolny mundurek",
    pieces: [
      { // bluzka marynarska z granatowym kołnierzem i czerwoną kokardą
        id: "mund-blouse", slot: "top", name: "Bluzka marynarska z kokardą",
        svg: G(`${tube(ARM_L, 10.8, CREAM)}${tube(ARM_R, 10.8, CREAM)}
          <path d="M75.6 96Q74 106 74 114M125 96Q127 104 129 112" stroke="${CREAM2}" stroke-width="2.2"/>
          <path d="${CUFF_L}" stroke="#1f1b2e" stroke-width="11.8" stroke-linecap="butt"/><path d="${CUFF_L}" stroke="${INDIGO}" stroke-width="9.6" stroke-linecap="butt"/>
          <path d="${CUFF_R}" stroke="#1f1b2e" stroke-width="11.8" stroke-linecap="butt"/><path d="${CUFF_R}" stroke="${INDIGO}" stroke-width="9.6" stroke-linecap="butt"/>
          <path d="M67.6 122.2L76.6 123.6M67.4 125.4L76.2 127M129.4 114.4L134.2 118.4M131.6 112.6L136.2 116.8" stroke="${CREAM}" stroke-width=".9"/>
          <path d="M80 77Q100 84 120 77L121.5 102Q118.5 114 122 130Q100 135 78 130Q81.5 114 78.5 102Z" fill="${CREAM}"/>
          <path d="M112 84L121 78L121.5 102Q119 114 122 130Q115 132 109 133Q113 108 112 84Z" fill="${CREAM2}" stroke="none"/>
          <path d="M85 70Q100 79 115 70L129.4 79Q131.4 90 126.6 97Q114 91 107 93L100 106L93 93Q86 91 73.4 97Q68.6 90 70.6 79Z" fill="${INDIGO}"/>
          <path d="M107 93Q114 91 126.6 97Q131.4 90 129.4 79L115 70L112 80Q111 88 107 93Z" fill="${INDIGO3}" stroke="none"/>
          <path d="M72 83.4Q71.6 90 75 94.2Q85 90 93 91.6M128 83.4Q128.4 90 125 94.2Q115 90 107 91.6" stroke="${CREAM}" stroke-width="1.2"/>
          <path d="M72.8 87.6Q73 91.6 75.6 94.8M127.2 87.6Q127 91.6 124.4 94.8" stroke="${BRICK}" stroke-width=".9"/>
          <path d="M93 93L100 106L107 93L100 98Z" fill="${CREAM}" stroke="none"/>
          <path d="M100 98L91 94.4Q87.6 99 91 104L100 101Z" fill="${BRICK}"/><path d="M100 98L109 94.4Q112.4 99 109 104L100 101Z" fill="${BRICK}"/>
          <path d="M100 98L109 94.4Q112.4 99 109 104L100 101Z" fill="${BRICK2}" stroke="none" opacity=".7"/>
          <path d="M98 101L94.6 116L98.6 114.6L100 118.6L101.4 114.6L105.4 116L102 101Z" fill="${BRICK}"/>
          <rect x="97.6" y="96.8" width="4.8" height="5" rx="1.6" fill="${BRICK2}" stroke-width="1"/>
          <path d="M86 128Q100 133 114 128" stroke="${CREAM2}" stroke-width=".8"/>`)
      },
      { // plisowana granatowa spódnica
        id: "mund-skirt", slot: "legs", name: "Plisowana spódnica",
        svg: G(`<path d="M86.4 116H113.6L130 168Q100 178 70 168Z" fill="${INDIGO}"/>
          <path d="M104 116H113.6L130 168Q119 172 108 173.6Q112 142 104 116Z" fill="${INDIGO3}" stroke="none"/>
          <path d="M93.6 118L86.4 170M99 118L98.4 172M105 118L105.6 172M110.4 118L116.6 170M88.6 118L76.4 168M111.4 118L123.6 168" stroke="${INDIGO3}" stroke-width="1.3"/>
          <path d="M91 118L82.4 170M101.6 118L102 172M108 118L111.6 171M96.6 118L92.4 171" stroke="${INDIGO2}" stroke-width=".8" opacity=".8"/>
          <path d="M70.6 164Q100 174 129.4 164L130 168Q100 178 70 168Z" fill="${INDIGO3}" stroke-width="1"/><path d="M71.4 166.4Q100 176.4 128.6 166.4" stroke="${BRICK}" stroke-width=".8"/>
          <path d="M85.6 114.4H114.4L113.6 121Q100 124.4 86.4 121Z" fill="${INDIGO3}"/><path d="M96 115.4h8v4.6h-8z" fill="${GOLD}" stroke-width=".8"/>`)
      },
      { // kokarda do włosów (z boku, przy prawej skroni)
        id: "mund-bow", slot: "hat", name: "Kokarda do włosów",
        svg: G(`<path d="M119 33Q121 43 118.6 51L123 52Q125 43 122.4 34Z" fill="${BRICK}"/>
          <path d="M121.4 33Q128 42 131.4 50L127 52.4Q123.6 44 119.6 34Z" fill="${BRICK2}"/>
          <path d="M120 27Q107 16 104.6 27Q105 38 120 30Z" fill="${BRICK}"/>
          <path d="M120 27Q133 16 135.6 27Q135 38 120 30Z" fill="${BRICK}"/>
          <path d="M120 27Q133 16 135.6 27Q135 38 120 30Z" fill="${BRICK2}" stroke="none" opacity=".55"/>
          <path d="M108.6 22.6Q112 21.4 115 23.4M126 22.4Q129 21.6 132 23.6" stroke="#d9786a" stroke-width="1.1"/>
          <path d="M107.6 27.6Q111 31 117 30M132.4 27.6Q129 31 123 30" stroke="${BRICK2}" stroke-width=".9"/>
          <rect x="116.8" y="24.6" width="6.4" height="7" rx="2.4" fill="${BRICK2}" stroke-width="1.1"/><path d="M118.4 26.4Q120 25.4 121.6 26.4" stroke="#d9786a" stroke-width=".8"/>`)
      },
      { // mokasyny + białe podkolanówki
        id: "mund-socks", slot: "feet", name: "Mokasyny i podkolanówki",
        svg: (() => {
          const sock = `<path d="M83.4 191C84 200 85.4 208 85.6 216C85.8 224 85.6 229 84.8 235L98.6 235C98.4 226 99 214 99.8 202C100.2 198 100.4 194 100.6 191Z" fill="${CREAM}"/>
            <path d="M99.8 202C100.2 198 100.4 194 100.6 191L95 191Q96 212 93.6 234L98.6 235C98.4 226 99 214 99.8 202Z" fill="${CREAM2}" stroke="none"/>
            <path d="M83.4 191L100.6 191L100.6 198L83.8 198Z" fill="${INDIGO}" stroke-width="1"/><path d="M83.6 194.4H100.6" stroke="${CREAM}" stroke-width=".9"/>
            <path d="M86 202.4V232M89.2 202.4V232M92.4 202.4V232" stroke="${CREAM2}" stroke-width=".7" opacity=".9"/>
            <path d="M83.2 233.4H99.4L100.2 241Q100.4 247.2 91.6 247.4Q82.6 247.2 82.8 241Z" fill="#3b2a2a"/>
            <path d="M83.4 233.4H99.2L99.4 237.8Q91 240.6 83 237.8Z" fill="#241a1c" stroke-width="1"/>
            <path d="M85.6 241.4Q91.6 244 97.6 241.4" stroke="#7a5a52" stroke-width="1.1"/>
            <path d="M87.4 235.6h8.4v2.6h-8.4z" fill="${BRICK}" stroke-width=".8"/><circle cx="91.6" cy="236.9" r="1.3" fill="${GOLD}" stroke-width=".6"/>
            <path d="M83.4 246Q91.6 248.8 99.8 246" stroke="#1f1b2e" stroke-width="1.6"/>`;
          return G(sock + mirror(sock));
        })()
      },
      { // szkolna teczka za plecami (widoczna po bokach i pod włosami)
        id: "mund-satchel", slot: "back", name: "Szkolna teczka",
        svg: G(`<path d="M65 78Q61 100 62 126" stroke="#1f1b2e" stroke-width="5.4"/><path d="M65 78Q61 100 62 126" stroke="${SADDLE2}" stroke-width="3.2"/>
          <path d="M135 78Q139 100 138 126" stroke="#1f1b2e" stroke-width="5.4"/><path d="M135 78Q139 100 138 126" stroke="${SADDLE2}" stroke-width="3.2"/>
          <path d="M66 112H134Q138 112 138 116V156Q138 164 130 164H70Q62 164 62 156V116Q62 112 66 112Z" fill="${SADDLE}"/>
          <path d="M122 112H134Q138 112 138 116V156Q138 164 130 164H112Q124 144 122 112Z" fill="${SADDLE2}" stroke="none"/>
          <path d="M62 128H138Q138 142 130 148H70Q62 142 62 128Z" fill="${SADDLE3}" stroke-width="1.1"/>
          <path d="M64 130Q100 140 136 130" stroke="${SADDLE2}" stroke-width=".9"/>
          <path d="M67 114H133M65 160H135" stroke="#4a3a2e" stroke-width=".9" stroke-dasharray="1.4 1.6"/>
          <rect x="72" y="140" width="9" height="11" rx="2" fill="${GOLD}" stroke-width="1"/><rect x="119" y="140" width="9" height="11" rx="2" fill="${GOLD}" stroke-width="1"/>
          <rect x="75" y="144" width="3" height="3.4" rx=".8" stroke-width=".7"/><rect x="122" y="144" width="3" height="3.4" rx=".8" stroke-width=".7"/>`)
      },
      { // stos książek w prawej ręce, oparty o biodro; HAND = (138,124)
        id: "mund-books", slot: "hand", name: "Stos książek",
        svg: G(`<path d="M123 118L158 114L159.6 124.4L124.4 128.6Z" fill="${FOREST}"/>
          <path d="M124.6 128.6L159.6 124.4L159.8 126.8L125 131Z" fill="${CREAM}" stroke-width="1"/><path d="M126 129.8l32-3.8" stroke="#cfc3a6" stroke-width=".7"/>
          <path d="M123 118L124.4 128.6L125 131L123.6 120Z" fill="${FOREST2}" stroke="none"/>
          <path d="M131 119.6L130.6 128.6M133 119.4L132.8 128" stroke="${GOLD}" stroke-width="1"/>
          <path d="M122 107.4L156 103L158 114L124 118.6Z" fill="${BRICK}"/>
          <path d="M124 118.6L158 114L158.2 116.2L124.4 120.8Z" fill="${CREAM}" stroke-width="1"/>
          <path d="M122 107.4L124 118.6L124.4 120.8L122.6 109Z" fill="${BRICK2}" stroke="none"/>
          <path d="M147 104.4L148.6 115.6M150 104L151.6 115.2" stroke="${GOLD}" stroke-width="1"/><path d="M128 109.6l12-1.6" stroke="#d9786a" stroke-width=".9"/>
          <path d="M124 96.6L154 92L156 103L122 107.4Z" fill="${INDIGO}"/>
          <path d="M122 107.4L156 103L156.2 105.2L122.4 109.6Z" fill="${CREAM}" stroke-width="1"/>
          <path d="M124 96.6L122 107.4L122.4 109.6L122.6 98Z" fill="${INDIGO3}" stroke="none"/>
          <path d="M130 98.4L131.4 106.2M133 98L134.2 105.8" stroke="${GOLD}" stroke-width="1"/><circle cx="142" cy="100.2" r="2.6" fill="${GOLD}" stroke-width=".8"/>
          <path d="M148 107.4L147 116L149.4 114.4L151.6 116.2L151.6 107Z" fill="${TEAL}" stroke-width=".9" transform="translate(1 1.4)" opacity="0"/>
          ${FIST}`)
      }
    ]
  });
})();
