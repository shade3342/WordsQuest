const CACHE_NAME = 'word-chronicle-rc18c-v1';
const HERO_CACHE_NAME = 'word-chronicle-rc18c-heroes-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json?v=rc15',
  './app.css?v=rc18c',
  './js/data-world.js?v=rc18c',
  './js/pack-ui.js?v=rc18c',
  './js/pack-bg.js?v=rc18c',
  './js/pack-monsters-1.js?v=rc18c',
  './js/pack-monsters-2.js?v=rc18c',
  './js/pack-monsters-3.js?v=rc18c',
  './js/pack-equip-pal.js?v=rc18c',
  './js/pack-equip-arc.js?v=rc18c',
  './js/pack-equip-mag.js?v=rc18c',
  './js/pack-audio.js?v=rc18c',
  './js/data-items.js?v=rc18c',
  './js/game-core.js?v=rc18c',
  './js/game-battle.js?v=rc18c'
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
  const url = event.request.url || '';
  if (url.includes('/assets/heroes/')) {
    event.respondWith(
      caches.open(HERO_CACHE_NAME).then((cache) =>
        cache.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
          if (res && res.ok) cache.put(event.request, res.clone());
          return res;
        }))
      )
    );
    return;
  }
  event.respondWith(
    fetch(event.request).then((res) => {
      if (res && res.ok && event.request.method === 'GET') {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(event.request))
  );
});
