// === js/rpg-balance.js ===
// 워즈 퀘스트 v24 RPG 캐릭터 성장·전투 밸런스 엔진 및 실시간 스프레드시트 동기화 로더
const BALANCE_CACHE_KEY = 'wq_v33_balance_master';

const DEFAULT_COMBAT_FORMULAS = {
  BASE_ATK: 20,
  BASE_HP: 100,
  BASE_DEF: 0,
  HP_PER_EQUIPPED_GOLD: 0.1,
  DEF_PER_EQUIPPED_GOLD: 0.025,
  COLLECTION_HP_PER_OWNED_GOLD: 0.005,
  CRIT_MULT: 1.5,
  ULT_MULT: 2.0,
  FEVER_ATK_MULT: 1.15,
  DEF_MITIGATION_CAP: 0.75,
  DEF_K_BASE: 100,
  DEF_K_PER_LV: 20,
  POTION_HEAL_RATIO: 0.35,
  FULL_HP_POTION_BONUS_G: 50,
  BOSS_HIT_BONUS_SEC: 2,
  REWARD_AD_MULT: 3,
  REWARD_AD_DAILY_CAP: 5
};

const DEFAULT_TIER_ATK_BONUS = {
  1:10, 2:30, 3:45, 4:60, 5:80, 6:100, 7:125, 8:155, 9:190, 10:225,
  11:270, 12:315, 13:370, 14:430, 15:500, 16:570, 17:655, 18:740, 19:850, 20:960
};

const DEFAULT_STAGE_STATS = {
  1: { recTier:2,  recTotalAtk:50,  normalMobHp:50,  doubleMobEachHp:45,  bossHp:250,  mobRawAtk:35,   bossRawAtk:45,   estGoldPerRun:620 },
  2: { recTier:4,  recTotalAtk:80,  normalMobHp:80,  doubleMobEachHp:72,  bossHp:400,  mobRawAtk:75,   bossRawAtk:95,   estGoldPerRun:920 },
  3: { recTier:6,  recTotalAtk:120, normalMobHp:120, doubleMobEachHp:108, bossHp:600,  mobRawAtk:170,  bossRawAtk:210,  estGoldPerRun:1220 },
  4: { recTier:8,  recTotalAtk:175, normalMobHp:175, doubleMobEachHp:158, bossHp:875,  mobRawAtk:345,  bossRawAtk:430,  estGoldPerRun:1520 },
  5: { recTier:10, recTotalAtk:245, normalMobHp:245, doubleMobEachHp:221, bossHp:1225, mobRawAtk:630,  bossRawAtk:790,  estGoldPerRun:1820 },
  6: { recTier:12, recTotalAtk:335, normalMobHp:335, doubleMobEachHp:302, bossHp:1675, mobRawAtk:1060, bossRawAtk:1325, estGoldPerRun:2120 },
  7: { recTier:14, recTotalAtk:450, normalMobHp:450, doubleMobEachHp:405, bossHp:2250, mobRawAtk:1675, bossRawAtk:2095, estGoldPerRun:2420 },
  8: { recTier:16, recTotalAtk:590, normalMobHp:590, doubleMobEachHp:531, bossHp:2950, mobRawAtk:2505, bossRawAtk:3130, estGoldPerRun:2720 },
  9: { recTier:18, recTotalAtk:760, normalMobHp:760, doubleMobEachHp:684, bossHp:3800, mobRawAtk:3385, bossRawAtk:4230, estGoldPerRun:3020 }
};

let COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS };
let LIVE_BALANCE_META = { source: 'local_default', updatedAt: '' };
const COSMETICS_BY_ID = {};

function initDefaultRpgStats() {
  const f = COMBAT_FORMULAS;
  COSMETICS.forEach(it => {
    COSMETICS_BY_ID[it.id] = it;
    if (it.slot === 'weapon') {
      it.atkBonus = DEFAULT_TIER_ATK_BONUS[it.tier] || 10;
      it.hpBonus = 0;
      it.defBonus = 0;
      it.collectionHpBonus = 0;
    } else {
      it.atkBonus = 0;
      it.hpBonus = Math.round((it.price || 0) * f.HP_PER_EQUIPPED_GOLD);
      it.defBonus = Math.round((it.price || 0) * f.DEF_PER_EQUIPPED_GOLD);
      it.collectionHpBonus = (it.price || 0) > 0 ? Math.max(1, Math.round(it.price * f.COLLECTION_HP_PER_OWNED_GOLD)) : 0;
    }
  });
  STAGES.forEach(st => {
    const d = DEFAULT_STAGE_STATS[st.lv] || DEFAULT_STAGE_STATS[1];
    Object.assign(st, d);
  });
}

function getItemById(id) {
  return id ? (COSMETICS_BY_ID[id] || null) : null;
}

function applyLiveBalanceConfig(bal, sourceLabel = 'live_sheet') {
  if (!bal || typeof bal !== 'object') return false;
  if (bal.formulas && typeof bal.formulas === 'object') {
    COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS, ...bal.formulas };
  }
  const f = COMBAT_FORMULAS;
  if (bal.weapons && typeof bal.weapons === 'object') {
    Object.keys(bal.weapons).forEach(id => {
      const w = bal.weapons[id];
      const it = COSMETICS_BY_ID[id];
      if (!it || !w) return;
      if (typeof w.price === 'number' && isFinite(w.price)) it.price = Math.max(0, Math.round(w.price));
      if (typeof w.atkBonus === 'number' && isFinite(w.atkBonus)) it.atkBonus = w.atkBonus;
    });
  }
  if (bal.armors && typeof bal.armors === 'object') {
    Object.keys(bal.armors).forEach(id => {
      const a = bal.armors[id];
      const it = COSMETICS_BY_ID[id];
      if (!it || !a) return;
      if (typeof a.price === 'number' && isFinite(a.price)) it.price = Math.max(0, Math.round(a.price));
      it.hpBonus = (typeof a.hpBonus === 'number' && isFinite(a.hpBonus)) ? Math.round(a.hpBonus) : Math.round(it.price * f.HP_PER_EQUIPPED_GOLD);
      it.defBonus = (typeof a.defBonus === 'number' && isFinite(a.defBonus)) ? Math.round(a.defBonus) : Math.round(it.price * f.DEF_PER_EQUIPPED_GOLD);
      it.collectionHpBonus = (typeof a.collectionHpBonus === 'number' && isFinite(a.collectionHpBonus)) ? Math.round(a.collectionHpBonus) : (it.price > 0 ? Math.max(1, Math.round(it.price * f.COLLECTION_HP_PER_OWNED_GOLD)) : 0);
    });
  }
  if (Array.isArray(bal.stages) && bal.stages.length) {
    bal.stages.forEach(sb => {
      const st = STAGES.find(s => s.lv === Number(sb.lv));
      if (!st) return;
      if (sb.recTier) st.recTier = Number(sb.recTier);
      if (sb.recTotalAtk) st.recTotalAtk = Number(sb.recTotalAtk);
      if (sb.normalMobHp) st.normalMobHp = Number(sb.normalMobHp);
      if (sb.doubleMobEachHp) st.doubleMobEachHp = Number(sb.doubleMobEachHp);
      if (sb.bossHp) st.bossHp = Number(sb.bossHp);
      if (sb.mobRawAtk) st.mobRawAtk = Number(sb.mobRawAtk);
      if (sb.bossRawAtk) st.bossRawAtk = Number(sb.bossRawAtk);
      if (sb.estGoldPerRun) st.estGoldPerRun = Number(sb.estGoldPerRun);
    });
  }
  LIVE_BALANCE_META = { source: sourceLabel, updatedAt: bal.updatedAt || new Date().toISOString() };
  return true;
}

