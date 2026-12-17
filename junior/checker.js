// Sprawdzacz zdań dla Juniora (klasyczny skrypt, bez modułów). Wymaga: shared/core.js (findMatch, baseWord, esc),
// LANG_DATA oraz CHECK_DATA (junior/checkerdata.js).
// UCZCIWIE: słownik to wyłącznie słownictwo aplikacji (słówka + zdania przykładowe) + CHECK_DATA.
// Literówki w słowach spoza tego słownika wykrywa wbudowany sprawdzacz pisowni urządzenia (spellcheck),
// który strona hosta włącza osobno. Ten moduł celowo woli przegapić błąd niż zgłosić błąd w poprawnym zdaniu.
(function () {
  const TOK = /[\p{L}][\p{L}'’-]*/gu;
  const isL = ch => !!ch && /\p{L}/u.test(ch);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const cache = {};
  // Niemieckie przyimki będące też przedrostkami (Umweg, Einkauf...) – nie dzielimy ich jako "sklejone".
  const DE_PREFIX = new Set("an auf aus bei mit nach vor zu über unter um durch gegen hinter ein her hin ab in im am".split(" "));
  // Angielskie słowa złożone, które wyglądają na sklejone (func + słowo).
  const EN_OK = new Set(("another anyone anything anywhere anybody everyone everything everybody everywhere somebody someone " +
    "something somewhere sometime nobody nothing nowhere understand forget forgot forgive become before beside however " +
    "whatever whenever whoever wherever herself himself itself without within inside outside into onto upon online " +
    "alike along alone across around afraid asleep awake aside ahead apart overall overcome income input output " +
    "underline undergo upset upstairs download another therefore thereby").split(" "));
  const SHORT = new Set("we he it my me to in on at du er es wir ihr ich".split(" "));
  const ABBR = /(^|[^\p{L}])(?:\p{L}|ca|bzw|usw|etc|nr|dr|mr|mrs|ms|st|vs|sog|evtl|ggf|inkl|max|min)$/iu;

  function dl(a, b, max) { // odległość Damerau–Levenshteina (OSA); zwraca max+1, gdy większa
    if (Math.abs(a.length - b.length) > max) return max + 1;
    const d = [];
    for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  // Różnica tylko w końcówce (odmiana): wspólny przedrostek + reszty <=3 litery; wyjątek: podmiana w końcówce
  // z tą samą ostatnią literą (mashe/mache) to literówka, a nie odmiana.
  function inflection(a, b) {
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    const ra = a.slice(p), rb = b.slice(p);
    if (ra.length > 3 || rb.length > 3) return false;
    if (!ra || !rb) return true;
    return !(ra.length === rb.length && ra[ra.length - 1] === rb[rb.length - 1]);
  }
  // Znana forma: słowo słownikowe + typowa końcówka (likes, raining, gehst, kleinen...).
  const SUF = { en: ["s", "es", "ed", "d", "ing", "ly", "er", "est", "ies", "ier"], de: ["e", "en", "n", "t", "st", "te", "ten", "er", "es", "em", "s", "est", "et"] };
  function known(t, D, code) {
    if (D.dict.has(t)) return true;
    for (const x of SUF[code] || []) {
      if (t.length - x.length < 3 || !t.endsWith(x)) continue;
      const st = t.slice(0, -x.length);
      if (D.dict.has(st) || D.dict.has(st + "e") || D.dict.has(st.slice(0, -1)) && st.slice(-1) === st.slice(-2, -1)) return true;
      if (x === "ies" && D.dict.has(st + "y")) return true;
    }
    return false;
  }
  function tokens(s) {
    const out = [];
    for (const m of s.matchAll(TOK)) {
      let t = m[0].replace(/[-'’]+$/, "");
      out.push({ raw: t, t: t.toLowerCase().replace(/’/g, "'"), start: m.index, end: m.index + t.length });
    }
    return out;
  }
  function build(lang) {
    const code = lang.code;
    if (cache[code]) return cache[code];
    const cd = (window.CHECK_DATA || {})[code] || { func: [], common: [] };
    const dict = new Set(), func = new Set(cd.func), nouns = new Set(), lowerSeen = new Set();
    const add = s => { for (const k of tokens(s)) dict.add(k.t); };
    cd.func.concat(cd.common).forEach(x => dict.add(x));
    for (const w of lang.words) {
      add(w.w);
      if (code === "de" && /^(der|die|das)\s/i.test(w.w)) nouns.add(baseWord(w.w).toLowerCase());
      for (const ex of w.ex || []) {
        add(ex[0]);
        if (code === "de") for (const k of tokens(ex[0])) {
          if (k.start > 0 && isL(ex[0][k.start]) && ex[0][k.start] === ex[0][k.start].toLowerCase()) lowerSeen.add(k.t);
          else if (k.start > 0 && !/[.!?]\s*$/.test(ex[0].slice(0, k.start))) nouns.add(k.t);
        }
      }
    }
    for (const x of dict) if (func.has(x) || lowerSeen.has(x) || cd.common.includes(x)) nouns.delete(x);
    const byLen = {};
    for (const x of dict) (byLen[x.length] = byLen[x.length] || []).push(x);
    return (cache[code] = { dict, func, nouns, byLen });
  }
  function closest(t, D, word) {
    const max = t.length >= 7 ? 2 : 1;
    let best = null, bd = 9;
    for (let L = t.length - max; L <= t.length + max; L++) for (const c of D.byLen[L] || []) {
      if (c === t || c.startsWith(t) || t.startsWith(c) || inflection(t, c)) continue;
      if (t.length <= 5 && c[0] !== t[0]) continue;
      const d = dl(t, c, max);
      if (d > max) continue;
      const lesson = word && baseWord(word.w).toLowerCase() === c;
      if (d < bd || (d === bd && lesson)) { best = c; bd = d; }
    }
    return best;
  }
  function splitGlued(t, D, code) {
    if (code === "en" && EN_OK.has(t)) return null;
    for (let i = 1; i < t.length; i++) {
      const a = t.slice(0, i), b = t.slice(i);
      if (!D.dict.has(a) || !D.dict.has(b) || !(D.func.has(a) || D.func.has(b))) continue;
      const okLen = (a === "i" && code === "en" && b.length >= 3) ||
        (a.length >= 3 && b.length >= 3) ||
        (SHORT.has(a) && b.length >= 4 && D.func.has(a)) || (SHORT.has(b) && a.length >= 4 && D.func.has(b));
      if (!okLen) continue;
      if (code === "de" && DE_PREFIX.has(a) && !D.func.has(b)) continue;
      if (code === "de" && DE_PREFIX.has(a) && a.length < 4 && b.length < 5) continue;
      return a + " " + b;
    }
    return null;
  }

  window.checkSentence = function (text, lang, word, caret) {
    const issues = [], seen = new Set();
    const push = (start, end, type, msg, suggestion) => {
      const key = type + start + ":" + end;
      if (seen.has(key)) return;
      seen.add(key);
      issues.push(suggestion ? { start, end, type, msg, suggestion } : { start, end, type, msg });
    };
    if (!text || !lang) return issues;
    const D = build(lang), code = lang.code;
    let m;
    // 1. brak spacji po znaku interpunkcyjnym
    const r1 = /[.,!?;:](?=\p{L})/gu;
    while ((m = r1.exec(text))) {
      const i = m.index, pre = text.slice(0, i);
      if (text[i - 1] === ".") continue; // wielokropek
      if (m[0] === "." && (ABBR.test(pre) && /^\p{L}\./u.test(text.slice(i + 1)) || /^\p{L}\./u.test(text.slice(i + 1)) && /(^|[^\p{L}])\p{L}$/u.test(pre))) continue;
      if (m[0] === "." && /[\p{L}\d]\.\p{L}{2,4}\b/u.test(text.slice(Math.max(0, i - 1), i + 6)) && /\.(com|de|pl|org|net|co|uk)\b/i.test(text.slice(i, i + 5))) continue;
      push(i, i + 1, "space", "Po znaku interpunkcyjnym brakuje spacji.", m[0] + " ");
    }
    // 2. podwójne spacje, spacja przed znakiem interpunkcyjnym
    const r2 = /[ \t]{2,}/g;
    while ((m = r2.exec(text))) push(m.index, m.index + m[0].length, "space", "Za dużo spacji.", " ");
    const r3 = /(?<=[^\s]) (?=[,.!?;:](?!\.)(?:\s|$))/g;
    while ((m = r3.exec(text))) push(m.index, m.index + 1, "space", "Nie stawiamy spacji przed znakiem interpunkcyjnym.", "");
    // 3. wielka litera na początku zdania
    const starts = new Set();
    const first = /^[\s"'„“(\[¿¡-]*(?=\p{L})/u.exec(text);
    if (first) starts.add(first[0].length);
    const r4 = /(?<![.\d])([!?]+|\.)(["'”“)\]]*)\s+(?=\p{L})/gu;
    while ((m = r4.exec(text))) {
      if (m[1] === "." && (ABBR.test(text.slice(0, m.index)) || text[m.index - 1] === ".")) continue;
      starts.add(m.index + m[0].length);
    }
    for (const s of starts) {
      const ch = text[s];
      if (isL(ch) && ch === ch.toLowerCase() && ch !== ch.toUpperCase())
        push(s, s + 1, "space", "Zdanie zaczynamy wielką literą.", ch.toUpperCase());
    }
    const toks = tokens(text);
    toks.forEach((k, idx) => {
      const prev = toks[idx - 1];
      // English: "i" -> "I"
      if (code === "en" && /^i('|$)/.test(k.t) && text[k.start] === "i" && !starts.has(k.start))
        push(k.start, k.start + 1, "space", "Zaimek „I” piszemy wielką literą.", "I");
      // 4. powtórzone słowo
      if (prev && prev.t === k.t && /^\s+$/.test(text.slice(prev.end, k.start)) && !(code === "en" && (k.t === "had" || k.t === "that")))
        push(k.start, k.end, "space", "To samo słowo dwa razy pod rząd.", "");
      // 5. niemieckie rzeczowniki wielką literą
      const ch = text[k.start];
      if (code === "de" && D.nouns.has(k.t) && ch === ch.toLowerCase() && !starts.has(k.start))
        push(k.start, k.start + 1, "typo", "Rzeczowniki po niemiecku piszemy wielką literą.", ch.toUpperCase());
      // typing: słowo w trakcie pisania
      if (caret === k.end && isL(text[k.end - 1])) return;
      if (known(k.t, D, code) || /['’-]/.test(k.t) || k.t.length < 2) return;
      if (word) { const fm = findMatch(word.w, k.raw); if (fm && fm.form.length === k.raw.length) return; }
      // 6. sklejone słowa
      const g = ch !== ch.toLowerCase() && !starts.has(k.start) ? null : splitGlued(k.t, D, code);
      if (g) { push(k.start, k.end, "space", "Wygląda na sklejone słowa – rozdziel je spacją.", g); return; }
      // 7. literówka
      if (k.t.length < 4) return;
      const isCap = ch !== ch.toLowerCase();
      if (isCap && (k.t.length <= 5 || (code === "en" && !starts.has(k.start)))) return;
      const c = closest(k.t, D, word);
      if (c) push(k.start, k.end, "typo", "Sprawdź pisownię – może: " + c, c);
    });
    return issues.sort((a, b) => a.start - b.start || a.end - b.end);
  };

  window.checkerHint = function (text, lang, word) {
    if (!text || !text.trim() || !word) return "";
    return findMatch(word.w, text) ? "" : "💡 Spróbuj użyć słówka „" + word.w + "”.";
  };

  window.renderBackdrop = function (text, issues) {
    let out = "", pos = 0;
    for (const is of issues || []) {
      if (is.start < pos || is.end > text.length || is.end <= is.start) continue;
      out += esc(text.slice(pos, is.start)) + '<span class="chk chk-' + (is.type === "typo" ? "typo" : "space") +
        '" title="' + esc(is.msg) + '">' + esc(text.slice(is.start, is.end)) + "</span>";
      pos = is.end;
    }
    return out + esc(text.slice(pos)) + "\n";
  };
})();
