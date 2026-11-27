// Service Worker - Pure Chart Trader PWA
const CACHE_NAME = 'pct-cache-v1';

// Core assets to pre-cache immediately
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './market-rotation.html',
  './market-overview.html',
  './terminal.html',
  './data/market_macro.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon.svg',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap'
];

// 1. Install Event: Precache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return Promise.allSettled(
          PRECACHE_ASSETS.map((url) =>
            cache.add(url).catch((err) => {
              console.warn(`[SW] Gagal pre-cache URL: ${url}`, err);
            })
          )
        );
      })
      .then(() => self.skipWaiting())
  );
});

// 2. Activate Event: Clean up outdated caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log(`[SW] Menghapus cache lama: ${name}`);
            return caches.delete(name);
          })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Fetch Event: Stale-While-Revalidate with Cache-First Fallback
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Hanya proses GET requests
  if (req.method !== 'GET') return;

  // Abaikan chrome-extension atau skema selain http/https
  if (!req.url.startsWith('http')) return;

  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      // Fetch dari jaringan secara background untuk memperbarui cache (Stale-While-Revalidate)
      const fetchPromise = fetch(req)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Jika offline dan request halaman dokumen (HTML), berikan index.html dari cache jika tidak ada cache langsung
          if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
            return cachedResponse || caches.match('./index.html');
          }
        });

      // Kembalikan versi cache jika ada, jika tidak tunggu jaringan
      return cachedResponse || fetchPromise;
    })
  );
});
