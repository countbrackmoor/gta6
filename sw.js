// GTA VI Guide — service worker
// Page: network-first (3.5 s timeout) so updates land when online; cached copy when offline.
// Same-folder files and the shared ../nav.js: cache-first. Google Fonts: stale-while-revalidate.
// Anything else (MapGenie / GTABoss map links) is not intercepted.
const CACHE = 'gta6-guide-4.8.1';
// PNG icons are cached on first use, so a missing file can't block install.
const SHELL = ['./', './manifest.webmanifest', './icons/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('gta6-guide-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  const inScope = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);

  if (req.mode === 'navigate' && inScope) {
    const isRoot = url.pathname === scope.pathname || url.pathname === scope.pathname + 'index.html';
    const key = isRoot ? scope.pathname : url.pathname;
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        // no-cache: revalidate with the server so a new release shows on the first open, not after the HTTP cache expires.
        const res = await Promise.race([fetch(req, { cache: 'no-cache' }), timeout(3500)]);
        if (res && res.ok) cache.put(key, res.clone());
        return res;
      } catch (err) {
        return (await cache.match(key)) || (await cache.match(scope.pathname)) || Response.error();
      }
    })());
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })());
    return;
  }

  if (inScope || (url.origin === scope.origin && url.pathname === '/nav.js')) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      const net = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; });
      if (hit) { net.catch(() => {}); return hit; }
      return net;
    })());
  }
});
