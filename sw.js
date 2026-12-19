const CACHE_NAME = 'ex-cineribus-shell-v86';
const SHELL_ASSETS = [
  './',
  './index.html',
  './player.html',
  './tailwind.css',
  './styles.css',
  './js/icons.js',
  './js/gm-pin.js',
  './js/xhaven-data.js',
  './js/scenario-db.js',
  './data/scenarios-book-01.js',
  './data/scenarios-book-02.js',
  './data/scenarios-book-03.js',
  './data/scenarios-book-04.js',
  './data/scenarios-book-05.js',
  './data/scenarios-book-06.js',
  './data/scenarios-book-07.js',
  './data/scenarios-book-08.js',
  './data/scenarios-book-09.js',
  './data/scenarios-book-10.js',
  './data/scenarios-book-11.js',
  './data/scenarios-book-12.js',
  './data/scenarios-book-13.js',
  './data/scenarios-book-14.js',
  './data/scenarios-book-15.js',
  './data/scenarios-book-16.js',
  './data/scenarios-book-17.js',
  './data/scenarios-book-18.js',
  './data/scenarios-book-19.js',
  './data/scenarios-book-20.js',
  './data/scenarios-book-21.js',
  './data/sections-db.js',
  './data/sections-book-01.js',
  './data/sections-book-02.js',
  './data/sections-book-03.js',
  './data/sections-book-04.js',
  './data/sections-book-05.js',
  './data/sections-book-06.js',
  './data/sections-book-07.js',
  './data/sections-book-08.js',
  './data/sections-book-09.js',
  './data/sections-book-10.js',
  './data/sections-book-11.js',
  './data/sections-book-12.js',
  './data/sections-book-13.js',
  './data/events-road.js',
  './data/events-road-01.js',
  './data/events-road-02.js',
  './data/events-road-03.js',
  './data/events-road-04.js',
  './data/events-city.js',
  './data/events-city-01.js',
  './data/events-city-02.js',
  './data/events-city-03.js',
  './data/events-city-04.js',
  './data/events-city-05.js',
  './js/books-engine.js',
  './data/rulebook-core.js',
  './data/rulebook-campaign.js',
  './data/rulebook-gm-spoilers.js',
  './js/rulebook-ui.js',
  './js/books-ui.js',
  './js/combat-sections.js',
  './js/campaign-data.js',
  './js/app-core.js',
  './js/lazy-loader.js',
  './data/class-deck-guides.js',
  './js/deck-guides.js',
  './js/puzzle-book.js',
  './assets/puzzlebook/cover.webp',
  './assets/puzzlebook/page-02.webp',
  './assets/puzzlebook/page-03.webp',
  './assets/puzzlebook/page-04.webp',
  './assets/puzzlebook/page-05.webp',
  './assets/puzzlebook/page-06.webp',
  './assets/puzzlebook/page-07.webp',
  './assets/puzzlebook/page-08.webp',
  './assets/puzzlebook/page-09.webp',
  './assets/puzzlebook/page-10.webp',
  './assets/puzzlebook/page-11.webp',
  './assets/puzzlebook/page-12.webp',
  './assets/puzzlebook/page-13.webp',
  './assets/puzzlebook/page-14.webp',
  './assets/puzzlebook/page-15.webp',
  './assets/puzzlebook/back-cover.webp',
  './js/combat.js',
  './js/combat-ux.js',
  './js/combat-decks-log.js',
  './js/story.js',
  './js/flowchart.js',
  './js/complete-scenario.js',
  './js/campaign-sheet.js',
  './js/home-nav.js',
  './js/lore-view.js',
  './js/world-map.js',
  './js/timeline-view.js',
  './js/combat-events.js',
  './js/flowchart-events.js',
  './js/views-and-events.js',
  './js/app-settings.js',
  './js/sw-register.js',
  './manifest.webmanifest',
  './player-manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './assets/world_map.webp',
  './assets/city_map.webp',
  './assets/phoenix_emblem.png',
  './assets/zoidberg_portrait.jpg',
  './assets/wyrm_portrait.jpg',
  './assets/mama_little_portrait.jpg',
  './assets/whisper_portrait.jpg',
  './assets/stryve_portrait.jpg',
  './assets/onyx_portrait.jpg',
  './assets/scribbles_portrait.jpg',
  './assets/lumi_portrait.jpg',
  './assets/catalyst_portrait.jpg',
  './assets/bg/dark_bg.png',
  './assets/psd/gloomhaven-bar.png',
  './assets/psd/character-bar.png',
  './assets/fonts/cinzel-latin.woff2',
  './assets/fonts/inter-latin.woff2',
  './assets/fonts/PirataOne-Gloomhaven.ttf',
  './assets/fonts/GermaniaOne-Regular.ttf',
  './assets/fonts/majallab.ttf',
  './assets/story/cover.jpg',
  './assets/story/ch-01.jpg',
  './assets/story/ch-02.jpg',
  './assets/story/ch-03.jpg',
  './assets/story/ch-04.jpg',
  './assets/story/ch-05.jpg',
  './assets/story/ch-06.jpg',
  './assets/story/ch-07.jpg',
  './assets/story/ch-08.jpg',
  './assets/story/ch-09.jpg',
  './assets/story/ch-10.jpg',
  './assets/story/ch-11.jpg',
  './assets/achievements/G2AT.webp',
  './assets/achievements/G2ATD.webp',
  './assets/achievements/G2AUP.webp',
  './assets/achievements/G2CRD.webp',
  './assets/achievements/G2CRME.webp',
  './assets/achievements/G2CRMI.webp',
  './assets/achievements/G2EM.webp',
  './assets/achievements/G2EOC.webp',
  './assets/achievements/G2EOG.webp',
  './assets/achievements/G2HW.webp',
  './assets/achievements/G2ITD.webp',
  './assets/achievements/G2PTB.webp',
  './assets/achievements/G2TCE.webp',
  './assets/achievements/G2TCK.webp',
  './assets/achievements/G2TDA.webp',
  './assets/achievements/G2TDR.webp',
  './assets/achievements/G2TDS.webp',
  './assets/achievements/G2TPE.webp',
  './assets/achievements/G2TVF.webp',
  './assets/achievements/G2TVS.webp',
  './assets/attack/imbue.png',
  './assets/attack/advancedImbue.png',
  './assets/attack/plus2muddle.png',
  './assets/attack/plus0poison.png',
  './assets/attack/plus3.png',
  './assets/attack/plus1heal1.png',
  './assets/attack/plus1curse.png',
  './assets/attack/plus0wound.png'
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
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./campaign.json', copy));
          return res;
        })
        .catch(() => caches.match('./campaign.json'))
    );
    return;
  }

  // Network-first for HTML, CSS, and JS modules so updates apply immediately when online
  if (
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js')
  ) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Stream audio directly so HTTP 206 Range requests & scrubbing work reliably
  if (url.pathname.endsWith('.mp3') || event.request.headers.has('range')) {
    return;
  }

  // Cache-first for static images, fonts, and icons
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
