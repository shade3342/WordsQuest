const CACHE_NAME = 'words-quest-v57-cache';
const ASSETS = [
  './',
  './index.html',
  './app.css', './ui-art-1.css', './ui-art-2.css', './ui-art-3.css', './ui-v52-bridge.css',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './js/data-world.js',
  './js/pack-items-1.js',
  './js/pack-items-2.js',
  './js/pack-audio-1.js',
  './js/pack-audio-2.js',
  './js/pack-audio-3.js',
  './js/pack-audio-4.js',
  './js/pack-audio-5.js',
  './js/pack-audio-6.js',
  './js/data-items.js',
  './js/game-core.js',
  './js/game-battle.js',
  './assets/ui/bg_hero.webp',
  './assets/ui/bg_inv.webp',
  './assets/ui/bg_inv_pedestal.webp',
  './assets/ui/bg_login.webp',
  './assets/ui/bg_map.webp',
  './assets/ui/choice_correct.webp',
  './assets/ui/choice_wrong.webp',
  './assets/ui/shopkeeper_banner.webp',
  './assets/ui/ui_btn_crimson.webp',
  './assets/ui/ui_btn_gold.webp',
  './assets/ui/ui_btn_sky.webp',
  './assets/ui/ui_btn_wood.webp',
  './assets/ui/ui_gold_banner.webp',
  './assets/ui/ui_panel.webp',
  './assets/ui/ui_slot.webp'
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
