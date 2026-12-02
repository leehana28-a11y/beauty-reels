const CACHE_NAME = "gpnai-v20261202-v4pro-clean";
const ASSETS = ["./", "./index.html", "./gallery.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./demo_before.jpg", "./demo_after.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
