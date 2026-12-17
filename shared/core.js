// Słówko dnia – wspólny kod obu aplikacji (zwykły skrypt, działa też z file://).
"use strict";

// ---------- DATY ----------
// Pn–Sb: jedno nowe słówko dziennie na język, niedziela: powtórka z tygodnia.
const ANCHOR = Date.UTC(2024, 0, 1); // poniedziałek
const DAY = 86400000;

function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function parseDate(s) {
  if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(s || "")) return null;
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function fmt(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function startDate() { return parseDate(new URLSearchParams(location.search).get("date")) || today(); }
function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
function info(d) {
  const days = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - ANCHOR) / DAY);
  const week = Math.floor(days / 7);
  const dow = ((days % 7) + 7) % 7; // 0 = poniedziałek ... 6 = niedziela
  return { days, week, dow };
}
// Słówko numer i (lista zapętla się).
// Słówko danego dnia jest "przypinane" w pamięci urządzenia przy pierwszym wyświetleniu
// (dzień ≤ dzisiaj), więc nawet po rozbudowie listy słówek stare dni się nie zmieniają.
function wordAt(lang, i) {
  const n = lang.words.length;
  const calc = lang.words[((i % n) + n) % n];
  const app = /\/(maluch|junior)\//.test(location.pathname) ? RegExp.$1 : "x"; // osobne listy w obu aplikacjach
  const key = "pin." + app + "." + lang.code, pins = store.get(key, {});
  if (pins[i]) {
    const kept = lang.words.find(x => x.w === pins[i]);
    if (kept) return kept;
  }
  const t = info(today()); // nie przypinamy przyszłości (np. ?date= do testów)
  if (i <= t.week * 6 + Math.min(t.dow, 5)) { pins[i] = calc.w; store.set(key, pins); }
  return calc;
}
function wordsFor(lang, week, dow) { return wordAt(lang, week * 6 + dow); }
function weekWords(lang, week) { return [0, 1, 2, 3, 4, 5].map(d => wordsFor(lang, week, d)); }
function polishDate(d) {
  const s = d.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ---------- PAMIĘĆ (tylko na tym urządzeniu) ----------
const memory = {};
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem("sd." + key);
      if (v !== null) return JSON.parse(v);
    } catch (e) { /* tryb prywatny itp. */ }
    return key in memory ? JSON.parse(memory[key]) : fallback;
  },
  set(key, value) {
    memory[key] = JSON.stringify(value);
    try { localStorage.setItem("sd." + key, memory[key]); } catch (e) { /* zostaje w pamięci */ }
  }
};

