/*
 * Minimal service worker: keeps the site usable on flaky rural networks.
 * - Pages (HTML): network first, fall back to the cached copy when offline.
 * - Built assets and images on this site: cache first (content-hashed or rarely change).
 * Bump CACHE_VERSION to drop old caches after a breaking change.
 */
const CACHE_VERSION = 'informatics-v2';
const SHELL = ['./', 'index.html', 'favicon.ico', 'logo-black.png', 'logo-white.png', 'manifest.webmanifest'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Only handle this site's own files. Cross-site requests (Google Fonts, images on
  // informatics.nic.in) go straight to the network and the browser's HTTP cache;
  // fetching them from here would also be blocked by the CSP's connect-src 'self'.
  if (new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put('index.html', copy)); return res; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
