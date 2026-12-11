const CACHE_NAME = 'word-chronicle-rc15c-v1';
const HERO_CACHE_NAME = 'word-chronicle-rc15c-heroes-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json?v=rc15',
  './app.css?v=rc15c',
  './js/data-world.js?v=rc15c',
  './js/pack-ui.js?v=rc15c',
  './js/pack-bg.js?v=rc15c',
  './js/pack-monsters-1.js?v=rc15c',
  './js/pack-monsters-2.js?v=rc15c',
  './js/pack-monsters-3.js?v=rc15c',
  './js/pack-equip-pal.js?v=rc15c',
  './js/pack-equip-arc.js?v=rc15c',
  './js/pack-equip-mag.js?v=rc15c',
  './js/pack-audio.js?v=rc15c',
  './js/data-items.js?v=rc15c',
  './js/game-core.js?v=rc15c',
  './js/game-battle.js?v=rc15c'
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
    caches.match(event.request).then((hit) => hit || fetch(event.request))
  );
});
