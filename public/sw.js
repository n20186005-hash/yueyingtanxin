const CACHE = 'yueyingtanxin-v2';
const PRECACHE = ['/', '/images/og.webp', '/favicon.svg', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 導覽請求：保留伺服器狀態；離線時只使用同一網址的成功頁面。
  if (request.mode === 'navigate') {
    const navigation = fetch(request);
    event.waitUntil(navigation.then(async (response) => {
      if (response.ok) {
        const copy = response.clone();
        const cache = await caches.open(CACHE);
        await cache.put(request, copy);
      } else if (response.status === 404) {
        const cache = await caches.open(CACHE);
        await cache.delete(request);
      }
    }).catch(() => {}));
    event.respondWith(navigation.catch(async () => {
      const cached = await caches.match(request);
      return cached ?? new Response('目前處於離線狀態，無法開啟這個頁面。請連線後重試。', {
        status: 503,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    }));
    return;
  }

  // 靜態資源：快取優先，回源後補入快取。
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response.ok && (url.pathname.startsWith('/images/') || url.pathname.startsWith('/_astro/'))) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
