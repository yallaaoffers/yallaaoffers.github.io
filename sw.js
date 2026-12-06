/**
 * Yallaa Offers service worker.
 *
 * Caches only this site's own files so the app opens instantly and works
 * offline. It never touches requests to other sites (including Noon).
 *
 * To roll out an update to everyone: change VERSION below.
 */
const VERSION = 'v1';
const CACHE = `yallaa-offers-${VERSION}`;

const PRECACHE = [
  './',
  'index.html',
  'launch.html',
  'offline.html',
  'manifest.webmanifest',
  'config/app.config.js',
  'src/css/base.css',
  'src/css/install.css',
  'src/css/launch.css',
  'src/js/main.js',
  'src/js/redirect.js',
  'src/js/i18n.js',
  'src/js/device.js',
  'src/js/install.js',
  'src/js/guide.js',
  'src/js/utils.js',
  'src/js/sw-register.js',
  'src/locales/en.js',
  'src/locales/ar.js',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png',
  'assets/icons/favicon-32.png',
  'assets/icons/favicon-64.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // leave Noon and everything else alone

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstPage(request));
  } else {
    event.respondWith(staleWhileRevalidate(request));
  }
});

async function networkFirstPage(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await cache.match(request, { ignoreSearch: true });
    return cached || (await cache.match('offline.html'));
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const refresh = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || refresh;
}
