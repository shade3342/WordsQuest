
function getShortGradeLabel(lv) {
  const n = Number(lv) || 1;
  if (n <= 6) return `초${n}`;
  if (n <= 9) return `중${n - 6}`;
  return `고${n - 9}`;
}
function getCleanStageTitle(name) {
  return String(name || '').includes('·') ? String(name).split('·').slice(1).join('·').trim() : String(name || '');
}


// RC1: Seamless 1-time localStorage migration to word_chronicle_* keys
(function migrateLegacyStorage() {
  try {
    const pairs = [
      ['wq_users_v1', 'word_chronicle_users_v1'],
      ['wq_session_v1', 'word_chronicle_session_v1'],
      ['wq_cfg_v1', 'word_chronicle_cfg_v1'],
      ['wq_v33_balance_master', 'word_chronicle_balance_master']
    ];
    pairs.forEach(([oldK, newK]) => {
      if (!localStorage.getItem(newK) && localStorage.getItem(oldK)) {
        localStorage.setItem(newK, localStorage.getItem(oldK));
      }
    });
  } catch {}
})();

// === js/rpg-balance.js ===
// 워드 크로니클 v24 RPG 캐릭터 성장·전투 밸런스 엔진 및 실시간 스프레드시트 동기화 로더
const BALANCE_CACHE_KEY = 'wq_v34_balance_rc28';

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
  MOB_DEF_MITIGATION_CAP: 0.45,
  BOSS_DEF_MITIGATION_CAP: 0.55,
  ULT_DEF_PENETRATION: 0.50,
  DEF_K_BASE: 100,
  DEF_K_PER_LV: 20,
  DEF_K_BY_LV: { 1:150, 2:230, 3:520, 4:980, 5:1210, 6:2150, 7:3640, 8:4430, 9:7120, 10:11310, 11:13250, 12:21710 },
  POTION_HEAL_RATIO: 0.35,
  FULL_HP_POTION_BONUS_G: 50,
  BOSS_HIT_BONUS_SEC: 2,
  REWARD_AD_MULT: 3,
  REWARD_AD_HINT_BONUS: 20,
  DAILY_HINT_DEFAULT: 30
};

// RC28 Phase 2 Progressive Minimum Stage Clear Requirements (clears of lv needed to unlock lv+1; total 68 clears for Lv.12)
const STAGE_UNLOCK_REQ = { 1:1, 2:2, 3:2, 4:3, 5:4, 6:5, 7:6, 8:8, 9:10, 10:12, 11:15 };

// RC20 Fix 1: Hydrate MONS_SRC from packed window.MONSTER_DATA_MAP so Codex & Battle never 404
function resolveMonsterSrc(key) {
  const k = String(key || 'slime').trim();
  const map = (typeof window !== 'undefined' && window.MONSTER_DATA_MAP) ? window.MONSTER_DATA_MAP : null;
  if (map) {
    if (map[k + '.webp']) return map[k + '.webp'];
    if (map[k + '.png']) return map[k + '.png'];
    if (map[k]) return map[k];
  }
  if (typeof MONS_SRC !== 'undefined' && MONS_SRC[k]) return MONS_SRC[k];
  return (typeof MONS_SRC !== 'undefined' && MONS_SRC.slime) ? MONS_SRC.slime : '';
}
(function hydrateMonsSrcFromPack() {
  if (typeof MONS_SRC === 'undefined' || typeof window === 'undefined' || !window.MONSTER_DATA_MAP) return;
  const map = window.MONSTER_DATA_MAP;
  Object.keys(MONS_SRC).forEach(k => {
    const val = String(MONS_SRC[k] || '');
    if (!val.startsWith('data:')) {
      if (map[k + '.webp']) MONS_SRC[k] = map[k + '.webp'];
      else if (map[k + '.png']) MONS_SRC[k] = map[k + '.png'];
    }
  });
})();

// RC20 Fix 4: Equipment rarity unlock gate by grade progression (초등=일반/희귀, 중1=영웅, 고1=신화)
function getEquipmentUnlockInfo(it, user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const unlockedLv = Number((u && u.unlocked_level) || 1);
  const rar = String((it && it.rarity) || 'common').toLowerCase();
  if (rar === 'epic' && unlockedLv < 7) {
    return { unlocked: false, reqLv: 7, shortBadge: '🔒 중1 해금', label: '중1 진입 시 해금' };
  }
  if (rar === 'mythic' && unlockedLv < 10) {
    return { unlocked: false, reqLv: 10, shortBadge: '🔒 고1 해금', label: '고1 진입 시 해금' };
  }
  return { unlocked: true, reqLv: 1, shortBadge: '', label: '' };
}


// RC14 4-Piece Armor (ARM/HLM/CLK/BTS) Upward-Compatible Rarity Set Bonuses
const ARMOR_SET_BONUS_TABLE = {
  1: { rarity: 'common', label: '일반', atkPct: 0.05, goldPct: 0.10 },
  2: { rarity: 'rare',   label: '희귀', atkPct: 0.10, goldPct: 0.20 },
  3: { rarity: 'epic',   label: '영웅', atkPct: 0.15, goldPct: 0.30 },
  4: { rarity: 'mythic', label: '신화', atkPct: 0.20, goldPct: 0.45 }
};

const HERO_CLASS_PREFIX = { knight: 'PAL', archer: 'ARC', mage: 'MAG' };
const SLOT_TO_CODE = { weapon: 'WPN', armor: 'ARM', helm: 'HLM', cape: 'CLK', boots: 'BTS', pet: 'BTS' };

function getStarterWeaponId(hc) {
  const pref = HERO_CLASS_PREFIX[hc] || 'PAL';
  return pref + '_S01_WPN';
}

function resolvePackedAsset(src) {
  if (!src || typeof src !== 'string' || src.startsWith('data:')) return src;
  const clean = src.split('?')[0];
  const base = clean.substring(clean.lastIndexOf('/') + 1);
  if (clean.includes('/assets/bg/') && window.BG_DATA_MAP && window.BG_DATA_MAP[base]) return window.BG_DATA_MAP[base];
  if (clean.includes('/assets/monsters/') && window.MONSTER_DATA_MAP && window.MONSTER_DATA_MAP[base]) return window.MONSTER_DATA_MAP[base];
  if (clean.includes('/assets/ui/') && window.UI_PACK && window.UI_PACK[base]) return window.UI_PACK[base];
  return src;
}
function getItemImgSrc(it) {
  if (!it) return '';
  if (window.EQUIP_DATA_MAP && it.id && window.EQUIP_DATA_MAP[it.id]) return window.EQUIP_DATA_MAP[it.id];
  if (it.imgSrc) return it.imgSrc;
  if (typeof ITEM_IMGS !== 'undefined' && it.icon && ITEM_IMGS[it.icon]) return ITEM_IMGS[it.icon];
  return '';
}

function migrateLegacyItemId(id) {
  if (!id || typeof id !== 'string') return id;
  if (COSMETICS_BY_ID[id]) return id;
  const m = id.match(/^(knight|archer|mage)_(weapon|armor|helm|cape|pet|boots)_(\d{1,2})$/i);
  if (m) {
    const pref = HERO_CLASS_PREFIX[m[1].toLowerCase()] || 'PAL';
    const scode = SLOT_TO_CODE[m[2].toLowerCase()] || 'BTS';
    const tier = Math.max(1, Math.min(20, parseInt(m[3], 10) || 1));
    const newId = `${pref}_S${String(tier).padStart(2, '0')}_${scode}`;
    return newId;
  }
  return id;
}

function migrateEquipObj(eqObj, hc) {
  const starter = getStarterWeaponId(hc);
  const out = { weapon: starter, armor: null, helm: null, cape: null, boots: null };
  if (!eqObj || typeof eqObj !== 'object') return out;
  if (eqObj.weapon) out.weapon = migrateLegacyItemId(eqObj.weapon) || starter;
  if (eqObj.armor)  out.armor  = migrateLegacyItemId(eqObj.armor);
  if (eqObj.helm)   out.helm   = migrateLegacyItemId(eqObj.helm);
  if (eqObj.cape)   out.cape   = migrateLegacyItemId(eqObj.cape);
  // 1:1 migration of legacy pet slot -> boots (BTS) slot
  const btsRaw = eqObj.boots || eqObj.pet || null;
  if (btsRaw) out.boots = migrateLegacyItemId(btsRaw);
  return out;
}

function migrateUserProfile(u) {
  if (!u || typeof u !== 'object') return u;
  // Migrate owned_items (1:1 legacy knight/archer/mage_* & *_pet_XX -> PAL/ARC/MAG_SXX_BTS)
  const ownedRaw = Array.isArray(u.owned_items) ? u.owned_items : [];
  const ownedSet = new Set(['PAL_S01_WPN', 'ARC_S01_WPN', 'MAG_S01_WPN']);
  ownedRaw.forEach(id => {
    const nid = migrateLegacyItemId(id);
    if (nid) ownedSet.add(nid);
  });
  u.owned_items = Array.from(ownedSet);

  // Migrate equipped_by_class & equipped (remove pet, map to boots)
  const rawByCls = (u.equipped_by_class && typeof u.equipped_by_class === 'object') ? u.equipped_by_class : {};
  u.equipped_by_class = {
    knight: migrateEquipObj(rawByCls.knight || (u.hero_class === 'knight' ? u.equipped : null), 'knight'),
    archer: migrateEquipObj(rawByCls.archer || (u.hero_class === 'archer' ? u.equipped : null), 'archer'),
    mage:   migrateEquipObj(rawByCls.mage   || (u.hero_class === 'mage'   ? u.equipped : null), 'mage')
  };
  const hc = (u.hero_class && u.equipped_by_class[u.hero_class]) ? u.hero_class : 'knight';
  u.equipped = u.equipped_by_class[hc];

  // Ensure every equipped item is present in owned_items
  Object.values(u.equipped_by_class).forEach(eq => {
    Object.values(eq).forEach(id => { if (id && !ownedSet.has(id)) { ownedSet.add(id); u.owned_items.push(id); } });
  });

  // Migrate stageClearCounts & preserve existing cleared_levels / unlocked_level
  if (!u.stageClearCounts || typeof u.stageClearCounts !== 'object') u.stageClearCounts = {};
  if (!Array.isArray(u.cleared_levels)) u.cleared_levels = [];
  if (!Array.isArray(u.cleared_idioms)) u.cleared_idioms = [];
  u.cleared_levels.forEach(lv => {
    const k = String(lv);
    if (!u.stageClearCounts[k] || u.stageClearCounts[k] < 1) u.stageClearCounts[k] = 1;
  });
  if (typeof ensureDailyHints === 'function') ensureDailyHints(u);
  if (typeof normalizeVocabMastery === 'function') u.vocab_mastery = normalizeVocabMastery(u.vocab_mastery);
  else if (!u.vocab_mastery || typeof u.vocab_mastery !== 'object') u.vocab_mastery = {};
  if (typeof ensureAttendanceState === 'function') ensureAttendanceState(u);
  else if (!u.attendance || typeof u.attendance !== 'object') u.attendance = {};
  u.ad_free_pass = (u.ad_free_pass === true || u.ad_free_pass === 'TRUE' || u.ad_free_pass === 'true' || u.ad_free_pass === 1);
  u.starter_pack = (u.starter_pack === true || u.starter_pack === 'TRUE' || u.starter_pack === 'true' || u.starter_pack === 1);
  const rawMsField = (u.starter_milestones_json !== undefined) ? u.starter_milestones_json : u.starter_milestones;
  if (typeof normalizeStarterMilestones === 'function') {
    u.starter_milestones_json = normalizeStarterMilestones(rawMsField);
  } else if (!Array.isArray(u.starter_milestones_json)) {
    try {
      const parsed = typeof u.starter_milestones_json === 'string' ? JSON.parse(u.starter_milestones_json) : [];
      u.starter_milestones_json = Array.isArray(parsed) ? parsed : [];
    } catch { u.starter_milestones_json = []; }
  }
  return u;
}

function getStageClearCount(user, lv) {
  if (!user) return 0;
  const k = String(lv);
  const cnt = (user.stageClearCounts && Number(user.stageClearCounts[k])) || 0;
  if (cnt > 0) return cnt;
  if (Array.isArray(user.cleared_levels) && user.cleared_levels.includes(Number(lv))) return 1;
  return 0;
}

function getRequiredClearsForNextStage(prevLv) {
  return STAGE_UNLOCK_REQ[Number(prevLv)] || 1;
}

function isStageUnlocked(user, lv) {
  const n = Number(lv) || 1;
  if (n <= 1) return true;
  if (!user) return false;
  // Never re-lock stages already unlocked by existing users
  if ((Number(user.unlocked_level) || 1) >= n) return true;
  const req = getRequiredClearsForNextStage(n - 1);
  return getStageClearCount(user, n - 1) >= req;
}

function getPlayerDefK(lv) {
  const f = COMBAT_FORMULAS;
  const n = Math.max(1, Math.min(12, Number(lv) || 1));
  if (f.DEF_K_BY_LV && f.DEF_K_BY_LV[n]) return Number(f.DEF_K_BY_LV[n]);
  return (f.DEF_K_BASE || 100) + (f.DEF_K_PER_LV || 20) * n;
}

const DEFAULT_TIER_ATK_BONUS = {
  1:10, 2:30, 3:45, 4:60, 5:80, 6:100, 7:125, 8:155, 9:190, 10:225,
  11:270, 12:315, 13:370, 14:430, 15:500, 16:570, 17:655, 18:740, 19:850, 20:960
};

const DEFAULT_STAGE_STATS = {
  1:  { recTier:2,  recTotalAtk:50,  mobDef:10,  bossDef:15,  normalMobHp:46,  doubleMobEachHp:41,  bossHp:470,   bossTime:45, reward:390,  mobRawAtk:40,    bossRawAtk:55,    estGoldPerRun:650   },
  2:  { recTier:3,  recTotalAtk:65,  mobDef:15,  bossDef:20,  normalMobHp:59,  doubleMobEachHp:53,  bossHp:690,   bossTime:45, reward:570,  mobRawAtk:140,   bossRawAtk:185,   estGoldPerRun:950   },
  3:  { recTier:5,  recTotalAtk:100, mobDef:15,  bossDef:20,  normalMobHp:91,  doubleMobEachHp:82,  bossHp:1070,  bossTime:45, reward:810,  mobRawAtk:330,   bossRawAtk:430,   estGoldPerRun:1350  },
  4:  { recTier:7,  recTotalAtk:145, mobDef:25,  bossDef:40,  normalMobHp:127, doubleMobEachHp:114, bossHp:2010,  bossTime:48, reward:1110, mobRawAtk:730,   bossRawAtk:945,   estGoldPerRun:1850  },
  5:  { recTier:8,  recTotalAtk:175, mobDef:30,  bossDef:45,  normalMobHp:152, doubleMobEachHp:137, bossHp:2640,  bossTime:50, reward:1470, mobRawAtk:1065,  bossRawAtk:1385,  estGoldPerRun:2450  },
  6:  { recTier:10, recTotalAtk:245, mobDef:40,  bossDef:60,  normalMobHp:207, doubleMobEachHp:186, bossHp:3585,  bossTime:52, reward:1920, mobRawAtk:2235,  bossRawAtk:2905,  estGoldPerRun:3200  },
  7:  { recTier:12, recTotalAtk:335, mobDef:55,  bossDef:80,  normalMobHp:273, doubleMobEachHp:246, bossHp:6030,  bossTime:55, reward:2460, mobRawAtk:4505,  bossRawAtk:5850,  estGoldPerRun:4100  },
  8:  { recTier:13, recTotalAtk:390, mobDef:70,  bossDef:105, normalMobHp:307, doubleMobEachHp:276, bossHp:7190,  bossTime:58, reward:3090, mobRawAtk:6605,  bossRawAtk:8580,  estGoldPerRun:5150  },
  9:  { recTier:15, recTotalAtk:520, mobDef:90,  bossDef:135, normalMobHp:394, doubleMobEachHp:355, bossHp:10755, bossTime:60, reward:3840, mobRawAtk:12865, bossRawAtk:16710, estGoldPerRun:6400  },
  10: { recTier:17, recTotalAtk:675, mobDef:120, bossDef:180, normalMobHp:482, doubleMobEachHp:434, bossHp:14395, bossTime:62, reward:4680, mobRawAtk:24955, bossRawAtk:32410, estGoldPerRun:7800  },
  11: { recTier:18, recTotalAtk:760, mobDef:160, bossDef:240, normalMobHp:507, doubleMobEachHp:456, bossHp:17190, bossTime:65, reward:5640, mobRawAtk:36110, bossRawAtk:46895, estGoldPerRun:9400  },
  12: { recTier:20, recTotalAtk:980, mobDef:210, bossDef:315, normalMobHp:606, doubleMobEachHp:545, bossHp:21330, bossTime:65, reward:6720, mobRawAtk:74025, bossRawAtk:96135, estGoldPerRun:11200 }
};

let COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS };
let LIVE_BALANCE_META = { source: 'local_default', updatedAt: '' };
const COSMETICS_BY_ID = {};

function initDefaultRpgStats() {
  COSMETICS.forEach(it => {
    COSMETICS_BY_ID[it.id] = it;
    if (it.slot === 'weapon') {
      if (typeof it.atkBonus !== 'number') it.atkBonus = DEFAULT_TIER_ATK_BONUS[it.tier] || 10;
      it.hpBonus = 0;
      it.defBonus = 0;
      it.collectionHpBonus = 0;
    } else {
      it.atkBonus = 0;
      // Preserve decoupled static hpBonus / defBonus / collectionHpBonus from data-items.js!
      if (typeof it.hpBonus !== 'number') it.hpBonus = Math.round((it.price || 0) * COMBAT_FORMULAS.HP_PER_EQUIPPED_GOLD);
      if (typeof it.defBonus !== 'number') it.defBonus = Math.round((it.price || 0) * COMBAT_FORMULAS.DEF_PER_EQUIPPED_GOLD);
      if (typeof it.collectionHpBonus !== 'number') it.collectionHpBonus = (it.price || 0) > 0 ? Math.max(1, Math.round(it.price * COMBAT_FORMULAS.COLLECTION_HP_PER_OWNED_GOLD)) : 0;
    }
  });
  STAGES.forEach(st => {
    const d = DEFAULT_STAGE_STATS[st.lv] || DEFAULT_STAGE_STATS[1];
    Object.assign(st, d);
  });
}

function getItemById(id) {
  if (!id) return null;
  if (COSMETICS_BY_ID[id]) return COSMETICS_BY_ID[id];
  const mid = migrateLegacyItemId(id);
  return mid ? (COSMETICS_BY_ID[mid] || null) : null;
}

function applyLiveBalanceConfig(bal, sourceLabel = 'live_sheet') {
  if (!bal || typeof bal !== 'object') return false;
  if (bal.formulas && typeof bal.formulas === 'object') {
    COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS, ...bal.formulas };
    if (!COMBAT_FORMULAS.DEF_K_BY_LV) COMBAT_FORMULAS.DEF_K_BY_LV = DEFAULT_COMBAT_FORMULAS.DEF_K_BY_LV;
  }
  if (bal.weapons && typeof bal.weapons === 'object') {
    Object.keys(bal.weapons).forEach(id => {
      const w = bal.weapons[id];
      const it = getItemById(id);
      if (!it || !w) return;
      if (typeof w.price === 'number' && isFinite(w.price)) it.price = Math.max(0, Math.round(w.price));
      if (typeof w.atkBonus === 'number' && isFinite(w.atkBonus)) it.atkBonus = w.atkBonus;
    });
  }
  if (bal.armors && typeof bal.armors === 'object') {
    Object.keys(bal.armors).forEach(id => {
      const a = bal.armors[id];
      const it = getItemById(id);
      if (!it || !a) return;
      if (typeof a.price === 'number' && isFinite(a.price)) it.price = Math.max(0, Math.round(a.price));
      if (typeof a.hpBonus === 'number' && isFinite(a.hpBonus)) it.hpBonus = Math.round(a.hpBonus);
      if (typeof a.defBonus === 'number' && isFinite(a.defBonus)) it.defBonus = Math.round(a.defBonus);
      if (typeof a.collectionHpBonus === 'number' && isFinite(a.collectionHpBonus)) it.collectionHpBonus = Math.round(a.collectionHpBonus);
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
      const defSt = DEFAULT_STAGE_STATS[st.lv] || {};
      if (sb.bossHp && Number(sb.bossHp) >= (defSt.bossHp || 0)) st.bossHp = Number(sb.bossHp);
      if (sb.bossTime) st.bossTime = Number(sb.bossTime);
      if (sb.reward) st.reward = Number(sb.reward);
      if (sb.mobRawAtk) st.mobRawAtk = Number(sb.mobRawAtk);
      if (sb.bossRawAtk) st.bossRawAtk = Number(sb.bossRawAtk);
      if (sb.estGoldPerRun) st.estGoldPerRun = Number(sb.estGoldPerRun);
    });
  }
  LIVE_BALANCE_META = { source: sourceLabel, updatedAt: bal.updatedAt || new Date().toISOString() };
  return true;
}

async function syncLiveBalanceFromCloud() {
  // RC14 uses embedded ActAsset 300-part static balance unless live sheet explicitly matches RC14 IDs
  try {
    const cached = localStorage.getItem(BALANCE_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.armors && parsed.armors.PAL_S01_ARM) {
        applyLiveBalanceConfig(parsed, 'local_cache');
      }
    }
  } catch {}
  try {
    const url = (typeof getActiveGasUrl === 'function') ? getActiveGasUrl() : '';
    if (!url) return;
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(url + sep + 'action=get_balance', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && data.balance && data.balance.armors && data.balance.armors.PAL_S01_ARM) {
      applyLiveBalanceConfig(data.balance, 'live_sheet');
      try { localStorage.setItem(BALANCE_CACHE_KEY, JSON.stringify(data.balance)); } catch {}
      if (currentUser) {
        if (typeof renderStageMap === 'function' && !document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
        if (typeof renderDiabloModal === 'function' && !document.getElementById('viewInv').classList.contains('hidden')) renderDiabloModal();
        if (typeof renderShopModal === 'function' && !document.getElementById('viewShop').classList.contains('hidden')) renderShopModal();
      }
    }
  } catch {}
}

function getRarityRank(it) {
  if (!it) return 0;
  if (typeof it.rarRank === 'number') return it.rarRank;
  if (it.rarity === 'mythic' || it.tier >= 16) return 4;
  if (it.rarity === 'epic'   || it.tier >= 11) return 3;
  if (it.rarity === 'rare'   || it.tier >= 6)  return 2;
  return 1;
}

function computeArmorSetBonus(heroClass, equippedByClass) {
  const hc = heroClass || 'knight';
  const eq = (equippedByClass && equippedByClass[hc]) ? equippedByClass[hc] : {};
  const defSlots = ['armor', 'helm', 'cape', 'boots'];
  const groups = {};
  let equippedCount = 0;
  for (const slot of defSlots) {
    const item = getItemById(eq[slot]);
    if (item && item.heroClass === hc) {
      equippedCount++;
      const sid = item.setId || (item.id ? String(item.id).split('_').slice(0, 2).join('_') : 'UNKNOWN');
      if (!groups[sid]) {
        groups[sid] = {
          setId: sid,
          setName: item.setName || sid,
          rank: getRarityRank(item),
          rarLabel: item.rarLabel || '',
          count: 0
        };
      }
      groups[sid].count++;
    }
  }
  // RC21: Strict setId matching ONLY — mixed items of the same rarity NEVER activate a set bonus!
  let best2 = null;
  let best4 = null;
  const setCounts = {};
  Object.values(groups).forEach(g => {
    setCounts[g.setId] = g.count;
    if (g.count >= 2 && (!best2 || g.rank > best2.rank || (g.rank === best2.rank && g.count > best2.count))) {
      best2 = g;
    }
    if (g.count >= 4 && (!best4 || g.rank > best4.rank)) {
      best4 = g;
    }
  });
  const rank2 = best2 ? best2.rank : 0;
  const rank4 = best4 ? best4.rank : 0;
  const b2 = rank2 ? ARMOR_SET_BONUS_TABLE[rank2] : null;
  const b4 = rank4 ? ARMOR_SET_BONUS_TABLE[rank4] : null;
  return {
    equippedCount,
    setCounts,
    rank2,
    rank4,
    setId2: best2 ? best2.setId : '',
    setName2: best2 ? best2.setName : '',
    setCount2: best2 ? best2.count : 0,
    setId4: best4 ? best4.setId : '',
    setName4: best4 ? best4.setName : '',
    label2: b2 ? b2.label : '',
    label4: b4 ? b4.label : '',
    atkPct: b2 ? b2.atkPct : 0,
    goldPct: b4 ? b4.goldPct : 0
  };
}

function computeHeroStats(heroClass, ownedItems, equippedByClass, stageLevel = 1) {
  const f = COMBAT_FORMULAS;
  const hc = heroClass || 'knight';
  const eq = (equippedByClass && equippedByClass[hc]) ? equippedByClass[hc] : {};
  const weaponItem = getItemById(eq.weapon);
  const weaponAtk = weaponItem ? (weaponItem.atkBonus || 10) : 10;
  const setBonus = computeArmorSetBonus(hc, equippedByClass);
  const rawTotalAtk = f.BASE_ATK + weaponAtk;
  const setAtkBonus = Math.round(rawTotalAtk * (setBonus.atkPct || 0));
  const totalAtk = Math.round(rawTotalAtk + setAtkBonus);

  const defSlots = ['armor', 'helm', 'cape', 'boots'];
  const equippedIds = new Set();
  let eqHp = 0;
  let eqDef = 0;

  for (const slot of defSlots) {
    const item = getItemById(eq[slot]);
    if (item) {
      equippedIds.add(item.id);
      eqHp += (typeof item.hpBonus === 'number' ? item.hpBonus : Math.round((item.price || 0) * f.HP_PER_EQUIPPED_GOLD));
      eqDef += (typeof item.defBonus === 'number' ? item.defBonus : Math.round((item.price || 0) * f.DEF_PER_EQUIPPED_GOLD));
    }
  }

  let collectionHp = 0;
  const ownedArr = Array.isArray(ownedItems) ? ownedItems : [];
  for (const itemId of ownedArr) {
    const item = getItemById(itemId);
    if (!item || equippedIds.has(item.id)) continue;
    if (item.heroClass === hc && defSlots.includes(item.slot)) {
      collectionHp += (typeof item.collectionHpBonus === 'number' ? item.collectionHpBonus : Math.max(1, Math.round((item.price || 0) * f.COLLECTION_HP_PER_OWNED_GOLD)));
    }
  }

  const maxHp = Math.round(f.BASE_HP + eqHp + collectionHp);
  const totalDef = Math.round(f.BASE_DEF + eqDef);
  const lv = Math.max(1, Number(stageLevel || 1));
  const defK = getPlayerDefK(lv);
  const mitigation = Math.min(f.DEF_MITIGATION_CAP, totalDef / (totalDef + defK));

  return {
    baseAtk: f.BASE_ATK,
    weaponAtk,
    setAtkBonus,
    totalAtk,
    baseHp: f.BASE_HP,
    eqHp,
    collectionHp,
    maxHp,
    totalDef,
    defK,
    mitigation,
    mitigationPct: Math.round(mitigation * 100),
    setBonus
  };
}

