// Service Worker — Purge immédiate de tous les anciens caches
// Empêche tout flash d'ancien design (FOUC) lors du rafraîchissement
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(keys.map((key) => caches.delete(key)));
    }).then(() => self.clients.claim())
  );
});

// Toutes les requêtes passent directement par le réseau pour avoir toujours le design le plus récent
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
