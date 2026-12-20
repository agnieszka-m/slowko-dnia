// Junior – kolekcjonowane tła tygodnia (zwykły skrypt, działa też z file://).
// Zależy od shared/core.js: store, today, info, addDays, confetti, reducedMotion.
"use strict";

const Rewards = (function () {
  const KEY_COL = "junior.collection", KEY_BG = "junior.background", TOTAL = 7;
  const DAYS = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];
  const mod = (a, n) => ((a % n) + n) % n;

  // ---------- tła: trzy rodziny motywów (nordycka, słowiańska, mangowa) ----------
  // Stałe miejsca: Pn i Cz na dole (rzeczy „stojące”), reszta w powietrzu, niedziela (bohater) w środku.
  const SPOTS = [[15, 73, 16], [32, 23, 11], [68, 21, 12], [85, 73, 16], [13, 32, 13], [87, 32, 13], [50, 58, 24]];
  const spots = list => list.map((e, i) => [e.includes(":") ? e : "art:" + e, ...SPOTS[i]]);
  // Wspólne rysunki: nordic-art-*.js, slavic-art.js, manga-art.js (każdy to obiekt nazwa -> SVG).
  const artOf = name => (window.NORDIC_ART || {})[name] || (window.MYTH_ART || {})[name] || (window.MANGA_ART || {})[name] || "";
  // element sceny: emoji albo rysunek "art:nazwa"
  const art = v => v.startsWith("art:") ? `<span class="art" aria-hidden="true">${artOf(v.slice(4))}</span>` : v;

  // Deterministyczna „losowość”, żeby sylwety były stałe.
  function rnd(seed) { let s = seed * 9301 + 49297; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }
  // Data-URI z SVG bez cudzysłowów i nawiasów – trafia do style="".
  const uri = svg => "url(data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29") + ")";
  const GRAIN = uri("<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/>"
    + "<feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/></filter><rect width='140' height='140' filter='url(#n)' opacity='.09'/></svg>") + " 0 0/140px 140px";
  const svgLayer = (w, h, body, size) => uri(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='xMidYMax slice'>${body}</svg>`) + ` 50% 100%/100% ${size}% no-repeat`;
  // jedna warstwa sosen/świerków (wycinanka)
  function pines(r, yb, h, col, w) {
    let d = "M0 40V" + yb;
    for (let x = -2; x < 164; x += w * (.75 + r() * .5)) {
      const ww = w * (.9 + r() * .4), hh = h * (.55 + r() * .6), y = yb;
      d += `L${x} ${y}L${x + ww * .3} ${y - hh * .38}L${x + ww * .18} ${y - hh * .38}L${x + ww * .38} ${y - hh * .7}L${x + ww * .28} ${y - hh * .7}L${x + ww * .5} ${y - hh}`
        + `L${x + ww * .72} ${y - hh * .7}L${x + ww * .62} ${y - hh * .7}L${x + ww * .82} ${y - hh * .38}L${x + ww * .7} ${y - hh * .38}L${x + ww} ${y}`;
    }
    return `<path d='${d}V40Z' fill='${col}'/>`;
  }
  const hill = (yb, amp, col, k, ph) => {
    let d = "M0 40V" + yb;
    for (let x = 0; x <= 160; x += 8) d += `L${x} ${(yb - amp * (.5 + .5 * Math.sin(x / k + ph))).toFixed(1)}`;
    return `<path d='${d}V40Z' fill='${col}'/>`;
  };
  const dot = ([x, y, a]) => `radial-gradient(circle at ${x}% ${y}%,rgba(244,236,214,${a}) 0 .3%,transparent .7%)`;
  const STARS = [[8, 9, .8], [21, 20, .5], [34, 7, .7], [47, 15, .5], [58, 5, .8], [71, 12, .6], [83, 22, .5], [92, 8, .8], [14, 33, .4], [66, 31, .4], [40, 27, .4]].map(dot);
  const haze = (c, y) => `radial-gradient(ellipse 90% 28% at 50% ${y}%,${c},transparent 100%)`;

  // p = [góra, środek, horyzont, poświata, ton daleki, ton średni, ton bliski]
  const SKY = {
    // nordycka: granat/turkus, poświata horyzontu, warstwy ciemnego lasu
    N(p, seed) {
      const r = rnd(seed);
      const forest = svgLayer(160, 40, hill(26, 6, p[4], 21, seed) + pines(r, 31, 11, p[5], 6) + pines(r, 40, 15, p[6], 8.5), 44);
      return [GRAIN, forest, ...STARS.slice(0, 7), haze(p[3], 99), `linear-gradient(180deg,${p[0]} 0%,${p[1]} 58%,${p[2]} 100%)`].join(",");
    },
    // słowiańska: leśna zieleń / śliwka, żarzący się horyzont, pnie brzóz i mgła
    S(p, seed) {
      const r = rnd(seed);
      let far = "", near = "";
      for (let x = 4; x < 160; x += 9 + r() * 14) far += `<rect x='${x.toFixed(1)}' y='0' width='${(.5 + r() * .8).toFixed(1)}' height='40' fill='${p[4]}' opacity='${(.05 + r() * .07).toFixed(2)}'/>`;
      for (const x of [3, 11, 21, 135, 146, 156]) near += `<rect x='${x + r() * 3}' y='0' width='${(2.4 + r() * 2.2).toFixed(1)}' height='40' fill='${p[6]}' opacity='.78'/>`
        + `<rect x='${x + 1}' y='${(8 + r() * 24).toFixed(0)}' width='1.2' height='2.2' fill='${p[4]}' opacity='.5'/>`;
      const trunks = svgLayer(160, 40, far, 100);
      const ground = svgLayer(160, 40, near + hill(33, 4, p[5], 17, seed) + hill(38, 2.5, p[6], 11, seed + 3), 36);
      return [GRAIN, ground, ...STARS.slice(0, 5), haze("rgba(210,222,214,.2)", 78), haze("rgba(210,222,214,.14)", 62), haze(p[3], 100), trunks,
        `linear-gradient(180deg,${p[0]} 0%,${p[1]} 56%,${p[2]} 100%)`].join(",");
    },
    // mangowa: zmierzch turkus → róż → bursztyn, miękkie pasma chmur, dalekie miasto
    M(p, seed) {
      const r = rnd(seed);
      let city = "";
      for (let x = 0; x < 160; x += 3 + r() * 5) {
        const w = 3 + r() * 5, h = 5 + r() * 15;
        city += `<rect x='${x.toFixed(1)}' y='${(40 - h).toFixed(1)}' width='${w.toFixed(1)}' height='${h.toFixed(1)}' fill='${p[4]}'/>`;
        if (r() > .55) city += `<rect x='${(x + 1).toFixed(1)}' y='${(40 - h + 2).toFixed(1)}' width='.9' height='.9' fill='#f1c27a' opacity='.7'/>`;
        x += w * .4;
      }
      const skyline = svgLayer(160, 40, city + hill(34, 3, p[5], 19, seed) + hill(39, 1.6, p[6], 13, seed + 2), 40);
      const cloud = (x, y, w, a) => `radial-gradient(ellipse ${w}% 3.4% at ${x}% ${y}%,rgba(255,226,214,${a}),transparent 100%)`;
      return [GRAIN, skyline, ...STARS.slice(0, 4), cloud(30, 34, 40, .2), cloud(74, 46, 46, .16), cloud(46, 60, 52, .14), haze(p[3], 100),
        `linear-gradient(180deg,${p[0]} 0%,${p[1]} 52%,${p[2]} 100%)`].join(",");
    }
  };
  const sky = (fam, i, p) => SKY[fam](p, i + 1);

  // 26 projektów = 26 tygodni tematycznych (ta sama kolejność co themes w słówkach).
  // els: 7 elementów [„art:nazwa”, x%, y%, rozmiar] – kolejno Pn, Wt, Śr, Cz, Pt, Sb i niedzielny quiz.
  const DEF = [
    ["Szkoła", "N", ["#121a30", "#23405a", "#4f7a80", "rgba(226,168,104,.42)", "#2c4a58", "#1b3240", "#0f1b27"], ["bookStack", "owl", "crescentMoon", "candle", "compass", "lantern", "girlReading"]],
    ["Hobby", "M", ["#173a4b", "#7a4a78", "#e0a064", "rgba(250,196,120,.4)", "#2a2b48", "#1d2036", "#13152a"], ["kitsune", "koi", "easternDragon", "sakuraTree", "lanternString", "fujiMoon", "tsuru"]],
    ["Jedzenie", "N", ["#1a1d38", "#3d3552", "#a8644e", "rgba(232,150,90,.5)", "#392f4a", "#2a2238", "#1a1526"], ["hedgehog", "raven", "sunRosette", "mushroom", "salmon", "rosette", "squirrel"]],
    ["Dom", "S", ["#2a1a30", "#5a3040", "#c9784a", "rgba(236,142,76,.5)", "#e8dcc4", "#2a1c26", "#150e16"], ["kupalaBonfire", "stork", "svarogSun", "perunOak", "fernFlower", "firebird", "domovoi"]],
    ["Wakacje", "N", ["#1d3f5e", "#4d7f98", "#e0b08a", "rgba(250,206,150,.55)", "#35607a", "#254658", "#142e3c"], ["lighthouse", "swan", "sunRosette", "cabin", "compass", "salmon", "longship"]],
    ["Uczucia", "S", ["#15283a", "#3a3558", "#8a4c62", "rgba(214,120,130,.45)", "#dfe6e2", "#1c2a38", "#0e1824"], ["greyWolf", "swanMaiden", "wreath", "kupalaBonfire", "fernFlower", "firebird", "rusalka"]],
    ["Sport", "M", ["#1a3b50", "#476a80", "#d99a70", "rgba(246,180,120,.45)", "#233a52", "#192b40", "#101e30"], ["torii", "tsuru", "easternDragon", "bamboo", "koi", "kitsune", "girlRooftop"]],
    ["Pogoda", "N", ["#2a3648", "#566a80", "#b9c0c4", "rgba(236,226,206,.4)", "#5b6c7d", "#3e4e60", "#25323f"], ["pineTrio", "crescentMoon", "sunRosette", "sled", "raven", "rosette", "aurora"]],
    ["Rodzina i przyjaciele", "S", ["#1b2a22", "#3d4a34", "#b88548", "rgba(226,170,86,.5)", "#e6dcc2", "#1d2a20", "#0f1a13"], ["stork", "firebird", "wreath", "kupalaBonfire", "fernFlower", "svarogSun", "kokoshnikGirl"]],
    ["Zwierzęta", "N", ["#142a30", "#2f5a5c", "#7ea08c", "rgba(214,196,130,.4)", "#2f5559", "#1f3c40", "#102428"], ["bear", "owl", "raven", "hare", "salmon", "wolf", "stag"]],
    ["Ubrania", "M", ["#2a3150", "#8a5878", "#eab0a0", "rgba(255,206,176,.5)", "#4a3858", "#35294a", "#221a34"], ["sakuraTree", "tsuru", "fujiMoon", "torii", "lanternString", "kitsune", "girlYukata"]],
    ["Miasto", "M", ["#101a3a", "#5a3a78", "#e8825e", "rgba(255,160,110,.5)", "#1e2142", "#161834", "#0d0f24"], ["girlRooftop", "fujiMoon", "tsuru", "bamboo", "koi", "lanternString", "skyline"]],
    ["Transport", "N", ["#26304a", "#6a6f92", "#d6b4a0", "rgba(246,200,170,.5)", "#4c5776", "#363f5c", "#212840"], ["sled", "raven", "compass", "pineTrio", "lantern", "swan", "reindeerSled"]],
    ["Zakupy", "M", ["#2a1e44", "#9a4a6a", "#f0a870", "rgba(255,190,120,.5)", "#3a2848", "#2a1c3a", "#1a1128"], ["shrine", "koi", "tsuru", "torii", "kitsune", "easternDragon", "lanternString"]],
    ["Ciało i zdrowie", "S", ["#1c2a26", "#3e5a4c", "#9fb08a", "rgba(214,226,190,.4)", "#eef0e0", "#243830", "#122019"], ["leshy", "stork", "svarogSun", "greyWolf", "wreath", "firebird", "fernFlower"]],
    ["Przyroda", "N", ["#18302c", "#3a6b5c", "#a8b890", "rgba(222,214,150,.42)", "#3a6558", "#274a40", "#14302a"], ["mushroom", "owl", "sunRosette", "hedgehog", "swan", "raven", "birch"]],
    ["Technologia", "M", ["#0e1c38", "#2a5a78", "#6ab0b0", "rgba(120,220,210,.4)", "#16284a", "#101c38", "#0a1226"], ["shrine", "tsuru", "fujiMoon", "girlRooftop", "lanternString", "easternDragon", "railCrossing"]],
    ["Zawody", "N", ["#1c2e3c", "#3c5e6c", "#c4a07a", "rgba(236,190,128,.46)", "#3b5967", "#294450", "#162a34"], ["staveChurch", "raven", "sunRosette", "lighthouse", "compass", "lantern", "dalahorse"]],
    ["Muzyka i sztuka", "M", ["#2a1a4a", "#a0467a", "#f2a070", "rgba(255,176,130,.5)", "#2c1f4c", "#201640", "#150d2e"], ["bamboo", "koi", "fujiMoon", "sakuraTree", "lanternString", "tsuru", "girlHeadphones"]],
    ["Czas i kalendarz", "S", ["#241830", "#4a3048", "#a8704c", "rgba(216,150,90,.46)", "#e2d6c0", "#241a2c", "#120c18"], ["greyWolf", "stork", "svarogSun", "perunOak", "wreath", "fernFlower", "morana"]],
    ["Urodziny i święta", "N", ["#2a1838", "#5c3454", "#c47a58", "rgba(246,170,104,.52)", "#432c52", "#31203f", "#1d1228"], ["candle", "crescentMoon", "rosette", "sled", "lantern", "sunRosette", "girlLantern"]],
    ["Mój dzień", "M", ["#1c4252", "#6a5078", "#f0b080", "rgba(255,200,140,.52)", "#2d3a58", "#212c48", "#151d34"], ["railCrossing", "tsuru", "fujiMoon", "skyline", "koi", "lanternString", "girlUmbrella"]],
    ["Kosmos", "S", ["#070b16", "#17232e", "#2e4a42", "rgba(206,170,86,.34)", "#cfd8d0", "#0f1a1c", "#060b0c"], ["greyWolf", "firebird", "fernFlower", "perunOak", "wreath", "stork", "svarogSun"]],
    ["Las i góry", "N", ["#101c2c", "#1f4a50", "#58887a", "rgba(188,214,170,.4)", "#24474c", "#173338", "#0b1e22"], ["pineTrio", "raven", "crescentMoon", "troll", "lantern", "owl", "mountains"]],
    ["Książki i opowieści", "S", ["#1a1230", "#352850", "#8a4a58", "rgba(210,130,100,.46)", "#d8d0c4", "#1c1428", "#0e0a18"], ["domovoi", "firebird", "fernFlower", "greyWolf", "stork", "wawelDragon", "babaYagaHut"]],
    ["Jaki, jaka, jakie", "M", ["#143a4a", "#6a4a82", "#e69a78", "rgba(255,184,140,.5)", "#252a4a", "#1a1f3a", "#101428"], ["sakuraTree", "koi", "tsuru", "torii", "lanternString", "fujiMoon", "easternDragon"]]
  ];
  const SCENES = DEF.map(([name, fam, p, els], i) => ({ name, fam, sky: sky(fam, i, p), els: spots(els) }));

  function sceneOf(week) {
    const s = SCENES[mod(week, SCENES.length)];
    const cycle = Math.max(0, Math.floor(week / SCENES.length));
    return { name: s.name, sky: s.sky, els: s.els, cycle, hue: (cycle * 47) % 360 };
  }
  const label = week => sceneOf(week).name;

  // ---------- dane ----------
  function collection() {
    const c = store.get(KEY_COL, {});
    return c && typeof c === "object" && !Array.isArray(c) ? c : {};
  }
  const got = week => (collection()[week] || []).filter(i => Number.isInteger(i) && i >= 0 && i < TOTAL);
  const count = week => new Set(got(week)).size;
  const isComplete = week => count(week) === TOTAL;
  function background() {
    const b = store.get(KEY_BG, "");
    return typeof b === "string" && b !== "" && isComplete(+b) ? b : "";
  }
  // Dzisiejszy tydzień lub poprzedni; nigdy przyszłość.
  function canEarn(date) {
    const t = info(today()), d = info(date);
    return d.days <= t.days && d.week >= t.week - 1;
  }
  function sentenceOk(text) {
    return String(text || "").trim().split(/\s+/).filter(t => /[\p{L}\p{N}]/u.test(t)).length >= 2;
  }
  // idx 0-5 = dzień, 6 = niedzielny quiz
  function award(date, idx) {
    if (!canEarn(date)) return { status: "closed" };
    const week = info(date).week, all = collection(), have = got(week);
    if (have.includes(idx)) return { status: "have", week, idx, count: have.length };
    have.push(idx);
    have.sort((a, b) => a - b);
    all[week] = have;
    store.set(KEY_COL, all);
    return { status: "new", week, idx, count: have.length, complete: have.length === TOTAL };
  }
  function setBackground(week) {
    store.set(KEY_BG, week === "" ? "" : String(week));
    applyBackground();
  }

  // ---------- rysowanie sceny ----------
  function sceneHTML(week, opts) {
    const o = opts || {}, s = sceneOf(week), have = o.all ? [0, 1, 2, 3, 4, 5, 6] : got(week);
    const els = s.els.map((e, i) => have.includes(i)
      ? `<span class="el" style="left:${e[1]}%;top:${e[2]}%;--s:${e[3]}">${art(e[0])}</span>`
      : (o.missing ? `<span class="el miss" style="left:${e[1]}%;top:${e[2]}%;--s:${e[3]}">?</span>` : "")).join("");
    return `<div class="scene${o.full ? " full" : ""}"><div class="sky" style="background:${s.sky}${s.hue ? `;filter:hue-rotate(${s.hue}deg)` : ""}"></div>${els}</div>`;
  }
  function applyBackground() {
    const week = background();
    let layer = document.getElementById("bglayer");
    document.documentElement.classList.toggle("has-bg", week !== "");
    if (week === "") { if (layer) layer.remove(); return; }
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "bglayer";
      layer.setAttribute("aria-hidden", "true");
      document.body.insertBefore(layer, document.body.firstChild);
    }
    layer.dataset.week = week;
    layer.innerHTML = sceneHTML(+week, { full: true, all: true });
  }

  // ---------- pasek postępu na ekranie dnia / niedzieli ----------
  function progressHTML(date) {
    const { week, dow } = info(date), have = got(week), n = have.length, next = [0, 1, 2, 3, 4, 5, 6].find(i => !have.includes(i));
    const dots = [0, 1, 2, 3, 4, 5, 6].map(i => `<i>${have.includes(i) ? "●" : i === next ? "❓" : "○"}</i>`).join("");
    let tip;
    if (n === TOTAL) tip = "🎉 Masz komplet! Znajdziesz to tło w kolekcji.";
    else if (!canEarn(date)) tip = "Ten dzień jest już poza zasięgiem, ale to, co zebrałaś, zostaje z tobą 💜";
    else if (have.includes(dow)) tip = "Ten element już masz ✓ Kolejne czekają w następnych dniach.";
    else if (dow === 6) tip = "Skończ niedzielny quiz, żeby odkryć ostatni element.";
    else tip = (info(today()).days === info(date).days ? "Napisz dziś zdanie" : "Napisz zdanie do tego dnia") + " (min. 2 słowa) i zapisz je, żeby odkryć kolejny element.";
    return `<div class="progbox"><button type="button" class="prog" aria-label="Tło tygodnia ${esc(label(week))}: zebrane ${n} z ${TOTAL} elementów. Otwórz kolekcję">
      <span class="pt">🧩 Tło tygodnia:</span><span class="dots" aria-hidden="true">${dots}</span><b>${n}/${TOTAL}</b></button>
      <p class="progtip">${tip}</p></div>`;
  }

  // ---------- chwila nagrody ----------
  let hideTimer = 0;
  function host() {
    let h = document.getElementById("reward");
    if (!h) {
      h = document.createElement("div");
      h.id = "reward";
      h.setAttribute("role", "status");
      h.setAttribute("aria-live", "polite");
      h.setAttribute("aria-atomic", "true");
      document.body.appendChild(h);
    }
    return h;
  }
  function closeReward() { clearTimeout(hideTimer); const h = document.getElementById("reward"); if (h) h.innerHTML = ""; }
  // res: wynik Rewards.award (albo null, gdy nowy jest tylko element stroju); av: wynik Avatar.award (opcjonalnie)
  function celebrate(res, onChange, av) {
    const h = host();
    clearTimeout(hideTimer);
    const bg = !!res && res.status === "new", gain = !!(av && av.gained && av.piece);
    if (!bg && !gain) return;
    const bgDone = bg && res.complete, outfitDone = gain && av.complete, big = bgDone || outfitDone;
    const emoji = bg ? art(sceneOf(res.week).els[res.idx][0]) : "\uD83D\uDC57";
    const lines = [];
    if (bg) lines.push(`\uD83C\uDF81 Nowy element tła: ${emoji} (${res.count}/${TOTAL})`);
    if (gain) lines.push(av.bonus ? "\u2B50 Złota gwiazdka dla twojego ludzika!" : `\uD83D\uDC57 Nowy element stroju: ${esc(av.piece.name)} (${av.count}/6)`);
    const title = bgDone ? "\uD83C\uDF89 Masz cały nowy świat tła!" : outfitDone ? "\uD83C\uDF89 Masz cały strój!" : lines[0];
    const subs = big ? lines.slice(0) : lines.slice(1);
    if (bgDone) subs.push(`Tło „${esc(label(res.week))}” jest kompletne.`);
    else if (bg && !big) subs.push(res.count === TOTAL - 1 ? "Został ostatni element!" : "Zbierasz tło tygodnia: " + esc(label(res.week)) + ".");
    const card = gain ? Avatar.cardHTML(av.app || "junior", av) : "";
    const btns = [];
    if (bgDone) btns.push('<button type="button" class="primary rwset">Ustaw jako tło</button>');
    if (gain && !av.bonus) btns.push(outfitDone ? '<button type="button" class="btn rwwearall">Załóż cały strój</button>' : '<button type="button" class="btn rwwear">Załóż</button>');
    if (big) btns.push('<button type="button" class="btn rwclose">Zamknij</button>');
    h.innerHTML = `<div class="rw${big ? " big" : ""}"><span class="rwe" aria-hidden="true">${emoji}</span>
      <div class="rwbody"><p class="rwt">${title}</p>${subs.map(t => `<p class="rwsub">${t}</p>`).join("")}${card}
      ${btns.length ? `<div class="rwbtns">${btns.join("")}</div>` : ""}</div>
      ${big ? "" : '<button type="button" class="rwclose x" aria-label="Zamknij">\u2715</button>'}</div>`;
    if (gain) Avatar.fit(h);
    h.querySelectorAll(".rwclose").forEach(b => { b.onclick = closeReward; });
    const set = h.querySelector(".rwset");
    if (set) set.onclick = () => {
      setBackground(String(res.week));
      h.querySelector(".rwt").textContent = "\u2713 Tło ustawione!";
      set.disabled = true;
      set.textContent = "\u2713 Ustawione";
      if (onChange) onChange();
    };
    const refresh = () => { const f = h.querySelector(".av-card-fig"); if (f) f.innerHTML = Avatar.preview(av.app || "junior", av); };
    const wear = h.querySelector(".rwwear");
    if (wear) wear.onclick = () => { Avatar.wear(av.app || "junior", av.week, av.idx, true); wear.disabled = true; wear.textContent = "\u2713 Założone"; refresh(); };
    const wearAll = h.querySelector(".rwwearall");
    if (wearAll) wearAll.onclick = () => { Avatar.wearSet(av.app || "junior", av.week); wearAll.disabled = true; wearAll.textContent = "\u2713 Strój założony"; refresh(); };
    confetti(big ? 1 : .25);
    if (set) set.focus({ preventScroll: true });
    else if (big) h.querySelector(".rwclose").focus({ preventScroll: true });
    else hideTimer = setTimeout(closeReward, gain ? 12000 : 9000);
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeReward(); });

  // ---------- ekran kolekcji ----------
  function weekRange(week) {
    const a = new Date(2024, 0, 1 + week * 7), b = addDays(a, 6);
    const f = d => d.toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
    return f(a) + " – " + f(b);
  }
  function previewCard(week, kind, current) {
    const n = count(week), miss = TOTAL - n;
    const alt = `Tło ${label(week)}: ${n} z ${TOTAL} elementów`;
    let foot;
    if (kind === "done") {
      foot = current === String(week)
        ? `<button type="button" class="btn setbg" data-week="${week}" disabled aria-pressed="true">✓ Ustawione</button>`
        : `<button type="button" class="btn setbg" data-week="${week}" aria-pressed="false">Ustaw</button>`;
    } else {
      const open = week >= info(today()).week - 1;
      foot = `<p class="missn">Brakuje ${miss} ${miss === 1 ? "elementu" : "elementów"}</p><p class="note">${open
        ? "Możesz jeszcze je zdobyć: wróć strzałką ← do dni z tego tygodnia."
        : "Ten tydzień już się zamknął, ale to, co zebrałaś, zostaje z tobą 💜"}</p>`;
    }
    return `<article class="gcard"><div class="scenebox" role="img" aria-label="${alt}">${sceneHTML(week, { missing: kind !== "done" })}</div>
      <h3>${esc(label(week))}</h3><p class="when">${weekRange(week)} · ${n}/${TOTAL}</p>${foot}</article>`;
  }
  function render(view, onBack) {
    const t = info(today()).week, cur = background(), all = collection();
    const done = Object.keys(all).map(Number).filter(w => isComplete(w)).sort((a, b) => b - a);
    const partial = Object.keys(all).map(Number).filter(w => w !== t && count(w) > 0 && !isComplete(w)).sort((a, b) => b - a);
    const have = got(t), n = have.length, s = sceneOf(t);
    view.innerHTML = `<section class="coll">
      <div class="collhead"><button type="button" class="btn back">← Wróć</button><h1 class="title">🎁 Kolekcja teł</h1></div>
      <div class="card thisweek">
        <div class="cardhead"><span class="lang">Ten tydzień</span><span class="chip">${esc(label(t))}</span></div>
        <div class="scenebox big" role="img" aria-label="Tło ${esc(label(t))}: ${n} z ${TOTAL} elementów">${sceneHTML(t, { missing: true })}</div>
        <div class="bar" role="progressbar" aria-label="Postęp tła tygodnia" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-valuenow="${n}"><i style="width:${n / TOTAL * 100}%"></i></div>
        <p class="count"><b>${n}/${TOTAL}</b> elementów</p>
        <ul class="daychips">${DAYS.map((d, i) => `<li class="${have.includes(i) ? "on" : ""}"><span>${d}</span><b aria-hidden="true">${have.includes(i) ? art(s.els[i][0]) : "?"}</b><span class="sr">${have.includes(i) ? "masz" : "brakuje"}</span></li>`).join("")}</ul>
        <p class="tip">Po jednym elemencie za każdy dzień, w którym zapiszesz zdanie (min. 2 słowa). Siódmy czeka za niedzielny quiz.</p>
        ${n === TOTAL ? (cur === String(t) ? '<button type="button" class="btn setbg" disabled aria-pressed="true" data-week="' + t + '">✓ Ustawione</button>' : '<button type="button" class="primary setbg" data-week="' + t + '">Ustaw jako tło</button>') : ""}
      </div>
      <h2 class="sec">Moje tła</h2>
      <button type="button" class="btn nobg" ${cur === "" ? 'disabled aria-pressed="true"' : 'aria-pressed="false"'}>${cur === "" ? "✓ Bez tła" : "Bez tła"}</button>
      ${done.length ? `<div class="gallery">${done.map(w => previewCard(w, "done", cur)).join("")}</div>`
        : '<p class="tip">Tu pojawią się twoje ukończone tła. Zbierz 7 elementów, a pierwsze będzie twoje!</p>'}
      ${partial.length ? `<h2 class="sec">Jeszcze nie komplet</h2><div class="gallery">${partial.map(w => previewCard(w, "part", cur)).join("")}</div>` : ""}
    </section>`;
    const rerender = focusSel => { render(view, onBack); applyBackground(); const f = focusSel && view.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); };
    view.querySelector(".back").onclick = onBack;
    view.querySelector(".nobg").onclick = () => { setBackground(""); rerender(".nobg"); };
    view.querySelectorAll("button.setbg:not([disabled])").forEach(b => b.onclick = () => {
      setBackground(b.dataset.week);
      rerender(`button.setbg[data-week="${b.dataset.week}"]`);
    });
  }

  return { SCENES, sceneOf, sceneHTML, label, collection, got, count, isComplete, background, canEarn, sentenceOk, award,
    setBackground, applyBackground, progressHTML, celebrate, closeReward, render };
})();
