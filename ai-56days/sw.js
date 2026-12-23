const C = 'ai56-3';
const FILES = ['./', 'style.css', 'data1.js', 'data2.js', 'data3.js', 'make.js', 'hub-data.js', 'hub.js', 'hub.css', 'title.woff2', 'case.js', 'case/a_radar.webp', 'case/b_radar.webp', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'privacy.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('ai56-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./'))));
});
