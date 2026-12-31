// Offline cache. CACHE is stamped by build.py on every build, so a new upload replaces the old copy.
// Other apps may live under the same origin (e.g. /ashtavakra/), so this touches only its own
// pages, files and caches.
const BASE = new URL(self.registration.scope).pathname;
// the cache name carries the folder ("gita-/gita/-…"), so the root clean-up of the old root-scoped
// caches ("gita-<stamp>") can never touch it
const PREFIX = "gita-" + BASE + "-";
const CACHE = PREFIX + "20261231101215";
// versioned with the same stamp the pages use (app.js?v=…), so the precache holds exactly what new pages ask for
const V = "?v=20261231101215";
const CORE = ["", "app.css" + V, "app.js" + V, "verses.json" + V, "hubs.json" + V, "questions.json" + V, "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon.svg"].map(p => BASE + p);
const MINE = new Set(["", "app.css", "app.js", "verses.json", "hubs.json", "questions.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon.svg"].map(p => BASE + p));
const LAZY = ["exp/", "img/"].map(p => BASE + p);   // explanations and chapter paintings: cached as they are visited
const ROUTES = ["chapter/", "topic/", "explore/", "people-and-ideas/", "search/", "saved/", "about/", "questions/"].map(p => BASE + p);
const isPage = p => p === BASE || p === BASE + "index.html" || ROUTES.some(r => p.startsWith(r));
const CDN = [];   // nothing is fetched from other servers any more (fonts and d3 are served by the site since 31 Dec 2026)
// the site's own fonts (/shared/webfonts/ since 31 Dec 2026): kept like our own files, so reading offline keeps its typefaces
const FONTS = "/shared/webfonts/";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // pages: network first so updates arrive; offline, the saved page or else the app shell,
  // which renders any verse from the cached data
  if (req.mode === "navigate") {
    if (url.origin !== self.location.origin || !isPage(url.pathname)) return;
    e.respondWith(caches.open(CACHE).then(c => fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone()); return res;
    }).catch(() => c.match(req).then(hit => hit || c.match(BASE)))));
    return;
  }

  // own files: answer from the cache at once, refresh it in the background
  if (url.origin === self.location.origin) {
    if (!MINE.has(url.pathname) && !LAZY.some(d => url.pathname.startsWith(d)) && !url.pathname.startsWith(FONTS) && url.pathname !== "/shared/d3.min.js") return;
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }

  // fonts and the d3 library: keep the first copy fetched
  if (CDN.includes(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res;
    }))));
  }
});
