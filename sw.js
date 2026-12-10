const CACHE_NAME = 'word-chronicle-rc10-v1';
const ASSETS = [
  './', './index.html', './app.css?v=rc10', './manifest.json?v=rc10',
  './icon-192.png?v=rc10', './icon-512.png?v=rc10', './icon-maskable-512.png?v=rc10', './apple-touch-icon.png?v=rc10',
  './js/pack-assets.js?v=rc10', './js/data-world.js?v=rc10', './js/pack-items.js?v=rc10', './js/pack-audio.js?v=rc10', './js/game.js?v=rc10',
  './assets/ui/bg_hero.webp?v=rc10', './assets/ui/bg_inv.webp?v=rc10', './assets/ui/bg_login.webp?v=rc10',
  './assets/ui/bg_map.webp?v=rc10', './assets/ui/shopkeeper_banner.webp?v=rc10'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = e.request.url || '';
  if (u.includes('script.google.com') || u.includes('googleusercontent.com')) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r && r.status === 200 && r.type === 'basic') {
        const c = r.clone();
        caches.open(CACHE_NAME).then((ca) => ca.put(e.request, c));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
