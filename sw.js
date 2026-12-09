const CACHE_NAME = 'word-chronicle-rc9-cache';
const ASSETS = [
  './',
  './index.html',
  './app.css?v=rc9', './ui-art-1.css?v=rc9', './ui-art-2.css?v=rc9', './ui-art-3.css?v=rc9', './ui-v52-bridge.css?v=rc9',
  './manifest.json?v=rc9',
  './icon-192.png?v=rc9',
  './icon-512.png?v=rc9',
  './icon-maskable-512.png?v=rc9',
  './apple-touch-icon.png?v=rc9',
  './js/data-world.js?v=rc9',
  './js/pack-items-1.js?v=rc9',
  './js/pack-items-2.js?v=rc9',
  './js/pack-audio-1.js?v=rc9',
  './js/pack-audio-2.js?v=rc9',
  './js/pack-audio-3.js?v=rc9',
  './js/pack-audio-4.js?v=rc9',
  './js/pack-audio-5.js?v=rc9',
  './js/pack-audio-6.js?v=rc9',
  './js/data-items.js?v=rc9',
  './js/game-core.js?v=rc9',
  './js/game-battle.js?v=rc9',
  './assets/ui/bg_hero.webp?v=rc9',
  './assets/ui/bg_inv.webp?v=rc9',
  './assets/ui/bg_inv_pedestal.webp?v=rc9',
  './assets/ui/bg_login.webp?v=rc9',
  './assets/ui/bg_map.webp?v=rc9',
  './assets/ui/choice_correct.webp?v=rc9',
  './assets/ui/choice_wrong.webp?v=rc9',
  './assets/ui/shopkeeper_banner.webp?v=rc9',
  './assets/ui/ui_btn_crimson.webp?v=rc9',
  './assets/ui/ui_btn_gold.webp?v=rc9',
  './assets/ui/ui_btn_sky.webp?v=rc9',
  './assets/ui/ui_btn_wood.webp?v=rc9',
  './assets/ui/ui_gold_banner.webp?v=rc9',
  './assets/ui/ui_panel.webp?v=rc9',
  './assets/ui/ui_slot.webp?v=rc9'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((c) => c.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => (k !== CACHE_NAME || k.startsWith('words-quest-'))).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url || '';
  if (url.includes('script.google.com') || url.includes('googleusercontent.com')) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
