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
  BOSS_HIT_BONUS_SEC: 2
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
