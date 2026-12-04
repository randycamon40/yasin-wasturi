// Service Worker - Surat Yasin Virtual Wasturi bin Supardi
// Versi: v1 - Base64 Firestore, tanpa Storage
const CACHE_NAME = 'yasin-wasturi-v1';
const PRECACHE = [
  './',
  './index.html',
  './wasturi.jpg',
  './firebase.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

// Install: simpan file statis
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

// Activate: hapus cache lama
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => k !== CACHE_NAME ? caches.delete(k) : null))).then(() => self.clients.claim())
  );
});

// Fetch:
// - API AlQuran: network-first, fallback cache (biar Yasin tetap bisa dibuka offline kalau pernah dibuka)
// - File lokal: cache-first, fallback network
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Jangan cache Firestore / Firebase Auth
  if (url.hostname.includes('firestore.googleapis.com') || url.hostname.includes('firebase') || url.hostname.includes('googleapis.com')) {
    return; // biar request Firebase langsung ke network
  }
  if (url.hostname.includes('api.alquran.cloud')) {
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (e.request.method === 'GET' && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
