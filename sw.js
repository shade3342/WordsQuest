const CACHE_NAME = 'words-quest-v33b-cache';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './css/theme.css',
  './css/base.css',
  './css/battle.css',
  './data/vocab.js',
  './data/assets-manifest.js',
  './data/cosmetics-knight.js',
  './data/cosmetics-archer.js',
  './data/cosmetics-mage.js',
  './data/cosmetics.js',
  './data/stages.js',
  './js/rpg-balance.js',
  './js/assets.js',
  './js/auth-cloud.js',
  './js/ui-lobby.js',
  './js/shop-inventory.js',
  './js/audio.js',
  './js/systems.js',
  './js/battle-engine.js',
  './js/battle-renderer.js',
  './js/main.js',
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
