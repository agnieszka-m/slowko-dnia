// Offline: najpierw pamięć podręczna. Po każdej zmianie plików podbij numer wersji.
const CACHE = "slowko-v17";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "shared/base.css",
  "shared/avatar.css",
  "shared/core.js",
  "shared/illus.js",
  "shared/avatar.js",
  "maluch/",
  "maluch/index.html",
  "maluch/words-de.js",
  "maluch/words-en.js",
  "maluch/outfits-1.js",
  "maluch/outfits-2.js",
  "maluch/outfits-3.js",
  "junior/",
  "junior/index.html",
  "junior/words-de.js",
  "junior/words-en.js",
  "junior/checkerdata.js",
  "junior/checker.js",
  "junior/nordic-art-1.js",
  "junior/nordic-art-2.js",
  "junior/slavic-art.js",
  "junior/manga-art.js",
  "junior/rewards.js",
  "junior/outfits-1.js",
  "junior/outfits-2.js",
  "junior/outfits-3.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(FILES.map(async file => {
        let res = await fetch(file, { cache: "reload" });
        if (!res.ok) throw new Error("Brak pliku: " + file);
        // przekierowanej odpowiedzi nie można użyć przy nawigacji
        if (res.redirected) res = new Response(await res.blob(), { status: res.status, headers: res.headers });
        await cache.put(file, res);
      })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("slowko-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(req, { ignoreSearch: true }))
      .then(hit => hit || fetch(req))
  );
});
