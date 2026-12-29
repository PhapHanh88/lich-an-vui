const CACHE_NAME = 'lich-an-vui-v2026-12-29-v31';
const ASSETS = [
  './',
  './index.html',
  './proverbs.js',
  './manifest.json',
  './icon.png',
  './icon-192.png',
  './icon-maskable.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS) {
        try {
          const res = await fetch(new Request(asset, { cache: 'reload' }));
          if (res && res.ok) await cache.put(asset, res);
        } catch {}
      }
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('lich-an-vui-') && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isNetworkFirst(request, url) {
  return (
    request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json')
  );
}

async function networkFirst(request, event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await caches.match(request, { ignoreSearch: true })
    || (request.mode === 'navigate' ? (await caches.match('./index.html') || await caches.match('./')) : null);

  const fetchPromise = fetch(request).then((res) => {
    if (res && res.ok) {
      event.waitUntil(cache.put(request, res.clone()).catch(() => {}));
    }
    return res;
  }).catch(() => null);

  const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(null), 3000));
  const netRes = await Promise.race([fetchPromise, timeoutPromise]);

  if (netRes && netRes.ok) return netRes;
  if (cached) return cached;

  const fallbackNet = await fetchPromise;
  return fallbackNet || cached || Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirst(request, url)) {
    event.respondWith(networkFirst(request, event));
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(async (cached) => {
      if (cached) return cached;
      try {
        const res = await fetch(request);
        if (res && res.ok) {
          const cache = await caches.open(CACHE_NAME);
          event.waitUntil(cache.put(request, res.clone()).catch(() => {}));
        }
        return res;
      } catch {
        return Response.error();
      }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((list) => (list.length ? list[0].focus() : self.clients.openWindow('./')))
  );
});
