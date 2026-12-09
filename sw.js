// Permet au site de marcher sans internet une fois ouvert une première fois.
importScripts("sourates.js");
const CACHE = "mot-a-mot-" + self.VERSION;
const FILES = [
  "./", "index.html", "sourates.js", "manifest.webmanifest", "assets/fonts.css",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/maskable-512.png", "assets/icons/apple-touch-icon.png",
  "assets/fonts/amiri-1bb63954.woff2",
  "assets/fonts/amiri-2130cd5d.woff2",
  "assets/fonts/amiri-5c784647.woff2",
  "assets/fonts/amiri-67f37374.woff2",
  "assets/fonts/amiri-b2c3044b.woff2",
  "assets/fonts/amiri-d1c56a60.woff2",
  "assets/fonts/amiriquran-20a50d5d.woff2",
  "assets/fonts/amiriquran-efb771b9.woff2",
  "assets/fonts/literata-068fa6ee.woff2",
  "assets/fonts/literata-0cb5b228.woff2",
  "assets/fonts/literata-0f2b9d19.woff2",
  "assets/fonts/literata-52cff288.woff2",
  "assets/fonts/literata-5357d061.woff2",
  "assets/fonts/literata-60302421.woff2",
  "assets/fonts/literata-7bd786dd.woff2",
  ...self.SOURATES.map(s => s.page),
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  })));
});
