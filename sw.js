const CACHE_NAME = 'words-quest-v60-cache';
const ASSETS = [
  './',
  './index.html',
  './app.css?v=60', './ui-art-1.css?v=60', './ui-art-2.css?v=60', './ui-art-3.css?v=60', './ui-v52-bridge.css?v=60',
  './manifest.json?v=60',
  './icon-192.png?v=60',
  './icon-512.png?v=60',
  './js/data-world.js?v=60',
  './js/pack-items-1.js?v=60',
  './js/pack-items-2.js?v=60',
  './js/pack-audio-1.js?v=60',
  './js/pack-audio-2.js?v=60',
  './js/pack-audio-3.js?v=60',
  './js/pack-audio-4.js?v=60',
  './js/pack-audio-5.js?v=60',
  './js/pack-audio-6.js?v=60',
  './js/data-items.js?v=60',
  './js/game-core.js?v=60',
  './js/game-battle.js?v=60',
  './assets/ui/bg_hero.webp?v=60',
  './assets/ui/bg_inv.webp?v=60',
  './assets/ui/bg_inv_pedestal.webp?v=60',
  './assets/ui/bg_login.webp?v=60',
  './assets/ui/bg_map.webp?v=60',
  './assets/ui/choice_correct.webp?v=60',
  './assets/ui/choice_wrong.webp?v=60',
  './assets/ui/shopkeeper_banner.webp?v=60',
  './assets/ui/ui_btn_crimson.webp?v=60',
  './assets/ui/ui_btn_gold.webp?v=60',
  './assets/ui/ui_btn_sky.webp?v=60',
  './assets/ui/ui_btn_wood.webp?v=60',
  './assets/ui/ui_gold_banner.webp?v=60',
  './assets/ui/ui_panel.webp?v=60',
  './assets/ui/ui_slot.webp?v=60'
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
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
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
