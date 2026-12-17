# Słówko dnia 🇩🇪🇬🇧

**PL** · [English below](#english)

Darmowa, otwarta aplikacja do nauki niemieckiego i angielskiego dla dzieci. Codziennie nowe słówko (pn–sb), w niedzielę quiz z całego tygodnia. Bez kont, bez reklam, bez zbierania danych – wszystko zostaje na urządzeniu dziecka.

- **Maluch (6+)** – obrazki, słuchanie wymowy, quizy na dotyk (bez pisania).
- **Junior (10+)** – słówka w zdaniach, własne zdania z podkreślaniem błędów, quizy z luką, nagrody (kolekcjonowanie teł), jasny/ciemny motyw.
- 156 słówek na język w każdej aplikacji (26 tygodni), wymowa z głosów zainstalowanych w systemie.

## Jak z tego korzystać

### Opcja 1: otwórz na laptopie (bez instalowania)
1. Kliknij zielony przycisk **Code → Download ZIP** i rozpakuj.
2. Otwórz plik `index.html` w Chrome, Edge, Safari lub Firefox (dwuklik lub „Otwórz za pomocą”).

### Opcja 2: zainstaluj jak aplikację (Android / macOS)
Aplikacja działa jako PWA, więc nie potrzeba sklepu. Otwórz stronę z adresu GitHub Pages
(`https://agnieszka-m.github.io/slowko-dnia/`), potem:
- **Android (Chrome):** menu ⋮ → **Dodaj do ekranu głównego** / **Zainstaluj aplikację**.
- **macOS (Safari):** **Plik → Dodaj do Docka**. **Chrome/Edge:** ikona instalacji w pasku adresu.

Po pierwszym otwarciu aplikacja działa także offline.

### Dla właściciela repozytorium: włączenie GitHub Pages
**Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save.**

## Dla programistów
Czysty HTML/CSS/JS, bez budowania, bez zależności i bez sieci. Słówka dnia wynikają z daty (poniedziałek 2024-01-01 jako początek), a `?date=RRRR-MM-DD` pozwala testować dowolny dzień. Nowe słówka dopisuj **na końcu** list w `maluch/words-*.js` i `junior/words-*.js`, żeby nie przesunąć przeszłych dni. Po zmianie plików zwiększ numer `CACHE` w `sw.js`. Nowy język to nowy plik ze słówkami i jedna linia `<script>`.

Tła nagród: motywy nordyckie, słowiańskie i w stylu manga. Wszystkie ilustracje i grafiki są oryginalne, stworzone na potrzeby tego projektu.

Licencja: MIT.

---

## English

A free, open-source vocabulary app for kids learning German and English (Polish-language interface). One new word a day (Mon–Sat), and a Sunday quiz covering the week's words. No accounts, ads or tracking – everything stays on the child's device.

- **Maluch (ages 6+)** – pictures, audio pronunciation, tap-only quizzes.
- **Junior (ages 10+)** – words in sentences, write your own sentence with live error underlining, fill-in-the-gap quizzes, collectable reward backgrounds, light/dark theme.

### Option 1: open on a laptop
Click **Code → Download ZIP**, unzip, and open `index.html` in any modern browser.

### Option 2: install on Android / macOS
Open the GitHub Pages site (`https://agnieszka-m.github.io/slowko-dnia/`), then:
- **Android (Chrome):** ⋮ menu → *Add to Home screen* / *Install app*.
- **macOS (Safari):** *File → Add to Dock*. **Chrome/Edge:** use the install icon in the address bar.

It works offline after the first visit.

Plain HTML/CSS/JS, no build step. Append new words to the *end* of the word lists so past days never change. Bump `CACHE` in `sw.js` after any change. License: MIT.
