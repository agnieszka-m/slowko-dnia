// Słówko dnia – ludzik i garderoba (zwykły skrypt, działa też z file://).
// Zależy od shared/core.js: store, today, info, addDays, esc, confetti, speak, sayBtn, reducedMotion.
"use strict";
/*
==================================================================================================
 JAK RYSOWAĆ UBRANKA (instrukcja dla autorów plików outfits-N.js)
==================================================================================================
 Plik outfits-N.js (w maluch/ albo junior/) wywołuje Avatar.add(app, kostium) dla 3 kostiumów:

   Avatar.add("junior", {
     id: "czarodziejka",                 // unikalny, bez spacji
     name: "Czarodziejka",               // po polsku
     pieces: [                           // DOKŁADNIE 6, kolejno Pn, Wt, Śr, Cz, Pt, Sb; każdy w INNYM slocie
       { id: "czar-hat", slot: "hat", name: "Spiczasty kapelusz", svg: `<path .../>` },
       ...
     ]
   });

 Dodanie pliku = jedna linia <script src="outfits-N.js"> w index.html (po ../shared/avatar.js)
 + jeden wpis w sw.js (FILES) + podbicie CACHE. Kolejność kostiumów = kolejność rejestracji
 (outfits-1, outfits-2, ...). Tydzień w roku -> kostium: (week - 153) mod liczba_kostiumów;
 kolejne obiegi dostają inny odcień (filter: hue-rotate) - rysuj więc w kolorach kostiumu, bez
 polegania na kolorze "skóry".

 "svg" = sam środek SVG: bez <svg>, bez id/gradientów/clipPath z id (id się dublują, gdy na stronie
 jest kilka ludzików), bez <style> i bez zewnętrznych odwołań. Kolory wpisane na stałe (fill="#..").
 Dozwolone: path, rect, circle, ellipse, polygon, line, g, transform.
 Układ współrzędnych: viewBox "0 0 200 260", postać na środku (x = 100), stopy przy y ~ 240.
 Konturem jest cienka ciemna linia (maluch: #4a3b32, stroke-width 2; junior: #1f1b2e,
 stroke-width 1.1..1.4), zaokrąglone końce (stroke-linecap/linejoin round).
 Warstwy rysujemy w KOLEJNOŚCI Z-ORDER (od tyłu do przodu):

   back  -> [CIAŁO / BAZA] -> legs -> feet -> top -> face -> hat -> hand

   back  tył: peleryna, skrzydła, plecak, ogon-przykrycie - rysowane ZA ciałem (widać tylko to, co wystaje)
   legs  spodnie / spódnica / rajstopy (zakrywa nogi i biodra; "top" zachodzi na nią)
   feet  buty / kozaki / skarpety
   top   koszulka / kurtka / zbroja / strój (korpus + rękawy zakrywające ręce)
   face  okulary, maska, wąsy, akcesoria oczu (nad twarzą, pod "hat")
   hat   czapka, kapelusz, hełm, uszy, spinki do włosów (nad wszystkim oprócz "hand")
   hand  przedmiot trzymany w ręce STOJĄCEJ PO PRAWEJ STRONIE OBRAZKA (lewa ręka postaci):
         różdżka, latarnia, książka, rakieta. Rysuj chwyt tak, by uchwyt kończył się w punkcie
         "hand" z tabeli, a na wierzchu narysuj palce/łapkę (jak w przykładzie), żeby wyglądało na trzymane.
         Przedmiot może wystawać nad głowę/obok, ale nie poza viewBox.

 Każdy element musi wyglądać dobrze też bez pozostałych (np. sama czapka na gołym ludziku).
 Elementy mogą wystawać poza kontur ciała (rękawy, peleryny), ale nie poza viewBox.
 Podgląd na siatce z kotwicami: Avatar.debugGrid("maluch") / Avatar.debugGrid("junior") -> SVG.

 --------------------------------------------------------------------------------------------------
 KOTWICE - MALUCH (wydra; proporcje "bamboo": duża głowa, krągłe ciało)
 --------------------------------------------------------------------------------------------------
   głowa:     środek (100,82), rx 43, ry 37 (x 57..143, y 45..119); czubek głowy y=45
   uszy:      środki (64,54) i (136,54), r 11 (czubki y=43)
   pyszczek:  środek (100,98), rx 25, ry 18; nos (100,90); oczy (81,78) i (119,78), r 4.5
   broda:     y ~ 118;   szyi nie ma (głowa nachodzi na korpus)
   ramiona:   barki (66,128) i (134,128); korpus: elipsa środek (100,160), rx 41, ry 52 (y 108..212)
   brzuch:    jasna łata (100,168), rx 27, ry 38
   talia:     y ~ 172 (x 62..138);  biodra: y ~ 205 (x 64..136)
   ręce:      lewa (z lewej obrazka) bark (64,130) -> łapka (55,181); prawa (z prawej) bark (136,130) -> łapka (145,181)
   HAND:      (147,181) - łapka po prawej stronie obrazka, tu kończy się uchwyt przedmiotu
   nogi:      pieńki x 68..94 oraz 106..132, y 205..234; kolana ~ y 220
   stopy:     elipsy (78,238) i (122,238), rx 18, ry 8; podeszwa y ~ 246; but zakrywa y 222..247
   ogon:      po lewej stronie obrazka, za ciałem: obszar x 24..96, y 190..250 (jest w bazie, nad warstwą "back")
   cień pod:  elipsa (100,244) rx 56
   hat:       pasuje na głowę: czubek y=45, szerokość 86, uszy wystają na y=43; hełm = okrąg środek (100,80) r 54
   face:      oczy y=78, pyszczek y 90..110, wąsy/okulary na y 78..100
   legs:      od bioder y 196 do kostek y 234;  top: korpus y 112..210 z rękawami do łapek (55,181)/(145,181)
   back:      za ciałem; tło widoczne po bokach korpusu (x < 59 oraz x > 141) i pod nim

 --------------------------------------------------------------------------------------------------
 KOTWICE - JUNIOR (dziewczyna w stylu manga, ok. 14 lat, ~5,4 głowy; postać zajmuje y 22..244)
 --------------------------------------------------------------------------------------------------
   włosy:     czubek y=22; grzywka/linia włosów y ~ 33; włosy sięgają bark/łopatki (y ~ 130), x 72..128
   głowa:     środek twarzy (100,52); twarz x 86..114 (szer. 28), podbródek y ~ 66
   oczy:      (93.5,52) i (106.5,52), szer. ~9; brwi y ~ 46; nos y ~ 57; usta y ~ 61
   szyja:     x 95..105, y 63..76
   barki:     (80,76) i (120,76); szerokość barków x 71..129
   talia:     y ~ 119 (x 88..112); dół koszulki y ~ 125; biodra y ~ 145 (x 83..117)
   spodenki:  kończą się y ~ 157;  kolana y ~ 194;  kostki y ~ 233;  podeszwy y ~ 244
   stopy:     lewa x 83..99, prawa x 101..117 (palce w dół)
   ręce:      lewa (z lewej obrazka) bark (80,76) -> łokieć (73,102) -> dłoń (70,137)
              prawa (z prawej obrazka) bark (120,76) -> łokieć (127,102) -> pięść (138,124)
   HAND:      (138,124) - pięść po prawej stronie obrazka; uchwyt wchodzi tu, przedmiot idzie w górę/na zewnątrz
   hat:       czubek głowy y=22, linia brwi/grzywki y ~ 33, obwód głowy na wysokości y=36: x 76..124.
              Do góry zostaje tylko ~22 jednostek: spiczaste kapelusze muszą być niskie lub zgięte.
   face:      okulary/maska na y 46..58, x 84..116
   top:       barki y ~ 74, dekolt (100,80), korpus do y ~ 125 (może dłuższy: kurtka/płaszcz do ~ 150);
              rękawy zakrywają ręce do łokcia lub nadgarstka
   legs:      od talii y ~ 118 do kostek; spódnica kończy się y 150..190
   feet:      buty zakrywają stopy y 225..245
   back:      za ciałem i za włosami; peleryna od barków y 74 w dół, szer. do x 55..145

 Kolory bazy junior: skóra #f1d3bd / cień #e3b99c, włosy #20202e / światło #3a3a52, kontur #1f1b2e,
 koszulka #f4f1ea, spodenki #2f3250, akcent turkus #3f8f94.
 Kolory bazy maluch: futro #b08d6a, brzuch #d9bf9e / #f4ecdf, kakao #6b4f3c, kontur #4a3b32.
==================================================================================================
*/
const Avatar = (function () {
  const SLOTS = ["back", "legs", "feet", "top", "face", "hat", "hand"];
  const VIEW = "0 0 200 260";
  const CYCLE = 8; // liczba strojów w pełnym obiegu (nie zmieniać po wydaniu)
  const START_WEEK = 153; // pierwszy tydzień z ubrankami (2026-12-07); stąd liczymy kostiumy i obiegi
  const BONUS = 6;        // indeks niedzielnej gwiazdki (bez rysunku)
  const NAMES = { maluch: "Wydra", junior: "Dziewczyna" };
  const mod = (a, n) => ((a % n) + n) % n;

  // ---------- bazy (rysowane tutaj) ----------
  const OTTER = `<g fill="none" stroke="#4a3b32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="100" cy="245" rx="58" ry="5" fill="#4a3b32" fill-opacity=".13" stroke="none"/>
<path d="M92 190C66 180 30 192 22 218C16 236 26 252 44 249C58 247 62 236 54 231C49 227 53 222 62 219C74 215 84 212 96 214Z" fill="#b08d6a"/><path d="M26 232Q30 246 44 245" stroke="#6b4f3c" stroke-width="3" stroke-linecap="round"/>
<path d="M28 214l7 3M33 224l7 0M44 202l5 5M58 196l3 6M46 238l5-3M60 224l4-2" stroke="#6b4f3c" stroke-width="1.5"/>
<path d="M70 204Q68 224 72 236H92Q95 222 94 204Z" fill="#b08d6a"/>
<path d="M106 204Q105 222 108 236H128Q132 224 130 204Z" fill="#b08d6a"/>
<ellipse cx="78" cy="238" rx="18" ry="8" fill="#6b4f3c"/><ellipse cx="122" cy="238" rx="18" ry="8" fill="#6b4f3c"/>
<path d="M64 240l0 3M72 242l0 3M80 243l0 3M120 243l0 3M128 242l0 3M136 240l0 3" stroke="#4a3b32" stroke-width="1.4"/>
<ellipse cx="100" cy="160" rx="41" ry="52" fill="#b08d6a"/>
<ellipse cx="100" cy="168" rx="27" ry="38" fill="#d9bf9e" stroke="none"/>
<ellipse cx="95" cy="158" rx="13" ry="21" fill="#f4ecdf" fill-opacity=".6" stroke="none"/>
<path d="M76 190l6 2M118 190l6-2M74 172l5 1M121 173l5-1" stroke="#b08d6a" stroke-width="1.4"/>
<ellipse cx="61" cy="156" rx="11" ry="26" fill="#b08d6a" transform="rotate(10 61 156)"/>
<ellipse cx="139" cy="156" rx="11" ry="26" fill="#b08d6a" transform="rotate(-10 139 156)"/>
<circle cx="55" cy="181" r="8.5" fill="#6b4f3c"/><circle cx="145" cy="181" r="8.5" fill="#6b4f3c"/>
<path d="M51 184l2-4M56 185l0-5M60 184l-2-4M140 184l2-4M145 185l0-5M150 184l-2-4" stroke="#4a3b32" stroke-width="1.2"/>
<circle cx="64" cy="54" r="11" fill="#b08d6a"/><circle cx="64" cy="55" r="5" fill="#d9bf9e" stroke="none"/>
<circle cx="136" cy="54" r="11" fill="#b08d6a"/><circle cx="136" cy="55" r="5" fill="#d9bf9e" stroke="none"/>
<ellipse cx="100" cy="82" rx="43" ry="37" fill="#b08d6a"/>
<g stroke="#6b4f3c" stroke-width="1.5"><path d="M92 48l1 6M100 46v6M108 48l-1 6M62 70l6 2M60 80l6 1M138 70l-6 2M140 80l-6 1M70 100l4-2M130 100l-4-2"/></g>
<ellipse cx="100" cy="99" rx="26" ry="18" fill="#d9bf9e" stroke="none"/>
<ellipse cx="100" cy="101" rx="18" ry="11" fill="#f4ecdf" stroke="none"/>
<path d="M100 95v4M93 101q7 6 14 0" stroke="#4a3b32"/>
<ellipse cx="100" cy="90" rx="6.5" ry="4.5" fill="#4a3b32" stroke="none"/>
<ellipse cx="98" cy="88.5" rx="2" ry="1.1" fill="#f4ecdf" fill-opacity=".7" stroke="none"/>
<circle cx="81" cy="78" r="4.6" fill="#4a3b32" stroke="none"/><circle cx="119" cy="78" r="4.6" fill="#4a3b32" stroke="none"/>
<circle cx="82.6" cy="76.3" r="1.5" fill="#fff" stroke="none"/><circle cx="120.6" cy="76.3" r="1.5" fill="#fff" stroke="none"/>
<circle cx="70" cy="93" r="5.5" fill="#e3b5a8" fill-opacity=".65" stroke="none"/><circle cx="130" cy="93" r="5.5" fill="#e3b5a8" fill-opacity=".65" stroke="none"/>
<g fill="#4a3b32" stroke="none"><circle cx="86" cy="98" r="1.3"/><circle cx="82" cy="102" r="1.3"/><circle cx="88" cy="104" r="1.3"/><circle cx="114" cy="98" r="1.3"/><circle cx="118" cy="102" r="1.3"/><circle cx="112" cy="104" r="1.3"/></g>
</g>`;

  const GIRL = `<g transform="translate(6.5 14.5) scale(.935)" fill="none" stroke="#1f1b2e" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">
<ellipse cx="100" cy="246" rx="30" ry="3.2" fill="#1f1b2e" fill-opacity=".16" stroke="none"/>
<path d="M100 7C84 7 76 18 76 32C76 48 72 58 71 72C70 90 66 106 70 124C76 130 84 128 88 120L112 120C116 128 124 130 130 124C134 106 130 90 129 72C128 58 124 48 124 32C124 18 116 7 100 7Z" fill="#20202e"/>
<path d="M73 78C72 94 70 108 72 120M127 78C128 94 130 108 128 120" stroke="#3a3a52" stroke-width="1.6" fill="none"/>
<path d="M80 68Q73 92 72 106Q71 116 69 124" stroke="#1f1b2e" stroke-width="9.6" fill="none"/><path d="M80 68Q73 92 72 106Q71 116 69 124" stroke="#f1d3bd" stroke-width="7.6" fill="none"/>
<path d="M82 74Q76 94 75 106" stroke="#e3b99c" stroke-width="2" fill="none"/>
<ellipse cx="68" cy="131" rx="4.4" ry="6.2" fill="#f1d3bd"/>
<path d="M120 68Q127 92 130 104Q134 112 138 116" stroke="#1f1b2e" stroke-width="9.6" fill="none"/><path d="M120 68Q127 92 130 104Q134 112 138 116" stroke="#f1d3bd" stroke-width="7.6" fill="none"/>
<path d="M118 74Q124 94 128 106" stroke="#e3b99c" stroke-width="2" fill="none"/>
<circle cx="141" cy="118" r="5.4" fill="#f1d3bd"/><path d="M139 116l4 0M139 119l4 0" stroke="#d4a487" stroke-width=".8"/>
<path d="M81 148C81 172 83 188 85 204C86 216 86 226 85 234L98 234C98 226 99 214 99.5 202C100.5 184 100 168 100 148Z" fill="#f1d3bd"/>
<path d="M119 148C119 172 117 188 115 204C114 216 114 226 115 234L102 234C102 226 101 214 100.5 202C99.5 184 100 168 100 148Z" fill="#f1d3bd"/>
<path d="M97 160C98 180 97 196 95 210M115 180C115 196 114 210 112 222M97 214C97 222 97 228 96 233M104 150C104 176 105 198 105 214" stroke="#e3b99c" stroke-width="2.2" fill="none"/>
<path d="M85 233L98 233L99 240Q97 245 90 245Q82 245 82.5 240Z" fill="#f1d3bd"/><path d="M115 233L102 233L101 240Q103 245 110 245Q118 245 117.5 240Z" fill="#f1d3bd"/>
<path d="M82 112L118 112L121 148Q112 153 101 152L100 134L99 152Q88 153 79 148Z" fill="#2f3250"/>
<path d="M84 126L84 146M116 126L116 146" stroke="#454a72" stroke-width="1.2" fill="none"/>
<path d="M94 50L94 66Q100 72 106 66L106 50Z" fill="#f1d3bd"/><path d="M94 58Q100 64 106 58L106 50L94 50Z" fill="#e3b99c" stroke="none"/>
<path d="M87 63Q94 69 100 69Q106 69 113 63L124 66L133 87L121 91L119 80Q115 100 118 119Q100 123 82 119Q85 100 81 80L79 91L67 87L76 66Z" fill="#f4f1ea"/>
<path d="M119 82Q115 100 118 119Q110 121 104 121.5L104 90Q112 88 119 82Z" fill="#d9d5cf" stroke="none"/>
<path d="M83 96Q92 101 97 110M105 103Q109 100 114 103" stroke="#d9d5cf" stroke-width="1.1" fill="none"/>
<path d="M86 28L86 42C86 49 92 55 100 56C108 55 114 49 114 42L114 28Z" fill="#f1d3bd"/>
<path d="M111 36L114 30L114 42C114 49 108 55 100 56C106 52 111 47 111 36Z" fill="#e3b99c" stroke="none"/>
<path d="M92 56Q100 62 108 56" stroke="#e3b99c" stroke-width="1" fill="none"/>
<ellipse cx="93" cy="41.2" rx="2.8" ry="3.4" fill="#3d6a78" stroke="none"/><ellipse cx="107" cy="41.2" rx="2.8" ry="3.4" fill="#3d6a78" stroke="none"/>
<ellipse cx="93.2" cy="41.8" rx="1.5" ry="2.2" fill="#14131f" stroke="none"/><ellipse cx="106.8" cy="41.8" rx="1.5" ry="2.2" fill="#14131f" stroke="none"/>
<path d="M93 44.6q.4 1.2 1.6.6M107 44.6q-.4 1.2-1.6.6" stroke="#8fc9cc" stroke-width=".6" fill="none"/>
<circle cx="94.2" cy="40.4" r="1" fill="#fff" stroke="none"/><circle cx="107.9" cy="40.4" r="1" fill="#fff" stroke="none"/>
<path d="M86.4 40.6L87.9 38.9Q92.6 36.4 97.8 38.9M113.6 40.6L112.1 38.9Q107.4 36.4 102.2 38.9" stroke="#14131f" stroke-width="1.35" fill="none"/>
<path d="M88.5 33.2Q93 31.2 97.6 33M102.4 33Q107 31.2 111.5 33.2" stroke="#2b2a3c" stroke-width=".85" fill="none"/>
<path d="M99.4 47Q100.6 48.6 101.8 47" stroke="#c99a84" stroke-width=".9" fill="none"/>
<path d="M97 51.2Q100 53 103 51.2" stroke="#b5655f" stroke-width="1.2" fill="none"/>
<ellipse cx="90" cy="48" rx="3.4" ry="1.8" fill="#e8908c" fill-opacity=".28" stroke="none"/><ellipse cx="110" cy="48" rx="3.4" ry="1.8" fill="#e8908c" fill-opacity=".28" stroke="none"/>
<path d="M76 34C76 18 90 7.5 100 7.5C112 7.5 124 18 124 34C124 40 123 45 122 52C121 42 118 35 112 30C104 28 94 29 88 35C84 39 80 46 78 54C77 47 76 40 76 34Z" fill="#20202e"/>
<path d="M88 35C94 24 108 22 120 28M86 38C92 30 100 27 108 27" stroke="#3a3a52" stroke-width="1.1" fill="none"/>
<path d="M80 14C86 9 94 8 100 8" stroke="#8fc9cc" stroke-width="1.1" opacity=".55" fill="none"/>
<path d="M77 30C76 48 73 62 74 78M78 36C78 54 75 66 76 82" stroke="#8fc9cc" stroke-width=".9" opacity=".45" fill="none"/>
<path d="M78 42C75 62 73 84 76 108L82 106C80 86 81 62 85 44Z" fill="#20202e"/>
<path d="M122 42C125 62 127 84 124 108L118 106C120 86 119 62 115 44Z" fill="#20202e"/>
<path d="M78 56C77 76 77 92 79 104M122 56C123 76 123 92 121 104" stroke="#3a3a52" stroke-width="1" fill="none"/>
</g>`;

  const BASE = { maluch: OTTER, junior: GIRL };

  // ---------- rejestr kostiumów ----------
  const COSTUMES = { maluch: [], junior: [] };
  const PIECES = { maluch: {}, junior: {} };
  function add(app, costume) {
    if (!COSTUMES[app]) { console.warn("Avatar.add: nieznana aplikacja", app); return; }
    const c = costume || {}, ps = c.pieces || [];
    if (!c.id || !c.name) console.warn("Avatar.add: brak id/name", c);
    if (ps.length !== 6) console.warn("Avatar.add: kostium " + c.id + " musi mieć 6 elementów, ma " + ps.length);
    const seen = {};
    ps.forEach((p, i) => {
      if (SLOTS.indexOf(p.slot) < 0) console.warn("Avatar.add: zły slot", c.id, p.id, p.slot);
      if (seen[p.slot]) console.warn("Avatar.add: dwa elementy w slocie " + p.slot + " w kostiumie " + c.id);
      seen[p.slot] = 1;
      p.idx = i; p.costume = c.id;
      PIECES[app][p.id] = p;
    });
    COSTUMES[app].push(c);
  }
  function costumeAt(app, week) {
    const list = COSTUMES[app] || [];
    if (!list.length) return null;
    // Stała długość cyklu (8 strojów), żeby dopisanie kolejnych plików nie przesunęło strojów z minionych tygodni.
    const rel = week - START_WEEK, n = CYCLE;
    return { costume: list[mod(rel, n) % list.length], cycle: Math.floor(rel / n) };
  }
  const hueOf = cycle => (cycle > 0 ? (cycle * 47) % 360 : 0);
  // element z tygodnia + indeks (6 = gwiazdka bez rysunku)
  function pieceAt(app, week, idx) {
    if (idx === BONUS) return { id: "bonus-star", name: "Złota gwiazdka", slot: "", idx: BONUS, bonus: true, svg: "" };
    const ca = costumeAt(app, week);
    if (!ca) return null;
    const p = ca.costume.pieces[idx];
    return p ? Object.assign({ hue: hueOf(ca.cycle), costumeName: ca.costume.name }, p) : null;
  }

  // ---------- pamięć ----------
  const KEY_W = app => app + ".wardrobe", KEY_WORN = app => app + ".worn";
  function wardrobe(app) {
    const c = store.get(KEY_W(app), {});
    return c && typeof c === "object" && !Array.isArray(c) ? c : {};
  }
  const got = (app, week) => Array.from(new Set((wardrobe(app)[week] || []).filter(i => Number.isInteger(i) && i >= 0 && i <= BONUS))).sort((a, b) => a - b);
  const count = (app, week) => got(app, week).filter(i => i < BONUS).length;
  const isComplete = (app, week) => count(app, week) === 6;
  function collection(app) {
    const all = wardrobe(app), out = {};
    Object.keys(all).forEach(w => { const g = got(app, +w); if (g.length) out[w] = g; });
    return out;
  }
  const bonusCount = app => Object.keys(collection(app)).filter(w => collection(app)[w].includes(BONUS)).length;
  function canEarn(date) {
    const t = info(today()), d = info(date);
    return d.days <= t.days && d.week >= t.week - 1;
  }
  // Ubrane elementy: { slot: "tydzień:indeks" } - tylko te, które naprawdę mamy.
  function wornRefs(app) {
    const w = store.get(KEY_WORN(app), {}), out = {};
    if (!w || typeof w !== "object") return out;
    SLOTS.forEach(slot => {
      const m = /^(-?\d+):(\d)$/.exec(w[slot] || "");
      if (!m) return;
      const week = +m[1], idx = +m[2], p = idx < BONUS ? pieceAt(app, week, idx) : null;
      if (p && p.slot === slot && got(app, week).includes(idx)) out[slot] = w[slot];
    });
    return out;
  }
  const worn = wornRefs;
  const keyOf = (week, idx) => week + ":" + idx;
  function award(app, date, opts) {
    if (!canEarn(date)) return { gained: false, status: "closed" };
    const { week, dow } = info(date), idx = dow, all = wardrobe(app), have = got(app, week);
    if (have.includes(idx)) return { gained: false, status: "have", week, idx, piece: pieceAt(app, week, idx) };
    have.push(idx);
    have.sort((a, b) => a - b);
    all[week] = have;
    store.set(KEY_W(app), all);
    const piece = pieceAt(app, week, idx);
    if (opts && opts.wear && piece && !piece.bonus) wear(app, week, idx, true);
    return { gained: true, status: "new", app, piece, week, idx, bonus: idx === BONUS, count: count(app, week), complete: idx < BONUS && isComplete(app, week) };
  }
  // element z danego dnia (jeśli już zdobyty)
  function dayPiece(app, date) {
    const { week, dow } = info(date);
    return got(app, week).includes(dow) ? pieceAt(app, week, dow) : null;
  }
  // Zakłada / zdejmuje (przełącznik). force = true: tylko zakłada.
  function wear(app, week, idx, force) {
    const p = idx < BONUS ? pieceAt(app, week, idx) : null;
    if (!p || !got(app, week).includes(idx)) return false;
    const w = wornRefs(app), k = keyOf(week, idx);
    if (w[p.slot] === k && !force) delete w[p.slot]; else w[p.slot] = k;
    store.set(KEY_WORN(app), w);
    return w[p.slot] === k;
  }
  function wearSet(app, week) {
    if (!isComplete(app, week)) return false;
    const w = wornRefs(app);
    for (let i = 0; i < 6; i++) { const p = pieceAt(app, week, i); if (p) w[p.slot] = keyOf(week, i); }
    store.set(KEY_WORN(app), w);
    return true;
  }
  function clearWorn(app) { store.set(KEY_WORN(app), {}); }
  const setWorn = (app, week) => [0, 1, 2, 3, 4, 5].every(i => { const p = pieceAt(app, week, i); return p && wornRefs(app)[p.slot] === keyOf(week, i); });

  // ---------- rysowanie ----------
  function starPath(cx, cy, R, r) {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R;
      d += (i ? "L" : "M") + (cx + rad * Math.cos(a)).toFixed(1) + " " + (cy + rad * Math.sin(a)).toFixed(1);
    }
    return d + "Z";
  }
  const STAR = `<g class="av-star"><path d="${starPath(30, 38, 15, 6.4)}" fill="#e8b93c" stroke="#7a5a12" stroke-width="1.6" stroke-linejoin="round"/><path d="${starPath(30, 38, 7.5, 3.2)}" fill="#fbe08a" stroke="none"/></g>`;
  // ref: "tydzień:indeks" | id elementu | { id, hue }
  function resolve(app, ref) {
    if (!ref) return null;
    if (typeof ref === "object" && ref.svg !== undefined) return ref;
    const m = typeof ref === "string" && /^(-?\d+):(\d)$/.exec(ref);
    if (m) return pieceAt(app, +m[1], +m[2]);
    const id = typeof ref === "string" ? ref : ref.id, p = PIECES[app] && PIECES[app][id];
    return p ? Object.assign({ hue: ref.hue || 0 }, p) : null;
  }
  const layer = p => `<g class="av-l av-l-${p.slot}" data-piece="${esc(p.id)}"${p.hue ? ` style="filter:hue-rotate(${p.hue}deg)"` : ""}>${p.svg}</g>`;
  function describe(app, ps) {
    const names = ps.map(p => p.name);
    return NAMES[app] + (names.length ? " ubrana w: " + names.join(", ") : " bez stroju");
  }
  // worn: { slot: id | "tydzień:indeks" | element }; opts: { star, view, decor, extra: {slot: element} }
  function render(app, wornMap, opts) {
    const o = opts || {}, w = wornMap || {}, ps = {};
    SLOTS.forEach(s => { const p = resolve(app, w[s]); if (p && p.slot === s) ps[s] = p; });
    const on = SLOTS.filter(s => ps[s]).map(s => ps[s]);
    const part = s => (ps[s] ? layer(ps[s]) : "");
    const label = o.label || describe(app, on) + (o.star ? ", ze złotą gwiazdką" : "");
    return `<svg class="av-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${o.view || VIEW}" ${o.decor ? 'aria-hidden="true"' : `role="img" aria-label="${esc(label)}"`} focusable="false">`
      + part("back") + `<g class="av-base">${BASE[app] || ""}</g>` + part("legs") + part("feet") + part("top") + part("face") + part("hat") + part("hand")
      + (o.star ? STAR : "") + "</svg>";
  }
  // Ludzik w tym, co ma teraz na sobie (ze zbiorów w pamięci).
  const baseSVG = (app, wornMap, opts) => render(app, wornMap || wornRefs(app), opts);
  const avatarNow = (app, opts) => render(app, wornRefs(app), Object.assign({ star: bonusCount(app) > 0 }, opts));

  // Miniatura samego elementu (bez ciała): viewBox dopasowuje fit() po wstawieniu do DOM.
  const CROP = { hat: "40 8 120 100", face: "60 40 80 70", top: "40 90 120 130", legs: "50 150 100 100", feet: "50 200 100 56", back: "30 70 140 150", hand: "110 90 80 120" };
  function thumb(app, p) {
    return `<svg class="av-th-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${CROP[p.slot] || VIEW}" aria-hidden="true" focusable="false" data-fit="1"><g${p.hue ? ` style="filter:hue-rotate(${p.hue}deg)"` : ""}>${p.svg}</g></svg>`;
  }
  function fit(root) {
    (root || document).querySelectorAll("svg[data-fit]").forEach(s => {
      try {
        const b = s.firstElementChild.getBBox();
        if (!(b.width > 2 && b.height > 2)) return;
        const side = Math.max(b.width, b.height) * 1.14, cx = b.x + b.width / 2, cy = b.y + b.height / 2;
        s.setAttribute("viewBox", `${(cx - side / 2).toFixed(1)} ${(cy - side / 2).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`);
        s.removeAttribute("data-fit");
      } catch (e) { /* ukryty element: zostaje domyślny kadr */ }
    });
  }
  const STAR_THUMB = `<svg class="av-th-svg" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="${starPath(20, 21, 17, 7.2)}" fill="#e8b93c" stroke="#7a5a12" stroke-width="1.8" stroke-linejoin="round"/><path d="${starPath(20, 21, 9, 3.8)}" fill="#fbe08a"/></svg>`;
  const pieceThumb = (app, p) => (p.bonus ? STAR_THUMB : thumb(app, p));

  // Podgląd: ludzik z założonym nowym elementem (do nagród).
  function preview(app, res, opts) {
    const w = Object.assign({}, wornRefs(app));
    if (res && res.piece && !res.piece.bonus) w[res.piece.slot] = keyOf(res.week, res.idx);
    return render(app, w, Object.assign({ star: bonusCount(app) > 0 || !!(res && res.bonus) }, opts));
  }

  // Siatka z kotwicami do rysowania (podgląd dla autorów).
  function debugGrid(app) {
    let g = "";
    for (let x = 0; x <= 200; x += 20) g += `<path d="M${x} 0V260" stroke="#c33" stroke-width=".3"/><text x="${x + 1}" y="7" font-size="5" fill="#c33">${x}</text>`;
    for (let y = 0; y <= 260; y += 20) g += `<path d="M0 ${y}H200" stroke="#33c" stroke-width=".3"/><text x="1" y="${y - 1}" font-size="5" fill="#33c">${y}</text>`;
    const a = app === "maluch" ? [[100, 82, "glowa"], [147, 181, "HAND"], [78, 238, "stopa"], [122, 238, "stopa"], [100, 45, "czubek"], [100, 118, "broda"], [100, 172, "talia"], [66, 128, "bark"], [134, 128, "bark"]]
      : [[100, 52, "twarz"], [138, 124, "HAND"], [100, 22, "czubek"], [100, 66, "broda"], [80, 76, "bark"], [120, 76, "bark"], [100, 119, "talia"], [100, 145, "biodra"], [100, 194, "kolana"], [92, 244, "stopa"], [108, 244, "stopa"]];
    g += a.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#e22"/><text x="${p[0] + 3}" y="${p[1] - 2}" font-size="5" fill="#e22">${p[2]}</text>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW}" width="600" height="780"><rect width="200" height="260" fill="#fff"/>${BASE[app]}${g}</svg>`;
  }

  // ---------- ekran postaci i garderoby ----------
  const label = (app, week) => { const c = costumeAt(app, week); return c ? c.costume.name : "Strój"; };
  function weekRange(week) {
    const a = new Date(2024, 0, 1 + week * 7), b = addDays(a, 6);
    const f = d => d.toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
    return f(a) + " – " + f(b);
  }
  function groupHTML(app, week, kid, w) {
    const ca = costumeAt(app, week);
    if (!ca) return "";
    const have = got(app, week), n = count(app, week), cplt = n === 6, allOn = cplt && setWorn(app, week);
    const tiles = ca.costume.pieces.map((p0, i) => {
      const p = pieceAt(app, week, i), k = keyOf(week, i);
      if (have.includes(i)) {
        const on = w[p.slot] === k;
        return `<li><button type="button" class="av-pc${on ? " on" : ""}" data-week="${week}" data-idx="${i}" aria-pressed="${on}" aria-label="${esc(p.name)}. ${on ? "Założone. Dotknij, żeby zdjąć." : "Dotknij, żeby założyć."}">
          <span class="av-th">${thumb(app, p)}</span><span class="av-nm">${esc(p.name)}</span>${on ? '<span class="av-on" aria-hidden="true">✓</span>' : ""}</button></li>`;
      }
      return `<li><div class="av-pc locked" role="img" aria-label="Jeszcze nie zdobyte (${["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"][i]})"><span class="av-th">${thumb(app, p)}<b aria-hidden="true">?</b></span><span class="av-nm" aria-hidden="true">${kid ? "" : esc(["Pn", "Wt", "Śr", "Cz", "Pt", "Sb"][i])}</span></div></li>`;
    });
    const star = have.includes(BONUS)
      ? `<li><div class="av-pc star" role="img" aria-label="Złota gwiazdka za niedzielny quiz"><span class="av-th">${STAR_THUMB}</span><span class="av-nm">${kid ? "" : "Gwiazdka"}</span></div></li>`
      : `<li><div class="av-pc locked star" role="img" aria-label="Złota gwiazdka czeka za niedzielny quiz"><span class="av-th">${STAR_THUMB}<b aria-hidden="true">?</b></span><span class="av-nm" aria-hidden="true">${kid ? "" : "Nd"}</span></div></li>`;
    return `<section class="av-group" aria-label="${esc(ca.costume.name)}: ${n} z 6">
      <h3 class="av-gh"><span>${esc(ca.costume.name)}</span><small>${kid ? "" : weekRange(week) + " · "}<b>${n}/6</b></small></h3>
      <ul class="av-grid">${tiles.join("")}${star}</ul>
      ${cplt ? `<button type="button" class="${kid ? "primary secondary" : "primary"} av-set" data-week="${week}"${allOn ? " disabled" : ""}>${allOn ? "✓ Strój założony" : "👗 Załóż cały strój"}</button>` : ""}
    </section>`;
  }
  function weeksShown(app, o) {
    const set = new Set(Object.keys(collection(app)).map(Number));
    set.add(info(o.date || today()).week);
    return Array.from(set).sort((a, b) => b - a);
  }
  // opts: { onBack, date, kid (maluch) }
  function mount(host, app, opts) {
    const o = opts || {}, kid = app === "maluch", title = kid ? "Moja wydra" : "Mój ludzik";
    let focusSel = "";
    function draw() {
      const w = wornRefs(app), anyOn = Object.keys(w).length > 0, weeks = weeksShown(app, o);
      const hint = "Dotknij ubranko, żeby je założyć.";
      host.innerHTML = `<section class="av-screen${kid ? " av-kid" : ""}" data-app="${app}">
        <div class="av-top"><button type="button" class="${kid ? "secondary" : "btn"} av-back" id="back" aria-label="Wróć">${kid ? "⬅" : "← Wróć"}</button>
          <h1 class="title av-title">${title}</h1>${kid ? sayBtn(title, "pl-PL", { cls: "pl", label: "Posłuchaj" }) : ""}</div>
        <div class="av-stage"><div class="av-frame" data-app="${app}">${avatarNow(app)}</div>
          <div class="av-side"><p class="av-hint">${kid ? hint : "Dotknij elementu w garderobie, żeby go założyć lub zdjąć."}</p>${kid ? sayBtn(hint, "pl-PL", { cls: "pl", label: "Posłuchaj polecenia" }) : ""}
            <button type="button" class="${kid ? "secondary" : "btn"} av-off"${anyOn ? "" : " disabled"}>${kid ? "🧺 Zdejmij wszystko" : "Zdejmij wszystko"}</button>
            ${bonusCount(app) ? `<p class="av-stars">⭐ ${bonusCount(app)} ${kid ? "" : (bonusCount(app) === 1 ? "złota gwiazdka" : "złote gwiazdki")}</p>` : ""}</div></div>
        <h2 class="av-sec">Garderoba</h2>
        ${weeks.map(wk => groupHTML(app, wk, kid, w)).join("")}
        <p class="av-note">${kid ? "Jedno ubranko za każdy dzień. W niedzielę czeka ⭐." : "Jeden element stroju za każdy dzień, w którym zrobisz zadanie. Niedzielny quiz daje złotą gwiazdkę. Gdy zbierzesz 6 elementów, możesz założyć cały strój."}</p>
      </section>`;
      fit(host);
      host.querySelector("#back").onclick = () => { if (o.onBack) o.onBack(); };
      host.querySelector(".av-off").onclick = () => { clearWorn(app); focusSel = ".av-off"; draw(); };
      host.querySelectorAll(".av-pc[data-idx]").forEach(b => b.onclick = () => {
        const week = +b.dataset.week, idx = +b.dataset.idx, on = wear(app, week, idx);
        if (kid && on) { const p = pieceAt(app, week, idx); if (p) speak(p.name, "pl-PL"); }
        focusSel = `.av-pc[data-week="${week}"][data-idx="${idx}"]`;
        draw();
      });
      host.querySelectorAll(".av-set").forEach(b => b.onclick = () => {
        wearSet(app, +b.dataset.week);
        if (!reducedMotion()) confetti(.5);
        focusSel = `.av-set[data-week="${b.dataset.week}"]`;
        draw();
      });
      const f = focusSel && host.querySelector(focusSel);
      if (f && !f.disabled) f.focus({ preventScroll: true });
      focusSel = "";
    }
    draw();
  }

  // Karta nagrody: ludzik z nowym elementem + nazwa (Maluch: ekran końca dnia, Junior: toast).
  function cardHTML(app, res, cls) {
    if (!res || !res.piece) return "";
    const p = res.piece;
    return `<div class="av-card ${cls || ""}" data-app="${app}"><div class="av-card-fig">${preview(app, res)}</div>
      <div class="av-card-txt"><span class="av-th av-card-th">${pieceThumb(app, p)}</span><b>${esc(p.name)}</b></div></div>`;
  }

  return { SLOTS, VIEW, COSTUMES, PIECES, ANCHOR_DOC: "see comment at top of shared/avatar.js", add, costumeAt, pieceAt, label,
    collection, got, count, isComplete, bonusCount, canEarn, award, dayPiece, wear, wearSet, clearWorn, worn,
    baseSVG, render, avatarNow, preview, thumb, pieceThumb, fit, cardHTML, mount, debugGrid };
})();