async function syncLiveBalanceFromCloud() {
  // 1. Apply cached balance immediately for instant offline-ready startup
  try {
    const cached = localStorage.getItem(BALANCE_CACHE_KEY);
    if (cached) applyLiveBalanceConfig(JSON.parse(cached), 'local_cache');
  } catch {}
  // 2. Fetch fresh balance from Code.gs (?action=get_balance)
  try {
    const url = (typeof getActiveGasUrl === 'function') ? getActiveGasUrl() : '';
    if (!url) return;
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(url + sep + 'action=get_balance', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && data.balance) {
      applyLiveBalanceConfig(data.balance, 'live_sheet');
      try { localStorage.setItem(BALANCE_CACHE_KEY, JSON.stringify(data.balance)); } catch {}
      if (currentUser) {
        if (typeof renderStageMap === 'function' && !document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
        if (typeof renderDiabloModal === 'function' && !document.getElementById('diabloModal').classList.contains('hidden')) renderDiabloModal();
        if (typeof renderShopModal === 'function' && !document.getElementById('shopModal').classList.contains('hidden')) renderShopModal();
      }
    }
  } catch {}
}

function computeHeroStats(heroClass, ownedItems, equippedByClass, stageLevel = 1) {
  const f = COMBAT_FORMULAS;
  const hc = heroClass || 'knight';
  const eq = (equippedByClass && equippedByClass[hc]) ? equippedByClass[hc] : {};
  const weaponItem = getItemById(eq.weapon);
  const weaponAtk = weaponItem ? (weaponItem.atkBonus || 10) : 10;
  const totalAtk = Math.round(f.BASE_ATK + weaponAtk);

  const defSlots = ['armor', 'helm', 'cape', 'pet'];
  const equippedIds = new Set();
  let eqHp = 0;
  let eqDef = 0;

  for (const slot of defSlots) {
    const item = getItemById(eq[slot]);
    if (item && item.price > 0) {
      equippedIds.add(item.id);
      eqHp += (item.hpBonus !== undefined ? item.hpBonus : Math.round(item.price * f.HP_PER_EQUIPPED_GOLD));
      eqDef += (item.defBonus !== undefined ? item.defBonus : Math.round(item.price * f.DEF_PER_EQUIPPED_GOLD));
    }
  }

  let otherArmorPriceSum = 0;
  const ownedArr = Array.isArray(ownedItems) ? ownedItems : [];
  for (const itemId of ownedArr) {
    if (equippedIds.has(itemId)) continue;
    const item = getItemById(itemId);
    if (item && item.heroClass === hc && defSlots.includes(item.slot) && item.price > 0) {
      otherArmorPriceSum += item.price;
    }
  }
  const collectionHp = otherArmorPriceSum > 0
    ? Math.max(1, Math.round(otherArmorPriceSum * f.COLLECTION_HP_PER_OWNED_GOLD))
    : 0;

  const maxHp = Math.round(f.BASE_HP + eqHp + collectionHp);
  const totalDef = Math.round(f.BASE_DEF + eqDef);
  const lv = Math.max(1, Number(stageLevel || 1));
  const mitigation = Math.min(f.DEF_MITIGATION_CAP, totalDef / (totalDef + f.DEF_K_BASE + f.DEF_K_PER_LV * lv));

  return {
    baseAtk: f.BASE_ATK,
    weaponAtk,
    totalAtk,
    baseHp: f.BASE_HP,
    eqHp,
    collectionHp,
    maxHp,
    totalDef,
    mitigation,
    mitigationPct: Math.round(mitigation * 100)
  };
}

function getCurrentHeroStats(stageLevel = null) {
  if (!currentUser) {
    return computeHeroStats('knight', ['knight_weapon_01'], { knight: { weapon: 'knight_weapon_01' } }, stageLevel || 1);
  }
  const hc = getActiveHeroClass();
  const lv = stageLevel || (battle ? battle.st.lv : (currentUser.unlocked_level || 1));
  const eqByClass = currentUser.equipped_by_class || { [hc]: currentUser.equipped || {} };
  return computeHeroStats(hc, currentUser.owned_items || [], eqByClass, lv);
}

function simulateStatsWithItem(it) {
  if (!currentUser || !it) return null;
  const hc = getActiveHeroClass();
  const lv = currentUser.unlocked_level || 1;
  const before = getCurrentHeroStats(lv);
  const ownedNext = Array.from(new Set([...(currentUser.owned_items || []), it.id]));
  const eqCur = (currentUser.equipped_by_class && currentUser.equipped_by_class[hc]) ? { ...currentUser.equipped_by_class[hc] } : {};
  eqCur[it.slot] = it.id;
  const eqNext = { ...(currentUser.equipped_by_class || {}), [hc]: eqCur };
  const after = computeHeroStats(hc, ownedNext, eqNext, lv);
  return {
    before,
    after,
    dAtk: after.totalAtk - before.totalAtk,
    dHp: after.maxHp - before.maxHp,
    dDef: after.totalDef - before.totalDef
  };
}

function calcPlayerAttackDamage(stats, isCrit = false, isUlt = false, isFever = false) {
  const f = COMBAT_FORMULAS;
  let dmg = stats.totalAtk;
  if (isUlt) dmg *= f.ULT_MULT;
  else if (isCrit) dmg *= f.CRIT_MULT;
  if (isFever) dmg *= f.FEVER_ATK_MULT;
  return Math.max(1, Math.round(dmg));
}

function calcEnemyCounterDamage(rawAtk, mitigation) {
  const raw = Math.max(5, Math.round(Number(rawAtk || 35)));
  const actual = Math.max(5, Math.round(raw * (1 - (mitigation || 0))));
  const blocked = Math.max(0, raw - actual);
  return { raw, actual, blocked };
}

// Initialize default stats immediately on load
initDefaultRpgStats();


// === js/assets.js ===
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



// === js/auth-cloud.js ===
// 계정 인증·로컬 저장·구글 시트 양방향 동기화
// ==================== AUTH & PER-ACCOUNT PERSISTENCE ====================
const STORAGE_USERS_KEY = 'wq_v6_users_db';
const STORAGE_SESSION_KEY = 'wq_v6_active_uid';
const STORAGE_CFG_KEY = 'wq_v6_cfg';

let authMode = 'login'; // 'login' | 'register'
let currentUser = null;
let invTab = 'bag'; // 'bag' | 'shop'

function getUsersDB() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}'); }
  catch { return {}; }
}
function saveUsersDB(db) {
  try { localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(db)); } catch {}
}
function getCfg() {
  try { return JSON.parse(localStorage.getItem(STORAGE_CFG_KEY) || '{}'); }
  catch { return {}; }
}
function saveCfg(c) {
  try { localStorage.setItem(STORAGE_CFG_KEY, JSON.stringify(c)); } catch {}
}

async function sha256(str) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return 'h_' + Math.abs(h).toString(16);
  }
}

function createDefaultProfile(uid, provider, displayName, pwHash = '', email = '') {
  return {
    user_id: uid,
    auth_provider: provider,
    display_name: displayName || uid,
    password_hash: pwHash,
    email: email,
    hero_class: 'archer',
    needs_hero_select: true,
    gold: 250,
    unlocked_level: 1,
    cleared_levels: [],
    owned_items: ['knight_weapon_01', 'archer_weapon_01', 'mage_weapon_01'],
    equipped: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
    equipped_by_class: {
      knight: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
      archer: { weapon: 'archer_weapon_01', armor: null, helm: null, cape: null, pet: null },
      mage:   { weapon: 'mage_weapon_01',   armor: null, helm: null, cape: null, pet: null }
    },
    wrong_words: []
  };
}

// Google Apps Script Web App URL (설정 모달에서 입력하거나 여기에 직접 기입하면 즉시 클라우드 동기화)
const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbxPmsV_uErYNAGAjCsMSGruZZMyhilpmD6XqFW7sNjKsdMxXqcQCHmcros6D4xF5ywp/exec';

let lastCloudSyncInfo = { ok: null, msg: '아직 동기화 전', at: '' };

function getActiveGasUrl() {
  const cfg = getCfg();
  return (DEFAULT_GAS_URL || cfg.gasUrl || '').trim();
}

function updateCloudStatusUI() {
  const url = getActiveGasUrl();
  }

async function syncUserToCloud(action, extra = {}) {
  const url = getActiveGasUrl();
  if (!url) return null;
  const nowStr = new Date().toLocaleTimeString('ko-KR', { hour12: false });
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, ...extra })
    });
    const data = await res.json();
    if (data && data.ok) {
      lastCloudSyncInfo = { ok: true, msg: `요청 성공 (${action})`, at: nowStr };
    } else {
      lastCloudSyncInfo = { ok: false, msg: (data && data.error) ? data.error : '응답 오류', at: nowStr };
    }
    updateCloudStatusUI();
    return data;
  } catch (err) {
    lastCloudSyncInfo = { ok: false, msg: '네트워크/권한 오류 (웹 앱 액세스 권한: 모든 사용자 확인)', at: nowStr };
    updateCloudStatusUI();
    return null;
  }
}

