// Bump VERSION after editing any file so phones pick up the change.
const VERSION = "selah-6";
const FILES = ["./", "index.html", "style.css", "app.js", "prayers.js", "manifest.webmanifest", "art.webp", "kerahiman.webp", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/literata.woff2", "fonts/literata-italic.woff2"];

self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first so edits show up when the PC is reachable; cache when it isn't.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((r) => {
    const copy = r.clone();
    caches.open(VERSION).then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