function getCurrentHeroStats(stageLevel = null) {
  if (!currentUser) {
    return computeHeroStats('knight', ['PAL_S01_WPN'], { knight: { weapon: 'PAL_S01_WPN' } }, stageLevel || 1);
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

function calcMonsterMitigation(stageLv, rawDef, isBoss = false, isUlt = false) {
  const f = COMBAT_FORMULAS;
  const effDef = isUlt ? (rawDef * (1 - (f.ULT_DEF_PENETRATION ?? 0.5))) : rawDef;
  const cap = isBoss ? (f.BOSS_DEF_MITIGATION_CAP ?? 0.55) : (f.MOB_DEF_MITIGATION_CAP ?? 0.45);
  const denom = effDef + (f.DEF_K_BASE || 100) + (f.DEF_K_PER_LV || 20) * (stageLv || 1);
  return denom > 0 ? Math.min(cap, Math.max(0, effDef / denom)) : 0;
}

function calcPlayerDamageAgainstTarget(stats, stage, isBoss = false, isCrit = false, isUlt = false, isFever = false) {
  const rawPlayerDmg = calcPlayerAttackDamage(stats, isCrit, isUlt, isFever);
  const targetDef = isBoss ? (stage.bossDef || 0) : (stage.mobDef || 0);
  const targetMit = calcMonsterMitigation(stage.lv || 1, targetDef, isBoss, isUlt);
  const finalPlayerDmg = Math.max(5, Math.round(rawPlayerDmg * (1 - targetMit)));
  const defBlocked = Math.max(0, rawPlayerDmg - finalPlayerDmg);
  return { rawPlayerDmg, finalPlayerDmg, defBlocked, targetDef, targetMit };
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
const IMGS = { bg:{}, mon:{}, monDeath:{}, monAttack:{}, strip:{}, heroes:{ knight:{}, archer:{}, mage:{} }, vfx:{ archer:{}, mage:{} } };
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
    i.src = resolvePackedAsset(BGS_SRC[bgKey]);
    IMGS.bg[bgKey] = i;
  }
  _loadedBgKey = bgKey;
  return IMGS.bg[bgKey];
}

function ensureMonLoaded(monKey) {
  if (!monKey) return null;
  if (!IMGS.mon[monKey] && MONS_SRC[monKey]) {
    const i = new Image();
    i.src = resolvePackedAsset(MONS_SRC[monKey]);
    IMGS.mon[monKey] = i;
  }
  if (!IMGS.monDeath[monKey] && MONS_DEATH_SRC[monKey]) {
    const d = new Image();
    d.src = resolvePackedAsset(MONS_DEATH_SRC[monKey]);
    IMGS.monDeath[monKey] = d;
  }
  if (!IMGS.monAttack[monKey] && typeof MONS_ATTACK_SRC !== 'undefined' && MONS_ATTACK_SRC[monKey]) {
    const a = new Image();
    a.src = resolvePackedAsset(MONS_ATTACK_SRC[monKey]);
    IMGS.monAttack[monKey] = a;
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

function normalizeUsersDB(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const clean = {};
  Object.keys(raw).forEach(k => {
    const u = raw[k];
    if (!u || typeof u !== 'object') return;
    const normId = String(u.user_id || k || '').trim().toLowerCase();
    if (!normId) return;
    const existing = clean[normId];
    if (!existing || ((u.unlocked_level || 1) >= (existing.unlocked_level || 1))) {
      clean[normId] = { ...u, user_id: normId, display_name: u.display_name || u.nickname || normId };
    }
  });
  return clean;
}
function getUsersDB() {
  try { return normalizeUsersDB(JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}')); }
  catch { return {}; }
}
function saveUsersDB(db) {
  try { localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(normalizeUsersDB(db))); } catch {}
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
    cleared_levels: [], cleared_idioms: [], stageClearCounts: {},
    owned_items: ['PAL_S01_WPN', 'ARC_S01_WPN', 'MAG_S01_WPN'],
    equipped: { weapon: 'PAL_S01_WPN', armor: null, helm: null, cape: null, boots: null },
    equipped_by_class: {
      knight: { weapon: 'PAL_S01_WPN', armor: null, helm: null, cape: null, boots: null },
      archer: { weapon: 'ARC_S01_WPN', armor: null, helm: null, cape: null, boots: null },
      mage:   { weapon: 'MAG_S01_WPN', armor: null, helm: null, cape: null, boots: null }
    },
    wrong_words: [],
    daily_hint_count: 30,
    daily_hint_date: (typeof getTodayDateKey === 'function') ? getTodayDateKey() : '',
    bonus_hint_count: 0,
    vocab_mastery: {},
    attendance: {}
  };
}

// Google Apps Script Web App URL (설정 모달에서 입력하거나 여기에 직접 기입하면 즉시 클라우드 동기화)
const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbxyQbX85-kwA1d9wutH0OUZ5Kw6MeINxnH46A8mJ-ywQdHD7eIenEtW5_FnxQav20uj/exec';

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

let _localHeroLockedAt = 0;
let _localHeroLockedClass = null;
let _saveQueue = Promise.resolve();

function lockLocalHeroClass(hc) {
  if (hc && HERO_META[hc]) {
    _localHeroLockedAt = Date.now();
    _localHeroLockedClass = hc;
    if (typeof currentUser !== 'undefined' && currentUser) {
      currentUser.hero_class = hc;
    }
  }
}

function applyCloudUserToLocal(cloudUser, opts = {}) {
  if (!cloudUser || !cloudUser.user_id) return;
  const db = getUsersDB();
  const prev = db[cloudUser.user_id] || {};
  const inBattle = (typeof battle !== 'undefined' && !!battle);
  const reqStartAt = opts.reqStartAt || 0;
  const keepLocalHero = !!opts.preserveHero || inBattle ||
    (!!_localHeroLockedClass && (_localHeroLockedAt >= reqStartAt || reqStartAt === 0));
  const preservedHc = (currentUser && currentUser.user_id === cloudUser.user_id && currentUser.hero_class && HERO_META[currentUser.hero_class])
    ? currentUser.hero_class
    : (_localHeroLockedClass || prev.hero_class || cloudUser.hero_class || 'knight');
  const prevMs = (typeof normalizeStarterMilestones === 'function') ? normalizeStarterMilestones(prev.starter_milestones_json) : [];
  const cloudMs = (typeof normalizeStarterMilestones === 'function') ? normalizeStarterMilestones(cloudUser.starter_milestones_json) : [];
  const merged = migrateUserProfile({
    ...prev,
    ...cloudUser,
    ad_free_pass: !!(cloudUser.ad_free_pass || prev.ad_free_pass),
    starter_pack: !!(cloudUser.starter_pack || prev.starter_pack),
    starter_milestones_json: Array.from(new Set([...prevMs, ...cloudMs])),
    password_hash: prev.password_hash || cloudUser.password_hash || '',
    hero_class: keepLocalHero ? preservedHc : (cloudUser.hero_class || prev.hero_class || 'knight'),
    needs_hero_select: keepLocalHero ? false : !!cloudUser.needs_hero_select
  });
  db[merged.user_id] = merged;
  saveUsersDB(db);
  if (currentUser && currentUser.user_id === merged.user_id) {
    currentUser = merged;
    updateHUD();
    if (!document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
    if (!document.getElementById('viewInv').classList.contains('hidden')) renderDiabloModal();
    if (!document.getElementById('viewShop').classList.contains('hidden')) renderShopModal();
  }
}

async function pullUserFromCloud(uid) {
  if (!uid || !getActiveGasUrl()) return null;
  if (currentUser && currentUser.auth_provider === 'guest') return null;
  const reqStartAt = Date.now();
  const res = await syncUserToCloud('get_user', { user_id: uid, session_token: (currentUser && currentUser.session_token) || '' });
  if (res && res.ok && res.user) {
    applyCloudUserToLocal(res.user, { reqStartAt });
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

async function _saveCurrentUserImpl(eventName = 'state_update', isRetry = false) {
  if (!currentUser) return null;
  const snapUid = currentUser.user_id;
  const snapHero = currentUser.hero_class || 'knight';
  const reqStartAt = Date.now();
  const db = getUsersDB();
  db[currentUser.user_id] = currentUser;
  saveUsersDB(db);
  if (currentUser.auth_provider === 'guest') return { ok: true, local_only: true };
  const isManualSync = (eventName === 'manual_cloud_save');
  const res = await syncUserToCloud('save_user_state', {
    user_id: currentUser.user_id,
    session_token: currentUser.session_token || '',
    client_updated_at: currentUser.updated_at || '',
    display_name: currentUser.display_name,
    hero_class: snapHero,
    needs_hero_select: !!currentUser.needs_hero_select,
    gold: currentUser.gold,
    unlocked_level: currentUser.unlocked_level,
    cleared_levels: currentUser.cleared_levels || [],
    cleared_idioms: currentUser.cleared_idioms || [],
    stageClearCounts: currentUser.stageClearCounts || {},
    seen_words_by_stage: currentUser.seen_words_by_stage || {},
    owned_items: currentUser.owned_items || [],
    equipped: currentUser.equipped || {},
    equipped_by_class: currentUser.equipped_by_class || {},
    wrong_words: currentUser.wrong_words || [],
    daily_hint_count: ensureDailyHints(currentUser).daily,
    daily_hint_date: ensureDailyHints(currentUser).date,
    bonus_hint_count: ensureDailyHints(currentUser).bonus,
    vocab_mastery: normalizeVocabMastery(currentUser.vocab_mastery),
    attendance: ensureAttendanceState(currentUser).att,
    ad_free_pass: !!currentUser.ad_free_pass,
    starter_pack: !!currentUser.starter_pack,
    starter_milestones_json: (typeof normalizeStarterMilestones === 'function') ? normalizeStarterMilestones(currentUser.starter_milestones_json) : (Array.isArray(currentUser.starter_milestones_json) ? currentUser.starter_milestones_json : []),
    starter_milestones: (typeof normalizeStarterMilestones === 'function') ? normalizeStarterMilestones(currentUser.starter_milestones_json) : (Array.isArray(currentUser.starter_milestones_json) ? currentUser.starter_milestones_json : []),
    event: eventName
  });
  if (res && res.auth_error) {
    // Only alert once on manual sync or outside battle; never spam during gameplay
    if (isManualSync && typeof showToast === 'function') {
      showToast('세션이 만료되어 DB 저장에 실패했습니다. 다시 로그인해 주세요.');
    } else if (!window._rc20AuthWarned && !(typeof battle !== 'undefined' && battle && battle.phase !== 'end')) {
      window._rc20AuthWarned = true;
      console.warn('[CloudSync] auth_error (local save preserved):', res.error);
    }
  } else if (res && res.conflict && res.user) {
    const isHeroEvent = String(eventName || '').startsWith('hero_selected:') || !!_localHeroLockedClass;
    if (isHeroEvent && !isRetry && currentUser && currentUser.user_id === snapUid) {
      applyCloudUserToLocal(res.user, { preserveHero: true, reqStartAt });
      currentUser.hero_class = _localHeroLockedClass || snapHero;
      currentUser.needs_hero_select = false;
      currentUser.updated_at = res.user.updated_at || currentUser.updated_at;
      const dbFix = getUsersDB();
      dbFix[currentUser.user_id] = currentUser;
      saveUsersDB(dbFix);
      return _saveCurrentUserImpl(eventName, true);
    }
    applyCloudUserToLocal(res.user, { reqStartAt });
  } else if (res && res.ok === false && res.error) {
    // RC20 Fix 2: Transient GAS / rate-limit / network errors must NOT spam battle screen toasts.
    // Local storage is already saved safely; retry once silently on transient failure.
    console.warn('[CloudSync] transient save failure (local preserved):', res.error);
    if (!isRetry && !res.auth_error) {
      await new Promise(r => setTimeout(r, 1500));
      if (currentUser && currentUser.user_id === snapUid) {
        return _saveCurrentUserImpl(eventName, true);
      }
    }
    if (isManualSync && typeof showToast === 'function') {
      showToast('클라우드 저장 실패: ' + res.error);
    }
  } else if (res && res.ok && res.updated_at) {
    window._rc20AuthWarned = false;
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

let _rc20SaveDebounceTimer = null;
let _rc20PendingEventName = 'state_update';
function saveCurrentUser(eventName = 'state_update') {
  if (currentUser) {
    const db = getUsersDB();
    db[currentUser.user_id] = currentUser;
    saveUsersDB(db);
  }
  const ev = String(eventName || 'state_update');
  const isImmediate = ev === 'manual_cloud_save' || ev.startsWith('stage_clear') || ev.startsWith('hero_selected') || ev.startsWith('buy_') || ev === 'login';
  if (isImmediate) {
    if (_rc20SaveDebounceTimer) { clearTimeout(_rc20SaveDebounceTimer); _rc20SaveDebounceTimer = null; }
    const run = () => _saveCurrentUserImpl(ev, false);
    _saveQueue = _saveQueue.then(run, run);
    return _saveQueue;
  }
  // Coalesce rapid routine state updates (e.g. during battle) to prevent GAS rate-limit errors
  _rc20PendingEventName = ev;
  if (_rc20SaveDebounceTimer) clearTimeout(_rc20SaveDebounceTimer);
  _rc20SaveDebounceTimer = setTimeout(() => {
    _rc20SaveDebounceTimer = null;
    const pendingEv = _rc20PendingEventName;
    const run = () => _saveCurrentUserImpl(pendingEv, false);
    _saveQueue = _saveQueue.then(run, run);
  }, 1500);
  return _saveQueue;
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


// v64: Preload & decode all 3 hero full-body images to guarantee 0ms flicker-free hero switching
(function preloadHeroFullImages() {
  if (typeof HERO_FULL_SRC === 'undefined') return;
  Object.values(HERO_FULL_SRC).forEach(src => {
    try {
      const im = new Image();
      im.src = src;
      if (typeof im.decode === 'function') im.decode().catch(() => {});
    } catch {}
  });
})();

function renderFullHeroSelect() {
  const hc = HERO_ORDER[selectHeroIdx];
  const m = HERO_META[hc];
  ['knight', 'archer', 'mage'].forEach(k => {
    const layer = document.getElementById('fullHeroImg_' + k);
    if (layer) layer.classList.toggle('is-active-hero', k === hc);
  });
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
  // v64: left active pill removed; bottom CTA suffices
  const cBtn = document.getElementById('confirmHeroSelectBtn');
  if (cBtn) {
    cBtn.classList.toggle('is-already-active', !!isAlreadyActive);
    if (currentUser && currentUser.needs_hero_select) cBtn.textContent = '✦ 모험 시작 ✦';
    else if (isAlreadyActive) cBtn.textContent = '✦ 현재 출전중 ✦';
    else cBtn.textContent = '✦ 영웅 변경 ✦';
  }
  document.querySelectorAll('#fullSelectTabs .fs-tab').forEach(btn => {
    const on = btn.dataset.pick === hc;
    btn.className = on
      ? 'fs-tab px-3 py-1 fantasy-btn-gold is-active text-xs font-black whitespace-nowrap'
      : 'fs-tab px-3 py-1 f-btn-wood text-xs font-black whitespace-nowrap';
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
  const seen = new Set();
  const uids = Object.keys(db).filter(uid => {
    const norm = String(uid).trim().toLowerCase();
    if (!norm || seen.has(norm)) return false;
    seen.add(norm);
    return true;
  });
  const box = document.getElementById('savedAccountsBox');
  const list = document.getElementById('savedAccountsList');
  const lbl = document.getElementById('savedAccountsToggleLabel');
  const dd = document.getElementById('savedAccountsDropdown');
  if (!uids.length) {
    if (box) box.classList.add('hidden');
    if (dd) dd.classList.add('hidden');
    return;
  }
  if (box) box.classList.remove('hidden');
  if (dd) dd.classList.add('hidden');
  if (lbl) lbl.textContent = `저장된 계정 불러오기 (${uids.length}) ▾`;
  if (list) {
    list.innerHTML = uids.map(uid => {
      const u = db[uid];
      const icon = u.auth_provider === 'google' ? '🔵' : (u.auth_provider === 'guest' ? '🧭' : '👤');
      const dName = u.display_name || u.nickname || u.user_id || '모험가';
      return `<button type="button" data-quickuid="${uid}" class="quick-acc w-full px-2.5 py-1.5 f-btn-wood text-[11px] font-black text-left truncate">${icon} ${dName} (Lv.${u.unlocked_level || 1})</button>`;
    }).join('');
  }
}

function showAuthErr(msg) {
  const el = document.getElementById('authError');
  if (!msg) { el.classList.add('hidden'); return; }
  el.textContent = msg;
  el.classList.remove('hidden');
}

function updateHUD() {
  if (!currentUser) return;
  const hc = getActiveHeroClass();
  const hcName = (HERO_META[hc] && HERO_META[hc].name) || '성기사';
  const safeName = currentUser.display_name || currentUser.nickname || currentUser.user_id || '게스트 모험가';
  document.getElementById('userBadgeText').textContent = `${safeName} · ${hcName} Lv.${currentUser.unlocked_level || 1}`;
  document.getElementById('hudGold').textContent = currentUser.gold.toLocaleString();
  const ig = document.getElementById('invGold'); if (ig) ig.textContent = currentUser.gold.toLocaleString();
  const sg = document.getElementById('shopGold'); if (sg) sg.textContent = currentUser.gold.toLocaleString();
  const dhn = document.getElementById('diabloHeroName'); if (dhn) dhn.textContent = '장착 장비';
  // v64: Full-body hero artwork in Inventory!
  const dhp = document.getElementById('diabloHeroPortrait');
  if (dhp) dhp.src = (typeof HERO_FULL_SRC !== 'undefined' && HERO_FULL_SRC[hc]) ? HERO_FULL_SRC[hc] : HERO_PORTRAITS_SRC[hc];
  if (typeof applyAdFreeLayout === 'function') applyAdFreeLayout();
  if (typeof updateIapBadge === 'function') updateIapBadge();
}

function setActiveNavTab(activeKey) {
  document.querySelectorAll('#headerMetaNav .nav-tab-btn').forEach(btn => {
    const on = btn.dataset.nav === activeKey;
    btn.className = on
      ? 'nav-tab-btn py-1.5 px-1.5 sm:px-3 fantasy-btn-gold is-active text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1'
      : 'nav-tab-btn py-1.5 px-1.5 sm:px-3 f-btn-wood text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1';
  });
}

function showView(v) {
  document.getElementById('viewHeroSelect').classList.toggle('hidden', v !== 'heroSelect');
  document.getElementById('viewMap').classList.toggle('hidden', v !== 'map');
  const vInv = document.getElementById('viewInv'); if (vInv) vInv.classList.toggle('hidden', v !== 'inv');
  const vShop = document.getElementById('viewShop'); if (vShop) vShop.classList.toggle('hidden', v !== 'shop');
  document.getElementById('viewBattle').classList.toggle('hidden', v !== 'battle');
  document.body.classList.toggle('battle-mode', v === 'battle');
  const metaNav = document.getElementById('headerMetaNav');
  if (metaNav) metaNav.classList.toggle('hidden', v === 'battle');
  if (v === 'map') {
    setActiveNavTab('map');
    if (typeof maybeAutoOpenAttendance === 'function') setTimeout(maybeAutoOpenAttendance, 220);
  }
  else if (v === 'heroSelect') setActiveNavTab('hero');
  else if (v === 'inv') setActiveNavTab('inv');
  else if (v === 'shop') setActiveNavTab('shop');
}

// ==================== STAGE MAP (FANTASY QUEST BOARD, HERO LOCKED) ====================
function renderActiveHeroBanner() {
  const activeHc = getActiveHeroClass();
  const m = HERO_META[activeHc] || HERO_META.knight;
  const imgEl = document.getElementById('mapActiveHeroImg');
  const titleEl = document.getElementById('mapActiveHeroTitle');
  const subEl = document.getElementById('mapActiveHeroSub');
  if (imgEl) imgEl.src = HERO_PORTRAITS_SRC[activeHc];
  if (titleEl) titleEl.textContent = m.name;
  if (subEl) subEl.textContent = m.role || m.sub;
}

let activeStageTier = null;
function getTierForLevel(lv) {
  if (lv >= 10) return 'high';
  if (lv >= 7) return 'mid';
  return 'elem';
}


function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
// ==================== RC27: PRONUNCIATION HINT ECONOMY (DAILY 30 + UNLIMITED BONUS) ====================
function ensureDailyHints(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const today = getTodayDateKey();
  const dailyDef = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.DAILY_HINT_DEFAULT) || 30);
  if (!u || typeof u !== 'object') {
    return { daily: dailyDef, bonus: 0, total: dailyDef, date: today };
  }
  const rawBonus = Number(u.bonus_hint_count);
  u.bonus_hint_count = (u.bonus_hint_count === undefined || u.bonus_hint_count === null || isNaN(rawBonus))
    ? 0
    : Math.max(0, Math.floor(rawBonus));
  if (!u.daily_hint_date || String(u.daily_hint_date) !== today) {
    // Midnight (00:00 local) refill to 30; no rollover of unused daily hints
    u.daily_hint_count = dailyDef;
    u.daily_hint_date = today;
  } else {
    const rawDaily = Number(u.daily_hint_count);
    u.daily_hint_count = (u.daily_hint_count === undefined || u.daily_hint_count === null || isNaN(rawDaily))
      ? dailyDef
      : Math.max(0, Math.floor(rawDaily));
  }
  return {
    daily: u.daily_hint_count,
    bonus: u.bonus_hint_count,
    total: u.daily_hint_count + u.bonus_hint_count,
    date: u.daily_hint_date
  };
}
function getTotalHints(user) {
  return ensureDailyHints(user).total;
}
function consumeHint(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const st = ensureDailyHints(u);
  if (u && typeof isAdFreePassActive === 'function' && isAdFreePassActive(u)) {
    return { ok: true, unlimited: true, daily: st.daily, bonus: st.bonus, total: st.total, date: st.date };
  }
  if (!u || st.total <= 0) {
    return { ok: false, daily: st.daily, bonus: st.bonus, total: st.total, date: st.date };
  }
  // Priority: deduct daily_hint_count first, then bonus_hint_count only when daily is 0
  if (u.daily_hint_count > 0) {
    u.daily_hint_count -= 1;
  } else if (u.bonus_hint_count > 0) {
    u.bonus_hint_count -= 1;
  } else {
    return { ok: false, daily: 0, bonus: 0, total: 0, date: st.date };
  }
  try {
    const db = getUsersDB();
    db[u.user_id] = u;
    saveUsersDB(db);
  } catch {}
  if (typeof saveCurrentUser === 'function') saveCurrentUser('hint_used');
  return {
    ok: true,
    daily: u.daily_hint_count,
    bonus: u.bonus_hint_count,
    total: u.daily_hint_count + u.bonus_hint_count,
    date: u.daily_hint_date
  };
}
function addBonusHints(user, amount = 20) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const st = ensureDailyHints(u);
  const add = Math.max(0, Math.floor(Number(amount) || 0));
  if (u && add > 0) {
    u.bonus_hint_count = (u.bonus_hint_count || 0) + add;
    try {
      const db = getUsersDB();
      db[u.user_id] = u;
      saveUsersDB(db);
    } catch {}
  }
  return ensureDailyHints(u);
}


// ==================== RC28 PHASE 2: VOCABULARY MASTERY ENGINE ====================
const _stageVocabCache = {};
const _stageWordIdxMap = {};

function _normMasteryKey(w) {
  return String(w || '').trim().toLowerCase();
}

function getStageVocabList(stageKey) {
  const sk = String(stageKey || '1');
  if (_stageVocabCache[sk]) return _stageVocabCache[sk];
  const raw = sk.startsWith('ID')
    ? ((typeof IDIOMS !== 'undefined' && IDIOMS[sk]) || [])
    : ((typeof VOCAB !== 'undefined' && (VOCAB[sk] || VOCAB['1'])) || []);
  const seen = new Set();
  const out = [];
  const idxMap = {};
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || !item[0]) continue;
    const k = _normMasteryKey(item[0]);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    idxMap[k] = out.length;
    out.push(item);
  }
  _stageVocabCache[sk] = out;
  _stageWordIdxMap[sk] = idxMap;
  return out;
}

function getWordIndexInStage(stageKey, word) {
  const sk = String(stageKey || '1');
  getStageVocabList(sk);
  const k = _normMasteryKey(word);
  if (!k) return -1;
  const map = _stageWordIdxMap[sk];
  return (map && typeof map[k] === 'number') ? map[k] : -1;
}

function normalizeVocabMastery(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  Object.keys(raw).forEach(sk => {
    const arr = raw[sk];
    if (!Array.isArray(arr)) return;
    const maxLen = getStageVocabList(sk).length;
    const set = new Set();
    arr.forEach(idx => {
      const n = Number(idx);
      if (Number.isInteger(n) && n >= 0 && (maxLen === 0 || n < maxLen)) set.add(n);
    });
    if (set.size > 0) out[sk] = Array.from(set).sort((a, b) => a - b);
  });
  return out;
}

function markWordMastered(user, stageKey, word) {
  if (!user || !stageKey || !word) return false;
  const sk = String(stageKey);
  const idx = getWordIndexInStage(sk, word);
  if (idx < 0) return false;
  if (!user.vocab_mastery || typeof user.vocab_mastery !== 'object') user.vocab_mastery = {};
  if (!Array.isArray(user.vocab_mastery[sk])) user.vocab_mastery[sk] = [];
  if (user.vocab_mastery[sk].includes(idx)) return false;
  user.vocab_mastery[sk].push(idx);
  user.vocab_mastery[sk].sort((a, b) => a - b);
  try {
    const db = getUsersDB();
    db[user.user_id] = user;
    saveUsersDB(db);
  } catch {}
  return true;
}

function unmarkWordMastered(user, stageKey, word) {
  if (!user || !stageKey || !word) return false;
  const sk = String(stageKey);
  const idx = getWordIndexInStage(sk, word);
  if (idx < 0) return false;
  if (!user.vocab_mastery || !Array.isArray(user.vocab_mastery[sk])) return false;
  const pos = user.vocab_mastery[sk].indexOf(idx);
  if (pos < 0) return false;
  user.vocab_mastery[sk].splice(pos, 1);
  try {
    const db = getUsersDB();
    db[user.user_id] = user;
    saveUsersDB(db);
  } catch {}
  return true;
}

function getStageMasteryStats(user, stageKey) {
  const sk = String(stageKey || '1');
  const list = getStageVocabList(sk);
  const total = list.length;
  const arr = (user && user.vocab_mastery && Array.isArray(user.vocab_mastery[sk])) ? user.vocab_mastery[sk] : [];
  const validSet = new Set(arr.filter(i => Number.isInteger(i) && i >= 0 && i < total));
  const mastered = validSet.size;
  const pct = total > 0 ? Math.min(100, Math.round((mastered / total) * 100)) : 0;
  return { mastered, total, pct, isMaster: total > 0 && mastered >= total };
}

function getTotalVocabMasteryStats(user) {
  let mastered = 0;
  let total = 0;
  if (typeof STAGES !== 'undefined' && Array.isArray(STAGES)) {
    STAGES.forEach(st => {
      const s = getStageMasteryStats(user, String(st.lv));
      mastered += s.mastered;
      total += s.total;
    });
  }
  if (typeof IDIOM_STAGES !== 'undefined' && Array.isArray(IDIOM_STAGES)) {
    IDIOM_STAGES.forEach(it => {
      const s = getStageMasteryStats(user, String(it.id));
      mastered += s.mastered;
      total += s.total;
    });
  }
  const pct = total > 0 ? Math.min(100, Math.round((mastered / total) * 100)) : 0;
  return { mastered, total, pct };
}

// ==================== RC28 PHASE 2: WEEKLY (7D) + MONTHLY (28D) ATTENDANCE & REVIEW PASS ====================
const WEEKLY_ATTENDANCE_REWARDS = [
  { day: 1, hints: 10, gold: 150  },
  { day: 2, hints: 10, gold: 150  },
  { day: 3, hints: 15, gold: 300  },
  { day: 4, hints: 15, gold: 300  },
  { day: 5, hints: 15, gold: 500  },
  { day: 6, hints: 15, gold: 500  },
  { day: 7, hints: 30, gold: 1000 }
];
const MONTHLY_ATTENDANCE_MILESTONES = [
  { day: 7,  hints: 20, gold: 1500 },
  { day: 14, hints: 30, gold: 2500 },
  { day: 21, hints: 40, gold: 3500 },
  { day: 28, hints: 50, gold: 5000 }
];

function formatLocalDateKey(d) {
  const dt = d instanceof Date ? d : new Date();
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function getLocalIsoWeekInfo(dateObj) {
  const now = dateObj instanceof Date ? dateObj : new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const jsDay = d.getDay(); // 0=Sun..6=Sat
  const weekdayIndex = jsDay === 0 ? 7 : jsDay; // 1=Mon..7=Sun
  // ISO week number using local calendar date
  const thursday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (4 - weekdayIndex));
  const isoYear = thursday.getFullYear();
  const jan1 = new Date(isoYear, 0, 1);
  const diffDays = Math.floor((thursday - jan1) / 86400000);
  const weekNo = Math.floor(diffDays / 7) + 1;
  return {
    today: formatLocalDateKey(d),
    weekKey: `${isoYear}-W${String(weekNo).padStart(2, '0')}`,
    weekdayIndex
  };
}

function ensureAttendanceState(user, dateObj) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const info = getLocalIsoWeekInfo(dateObj);
  const def = {
    lastClaimDate: '',
    weekKey: info.weekKey,
    weeklyDaysClaimed: 0,
    weeklyGraceUsed: false,
    monthlyCount: 0,
    monthlyMilestonesClaimed: []
  };
  if (!u || typeof u !== 'object') {
    return { att: def, ...info, canClaimToday: true, canUseGracePass: false, missedDays: 0 };
  }
  const raw = (u.attendance && typeof u.attendance === 'object') ? u.attendance : {};
  let defaultCreated = info.today;
  if (u.created_at) {
    const cd = new Date(u.created_at);
    if (!Number.isNaN(cd.getTime())) {
      defaultCreated = `${cd.getFullYear()}-${String(cd.getMonth()+1).padStart(2,'0')}-${String(cd.getDate()).padStart(2,'0')}`;
    }
  } else if (raw.lastClaimDate) {
    defaultCreated = String(raw.lastClaimDate);
  }
  const att = {
    firstSeenDate: String(raw.firstSeenDate || defaultCreated || info.today),
    lastClaimDate: String(raw.lastClaimDate || ''),
    weekKey: String(raw.weekKey || info.weekKey),
    weeklyDaysClaimed: Math.max(0, Math.min(7, Math.floor(Number(raw.weeklyDaysClaimed) || 0))),
    weeklyGraceUsed: !!raw.weeklyGraceUsed,
    monthlyCount: Math.max(0, Math.min(28, Math.floor(Number(raw.monthlyCount) || 0))),
    monthlyMilestonesClaimed: Array.isArray(raw.monthlyMilestonesClaimed)
      ? Array.from(new Set(raw.monthlyMilestonesClaimed.map(Number).filter(n => [7, 14, 21, 28].includes(n)))).sort((a, b) => a - b)
      : []
  };
  // Weekly reset every Monday 00:00 local time (chronological forward check)
  if (info.weekKey > att.weekKey) {
    att.weekKey = info.weekKey;
    att.weeklyDaysClaimed = 0;
    att.weeklyGraceUsed = false;
  }
  u.attendance = att;
  const canClaimToday = (att.lastClaimDate !== info.today) && (att.weeklyDaysClaimed < 7);
  // RC30 Fix: Never count days BEFORE account creation / firstSeenDate as missed!
  let startWeekday = 1;
  if (att.firstSeenDate) {
    const fsDate = new Date(att.firstSeenDate + 'T00:00:00');
    if (!Number.isNaN(fsDate.getTime())) {
      const fsInfo = getLocalIsoWeekInfo(fsDate);
      if (fsInfo.weekKey === info.weekKey) {
        startWeekday = fsInfo.weekdayIndex;
      } else if (fsInfo.weekKey > info.weekKey) {
        startWeekday = info.weekdayIndex;
      }
    }
  }
  const eligibleDaysSoFar = Math.max(1, info.weekdayIndex - startWeekday + 1);
  const missedDays = eligibleDaysSoFar > 1
    ? Math.max(0, eligibleDaysSoFar - att.weeklyDaysClaimed - (canClaimToday ? 1 : 0))
    : 0;
  const canUseGracePass = (missedDays > 0) && !att.weeklyGraceUsed && (att.weeklyDaysClaimed < 7);
  return { att, ...info, canClaimToday, canUseGracePass, missedDays };
}

function _grantAttendanceStep(u, st, isGracePass, dateObj) {
  const att = st.att;
  // If previous 28-day cycle was already completed on an earlier day, start a new cycle from Day 1
  if (att.monthlyCount >= 28) {
    att.monthlyCount = 0;
    att.monthlyMilestonesClaimed = [];
  }
  const nextWeeklyDay = Math.min(7, att.weeklyDaysClaimed + 1);
  const wReward = WEEKLY_ATTENDANCE_REWARDS[nextWeeklyDay - 1] || WEEKLY_ATTENDANCE_REWARDS[0];
  att.weeklyDaysClaimed = nextWeeklyDay;
  if (isGracePass) {
    att.weeklyGraceUsed = true;
  } else {
    att.lastClaimDate = st.today;
  }
  att.monthlyCount = Math.min(28, att.monthlyCount + 1);

  let totalHints = wReward.hints;
  let totalGold = wReward.gold;
  const hitMilestones = [];
  MONTHLY_ATTENDANCE_MILESTONES.forEach(ms => {
    if (att.monthlyCount >= ms.day && !att.monthlyMilestonesClaimed.includes(ms.day)) {
      att.monthlyMilestonesClaimed.push(ms.day);
      totalHints += ms.hints;
      totalGold += ms.gold;
      hitMilestones.push(ms);
    }
  });
  att.monthlyMilestonesClaimed.sort((a, b) => a - b);

  u.gold = (u.gold || 0) + totalGold;
  addBonusHints(u, totalHints);
  try {
    const db = getUsersDB();
    db[u.user_id] = u;
    saveUsersDB(db);
  } catch {}
  if (typeof updateHUD === 'function') updateHUD();
  if (typeof updateAttendanceBadge === 'function') updateAttendanceBadge(dateObj);
  if (typeof saveCurrentUser === 'function') saveCurrentUser(isGracePass ? 'attendance_grace_pass' : 'attendance_claim');
  return {
    ok: true,
    isGracePass,
    weeklyDay: nextWeeklyDay,
    monthlyCount: att.monthlyCount,
    hintsAdded: totalHints,
    goldAdded: totalGold,
    hitMilestones
  };
}

function claimDailyAttendance(user, dateObj) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  if (!u) return { ok: false, reason: 'NO_USER' };
  const st = ensureAttendanceState(u, dateObj);
  if (!st.canClaimToday) return { ok: false, reason: 'ALREADY_CLAIMED_TODAY' };
  const res = _grantAttendanceStep(u, st, false, dateObj);
  if (typeof showToast === 'function') {
    const msTxt = res.hitMilestones.length ? ` (월간 ${res.hitMilestones.map(m => m.day + '일').join(', ')} 보너스 포함!)` : '';
    showToast(`출석 ${res.weeklyDay}일차 보상! 힌트 +${res.hintsAdded} · +${res.goldAdded.toLocaleString()}G${msTxt}`, 2800);
  }
  if (typeof renderAttendanceModal === 'function') renderAttendanceModal(dateObj);
  return res;
}

function useWeeklyGracePass(user, dateObj) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  if (!u) return { ok: false, reason: 'NO_USER' };
  const st = ensureAttendanceState(u, dateObj);
  if (!st.canUseGracePass) return { ok: false, reason: st.att.weeklyGraceUsed ? 'GRACE_ALREADY_USED' : 'NOT_ELIGIBLE' };
  const res = _grantAttendanceStep(u, st, true, dateObj);
  if (typeof showToast === 'function') {
    const msTxt = res.hitMilestones.length ? ` (월간 ${res.hitMilestones.map(m => m.day + '일').join(', ')} 보너스 포함!)` : '';
    showToast(`복습 패스 사용! ${res.weeklyDay}일차 보완 · 힌트 +${res.hintsAdded} · +${res.goldAdded.toLocaleString()}G${msTxt}`, 2800);
  }
  if (typeof renderAttendanceModal === 'function') renderAttendanceModal(dateObj);
  return res;
}

function updateAttendanceBadge(dateObj) {
  const dot = document.getElementById('attendanceRedDot');
  if (!dot || !currentUser) return;
  const st = ensureAttendanceState(currentUser, dateObj);
  dot.classList.toggle('hidden', !(st.canClaimToday || st.canUseGracePass));
}

function renderAttendanceModal(dateObj) {
  if (!currentUser) return;
  const st = ensureAttendanceState(currentUser, dateObj);
  const att = st.att;
  const gridEl = document.getElementById('attWeeklyGrid');
  if (gridEl) {
    gridEl.innerHTML = WEEKLY_ATTENDANCE_REWARDS.map(r => {
      const claimed = r.day <= att.weeklyDaysClaimed;
      const isNext = (r.day === att.weeklyDaysClaimed + 1) && (st.canClaimToday || st.canUseGracePass);
      const isGrand = r.day === 7;
      return `
        <div class="att-day-card ${claimed ? 'is-claimed' : ''} ${isNext ? 'is-next' : ''} ${isGrand ? 'is-grand col-span-3' : ''}">
          <div class="att-day-hdr">${isGrand ? `${uiIcon('crown', 'ui-ic-sm')} 7일차 주간 개근 보상` : `${r.day}일차`}</div>
          <div class="att-day-reward"><span class="att-rew-part">${uiIcon('hint', 'ui-ic-xs')}+${r.hints}</span>${isGrand ? ' · ' : ''}<span class="att-rew-part">${uiIcon('coin', 'ui-ic-xs')}${r.gold.toLocaleString()}G</span></div>
          <div class="att-day-state">${claimed ? `${uiIcon('check', 'ui-ic-xs')} 수령 완료` : isNext ? '오늘 수령 가능' : '예정'}</div>
        </div>`;
    }).join('');
  }
  const claimBtn = document.getElementById('btnClaimAttendance');
  if (claimBtn) {
    if (st.canClaimToday) {
      const nextR = WEEKLY_ATTENDANCE_REWARDS[Math.min(6, att.weeklyDaysClaimed)];
      claimBtn.disabled = false;
      claimBtn.innerHTML = `${uiIcon('gift', 'ui-ic-sm')} 오늘 출석 받기 (힌트 +${nextR.hints} · +${nextR.gold.toLocaleString()}G)`;
      claimBtn.className = 'w-full btn-prem-emerald text-xs font-black flex items-center justify-center gap-1.5';
    } else {
      claimBtn.disabled = true;
      claimBtn.innerHTML = att.weeklyDaysClaimed >= 7 ? `${uiIcon('crown', 'ui-ic-sm')} 이번 주 7일 출석 개근 완료!` : `${uiIcon('check', 'ui-ic-sm')} 오늘 출석 보상 수령 완료`;
      claimBtn.className = 'w-full f-btn-status-done att-done-btn text-xs font-black cursor-not-allowed flex items-center justify-center gap-1.5';
    }
  }
  const graceBtn = document.getElementById('btnUseGracePass');
  const graceNote = document.getElementById('attGraceStatusTxt');
  if (graceBtn && graceNote) {
    if (st.canUseGracePass) {
      graceBtn.disabled = false;
      graceBtn.classList.remove('hidden');
      graceBtn.innerHTML = `${uiIcon('sparkle', 'ui-ic-sm')} 무료 복습 패스 사용 (놓친 1일 보완)`;
      graceNote.textContent = `이번 주 놓친 출석 ${st.missedDays}일 · 주 1회 무료 복구 가능`;
    } else if (att.weeklyGraceUsed) {
      graceBtn.disabled = true;
      graceBtn.classList.add('hidden');
      graceNote.innerHTML = `${uiIcon('check', 'ui-ic-xs')} 이번 주 복습 패스 사용 완료 (다음 월요일 00:00 충전)`;
    } else {
      graceBtn.disabled = true;
      graceBtn.classList.add('hidden');
      graceNote.textContent = '주 1회 무료 복습 패스 보유 중 (출석을 놓친 날 발생 시 활성화)';
    }
  }
  const mTxt = document.getElementById('attMonthlyCountTxt');
  const mFill = document.getElementById('attMonthlyFill');
  if (mTxt) mTxt.textContent = `${att.monthlyCount} / 28일 누적`;
  if (mFill) mFill.style.width = `${Math.min(100, Math.round((att.monthlyCount / 28) * 100))}%`;
  const msEl = document.getElementById('attMilestoneRow');
  if (msEl) {
    msEl.innerHTML = MONTHLY_ATTENDANCE_MILESTONES.map(ms => {
      const done = att.monthlyMilestonesClaimed.includes(ms.day);
      return `
        <div class="att-ms-pill ${done ? 'is-done' : 'is-locked'}">
          <div class="font-black text-[10.5px] flex items-center justify-center gap-0.5">${done ? uiIcon('check', 'ui-ic-xs') : uiIcon('lock', 'ui-ic-xs')}${ms.day}일</div>
          <div class="text-[9.5px] font-bold flex items-center justify-center gap-0.5">${uiIcon('hint', 'ui-ic-xs')}+${ms.hints}</div>
          <div class="text-[9.5px] font-bold">${ms.gold.toLocaleString()}G</div>
        </div>`;
    }).join('');
  }
  const hintTotEl = document.getElementById('attTotalHintTxt');
  if (hintTotEl) hintTotEl.textContent = `현재 보유 발음 힌트: ${getTotalHints(currentUser)}회 (일일 ${ensureDailyHints(currentUser).daily} + 보너스 ${ensureDailyHints(currentUser).bonus})`;
  updateAttendanceBadge(dateObj);
}

function openAttendanceModal(dateObj) {
  const modal = document.getElementById('attendanceModal');
  if (!modal || !currentUser) return;
  renderAttendanceModal(dateObj);
  modal.classList.remove('hidden');
}

function closeAttendanceModal() {
  const modal = document.getElementById('attendanceModal');
  if (modal) modal.classList.add('hidden');
}

function maybeAutoOpenAttendance() {
  if (!currentUser || currentUser.needs_hero_select) return;
  const vMap = document.getElementById('viewMap');
  if (!vMap || vMap.classList.contains('hidden')) return;
  const st = ensureAttendanceState(currentUser);
  updateAttendanceBadge();
  if (st.canClaimToday && window._attendanceAutoOpenedDate !== st.today) {
    window._attendanceAutoOpenedDate = st.today;
    openAttendanceModal();
  }
}

function updateSpecialDungeonBar() {
  const rBtn = document.getElementById('openRevengeBossBtn');
  const rBadge = document.getElementById('revengeCountBadge');
  const wrongs = (currentUser && Array.isArray(currentUser.wrong_words)) ? currentUser.wrong_words : [];
  if (rBadge) rBadge.textContent = `${wrongs.length}개`;
  if (rBtn) {
    const ready = wrongs.length >= 3;
    rBtn.disabled = !ready;
    rBtn.classList.toggle('is-revenge-ready', ready);
  }
}

function renderStageMap() {
  if (!currentUser) return;
  renderActiveHeroBanner();
  updateSpecialDungeonBar();
  const cleared = new Set(currentUser.cleared_levels || []);
  const curLv = Math.max(1, Math.min(12, currentUser.unlocked_level || 1));
  if (!activeStageTier) activeStageTier = 'all';

  document.getElementById('progressSummary').textContent = `${cleared.size}/12 정복`;
  if (typeof updateAttendanceBadge === 'function') updateAttendanceBadge();
  const gmWrap = document.getElementById('globalMasterySummaryTxt');
  const gmFill = document.getElementById('globalMasteryFill');
  if (gmWrap && typeof getTotalVocabMasteryStats === 'function') {
    const gm = getTotalVocabMasteryStats(currentUser);
    gmWrap.textContent = `전체 어휘 마스터리 ${gm.mastered.toLocaleString()} / ${gm.total.toLocaleString()} · ${gm.pct}%`;
    if (gmFill) gmFill.style.width = `${gm.pct}%`;
  }
  const cxBadge = document.getElementById('codexCountBadge');
  if (cxBadge) { const ic = new Set(currentUser.cleared_idioms || []); const idiomDone = IDIOM_STAGES.filter(s => ic.has(s.id)).length; cxBadge.textContent = `${cleared.size + idiomDone}/${STAGES.length + IDIOM_STAGES.length}`; }
  const contBtn = document.getElementById('continueStageBtn');
  if (contBtn) {
    contBtn.innerHTML = `${uiIcon('sword', 'ui-ic-xs')} <span>${getShortGradeLabel(curLv)} 이어서 도전</span>`;
    contBtn.dataset.startlv = String(curLv);
  }

  document.querySelectorAll('#stageTierTabs .stier-btn').forEach(btn => {
    const on = btn.dataset.stier === activeStageTier;
    btn.className = on
      ? 'stier-btn wq-small-tab is-active py-1.5 px-1 text-[11px] font-black whitespace-nowrap'
      : 'stier-btn wq-small-tab py-1.5 px-1 text-[11px] font-black whitespace-nowrap';
  });

  const renderWordCard = (st) => {
    const unlocked = isStageUnlocked(currentUser, st.lv);
    const isCleared = cleared.has(st.lv);
    const isCurrent = st.lv === curLv && !isCleared;
    const prevCnt = st.lv > 1 ? getStageClearCount(currentUser, st.lv - 1) : 0;
    const prevReq = st.lv > 1 ? getRequiredClearsForNextStage(st.lv - 1) : 1;
    const myCnt = getStageClearCount(currentUser, st.lv);
    const myReqNext = st.lv < 12 ? getRequiredClearsForNextStage(st.lv) : 0;
    const mStat = (typeof getStageMasteryStats === 'function') ? getStageMasteryStats(currentUser, String(st.lv)) : { mastered: 0, total: (VOCAB[String(st.lv)] || []).length, pct: 0, isMaster: false };
    const wc = mStat.total || (VOCAB[String(st.lv)] || []).length;
    const badgeCls = mStat.isMaster ? 'bg-amber-600 text-amber-50 border border-amber-300' : isCleared ? 'f-badge-cleared' : unlocked ? 'f-badge-gold' : 'bg-stone-200 border border-stone-400 text-stone-700';
    const badgeTxt = mStat.isMaster ? `${uiIcon('crown', 'ui-ic-xs')} MASTER` : isCleared ? '정복 완료' : isCurrent ? '진행 중' : unlocked ? '입장 가능' : `${uiIcon('lock', 'ui-ic-xs')} 잠김`;
    return `
      <div class="fantasy-card parchment-safe rounded-2xl flex flex-col justify-between ${unlocked ? '' : 'locked-card'} ${isCurrent ? 'ring-2 ring-amber-500' : ''}">
        <div>
          <div class="flex items-center justify-between text-xs mb-2 gap-2">
            <span class="px-2.5 py-0.5 rounded-full font-black text-[11px] ${badgeCls}">${badgeTxt}</span>
            <span class="px-2 py-0.5 rounded-full f-badge-parch text-[11px] font-black">+${(st.reward||0).toLocaleString()}G</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="wq-lv-pill f-badge-gold flex items-center justify-center text-[11px] font-black shrink-0">${getShortGradeLabel(st.lv)}</span>
            <h3 class="fantasy-title text-sm sm:text-base font-black text-amber-950 leading-snug">${getCleanStageTitle(st.name)}</h3>
          </div>
          <p class="text-[10.5px] text-amber-900/85 font-bold mt-1.5 whitespace-nowrap overflow-hidden text-ellipsis">단어 ${wc} · ${st.time}초 · 보스 HP ${(st.bossHp||220).toLocaleString()} / DEF ${st.bossDef||15}</p>
          <div class="wq-stage-power-row mt-2 text-[10px] font-black">
            <span class="wq-atk-badge whitespace-nowrap">권장 공격력 ${st.recTotalAtk || 50}</span>
            ${mStat.isMaster ? `<span class="px-1.5 py-0.5 rounded-full bg-amber-500 text-amber-950 text-[9.5px] font-black whitespace-nowrap inline-flex items-center gap-0.5">${uiIcon('crown', 'ui-ic-xs')} MASTER</span>` : ''}
          </div>
          <div class="stage-mastery-box mt-2">
            <div class="flex items-center justify-between text-[10px] font-black text-amber-950/90 mb-0.5">
              <span>어휘 마스터리 ${mStat.mastered} / ${mStat.total}</span>
              <span class="${mStat.isMaster ? 'text-emerald-700' : 'text-amber-800'}">${mStat.pct}%</span>
            </div>
            <div class="stage-mastery-track"><div class="stage-mastery-fill ${mStat.isMaster ? 'is-complete' : ''}" style="width:${mStat.pct}%"></div></div>
          </div>
        </div>
        <button data-startlv="${st.lv}" ${unlocked ? '' : 'disabled'} class="start-lv-btn mt-3.5 mb-1.5 w-full py-2.5 text-xs font-black transition flex items-center justify-center gap-1 ${unlocked ? 'fantasy-btn-gold' : 'f-btn-status-done cursor-not-allowed'}">
          ${unlocked ? (myReqNext > 0 && myCnt < myReqNext && isCleared ? `출전 (다음 해금 ${myCnt}/${myReqNext}회)` : '출전') : `${uiIcon('lock', 'ui-ic-xs')} ${getShortGradeLabel(st.lv - 1)} 클리어 ${Math.min(prevCnt, prevReq)} / ${prevReq}회 달성 시 해금`}
        </button>
      </div>
    `;
  };

  window.getIdiomUnlockState = function(it) {
    const clearedIdioms = new Set((currentUser && currentUser.cleared_idioms) || []);
    const gradeLabel = String(it.shortLabel || '').replace(/\s*숙어\s*$/, '').trim() || `Lv.${it.lv}`;
    const isCleared = clearedIdioms.has(it.id);
    const unlocked = getStageClearCount(currentUser, it.lv || 4) >= 1;
    return {
      unlocked,
      isCleared,
      lockMsg: unlocked ? '' : `${uiIcon('lock', 'ui-ic-xs')} ${gradeLabel} 일반 스테이지 1회 클리어 시 해금`
    };
  };

  const renderIdiomCard = (it) => {
    const mStat = (typeof getStageMasteryStats === 'function') ? getStageMasteryStats(currentUser, String(it.id)) : { mastered: 0, total: ((IDIOMS && IDIOMS[it.id]) || []).length, pct: 0, isMaster: false };
    const ic = mStat.total || ((IDIOMS && IDIOMS[it.id]) || []).length;
    const goldBonus = Math.round((it.reward || 850) * 1.5);
    const gateNum = parseInt(String(it.id || '').replace(/[^0-9]/g, ''), 10) || 4;
    const gateTier = gateNum <= 6 ? 'elem' : (gateNum <= 9 ? 'mid' : 'high');
    const gateSrc = resolvePackedAsset(gateTier === 'elem' ? './assets/ui/icon_idiom_gate_elem.png?v=rc11' : (gateTier === 'mid' ? './assets/ui/icon_idiom_gate_mid.png?v=rc11' : './assets/ui/icon_idiom_gate_high.png?v=rc11'));
    const uState = window.getIdiomUnlockState(it);
    const cardExtra = uState.unlocked ? '' : ' opacity-70 grayscale-[35%]';
    const badgeRight = uState.isCleared
      ? `<span class="px-2 py-0.5 rounded-full f-badge-cleared text-[11px] font-black inline-flex items-center gap-0.5">${uiIcon('check', 'ui-ic-xs')} 클리어</span>`
      : `<span class="px-2 py-0.5 rounded-full f-badge-parch text-[11px] font-black">+${goldBonus.toLocaleString()}G (1.5배)</span>`;
    const btnHtml = uState.unlocked
      ? `<button data-idiom-id="${it.id}" type="button" class="start-idiom-btn mt-3 mb-1 w-full py-2 rounded-xl text-xs font-black fantasy-btn-gold flex items-center justify-center gap-1.5">${uiIcon('sword', 'ui-ic-sm')}${uState.isCleared ? '다시 도전 (골드 1.5배)' : '숙어 던전 입장'}</button>`
      : `<button data-idiom-id="${it.id}" type="button" disabled class="start-idiom-btn mt-3 mb-1 w-full py-2 px-2 text-[10.5px] font-black f-btn-status-done cursor-not-allowed flex items-center justify-center gap-1 leading-tight">${uState.lockMsg}</button>`;
    return `
      <div class="fantasy-card idiom-dungeon-card parchment-safe rounded-2xl flex flex-col justify-between${cardExtra}">
        <div>
          <div class="flex items-center justify-between text-xs mb-2 gap-2">
            <span class="px-2.5 py-0.5 rounded-full font-black text-[11px] f-badge-gold">${it.shortLabel}</span>
            ${badgeRight}
          </div>
          <div class="flex items-center gap-2.5">
            <img src="${gateSrc}" alt="${it.shortLabel} 던전 입구" class="idiom-gate-thumb shrink-0" />
            <div class="min-w-0 flex-1">
              <h3 class="fantasy-title text-sm sm:text-base font-black text-amber-950 leading-snug truncate">${it.name}</h3>
              <p class="text-[10px] text-amber-900/90 font-bold mt-1 whitespace-nowrap">숙어 ${ic}개 · 골드 1.5배 · 보스 HP ${(it.bossHp||1910).toLocaleString()}</p>
              <div class="wq-stage-power-row mt-1.5 text-[10px] font-black"><span class="wq-atk-badge whitespace-nowrap">권장 공격력 ${it.recTotalAtk || 145}</span></div>
            </div>
          </div>
          <div class="stage-mastery-box mt-2">
            <div class="flex items-center justify-between text-[10px] font-black text-amber-950/90 mb-0.5">
              <span class="inline-flex items-center gap-0.5">${mStat.isMaster ? uiIcon('crown', 'ui-ic-xs') + ' MASTER · ' : ''}어휘 마스터리 ${mStat.mastered} / ${mStat.total}</span>
              <span class="${mStat.isMaster ? 'text-emerald-700' : 'text-amber-800'}">${mStat.pct}%</span>
            </div>
            <div class="stage-mastery-track"><div class="stage-mastery-fill ${mStat.isMaster ? 'is-complete' : ''}" style="width:${mStat.pct}%"></div></div>
          </div>
        </div>
        ${btnHtml}
      </div>
    `;
  };

  let htmlParts = [];
  if (activeStageTier === 'idiom') {
    htmlParts = IDIOM_STAGES.map(renderIdiomCard);
  } else if (activeStageTier === 'all') {
    let wList = STAGES.slice();
    const curStage = wList.find(s => s.lv === curLv);
    if (curStage) wList = [curStage, ...wList.filter(s => s.lv !== curLv)];
    htmlParts = [...wList.map(renderWordCard), ...IDIOM_STAGES.map(renderIdiomCard)];
  } else {
    htmlParts = STAGES.filter(s => s.tier === activeStageTier).map(renderWordCard);
  }

  const grid = document.getElementById('stageGrid');
  grid.innerHTML = htmlParts.join('');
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
  if (atkSub) atkSub.textContent = st.setAtkBonus > 0 ? `기본${st.baseAtk}+무기${st.weaponAtk}+세트${st.setAtkBonus}` : `기본${st.baseAtk}+무기${st.weaponAtk}`;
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
  if (!currentUser) return { weapon: null, armor: null, helm: null, cape: null, boots: null };
  migrateUserProfile(currentUser);
  if (!currentUser.equipped_by_class[hc]) {
    currentUser.equipped_by_class[hc] = { weapon: getStarterWeaponId(hc), armor: null, helm: null, cape: null, boots: null };
  }
  const starterId = getStarterWeaponId(hc);
  if (!currentUser.owned_items.includes(starterId)) currentUser.owned_items.push(starterId);
  currentUser.equipped = currentUser.equipped_by_class[hc];
  return currentUser.equipped_by_class[hc];
}

function renderSetBonusBanners() {
  if (!currentUser) return;
  const hc = getActiveHeroClass();
  const eqByClass = currentUser.equipped_by_class || { [hc]: getClassEquipped(hc) };
  const sb = computeArmorSetBonus(hc, eqByClass);
  const parts = [];
  if (sb.rank2) parts.push(`<span class="px-1.5 py-0.5 rounded bg-amber-200/90 text-amber-950">2세트 [${sb.setName2} ${sb.setCount2}/4] 공격력 +${Math.round(sb.atkPct * 100)}%</span>`);
  if (sb.rank4) parts.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-200/90 text-emerald-950">4세트 [${sb.setName4} 4/4] 클리어 골드 +${Math.round(sb.goldPct * 100)}%</span>`);
  const leftHtml = parts.length
    ? `<span class="flex flex-wrap items-center gap-1">✨ ${parts.join(' ')}</span>`
    : `<span>🛡️ 세트 효과 미발동 — 동일 세트 방어구 2/4파츠 장착 시 발동</span>`;
  const rightHtml = `<span class="text-[10px] text-amber-800 whitespace-nowrap">동일 세트 기준 · 방어구 ${sb.equippedCount}/4</span>`;
  ['invSetBonusBanner', 'shopSetBonusBanner'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = leftHtml + rightHtml;
  });
}

function itemImgStyle(it) {
  if (!it) return '';
  if (it.imgFilter) return `filter:${it.imgFilter};`;
  return it.hue ? `filter:hue-rotate(${it.hue}deg) saturate(1.12);` : '';
}

let invSlotFilter = 'all';
let shopOnlyUnowned = false;
let shopOnlyAfford = false;
let shopSortBy = 'tier_asc';
let pendingBuyItemId = null;

const SLOT_LABELS = { all: '전체', weapon: '무기', armor: '갑옷', helm: '투구', cape: '망토', boots: '신발' };


const SHOP_SORT_LABELS = {
  tier_asc: '등급 낮은순',
  tier_desc: '등급 높은순',
  price_asc: '가격 낮은순',
  price_desc: '가격 높은순'
};

function updateShopSortUI() {
  const lbl = document.getElementById('shopSortLabel');
  if (lbl) lbl.textContent = SHOP_SORT_LABELS[shopSortBy] || '등급 낮은순';
  document.querySelectorAll('#shopSortOptions .shop-sort-opt').forEach(btn => {
    const active = btn.dataset.sort === shopSortBy;
    btn.className = active
      ? 'shop-sort-opt w-full py-2.5 px-3 rounded-xl fantasy-btn-gold text-xs font-black flex items-center justify-between'
      : 'shop-sort-opt w-full py-2.5 px-3 rounded-xl f-btn-wood text-xs font-black flex items-center justify-between opacity-90';
    const spans = btn.querySelectorAll('span');
    if (spans.length >= 2) spans[1].textContent = active ? '✓' : '';
  });
}

function formatSetBadgeHtml(it, eqSetCounts, isLocked = false) {
  if (!it) return '';
  if (isLocked) {
    return `<div class="mt-0.5 px-1.5 py-0.5 rounded bg-stone-200/80 border border-stone-400/60 text-[10px] font-extrabold text-stone-600 leading-tight break-keep">🔒 미해금 세트</div>`;
  }
  const sName = it.setName || '';
  if (!sName) return '';
  const cnt = (eqSetCounts && it.setId) ? (eqSetCounts[it.setId] || 0) : 0;
  const cntTag = (it.slot !== 'weapon' && cnt > 0)
    ? ` <span class="font-black ${cnt >= 2 ? 'text-emerald-800' : 'text-amber-800'}">(${cnt}/4)</span>`
    : '';
  let bonusHtml = '';
  if (it.slot !== 'weapon') {
    const rank = getRarityRank(it);
    const sbTbl = ARMOR_SET_BONUS_TABLE[rank];
    if (sbTbl) {
      const atkP = Math.round(sbTbl.atkPct * 100);
      const goldP = Math.round(sbTbl.goldPct * 100);
      const p2 = `<span class="${cnt >= 2 ? 'text-emerald-800 font-black' : ''}">2셋 공+${atkP}%${cnt >= 2 ? '✓' : ''}</span>`;
      const p4 = `<span class="${cnt >= 4 ? 'text-emerald-800 font-black' : ''}">4셋 골드+${goldP}%${cnt >= 4 ? '✓' : ''}</span>`;
      const boxCls = cnt >= 2
        ? 'bg-emerald-50 border-emerald-400/80 text-emerald-900'
        : 'bg-amber-50/90 border-amber-300/75 text-amber-900';
      bonusHtml = `<div class="mt-0.5 px-1.5 py-0.5 rounded border ${boxCls} text-[9.5px] font-bold leading-tight break-keep">✨ ${p2} · ${p4}</div>`;
    }
  }
  return `<div class="mt-0.5 px-1.5 py-0.5 rounded bg-amber-100/85 border border-amber-400/75 text-[10px] font-extrabold text-amber-950 leading-tight break-keep">🏷️ ${sName}${cntTag}</div>${bonusHtml}`;
}

function renderDiabloModal() {
  if (!currentUser) return;
  updateHUD();
  updateInventoryStatDashboard(true);
  renderSetBonusBanners();
  const hc = getActiveHeroClass();
  const hMeta = HERO_META[hc];
  const eq = getClassEquipped(hc);
  const ownedSet = new Set(currentUser.owned_items || []);
  const classItems = COSMETICS.filter(c => c.heroClass === hc);
  const ownedList = classItems.filter(c => ownedSet.has(c.id));

  document.getElementById('collectionCount').textContent = `${ownedList.length} / ${classItems.length}`;

  document.querySelectorAll('#invSlotFilters .if-btn').forEach(b => {
    const sl = b.dataset.ifilter;
    const cnt = sl === 'all' ? ownedList.length : ownedList.filter(c => c.slot === sl).length;
    b.textContent = `${SLOT_LABELS[sl]}(${cnt})`;
    const on = sl === invSlotFilter;
    b.className = on
      ? 'if-btn py-1.5 px-1.5 fantasy-btn-gold text-[11px] font-black whitespace-nowrap'
      : 'if-btn py-1.5 px-1.5 f-btn-wood text-[11px] font-black whitespace-nowrap opacity-85';
  });

  ['helm','weapon','armor','cape','boots'].forEach(sl => {
    const id = eq[sl];
    const btn = document.querySelector(`.eq-slot-btn[data-eqslot="${sl}"]`);
    const img = document.getElementById(`eqImg_${sl}`);
    const emp = document.getElementById(`eqEmpty_${sl}`);
    btn.classList.remove('rar-common','rar-rare','rar-epic','rar-mythic');
    const item = id ? classItems.find(c => c.id === id) : null;
    const _src = item ? getItemImgSrc(item) : '';
    if (item && _src) {
      btn.classList.add('rar-' + item.rarity);
      img.src = _src;
      img.style.filter = '';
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
    const _invSb = computeArmorSetBonus(hc, currentUser.equipped_by_class || { [hc]: eq });
    grid.innerHTML = list.map(it => {
      const isEq = eq[it.slot] === it.id;
      return `
        <div class="f-card-item rar-${it.rarity} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between">
          <div class="flex items-center justify-between gap-1 text-[10px]">
            <span class="font-black text-amber-900 whitespace-nowrap">${it.rarLabel}</span>
            ${isEq ? '<span class="px-1.5 py-0.5 rounded-full f-badge-cleared text-[10px] font-black whitespace-nowrap">장착중</span>' : ''}
          </div>
          <div class="h-[90px] flex items-center justify-center my-1 item-aura-${it.rarity}">
            <img src="${getItemImgSrc(it)}" alt="${it.name}" loading="lazy" decoding="async" class="w-[82px] h-[82px] p-1 object-contain drop-shadow" />
          </div>
          ${formatSetBadgeHtml(it, _invSb.setCounts, false)}
          <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px] mt-0.5">${it.name}</div>
          <div class="wq-stat-inline">
            ${it.slot==='weapon'
              ? `<div class="wq-stat-line wq-stat-atk">⚔️ 공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
              : `<div class="wq-stat-line wq-stat-hp">❤️ 체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-line wq-stat-def">🛡️ 방어 +${(it.defBonus||0).toLocaleString()}</div>`}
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

  // v64: verbose shopClassBanner removed
  document.getElementById('shopCollectionPill').textContent = `수집 ${ownedCount}/${classItems.length}`;
  renderSetBonusBanners();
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
  updateShopSortUI();

  let list = classItems.slice();
  if (shopSlotFilter !== 'all') list = list.filter(c => c.slot === shopSlotFilter);
  if (shopOnlyUnowned) list = list.filter(c => !ownedSet.has(c.id));
  if (shopOnlyAfford) list = list.filter(c => !ownedSet.has(c.id) && getEquipmentUnlockInfo(c, currentUser).unlocked && currentUser.gold >= c.price);

  if (shopSortBy === 'tier_desc') list.sort((a, b) => b.tier - a.tier || b.price - a.price);
  else if (shopSortBy === 'price_asc') list.sort((a, b) => a.price - b.price || a.tier - b.tier);
  else if (shopSortBy === 'price_desc') list.sort((a, b) => b.price - a.price || b.tier - a.tier);
  else list.sort((a, b) => a.tier - b.tier || a.price - b.price);

  const grid = document.getElementById('shopGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-8 px-4 f-subbox text-xs font-extrabold text-amber-900">조건에 맞는 장비가 없습니다. 필터를 해제해 보세요!</div>`;
    return;
  }

  const _shopSb = computeArmorSetBonus(hc, currentUser.equipped_by_class || { [hc]: eq });
  grid.innerHTML = list.map(it => {
    const isOwned = ownedSet.has(it.id);
    const isEq = eq[it.slot] === it.id;
    const lockInfo = getEquipmentUnlockInfo(it, currentUser);
    const isLocked = !isOwned && !lockInfo.unlocked;
    const canAfford = currentUser.gold >= it.price;
    let btnHtml = '';
    if (isLocked) {
      btnHtml = `<button type="button" disabled data-shopact="locked" data-id="${it.id}" class="shop-direct-btn shop-btn-done mt-2 w-full text-[10.5px] font-black whitespace-nowrap cursor-not-allowed">🔒 ${lockInfo.label}</button>`;
    } else if (isEq) {
      btnHtml = `<button data-shopact="noop" data-id="${it.id}" class="shop-direct-btn shop-btn-done mt-2 w-full text-[11px] font-black whitespace-nowrap">✓ 장착 중</button>`;
    } else if (isOwned) {
      btnHtml = `<button data-shopact="equip" data-id="${it.id}" class="shop-direct-btn shop-btn-blue mt-2 w-full text-[11px] font-black whitespace-nowrap">바로 장착</button>`;
    } else if (canAfford) {
      btnHtml = `<button data-shopact="buy" data-id="${it.id}" class="shop-direct-btn shop-btn-emerald mt-2 w-full text-[11px] font-black whitespace-nowrap">${it.price.toLocaleString()}G 구매</button>`;
    } else {
      btnHtml = `<button data-shopact="short" data-id="${it.id}" class="shop-direct-btn shop-btn-ruby mt-2 w-full text-[11px] font-black whitespace-nowrap">${it.price.toLocaleString()}G</button>`;
    }
    return `
      <div class="f-card-item rar-${it.rarity} ${isLocked ? 'shop-card-locked' : ''} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between relative">
        ${(!isLocked && it.tier === ((currentUser.unlocked_level || 1) * 2)) ? `<span class="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 border border-amber-900 text-[9px] font-black shadow whitespace-nowrap z-10">⭐ Lv.${currentUser.unlocked_level || 1} 추천</span>` : ''}
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <span class="font-black ${isLocked ? 'text-stone-600' : 'text-amber-900'} whitespace-nowrap">${it.rarLabel}</span>
          ${isLocked
            ? `<span class="px-1.5 py-0.5 rounded-full bg-stone-800/85 text-amber-200 text-[9.5px] font-black whitespace-nowrap">${lockInfo.shortBadge}</span>`
            : ((isOwned && !isEq) ? '<span class="px-1.5 py-0.5 rounded-full f-badge-parch text-[10px] font-black whitespace-nowrap">보유</span>' : '')}
        </div>
        <div class="h-[90px] flex items-center justify-center my-1 relative ${isLocked ? 'shop-silhouette-wrap' : 'item-aura-' + it.rarity}">
          <img src="${getItemImgSrc(it)}" alt="${isLocked ? '미해금 장비' : it.name}" loading="lazy" decoding="async" class="w-[82px] h-[82px] p-1 object-contain ${isLocked ? 'equip-silhouette' : 'drop-shadow'}" />
        </div>
        ${formatSetBadgeHtml(it, _shopSb.setCounts, isLocked)}
        <div class="text-xs font-black ${isLocked ? 'text-stone-600' : 'text-amber-950'} leading-snug line-clamp-2 min-h-[32px] mt-0.5">${isLocked ? `??? (${it.rarLabel} 미해금)` : it.name}</div>
        <div class="wq-stat-inline ${isLocked ? 'opacity-55' : ''}">
          ${it.slot==='weapon'
            ? `<div class="wq-stat-line wq-stat-atk">⚔️ 공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
            : `<div class="wq-stat-line wq-stat-hp">❤️ 체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-line wq-stat-def">🛡️ 방어 +${(it.defBonus||0).toLocaleString()}</div>`}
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
  Object.values(p).forEach(entry => {
    const arr = Array.isArray(entry) ? entry : [entry];
    arr.forEach(a => { try { a.pause(); a.src = ''; a.load(); } catch {} });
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
    let slots = _heroAudioPool[hc][effKey];
    if (!Array.isArray(slots)) {
      const a0 = new Audio(bank[effKey]); a0.preload = 'auto';
      const a1 = new Audio(bank[effKey]); a1.preload = 'auto';
      slots = [a0, a1];
      slots._idx = 0;
      _heroAudioPool[hc][effKey] = slots;
    }
    // Prefer a finished/paused slot so an active voice clip is NEVER abruptly cut off!
    let a = slots.find(el => el.paused || el.ended);
    if (!a) {
      slots._idx = (slots._idx + 1) % slots.length;
      a = slots[slots._idx];
      try { a.pause(); } catch {}
    }
    a.volume = Math.min(1, Math.max(0, vol));
    try { a.currentTime = 0; } catch {}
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

function cancelTts() {
  try {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  } catch {}
}
function speakWord(w, opts = {}) {
  try {
    const raw = String(w || '').trim();
    if (!raw) return;
    if (typeof window !== 'undefined') {
      if (!Array.isArray(window._ttsLog)) window._ttsLog = [];
      window._ttsLog.push({ text: raw, reason: opts.reason || 'manual', ts: Date.now() });
      if (window._ttsLog.length > 30) window._ttsLog.shift();
    }
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const parts = raw.split(/\s*(?:,|\/)\s*/).map(s => s.trim()).filter(Boolean);
    const list = parts.length ? parts : [raw];
    list.forEach(token => {
      const u = new SpeechSynthesisUtterance(token);
      u.lang = 'en-US'; u.rate = 0.92;
      speechSynthesis.speak(u);
    });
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
function dismissToast() {
  _toastQueue.length = 0;
  _toastActive = false;
  const el = document.getElementById('globalToast');
  if (el) {
    clearTimeout(el._t);
    el.classList.add('hidden');
  }
}

const ACHIEVEMENTS = [
  { id: 'no_damage', title: '무결점 용사 (노대미지 클리어)', bonus: 150 },
  { id: 'combo_10', title: '10연속 정답 마스터', bonus: 150 },
  { id: 'ult_master', title: '궁극기 마스터', bonus: 100 },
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
  showToast(`업적 달성: ${ach.title} (+${ach.bonus}G)!`, 2600);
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

function calcMonsterGold(lv, isDouble, isUlt, isFever, isCritical, isIdiom = false) {
  const n = Math.max(1, Math.min(12, Number(lv) || 1));
  const stDef = DEFAULT_STAGE_STATS[n] || DEFAULT_STAGE_STATS[1];
  const stObj = (typeof STAGES !== 'undefined') ? STAGES.find(s => s.lv === n) : null;
  const clearR = stObj ? (stObj.reward || 400) : 400;
  const mobBudget = Math.max(200, (stDef.estGoldPerRun || 650) - clearR);
  // 3 single waves + 2 double waves (~2x each) = 7 base units; average player gets ~1.25x bonus -> calibrated base unit
  const unitG = mobBudget / 8.75;
  let base = isDouble ? (unitG * 2.0) : unitG;
  if (isFever) base *= 1.15;
  if (isCritical) base *= 1.20;
  const ultBonus = isUlt ? Math.round(unitG * 0.45) : 0;
  let total = Math.round(base + ultBonus);
  if (isIdiom) total = Math.round(total * 1.5);
  return Math.max(10, total);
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
  bar.innerHTML = `${uiIcon('cross', 'ui-ic-sm')} <span>오답: ${String(word || '').replace(/</g,'&lt;')} — ${String(meaning || '').replace(/</g,'&lt;')}</span> ${uiIcon('sound', 'ui-ic-sm')}`;
  bar.classList.remove('hidden');
  // Auto-play native pronunciation once if HUD sound is ON (works even at 0 hints!)
  if (typeof bgmEnabled === 'undefined' || bgmEnabled) {
    try { speakWord(speakTxt || word, { reason: 'wrong_review_auto' }); } catch {}
  }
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
window.WordChronicleAds = window.WordsQuestAds = (() => {
  const getInitialMode = () => {
    try {
      const qs = new URLSearchParams(window.location.search || '');
      if (qs.get('ad_mock') === '1') return 'MOCK';
    } catch {}
    return 'PLACEHOLDER';
  };

  const getMult = () => {
    const m = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_MULT) || 3);
    return isFinite(m) && m >= 2 ? m : 3;
  };

  const getHintBonus = () => {
    const h = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_HINT_BONUS) || 20);
    return isFinite(h) && h > 0 ? Math.round(h) : 20;
  };

  const api = {
    mode: getInitialMode(),
    getMult,
    getHintBonus,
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

// Single abstracted clear-reward ad helper (ready for Phase 3 ad_free_pass integration)
window.showClearRewardAd = function showClearRewardAd({ stageLv, baseGold, onReward, onDismiss, onError } = {}) {
  if (typeof currentUser !== 'undefined' && currentUser && currentUser.ad_free_pass) {
    if (typeof onReward === 'function') onReward();
    return;
  }
  if (window.WordsQuestAds && typeof window.WordsQuestAds.showRewardedAd === 'function') {
    window.WordsQuestAds.showRewardedAd({ stageLv, baseGold, onReward, onDismiss, onError });
  } else if (typeof onError === 'function') {
    onError(new Error('AD_MODULE_UNAVAILABLE'));
  }
};

function showBattleResultModal(isVictory) {
  const b = battle;
  const modal = document.getElementById('battleResultModal');
  if (!modal || !b) return;
  const hpRatio = b.maxHp > 0 ? (b.hp / b.maxHp) : 0;
  const rank = isVictory ? calcBattleRank(b.hitsTaken || 0, b.correctCnt || 0, b.totalAnswers || 1, hpRatio) : 'B';
  const acc = b.totalAnswers > 0 ? Math.round((b.correctCnt / b.totalAnswers) * 100) : 0;
  document.getElementById('resRankBadge').textContent = isVictory ? rank : '💀';
  document.getElementById('resTitle').textContent = isVictory ? `${b.mode==='idiom' ? (b.st.shortLabel || b.st.id) : b.mode==='revenge' ? '오답 복수전' : getShortGradeLabel(b.st.lv)} 정복 완료!` : '도전 실패';
  document.getElementById('resSub').textContent = `${getCleanStageTitle(b.st.name)} · 보스 ${b.st.bossName || ''}`;
  document.getElementById('resGold').textContent = `+${(b.earnedGold || 0).toLocaleString()}G`;
  document.getElementById('resAcc').textContent = `${acc}%`;
  document.getElementById('resCombo').textContent = `${b.maxCombo || 0}콤보`;

  const resMWrap = document.getElementById('resMasteryWrap');
  const resMTxt = document.getElementById('resMasteryTxt');
  const resMFill = document.getElementById('resMasteryFill');
  if (resMWrap && resMTxt && resMFill && (b.mode === 'normal' || b.mode === 'idiom') && typeof getStageMasteryStats === 'function') {
    const sk = b.mode === 'idiom' ? String(b.st.id) : String(b.st.lv);
    const mNow = getStageMasteryStats(currentUser, sk);
    const newCnt = (b.newlyMasteredSet instanceof Set) ? b.newlyMasteredSet.size : 0;
    const prevMastered = Math.max(0, mNow.mastered - newCnt);
    const prevPct = mNow.total > 0 ? Math.min(100, Math.round((prevMastered / mNow.total) * 100)) : 0;
    resMWrap.classList.remove('hidden');
    resMTxt.innerHTML = `이번 판 신규 숙달 +${newCnt}단어 · 스테이지 마스터리 ${mNow.pct}% (${mNow.mastered}/${mNow.total})${mNow.isMaster ? ' ' + uiIcon('crown', 'ui-ic-xs') : ''}`;
    resMFill.style.transition = 'none';
    resMFill.style.width = `${prevPct}%`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        resMFill.style.transition = 'width 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
        resMFill.style.width = `${mNow.pct}%`;
      });
    });
  } else if (resMWrap) {
    resMWrap.classList.add('hidden');
  }

  const wWrap = document.getElementById('resWrongWrap');
  const wList = document.getElementById('resWrongList');
  const wrongs = b.sessionWrongWords || [];
  if (wrongs.length > 0) {
    wWrap.classList.remove('hidden');
    wList.innerHTML = wrongs.map(w => `
      <div class="flex items-center justify-between gap-2 bg-white/80 rounded-lg px-2.5 py-1.5 border border-rose-200">
        <span class="text-xs font-black text-amber-950">${w.word} <span class="text-amber-800 font-bold">(${w.meaning})</span></span>
        <button type="button" data-speak="${w.word}" class="res-speak-btn f-btn-small-claim text-[11px] font-black inline-flex items-center gap-1">${uiIcon('sound', 'ui-ic-xs')} 발음 듣기</button>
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
    const baseGold = Math.max(isVictory ? (b.st.reward || 250) : 0, Math.round(b.earnedGold || 0));
    if (isVictory && (!b.earnedGold || b.earnedGold < baseGold)) { b.earnedGold = baseGold; document.getElementById('resGold').textContent = `+${baseGold.toLocaleString()}G`; }
    if (isVictory && baseGold > 0) {
      adSlot.classList.remove('hidden');
      const mult = window.WordsQuestAds.getMult();
      const hintBonus = window.WordsQuestAds.getHintBonus();
      const totalGold = Math.round(baseGold * mult);
      const extraGold = Math.round(baseGold * Math.max(0, mult - 1));
      const renderAdBtnState = () => {
        const adFree = (typeof isAdFreePassActive === 'function') && isAdFreePassActive(currentUser);
        adBtn.classList.remove('claimed', 'exhausted', 'ad-free-instant');
        if (adPrep) adPrep.classList.add('hidden');
        if (b.rewardAdClaimed) {
          adBtn.disabled = true;
          adBtn.classList.add('claimed');
          if (adFree) {
            if (adMain) adMain.innerHTML = `${uiIcon('check', 'ui-ic-sm')} 3배 보상 즉시 수령 완료 (총 ${totalGold.toLocaleString()}G)`;
            if (adSub) adSub.textContent = `광고 제거 영구권 혜택 · 발음 힌트 무제한 (∞)`;
          } else {
            if (adMain) adMain.innerHTML = `${uiIcon('check', 'ui-ic-sm')} 보상 수령 완료 (총 ${totalGold.toLocaleString()}G · 힌트 +${hintBonus})`;
            if (adSub) adSub.textContent = `보유 발음 힌트 ${getTotalHints(currentUser)}회`;
          }
        } else if (adFree) {
          adBtn.disabled = false;
          adBtn.classList.add('ad-free-instant');
          if (adMain) adMain.innerHTML = `${uiIcon('sparkle', 'ui-ic-sm')} 광고 없이 총 ${totalGold.toLocaleString()}G 즉시 받기 (${mult}배)`;
          if (adSub) adSub.textContent = `영구권 혜택 · 1탭 즉시 ${mult}배 수령 · 힌트 ∞`;
        } else {
          adBtn.disabled = false;
          if (adMain) adMain.innerHTML = `${uiIcon('ad', 'ui-ic-sm')} 광고 보고 총 ${totalGold.toLocaleString()}G 받기 (${mult}배) · 힌트 +${hintBonus}`;
          if (adSub) adSub.textContent = `무제한 시청 · 골드 ${mult}배 + 힌트 +${hintBonus}회`;
        }
      };
      renderAdBtnState();
      adBtn.onclick = () => {
        if (b.rewardAdClaimed || b._rewardAdPending) return;
        b._rewardAdPending = true;
        window.showClearRewardAd({
          stageLv: b.st.lv,
          baseGold,
          onReward: () => {
            b._rewardAdPending = false;
            if (b.rewardAdClaimed) return;
            b.rewardAdClaimed = true;
            b.earnedGold = (b.earnedGold || 0) + extraGold;
            if (currentUser) currentUser.gold = (currentUser.gold || 0) + extraGold;
            addBonusHints(currentUser, hintBonus);
            document.getElementById('resGold').textContent = `+${b.earnedGold.toLocaleString()}G (${mult}배!)`;
            updateHUD();
            saveCurrentUser(`reward_ad_${mult}x_hint${hintBonus}`);
            if (typeof showToast === 'function') {
              showToast(`보상 수령 완료! +${totalGold.toLocaleString()}G · 발음 힌트 +${hintBonus}회 획득!`, 2600);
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
        if (window.WordsQuestAds.mode === 'PLACEHOLDER' && !(currentUser && currentUser.ad_free_pass)) {
          b._rewardAdPending = false;
        }
      };
    } else {
      adSlot.classList.add('hidden');
      adBtn.onclick = null;
    }
  }

  const pBtn = document.getElementById('resPrimaryBtn');
  const retryBtn = document.getElementById('resRetryBtn');
  const navRow = document.getElementById('resNavRow');
  const maxLv = (Array.isArray(STAGES) && STAGES.length) ? STAGES[STAGES.length - 1].lv : 12;
  const nextLv = b.st.lv < maxLv ? b.st.lv + 1 : b.st.lv;
  pBtn.disabled = false;
  pBtn.classList.remove('res-btn-disabled', 'opacity-60', 'cursor-not-allowed');
  pBtn.classList.add('fantasy-btn-gold');
  if (retryBtn) {
    retryBtn.classList.add('hidden');
    retryBtn.onclick = null;
  }
  if (navRow) {
    navRow.classList.remove('res-nav-locked');
  }

  if (isVictory && b.mode === 'normal' && b.st.lv < maxLv) {
    const reqClears = getRequiredClearsForNextStage(b.st.lv);
    const curClears = getStageClearCount(currentUser, b.st.lv);
    const remainClears = Math.max(0, reqClears - curClears);
    const nextUnlocked = isStageUnlocked(currentUser, nextLv);
    if (nextUnlocked || remainClears <= 0) {
      const nextLabel = (typeof getShortGradeLabel === 'function') ? getShortGradeLabel(nextLv) : `Lv.${nextLv}`;
      pBtn.textContent = `다음 스테이지 (${nextLabel})`;
      pBtn.onclick = () => { modal.classList.add('hidden'); startStage(nextLv); };
    } else {
      // RC20 Fix 3: Disable Next Stage button & show exact remaining clears required + show Retry button
      pBtn.disabled = true;
      pBtn.classList.remove('fantasy-btn-gold');
      pBtn.classList.add('res-btn-disabled', 'opacity-60', 'cursor-not-allowed');
      pBtn.innerHTML = `${uiIcon('lock', 'ui-ic-xs')} 다음 스테이지 (${remainClears}회 더 클리어 필요)`;
      pBtn.onclick = null;
      if (retryBtn) {
        retryBtn.classList.remove('hidden');
        retryBtn.textContent = `다시 도전 (${curClears}/${reqClears})`;
        retryBtn.onclick = () => { modal.classList.add('hidden'); startStage(b.st.lv); };
      }
      if (navRow) navRow.classList.add('res-nav-locked');
    }
  } else {
    if (retryBtn) retryBtn.classList.add('hidden');
    if (navRow) navRow.classList.remove('res-nav-locked');
    pBtn.disabled = false;
    pBtn.textContent = '다시 도전';
    pBtn.classList.remove('fantasy-btn-gold', 'res-btn-disabled', 'opacity-60', 'cursor-not-allowed');
    pBtn.classList.add('btn-prem-emerald');
    pBtn.onclick = () => {
      modal.classList.add('hidden');
      if (b.mode === 'idiom' && typeof startIdiomStage === 'function') startIdiomStage(b.st.id);
      else if (b.mode === 'revenge' && typeof startRevengeBattle === 'function') startRevengeBattle();
      else startStage(b.st.lv);
    };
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
  const idiomCleared = new Set(currentUser.cleared_idioms || []);
  const IDIOM_CODEX_SAMPLES = {
    ID4:  ['look for', '찾다'],
    ID5:  ['give up', '포기하다'],
    ID6:  ['take care of', '돌보다'],
    ID7:  ['be proud of', '~을 자랑스러워하다'],
    ID8:  ['depend on', '~에 의존하다'],
    ID9:  ['in spite of', '~에도 불구하고'],
    ID10: ['come up with', '~을 떠올리다'],
    ID11: ['take into account', '~을 고려하다'],
    ID12: ['be attributed to', '~의 덕분[탓]으로 돌리다']
  };
  const entries = [
    ...STAGES.map(st => ({
      tag: `Lv.${st.lv} 보스`,
      name: st.bossName,
      monKey: st.boss,
      unlocked: cleared.has(st.lv),
      unlockHint: `Lv.${st.lv} 정복 시 해금`,
      sampleWord: (VOCAB[String(st.lv)] || [['apple','사과']])[0]
    })),
    ...IDIOM_STAGES.map(st => ({
      tag: `${st.shortLabel} 보스`,
      name: st.bossName,
      monKey: st.boss,
      unlocked: idiomCleared.has(st.id),
      unlockHint: `${st.shortLabel} 정복 시 해금`,
      sampleWord: IDIOM_CODEX_SAMPLES[st.id] || ['look for', '찾다']
    }))
  ];
  grid.innerHTML = entries.map(en => {
    const imgSrc = resolveMonsterSrc(en.monKey);
    return `
      <div class="fantasy-card parchment-safe rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5">
        <div class="text-[10px] font-black text-amber-800">${en.tag}</div>
        <img src="${imgSrc}" alt="${en.name}" class="w-[74px] h-[74px] object-contain ${en.unlocked ? '' : 'brightness-0 opacity-40'}" />
        <div class="text-xs font-black text-amber-950">${en.unlocked ? en.name : '??? (미해금)'}</div>
        ${en.unlocked
          ? `<button type="button" data-speak="${en.sampleWord[0]}" class="codex-speak-btn w-full py-1 f-btn-sky text-[10px] font-black">${en.sampleWord[0]} · ${en.sampleWord[1]}</button>`
          : `<div class="text-[10px] font-bold text-stone-600">${en.unlockHint}</div>`}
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
// =========================================================================
// PHASE 3: NON-CONSUMABLE PAID IAP PRODUCTS (ad_free_pass & starter_pack)
// =========================================================================
const IAP_CATALOG = {
  ad_free_pass: {
    sku: 'ad_free_pass',
    title: '광고 제거 영구권',
    badge: '출시 특가',
    originalPrice: 11900,
    salePrice: 9900,
    discountActive: true,
    instantGold: 5000,
    limitText: '계정당 1회 · 영구 적용'
  },
  starter_pack: {
    sku: 'starter_pack',
    title: '성장형 스타터 패키지',
    badge: '총 100,000G',
    originalPrice: null,
    salePrice: 2900,
    discountActive: false,
    instantGold: 5000,
    instantBonusHints: 100,
    totalGold: 100000,
    limitText: '계정당 1회 · 5단계 마일스톤'
  }
};

const STARTER_MILESTONES = [
  { key: 'lv1',  reqLv: 1,  label: '구매 즉시 (Lv.1)',   gold: 5000,  bonusHints: 100, autoClaim: true },
  { key: 'lv3',  reqLv: 3,  label: '초3 (Lv.3) 클리어',  gold: 10000, bonusHints: 0,   autoClaim: false },
  { key: 'lv6',  reqLv: 6,  label: '초6 (Lv.6) 클리어',  gold: 20000, bonusHints: 0,   autoClaim: false },
  { key: 'lv8',  reqLv: 8,  label: '중2 (Lv.8) 클리어',  gold: 25000, bonusHints: 0,   autoClaim: false },
  { key: 'lv10', reqLv: 10, label: '고1 (Lv.10) 클리어', gold: 40000, bonusHints: 0,   autoClaim: false }
];

function normalizeStarterMilestones(raw) {
  let arr = [];
  if (Array.isArray(raw)) arr = raw;
  else if (typeof raw === 'string' && raw.trim()) {
    try {
      const p = JSON.parse(raw);
      if (Array.isArray(p)) arr = p;
    } catch {}
  }
  const valid = new Set(STARTER_MILESTONES.map(m => m.key));
  const out = [];
  arr.forEach(k => {
    const sk = String(k || '').trim();
    if (valid.has(sk) && !out.includes(sk)) out.push(sk);
  });
  return out;
}

function isAdFreePassActive(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  return !!(u && u.ad_free_pass === true);
}

function hasStarterPack(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  return !!(u && u.starter_pack === true);
}

function _isStageClearedForMilestone(user, reqLv) {
  if (!user) return false;
  if (reqLv <= 1) return true;
  if (typeof getStageClearCount === 'function' && getStageClearCount(user, reqLv) >= 1) return true;
  if (Array.isArray(user.cleared_levels) && user.cleared_levels.includes(reqLv)) return true;
  if ((Number(user.unlocked_level) || 1) > reqLv) return true;
  return false;
}

function getStarterMilestoneStatus(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const owned = hasStarterPack(u);
  const claimed = normalizeStarterMilestones(u && u.starter_milestones_json);
  return STARTER_MILESTONES.map(m => {
    const isClaimed = owned && claimed.includes(m.key);
    const isCleared = _isStageClearedForMilestone(u, m.reqLv);
    let state = 'locked';
    if (isClaimed) state = 'claimed';
    else if (owned && isCleared) state = 'claimable';
    return { ...m, owned, isCleared, state };
  });
}

function getClaimableStarterMilestoneCount(user) {
  return getStarterMilestoneStatus(user).filter(m => m.state === 'claimable').length;
}

function applyAdFreeLayout(user) {
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const active = isAdFreePassActive(u);
  if (document.body) {
    document.body.classList.toggle('ad-free-active', active);
  }
  const banner = document.getElementById('ad-banner-top');
  if (banner) {
    banner.setAttribute('aria-hidden', active ? 'true' : 'false');
  }
}

function updateIapBadge(user) {
  const dot = document.getElementById('iapRedDot');
  if (!dot) return;
  const u = user || (typeof currentUser !== 'undefined' ? currentUser : null);
  const cnt = getClaimableStarterMilestoneCount(u);
  dot.classList.toggle('hidden', cnt <= 0);
}

function _persistIapUserLocal(u) {
  if (!u || !u.user_id) return;
  try {
    const db = getUsersDB();
    db[u.user_id] = u;
    saveUsersDB(db);
  } catch {}
}

function _grantSkuLocally(sku, opts = {}) {
  const u = currentUser;
  if (!u) return { ok: false, reason: 'NO_USER' };
  const item = IAP_CATALOG[sku];
  if (!item) return { ok: false, reason: 'UNKNOWN_SKU' };

  if (sku === 'ad_free_pass') {
    if (u.ad_free_pass) return { ok: false, reason: 'ALREADY_OWNED' };
    u.ad_free_pass = true;
    u.gold = (Number(u.gold) || 0) + item.instantGold;
    _persistIapUserLocal(u);
    applyAdFreeLayout(u);
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof updateTtsHintButton === 'function') updateTtsHintButton();
    if (typeof saveCurrentUser === 'function') saveCurrentUser('iap_purchase_ad_free_pass');
    if (!opts.silent && typeof showToast === 'function') {
      showToast(`광고 제거 영구권 적용 완료! 배너 제거 · 힌트 ∞ · +${item.instantGold.toLocaleString()}G 지급`, 3200);
    }
    renderIapStoreModal();
    return { ok: true, sku, goldAdded: item.instantGold };
  }

  if (sku === 'starter_pack') {
    if (u.starter_pack) return { ok: false, reason: 'ALREADY_OWNED' };
    u.starter_pack = true;
    const ms = normalizeStarterMilestones(u.starter_milestones_json);
    let goldAdded = 0;
    let hintsAdded = 0;
    if (!ms.includes('lv1')) {
      ms.push('lv1');
      goldAdded = item.instantGold;
      hintsAdded = item.instantBonusHints;
      u.gold = (Number(u.gold) || 0) + goldAdded;
      ensureDailyHints(u);
      u.bonus_hint_count = (u.bonus_hint_count || 0) + hintsAdded;
    }
    u.starter_milestones_json = ms;
    _persistIapUserLocal(u);
    // Starter pack MUST NOT remove ads — re-assert ad layout explicitly
    applyAdFreeLayout(u);
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof updateIapBadge === 'function') updateIapBadge(u);
    if (typeof saveCurrentUser === 'function') saveCurrentUser('iap_purchase_starter_pack');
    if (!opts.silent && typeof showToast === 'function') {
      showToast(`스타터 패키지 구매 완료! +${goldAdded.toLocaleString()}G · 보너스 힌트 +${hintsAdded}회 지급`, 3200);
    }
    renderIapStoreModal();
    return { ok: true, sku, goldAdded, hintsAdded };
  }

  return { ok: false, reason: 'UNHANDLED_SKU' };
}

function claimStarterMilestone(key) {
  const u = currentUser;
  if (!u || !hasStarterPack(u)) return { ok: false, reason: 'NOT_OWNED' };
  const target = STARTER_MILESTONES.find(m => m.key === key);
  if (!target) return { ok: false, reason: 'INVALID_MILESTONE' };
  const ms = normalizeStarterMilestones(u.starter_milestones_json);
  if (ms.includes(key)) {
    if (typeof showToast === 'function') showToast('이미 수령 완료한 마일스톤 보상입니다.');
    return { ok: false, reason: 'ALREADY_CLAIMED' };
  }
  if (!_isStageClearedForMilestone(u, target.reqLv)) {
    if (typeof showToast === 'function') showToast(`${target.label} 달성 후 수령할 수 있습니다.`);
    return { ok: false, reason: 'NOT_UNLOCKED' };
  }
  ms.push(key);
  u.starter_milestones_json = ms;
  u.gold = (Number(u.gold) || 0) + target.gold;
  if (target.bonusHints > 0) {
    ensureDailyHints(u);
    u.bonus_hint_count = (u.bonus_hint_count || 0) + target.bonusHints;
  }
  _persistIapUserLocal(u);
  if (typeof updateHUD === 'function') updateHUD();
  if (typeof updateIapBadge === 'function') updateIapBadge(u);
  if (typeof saveCurrentUser === 'function') saveCurrentUser(`starter_milestone_${key}`);
  if (typeof showToast === 'function') {
    showToast(`${target.label} 보상 수령! +${target.gold.toLocaleString()}G`, 2800);
  }
  renderIapStoreModal();
  return { ok: true, key, goldAdded: target.gold, hintsAdded: target.bonusHints };
}

window.IAPBridge = (() => {
  const isQaMode = () => {
    try {
      const qs = new URLSearchParams(window.location.search || '');
      if (qs.get('qa') === '1') return true;
      if (localStorage.getItem('wc_qa_mode') === '1') return true;
    } catch {}
    return false;
  };

  const purchaseProduct = async (sku) => {
    if (!IAP_CATALOG[sku]) return { ok: false, reason: 'UNKNOWN_SKU' };
    if (sku === 'ad_free_pass' && isAdFreePassActive(currentUser)) return { ok: false, reason: 'ALREADY_OWNED' };
    if (sku === 'starter_pack' && hasStarterPack(currentUser)) return { ok: false, reason: 'ALREADY_OWNED' };

    // 1. Native Android/iOS billing bridge if running inside wrapper
    if (window.AndroidBilling && typeof window.AndroidBilling.purchase === 'function') {
      try {
        window.AndroidBilling.purchase(sku);
        return { ok: true, pending: true, bridge: 'android' };
      } catch (e) {
        return { ok: false, reason: 'BRIDGE_ERROR', error: String(e) };
      }
    }
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iapPurchase) {
      try {
        window.webkit.messageHandlers.iapPurchase.postMessage({ sku });
        return { ok: true, pending: true, bridge: 'ios' };
      } catch (e) {
        return { ok: false, reason: 'BRIDGE_ERROR', error: String(e) };
      }
    }

    // 2. QA verification mode (?qa=1 or localStorage.wc_qa_mode='1')
    if (isQaMode()) {
      return _grantSkuLocally(sku);
    }

    // 3. Production default when store billing SDK is not yet linked
    if (typeof showToast === 'function') {
      showToast('스토어 결제 연동 준비 중입니다. 정식 출시 후 Google Play / App Store에서 구매할 수 있습니다.', 3000);
    }
    return { ok: false, reason: 'STORE_NOT_LINKED' };
  };

  const restorePurchases = async () => {
    if (!currentUser) return { ok: false, reason: 'NO_USER' };
    if (typeof pullUserFromCloud === 'function' && currentUser.auth_provider !== 'guest') {
      await pullUserFromCloud(currentUser.user_id);
    }
    applyAdFreeLayout(currentUser);
    updateIapBadge(currentUser);
    renderIapStoreModal();
    const ownedList = [];
    if (isAdFreePassActive(currentUser)) ownedList.push('광고 제거 영구권');
    if (hasStarterPack(currentUser)) ownedList.push('성장형 스타터 패키지');
    if (typeof showToast === 'function') {
      showToast(ownedList.length
        ? `구매 복원 완료: ${ownedList.join(', ')}`
        : '복원할 구매 내역이 없습니다.', 2600);
    }
    return { ok: true, owned: ownedList };
  };

  const qaGrant = (sku) => _grantSkuLocally(sku);

  const qaReset = () => {
    if (!currentUser) return { ok: false, reason: 'NO_USER' };
    currentUser.ad_free_pass = false;
    currentUser.starter_pack = false;
    currentUser.starter_milestones_json = [];
    _persistIapUserLocal(currentUser);
    applyAdFreeLayout(currentUser);
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof updateTtsHintButton === 'function') updateTtsHintButton();
    if (typeof saveCurrentUser === 'function') saveCurrentUser('qa_iap_reset');
    renderIapStoreModal();
    return { ok: true };
  };

  return {
    catalog: IAP_CATALOG,
    milestones: STARTER_MILESTONES,
    isQaMode,
    purchaseProduct,
    restorePurchases,
    qaGrant,
    qaReset
  };
})();

function renderIapStoreModal() {
  const modal = document.getElementById('iapStoreModal');
  if (!modal || !currentUser) return;
  const qaBadge = document.getElementById('iapQaBadge');
  const qaResetBtn = document.getElementById('btnQaResetIap');
  const isQa = window.IAPBridge && window.IAPBridge.isQaMode();
  if (qaBadge) qaBadge.classList.toggle('hidden', !isQa);
  if (qaResetBtn) qaResetBtn.classList.toggle('hidden', !isQa);

  // 1. Ad-Free Pass card
  const adCfg = IAP_CATALOG.ad_free_pass;
  const adOwned = isAdFreePassActive(currentUser);
  const adPriceEl = document.getElementById('iapAdFreePrice');
  if (adPriceEl) {
    adPriceEl.innerHTML = adCfg.discountActive
      ? `<span class="iap-price-orig">${adCfg.originalPrice.toLocaleString()}원</span> <span class="iap-price-sale">${adCfg.salePrice.toLocaleString()}원</span>`
      : `<span class="iap-price-sale">${adCfg.originalPrice.toLocaleString()}원</span>`;
  }
  const adBtn = document.getElementById('btnBuyAdFree');
  if (adBtn) {
    adBtn.disabled = adOwned;
    adBtn.classList.toggle('is-owned', adOwned);
    adBtn.innerHTML = adOwned ? `${uiIcon('check', 'ui-ic-sm')} 보유 중 (영구 적용)` : `${(adCfg.discountActive ? adCfg.salePrice : adCfg.originalPrice).toLocaleString()}원 구매하기`;
  }

  // 2. Starter Pack card & 5-stage milestones
  const stCfg = IAP_CATALOG.starter_pack;
  const stOwned = hasStarterPack(currentUser);
  const stPriceEl = document.getElementById('iapStarterPrice');
  if (stPriceEl) {
    stPriceEl.innerHTML = `<span class="iap-price-sale">${stCfg.salePrice.toLocaleString()}원</span>`;
  }
  const stBtn = document.getElementById('btnBuyStarter');
  if (stBtn) {
    stBtn.disabled = stOwned;
    stBtn.classList.toggle('is-owned', stOwned);
    stBtn.innerHTML = stOwned ? `${uiIcon('check', 'ui-ic-sm')} 보유 중 (마일스톤 해금됨)` : `${stCfg.salePrice.toLocaleString()}원 구매하기`;
  }

  const msList = document.getElementById('starterMilestoneList');
  const msSummary = document.getElementById('starterMilestoneSummary');
  const statuses = getStarterMilestoneStatus(currentUser);
  const claimedGold = statuses.filter(s => s.state === 'claimed').reduce((acc, s) => acc + s.gold, 0);
  if (msSummary) {
    msSummary.textContent = `누적 수령 ${claimedGold.toLocaleString()}G / ${stCfg.totalGold.toLocaleString()}G`;
  }
  if (msList) {
    msList.innerHTML = statuses.map(m => {
      const rewardTxt = m.bonusHints > 0
        ? `+${m.gold.toLocaleString()}G · 힌트 +${m.bonusHints}`
        : `+${m.gold.toLocaleString()}G`;
      let btnHtml = '';
      if (m.state === 'claimed') {
        btnHtml = `<span class="iap-ms-pill is-claimed">수령 완료</span>`;
      } else if (m.state === 'claimable') {
        btnHtml = `<button type="button" data-claim-ms="${m.key}" class="iap-ms-claim-btn">수령하기</button>`;
      } else {
        btnHtml = `<span class="iap-ms-pill is-locked">잠김</span>`;
      }
      return `<div class="iap-milestone-row state-${m.state}">
        <div class="min-w-0">
          <div class="text-[11px] font-black text-amber-950 leading-tight">${m.label}</div>
          <div class="text-[10px] font-extrabold text-amber-800 leading-tight mt-0.5">${rewardTxt}</div>
        </div>
        ${btnHtml}
      </div>`;
    }).join('');
    msList.querySelectorAll('[data-claim-ms]').forEach(btn => {
      btn.addEventListener('click', () => claimStarterMilestone(btn.dataset.claimMs));
    });
  }
  updateIapBadge(currentUser);
}

function openIapStoreModal() {
  const modal = document.getElementById('iapStoreModal');
  if (!modal || !currentUser) return;
  renderIapStoreModal();
  modal.classList.remove('hidden');
}

function closeIapStoreModal() {
  const modal = document.getElementById('iapStoreModal');
  if (modal) modal.classList.add('hidden');
}

(function bindIapModalEvents() {
  const openBtn = document.getElementById('openIapBtn');
  if (openBtn) openBtn.addEventListener('click', openIapStoreModal);
  const closeBtn = document.getElementById('closeIapStoreModalBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeIapStoreModal);
  const modal = document.getElementById('iapStoreModal');
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) closeIapStoreModal(); });
  }
  const buyAdBtn = document.getElementById('btnBuyAdFree');
  if (buyAdBtn) buyAdBtn.addEventListener('click', () => window.IAPBridge.purchaseProduct('ad_free_pass'));
  const buyStBtn = document.getElementById('btnBuyStarter');
  if (buyStBtn) buyStBtn.addEventListener('click', () => window.IAPBridge.purchaseProduct('starter_pack'));
  const restoreBtn = document.getElementById('btnRestoreIap');
  if (restoreBtn) restoreBtn.addEventListener('click', () => window.IAPBridge.restorePurchases());
  const qaResetBtn = document.getElementById('btnQaResetIap');
  if (qaResetBtn) qaResetBtn.addEventListener('click', () => {
    window.IAPBridge.qaReset();
    if (typeof showToast === 'function') showToast('QA: 유료 상품 구매 상태 초기화 완료');
  });
})();