function applyCloudUserToLocal(cloudUser) {
  if (!cloudUser || !cloudUser.user_id) return;
  const db = getUsersDB();
  const prev = db[cloudUser.user_id] || {};
  const merged = {
    ...prev,
    ...cloudUser,
    password_hash: prev.password_hash || cloudUser.password_hash || ''
  };
  db[merged.user_id] = merged;
  saveUsersDB(db);
  if (currentUser && currentUser.user_id === merged.user_id) {
    currentUser = merged;
    updateHUD();
    if (!document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
    if (!document.getElementById('diabloModal').classList.contains('hidden')) renderDiabloModal();
    if (!document.getElementById('shopModal').classList.contains('hidden')) renderShopModal();
  }
}

async function pullUserFromCloud(uid) {
  if (!uid || !getActiveGasUrl()) return null;
  if (currentUser && currentUser.auth_provider === 'guest') return null;
  const res = await syncUserToCloud('get_user', { user_id: uid, session_token: (currentUser && currentUser.session_token) || '' });
  if (res && res.ok && res.user) {
    applyCloudUserToLocal(res.user);
    return res;
  }
  if (res && res.not_found && currentUser && currentUser.user_id === uid) {
    // Offline-created user not yet in Google Sheets -> push now so admin sees it!
    await saveCurrentUser('initial_cloud_push');
    return { ok: true, pushed: true };
  }
  return res;
}

// Korean particle helper (을/를, 은/는) so Blacksmith dialogue reads naturally!
function josa(word, consonantForm, vowelForm) {
  if (!word) return consonantForm;
  const last = word.charCodeAt(word.length - 1);
  if (last >= 0xAC00 && last <= 0xD7A3) {
    return ((last - 0xAC00) % 28 !== 0) ? consonantForm : vowelForm;
  }
  return consonantForm;
}

async function saveCurrentUser(eventName = 'state_update') {
  if (!currentUser) return null;
  const snapUid = currentUser.user_id;
  const db = getUsersDB();
  db[currentUser.user_id] = currentUser;
  saveUsersDB(db);
  if (currentUser.auth_provider === 'guest') return { ok: true, local_only: true };
  const res = await syncUserToCloud('save_user_state', {
    user_id: currentUser.user_id,
    session_token: currentUser.session_token || '',
    client_updated_at: currentUser.updated_at || '',
    display_name: currentUser.display_name,
    hero_class: currentUser.hero_class || 'archer',
    needs_hero_select: !!currentUser.needs_hero_select,
    gold: currentUser.gold,
    unlocked_level: currentUser.unlocked_level,
    cleared_levels: currentUser.cleared_levels || [],
    owned_items: currentUser.owned_items || [],
    equipped: currentUser.equipped || {},
    equipped_by_class: currentUser.equipped_by_class || {},
    wrong_words: currentUser.wrong_words || [],
    event: eventName
  });
  if (res && res.auth_error) { if (typeof showToast === 'function') showToast('세션이 만료되어 DB 저장에 실패했습니다. 다시 로그인해 주세요.'); }
  if (res && res.conflict && res.user) {
    // Admin edited Google Sheets directly -> honor server DB state!
    applyCloudUserToLocal(res.user);
  } else if (res && res.ok === false && res.error) {
    if (typeof showToast === 'function') showToast('클라우드 저장 실패: ' + res.error);
  } else if (res && res.ok && res.updated_at) {
    if (currentUser && currentUser.user_id === snapUid) {
      currentUser.updated_at = res.updated_at;
      if (res.session_token) currentUser.session_token = res.session_token;
      const db2 = getUsersDB();
      db2[currentUser.user_id] = currentUser;
      saveUsersDB(db2);
    }
  }
  return res;
}



// === js/ui-lobby.js ===
// 영웅 선택·상단 HUD·스테이지 맵 화면 제어
const HERO_ORDER = ['knight', 'archer', 'mage'];
let selectHeroIdx = 1; // default highlight archer (0=knight, 1=archer, 2=mage)
let previewMotion = 'idle';
let previewFrame = 0;
let previewAccum = 0;

function openFullHeroSelect(initialHc = null) {
  const target = initialHc || (currentUser && currentUser.hero_class) || 'archer';
  const idx = HERO_ORDER.indexOf(target);
  selectHeroIdx = idx >= 0 ? idx : 1;
  previewMotion = 'idle';
  previewFrame = 0;
  previewAccum = 0;
  battle = null;
  showView('heroSelect');
  renderFullHeroSelect();
}

function renderFullHeroSelect() {
  const hc = HERO_ORDER[selectHeroIdx];
  const m = HERO_META[hc];
  const _fhi = document.getElementById('fullHeroImg');
  _fhi.src = HERO_FULL_SRC[hc] || HERO_PORTRAITS_SRC[hc];
  _fhi.dataset.hero = hc;
  document.getElementById('fullHeroBadge').textContent = m.badge;
  document.getElementById('fullHeroRole').textContent = m.role || '';
  document.getElementById('fullHeroName').textContent = m.name;
  document.getElementById('fullHeroDesc').textContent = m.desc || m.sub;
  document.getElementById('fullHeroUltTag').textContent = m.ultName || '';
  document.getElementById('heroIndexPill').textContent = `${selectHeroIdx + 1} / ${HERO_ORDER.length}`;
  const stage = document.getElementById('fullHeroStage');
  // Preserve sunlit 2D fantasy temple sanctuary background image!
  document.getElementById('fullHeroAura').style.background = m.themeGlow || 'rgba(99,102,241,0.35)';

  const isAlreadyActive = currentUser && !currentUser.needs_hero_select && currentUser.hero_class === hc;
  const actPill = document.getElementById('heroCurrentActivePill');
  if (actPill) actPill.classList.toggle('hidden', !isAlreadyActive);
  const cBtn = document.getElementById('confirmHeroSelectBtn');
  if (cBtn) {
    if (currentUser && currentUser.needs_hero_select) cBtn.textContent = '✦ 이 영웅으로 모험 시작! ✦';
    else if (isAlreadyActive) cBtn.innerHTML = '✓ 현재 출전 중 · 로비로 돌아가기';
    else cBtn.textContent = `✦ ${m.name}로 변경하기 ✦`;
  }
  document.querySelectorAll('#fullSelectTabs .fs-tab').forEach(btn => {
    const on = btn.dataset.pick === hc;
    btn.className = on
      ? 'fs-tab px-3.5 py-1.5 fantasy-btn-gold text-xs font-black ring-2 ring-amber-400 scale-[1.03] whitespace-nowrap'
      : 'fs-tab px-3.5 py-1.5 f-btn-wood text-xs font-black opacity-75 hover:opacity-100 whitespace-nowrap';
  });
  
  // Motion preview removed
}

function finishLogin(user, forceHeroSelect = false) {
  currentUser = user;
  try { localStorage.setItem(STORAGE_SESSION_KEY, user.user_id); } catch {}
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('googleModal').classList.add('hidden');
  updateHUD();
  if (forceHeroSelect || user.needs_hero_select) {
    openFullHeroSelect(user.hero_class || 'archer');
  } else {
    renderStageMap();
    showView('map');
  }
}

function renderSavedAccounts() {
  const db = getUsersDB();
  const uids = Object.keys(db);
  const box = document.getElementById('savedAccountsBox');
  const list = document.getElementById('savedAccountsList');
  if (!uids.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  list.innerHTML = uids.map(uid => {
    const u = db[uid];
    const icon = u.auth_provider === 'google' ? '🔵' : '👤';
    return `<button data-quickuid="${uid}" class="quick-acc px-3 py-1.5 f-btn-wood text-[11px] font-black">${icon} ${u.display_name} (Lv.${u.unlocked_level})</button>`;
  }).join('');
}

function showAuthErr(msg) {
  const el = document.getElementById('authError');
  if (!msg) { el.classList.add('hidden'); return; }
  el.textContent = msg;
  el.classList.remove('hidden');
}

function updateHUD() {
  if (!currentUser) return;
  const prov = currentUser.auth_provider === 'google' ? 'Google' : 'ID';
  const hcTag = HERO_META[getActiveHeroClass()].badge;
  document.getElementById('userBadgeText').textContent = `${currentUser.display_name} · ${hcTag} · Lv.${currentUser.unlocked_level}`;
  document.getElementById('hudGold').textContent = currentUser.gold.toLocaleString();
  document.getElementById('invGold').textContent = currentUser.gold.toLocaleString();
  const sg = document.getElementById('shopGold'); if (sg) sg.textContent = currentUser.gold.toLocaleString();
  const hc = getActiveHeroClass();
  document.getElementById('diabloHeroName').textContent = `${currentUser.display_name} · ${HERO_META[hc].name}`;
  document.getElementById('diabloHeroPortrait').src = HERO_PORTRAITS_SRC[hc];
}

function setActiveNavTab(activeKey) {
  document.querySelectorAll('#headerMetaNav .nav-tab-btn').forEach(btn => {
    const on = btn.dataset.nav === activeKey;
    btn.className = on
      ? 'nav-tab-btn py-1.5 px-1.5 sm:px-3 fantasy-btn-gold text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1 ring-2 ring-amber-300/90'
      : 'nav-tab-btn py-1.5 px-1.5 sm:px-3 f-btn-wood text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1 opacity-85 hover:opacity-100';
  });
}

function showView(v) {
  document.getElementById('viewHeroSelect').classList.toggle('hidden', v !== 'heroSelect');
  document.getElementById('viewMap').classList.toggle('hidden', v !== 'map');
  document.getElementById('viewBattle').classList.toggle('hidden', v !== 'battle');
  document.body.classList.toggle('battle-mode', v === 'battle');
  const metaNav = document.getElementById('headerMetaNav');
  if (metaNav) metaNav.classList.toggle('hidden', v === 'battle');
  if (v === 'map') setActiveNavTab('map');
  else if (v === 'heroSelect') setActiveNavTab('hero');
}

// ==================== STAGE MAP (FANTASY QUEST BOARD, HERO LOCKED) ====================
function renderActiveHeroBanner() {
  const activeHc = getActiveHeroClass();
  const m = HERO_META[activeHc] || HERO_META.knight;
  const imgEl = document.getElementById('mapActiveHeroImg');
  const titleEl = document.getElementById('mapActiveHeroTitle');
  const subEl = document.getElementById('mapActiveHeroSub');
  if (imgEl) imgEl.src = HERO_PORTRAITS_SRC[activeHc];
  if (titleEl) titleEl.textContent = `${m.name} — 출전 대기 중`;
  if (subEl) subEl.textContent = `${m.role || m.sub} · 오늘의 영단어 모험을 시작해 보세요.`;
}

function renderStageMap() {
  if (!currentUser) return;
  renderActiveHeroBanner();
  const cleared = new Set(currentUser.cleared_levels || []);
  const curLv = Math.max(1, Math.min(9, currentUser.unlocked_level || 1));
  const curSt = STAGES.find(s => s.lv === curLv) || STAGES[0];
  document.getElementById('progressSummary').textContent = `클리어 ${cleared.size} / 9 관문 · 어휘 1,450개`;
  const cxBadge = document.getElementById('codexCountBadge');
  if (cxBadge) cxBadge.textContent = `${cleared.size}/9`;
  const contBtn = document.getElementById('continueStageBtn');
  if (contBtn) {
    contBtn.innerHTML = `▶ Lv.${curLv} 이어서 도전`;
    contBtn.dataset.startlv = String(curLv);
  }
  const grid = document.getElementById('stageGrid');
  grid.innerHTML = STAGES.map(st => {
    const unlocked = st.lv <= curLv;
    const isCleared = cleared.has(st.lv);
    const isCurrent = st.lv === curLv && !isCleared;
    const wc = (VOCAB[String(st.lv)] || []).length;
    const badgeCls = isCleared ? 'f-badge-cleared' : unlocked ? 'f-badge-gold' : 'bg-stone-200 border border-stone-400 text-stone-700';
    const badgeTxt = isCleared ? '✦ 정복 완료' : isCurrent ? '★ 현재 도전' : unlocked ? '도전 가능' : '🔒 잠김';
    return `
      <div class="fantasy-card parchment-safe rounded-2xl flex flex-col justify-between ${unlocked ? '' : 'locked-card'} ${isCurrent ? 'ring-2 ring-amber-500' : ''}">
        <div>
          <div class="flex items-center justify-between text-xs mb-2.5 gap-2">
            <span class="px-2.5 py-0.5 rounded-full font-black text-[11px] ${badgeCls}">${badgeTxt}</span>
            <span class="px-2 py-0.5 rounded-full f-badge-parch text-[11px] font-black">+${st.reward}G</span>
          </div>
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-xl f-badge-gold flex items-center justify-center text-xs font-black shrink-0">Lv.${st.lv}</span>
            <h3 class="fantasy-title text-sm sm:text-base font-black text-amber-950 leading-snug">${st.name}</h3>
          </div>
          <p class="text-[11px] text-amber-900/85 font-bold mt-2">단어 ${wc}개 · 제한 ${st.time}초 · 보스 HP ${(st.bossHp||250).toLocaleString()}</p>
          <div class="flex flex-wrap items-center justify-between gap-1 mt-1.5 text-[10px] font-black">
            <span class="wq-atk-badge whitespace-nowrap">⚔️권장 ATK ${st.recTotalAtk || 50} (T${st.recTier || st.lv*2})</span>
            ${unlocked && getCurrentHeroStats(st.lv).totalAtk < (st.recTotalAtk || 50)
              ? '<span class="wq-warn-badge whitespace-nowrap">⚠ 무기 강화 추천</span>'
              : '<span class="wq-ok-badge whitespace-nowrap">✓ 적정 전투력</span>'}
          </div>
        </div>
        <button data-startlv="${st.lv}" ${unlocked ? '' : 'disabled'} class="start-lv-btn mt-4 mb-2 w-full py-2.5 rounded-xl text-xs font-black transition ${unlocked ? 'fantasy-btn-gold shadow-lg' : 'bg-stone-300 border-2 border-stone-400 text-stone-700 cursor-not-allowed'}">
          ${unlocked ? '모험 출발' : '이전 관문 정복 필요'}
        </button>
      </div>
    `;
  }).join('');
}



// === js/shop-inventory.js ===
let _lastShownInvMaxHp = null;
function updateInventoryStatDashboard(animateDelta = false) {
  if (!currentUser) return;
  const st = getCurrentHeroStats(currentUser.unlocked_level || 1);
  const atkEl = document.getElementById('invStatAtk');
  const atkSub = document.getElementById('invStatAtkSub');
  const hpEl = document.getElementById('invStatHp');
  const hpSub = document.getElementById('invStatHpSub');
  const hpDelta = document.getElementById('invStatHpDelta');
  const defEl = document.getElementById('invStatDef');
  const defSub = document.getElementById('invStatDefSub');
  if (atkEl) atkEl.textContent = st.totalAtk.toLocaleString();
  if (atkSub) atkSub.textContent = `기본${st.baseAtk}+무기${st.weaponAtk}`;
  if (hpEl) hpEl.textContent = st.maxHp.toLocaleString();
  if (hpSub) hpSub.textContent = `방어구+${st.eqHp.toLocaleString()}·수집+${st.collectionHp}`;
  if (defEl) defEl.textContent = st.totalDef.toLocaleString();
  if (defSub) defSub.textContent = `피격 약 ${st.mitigationPct}% 감소`;
  if (animateDelta && _lastShownInvMaxHp !== null && st.maxHp > _lastShownInvMaxHp && hpDelta) {
    const diff = st.maxHp - _lastShownInvMaxHp;
    hpDelta.textContent = `+${diff.toLocaleString()} HP ▲`;
    hpDelta.classList.remove('hidden');
    clearTimeout(hpDelta._t);
    hpDelta._t = setTimeout(() => hpDelta.classList.add('hidden'), 1800);
  }
  _lastShownInvMaxHp = st.maxHp;
}

// 영웅 인벤토리 및 대장장이 레오 무기 상점
// ==================== DIABLO-STYLE COSMETIC INVENTORY & SHOP ====================
let shopSlotFilter = 'all';

function getClassEquipped(hc) {
  if (!currentUser) return { weapon: null, armor: null, helm: null, cape: null, pet: null };
  if (!currentUser.equipped_by_class) {
    currentUser.equipped_by_class = {
      knight: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
      archer: { weapon: 'archer_weapon_01', armor: null, helm: null, cape: null, pet: null },
      mage:   { weapon: 'mage_weapon_01',   armor: null, helm: null, cape: null, pet: null }
    };
  }
  if (!currentUser.equipped_by_class[hc]) {
    currentUser.equipped_by_class[hc] = { weapon: hc + '_weapon_01', armor: null, helm: null, cape: null, pet: null };
  }
  // Ensure starter weapon is owned
  if (!Array.isArray(currentUser.owned_items)) currentUser.owned_items = [];
  const starterId = hc + '_weapon_01';
  if (!currentUser.owned_items.includes(starterId)) currentUser.owned_items.push(starterId);
  currentUser.equipped = currentUser.equipped_by_class[hc];
  return currentUser.equipped_by_class[hc];
}

function itemImgStyle(it) {
  return it && it.hue ? `filter:hue-rotate(${it.hue}deg) saturate(1.12);` : '';
}

let invSlotFilter = 'all';
let shopOnlyUnowned = false;
let shopOnlyAfford = false;
let shopSortBy = 'tier_asc';
let pendingBuyItemId = null;

const SLOT_LABELS = { all: '전체', weapon: '무기', armor: '갑옷', helm: '투구', cape: '망토', pet: '펫' };

function renderDiabloModal() {
  if (!currentUser) return;
  updateHUD();
  updateInventoryStatDashboard(true);
  const hc = getActiveHeroClass();
  const hMeta = HERO_META[hc];
  const eq = getClassEquipped(hc);
  const ownedSet = new Set(currentUser.owned_items || []);
  const classItems = COSMETICS.filter(c => c.heroClass === hc);
  const ownedList = classItems.filter(c => ownedSet.has(c.id));

  document.getElementById('collectionCount').textContent = `보유 ${ownedList.length} / ${classItems.length}종`;

  document.querySelectorAll('#invSlotFilters .if-btn').forEach(b => {
    const sl = b.dataset.ifilter;
    const cnt = sl === 'all' ? ownedList.length : ownedList.filter(c => c.slot === sl).length;
    b.textContent = `${SLOT_LABELS[sl]}(${cnt})`;
    const on = sl === invSlotFilter;
    b.className = on
      ? 'if-btn py-1.5 px-1.5 fantasy-btn-gold text-[11px] font-black whitespace-nowrap'
      : 'if-btn py-1.5 px-1.5 f-btn-wood text-[11px] font-black whitespace-nowrap opacity-85';
  });

  ['helm','weapon','armor','cape','pet'].forEach(sl => {
    const id = eq[sl];
    const btn = document.querySelector(`.eq-slot-btn[data-eqslot="${sl}"]`);
    const img = document.getElementById(`eqImg_${sl}`);
    const emp = document.getElementById(`eqEmpty_${sl}`);
    btn.classList.remove('rar-common','rar-rare','rar-epic','rar-mythic');
    const item = id ? classItems.find(c => c.id === id) : null;
    if (item && ITEM_IMGS[item.icon]) {
      btn.classList.add('rar-' + item.rarity);
      img.src = ITEM_IMGS[item.icon];
      img.style.filter = item.hue ? `hue-rotate(${item.hue}deg) saturate(1.18)` : '';
      img.classList.remove('hidden');
      emp.classList.add('hidden');
    } else {
      img.classList.add('hidden');
      emp.classList.remove('hidden');
    }
  });

  let list = ownedList;
  if (invSlotFilter !== 'all') list = list.filter(c => c.slot === invSlotFilter);

  const grid = document.getElementById('diabloGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-7 px-4 f-subbox text-xs font-extrabold text-amber-900">해당 부위에 보유한 ${hMeta.name} 장비가 없습니다. 상단 '무기 상점'에서 장비를 구매해 보세요!</div>`;
  } else {
    grid.innerHTML = list.map(it => {
      const isEq = eq[it.slot] === it.id;
      return `
        <div class="f-card-item rar-${it.rarity} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between ${isEq ? 'ring-2 ring-emerald-600' : ''}">
          <div class="flex items-center justify-between gap-1 text-[10px]">
            <span class="font-black text-amber-900 whitespace-nowrap">T${it.tier} · ${it.rarLabel}</span>
            ${isEq ? '<span class="px-1.5 py-0.5 rounded-full f-badge-cleared text-[10px] font-black whitespace-nowrap">장착중</span>' : ''}
          </div>
          <div class="h-14 flex items-center justify-center my-1.5 rounded-xl item-aura-${it.rarity}">
            <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="max-h-12 max-w-full object-contain drop-shadow" />
          </div>
          <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
          <div class="wq-stat-plate">
            ${it.slot==='weapon'
              ? `<div class="wq-stat-row wq-stat-atk">⚔️공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
              : `<div class="wq-stat-row wq-stat-hp">❤️체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-row wq-stat-def">🛡️방어 +${(it.defBonus||0).toLocaleString()}</div>`}
          </div>
          ${(() => {
            if (isEq) return '';
            const sim = simulateStatsWithItem(it);
            if (!sim) return '';
            if (it.slot === 'weapon' && sim.dAtk !== 0) {
              return `<div class="text-[9.5px] font-black ${sim.dAtk>0?'text-emerald-700':'text-rose-700'}">ATK ${sim.before.totalAtk}→${sim.after.totalAtk} (${sim.dAtk>0?'+':''}${sim.dAtk} ${sim.dAtk>0?'▲':'▼'})</div>`;
            }
            if (it.slot !== 'weapon' && (sim.dHp !== 0 || sim.dDef !== 0)) {
              return `<div class="text-[9.5px] font-black ${sim.dHp>=0?'text-emerald-700':'text-rose-700'}">HP ${sim.dHp>=0?'+':''}${sim.dHp} / DEF ${sim.dDef>=0?'+':''}${sim.dDef}</div>`;
            }
            return '';
          })()}
          <button data-invact="${isEq ? 'unequip' : 'equip'}" data-id="${it.id}" class="inv-direct-btn mt-2 w-full py-1.5 ${isEq ? 'f-btn-crimson' : 'f-btn-sky'} text-[11px] font-black whitespace-nowrap">
            ${isEq ? '장착 해제' : '바로 장착'}
          </button>
        </div>
      `;
    }).join('');
  }
}

function renderShopModal(dialogueMsg = null) {
  if (!currentUser) return;
  updateHUD();
  const hc = getActiveHeroClass();
  const hMeta = HERO_META[hc];
  const eq = getClassEquipped(hc);
  const ownedSet = new Set(currentUser.owned_items || []);
  const classItems = COSMETICS.filter(c => c.heroClass === hc);
  const ownedCount = classItems.filter(c => ownedSet.has(c.id)).length;

  document.getElementById('shopClassBanner').textContent = `${hMeta.name} 전용 수집 장비 100종 · 안전한 구매 확인 지원`;
  document.getElementById('shopCollectionPill').textContent = `수집률 ${ownedCount} / ${classItems.length}종`;
  if (dialogueMsg) {
    document.getElementById('shopDialogue').textContent = dialogueMsg;
  }

  document.querySelectorAll('#shopSlotFilters .sf-btn').forEach(b => {
    const sl = b.dataset.sfilter;
    const cnt = sl === 'all' ? classItems.length : classItems.filter(c => c.slot === sl).length;
    b.textContent = `${SLOT_LABELS[sl]}(${cnt})`;
    const on = sl === shopSlotFilter;
    b.className = on
      ? 'sf-btn py-1.5 px-1.5 fantasy-btn-gold text-[11px] font-black whitespace-nowrap'
      : 'sf-btn py-1.5 px-1.5 f-btn-wood text-[11px] font-black whitespace-nowrap opacity-85';
  });

  const uBtn = document.getElementById('shopToggleUnowned');
  if (uBtn) uBtn.className = shopOnlyUnowned ? 'px-2.5 py-1 rounded-lg fantasy-btn-gold text-[11px] font-black' : 'px-2.5 py-1 rounded-lg f-btn-wood text-[11px] font-black opacity-85';
  const aBtn = document.getElementById('shopToggleAfford');
  if (aBtn) aBtn.className = shopOnlyAfford ? 'px-2.5 py-1 rounded-lg fantasy-btn-gold text-[11px] font-black' : 'px-2.5 py-1 rounded-lg f-btn-wood text-[11px] font-black opacity-85';

  let list = classItems.slice();
  if (shopSlotFilter !== 'all') list = list.filter(c => c.slot === shopSlotFilter);
  if (shopOnlyUnowned) list = list.filter(c => !ownedSet.has(c.id));
  if (shopOnlyAfford) list = list.filter(c => !ownedSet.has(c.id) && currentUser.gold >= c.price);

  if (shopSortBy === 'tier_desc') list.sort((a, b) => b.tier - a.tier || b.price - a.price);
  else if (shopSortBy === 'price_asc') list.sort((a, b) => a.price - b.price || a.tier - b.tier);
  else if (shopSortBy === 'price_desc') list.sort((a, b) => b.price - a.price || b.tier - a.tier);
  else list.sort((a, b) => a.tier - b.tier || a.price - b.price);

  const grid = document.getElementById('shopGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-8 px-4 f-subbox text-xs font-extrabold text-amber-900">조건에 맞는 장비가 없습니다. 필터를 해제해 보세요!</div>`;
    return;
  }

  grid.innerHTML = list.map(it => {
    const isOwned = ownedSet.has(it.id);
    const isEq = eq[it.slot] === it.id;
    const canAfford = currentUser.gold >= it.price;
    let btnHtml = '';
    if (isEq) {
      btnHtml = `<button data-shopact="noop" data-id="${it.id}" class="shop-direct-btn mt-2 w-full py-1.5 fantasy-btn-gold opacity-90 text-[11px] font-black whitespace-nowrap">✓ 장착 중</button>`;
    } else if (isOwned) {
      btnHtml = `<button data-shopact="equip" data-id="${it.id}" class="shop-direct-btn mt-2 w-full py-1.5 f-btn-sky text-[11px] font-black whitespace-nowrap">바로 장착</button>`;
    } else if (canAfford) {
      btnHtml = `<button data-shopact="buy" data-id="${it.id}" class="shop-direct-btn mt-2 w-full py-1.5 fantasy-btn-gold text-[11px] font-black whitespace-nowrap">${it.price.toLocaleString()}G 구매</button>`;
    } else {
      btnHtml = `<button data-shopact="short" data-id="${it.id}" class="shop-direct-btn mt-2 w-full py-1.5 f-btn-wood text-[11px] font-black whitespace-nowrap opacity-80">${it.price.toLocaleString()}G</button>`;
    }
    return `
      <div class="f-card-item rar-${it.rarity} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between relative ${isEq ? 'ring-2 ring-emerald-600' : ''}">
        ${it.tier === ((currentUser.unlocked_level || 1) * 2) ? `<span class="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 border border-amber-900 text-[9px] font-black shadow whitespace-nowrap z-10">⭐ Lv.${currentUser.unlocked_level || 1} 추천</span>` : ''}
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <span class="font-black text-amber-900 whitespace-nowrap">T${it.tier} · ${it.rarLabel}</span>
          ${isOwned ? '<span class="px-1.5 py-0.5 rounded-full f-badge-parch text-[10px] font-black whitespace-nowrap">보유</span>' : ''}
        </div>
        <div class="h-14 flex items-center justify-center my-1.5 rounded-xl item-aura-${it.rarity}">
          <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="max-h-12 max-w-full object-contain drop-shadow" />
        </div>
        <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
        <div class="wq-stat-plate">
          ${it.slot==='weapon'
            ? `<div class="wq-stat-row wq-stat-atk">⚔️공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
            : `<div class="wq-stat-row wq-stat-hp">❤️체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-row wq-stat-def">🛡️방어 +${(it.defBonus||0).toLocaleString()}</div>`}
        </div>
        ${btnHtml}
      </div>
    `;
  }).join('');
}



// === js/audio.js ===
// 영웅 음성 풀·몬스터 효과음·9스테이지 BGM·TTS 발음
// ==================== 30FPS BATTLE ENGINE ====================
let battle = null;
let lastTs = 0;

function playTone(freq, dur = 0.12, type = 'triangle') {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!window._ac) window._ac = new AC();
    const o = window._ac.createOscillator();
    const g = window._ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, window._ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, window._ac.currentTime + dur);
    o.connect(g); g.connect(window._ac.destination);
    o.start(); o.stop(window._ac.currentTime + dur);
  } catch {}
}


// ==================== REAL HERO VOICES, SFX, MONSTER SFX & 9-STAGE FANTASY BGM ====================
let bgmEnabled = true;
let bgmTimer = null;
let bgmStep = 0;

function getAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!window._ac) window._ac = new AC();
  if (window._ac.state === 'suspended') window._ac.resume().catch(() => {});
  return window._ac;
}

const _heroAudioPool = {};
function releaseHeroAudioPool(hc) {
  const p = _heroAudioPool[hc];
  if (!p) return;
  Object.values(p).forEach(a => {
    try { a.pause(); a.src = ''; a.load(); } catch {}
  });
  delete _heroAudioPool[hc];
}
function playHeroAudio(hc, key, vol = 0.85) {
  try {
    const bank = HERO_AUDIO_SRC[hc];
    if (!bank) return;
    const effKey = bank[key] ? key : (key === 'v_ultimate' ? 'v_attack' : null);
    if (!effKey || !bank[effKey]) return;
    if (!_heroAudioPool[hc]) _heroAudioPool[hc] = {};
    let a = _heroAudioPool[hc][effKey];
    if (!a) {
      a = new Audio(bank[effKey]);
      a.preload = 'auto';
      _heroAudioPool[hc][effKey] = a;
    }
    a.volume = Math.min(1, Math.max(0, vol));
    a.currentTime = 0;
    a.play().catch(() => {});
  } catch {}
}

// 4 Distinct Monster-Specific Attack Sounds (Slime / Goblin / Golem / Dragon)
function playMonsterAttackSfx(monKey) {
  try {
    const ac = getAudioCtx();
    const now = ac.currentTime;
    const playOsc = (type, f1, f2, dur, vol, delay = 0) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, now + delay);
      o.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + delay + dur);
      g.gain.setValueAtTime(vol, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(now + delay); o.stop(now + delay + dur + 0.02);
    };
    if (monKey === 'slime') {
      playOsc('sine', 210, 540, 0.12, 0.24, 0);
      playOsc('triangle', 460, 150, 0.20, 0.20, 0.10);
    } else if (monKey === 'goblin') {
      playOsc('sawtooth', 520, 260, 0.14, 0.20, 0);
      playOsc('square', 190, 80, 0.18, 0.22, 0.14);
    } else if (monKey === 'orc') {
      // Heavy axe swing + low grunt thud
      playOsc('sawtooth', 160, 58, 0.26, 0.28, 0);
      playOsc('triangle', 320, 95, 0.18, 0.22, 0.14);
    } else if (monKey === 'skeleton') {
      // Sharp metallic sword clang + eerie rattle
      playOsc('square', 980, 340, 0.14, 0.16, 0);
      playOsc('sawtooth', 640, 220, 0.18, 0.18, 0.10);
    } else if (monKey === 'golem') {
      // Massive seismic ice smash
      playOsc('triangle', 110, 36, 0.34, 0.32, 0);
      playOsc('sawtooth', 260, 75, 0.22, 0.18, 0.08);
    } else if (monKey === 'sphinx') {
      // Mystical desert sandstorm wave
      playOsc('sine', 420, 860, 0.18, 0.20, 0);
      playOsc('triangle', 740, 240, 0.26, 0.22, 0.14);
    } else if (monKey === 'dragon') {
      // Deep fiery roar + flame burst
      playOsc('sawtooth', 150, 48, 0.38, 0.30, 0);
      playOsc('sawtooth', 380, 120, 0.28, 0.20, 0.12);
    } else if (monKey === 'demon_lord') {
      // Dark thunderous greatsword cleave
      playOsc('sawtooth', 130, 38, 0.36, 0.32, 0);
      playOsc('square', 460, 110, 0.24, 0.22, 0.12);
    } else if (monKey === 'lich') {
      // Haunted necromantic curse bolt
      playOsc('sine', 780, 210, 0.28, 0.22, 0);
      playOsc('triangle', 310, 140, 0.26, 0.20, 0.10);
    } else if (monKey === 'hydra') {
      // Triple-headed frost shriek
      playOsc('sawtooth', 540, 190, 0.16, 0.18, 0);
      playOsc('sawtooth', 440, 150, 0.18, 0.18, 0.09);
      playOsc('sawtooth', 340, 110, 0.22, 0.20, 0.18);
    } else {
      // Arcane Emperor cosmic beam
      playOsc('sine', 880, 290, 0.24, 0.22, 0);
      playOsc('triangle', 620, 180, 0.30, 0.24, 0.10);
    }
  } catch {}
}

const STAGE_BGM_PROFILES = {
  1: { bpm: 108, wave: 'sine',     notes: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 1046.5], bass: [261.63, 196.00] }, // 초원 하프
  2: { bpm: 100, wave: 'triangle', notes: [392.00, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 587.33], bass: [196.00, 146.83] }, // 숲 첼레스타
  3: { bpm: 116, wave: 'triangle', notes: [587.33, 659.25, 739.99, 880.00, 739.99, 659.25, 587.33, 493.88], bass: [293.66, 220.00] }, // 들판 류트
  4: { bpm: 106, wave: 'sine',     notes: [440.00, 466.16, 554.37, 587.33, 659.25, 587.33, 554.37, 466.16], bass: [220.00, 164.81] }, // 사막 오드
  5: { bpm: 98,  wave: 'sine',     notes: [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33], bass: [261.63, 220.00] }, // 태양 신전
  6: { bpm: 92,  wave: 'sine',     notes: [440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 440.00], bass: [220.00, 174.61] }, // 서리 설원
  7: { bpm: 104, wave: 'triangle', notes: [293.66, 349.23, 440.00, 523.25, 466.16, 440.00, 349.23, 329.63], bass: [146.83, 110.00] }, // 빙하 요새
  8: { bpm: 114, wave: 'triangle', notes: [329.63, 392.00, 493.88, 466.16, 493.88, 392.00, 369.99, 329.63], bass: [164.81, 123.47] }, // 마왕성 회랑
  9: { bpm: 124, wave: 'sawtooth', notes: [261.63, 311.13, 392.00, 466.16, 523.25, 466.16, 392.00, 311.13], bass: [130.81, 98.00] }   // 드래곤 성
};

function stopStageBGM() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}

function startStageBGM(lv) {
  stopStageBGM();
  if (!bgmEnabled) return;
  const prof = STAGE_BGM_PROFILES[lv] || STAGE_BGM_PROFILES[1];
  const stepMs = Math.round((60 / prof.bpm) * 500); // 8th-note gentle arpeggio
  bgmStep = 0;
  const playStep = () => {
    if (!bgmEnabled || !battle) return;
    try {
      const ac = getAudioCtx();
      const now = ac.currentTime;
      const freq = prof.notes[bgmStep % prof.notes.length];
      const o = ac.createOscillator();
      const g = ac.createGain();
      const lf = ac.createBiquadFilter();
      lf.type = 'lowpass';
      lf.frequency.value = prof.wave === 'sawtooth' ? 900 : 1800;
      o.type = prof.wave;
      o.frequency.value = freq;
      const peak = prof.wave === 'sawtooth' ? 0.028 : 0.048;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs / 1000) * 1.45);
      o.connect(lf); lf.connect(g); g.connect(ac.destination);
      o.start(now); o.stop(now + (stepMs / 1000) * 1.5);

      // Soft bass pad every 4 steps
      if (bgmStep % 4 === 0) {
        const bFreq = prof.bass[Math.floor(bgmStep / 4) % prof.bass.length];
        const bo = ac.createOscillator();
        const bg = ac.createGain();
        bo.type = 'sine';
        bo.frequency.value = bFreq;
        bg.gain.setValueAtTime(0.0001, now);
        bg.gain.linearRampToValueAtTime(0.04, now + 0.08);
        bg.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs / 1000) * 3.8);
        bo.connect(bg); bg.connect(ac.destination);
        bo.start(now); bo.stop(now + (stepMs / 1000) * 3.9);
      }
      bgmStep++;
    } catch {}
  };
  playStep();
  bgmTimer = setInterval(playStep, stepMs);
}

function speakWord(w) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(w);
    u.lang = 'en-US'; u.rate = 0.92;
    speechSynthesis.speak(u);
  } catch {}
}




// === js/systems.js ===
// 토스트 큐·업적·골드/랭크 계산·오답 복습·결과/도감 모달
// ==================== QA v24 CORE SYSTEMS: TOAST, ACHIEVEMENTS, VFX TIERS, GOLD, RANK, CODEX ====================
const _toastQueue = [];
let _toastActive = false;
function _positionGlobalToast(el) {
  const wrap = document.getElementById('battleCanvasWrap');
  if (document.body.classList.contains('battle-mode') && wrap) {
    const rect = wrap.getBoundingClientRect();
    el.style.top = Math.round(rect.top + 14) + 'px';
  } else {
    el.style.top = '106px';
  }
}
function _drainToastQueue() {
  if (_toastActive || _toastQueue.length === 0) return;
  const el = document.getElementById('globalToast');
  if (!el) return;
  const next = _toastQueue.shift();
  _toastActive = true;
  el.textContent = next.msg;
  _positionGlobalToast(el);
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    el.classList.add('hidden');
    _toastActive = false;
    if (_toastQueue.length > 0) setTimeout(_drainToastQueue, 120);
  }, next.ms);
}
function showToast(msg, ms = 2200) {
  if (!msg) return;
  _toastQueue.push({ msg: String(msg), ms });
  _drainToastQueue();
}

const ACHIEVEMENTS = [
  { id: 'no_damage', title: '무결점 용사 (노대미지 클리어)', bonus: 150 },
  { id: 'combo_10', title: '10연속 정답 마스터', bonus: 150 },
  { id: 'ult_master', title: '필살기 마스터', bonus: 100 },
  { id: 'legendary_collector', title: '전설 장비 수집가', bonus: 200 }
];

function unlockAchievement(achId) {
  if (!currentUser) return false;
  if (!Array.isArray(currentUser.achievements)) currentUser.achievements = [];
  if (currentUser.achievements.includes(achId)) return false;
  const ach = ACHIEVEMENTS.find(a => a.id === achId);
  if (!ach) return false;
  currentUser.achievements.push(achId);
  currentUser.gold += ach.bonus;
  updateHUD();
  showToast(`🏆 업적 달성: ${ach.title} (+${ach.bonus}G)!`, 2600);
  return true;
}

function getWeaponVfxType(heroClass, tier) {
  const t = Math.max(1, Math.min(20, Number(tier || 1)));
  const band = t <= 4 ? 0 : t <= 8 ? 1 : t <= 12 ? 2 : t <= 16 ? 3 : 4;
  const map = {
    knight: ['SLASH_BASIC', 'DASH_CLEAVE', 'ELEMENTAL_WAVE', 'HOLY_CROSS', 'EXCALIBUR_RAIN'],
    archer: ['ARROW_SINGLE', 'MULTI_TRIPLE', 'PETAL_FROST_BARRAGE', 'PRISM_PIERCE', 'STARLIGHT_METEOR'],
    mage:   ['ARCANE_BOLT', 'RUNE_RING', 'ELEMENTAL_METEOR', 'ABYSS_SOLAR_BEAM', 'GALAXY_NOVA']
  };
  return (map[heroClass] || map.knight)[band];
}

function calcMonsterGold(lv, isDouble, isUlt, isFever, isCritical) {
  let base = isDouble ? (70 + lv * 10) : (30 + lv * 5);
  if (isFever) base *= 2;
  if (isCritical) base *= 2;
  const ultBonus = isUlt ? 50 : 0;
  return Math.floor(base + ultBonus);
}

function calcBattleRank(hitsTaken, correctCnt, totalCnt, hpRatio = 1) {
  const acc = totalCnt > 0 ? (correctCnt / totalCnt) : 0;
  if (hitsTaken === 0 || (hpRatio >= 0.9 && acc >= 0.95)) return 'S';
  if (hpRatio >= 0.5) return 'A';
  return 'B';
}

function recordWrongWord(word, meaning, grade) {
  if (!currentUser || !word) return;
  if (!Array.isArray(currentUser.wrong_words)) currentUser.wrong_words = [];
  if (!currentUser.wrong_words.some(w => w.word === word && w.grade === grade)) {
    currentUser.wrong_words.push({ word, meaning, grade });
  }
  if (battle && Array.isArray(battle.sessionWrongWords)) {
    if (!battle.sessionWrongWords.some(w => w.word === word)) {
      battle.sessionWrongWords.push({ word, meaning, grade });
    }
  }
}

function showWrongReviewToast(word, meaning, speakTxt) {
  const bar = document.getElementById('wrongFeedbackBar');
  const uWrap = document.getElementById('ultChargeWrap');
  const uBtn = document.getElementById('ultBtn');
  const uDbl = document.getElementById('ultDoubleBanner');
  if (!bar) return;
  if (uWrap) uWrap.classList.add('hidden');
  if (uBtn) uBtn.classList.add('hidden');
  if (uDbl) uDbl.classList.add('hidden');
  bar.textContent = `❌ 오답: ${word} — ${meaning} 🔊`;
  bar.classList.remove('hidden');
  // Auto-play native pronunciation once (zero extra button press needed!)
  try { speakWord(speakTxt || word); } catch {}
  clearTimeout(bar._t);
  bar._t = setTimeout(() => {
    bar.classList.add('hidden');
    if (battle) updateBattleHUD();
  }, 1500);
}
function clearWrongFeedbackBar() {
  const bar = document.getElementById('wrongFeedbackBar');
  if (bar) {
    clearTimeout(bar._t);
    bar.classList.add('hidden');
  }
}

function spawnFloatingText(text, x, y, color = '#facc15') {
  if (!battle) return;
  if (!Array.isArray(battle.floatingTexts)) battle.floatingTexts = [];
  const staggerY = (battle.floatingTexts.length % 3) * 26;
  battle.floatingTexts.push({ text, x, y: y - staggerY, color, t: 0, dur: 1.05 });
}


// ==================== REWARDED AD ABSTRACTION (v24 Ch.10 Opt-in 3x Policy) ====================
window.WordsQuestAds = (() => {
  const getInitialMode = () => {
    try {
      const qs = new URLSearchParams(window.location.search || '');
      if (qs.get('ad_mock') === '1') return 'MOCK';
    } catch {}
    return 'PLACEHOLDER';
  };

  const getLocalDateKey = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const getCap = () => {
    const c = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_DAILY_CAP) || 5);
    return isFinite(c) && c > 0 ? Math.round(c) : 5;
  };

  const getMult = () => {
    const m = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_MULT) || 3);
    return isFinite(m) && m >= 2 ? m : 3;
  };

  const storageKey = (userId) => `wq_reward_ad_daily_${userId || 'guest'}`;
  const _memDaily = {};

  const getDailyStatus = (userId) => {
    const today = getLocalDateKey();
    const cap = getCap();
    const k = storageKey(userId);
    let used = 0;
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.date === today) {
          used = Math.max(0, Math.min(cap, Number(parsed.used) || 0));
        }
      }
    } catch {
      const m = _memDaily[k];
      if (m && m.date === today) used = Math.max(0, Math.min(cap, Number(m.used) || 0));
    }
    return { date: today, used, remaining: Math.max(0, cap - used), cap };
  };

  const recordDailyUse = (userId) => {
    const st = getDailyStatus(userId);
    const nextUsed = Math.min(st.cap, st.used + 1);
    const k = storageKey(userId);
    _memDaily[k] = { date: st.date, used: nextUsed };
    try {
      localStorage.setItem(k, JSON.stringify({ date: st.date, used: nextUsed }));
    } catch {}
    return { date: st.date, used: nextUsed, remaining: Math.max(0, st.cap - nextUsed), cap: st.cap };
  };

  const api = {
    mode: getInitialMode(),
    getMult,
    getCap,
    getDailyStatus,
    recordDailyUse,
    showRewardedAd({ stageLv, baseGold, onReward, onDismiss, onError } = {}) {
      const mode = api.mode || 'PLACEHOLDER';
      if (mode === 'PLACEHOLDER') {
        if (typeof showToast === 'function') {
          showToast('구글 보상형 광고 연동 준비 중입니다.', 2200);
        }
        return;
      }
      if (mode === 'MOCK') {
        // Developer Mock Mode (?ad_mock=1): 2s countdown overlay with early-dismiss option
        const existing = document.getElementById('wqMockAdOverlay');
        if (existing) existing.remove();
        const ov = document.createElement('div');
        ov.id = 'wqMockAdOverlay';
        let sec = 2;
        ov.innerHTML = `
          <div class="wq-mock-ad-box space-y-3">
            <div class="text-[11px] font-black text-amber-400 tracking-wider uppercase">DEVELOPER MOCK AD (?ad_mock=1)</div>
            <div class="text-base font-black">🎬 보상형 광고 시뮬레이션</div>
            <div id="wqMockAdTimer" class="text-2xl font-black text-amber-300">${sec}초 후 보상 지급</div>
            <div class="text-xs text-amber-100/80">Lv.${stageLv || 1} 클리어 · 기본 +${(baseGold || 0).toLocaleString()}G</div>
            <button id="wqMockAdDismissBtn" type="button" class="mt-2 px-4 py-2 rounded-lg f-btn-crimson text-xs font-black">✕ 중도 닫기 (보상 미지급)</button>
          </div>
        `;
        document.body.appendChild(ov);
        let finished = false;
        const cleanup = () => {
          clearInterval(iv);
          if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        };
        const dismissBtn = ov.querySelector('#wqMockAdDismissBtn');
        if (dismissBtn) {
          dismissBtn.onclick = () => {
            if (finished) return;
            finished = true;
            cleanup();
            if (typeof onDismiss === 'function') onDismiss();
          };
        }
        const iv = setInterval(() => {
          sec -= 1;
          const tEl = ov.querySelector('#wqMockAdTimer');
          if (sec > 0) {
            if (tEl) tEl.textContent = `${sec}초 후 보상 지급`;
          } else {
            if (finished) return;
            finished = true;
            cleanup();
            if (typeof onReward === 'function') onReward();
          }
        }, 1000);
        return;
      }
      if (mode === 'LIVE') {
        // TODO: Google H5 Games Ads (adBreak) 또는 AdMob WebView 브리지 연결 지점
        if (typeof onError === 'function') onError(new Error('LIVE_AD_SDK_NOT_BOUND'));
        return;
      }
      if (typeof onError === 'function') onError(new Error('UNKNOWN_AD_MODE'));
    }
  };
  return api;
})();

function showBattleResultModal(isVictory) {
  const b = battle;
  const modal = document.getElementById('battleResultModal');
  if (!modal || !b) return;
  const hpRatio = b.maxHp > 0 ? (b.hp / b.maxHp) : 0;
  const rank = isVictory ? calcBattleRank(b.hitsTaken || 0, b.correctCnt || 0, b.totalAnswers || 1, hpRatio) : 'B';
  const acc = b.totalAnswers > 0 ? Math.round((b.correctCnt / b.totalAnswers) * 100) : 0;
  document.getElementById('resRankBadge').textContent = isVictory ? rank : '💀';
  document.getElementById('resTitle').textContent = isVictory ? `Lv.${b.st.lv} 정복 완료!` : '도전 실패 — 다시 도전해 보세요!';
  document.getElementById('resSub').textContent = `${b.st.name} · 보스: ${b.st.bossName || ''}`;
  document.getElementById('resGold').textContent = `+${(b.earnedGold || 0).toLocaleString()}G`;
  document.getElementById('resAcc').textContent = `${acc}%`;
  document.getElementById('resCombo').textContent = `${b.maxCombo || 0}콤보`;

  const wWrap = document.getElementById('resWrongWrap');
  const wList = document.getElementById('resWrongList');
  const wrongs = b.sessionWrongWords || [];
  if (wrongs.length > 0) {
    wWrap.classList.remove('hidden');
    wList.innerHTML = wrongs.map(w => `
      <div class="flex items-center justify-between gap-2 bg-white/80 rounded-lg px-2.5 py-1.5 border border-rose-200">
        <span class="text-xs font-black text-amber-950">${w.word} <span class="text-amber-800 font-bold">(${w.meaning})</span></span>
        <button type="button" data-speak="${w.word}" class="res-speak-btn px-2.5 py-1 rounded-lg f-btn-sky text-[11px] font-black">🔊 발음 듣기</button>
      </div>`).join('');
  } else {
    wWrap.classList.add('hidden');
    wList.innerHTML = '';
  }

  // Configure Opt-in Rewarded Ad Slot (Victory Only!)
  const adSlot = document.getElementById('rewardAdSlot');
  const adBtn = document.getElementById('btn-reward-ad-claim');
  const adMain = document.getElementById('rewardAdMainTxt');
  const adSub = document.getElementById('rewardAdSubTxt');
  const adPrep = document.getElementById('rewardAdPrepBadge');
  if (adSlot && adBtn && window.WordsQuestAds) {
    const uid = (currentUser && (currentUser.id || currentUser.user_id || currentUser.email)) || 'guest';
    const baseGold = Math.max(0, Math.round(b.earnedGold || 0));
    if (isVictory && baseGold > 0) {
      adSlot.classList.remove('hidden');
      const mult = window.WordsQuestAds.getMult();
      const extraGold = Math.round(baseGold * Math.max(0, mult - 1));
      const renderAdBtnState = () => {
        const st = window.WordsQuestAds.getDailyStatus(uid);
        adBtn.classList.remove('claimed', 'exhausted');
        if (adPrep) adPrep.classList.toggle('hidden', window.WordsQuestAds.mode !== 'PLACEHOLDER' || !!b.rewardAdClaimed || st.remaining <= 0);
        if (b.rewardAdClaimed) {
          adBtn.disabled = true;
          adBtn.classList.add('claimed');
          if (adMain) adMain.innerHTML = `✓ ${mult}배 보상 수령 완료 (+${extraGold.toLocaleString()}G)`;
          if (adSub) adSub.textContent = `오늘 ${st.remaining}/${st.cap} 남음`;
        } else if (st.remaining <= 0) {
          adBtn.disabled = true;
          adBtn.classList.add('exhausted');
          if (adMain) adMain.textContent = `오늘의 광고 보상 완료 (0/${st.cap})`;
          if (adSub) adSub.textContent = '내일 자정(00:00) 초기화';
        } else {
          adBtn.disabled = false;
          if (adMain) adMain.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" class="inline-block mr-1 -mt-0.5 shrink-0" fill="#fef08a" stroke="#4a2c15" stroke-width="2.2"><path d="M3 18h18v2H3zM4 16L2 7l5 4 5-6 5 6 5-4-2 9z"/></svg><span>광고 보고 ${mult}배 받기 (+${extraGold.toLocaleString()}G 추가!)</span>`;
          if (adSub) adSub.textContent = `오늘 ${st.remaining}/${st.cap} 남음`;
        }
      };
      renderAdBtnState();
      adBtn.onclick = () => {
        if (b.rewardAdClaimed || b._rewardAdPending) return;
        const st = window.WordsQuestAds.getDailyStatus(uid);
        if (st.remaining <= 0) { renderAdBtnState(); return; }
        b._rewardAdPending = true;
        window.WordsQuestAds.showRewardedAd({
          stageLv: b.st.lv,
          baseGold,
          onReward: () => {
            b._rewardAdPending = false;
            if (b.rewardAdClaimed) return;
            b.rewardAdClaimed = true;
            window.WordsQuestAds.recordDailyUse(uid);
            b.earnedGold = (b.earnedGold || 0) + extraGold;
            if (currentUser) currentUser.gold = (currentUser.gold || 0) + extraGold;
            document.getElementById('resGold').textContent = `+${b.earnedGold.toLocaleString()}G (${mult}배!)`;
            updateHUD();
            saveCurrentUser(`reward_ad_${mult}x`);
            if (typeof showToast === 'function') {
              showToast(`🎉 ${mult}배 보상 수령 완료! +${extraGold.toLocaleString()}G 획득!`, 2400);
            }
            renderAdBtnState();
          },
          onDismiss: () => {
            b._rewardAdPending = false;
            if (typeof showToast === 'function') {
              showToast('광고를 끝까지 시청해야 보상이 지급됩니다.', 2000);
            }
          },
          onError: () => {
            b._rewardAdPending = false;
            if (typeof showToast === 'function') {
              showToast('광고를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 2000);
            }
          }
        });
        if (window.WordsQuestAds.mode === 'PLACEHOLDER') {
          b._rewardAdPending = false;
        }
      };
    } else {
      adSlot.classList.add('hidden');
      adBtn.onclick = null;
    }
  }

  const pBtn = document.getElementById('resPrimaryBtn');
  const nextLv = b.st.lv < 9 ? b.st.lv + 1 : b.st.lv;
  if (isVictory && b.st.lv < 9) {
    pBtn.textContent = `다음 스테이지 (Lv.${nextLv})`;
    pBtn.onclick = () => { modal.classList.add('hidden'); startStage(nextLv); };
  } else {
    pBtn.textContent = '다시 도전';
    pBtn.onclick = () => { modal.classList.add('hidden'); startStage(b.st.lv); };
  }
  document.getElementById('resLobbyBtn').onclick = () => {
    modal.classList.add('hidden');
    battle = null;
    showView('map');
    renderStageMap();
  };
  modal.classList.remove('hidden');
}

function renderCodexModal() {
  const grid = document.getElementById('codexGrid');
  if (!grid || !currentUser) return;
  const cleared = new Set(currentUser.cleared_levels || []);
  grid.innerHTML = STAGES.map(st => {
    const unlocked = cleared.has(st.lv);
    const sampleWord = (VOCAB[String(st.lv)] || [['apple','사과']])[0];
    const imgSrc = MONS_SRC[st.boss] || MONS_SRC.slime;
    return `
      <div class="fantasy-card parchment-safe rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5">
        <div class="text-[10px] font-black text-amber-800">Lv.${st.lv} 보스</div>
        <img src="${imgSrc}" alt="${st.bossName}" class="w-16 h-16 object-contain ${unlocked ? '' : 'brightness-0 opacity-40'}" />
        <div class="text-xs font-black text-amber-950">${unlocked ? st.bossName : '??? (미해금)'}</div>
        ${unlocked
          ? `<button type="button" data-speak="${sampleWord[0]}" class="codex-speak-btn w-full py-1 rounded-lg f-btn-sky text-[10px] font-black">${sampleWord[0]} · ${sampleWord[1]}</button>`
          : `<div class="text-[10px] font-bold text-stone-600">Lv.${st.lv} 정복 시 해금</div>`}
      </div>`;
  }).join('');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

