const CACHE_NAME = 'lich-an-vui-v50';
const urls = [
  './',
  './index.html',
  './personal.js',
  './personal.css',
  './phuc.webp',
  './loc.webp',
  './tai.webp',
  './trio.webp',
  './gold.webp',
  './ship.webp',
  './en-phuc.webp',
  './en-loc.webp',
  './en-tai.webp',
  './en-trio.webp',
  './en-gold.webp',
  './animals.webp',
  './proverbs.js',
  './manifest.json',
  './icon.jpeg',
  './icon-192.jpeg',
  './icon-maskable.jpeg'
];
const assets = new Set(urls.map(p => new URL(p, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await Promise.allSettled(
        urls.map(async url => {
          const res = await fetch(new Request(url, { cache: 'reload' }));
          if (res.ok) await cache.put(url, res);
        })
      );
    })
  );
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('lich-an-vui-') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const r = event.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  u.search = '';
  u.hash = '';
  if (!assets.has(u.href)) return;

  const isDoc = r.mode === 'navigate' || u.pathname.endsWith('.html');
  if (isDoc) {
    event.respondWith(
      fetch(r)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(u.href, copy));
          }
          return res;
        })
        .catch(() => caches.match(u.href, { cacheName: CACHE_NAME }))
    );
    return;
  }

  event.respondWith(
    caches.match(u.href, { cacheName: CACHE_NAME })
      .then(hit => hit || fetch(r).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(u.href, copy));
        }
        return res;
      }))
      .catch(() => Response.error())
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const win = (await self.clients.matchAll({ type: 'window' })).find(w => w.url.startsWith(self.registration.scope));
    if (!win) return self.clients.openWindow('./?reminders=1');
    await win.focus();
    win.postMessage('reminders32');
  })());
});
