// Junior – kolekcjonowane tła tygodnia (zwykły skrypt, działa też z file://).
// Zależy od shared/core.js: store, today, info, addDays, confetti, reducedMotion.
"use strict";

const Rewards = (function () {
  const KEY_COL = "junior.collection", KEY_BG = "junior.background", TOTAL = 7;
  const DAYS = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];
  const mod = (a, n) => ((a % n) + n) % n;

  // ---------- styl anime (sceny od 9. do 26.) ----------
  // Stałe miejsca: Pn i Cz na dole (rzeczy „stojące”), reszta w powietrzu, niedziela w środku.
  const SPOTS = [[15, 73, 16], [32, 23, 11], [68, 21, 12], [85, 73, 16], [13, 32, 13], [87, 32, 13], [50, 58, 24]];
  const animeEls = list => list.map((e, i) => [e, ...SPOTS[i]]);
  // Niebo: błyski, (opcjonalnie) promienie jak w anime, pagórki na dole i gradient. Bez cudzysłowów – trafia do style="".
  function animeSky(top, mid, low, ground, rays) {
    const glint = ([x, y, r]) => `radial-gradient(ellipse ${r * .22}% ${r * 1.6}% at ${x}% ${y}%,#fff 0%,transparent 100%),`
      + `radial-gradient(ellipse ${r}% ${r * .35}% at ${x}% ${y}%,#fff 0%,transparent 100%)`;
    const dot = ([x, y]) => `radial-gradient(circle at ${x}% ${y}%,rgba(255,255,255,.9) 0 .35%,transparent .8%)`;
    const layers = [[8, 12, 2.6], [43, 9, 1.8], [78, 47, 2.2], [24, 52, 1.6], [94, 10, 1.8]].map(glint)
      .concat([[18, 8], [57, 18], [37, 40], [63, 38], [6, 50], [95, 52], [73, 8], [49, 30]].map(dot));
    if (ground) layers.push(`radial-gradient(ellipse 62% 30% at 16% 106%,${ground} 0 99%,transparent 100%)`,
      `radial-gradient(ellipse 70% 26% at 82% 108%,${ground} 0 99%,transparent 100%)`);
    layers.push("radial-gradient(circle at 50% 58%,rgba(255,255,255,.55) 0%,transparent 34%)");
    if (rays) layers.push("repeating-conic-gradient(from 0deg at 50% 58%,rgba(255,255,255,.13) 0deg 6deg,transparent 6deg 18deg)");
    layers.push(`linear-gradient(180deg,${top} 0%,${mid} 55%,${low} 100%)`);
    return layers.join(",");
  }
  // element sceny: emoji albo rysunek "art:nazwa" z anime-art-*.js
  const art = v => v.startsWith("art:")
    ? `<span class="art" aria-hidden="true">${(window.ANIME_ART || {})[v.slice(4)] || ""}</span>` : v;

  // 26 projektów = 26 tygodni tematycznych (ta sama kolejność co themes w słówkach).
  // els: 7 elementów [emoji lub "art:nazwa", x%, y%, rozmiar] – kolejno Pn, Wt, Śr, Cz, Pt, Sb i niedzielny quiz.
  const SCENES = [
    { name: "Szkoła", sky: "linear-gradient(170deg,#1d6b57 0%,#2f8f73 60%,#b9854f 60.5%,#8a5a32 100%)", els: [
      ["📚", 18, 70, 15], ["✏️", 42, 78, 11], ["📐", 63, 36, 12], ["🎒", 82, 74, 14], ["🧮", 30, 30, 12], ["🔔", 74, 14, 11], ["🏫", 50, 52, 20]] },
    { name: "Hobby", sky: "linear-gradient(160deg,#5b2a9c 0%,#c0397f 55%,#ff9a5a 100%)", els: [
      ["🎨", 17, 28, 15], ["🎸", 78, 30, 15], ["📷", 45, 78, 12], ["🧩", 82, 72, 13], ["🎮", 20, 74, 13], ["🧶", 52, 22, 11], ["🎭", 50, 50, 19]] },
    { name: "Jedzenie", sky: "linear-gradient(165deg,#f59e0b 0%,#ef6c3c 55%,#c2410c 100%)", els: [
      ["🍎", 16, 30, 14], ["🥕", 80, 26, 13], ["🍕", 50, 74, 15], ["🧀", 84, 70, 12], ["🍓", 20, 72, 12], ["🥐", 50, 24, 12], ["🎂", 50, 50, 19]] },
    { name: "Dom", sky: "linear-gradient(175deg,#7a4b8c 0%,#c9788a 50%,#f0b27a 78%,#a0693c 78.5%,#6e4524 100%)", els: [
      ["🛋️", 24, 70, 17], ["🪴", 84, 66, 13], ["🛏️", 66, 72, 14], ["🕯️", 14, 38, 11], ["🖼️", 70, 24, 13], ["🧸", 46, 84, 11], ["🏠", 46, 40, 21]] },
    { name: "Wakacje", sky: "linear-gradient(180deg,#38bdf8 0%,#7dd3fc 45%,#1d8fc9 45.5%,#0e6fa5 62%,#f2d49b 62.5%,#e0b66b 100%)", els: [
      ["🌴", 14, 56, 17], ["🐚", 36, 84, 11], ["⛵", 70, 52, 14], ["🏖️", 82, 80, 15], ["🦀", 56, 88, 10], ["🕶️", 20, 82, 11], ["🌅", 50, 22, 20]] },
    { name: "Uczucia", sky: "linear-gradient(160deg,#ec4899 0%,#a855f7 55%,#6366f1 100%)", els: [
      ["😊", 18, 28, 15], ["😢", 80, 30, 14], ["😠", 22, 74, 14], ["😮", 78, 72, 14], ["🥰", 50, 20, 13], ["😴", 50, 82, 12], ["💖", 50, 50, 21]] },
    { name: "Sport", sky: "linear-gradient(180deg,#38a4e8 0%,#86d0f5 42%,#2f9e44 42.5%,#1f7a33 100%)", els: [
      ["⚽", 22, 70, 13], ["🏀", 76, 66, 13], ["🎾", 48, 84, 10], ["🏊", 82, 28, 13], ["🚴", 18, 34, 14], ["🥇", 50, 24, 12], ["🏆", 50, 58, 20]] },
    { name: "Pogoda", sky: "linear-gradient(180deg,#1e6fd9 0%,#5aa9f0 50%,#bfe3fb 100%)", els: [
      ["☀️", 82, 16, 18], ["☁️", 28, 20, 17], ["🌈", 50, 56, 22], ["⛈️", 76, 44, 14], ["❄️", 16, 60, 12], ["🌬️", 30, 82, 13], ["🪁", 82, 78, 13]] },
    { name: "Rodzina i przyjaciele", sky: animeSky("#ff8fb1", "#ffb980", "#ffe7a8", "#8fd36b", true), els: animeEls(["art:house", "art:girlViolet", "art:boyCap", "art:dango", "art:cat", "art:balloons", "art:girlPink"]) },
    { name: "Zwierzęta", sky: animeSky("#4bb8e8", "#a8e6cf", "#fff3b0", "#4caf50", false), els: animeEls(["art:tree", "art:bunny", "art:koi", "art:cat", "art:dragon", "art:crane", "art:fox"]) },
    { name: "Ubrania", sky: animeSky("#7b5cd6", "#e58bd0", "#ffd3e0", "#a86bd1", true), els: animeEls(["art:dress", "art:petals", "art:heart", "art:bag", "art:parasol", "art:wand", "art:girlMint"]) },
    { name: "Miasto", sky: animeSky("#1b1f5e", "#7a3f98", "#ff8a7a", "#2c2a55", false), els: animeEls(["art:city", "art:lantern", "art:moon", "art:house", "art:train", "art:pagoda", "art:boyPhones"]) },
    { name: "Transport", sky: animeSky("#2563eb", "#5ec8f2", "#d6f6ff", "#5cbf6a", true), els: animeEls(["art:train", "art:rocket", "art:crane", "art:torii", "art:balloons", "art:fuji", "art:boyCap"]) },
    { name: "Zakupy", sky: animeSky("#d6348a", "#ff7aa8", "#ffd08a", "#b0447c", true), els: animeEls(["art:bag", "art:gift", "art:dress", "art:onigiri", "art:crystal", "art:parasol", "art:girlBrown"]) },
    { name: "Ciało i zdrowie", sky: animeSky("#0f8f9c", "#4fd1b5", "#d9ffd0", "#38a169", false), els: animeEls(["art:ramen", "art:heart", "art:clock", "art:onigiri", "art:tree", "art:stars", "art:boyOrange"]) },
    { name: "Przyroda", sky: animeSky("#5aa9f0", "#ffc2dd", "#fff0c9", "#58b947", false), els: animeEls(["art:tree", "art:sakura", "art:petals", "art:mushroom", "art:koi", "art:fuji", "art:bunny"]) },
    { name: "Technologia", sky: animeSky("#0b1140", "#3730a3", "#22b8d6", "#171a3d", true), els: animeEls(["art:city", "art:planet", "art:crystal", "art:notes", "art:rocket", "art:stars", "art:robot"]) },
    { name: "Zawody", sky: animeSky("#ff8a3d", "#ffc14d", "#fff0b8", "#b86b2b", true), els: animeEls(["art:book", "art:rocket", "art:wand", "art:ramen", "art:cake", "art:astro", "art:chef"]) },
    { name: "Muzyka i sztuka", sky: animeSky("#4a1d96", "#c026d3", "#ff9ab5", "#3b136f", true), els: animeEls(["art:lantern", "art:notes", "art:heart", "art:parasol", "art:stars", "art:sakura", "art:girlBlue"]) },
    { name: "Czas i kalendarz", sky: animeSky("#22306e", "#7b6fd0", "#ffb3a7", "#2f2a63", false), els: animeEls(["art:clock", "art:moon", "art:petals", "art:book", "art:sakura", "art:fuji", "art:scholar"]) },
    { name: "Urodziny i święta", sky: animeSky("#8b1e8f", "#f4437a", "#ffb561", "#6d1b6b", true), els: animeEls(["art:cake", "art:balloons", "art:stars", "art:gift", "art:lantern", "art:dango", "art:princess"]) },
    { name: "Mój dzień", sky: animeSky("#3b6fd8", "#ff9e80", "#ffe3a3", "#7a5aa6", true), els: animeEls(["art:house", "art:clock", "art:moon", "art:bag", "art:onigiri", "art:book", "art:girlBlue"]) },
    { name: "Kosmos", sky: animeSky("#050720", "#1e1b5e", "#6b2a8f", "", true), els: animeEls(["art:planet", "art:moon", "art:stars", "art:rocket", "art:crystal", "art:dragon", "art:astro"]) },
    { name: "Las i góry", sky: animeSky("#3a5ba8", "#f49ac1", "#ffd9a0", "#1f6b45", false), els: animeEls(["art:tree", "art:fuji", "art:crane", "art:mushroom", "art:torii", "art:fox", "art:boyCap"]) },
    { name: "Książki i opowieści", sky: animeSky("#1a1147", "#4c2a85", "#c0587e", "#2a1650", false), els: animeEls(["art:book", "art:dragon", "art:wand", "art:pagoda", "art:crystal", "art:moon", "art:boyMage"]) },
    { name: "Jaki, jaka, jakie", sky: animeSky("#06b6d4", "#a78bfa", "#ff86b7", "#5b3fb5", true), els: animeEls(["art:ramen", "art:koi", "art:crystal", "art:onigiri", "art:balloons", "art:cat", "art:dragon"]) }
  ];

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
  function celebrate(res, onChange) {
    const h = host(), s = sceneOf(res.week), emoji = art(s.els[res.idx][0]);
    clearTimeout(hideTimer);
    const line = `🎁 Nowy element tła: ${emoji} (${res.count}/${TOTAL})`;
    if (res.complete) {
      h.innerHTML = `<div class="rw big"><span class="rwe" aria-hidden="true">${emoji}</span>
        <div class="rwbody"><p class="rwt">🎉 Masz cały nowy świat tła!</p><p class="rwsub">${line}. Tło „${esc(label(res.week))}” jest kompletne.</p>
        <div class="rwbtns"><button type="button" class="primary rwset">Ustaw jako tło</button><button type="button" class="btn rwclose">Zamknij</button></div></div></div>`;
      const set = h.querySelector(".rwset");
      set.onclick = () => {
        setBackground(String(res.week));
        h.querySelector(".rwt").textContent = "✓ Tło ustawione!";
        set.disabled = true;
        set.textContent = "✓ Ustawione";
        if (onChange) onChange();
      };
      h.querySelector(".rwclose").onclick = closeReward;
      confetti(1);
      set.focus({ preventScroll: true });
    } else {
      h.innerHTML = `<div class="rw"><span class="rwe" aria-hidden="true">${emoji}</span>
        <div class="rwbody"><p class="rwt">${line}</p><p class="rwsub">${res.count === TOTAL - 1 ? "Został ostatni element!" : "Zbierasz tło tygodnia: " + esc(label(res.week)) + "."}</p></div>
        <button type="button" class="rwclose x" aria-label="Zamknij">✕</button></div>`;
      h.querySelector(".rwclose").onclick = closeReward;
      confetti(.25);
      hideTimer = setTimeout(closeReward, 9000);
    }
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
