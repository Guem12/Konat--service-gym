// Service Worker Konaté Service - PWA
const CACHE_NAME = 'konate-v1';
const OFFLINE_URL = '/offline.html';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([OFFLINE_URL]);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // Intercepter UNIQUEMENT les requêtes de navigation HTML
  if (event.request.mode !== 'navigate') {
    return;
  }

  const url = new URL(event.request.url);

  // N'intercepter JAMAIS : /api, /admin (zone d'administration), domaines externes / Cloudinary
  if (
    url.pathname.startsWith('/api') ||
    url.pathname.startsWith('/admin') ||
    url.hostname.includes('cloudinary.com') ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  // Pour la navigation : réseau en premier, repli sur /offline.html en cas de panne réseau
  event.respondWith(
    fetch(event.request).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(OFFLINE_URL);
      return cachedResponse || new Response('Hors ligne', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })
  );
});