// ---------- TEKST ----------
const ARTICLE = /^(der|die|das|sich|to)\s+/i;
function baseWord(w) { return w.replace(ARTICLE, ""); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function norm(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss")
    .replace(/[.!?,;]+$/g, "").replace(/\s+/g, " ").trim().replace(ARTICLE, "");
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Znajduje słówko (lub jego odmienioną formę: ten sam rdzeń, bez max 3 ostatnich liter) w zdaniu.
function findMatch(word, sent) {
  const b = baseWord(word.toLowerCase());
  const re = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (b.length < 3) { // bardzo krótkie słowa (np. "Ei") – tylko całe słowo
    const m = new RegExp("(^|[^\\p{L}])(" + re(b) + ")(?![\\p{L}])", "iu").exec(sent);
    return m ? { form: m[2], index: m.index + m[1].length } : null;
  }
  for (let cut = 0; cut <= 3 && b.length - cut >= 3; cut++) {
    const m = new RegExp("[\\p{L}]*" + re(b.slice(0, b.length - cut)) + "[\\p{L}]*", "iu").exec(sent);
    if (m) return { form: m[0], index: m.index };
  }
  return null;
}
function findForm(word, sent) { const m = findMatch(word, sent); return m ? m.form : null; }
function hl(sent, word) {
  const m = findMatch(word, sent);
  if (!m) return sent;
  return sent.slice(0, m.index) + "<mark>" + m.form + "</mark>" + sent.slice(m.index + m.form.length);
}
function gapOut(sent, word) {
  const m = findMatch(word, sent);
  if (!m) return sent;
  return sent.slice(0, m.index) + '<span class="gap" role="img" aria-label="luka">?</span>' + sent.slice(m.index + m.form.length);
}

// ---------- MOWA ----------
const hasSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
let voices = [];
let userTapped = false;
["pointerdown", "keydown", "click"].forEach(t => document.addEventListener(t, () => { userTapped = true; }, true));

if (hasSpeech) {
  const loadVoices = () => { voices = speechSynthesis.getVoices(); };
  loadVoices();
  if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", loadVoices);
  else speechSynthesis.onvoiceschanged = loadVoices;
}
let liveUtterances = []; // trzymamy referencje, bo niektóre przeglądarki gubią mowę
const isAndroid = /Android/i.test(navigator.userAgent);
let speechTimer = 0;
const speechWarned = new Set();
function utterance(text, lang, rate) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate || 0.9;
  if (!voices.length) voices = speechSynthesis.getVoices();
  // Na Androidzie wystarczy język: ręcznie wybrany głos bywa niemy.
  if (!isAndroid) {
    const tag = v => v.lang.replace("_", "-").toLowerCase();
    const exact = voices.filter(v => tag(v) === lang.toLowerCase());
    const v = exact.find(v => v.localService) || exact[0] || voices.find(v => tag(v).startsWith(lang.slice(0, 2)));
    if (v) u.voice = v;
  }
  u.onerror = e => { if (e.error && e.error !== "interrupted" && e.error !== "canceled") speechProblem(lang); };
  return u;
}
function speechProblem(lang) {
  if (speechWarned.has(lang)) return;
  speechWarned.add(lang);
  const names = { "de-DE": "niemieckiego", "en-GB": "angielskiego", "pl-PL": "polskiego" };
  const d = document.createElement("div");
  d.setAttribute("role", "alert");
  d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;padding:14px 16px;border-radius:14px;background:#fff7e0;color:#2c2a3a;border:2px solid #6b4f3c;font:16px/1.4 system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.2)";
  d.innerHTML = "🔇 Telefon nie umie odczytać " + (names[lang] || "tego języka") + ". Sprawdź głośność multimediów oraz w ustawieniach telefonu: <b>Język → Zamiana tekstu na mowę</b> (zainstaluj głos). <button type='button' style='margin-top:8px;display:block;padding:8px 14px;border-radius:10px;border:2px solid #6b4f3c;background:#fff;font:inherit'>OK</button>";
  d.querySelector("button").onclick = () => d.remove();
  document.body.appendChild(d);
}
// Pierwsze dotknięcie "budzi" silnik mowy (na Androidzie pierwsza wypowiedź bywa gubiona).
let primed = false;
function primeSpeech() {
  if (primed || !hasSpeech) return;
  primed = true;
  try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* ignorujemy */ }
}
["pointerdown", "keydown"].forEach(t => document.addEventListener(t, primeSpeech, { capture: true, once: true }));
function hasVoiceFor(lang) {
  const list = voices.length ? voices : (hasSpeech ? speechSynthesis.getVoices() : []);
  if (!list.length) return true; // nie wiemy: nie straszymy
  return list.some(v => v.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
}
// items: [[tekst, język, tempo], ...] – czytane po kolei
function speakSeq(items, retry) {
  if (!hasSpeech) { speechProblem(items[0] && items[0][1]); return; }
  clearTimeout(speechTimer);
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  let started = false;
  liveUtterances = items.map(i => utterance(i[0], i[1], i[2]));
  liveUtterances[0].onstart = () => { started = true; };
  if (!hasVoiceFor(items[0][1])) speechProblem(items[0][1]);
  // krótka przerwa po cancel(): Chrome na Androidzie inaczej potrafi zgubić mowę
  speechTimer = setTimeout(() => {
    try { speechSynthesis.resume(); } catch (e) { /* ignorujemy */ }
    liveUtterances.forEach(u => speechSynthesis.speak(u));
    // jeśli nic nie wystartowało, próbujemy jeszcze raz (silnik dopiero się budził)
    if (!retry) setTimeout(() => { if (!started && !speechSynthesis.speaking) speakSeq(items, true); }, 1500);
  }, 80);
}
function speak(text, lang, rate) { speakSeq([[text, lang, rate]]); }
// Automatyczne czytanie dopiero po pierwszym dotknięciu ekranu.
function autoSpeak(items) { if (userTapped) speakSeq(items); }
function stopSpeech() { if (hasSpeech) speechSynthesis.cancel(); }

function sayBtn(text, lang, opts) {
  const o = opts || {};
  const label = o.label || (o.slow ? "Posłuchaj powoli" : "Posłuchaj");
  return `<button type="button" class="say${o.slow ? " slow" : ""}${o.cls ? " " + o.cls : ""}" data-say="${encodeURIComponent(text)}" data-voice="${lang}"${o.slow ? ' data-rate="0.55"' : ""} aria-label="${label}" title="${label}">${typeof illus === "function" ? illus(o.slow ? "🐢" : "🔊") : (o.slow ? "🐢" : "🔊")}</button>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) speak(decodeURIComponent(b.dataset.say), b.dataset.voice, +b.dataset.rate || 0.9);
});

// ---------- EFEKTY ----------
function reducedMotion() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
function confetti(power) {
  if (reducedMotion()) return;
  const c = document.createElement("canvas");
  c.className = "confetti";
  c.width = innerWidth; c.height = innerHeight;
  document.body.appendChild(c);
  const g = c.getContext("2d"), n = Math.round(60 + 150 * power);
  const ps = Array.from({ length: n }, () => ({
    x: Math.random() * c.width, y: -20 - Math.random() * c.height * .6, r: 4 + Math.random() * 6,
    vy: 3 + Math.random() * 4, vx: -2 + Math.random() * 4, rot: Math.random() * 6, col: `hsl(${Math.random() * 360},90%,60%)`
  }));
  let t = 0;
  (function frame() {
    g.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += .1;
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
      g.fillStyle = p.col; g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); g.restore();
    });
    if (++t < 220) requestAnimationFrame(frame); else c.remove();
  })();
}

// ---------- JĘZYKI ----------
function allLangs() { return Object.values(window.LANG_DATA || {}); }
function hasLangChoice(app) { return !!store.get(app + ".langs", null); }
function getLangs(app) {
  const saved = store.get(app + ".langs", null), all = allLangs();
  const on = all.filter(l => Array.isArray(saved) && saved.includes(l.code));
  return on.length ? on : all;
}
// Ekran ustawień: duże kafle z flagami; przynajmniej jeden zostaje włączony.
function renderLangSettings(view, app, onDone) {
  let on = getLangs(app).map(l => l.code);
  const title = "Których języków chcesz się uczyć?";
  function draw(focusCode) {
    view.innerHTML = `<section class="settings">
      <h1>${title} ${sayBtn(title, "pl-PL", { cls: "inline" })}</h1>
      <div class="langtiles">${allLangs().map(l => `
        <button type="button" class="langtile" data-code="${l.code}" aria-pressed="${on.includes(l.code)}">
          <span class="flag" aria-hidden="true">${l.flag}</span>
          <span class="name">${l.name}</span>
          <span class="tick" aria-hidden="true">${on.includes(l.code) ? "✓" : ""}</span>
        </button>`).join("")}</div>
      <p class="hint" id="langhint" role="status">Możesz wybrać jeden albo kilka.</p>
      <button type="button" class="primary done">Gotowe ✓</button>
    </section>`;
    view.querySelectorAll(".langtile").forEach(b => b.onclick = () => {
      const code = b.dataset.code;
      if (on.includes(code)) {
        if (on.length === 1) {
          view.querySelector("#langhint").textContent = "Przynajmniej jeden język musi być włączony.";
          b.classList.add("wiggle");
          setTimeout(() => b.classList.remove("wiggle"), 500);
          return;
        }
        on = on.filter(c => c !== code);
      } else on.push(code);
      draw(code);
    });
    view.querySelector(".done").onclick = () => { store.set(app + ".langs", on); onDone(); };
    if (focusCode) view.querySelector(`[data-code="${focusCode}"]`).focus();
  }
  draw();
}

// ---------- NAWIGACJA PO DNIACH ----------
function initNav(onDate, onSettings) {
  document.getElementById("prev").onclick = () => onDate(-1);
  document.getElementById("next").onclick = () => onDate(1);
  document.getElementById("today").onclick = () => onDate(0);
  document.getElementById("settings").onclick = onSettings;
}

// ---------- LEITNER ----------
// boxes: { "de|der Hund": {box, first, seen, up} }. Dobrze = pudełko wyżej (raz na tydzień), źle = pudełko 1.
function leitnerMove(boxes, key, ok, week) {
  const e = boxes[key] || { box: 1, first: week, seen: week, up: null };
  if (!ok) { e.box = 1; e.up = null; }
  else if (e.up !== week) { e.box = Math.min(5, e.box + 1); e.up = week; }
  e.first = Math.min(e.first, week);
  e.seen = week;
  boxes[key] = e;
}
// Wcześniejsze słówka z najniższych pudełek (bez słówek z tego tygodnia).
function leitnerPick(boxes, lang, week, n) {
  const thisWeek = weekWords(lang, week).map(w => w.w);
  const entry = w => boxes[lang.code + "|" + w.w];
  return lang.words
    .filter(w => entry(w) && entry(w).first < week && !thisWeek.includes(w.w))
    .sort((a, b) => entry(a).box - entry(b).box || entry(a).seen - entry(b).seen)
    .slice(0, n);
}

// ---------- OFFLINE (service worker tylko na https i localhost) ----------
(function () {
  const src = document.currentScript && document.currentScript.src;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  if (!src || !("serviceWorker" in navigator) || (location.protocol !== "https:" && !local)) return;
  addEventListener("load", () => navigator.serviceWorker.register(new URL("../sw.js", src).href).catch(() => {}));
})();
