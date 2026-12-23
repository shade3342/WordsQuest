const CACHE_NAME = 'word-chronicle-rc33-v1';
const HERO_CACHE_NAME = 'word-chronicle-rc33-heroes-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json?v=rc33',
  './app.css?v=rc33',
  './js/data-world.js?v=rc33',
  './js/pack-ui.js?v=rc33',
  './js/pack-bg.js?v=rc33',
  './js/pack-monsters-1.js?v=rc33',
  './js/pack-monsters-2.js?v=rc33',
  './js/pack-monsters-3.js?v=rc33',
  './js/pack-equip-pal.js?v=rc33',
  './js/pack-equip-arc.js?v=rc33',
  './js/pack-equip-mag.js?v=rc33',
  './js/pack-audio.js?v=rc33',
  './js/data-items.js?v=rc33',
  './js/game-core.js?v=rc33',
  './js/game-battle.js?v=rc33'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME && k !== HERO_CACHE_NAME).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = req.url || '';
  if (req.mode === 'navigate' || url.endsWith('/index.html') || url.endsWith('/')) {
    event.respondWith(
      fetch(new Request(req, { cache: 'no-store' })).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }
  if (url.includes('/assets/heroes/')) {
    event.respondWith(
      caches.open(HERO_CACHE_NAME).then((cache) =>
        cache.match(req).then((hit) => hit || fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok && req.method === 'GET') {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req))
  );
});
