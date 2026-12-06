// 지연 로딩 및 미사용 영웅 메모리 해제 매니저
const IMGS = { bg:{}, mon:{}, monDeath:{}, strip:{}, heroes:{ knight:{}, archer:{}, mage:{} }, vfx:{ archer:{}, mage:{} } };
let _loadedHeroClass = null;
let _loadedBgKey = null;

function ensureBgLoaded(bgKey) {
  if (!bgKey || !BGS_SRC[bgKey]) return null;
  if (_loadedBgKey && _loadedBgKey !== bgKey && IMGS.bg[_loadedBgKey]) {
    try { IMGS.bg[_loadedBgKey].src = ''; } catch {}
    delete IMGS.bg[_loadedBgKey];
  }
  if (!IMGS.bg[bgKey]) {
    const i = new Image();
    i.src = BGS_SRC[bgKey];
    IMGS.bg[bgKey] = i;
  }
  _loadedBgKey = bgKey;
  return IMGS.bg[bgKey];
}

function ensureMonLoaded(monKey) {
  if (!monKey) return null;
  if (!IMGS.mon[monKey] && MONS_SRC[monKey]) {
    const i = new Image();
    i.src = MONS_SRC[monKey];
    IMGS.mon[monKey] = i;
  }
  if (!IMGS.monDeath[monKey] && MONS_DEATH_SRC[monKey]) {
    const d = new Image();
    d.src = MONS_DEATH_SRC[monKey];
    IMGS.monDeath[monKey] = d;
  }
  return IMGS.mon[monKey] || null;
}

// Load ONLY the active hero's sprites + VFX and release previous hero from GPU RAM (cuts RAM by ~75%!)
function ensureHeroLoaded(hc) {
  hc = (hc && HERO_STRIPS_SRC[hc]) ? hc : 'knight';
  if (_loadedHeroClass === hc && IMGS.heroes[hc] && IMGS.heroes[hc].idle) {
    return IMGS.heroes[hc];
  }
  if (_loadedHeroClass && _loadedHeroClass !== hc) {
    const prev = _loadedHeroClass;
    Object.values(IMGS.heroes[prev] || {}).forEach(img => { try { if (img) img.src = ''; } catch {} });
    IMGS.heroes[prev] = {};
    Object.values(IMGS.vfx[prev] || {}).forEach(img => { try { if (img) img.src = ''; } catch {} });
    IMGS.vfx[prev] = {};
    releaseHeroAudioPool(prev);
  }
  const dst = {};
  Object.keys(HERO_STRIPS_SRC[hc]).forEach(k => {
    const i = new Image();
    i.src = HERO_STRIPS_SRC[hc][k];
    dst[k] = i;
  });
  // Reuse attack1/victory objects without duplicate GPU textures
  dst.attack2 = dst.attack1;
  dst.heal = dst.victory;
  IMGS.heroes[hc] = dst;
  IMGS.vfx[hc] = {};
  if (HERO_VFX_SRC[hc]) {
    Object.keys(HERO_VFX_SRC[hc]).forEach(k => {
      const i = new Image();
      i.src = HERO_VFX_SRC[hc][k];
      IMGS.vfx[hc][k] = i;
    });
  }
  _loadedHeroClass = hc;
  IMGS.strip = dst;
  return dst;
}
// Preload lightweight potion icon only
ensureMonLoaded('potion');
function getActiveHeroClass() {
  return (currentUser && currentUser.hero_class && HERO_META[currentUser.hero_class]) ? currentUser.hero_class : 'knight';
}

