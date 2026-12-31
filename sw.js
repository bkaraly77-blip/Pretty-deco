/* Pretty Deco — Lightweight Service Worker (v12: Network-First HTML/CSS/JS/JSON) */
const CACHE_NAME = 'pretty-deco-v12';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css?v=12',
  './app.js?v=12',
  './products.json',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './apple-touch-icon.png',
  './favicon.ico',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const pathname = url.pathname.toLowerCase();
  const isNavigation = request.mode === 'navigate';
  const isNetworkFirst =
    isNavigation ||
    pathname === '/' ||
    pathname.endsWith('.html') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.json');

  if (isNetworkFirst) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            if (isNavigation) return caches.match('./index.html');
            return undefined;
          })
        )
    );
    return;
  }

  // Cache-First for image assets (.webp, .png, .svg, etc.) — never cache 404s
  const isImageAsset = /\.(webp|png|jpe?g|svg|gif|ico|avif)$/.test(pathname);
  if (isImageAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request, { cache: 'no-cache' })
          .then((response) => {
            const contentType = (response?.headers.get('content-type') || '').toLowerCase();
            if (response && response.status === 200 && contentType.startsWith('image/')) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => new Response('', { status: 503 }));
      })
    );
  }
});
