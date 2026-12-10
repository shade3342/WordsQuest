const CACHE_NAME = 'word-chronicle-rc12-v1';
const ASSETS = [
  './', './index.html', './app.css?v=rc12', './manifest.json?v=rc12',
  './icon-192.png?v=rc12', './icon-512.png?v=rc12', './icon-maskable-512.png?v=rc12', './apple-touch-icon.png?v=rc12',
  './js/pack-assets.js?v=rc12', './js/data-world.js?v=rc12', './js/pack-items.js?v=rc12', './js/pack-audio.js?v=rc12', './js/game.js?v=rc12',
  './assets/ui/bg_hero.webp?v=rc12', './assets/ui/bg_inv.webp?v=rc12', './assets/ui/bg_login.webp?v=rc12',
  './assets/ui/bg_map.webp?v=rc12', './assets/ui/shopkeeper_banner.webp?v=rc12'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
