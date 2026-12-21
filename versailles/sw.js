// Serves the guide from the cache that guide.js fills; falls back to the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const nav = e.request.mode === 'navigate';
  // Pages and code: network first so fixes arrive; media: cache first.
  if (/\.(mp3|jpg|png)$/.test(new URL(e.request.url).pathname)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  } else {
    e.respondWith((async () => {
      const cached = await caches.match(e.request, {ignoreSearch: true}) || (nav && await caches.match('index.html'));
      const net = fetch(e.request);
      if (!cached) return net;
      net.catch(() => {});
      return Promise.race([net.then(r => r.ok ? r : cached), new Promise(r => setTimeout(() => r(cached), 2500))]).catch(() => cached);
    })());
  }
});
