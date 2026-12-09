const CACHE_NAME = 'word-chronicle-rc9-compact-v2';
const ASSETS = [
  './', './index.html', './app.css?v=rc9', './manifest.json?v=rc9',
  './icon-192.png?v=rc9', './icon-512.png?v=rc9', './icon-maskable-512.png?v=rc9', './apple-touch-icon.png?v=rc9',
  './js/pack-assets.js?v=rc9', './js/data-world.js?v=rc9', './js/pack-items.js?v=rc9', './js/pack-audio.js?v=rc9', './js/game.js?v=rc9',
  './assets/ui/bg_hero.webp?v=rc9', './assets/ui/bg_inv.webp?v=rc9', './assets/ui/bg_login.webp?v=rc9',
  './assets/ui/bg_map.webp?v=rc9', './assets/ui/shopkeeper_banner.webp?v=rc9'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = e.request.url || '';
  if (u.includes('script.google.com') || u.includes('googleusercontent.com')) return;
  e.respondWith(fetch(e.request).then((r) => { if (r && r.status === 200 && r.type === 'basic') { const c = r.clone(); caches.open(CACHE_NAME).then((ca) => ca.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
