/* Offline-Modus torsten-fink.de: speichert nur die Golf-Rechner, erst nach Klick auf „Offline speichern“. */
const CACHE = 'tf-golf-offline-v1';
const FILES = [
  "/tools/handicap-rechner.html",
  "/tools/handicap-calculator.html",
  "/tools/stableford-rechner.html",
  "/tools/golf-physik.html",
  "/tools/schlaegerdistanzen.html",
  "/offline.html",
  "/manifest.webmanifest",
  "/assets/js/offline.js",
  "/assets/css/offline.css",
  "/assets/images/brand/icon-192.png",
  "/assets/images/brand/icon-512.png",
  "/assets/css/fonts.css",
  "/assets/css/story.css",
  "/assets/fonts/ibm-plex-mono-latin-400-normal.woff2",
  "/assets/fonts/ibm-plex-mono-latin-500-normal.woff2",
  "/assets/fonts/ibm-plex-mono-latin-ext-400-normal.woff2",
  "/assets/fonts/ibm-plex-mono-latin-ext-500-normal.woff2",
  "/assets/fonts/instrument-sans-latin-400-italic.woff2",
  "/assets/fonts/instrument-sans-latin-400-normal.woff2",
  "/assets/fonts/instrument-sans-latin-500-normal.woff2",
  "/assets/fonts/instrument-sans-latin-600-normal.woff2",
  "/assets/fonts/instrument-sans-latin-ext-400-italic.woff2",
  "/assets/fonts/instrument-sans-latin-ext-400-normal.woff2",
  "/assets/fonts/instrument-sans-latin-ext-500-normal.woff2",
  "/assets/fonts/instrument-sans-latin-ext-600-normal.woff2",
  "/assets/fonts/syne-latin-500-normal.woff2",
  "/assets/fonts/syne-latin-700-normal.woff2",
  "/assets/fonts/syne-latin-800-normal.woff2",
  "/assets/fonts/syne-latin-ext-500-normal.woff2",
  "/assets/fonts/syne-latin-ext-700-normal.woff2",
  "/assets/fonts/syne-latin-ext-800-normal.woff2",
  "/assets/images/brand/apple-touch-icon.png",
  "/assets/images/brand/favicon.svg",
  "/assets/images/tools/golf-physik-flugbahnen-2x.webp",
  "/assets/images/tools/golf-physik-flugbahnen.webp"
];
const LIST = new Set(FILES);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('tf-golf-offline-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          // Umami und alles Fremde: nicht anfassen
  const path = url.pathname;

  if (req.mode === 'navigate') {                             // Seiten: erst Netz, dann Speicher, sonst Übersicht
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok && LIST.has(path)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(path, copy)); }
        return res;
      }).catch(() => caches.match(path).then(hit => hit || caches.match('/offline.html')))
    );
    return;
  }

  if (LIST.has(path)) {                                       // Dateien der Rechner: sofort aus dem Speicher, im Hintergrund auffrischen
    e.respondWith(caches.match(path).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(path, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
