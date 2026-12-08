const CACHE_NAME = 'ex-cineribus-shell-v25';
const SHELL_ASSETS = [
  './',
  './index.html',
  './player.html',
  './manifest.webmanifest',
  './player-manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './assets/world_map.jpg',
  './assets/zoidberg_portrait.jpg',
  './assets/wyrm_portrait.jpg',
  './assets/mama_little_portrait.jpg',
  './assets/whisper_portrait.jpg',
  './assets/fonts/GermaniaOne-Regular.ttf',
  './assets/fonts/PirataOne-Gloomhaven.ttf',
  './assets/fonts/majallab.ttf',
  './assets/psd/character-bar.png',
  './assets/psd/gloomhaven-bar.png',
  './assets/bg/dark_bg.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Always prefer network for campaign.json so players get Master updates immediately
  if (url.pathname.endsWith('/campaign.json')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./campaign.json', copy));
          }
          return res;
        })
        .catch(() => caches.match('./campaign.json'))
    );
    return;
  }

  // Network-first for HTML navigations so GitHub Pages updates appear on first load
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first with background refresh for static images, fonts, and icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
