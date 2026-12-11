const cacheName = 'retro-rally-offline-v1';
const base = self.registration.scope;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  const navigation = request.mode === 'navigate' && [base, `${base}index.html`].includes(`${url.origin}${url.pathname}`);
  if (request.method !== 'GET' || (!navigation && !request.url.startsWith(`${base}assets/`))) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (navigation) return fetch(request).catch(() => cache.match(base));
    // Build assets are identical regardless of the request's Origin header.
    return await cache.match(request.url) || fetch(request);
  })());
});
