const CACHE = 'settimana-corta-v11';
const ASSETS = [
  '/',
  '/style.css',
  '/app.js',
  '/manifest.webmanifest',
  '/privacy.html',
  '/icons/favicon-96x96.png',
  '/icons/favicon.webp',
  '/icons/favicon.ico',
  '/icons/apple-touch-icon.png',
  '/icons/web-app-manifest-192x192.png',
  '/icons/web-app-manifest-512x512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Non intercettare né mettere in cache i file di verifica dominio (Digital Asset Links) o lo stesso sw.js
  if (url.pathname.startsWith('/.well-known/') || url.pathname === '/sw.js') return;

  const isNavigation = req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html');

  event.respondWith(
    fetch(isNavigation ? new Request(req, { cache: 'no-cache' }) : req)
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => {
        if (hit) return hit;
        if (isNavigation) return caches.match('/');
        return Response.error();
      }))
  );
});
