// Service Worker - Surat Yasin Virtual Wasturi bin Supardi
// Versi: v2 - Toleran precache agar install PWA tidak gagal karena 1 aset hilang
const CACHE_NAME = 'yasin-wasturi-v5';
const PRECACHE = [
  './',
  './index.html',
  './wasturi.jpg',
  './firebase.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

// Install: cache file satu per satu supaya satu file gagal tidak menggagalkan seluruh SW
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of PRECACHE) {
        try {
          await cache.add(url);
        } catch (_) {
          // Lewati aset yang gagal dimuat saat install
        }
      }
      await self.skipWaiting();
    })
  );
});

// Activate: hapus cache versi lama
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null)))
    ).then(() => self.clients.claim())
  );
});

// Fetch:
// - Jangan intersep request non-GET atau request lintas origin ke Firebase/Google APIs
// - API AlQuran: network-first, fallback cache
// - File lokal: cache-first, fallback network
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  if (
    url.hostname.includes('firestore.googleapis.com') ||
    url.hostname.includes('firebase') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('gstatic.com')
  ) {
    return;
  }

  if (url.hostname.includes('api.alquran.cloud')) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request)
        .then((res) => {
          if (res && res.status === 200 && url.origin === self.location.origin) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return res;
        })
        .catch(() => {
          if (e.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return Response.error();
        });
    })
  );
});
