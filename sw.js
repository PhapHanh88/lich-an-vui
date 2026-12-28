const CACHE_NAME = 'lich-an-vui-v2026-12-28-v29';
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
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        ASSETS.map((a) => cache.add(new Request(a, { cache: 'reload' })))
      ))
  );
});

// Bản mới chờ người dùng bấm "Cập nhật" rồi mới thay, không tự tải lại trang lúc đang xem.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lich-an-vui-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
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

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirst(request, url)) {
    // Mạng trước; mạng chậm quá 3 giây hoặc mất mạng thì mở ngay bản đã lưu.
    const saved = () => caches.match(request, { ignoreSearch: true })
      .then((c) => c || (request.mode === 'navigate' ? caches.match('./index.html').then((p) => p || caches.match('./')) : undefined));
    const net = fetch(request).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {}));
      }
      return res;
    });
    net.catch(() => {});
    const slow = new Promise((r) => setTimeout(r, 3000)).then(saved).then((c) => c || net);
    event.respondWith(Promise.race([net.then((res) => (res.status >= 500 ? saved().then((c) => c || res) : res)), slow])
      .catch(() => saved().then((c) => c || Response.error())));
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return res;
      });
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
