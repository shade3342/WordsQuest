
// RC32: Preserve English proper noun capitalization (days, months, I, countries/languages, DB-capitalized entries)
const PROPER_NOUN_MAP = {
  monday:'Monday', tuesday:'Tuesday', wednesday:'Wednesday', thursday:'Thursday',
  friday:'Friday', saturday:'Saturday', sunday:'Sunday',
  january:'January', february:'February', march:'March', april:'April', may:'May',
  june:'June', july:'July', august:'August', september:'September', october:'October',
  november:'November', december:'December',
  korea:'Korea', korean:'Korean', english:'English', america:'America', american:'American',
  china:'China', chinese:'Chinese', japan:'Japan', japanese:'Japanese',
  france:'France', french:'French', spain:'Spain', spanish:'Spanish',
  germany:'Germany', german:'Germany', christmas:'Christmas', halloween:'Halloween'
};
function formatDisplayEnglish(str) {
  if (!str) return '';
  return String(str).replace(/\b([A-Za-z]+(?:'[A-Za-z]+)?)\b/g, (tok) => {
    const low = tok.toLowerCase();
    if (PROPER_NOUN_MAP[low]) return PROPER_NOUN_MAP[low];
    if (low === 'i' || /^i'(m|ll|ve|d)$/.test(low)) return 'I' + tok.slice(1).toLowerCase();
    return tok;
  });
}


function uiIcon(name, cls = '') {
  return `<img src="./assets/ui/ic_${name}.webp?v=rc32" alt="" class="ui-ic ${cls}" aria-hidden="true">`;
}
function normalizeEnDisplay(str) {
  if (!str || typeof str !== 'string') return str;
  const keepUpper = new Set(['I', 'TV', 'OK', 'PC', 'ID', 'AI', 'DNA', 'UFO', 'SNS', 'GPS', 'CEO', 'VIP', 'USA', 'UK', 'UN', 'EU', 'AM', 'PM', 'CD', 'DJ']);
  return str.replace(/\b[A-Z]{2,}\b/g, (m) => keepUpper.has(m) ? m : m.toLowerCase());
}

// === RC13 Battle Helpers: Hero Lock, Dynamic Scale & Boss Top HP Bar ===
const SMALL_MONSTERS = new Set(['slime', 'king_slime', 'mushroom_imp', 'hornet_wasp', 'crystal_bat', 'scarab_beetle', 'fire_imp', 'lava_salamander', 'void_stalker']);
const MON_VIS_RATIO = {
  dragon: 1.0, goblin: 1.0, golem: 1.0, slime: 0.88, king_slime: 0.871,
  forest_wolf: 0.65, boar_warrior: 0.704, scarab_beetle: 0.579,
  lava_salamander: 0.438, void_stalker: 0.458, astral_behemoth: 0.662, infernal_cerberus: 0.70
};
const MON_BOTTOM_PAD = {
  dragon: 0.0, goblin: 0.0, golem: 0.0,
  forest_wolf: 0.142, slime: 0.058, king_slime: 0.058
};

function getBattleHeroClass() {
  if (typeof battle !== 'undefined' && battle && battle.heroClass && HERO_META[battle.heroClass]) {
    return battle.heroClass;
  }
  return getActiveHeroClass();
}

function getHeroDrawSize(hc, H) {
  // Knight & Ranger visual height = 52% of battleH (50~54%); Mage (w/ tall hat) = 57% of battleH (56~58%)
  if (hc === 'mage') return Math.round((H * 0.57) / 0.754);
  return Math.round((H * 0.52) / 0.75);
}

function getMonsterDrawSize(monKey, isBossUnit, isDoubleUnit, H) {
  const visRatio = MON_VIS_RATIO[monKey] || 0.88;
  let targetFrac;
  if (isBossUnit) {
    targetFrac = (monKey === 'dragon' || monKey === 'seraphim_guardian' || monKey === 'abyssal_sovereign') ? 0.85 : 0.82;
  } else if (isDoubleUnit) {
    targetFrac = SMALL_MONSTERS.has(monKey) ? 0.34 : 0.42;
  } else {
    targetFrac = SMALL_MONSTERS.has(monKey) ? 0.345 : 0.47;
  }
  return Math.round((H * targetFrac) / visRatio);
}

function getTargetHitX(b, W, H) {
  if (!b) return Math.round(W * 0.74);
  const monKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
  const sz = getMonsterDrawSize(monKey, !!b.isBoss, !!b.isDouble, H);
  if (b.isBoss) {
    return Math.round(Math.min(b.enemyX - sz * 0.14, W * 0.74));
  }
  return Math.round(b.enemyX - sz * 0.06);
}

function updateBossTopHpBar(b) {
  const wrap = document.getElementById('bossTopHpBar');
  if (!wrap) return;
  const show = !!(b && b.isBoss && !b.enemyDeath && b.enemies && b.enemies[0]);
  wrap.classList.toggle('hidden', !show);
  if (!show) return;
  const unit = b.enemies[0];
  const cur = Math.max(0, Math.round(unit.currentHp));
  const max = Math.max(1, Math.round(unit.maxHp));
  const wHp = Math.max(cur, Math.round(unit.whiteHp != null ? unit.whiteHp : cur));
  const nameEl = document.getElementById('bossTopName');
  const valEl = document.getElementById('bossTopVal');
  const fillEl = document.getElementById('bossTopFill');
  const whiteEl = document.getElementById('bossTopWhite');
  if (nameEl) nameEl.innerHTML = `${uiIcon('crown', 'ui-ic-sm')} ${b.st.bossName || 'BOSS'}`;
  if (valEl) valEl.textContent = `${cur.toLocaleString()} / ${max.toLocaleString()}`;
  if (fillEl) fillEl.style.width = `${Math.max(0, Math.min(100, (cur / max) * 100))}%`;
  if (whiteEl) whiteEl.style.width = `${Math.max(0, Math.min(100, (wHp / max) * 100))}%`;
}

// === js/battle-engine.js ===
// 웨이브 진행·영단어 문제 출제·전투 판정·스테이지 클리어
function _normWordKey(w) {
  return String(w || '').trim().toLowerCase();
}
function _normMeaningKey(m) {
  return String(m || '').split('/')[0].trim().toLowerCase();
}
function getUniqueVocabForLevel(lv) {
  const raw = (VOCAB[String(lv)] || VOCAB['1'] || []);
  const seen = new Set();
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || !item[0]) continue;
    const k = _normWordKey(item[0]);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}
function isStageInStrictNoRepeatPhase(lv) {
  if (!currentUser) return false;
  const req = (typeof getRequiredClearsForNextStage === 'function') ? getRequiredClearsForNextStage(lv) : 1;
  const cur = (typeof getStageClearCount === 'function') ? getStageClearCount(currentUser, lv) : 0;
  return cur < req;
}
function _buildMasteryPriorityPool(stageKey, uniqueRaw) {
  if (!currentUser) return shuffle(uniqueRaw);
  const sk = String(stageKey);
  const masteredArr = (currentUser.vocab_mastery && Array.isArray(currentUser.vocab_mastery[sk]))
    ? currentUser.vocab_mastery[sk] : [];
  const masteredSet = new Set(masteredArr);
  const wrongSet = new Set((currentUser.wrong_words || []).map(w => _normWordKey(w.word)));

  // Priority order: (1) Wrong/unrecovered -> (2) Unmastered -> (3) Already mastered
  const wrongBucket = [];
  const unmasteredBucket = [];
  const masteredBucket = [];
  uniqueRaw.forEach((item, idx) => {
    const k = _normWordKey(item[0]);
    const isMastered = masteredSet.has(idx);
    if (wrongSet.has(k) && !isMastered) wrongBucket.push(item);
    else if (!isMastered) unmasteredBucket.push(item);
    else masteredBucket.push(item);
  });
  return [...shuffle(wrongBucket), ...shuffle(unmasteredBucket), ...shuffle(masteredBucket)];
}

function buildPriorityVocabPool(lv) {
  const uniqueRaw = (typeof getStageVocabList === 'function') ? getStageVocabList(String(lv)) : getUniqueVocabForLevel(lv);
  return _buildMasteryPriorityPool(String(lv), uniqueRaw);
}

function buildPriorityIdiomPool(idiomId) {
  const uniqueRaw = (typeof getStageVocabList === 'function') ? getStageVocabList(String(idiomId)) : ((IDIOMS && IDIOMS[idiomId]) || []);
  return _buildMasteryPriorityPool(String(idiomId), uniqueRaw);
}

function startStage(lv) {
  if (typeof dismissToast === 'function') dismissToast();
  const st = STAGES.find(s => s.lv === lv);
  const pool = buildPriorityVocabPool(lv);
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'normal',
    heroClass: _lockedHc,
    st,
    pool,
    wordIdx: 0,
    runUsedWords: new Set(),
    newlyMasteredSet: new Set(),
    wave: 1,
    maxWaves: 6, // waves 1-5 normal/double + potion, wave 6 boss
    playerStats: getCurrentHeroStats(lv),
    hp: getCurrentHeroStats(lv).maxHp,
    maxHp: getCurrentHeroStats(lv).maxHp,
    ult: 0,
    bossHp: st.bossHp || 250,
    bossMaxHp: st.bossHp || 250,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 600,
    enemyShake: 0,
    phase: 'approach', // approach | fight | resolving | end
    timer: st.time,
    maxTimer: st.time,
    isDouble: false,
    isBoss: false,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    bgVfxList: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  (st.monPool || []).forEach(mk => ensureMonLoaded(mk));
  if (typeof closeAttendanceModal === 'function') closeAttendanceModal();
  showView('battle');
  startStageBGM(lv);
  setupWave();
  startGameLoopIfNeeded();
}

function setupWave() {
  const b = battle;
  if (typeof updateHUD === 'function') updateHUD();
  b.isBoss = (b.mode === 'revenge') ? true : (b.wave === b.maxWaves);
  b.isDouble = (b.mode === 'normal' && !b.isBoss && (b.wave === 3 || b.wave === 5));
  b.hasPotion = (b.wave === 4);
  b.heroAnim = (b.wave === 1 || b.wave === 4) ? 'walk' : 'run';
  b.heroFrame = 0;
  b.heroAccum = 0;
  b.vfx = null;
  b.enemyX = 880;
  b.baseHeroX = 245;
  b.targetEnemyX = b.isBoss ? 560 : 575;
  b.enemyDeath = null;
  b.meleeDash = null;
  b.potionFly = null;
  b.healGlow = 0;
  b.heroX = b.baseHeroX;
  b.phase = 'approach';
  b.playerStats = getCurrentHeroStats(b.st.lv);
  if (b.isBoss) {
    const bhp = b.st.bossHp || 250;
    b.bossHp = bhp;
    b.bossMaxHp = bhp;
    b.enemies = [{ currentHp: bhp, maxHp: bhp, whiteHp: bhp }];
  } else if (b.isDouble) {
    const dhp = b.st.doubleMobEachHp || Math.round((b.st.normalMobHp || 50) * 0.9);
    b.enemies = [
      { currentHp: dhp, maxHp: dhp, whiteHp: dhp },
      { currentHp: dhp, maxHp: dhp, whiteHp: dhp }
    ];
  } else {
    const mhp = b.st.normalMobHp || 50;
    b.enemies = [{ currentHp: mhp, maxHp: mhp, whiteHp: mhp }];
  }
  clearWrongFeedbackBar();
  const cg = document.getElementById('choicesGrid');
  if (cg) cg.classList.remove('quiz-clearing');
  const bcm = document.getElementById('bossClearedMsg');
  if (bcm) bcm.classList.add('hidden');
  const _shortGrade = b.mode === 'idiom' ? (b.st.shortLabel || b.st.id) : b.mode === 'revenge' ? '복수전' : b.st.name.split('·')[0].trim().replace('초등 ', '초').replace('중학교 ', '중').replace('중등 ', '중').replace('고등 ', '고').replace('학년', '');
  document.getElementById('battleLevelTag').innerHTML = b.mode === 'idiom' ? `${_shortGrade}` : b.mode === 'revenge' ? `${uiIcon('sword', 'ui-ic-xs')} 복수전` : getShortGradeLabel(b.st.lv);
  const _bwt = document.getElementById('battleWaveText'); if (_bwt) _bwt.remove();
  const _bhw = document.getElementById('bossHpWrap'); if (_bhw) _bhw.classList.toggle('hidden', !b.isBoss);
  // RC30: Sync maxTimer & timer badge IMMEDIATELY on wave entry (fixes Lv.12 65.0s timer!)
  if (b.isBoss) {
    b.maxTimer = b.st.bossTime || 60;
    if (!b.bossTimerStarted) {
      b.timer = b.maxTimer;
      b.bossTimerStarted = true;
    }
  } else if (b.isDouble) {
    b.maxTimer = b.st.doubleTime || (b.st.time + 5);
    b.timer = b.maxTimer;
  } else {
    b.maxTimer = b.st.time || 20;
    b.timer = b.maxTimer;
  }
  const _tbInit = document.getElementById('timerBarFill');
  const _tsInit = document.getElementById('timerSecBadge');
  if (_tbInit) { _tbInit.style.width = '100%'; _tbInit.style.backgroundColor = '#22c55e'; }
  if (_tsInit) _tsInit.textContent = Math.max(0, b.timer).toFixed(1) + 's';
  // RC30: Defer question reveal until entrance walk-in settles in fight phase
  b._questionPending = true;
  b.currentQ = null;
  const _qpWait = document.getElementById('questionPrompt');
  if (_qpWait) _qpWait.innerHTML = `<span class="text-amber-900/75 text-sm font-black">${b.isBoss ? '거대 보스 출현 중...' : '몬스터 출현 중...'}</span>`;
  const _cgWait = document.getElementById('choicesGrid');
  if (_cgWait) _cgWait.innerHTML = '';
  updateBattleHUD();
}

function nextQuestionDirection(b) {
  if (!b.dirQueue || !b.dirQueue.length) {
    b.dirQueue = shuffle(['en2kr', 'kr2en']);
  }
  const dir = b.dirQueue.pop();
  if (!b.dirCounts) b.dirCounts = { en2kr: 0, kr2en: 0 };
  b.dirCounts[dir] = (b.dirCounts[dir] || 0) + 1;
  return dir;
}

function updateTtsHintButton() {
  const btn = document.getElementById('btn-tts-inline');
  if (!btn || !battle || !battle.currentQ) return;
  const q = battle.currentQ;
  btn.classList.remove('is-hint-mode', 'is-hint-empty', 'is-hint-unlocked', 'is-hint-unlimited');
  if (q.direction === 'en2kr') {
    btn.disabled = false;
    btn.innerHTML = `${uiIcon('sound', 'ui-ic-sm')}<span>발음</span>`;
    btn.setAttribute('aria-label', '영단어 발음 무료 듣기');
    btn.title = '원어민 발음 무료 듣기';
  } else if (q.hintUnlocked) {
    btn.disabled = false;
    btn.classList.add('is-hint-unlocked');
    btn.innerHTML = `${uiIcon('sound', 'ui-ic-sm')}<span>다시 듣기</span>`;
    btn.setAttribute('aria-label', '힌트 발음 무료 다시 듣기');
    btn.title = '이미 열린 힌트 무료 다시 듣기';
  } else if (typeof isAdFreePassActive === 'function' && isAdFreePassActive(currentUser)) {
    btn.disabled = false;
    btn.classList.add('is-hint-mode', 'is-hint-unlimited');
    btn.innerHTML = `${uiIcon('hint', 'ui-ic-sm')}<span>힌트 ∞</span>`;
    btn.setAttribute('aria-label', '발음 힌트 무제한 사용 (광고 제거 영구권)');
    btn.title = '발음 힌트 무제한 (차감 없음)';
  } else {
    const total = (typeof getTotalHints === 'function') ? getTotalHints(currentUser) : 30;
    btn.classList.add('is-hint-mode');
    if (total > 0) {
      btn.disabled = false;
      btn.innerHTML = `${uiIcon('hint', 'ui-ic-sm')}<span>힌트 ${total}</span>`;
      btn.setAttribute('aria-label', `발음 힌트 사용 (남은 힌트 ${total}회)`);
      btn.title = `발음 힌트 1회 사용 (남은 힌트 ${total}회)`;
    } else {
      btn.disabled = true;
      btn.classList.add('is-hint-empty');
      btn.innerHTML = `${uiIcon('hint', 'ui-ic-sm')}<span>힌트 0</span>`;
      btn.setAttribute('aria-label', '보유 힌트 없음 · 클리어 광고로 +20 충전');
      btn.title = '클리어 광고로 +20 충전';
    }
  }
}

function buildQuestion() {
  const b = battle;
  if (typeof cancelTts === 'function') cancelTts();
  if (!b.runUsedWords) b.runUsedWords = new Set();

  const fullStageVocab = (b.mode === 'normal')
    ? getUniqueVocabForLevel(b.st.lv || 1)
    : (b.pool || []).slice();

  const pick = (excludeWordKey = null) => {
    const isAllowed = (item) => {
      if (!item || !item[0]) return false;
      const k = _normWordKey(item[0]);
      if (!k) return false;
      if (excludeWordKey && k === excludeWordKey) return false;
      return !b.runUsedWords.has(k);
    };

    // Advance through current b.pool skipping any already used in this run
    while (b.wordIdx < b.pool.length && !isAllowed(b.pool[b.wordIdx])) {
      b.wordIdx++;
    }

    // If current pool ran out during this run, refill smartly without repeating words in this run
    if (b.wordIdx >= b.pool.length) {
      let fresh = fullStageVocab.filter(isAllowed);
      if (fresh.length === 0) {
        // Every unique word in the entire stage has been asked in this single run — reset run tracker
        b.runUsedWords.clear();
        if (b.mode === 'normal' && currentUser && currentUser.seen_words_by_stage) {
          currentUser.seen_words_by_stage[String(b.st.lv || 1)] = [];
        }
        fresh = fullStageVocab.filter(item => {
          const k = _normWordKey(item[0]);
          return k && (!excludeWordKey || k !== excludeWordKey);
        });
      }
      let reshuffled = shuffle(fresh.length ? fresh : b.pool);
      if (reshuffled.length > 1 && _normWordKey(reshuffled[0][0]) === _normWordKey(b.lastWord)) {
        [reshuffled[0], reshuffled[1]] = [reshuffled[1], reshuffled[0]];
      }
      b.pool = reshuffled;
      b.wordIdx = 0;
    }

    const w = b.pool[b.wordIdx++];
    const wk = _normWordKey(w[0]);
    b.lastWord = w[0];
    if (wk) b.runUsedWords.add(wk);

    if (b.mode === 'normal' && currentUser) {
      if (!currentUser.seen_words_by_stage || typeof currentUser.seen_words_by_stage !== 'object') {
        currentUser.seen_words_by_stage = {};
      }
      const sk = String(b.st.lv || 1);
      if (!Array.isArray(currentUser.seen_words_by_stage[sk])) currentUser.seen_words_by_stage[sk] = [];
      if (wk && !currentUser.seen_words_by_stage[sk].includes(wk)) {
        currentUser.seen_words_by_stage[sk].push(wk);
        // Immediately persist seen_words_by_stage to localStorage so retries never forget seen words
        try {
          const dbNow = getUsersDB();
          dbNow[currentUser.user_id] = currentUser;
          saveUsersDB(dbNow);
        } catch (_) {}
      }
    }
    return w;
  };

  const dir = nextQuestionDirection(b);

  if (b.isDouble) {
    const w1 = pick();
    const w1Key = _normWordKey(w1[0]);
    const w2 = pick(w1Key);
    const w2Key = _normWordKey(w2[0]);
    const w1Mean = _normMeaningKey(w1[1]);
    const w2Mean = _normMeaningKey(w2[1]);
    const k1 = w1[1].split('/')[0].trim();
    const k2 = w2[1].split('/')[0].trim();
    const distractorBase = fullStageVocab.length >= 6 ? fullStageVocab : b.pool;
    const others = shuffle(distractorBase.filter(x => {
      const k = _normWordKey(x[0]);
      const m = _normMeaningKey(x[1]);
      return k && k !== w1Key && k !== w2Key && m !== w1Mean && m !== w2Mean;
    }));
    const enFallbacks = ['sun', 'cup', 'dog', 'pen', 'map', 'hat', 'box', 'key'].filter(f => f !== w1Key && f !== w2Key);
    const krFallbacks = ['태양', '컵', '강아지', '펜', '지도', '모자', '상자', '열쇠'].filter(f => f !== k1 && f !== k2);

    let opts, promptTxt, promptParts;
    if (dir === 'en2kr') {
      const pickDKr = (idx) => (others[idx] ? others[idx][1].split('/')[0].trim() : krFallbacks[idx % krFallbacks.length]);
      const d0 = pickDKr(0), d1 = pickDKr(1), d2 = pickDKr(2), d3 = pickDKr(3);
      const correctTxt = `${k1} / ${k2}`;
      const candSet = new Set([_normMeaningKey(correctTxt)]);
      const rawOpts = [{ text: correctTxt, ok: true }];
      const candidates = [
        `${k1} / ${d0}`, `${d1} / ${k2}`, `${d2} / ${d3}`,
        `${d0} / ${d2}`, `${d1} / ${d3}`, `${d0} / ${d1}`, `${d2} / ${d0}`
      ];
      for (const c of candidates) {
        if (rawOpts.length >= 4) break;
        const ck = _normMeaningKey(c);
        if (!candSet.has(ck)) { candSet.add(ck); rawOpts.push({ text: c, ok: false }); }
      }
      opts = shuffle(rawOpts);
      promptTxt = `${w1[0]} / ${w2[0]}`;
      promptParts = [w1[0], w2[0]];
    } else {
      const pickDEn = (idx) => (others[idx] ? others[idx][0] : enFallbacks[idx % enFallbacks.length]);
      const d0 = pickDEn(0), d1 = pickDEn(1), d2 = pickDEn(2), d3 = pickDEn(3);
      const correctTxt = `${w1[0]} / ${w2[0]}`;
      const candSet = new Set([_normWordKey(correctTxt)]);
      const rawOpts = [{ text: correctTxt, ok: true }];
      const candidates = [
        `${w1[0]} / ${d0}`, `${d1} / ${w2[0]}`, `${d2} / ${d3}`,
        `${d0} / ${d2}`, `${d1} / ${d3}`, `${d0} / ${d1}`, `${d2} / ${d0}`
      ];
      for (const c of candidates) {
        if (rawOpts.length >= 4) break;
        const ck = _normWordKey(c);
        if (!candSet.has(ck)) { candSet.add(ck); rawOpts.push({ text: c, ok: false }); }
      }
      opts = shuffle(rawOpts);
      promptTxt = `${k1} / ${k2}`;
      promptParts = [k1, k2];
    }

    b.currentQ = {
      direction: dir,
      hintUsed: false,
      hintUnlocked: false,
      prompt: promptTxt,
      promptParts,
      speak: `${w1[0]}, ${w2[0]}`,
      opts,
      word: w1[0],
      meaning: k1,
      word2: w2[0],
      meaning2: k2
    };
    b.maxTimer = b.st.doubleTime || (b.st.time + 5);
  } else {
    const w = pick();
    const ansKey = _normWordKey(w[0]);
    const ansMean = _normMeaningKey(w[1]);
    const isIdiomQ = (b.mode === 'idiom') || (b.mode === 'revenge' && (w[2] === 'idiom' || (w[0] || '').includes(' ')));
    let dSource = (b.mode === 'normal') ? fullStageVocab : b.pool;
    if (b.mode === 'revenge') {
      if (isIdiomQ) {
        dSource = [].concat(IDIOMS.ID4 || [], IDIOMS.ID5 || [], IDIOMS.ID6 || [], IDIOMS.ID7 || [], IDIOMS.ID8 || [], IDIOMS.ID9 || [], IDIOMS.ID10 || [], IDIOMS.ID11 || [], IDIOMS.ID12 || []);
      } else {
        const lvKey = String(Math.max(1, Math.min(12, b.st.lv || 1)));
        dSource = getUniqueVocabForLevel(lvKey).filter(x => !x[0].includes(' '));
      }
    }
    // Always guarantee enough distractors even if pool is tiny
    if (!isIdiomQ && dSource.length < 8) {
      dSource = dSource.concat(getUniqueVocabForLevel(b.st.lv || 1));
    }
    const firstChar = ansKey.charAt(0);
    const cands = shuffle(dSource.filter(x => {
      const k = _normWordKey(x[0]);
      const m = _normMeaningKey(x[1]);
      return k && k !== ansKey && m !== ansMean && (isIdiomQ ? true : !x[0].includes(' '));
    }));
    const diffStart = cands.filter(x => _normWordKey(x[0]).charAt(0) !== firstChar);
    const distractors = [];
    const usedWordKeys = new Set([ansKey]);
    const usedMeanKeys = new Set([ansMean]);
    const tryAdd = (arr) => {
      for (const d of arr) {
        if (distractors.length >= 3) break;
        const dk = _normWordKey(d[0]);
        const dm = _normMeaningKey(d[1]);
        if (!dk || usedWordKeys.has(dk) || (dm && usedMeanKeys.has(dm))) continue;
        usedWordKeys.add(dk);
        if (dm) usedMeanKeys.add(dm);
        distractors.push(d);
      }
    };
    tryAdd(diffStart.length >= 3 ? diffStart : cands);
    tryAdd(cands);
    // Ultimate safety fallback from Lv.1 if somehow < 3 distractors
    if (distractors.length < 3 && !isIdiomQ) {
      tryAdd(shuffle(getUniqueVocabForLevel(1)));
    }
    const opts = shuffle(
      dir === 'en2kr'
        ? [{ text: w[1], ok: true }, ...distractors.map(d => ({ text: d[1], ok: false }))]
        : [{ text: normalizeEnDisplay(w[0]), ok: true }, ...distractors.map(d => ({ text: normalizeEnDisplay(d[0]), ok: false }))]
    );
    b.currentQ = {
      direction: dir,
      hintUsed: false,
      hintUnlocked: false,
      prompt: dir === 'en2kr' ? normalizeEnDisplay(w[0]) : w[1],
      speak: w[0],
      opts,
      word: w[0],
      meaning: w[1],
      qType: isIdiomQ ? 'idiom' : 'word'
    };
    if (b.isBoss) {
      b.maxTimer = b.st.bossTime || 60;
      if (!b.bossTimerStarted) {
        b.timer = b.maxTimer;
        b.bossTimerStarted = true;
      }
    } else {
      b.maxTimer = b.st.time;
      b.timer = b.maxTimer;
    }
  }
  if (b.isDouble) b.timer = b.maxTimer;
  b.qStartTime = Date.now();

  document.getElementById('battleBanner').classList.add('hidden');
  /* v50: enemyTypeBadge removed */
  const qpEl = document.getElementById('questionPrompt');
  qpEl.classList.remove('prompt-text-mid', 'prompt-text-long');
  const pLen = (b.currentQ.prompt || '').length;
  if (pLen >= 22) qpEl.classList.add('prompt-text-long');
  else if (pLen >= 14) qpEl.classList.add('prompt-text-mid');
  if (b.currentQ.promptParts) {
    qpEl.innerHTML = `<span class="wq-double-word">${b.currentQ.promptParts[0]}</span><span class="wq-double-plus">/</span><span class="wq-double-word">${b.currentQ.promptParts[1]}</span>`;
  } else {
    qpEl.textContent = b.currentQ.prompt;
  }
  updateTtsHintButton();
  // EN->KR: free auto-TTS 1x on question load when HUD sound is ON; KR->EN: never auto-play during solving
  if (b.currentQ.direction === 'en2kr' && (typeof bgmEnabled === 'undefined' || bgmEnabled)) {
    speakWord(b.currentQ.speak, { reason: 'en2kr_auto' });
  }
  clearWrongFeedbackBar();
  const cgEl = document.getElementById('choicesGrid');
  cgEl.classList.remove('quiz-clearing');
  cgEl.classList.add('choices-vertical');
  const bcmEl = document.getElementById('bossClearedMsg');
  if (bcmEl) bcmEl.classList.add('hidden');
  cgEl.innerHTML = b.currentQ.opts.map((o, idx) => {
    const len = (o.text || '').length;
    const lenCls = len >= 28 ? ' choice-text-xlong' : len >= 20 ? ' choice-text-long' : len >= 13 ? ' choice-text-mid' : '';
    return `<button data-idx="${idx}" class="choice-btn f-btn-sky font-black transition${lenCls}">${o.text}</button>`;
  }).join('');
}

function updateBattleHUD() {
  const b = battle;
  if (!b) return;
  const hpWrap = document.getElementById('playerHpWrap');
  const hpFill = document.getElementById('playerHpFill');
  const hpTxt = document.getElementById('playerHpText');
  if (hpFill && hpTxt) {
    const curHp = Math.max(0, Math.round(b.hp));
    const maxHp = Math.max(1, Math.round(b.maxHp));
    const ratio = curHp / maxHp;
    hpFill.style.width = `${Math.max(0, Math.min(100, ratio * 100))}%`;
    hpFill.className = 'player-hp-fill ' + (ratio > 0.5 ? 'hp-high' : ratio >= 0.25 ? 'hp-mid' : 'hp-low');
    if (hpWrap) hpWrap.classList.toggle('hp-danger', ratio < 0.25 && curHp > 0);
    hpTxt.textContent = `${curHp.toLocaleString()} / ${maxHp.toLocaleString()}`;
  }
  // v64: Genshin (Skirk) Style Character Ultimate Emblem + Liquid Energy Fill (0% / 50% / 100%, ZERO text!)
  const wfBar = document.getElementById('wrongFeedbackBar');
  const showingWrong = wfBar && !wfBar.classList.contains('hidden');
  const tBar = document.getElementById('thumbActionBar');
  if (tBar) tBar.classList.toggle('hidden', !showingWrong);

  const cBtn = document.getElementById('btn-ult-charge');
  const skImg = document.getElementById('ultSkillIcon');
  updateBossTopHpBar(b);
  if (cBtn) {
    const hc = getBattleHeroClass();
    const skSrc = (window.UI_PACK && window.UI_PACK[`ult_skill_${hc}.png`]) || `./assets/ui/ult_skill_${hc}.png?v=rc13`;
    if (skImg && skImg.dataset.hero !== hc) { skImg.src = skSrc; skImg.dataset.hero = hc; }

    const ch = Math.max(0, Math.min(2, b.ult || 0));
    const pct = Math.round((ch / 2) * 100);
    const isReady = ch >= 2;
    cBtn.dataset.hero = hc;
    cBtn.dataset.charge = String(ch);
    cBtn.dataset.pct = String(pct);
    cBtn.classList.toggle('is-ready', isReady);
    cBtn.disabled = !isReady || b.phase !== 'fight';
  }
}

function showBattleBanner(txt, ms = 1100) {
  const el = document.getElementById('battleBanner');
  el.textContent = txt;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), ms);
}

function getHeroAnimFps(hMeta, anim) {
  return (hMeta.animFps && hMeta.animFps[anim]) || hMeta.fps || 10;
}

const ONE_SHOT_ANIMS = new Set(['attack1', 'attack2', 'ultimate', 'hurt', 'death', 'victory', 'heal']);

function triggerHeroAction(anim, isUlt = false) {
  const b = battle;
  b.phase = 'resolving';
  const activeHc = getBattleHeroClass();
  const hMeta = HERO_META[activeHc] || HERO_META.knight;
  const frames = (hMeta.frames && hMeta.frames[anim]) || 8;
  const fps = getHeroAnimFps(hMeta, anim);
  const strikeMs = Math.round((frames / fps) * 1000);

  const spawnEnemyDeath = (isBossKill, labelText) => {
    const cnt = isBossKill ? 42 : 24;
    const parts = [];
    const palette = isBossKill ? ['#facc15', '#fb7185', '#f97316', '#ffffff'] : ['#facc15', '#34d399', '#fb923c', '#ffffff'];
    for (let i = 0; i < cnt; i++) {
      const ang = (Math.PI * 2 * i) / cnt + (Math.random() - 0.5) * 0.4;
      const spd = (isBossKill ? 120 : 85) + Math.random() * (isBossKill ? 210 : 140);
      parts.push({
        x: b.enemyX + (Math.random() - 0.5) * (isBossKill ? 90 : 45),
        y: 384 - (isBossKill ? 150 : 90) + (Math.random() - 0.5) * 50,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 90,
        r: (isBossKill ? 5 : 3.5) + Math.random() * 5,
        col: palette[i % palette.length]
      });
    }
    b.enemyDeath = {
      t: 0,
      dur: isBossKill ? 1.35 : 0.95,
      isBoss: isBossKill,
      label: labelText,
      particles: parts
    };
    playTone(isBossKill ? 220 : 300, 0.28, 'sawtooth');
  };

  const finishDamageResolution = (dmg, isCritHit = false, isUltHit = false) => {
    if (!battle) return;
    b.vfx = null;
    const _blk = b._lastDefBlocked || 0;
    const _defNote = _blk > 0 ? ` (적 방어 -${_blk})` : '';
    const dmgLabel = isUltHit ? `-${dmg.toLocaleString()} 궁극기!${_defNote}` : isCritHit ? `-${dmg.toLocaleString()} CRIT!${_defNote}` : `-${dmg.toLocaleString()}${_defNote}`;
    const dmgColor = isUltHit ? '#facc15' : isCritHit ? '#fb923c' : '#ffffff';
    const _cW = gCanvas ? (gCanvas._logicalW || gCanvas.width || 530) : 530;
    const _cH = gCanvas ? (gCanvas._logicalH || gCanvas.height || 440) : 440;
    const _gY = Math.round(_cH * 0.90);
    const _hitX = getTargetHitX(b, _cW, _cH);
    const _hitY = b.isBoss ? Math.round(_gY - _cH * 0.48) : Math.round(_gY - _cH * 0.42);
    spawnFloatingText(dmgLabel, _hitX, _hitY, dmgColor);

    // Apply damage to individual enemies
    if (Array.isArray(b.enemies) && b.enemies.length) {
      b.enemies.forEach(en => {
        if (en.currentHp > 0) en.currentHp = Math.max(0, en.currentHp - dmg);
      });
    }

    if (b.isBoss) {
      b.bossHp = b.enemies[0] ? b.enemies[0].currentHp : Math.max(0, b.bossHp - dmg);
      // Boss hit bonus time (+2s) to prevent unfair timeout with lower-tier weapon!
      const bonusSec = COMBAT_FORMULAS.BOSS_HIT_BONUS_SEC || 2;
      b.timer = Math.min(b.maxTimer, b.timer + bonusSec);
      spawnFloatingText(`+${bonusSec}s`, Math.min(_hitX + 32, _cW - 44), Math.max(76, _hitY - 34), '#38bdf8');
      updateBattleHUD();
      if (b.bossHp <= 0) {
        const cg = document.getElementById('choicesGrid');
        if (cg) {
          cg.classList.add('quiz-clearing');
          cg.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
        }
        const bcm = document.getElementById('bossClearedMsg');
        if (bcm) bcm.classList.remove('hidden');
        spawnEnemyDeath(true, 'BOSS SLAIN!');
        setTimeout(() => { if (battle) stageClear(); }, 1050);
      } else {
      // hit recoil already triggered on actual impact frame
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        // RC14 Non-Blocking Ultimate: 280ms (0.25~0.35s) immediate next question & input unlock while ult VFX/audio finishes asynchronously!
        const nextQDelay = isUltHit ? 280 : 520;
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, nextQDelay);
      }
    } else {
      const anyAlive = (b.enemies || []).some(en => en.currentHp > 0);
      if (anyAlive) {
        // Multi-hit survival loop: enemy survives with remaining HP -> new quiz in 0.6s!
      // hit recoil already triggered on actual impact frame
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        updateBattleHUD();
        const nextMobQDelay = isUltHit ? 280 : 520;
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, nextMobQDelay);
        return;
      }
      const g = calcMonsterGold(b.st.lv, b.isDouble, isUltHit, b.isFever, b.lastWasCritical, b.mode === 'idiom');
      b.earnedGold += g;
      currentUser.gold += g;
      saveCurrentUser();
      updateHUD();
      spawnEnemyDeath(false, b.isDouble ? `⚔️ DOUBLE KILL! +${g}G` : `💥 DEFEAT! +${g}G`);
      setTimeout(() => {
        if (!battle) return;
        if (b.hasPotion) {
          b.potionFly = { t: 0, dur: 0.52, startX: b.enemyX + 75, startY: 404 - 72, absorbed: false, trail: [] };
          playTone(620, 0.14, 'sine');
          setTimeout(() => {
            if (!battle) return;
            b.potionFly = null;
            b.hasPotion = false;
            if (b.hp < b.maxHp) {
              const healAmt = Math.max(1, Math.round(b.maxHp * (COMBAT_FORMULAS.POTION_HEAL_RATIO || 0.35)));
              b.hp = Math.min(b.maxHp, b.hp + healAmt);
              showBattleBanner(`❤️ 루비 물약! +${healAmt.toLocaleString()} HP 회복!`, 950);
              spawnFloatingText(`+${healAmt.toLocaleString()} HP HEAL!`, b.heroX, 235, '#34d399');
            } else {
              const bonusG = COMBAT_FORMULAS.FULL_HP_POTION_BONUS_G || 50;
              b.earnedGold += bonusG;
              currentUser.gold += bonusG;
              saveCurrentUser();
              updateHUD();
              showBattleBanner(`❤️ 풀피 보너스! +${bonusG}G 획득!`, 950);
              spawnFloatingText(`FULL HP! +${bonusG}G`, b.heroX, 235, '#facc15');
            }
            b.heroAnim = 'heal';
            b.heroFrame = 0;
            b.heroAccum = 0;
            b.healGlow = 0.75;
            updateBattleHUD();
            playTone(880, 0.2, 'triangle');
            b.wave++;
            setTimeout(() => { if (battle) setupWave(); }, 750);
          }, 540);
        } else {
          b.wave++;
          setupWave();
        }
      }, isUltHit ? 350 : 650);
    }
  };

  if (anim === 'attack1' || anim === 'attack2' || anim === 'ultimate') {
    const _stats = b.playerStats || getCurrentHeroStats(b.st.lv);
    const _isCritHit = !isUlt && !!b.lastWasCritical;
    const _dmgInfo = calcPlayerDamageAgainstTarget(_stats, b.st, !!b.isBoss, _isCritHit, isUlt, !!b.isFever);
    const dmg = _dmgInfo.finalPlayerDmg;
    b._lastDefBlocked = _dmgInfo.defBlocked;

    if (activeHc === 'knight') {
      // KNIGHT MELEE DASH-STRIKE-RETURN (Swings EXACTLY ONCE right at synced torso Hit Anchor!)
      const _kW = gCanvas ? (gCanvas._logicalW || gCanvas.width || 530) : 530;
      const _kH = gCanvas ? (gCanvas._logicalH || gCanvas.height || 440) : 440;
      const _kDs = getHeroDrawSize('knight', _kH);
      const targetX = Math.max(b.baseHeroX + 40, getTargetHitX(b, _kW, _kH) - Math.round(_kDs * 0.44));
      b.heroAnim = 'run';
      b.heroFrame = 0;
      b.heroAccum = 0;
      b.meleeDash = {
        stage: 'dashIn',
        t: 0,
        dashInDur: 0.22,
        strikeDur: strikeMs / 1000,
        dashBackDur: 0.24,
        startX: b.heroX || b.baseHeroX,
        returnX: b.baseHeroX,
        targetX: targetX,
        strikeAnim: anim,
        isUlt: isUlt,
        hitDone: false,
        resolvedEarly: false,
        onImpact: isUlt ? () => finishDamageResolution(dmg, _isCritHit, true) : null,
        onDone: isUlt ? null : () => finishDamageResolution(dmg, _isCritHit, false)
      };
      return;
    }

    // ARCHER & MAGE (Ranged: Play attack/ultimate EXACTLY ONCE, then return to idle)
    b.heroAnim = anim;
    b.heroFrame = 0;
    b.heroAccum = 0;
    playHeroAudio(activeHc, isUlt ? 'v_ultimate' : 'v_attack', 0.9);
    playHeroAudio(activeHc, isUlt ? 's_ultimate' : 's_attack', 0.85);
    if (activeHc === 'archer' || activeHc === 'mage') {
      const vType = isUlt ? 'ultimate' : 'normal';
      const vFrames = (hMeta.vfxFrames && hMeta.vfxFrames[vType]) || (isUlt ? 16 : 12);
      // RC21: Exact bow-release frame sync for Archer (normal F8 / 12.5fps = 0.64s, ultimate F12 / 14.5fps = 0.83s)
      const archerReleaseDelay = isUlt ? (12 / fps) : (8 / fps);
      const vDelay = activeHc === 'mage' ? (isUlt ? 0.24 : 0.26) : archerReleaseDelay;
      const vFps = activeHc === 'mage' ? (isUlt ? 12.5 : 14.3) : (isUlt ? 22 : 22);
      const vObj = {
        hero: activeHc,
        type: vType,
        elapsed: 0,
        delay: vDelay,
        fps: vFps,
        frames: vFrames,
        hitTriggered: false
      };
      if (isUlt) {
        if (!Array.isArray(b.bgVfxList)) b.bgVfxList = [];
        b.bgVfxList.push(vObj);
      } else {
        b.vfx = vObj;
      }
    } else {
      b.enemyShake = 1.0;
    }
    // Return hero to idle right after single animation finishes so it NEVER loops!
    setTimeout(() => {
      if (battle && battle.heroAnim === anim) {
        battle.heroAnim = 'idle';
        battle.heroFrame = 0;
        battle.heroAccum = 0;
      }
    }, strikeMs);

    // RC21: Trigger damage hit right at projectile impact (AFTER archer arrow release + flight!)
    const totalMs = isUlt
      ? (activeHc === 'mage' ? 560 : Math.round(((12 / fps) + (7 / 22)) * 1000))
      : (activeHc === 'archer' ? Math.round(((8 / fps) + (7 / 22)) * 1000) : (strikeMs + 140));
    setTimeout(() => finishDamageResolution(dmg, _isCritHit, isUlt), totalMs);
  } else if (anim === 'hurt') {
    const _mKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const _isRangedMon = ['sphinx','dragon','lich','hydra','emperor'].includes(_mKey);
    b.enemyAttack = {
      t: 0,
      dur: 0.68,
      monKey: _mKey,
      startX: b.enemyX,
      targetX: (b.heroX || 215) + 95,
      isRanged: _isRangedMon,
      impactDone: false
    };
    playMonsterAttackSfx(_mKey);
    setTimeout(() => {
      if (!battle) return;
      b.heroAnim = 'hurt';
      b.heroFrame = 0;
      b.heroAccum = 0;
      b.heroHurtRecoil = 1.0;
      playHeroAudio(activeHc, 'v_hit', 0.9);
    }, 230);
    const _pStats = b.playerStats || getCurrentHeroStats(b.st.lv);
    const _rawAtk = b.isBoss ? (b.st.bossRawAtk || 45) : (b.st.mobRawAtk || 35);
    const _dmgInfo = calcEnemyCounterDamage(_rawAtk, _pStats.mitigation);
    b.hp = Math.max(0, b.hp - _dmgInfo.actual);
    b.noDamage = false;
    b.hitsTaken = (b.hitsTaken || 0) + 1;
    b.combo = 0;
    b.isFever = false;
    b.totalAnswers = (b.totalAnswers || 0) + 1;
    const _hitTxt = _dmgInfo.blocked > 0
      ? `-${_dmgInfo.actual.toLocaleString()} HP (방어 -${_dmgInfo.blocked.toLocaleString()})`
      : `-${_dmgInfo.actual.toLocaleString()} HP`;
    spawnFloatingText(_hitTxt, b.heroX, 232, '#fb7185');
    if (b.currentQ) {
      const _mStageKey = b.mode === 'idiom' ? String(b.st.id) : (b.mode === 'normal' ? String(b.st.lv) : null);
      if (_mStageKey && typeof unmarkWordMastered === 'function' && currentUser) {
        unmarkWordMastered(currentUser, _mStageKey, b.currentQ.word);
        if (b.newlyMasteredSet) b.newlyMasteredSet.delete(_normWordKey(b.currentQ.word));
        if (b.currentQ.word2) {
          unmarkWordMastered(currentUser, _mStageKey, b.currentQ.word2);
          if (b.newlyMasteredSet) b.newlyMasteredSet.delete(_normWordKey(b.currentQ.word2));
        }
      }
      recordWrongWord(b.currentQ.word, b.currentQ.meaning || b.currentQ.prompt, b.st.lv);
      if (b.currentQ.word2) recordWrongWord(b.currentQ.word2, b.currentQ.meaning2 || '', b.st.lv);
      const _engPair = b.currentQ.word2 ? `${b.currentQ.word} / ${b.currentQ.word2}` : b.currentQ.word;
      const _korPair = b.currentQ.meaning2 ? `${b.currentQ.meaning} / ${b.currentQ.meaning2}` : (b.currentQ.meaning || b.currentQ.prompt);
      showWrongReviewToast(_engPair, _korPair, b.currentQ.speak);
    }
    updateBattleHUD();
    // [Item 7] If fatal hit (HP <= 0), immediately fade out & lock quiz choices so stale answer is NEVER left exposed!
    if (b.hp <= 0) {
      const cg = document.getElementById('choicesGrid');
      if (cg) {
        cg.classList.add('quiz-clearing');
        cg.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
      }
    }
    setTimeout(() => {
      if (!battle) return;
      if (b.hp <= 0) {
        b.heroAnim = 'death';
        b.heroFrame = 0;
        playHeroAudio(activeHc, 'v_death', 0.95);
        b.heroAccum = 0;
        b.phase = 'end';
        showBattleBanner('💀 도전 실패! 다시 도전해 보세요', 1800);
        const dFrames = (hMeta.frames && hMeta.frames.death) || 10;
        const dMs = Math.max(1400, Math.round((dFrames / getHeroAnimFps(hMeta, 'death')) * 1000) + 400);
        setTimeout(() => { stopStageBGM(); if (battle) showBattleResultModal(false); }, dMs);
      } else {
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        b.heroAccum = 0;
        b.phase = 'fight';
        buildQuestion();
        if (b.timer <= 0.05) b.timer = b.isBoss ? (b.st.time || 15) : b.maxTimer;
        updateBattleHUD();
      }
    }, Math.max(strikeMs + 120, 1200));
  }
}

function stageClear() {
  const b = battle;
  if (!b || !currentUser) return;
  b.phase = 'end';
  b.heroAnim = 'victory';
  b.heroFrame = 0;
  const stats = getCurrentHeroStats(b.st.lv);
  const goldPct = (stats && stats.setBonus && stats.setBonus.goldPct) ? stats.setBonus.goldPct : 0;
  const baseBonus = b.mode === 'idiom' ? Math.round((b.st.reward || 1200) * 1.5) : b.mode === 'revenge' ? 200 : b.st.reward;
  const setGoldBonus = (b.mode === 'normal' || b.mode === 'idiom') ? Math.round(baseBonus * goldPct) : 0;
  const bonus = baseBonus + setGoldBonus;
  b.setGoldBonus = setGoldBonus;
  b.earnedGold = (b.earnedGold || 0) + bonus;
  currentUser.gold += bonus;
  let unlockNote = '';
  if (b.mode === 'normal') {
    if (!Array.isArray(currentUser.cleared_levels)) currentUser.cleared_levels = [];
    if (!currentUser.cleared_levels.includes(b.st.lv)) currentUser.cleared_levels.push(b.st.lv);
    if (!currentUser.stageClearCounts || typeof currentUser.stageClearCounts !== 'object') currentUser.stageClearCounts = {};
    const lvKey = String(b.st.lv);
    const nextCnt = (Number(currentUser.stageClearCounts[lvKey]) || 0) + 1;
    currentUser.stageClearCounts[lvKey] = nextCnt;
    // Progressive minimum clear unlock (1 clear = 1 count regardless of S/A/B rank; preserve already-unlocked higher levels)
    if (b.st.lv < 12) {
      const req = getRequiredClearsForNextStage(b.st.lv);
      if (nextCnt >= req && (currentUser.unlocked_level || 1) <= b.st.lv) {
        currentUser.unlocked_level = b.st.lv + 1;
        unlockNote = ` · 🔓 ${getShortGradeLabel(b.st.lv + 1)} 해금!`;
      } else if ((currentUser.unlocked_level || 1) <= b.st.lv) {
        unlockNote = ` · 다음 해금 ${nextCnt}/${req}회`;
      }
    }
  } else if (b.mode === 'idiom' && b.st && b.st.id) {
    if (!Array.isArray(currentUser.cleared_idioms)) currentUser.cleared_idioms = [];
    if (!currentUser.cleared_idioms.includes(b.st.id)) currentUser.cleared_idioms.push(b.st.id);
  }
  if (b.noDamage) unlockAchievement('no_damage');
  saveCurrentUser('stage_clear:Lv' + b.st.lv);
  updateHUD();
  stopStageBGM();
  playHeroAudio(getBattleHeroClass(), 'v_victory', 0.95);
  const setTxt = setGoldBonus > 0 ? ` (세트 +${setGoldBonus.toLocaleString()}G)` : '';
  showBattleBanner(`🏆 스테이지 클리어! +${bonus.toLocaleString()}G${setTxt}${unlockNote}`, 2000);
  setTimeout(() => {
    if (battle) showBattleResultModal(true);
  }, 1100);
}

// 30FPS Canvas Loop
const gCanvas = document.getElementById('gameCanvas');
const gCtx = gCanvas.getContext('2d');


// === js/battle-renderer.js ===
// 30FPS 캔버스 전투 렌더러 (동적 여백·몬스터 공격 모션·2D 그리드 영웅)

function gameLoop(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;

  if (battle) {
    const b = battle;
    const H = 440;
    const _dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const _cRect = gCanvas.getBoundingClientRect();
    let targetW = gCanvas._logicalW || 530;
    if (_cRect.width > 40 && _cRect.height > 40) {
      targetW = Math.max(440, Math.min(1100, Math.round(H * (_cRect.width / _cRect.height))));
    }
    const physW = Math.round(targetW * _dpr);
    const physH = Math.round(H * _dpr);
    if (Math.abs(gCanvas.width - physW) > 2 || gCanvas.height !== physH || gCanvas._logicalW !== targetW) {
      gCanvas.width = physW;
      gCanvas.height = physH;
      gCanvas._logicalW = targetW;
      gCanvas._logicalH = H;
    }
    gCtx.setTransform(_dpr, 0, 0, _dpr, 0, 0);
    const W = gCanvas._logicalW || targetW;
    const groundY = Math.round(H * 0.90); // 10% above bottom (spec: 8~12%)
    const _visW = W;
    const _visLeft = 0;
    const _visRight = W;
    const activeHc = getBattleHeroClass();
    const monKeyTop = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const _dynMobSz = getMonsterDrawSize(monKeyTop, false, false, H);
    const _dynDoubleSz = getMonsterDrawSize(monKeyTop, false, true, H);
    const _dynBossSz = getMonsterDrawSize(monKeyTop, true, false, H);
    // Hero X: 18~20% (19%) in Boss battle, 20~24% (22%) in Normal battle
    b.baseHeroX = Math.round(W * (b.isBoss ? 0.19 : 0.22));
    const _d1X = Math.round(W * 0.67);
    const _d2X = Math.round(W * 0.82);
    b.doubleX1 = _d1X;
    b.doubleX2 = _d2X;
    // Normal mob X: 74~78% (76%); Boss X: 82% allowing natural right-edge wing/tail bleed while keeping face & torso inside!
    b.targetEnemyX = b.isBoss
      ? Math.round(W * ((b.st && b.st.boss === 'eternal_chronos') ? 0.69 : 0.74))
      : b.isDouble
        ? Math.round((_d1X + _d2X) / 2)
        : b.hasPotion
          ? Math.round(W * 0.74)
          : Math.round(W * 0.76);
    if (b.phase !== 'approach') b.enemyX = b.targetEnemyX;
    // Per-hero sprite frame ticker (Knight 30fps / Archer 10fps / Mage 9fps)
    const hMeta = HERO_META[activeHc];
    const maxF = (hMeta.frames && hMeta.frames[b.heroAnim]) || 4;
    const animFps = getHeroAnimFps(hMeta, b.heroAnim);
    b.heroAccum += dt * animFps;
    if (b.heroAccum >= 1) {
      if (ONE_SHOT_ANIMS.has(b.heroAnim)) {
        // RC18: Never skip swing/slash frames on one-shot combat animations!
        b.heroAccum = Math.min(b.heroAccum - 1, 0.5);
        b.heroFrame = Math.min(maxF - 1, b.heroFrame + 1);
      } else {
        const step = Math.floor(b.heroAccum);
        b.heroAccum -= step;
        b.heroFrame = (b.heroFrame + step) % maxF;
      }
    }

    if (b.phase === 'approach') {
      const isRun = b.heroAnim === 'run';
      const scrollSpeed = isRun ? 320 : 110;
      const enemySpeed = isRun ? 450 : 210;
      b.scrollX += dt * scrollSpeed;
      b.enemyX -= dt * enemySpeed;
      if (b.enemyX <= b.targetEnemyX) {
        b.enemyX = b.targetEnemyX;
        b.phase = 'fight';
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        if (b._questionPending || !b.currentQ) {
          b._questionPending = false;
          buildQuestion();
        }
        updateBattleHUD();
      }
    } else if (b.phase === 'fight') {
      b.timer -= dt;
      const pct = Math.max(0, (b.timer / b.maxTimer) * 100);
      const tb = document.getElementById('timerBarFill');
      tb.style.width = pct + '%';
      tb.style.backgroundColor = pct > 50 ? '#22c55e' : pct > 25 ? '#f59e0b' : '#ef4444';
      document.getElementById('timerSecBadge').textContent = Math.max(0, b.timer).toFixed(1) + 's';
      if (b.timer <= 0) {
        b.timer = b.isBoss ? (b.st.time || 15) : b.maxTimer;
        triggerHeroAction('hurt');
      }
    }

    if (b.enemyShake > 0) b.enemyShake = Math.max(0, b.enemyShake - dt * 3);

    // Knight Melee Dash-In -> Single Strike -> Dash-Back State Machine
    if (b.meleeDash) {
      const md = b.meleeDash;
      md.t += dt;
      if (md.stage === 'dashIn') {
        const p = Math.min(1, md.t / md.dashInDur);
        const ease = 1 - Math.pow(1 - p, 2);
        b.heroX = md.startX + (md.targetX - md.startX) * ease;
        if (p >= 1) {
          md.stage = 'strike';
          md.t = 0;
          b.heroAnim = md.strikeAnim;
          b.heroFrame = 0;
          b.heroAccum = 0;
          playHeroAudio('knight', md.isUlt ? 'v_ultimate' : 'v_attack', 0.9);
          playHeroAudio('knight', md.isUlt ? 's_ultimate' : 's_attack', 0.85);
        }
      } else if (md.stage === 'strike') {
        b.heroX = md.targetX;
        const strikeMaxF = (hMeta.frames && hMeta.frames[md.strikeAnim]) || 12;
        if (!md.hitDone && b.heroFrame >= 5) {
          md.hitDone = true;
          b.enemyShake = md.isUlt ? 1.6 : 1.1;
          playTone(md.isUlt ? 840 : 600, 0.15, 'triangle');
          if (md.onImpact && !md.resolvedEarly) {
            md.resolvedEarly = true;
            md.onImpact();
          }
        }
        if (b.heroFrame >= strikeMaxF - 1 && md.t >= md.strikeDur) {
          md.stage = 'dashBack';
          md.t = 0;
          b.heroAnim = 'run';
          b.heroFrame = 0;
          b.heroAccum = 0;
        }
      } else if (md.stage === 'dashBack') {
        const p = Math.min(1, md.t / md.dashBackDur);
        const ease = p * (2 - p);
        const retX = md.returnX || b.baseHeroX || md.startX;
        b.heroX = md.targetX + (retX - md.targetX) * ease;
        if (p >= 1) {
          b.heroX = retX;
          b.heroAnim = 'idle';
          b.heroFrame = 0;
          b.heroAccum = 0;
          const cb = md.onDone;
          b.meleeDash = null;
  b.potionFly = null;
  b.healGlow = 0;
          if (cb) cb();
        }
      }
    } else {
      b.heroX = b.baseHeroX || 215;
    }

    // [v64 Fix] Always clear full canvas first to prevent ANY ghost trails (잔상),
    // and use GPU-safe mirrored seamless background tiling (no offscreen destination-in canvas!)
    gCtx.clearRect(0, 0, W, H);
    gCtx.fillStyle = '#0f172a';
    gCtx.fillRect(0, 0, W, H);
    const bg = ensureBgLoaded(b.st.bg);
    if (bg && bg.complete && bg.naturalWidth && bg.naturalHeight) {
      // True cover + bottom-center alignment: NEVER squish scaleY; only upper sky/foliage crops cleanly!
      const bgScale = Math.max((W * 1.52) / bg.naturalWidth, H / bg.naturalHeight);
      const tileW = Math.max(W, Math.round(bg.naturalWidth * bgScale));
      const tileH = Math.max(H, Math.round(bg.naturalHeight * bgScale));
      const bgY = H - tileH; // Anchor bottom of background image to bottom of battle canvas
      const rawScroll = Number.isFinite(b.scrollX) ? b.scrollX : 0;
      // RC33: Continuous forward-only mirrored wrap so the hero never walks backwards!
      const period = tileW * 2;
      const shift = ((rawScroll % period) + period) % period;
      const startK = Math.floor(shift / tileW);
      for (let k = startK; ; k++) {
        const tx = -shift + k * tileW;
        if (tx >= W) break;
        if (tx + tileW <= 0) continue;
        if (((k % 2) + 2) % 2 === 0) {
          gCtx.drawImage(bg, tx, bgY, tileW, tileH);
        } else {
          gCtx.save();
          gCtx.translate(tx + tileW, bgY);
          gCtx.scale(-1, 1);
          gCtx.drawImage(bg, 0, 0, tileW, tileH);
          gCtx.restore();
        }
      }
    }

    // RC30: Subtle background dim on high-detail Lv.12 boss throne for crisp boss silhouette contrast
    if (b.isBoss && b.st && (b.st.lv === 12 || b.st.boss === 'eternal_chronos')) {
      gCtx.fillStyle = 'rgba(10, 6, 22, 0.34)';
      gCtx.fillRect(0, 0, W, H);
    }
    // Ground dark vignette strip
    gCtx.fillStyle = 'rgba(0,0,0,0.32)';
    gCtx.fillRect(0, groundY, W, H - groundY);

    // 1) Draw ENEMY Sprite(s) FIRST so Knight's dash-attack & slash ALWAYS appear IN FRONT OF monsters!
    const monKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const mImg = ensureMonLoaded(monKey);
    const mShake = b.enemyShake > 0 ? Math.sin(ts * 0.08) * 10 * b.enemyShake : 0;
    const mBob = 0;
    let dProg = 0;
    if (b.enemyDeath) {
      b.enemyDeath.t += dt;
      dProg = Math.min(1, b.enemyDeath.t / b.enemyDeath.dur);
    }
    // Monsters whose raw sprite faces RIGHT must be horizontally flipped to face the HERO on the LEFT!
    const FLIP_MONSTERS = new Set();

    // Rich Multi-Phase Monster Attack Animation (Wind-up -> Strike/Cast -> Recovery for ALL 11 Monsters!)
    let enemyAttackOffsetX = 0;
    let enemyAttackLiftY = 0;
    let enemyAttackRot = 0;
    let enemyAttackScaleX = 1;
    let enemyAttackScaleY = 1;
    let enemyAttackGlow = 0;
    if (b.enemyAttack) {
      const ea = b.enemyAttack;
      ea.t += dt;
      const p = Math.min(1, ea.t / ea.dur);
      if (!ea.isRanged) {
        if (p < 0.24) {
          // Phase 1: Telegraph wind-up (pull back, crouch, lean back)
          const wp = p / 0.24;
          enemyAttackOffsetX = 22 * Math.sin(wp * Math.PI * 0.5);
          enemyAttackRot = 0.16 * wp;
          enemyAttackScaleX = 1 + 0.08 * wp;
          enemyAttackScaleY = 1 - 0.10 * wp;
          enemyAttackGlow = wp;
        } else if (p < 0.52) {
          // Phase 2: Aggressive forward leap & strike slash!
          const ep = (p - 0.24) / 0.28;
          const ease = 1 - Math.pow(1 - ep, 2);
          enemyAttackOffsetX = 22 + ((ea.targetX - ea.startX) - 22) * ease;
          enemyAttackLiftY = -Math.sin(ep * Math.PI) * 38;
          enemyAttackRot = 0.16 - 0.40 * ease;
          enemyAttackScaleX = 1.18;
          enemyAttackScaleY = 0.88;
          enemyAttackGlow = 1;
        } else if (p < 0.64) {
          // Impact hold
          enemyAttackOffsetX = ea.targetX - ea.startX;
          enemyAttackRot = -0.24;
          enemyAttackScaleX = 1.12;
          enemyAttackScaleY = 0.92;
          enemyAttackGlow = 0.7;
        } else {
          // Phase 3: Spring back to battle stance
          const rp = (p - 0.64) / 0.36;
          const ease = rp * (2 - rp);
          enemyAttackOffsetX = (ea.targetX - ea.startX) * (1 - ease);
          enemyAttackRot = -0.24 * (1 - ease);
          enemyAttackScaleX = 1 + 0.12 * (1 - ease);
          enemyAttackScaleY = 1 - 0.08 * (1 - ease);
          enemyAttackGlow = 0;
        }
      } else {
        // Ranged/Magic Monster: Dramatic rear-up, charge aura, forward cast thrust & settle!
        if (p < 0.26) {
          const wp = p / 0.26;
          enemyAttackOffsetX = 14 * wp;
          enemyAttackLiftY = -24 * wp;
          enemyAttackRot = 0.14 * wp;
          enemyAttackScaleX = 1 - 0.06 * wp;
          enemyAttackScaleY = 1 + 0.10 * wp;
          enemyAttackGlow = wp;
        } else if (p < 0.54) {
          const cp = (p - 0.26) / 0.28;
          enemyAttackOffsetX = 14 - 36 * Math.sin(cp * Math.PI * 0.5);
          enemyAttackLiftY = -24 + 14 * cp;
          enemyAttackRot = 0.14 - 0.30 * cp;
          enemyAttackScaleX = 1.12;
          enemyAttackScaleY = 0.94;
          enemyAttackGlow = 1;
        } else {
          const rp = (p - 0.54) / 0.46;
          enemyAttackOffsetX = -22 * (1 - rp);
          enemyAttackLiftY = -10 * (1 - rp);
          enemyAttackRot = -0.16 * (1 - rp);
          enemyAttackScaleX = 1 + 0.12 * (1 - rp);
          enemyAttackScaleY = 1 - 0.06 * (1 - rp);
          enemyAttackGlow = Math.max(0, 1 - rp * 2);
        }
      }
      if (p >= 1) b.enemyAttack = null;
    }

    const drawEnemy = (ex, sz, isBossUnit = false, yOffset = 0) => {
      const shouldFlip = FLIP_MONSTERS.has(monKey);
      let curEx = ex + enemyAttackOffsetX;
      // Bosses allow natural right-edge bleed (wings/tail) while face & torso remain inside viewport
      const curBob = mBob + enemyAttackLiftY + yOffset;
      const idleBreath = b.enemyDeath || b.enemyAttack ? 0 : Math.sin(ts * 0.0055) * 0.025;
      const sx = (enemyAttackScaleX + idleBreath) * (shouldFlip ? -1 : 1);
      const sy = enemyAttackScaleY - idleBreath;

      gCtx.save();
      if (isBossUnit && !b.enemyDeath) {
        const pulse = 0.55 + Math.sin(ts * 0.007) * 0.25;
        const aura = gCtx.createRadialGradient(curEx, groundY + 2, 10, curEx, groundY + 2, sz * 0.48);
        aura.addColorStop(0, `rgba(244, 63, 94, ${0.42 * pulse})`);
        aura.addColorStop(0.6, `rgba(245, 158, 11, ${0.18 * pulse})`);
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = aura;
        gCtx.beginPath(); gCtx.ellipse(curEx, groundY + 4, sz * 0.48, 22, 0, 0, Math.PI * 2); gCtx.fill();
      }
      if (enemyAttackGlow > 0.1 && !b.enemyDeath) {
        const atkAura = gCtx.createRadialGradient(curEx, groundY - sz * 0.45, 8, curEx, groundY - sz * 0.45, sz * 0.55);
        atkAura.addColorStop(0, `rgba(251, 113, 133, ${0.42 * enemyAttackGlow})`);
        atkAura.addColorStop(1, 'rgba(251, 113, 133, 0)');
        gCtx.fillStyle = atkAura;
        gCtx.beginPath(); gCtx.arc(curEx, groundY - sz * 0.45, sz * 0.55, 0, Math.PI * 2); gCtx.fill();
      }
      const dStrip = IMGS.monDeath && IMGS.monDeath[monKey];
      const aStrip = IMGS.monAttack && IMGS.monAttack[monKey];
      const fadeAlpha = b.enemyDeath ? (dProg < 0.72 ? 1 : Math.max(0, 1 - (dProg - 0.72) / 0.28)) : 1;
      gCtx.globalAlpha = fadeAlpha;
      gCtx.fillStyle = 'rgba(0,0,0,0.45)';
      gCtx.beginPath(); gCtx.ellipse(curEx + (b.enemyDeath ? dProg * 16 : 0), groundY + 4 + yOffset, sz * (isBossUnit ? 0.37 : 0.34), isBossUnit ? 13 : 8, 0, 0, Math.PI * 2); gCtx.fill();

      if (b.enemyDeath && dStrip && dStrip.complete && dStrip.naturalWidth) {
        const frameIdx = Math.min(3, Math.floor(dProg * 4.35));
        const fw = dStrip.naturalWidth / 4;
        const fh = dStrip.naturalHeight;
        const knockX = curEx + Math.min(1, dProg * 1.8) * (isBossUnit ? 26 : 18);
        const hitJitter = dProg < 0.22 ? Math.sin(ts * 0.14) * 6 : 0;
        const drawSz = sz * 1.12;
        if (dProg < 0.16) void 0;
        gCtx.drawImage(dStrip, frameIdx * fw, 0, fw, fh, knockX - drawSz / 2 + hitJitter, groundY - drawSz + 15, drawSz, drawSz);
        void 0;
      } else if (b.enemyDeath && mImg && mImg.complete && mImg.naturalWidth) {
        const knockX = curEx + Math.min(1, dProg * 1.6) * (isBossUnit ? 32 : 22);
        const jitter = dProg < 0.45 ? Math.sin(ts * 0.18) * 9 * (1 - dProg) : 0;
        const sinkY = groundY - sz + 8 + dProg * 28;
        if (dProg < 0.22) void 0;
        else if (dProg < 0.55) void 0;
        else void 0;
        const slices = 6;
        const sh = mImg.naturalHeight / slices;
        const dh = sz / slices;
        for (let si = 0; si < slices; si++) {
          const drift = dProg > 0.35 ? ((si % 2 === 0 ? 1 : -1) * (dProg - 0.35) * 46) : 0;
          gCtx.save();
          gCtx.translate(knockX + jitter + drift, sinkY + si * dh);
          if (shouldFlip) gCtx.scale(-1, 1);
          gCtx.drawImage(mImg, 0, si * sh, mImg.naturalWidth, sh, -sz / 2, 0, sz, dh);
          gCtx.restore();
        }
        void 0;
      } else if (!b.enemyDeath && b.enemyShake > 0.08 && dStrip && dStrip.complete && dStrip.naturalWidth) {
        const fw = dStrip.naturalWidth / 4;
        const fh = dStrip.naturalHeight;
        const drawSz = sz * 1.12;
        gCtx.drawImage(dStrip, 0, 0, fw, fh, curEx - drawSz / 2 + mShake, groundY - drawSz + 15, drawSz, drawSz);
      } else if (!b.enemyDeath && b.enemyAttack && aStrip && aStrip.complete && aStrip.naturalWidth) {
        const ea = b.enemyAttack;
        const aProg = Math.min(0.999, Math.max(0, (ea.t || 0) / (ea.dur || 0.68)));
        const aFrame = Math.min(3, Math.floor(aProg * 4));
        const afw = aStrip.naturalWidth / 4;
        const afh = aStrip.naturalHeight;
        const aSz = sz * 1.15;
        gCtx.translate(curEx + mShake, groundY + 14 + curBob);
        gCtx.drawImage(aStrip, aFrame * afw, 0, afw, afh, -aSz / 2, -aSz, aSz, aSz);
      } else if (mImg && mImg.complete && mImg.naturalWidth) {
        if (b.enemyShake > 0.08) void 0;
        else if (enemyAttackGlow > 0.4) void 0;
        // Pivot at monster's feet for natural lean/lunge/squash-stretch & preserve native aspect ratio!
        const _mAspect = (mImg.naturalWidth && mImg.naturalHeight) ? (mImg.naturalWidth / mImg.naturalHeight) : 1;
        const _mDrawH = sz;
        const _mDrawW = Math.round(sz * _mAspect);
        const _mFootPad = Math.round(_mDrawH * (MON_BOTTOM_PAD[monKey] != null ? MON_BOTTOM_PAD[monKey] : 0.04));
        gCtx.translate(curEx + mShake, groundY + _mFootPad + curBob);
        gCtx.rotate(enemyAttackRot);
        gCtx.scale(sx, sy);
        gCtx.drawImage(mImg, -_mDrawW / 2, -_mDrawH, _mDrawW, _mDrawH);
        void 0;
      }
      gCtx.restore();
    };

    // Helper: Draw individual numerical enemy HP gauge with Delayed White Bar!
    const drawUnitHpBar = (cx, topY, w, h, unit, isPotionMon = false, bossTitle = '') => {
      if (!unit || unit.maxHp <= 0) return;
      if (unit.whiteHp > unit.currentHp) {
        unit.whiteHp = Math.max(unit.currentHp, unit.whiteHp - Math.max(unit.maxHp * 0.9 * dt, 1));
      } else {
        unit.whiteHp = unit.currentHp;
      }
      const x0 = cx - w / 2;
      gCtx.save();
      gCtx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      gCtx.fillRect(x0 - 2, topY - 2, w + 4, h + 4);
      // Delayed white drain bar
      const wPct = Math.max(0, Math.min(1, unit.whiteHp / unit.maxHp));
      gCtx.fillStyle = '#ffffff';
      gCtx.fillRect(x0, topY, w * wPct, h);
      // Actual crimson/red HP bar
      const hpPct = Math.max(0, Math.min(1, unit.currentHp / unit.maxHp));
      gCtx.fillStyle = bossTitle ? '#dc2626' : '#ef4444';
      gCtx.fillRect(x0, topY, w * hpPct, h);
      // Border (emerald glow for potion guardian, gold for boss, dark for normal)
      gCtx.strokeStyle = bossTitle ? '#facc15' : (isPotionMon ? '#10b981' : '#f8fafc');
      gCtx.lineWidth = bossTitle ? 2 : 1.5;
      gCtx.strokeRect(x0 - 1, topY - 1, w + 2, h + 2);
      // Numeric HP text
      gCtx.font = bossTitle ? '900 12px "Noto Sans KR", sans-serif' : '900 10px "Noto Sans KR", sans-serif';
      gCtx.textAlign = 'center';
      gCtx.fillStyle = '#ffffff';
      gCtx.strokeStyle = 'rgba(0,0,0,0.9)';
      gCtx.lineWidth = 3;
      const lbl = bossTitle
        ? `👑 ${bossTitle}  ${Math.round(unit.currentHp).toLocaleString()} / ${Math.round(unit.maxHp).toLocaleString()}`
        : `${Math.round(unit.currentHp).toLocaleString()} / ${Math.round(unit.maxHp).toLocaleString()}`;
      gCtx.strokeText(lbl, cx, topY - 5);
      gCtx.fillText(lbl, cx, topY - 5);
      gCtx.restore();
    };

    if (b.isBoss) {
      drawEnemy(b.enemyX, _dynBossSz, true);
      // Boss floating HP bar disabled! Smoothly drain whiteHp and sync to dedicated top-fixed #bossTopHpBar
      if (b.enemies && b.enemies[0]) {
        const u = b.enemies[0];
        if (u.whiteHp > u.currentHp) {
          u.whiteHp = Math.max(u.currentHp, u.whiteHp - Math.max(u.maxHp * 0.9 * dt, 1));
        } else {
          u.whiteHp = u.currentHp;
        }
      }
      updateBossTopHpBar(b);
    } else if (b.isDouble) {
      updateBossTopHpBar(null);
      const _offD = b.enemyX - b.targetEnemyX;
      const _ex1 = b.doubleX1 + _offD;
      const _ex2 = b.doubleX2 + _offD;
      drawEnemy(_ex2, Math.round(_dynDoubleSz * 0.94), false, -14);
      drawEnemy(_ex1, _dynDoubleSz, false, 0);
      if (!b.enemyDeath && b.enemies) {
        const _visD = Math.round(_dynDoubleSz * (MON_VIS_RATIO[monKey] || 0.88));
        const _hp1Y = Math.max(54, groundY - _visD - 14);
        const _hp2Y = Math.max(36, _hp1Y - 22);
        if (b.enemies[0]) drawUnitHpBar(_ex1 + enemyAttackOffsetX, _hp1Y, 64, 7, b.enemies[0], false);
        if (b.enemies[1]) drawUnitHpBar(_ex2 + enemyAttackOffsetX, _hp2Y, 64, 7, b.enemies[1], false);
      }
    } else {
      updateBossTopHpBar(null);
      drawEnemy(b.enemyX, _dynMobSz, false);
      if (!b.enemyDeath && b.enemies && b.enemies[0]) {
        const _visM = Math.round(_dynMobSz * (MON_VIS_RATIO[monKey] || 0.88));
        const _mobHpY = Math.max(46, groundY - _visM - 16); // Clamp strictly below top timer badge!
        drawUnitHpBar(b.enemyX + enemyAttackOffsetX, _mobHpY, 84, 8, b.enemies[0], !!b.hasPotion);
      }
    }

    // Render Monster Counter-Attack Slash / Elemental Projectile VFX!
    if (b.enemyAttack) {
      const ea = b.enemyAttack;
      const p = Math.min(1, ea.t / ea.dur);
      const hx = b.heroX || 215;
      gCtx.save();
      if (ea.isRanged && p >= 0.14 && p <= 0.72) {
        const fp = (p - 0.14) / 0.58;
        const px = ea.startX - 40 + (hx - (ea.startX - 40)) * fp;
        const py = groundY - 115 + Math.sin(fp * Math.PI) * -18;
        const colMap = { sphinx:'#f59e0b', dragon:'#f97316', lich:'#e11d48', hydra:'#38bdf8', emperor:'#a855f7' };
        const col = colMap[ea.monKey] || '#f43f5e';
        const gr = gCtx.createRadialGradient(px, py, 6, px, py, 44);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.35, col);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = gr;
        gCtx.beginPath(); gCtx.arc(px, py, 44, 0, Math.PI * 2); gCtx.fill();
        // Energy trail
        gCtx.strokeStyle = col;
        gCtx.lineWidth = 8;
        gCtx.lineCap = 'round';
        gCtx.globalAlpha = 0.7;
        gCtx.beginPath(); gCtx.moveTo(px + 55, py); gCtx.lineTo(px, py); gCtx.stroke();
      } else if (!ea.isRanged && p >= 0.34 && p <= 0.62) {
        // Melee monster claw/axe/slam impact burst on hero!
        const sp = (p - 0.34) / 0.28;
        gCtx.strokeStyle = '#fb7185';
        gCtx.lineWidth = 7 * (1 - sp * 0.5);
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.arc(hx + 22, groundY - 105, 52, -Math.PI * 0.65, Math.PI * 0.45);
        gCtx.stroke();
        gCtx.strokeStyle = '#fef08a';
        gCtx.lineWidth = 3;
        gCtx.beginPath();
        gCtx.arc(hx + 22, groundY - 105, 42, -Math.PI * 0.55, Math.PI * 0.35);
        gCtx.stroke();
      }
      gCtx.restore();
    }

    // 2) Draw HERO Sprite IN FRONT OF Enemies (so Knight melee sword & golden ultimate effects are never behind monsters!)
    const heroX = b.heroX || 215;
    gCtx.fillStyle = 'rgba(0,0,0,0.42)';
    gCtx.beginPath(); gCtx.ellipse(heroX, groundY + 4, 30, 7, 0, 0, Math.PI * 2); gCtx.fill();
    if (b.healGlow > 0) {
      b.healGlow = Math.max(0, b.healGlow - dt);
      gCtx.save();
      const hg = gCtx.createRadialGradient(heroX, groundY - 82, 12, heroX, groundY - 82, 95);
      hg.addColorStop(0, `rgba(52, 211, 153, ${0.55 * b.healGlow})`);
      hg.addColorStop(0.6, `rgba(250, 204, 21, ${0.28 * b.healGlow})`);
      hg.addColorStop(1, 'rgba(52, 211, 153, 0)');
      gCtx.fillStyle = hg;
      gCtx.beginPath(); gCtx.arc(heroX, groundY - 82, 95, 0, Math.PI * 2); gCtx.fill();
      gCtx.restore();
    }
    // 1:1 Native 260x260 HD Original Hero Sprite Renderer (Exact Match to Hero Select, Zero Upscale Blur!)
    const heroStrips = ensureHeroLoaded(activeHc);
    const strip = heroStrips[b.heroAnim] || heroStrips.idle;
    if (strip && strip.complete && strip.naturalWidth) {
      const ds = getHeroDrawSize(activeHc, H);
      gCtx.save();
      gCtx.imageSmoothingEnabled = true;
      gCtx.imageSmoothingQuality = 'high';
      let drawX = heroX;
      let drawY = groundY - ds + Math.round(ds * 0.055);
      if (b.heroHurtRecoil > 0) {
        b.heroHurtRecoil = Math.max(0, b.heroHurtRecoil - dt * 2.8);
        drawX -= b.heroHurtRecoil * 20;
        if (b.heroHurtRecoil > 0.45) gCtx.globalAlpha = 0.78;
      }
      if (b.meleeDash && b.meleeDash.stage === 'dashBack') {
        drawY -= Math.sin((b.meleeDash.t / b.meleeDash.dashBackDur) * Math.PI) * 24;
      }
      const explicitGrid = hMeta && hMeta.grid && hMeta.grid[b.heroAnim];
      const cellSz = (hMeta && hMeta.cellSize) || CELL_SZ;
      const cols = explicitGrid ? explicitGrid[0] : Math.max(1, Math.floor(strip.naturalWidth / cellSz));
      const rows = explicitGrid ? explicitGrid[1] : Math.max(1, Math.floor(strip.naturalHeight / cellSz));
      const cellW = strip.naturalWidth / cols;
      const cellH = strip.naturalHeight / rows;
      const metaF = (hMeta.frames && hMeta.frames[b.heroAnim]) || (cols * rows);
      const maxF = Math.max(1, Math.min(metaF, cols * rows));
      const safeF = ONE_SHOT_ANIMS.has(b.heroAnim)
        ? Math.min(b.heroFrame, maxF - 1)
        : (b.heroFrame % maxF);
      const srcX = (safeF % cols) * cellW;
      const srcY = Math.floor(safeF / cols) * cellH;
      const drawW = Math.round(ds * (cellW / cellH));
      gCtx.drawImage(strip, srcX, srcY, cellW, cellH, drawX - drawW / 2, drawY, drawW, ds);
      gCtx.restore();
    }

    // Enemy Death Burst Particles & Floating Defeat Text
    if (b.enemyDeath) {
      gCtx.save();
      b.enemyDeath.particles.forEach(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 420 * dt;
        gCtx.globalAlpha = Math.max(0, 1 - dProg);
        gCtx.fillStyle = p.col;
        gCtx.shadowColor = p.col;
        gCtx.shadowBlur = 10;
        gCtx.beginPath();
        gCtx.arc(p.x, p.y, Math.max(1, p.r * (1 - dProg * 0.6)), 0, Math.PI * 2);
        gCtx.fill();
      });
      // Floating defeat text
      gCtx.globalAlpha = Math.max(0, 1 - Math.max(0, dProg - 0.35) / 0.65);
      gCtx.font = b.enemyDeath.isBoss ? '900 26px Cinzel, "Noto Sans KR", sans-serif' : '900 18px "Noto Sans KR", sans-serif';
      gCtx.textAlign = 'center';
      gCtx.fillStyle = '#fde047';
      gCtx.strokeStyle = 'rgba(0,0,0,0.85)';
      gCtx.lineWidth = 4;
      const ty = groundY - (b.enemyDeath.isBoss ? 225 : 135) - dProg * 36;
      gCtx.strokeText(b.enemyDeath.label, b.enemyX, ty);
      gCtx.fillText(b.enemyDeath.label, b.enemyX, ty);
      gCtx.restore();
    }

    // FOREGROUND LAYER: Real Sprite-Sheet Projectile & Ultimate VFX for BOTH 레인저 & 빛의 마법사!
    if ((activeHc === 'archer' || activeHc === 'mage') && b.vfx) {
      b.vfx.elapsed += dt;
      if (b.vfx.elapsed >= b.vfx.delay) {
        const t = b.vfx.elapsed - b.vfx.delay;
        const vfIdx = Math.floor(t * b.vfx.fps);
        const vImg = IMGS.vfx[activeHc] && IMGS.vfx[activeHc][b.vfx.type];
        if (vImg && vImg.complete && vImg.naturalWidth && vfIdx < b.vfx.frames) {
          const isUltVfx = b.vfx.type === 'ultimate';
          const isMageUlt = (activeHc === 'mage' && isUltVfx);
          const flyFrames = activeHc === 'mage' ? (isUltVfx ? 4 : 3) : 7;
          const isFlying = (flyFrames > 0 && vfIdx < flyFrames);
          const vsz = activeHc === 'mage'
            ? (isUltVfx ? (isFlying ? 230 : 285) : (isFlying ? 175 : 225))
            : (isUltVfx ? (isFlying ? 175 : 255) : 165);
          // RC9b: Strict horizontal straight flight (0deg, zero tilt/rotation) using original VFX sprite animation!
          const heroDs = getHeroDrawSize(activeHc, H);
          const heroDrawY = groundY - heroDs + Math.round(heroDs * 0.055);
          // Exact weapon tip anchors: Mage staff crystal tip (0.35, 0.44), Archer bow center (0.33, 0.49)
          const startX = heroX + (activeHc === 'mage' ? Math.round(heroDs * 0.35) : Math.round(heroDs * 0.33));
          const startY = heroDrawY + (activeHc === 'mage' ? Math.round(heroDs * 0.44) : Math.round(heroDs * 0.49));
          const targetX = getTargetHitX(b, W, H);
          const targetY = startY; // Strictly horizontal straight line (dy = 0, angle = 0, zero arc)
          const dxLine = targetX - startX;

          let vx, vy;
          if (isFlying) {
            const flyT = Math.min(1, (t * b.vfx.fps) / flyFrames);
            vx = startX + flyT * dxLine;
            vy = startY;
          } else {
            if (!b.vfx.hitTriggered) {
              b.vfx.hitTriggered = true;
              b.enemyShake = isUltVfx ? 1.6 : 1.1;
              playTone(isUltVfx ? 880 : 620, 0.16, 'triangle');
            }
            vx = targetX;
            vy = targetY;
          }
          gCtx.save();
          const vCell = vImg.naturalHeight || 160;
          const vMaxF = Math.max(1, Math.floor(vImg.naturalWidth / vCell));
          const safeVf = Math.min(vfIdx, vMaxF - 1);
          gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, vx - vsz / 2, vy - vsz / 2, vsz, vsz);
          gCtx.restore();
        }
      }
    }
    // RC14 ASYNC TOP-LAYER ULTIMATE VFX QUEUE (continues smoothly even while next question is active!)
    if (Array.isArray(b.bgVfxList) && b.bgVfxList.length) {
      b.bgVfxList = b.bgVfxList.filter(vf => {
        vf.elapsed += dt;
        if (vf.elapsed < vf.delay) return true;
        const t = vf.elapsed - vf.delay;
        const vfIdx = Math.floor(t * vf.fps);
        if (vfIdx >= vf.frames) return false;
        const vImg = IMGS.vfx[vf.hero] && IMGS.vfx[vf.hero][vf.type];
        if (vImg && vImg.complete && vImg.naturalWidth) {
          const isMageUlt = (vf.hero === 'mage' && vf.type === 'ultimate');
          const heroDs = getHeroDrawSize(vf.hero, H);
          const heroDrawY = groundY - heroDs + Math.round(heroDs * 0.055);
          const startX = heroX + (vf.hero === 'mage' ? Math.round(heroDs * 0.28) : Math.round(heroDs * 0.33));
          const startY = heroDrawY + (vf.hero === 'mage' ? Math.round(heroDs * 0.42) : Math.round(heroDs * 0.49));
          const targetX = getTargetHitX(b, W, H);
          const vCell = vImg.naturalHeight || 160;
          const vMaxF = Math.max(1, Math.floor(vImg.naturalWidth / vCell));
          const safeVf = Math.min(vfIdx, vMaxF - 1);
          gCtx.save();
          if (isMageUlt) {
            // RC18: Continuous connected Laser Beam from Mage staff crystal tip straight into monster (ZERO gap!)
            if (vfIdx <= 4) {
              const reach = Math.min(1, (t * vf.fps + 0.8) / 2.2);
              const fullSpan = Math.max(140, (targetX - startX) + 52);
              const beamW = Math.round(fullSpan * reach);
              const beamH = Math.round(heroDs * 0.78);
              if (reach >= 0.85 && !vf.hitTriggered) {
                vf.hitTriggered = true;
                b.enemyShake = 1.6;
                playTone(880, 0.16, 'triangle');
              }
              gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, startX - 4, startY - beamH / 2, beamW, beamH);
              // Blazing staff-crystal origin flare so beam emerges seamlessly from crystal tip with zero hard edge
              const flareR = Math.round(heroDs * 0.24);
              const fg = gCtx.createRadialGradient(startX, startY, 2, startX, startY, flareR);
              fg.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
              fg.addColorStop(0.32, 'rgba(254, 240, 138, 0.92)');
              fg.addColorStop(0.68, 'rgba(125, 211, 252, 0.45)');
              fg.addColorStop(1, 'rgba(125, 211, 252, 0)');
              gCtx.fillStyle = fg;
              gCtx.beginPath();
              gCtx.arc(startX, startY, flareR, 0, Math.PI * 2);
              gCtx.fill();
            } else {
              if (!vf.hitTriggered) {
                vf.hitTriggered = true;
                b.enemyShake = 1.6;
                playTone(880, 0.16, 'triangle');
              }
              const expSz = 290;
              gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, targetX - expSz / 2, startY - expSz / 2, expSz, expSz);
            }
          } else {
            const flyFrames = 7;
            const isFlying = (vfIdx < flyFrames);
            const vsz = isFlying ? 175 : 255;
            const dxLine = targetX - startX;
            let vx, vy;
            if (isFlying) {
              vx = startX + Math.min(1, (t * vf.fps) / flyFrames) * dxLine;
              vy = startY;
            } else {
              if (!vf.hitTriggered) {
                vf.hitTriggered = true;
                b.enemyShake = 1.6;
                playTone(880, 0.16, 'triangle');
              }
              vx = targetX;
              vy = startY;
            }
            gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, vx - vsz / 2, vy - vsz / 2, vsz, vsz);
          }
          gCtx.restore();
        }
        return true;
      });
    }

    // Floating Ruby Potion on wave 4 -> Flies in an arc to Hero and disappears on heal!
    if (b.potionFly && IMGS.mon.potion && IMGS.mon.potion.complete) {
      const pf = b.potionFly;
      pf.t += dt;
      const p = Math.min(1, pf.t / pf.dur);
      const ease = 1 - Math.pow(1 - p, 2);
      const targetX = heroX;
      const targetY = groundY - 88;
      const px = pf.startX + (targetX - pf.startX) * ease;
      const py = pf.startY + (targetY - pf.startY) * ease - Math.sin(p * Math.PI) * 78;
      const psz = Math.max(10, 54 * (1 - p * 0.65));
      pf.trail.push({ x: px, y: py, life: 0.35 });
      gCtx.save();
      pf.trail.forEach(tr => {
        tr.life -= dt;
        if (tr.life > 0) {
          gCtx.globalAlpha = Math.max(0, tr.life / 0.35) * 0.85;
          gCtx.fillStyle = '#34d399';
          gCtx.shadowColor = '#f43f5e';
          gCtx.shadowBlur = 12;
          gCtx.beginPath(); gCtx.arc(tr.x, tr.y, 6 * (tr.life / 0.35), 0, Math.PI * 2); gCtx.fill();
        }
      });
      pf.trail = pf.trail.filter(tr => tr.life > 0);
      gCtx.globalAlpha = Math.max(0, 1 - Math.max(0, p - 0.72) / 0.28);
      gCtx.shadowColor = '#fb7185';
      gCtx.shadowBlur = 18;
      gCtx.drawImage(IMGS.mon.potion, px - psz / 2, py - psz / 2, psz, psz);
      gCtx.restore();
    } else if (b.hasPotion && IMGS.mon.potion && IMGS.mon.potion.complete) {
      const _pMobSz = Math.round(Math.min(182, Math.max(122, _visW * 0.29)));
      const _rawPotX = Math.round(b.enemyX + _pMobSz * 0.36);
      const _potX = (b.phase === 'approach') ? _rawPotX : Math.round(Math.min(_rawPotX, _visRight - 56));
      const _potY = groundY - 56 + Math.sin(ts * 0.005) * 2;
      gCtx.save();
      gCtx.shadowColor = '#fb7185';
      gCtx.shadowBlur = 10;
      gCtx.drawImage(IMGS.mon.potion, _potX, _potY, 48, 48);
      gCtx.restore();
    }
  }
  // Render Floating Texts (CRITICAL!, +1 HP HEAL!, -1 HP) with thick stroke & auto GC
    if (battle && Array.isArray(battle.floatingTexts) && battle.floatingTexts.length) {
      for (let i = battle.floatingTexts.length - 1; i >= 0; i--) {
        const ft = battle.floatingTexts[i];
        ft.t += dt;
        if (ft.t >= ft.dur) { battle.floatingTexts.splice(i, 1); continue; }
        const p = ft.t / ft.dur;
        const alpha = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
        const sc = p < 0.15 ? 0.8 + (p / 0.15) * 0.35 : 1.05;
        gCtx.save();
        gCtx.globalAlpha = alpha;
        gCtx.font = '900 21px "Noto Sans KR", sans-serif';
        const _cw = gCanvas._logicalW || gCanvas.width || 840, _ch = gCanvas._logicalH || gCanvas.height || 440;
        const _cr = gCanvas.getBoundingClientRect();
        const _vw = (_cr.width > 0 && _cr.height > 0) ? Math.min(_cw, _ch * (_cr.width / _cr.height)) : _cw;
        const _vl = (_cw - _vw) / 2;
        const _vr = _vl + _vw;
        const _halfW = Math.ceil((gCtx.measureText(ft.text || '').width * sc) / 2) + 12;
        const _ftX = Math.max(_vl + _halfW, Math.min(_vr - _halfW, ft.x));
        gCtx.translate(_ftX, ft.y - p * 48);
        gCtx.scale(sc, sc);
        gCtx.textAlign = 'center';
        gCtx.lineWidth = 5;
        gCtx.strokeStyle = '#1c1917';
        gCtx.strokeText(ft.text, 0, 0);
        gCtx.fillStyle = ft.color;
        gCtx.fillText(ft.text, 0, 0);
        gCtx.restore();
      }
    }
  if (battle) {
    _rafId = requestAnimationFrame(gameLoop);
  } else {
    _rafId = 0;
    lastTs = 0;
  }
}
var _rafId = 0;
function startGameLoopIfNeeded() {
  if (!_rafId && battle) {
    lastTs = 0;
    _rafId = requestAnimationFrame(gameLoop);
  }
}



// === js/main.js ===
// DOM 이벤트 바인딩·PWA 설치·초기화 부트스트랩
// ==================== EVENT LISTENERS ====================
document.getElementById('tabLogin').addEventListener('click', () => {
  authMode = 'login';
  document.getElementById('tabLogin').className = 'py-2 rounded-lg text-xs font-black fantasy-btn-gold';
  document.getElementById('tabRegister').className = 'py-2 f-btn-wood text-xs font-black';
  document.getElementById('nicknameWrap').classList.add('hidden');
  document.getElementById('authSubmitBtn').textContent = '로그인하고 모험 시작';
  showAuthErr('');
});

document.getElementById('tabRegister').addEventListener('click', () => {
  const rm = document.getElementById('registerModal');
  if (rm) {
    const err = document.getElementById('regError');
    if (err) err.classList.add('hidden');
    rm.classList.remove('hidden');
    const ri = document.getElementById('regIdInput');
    if (ri) ri.focus();
  }
});

const closeRegBtn = document.getElementById('closeRegisterModal');
if (closeRegBtn) {
  closeRegBtn.addEventListener('click', () => {
    document.getElementById('registerModal').classList.add('hidden');
  });
}

const regSubBtn = document.getElementById('regSubmitBtn');
if (regSubBtn) {
  regSubBtn.addEventListener('click', async () => {
    const uid = (document.getElementById('regIdInput').value || '').trim().toLowerCase();
    const pw = (document.getElementById('regPwInput').value || '').trim();
    const nick = (document.getElementById('regNickInput').value || '').trim();
    const errEl = document.getElementById('regError');
    const showRegErr = (m) => { if (!m) errEl.classList.add('hidden'); else { errEl.textContent = m; errEl.classList.remove('hidden'); } };
    if (!uid || uid.length < 2) return showRegErr('아이디를 2자 이상 입력해 주세요.');
    if (!pw || pw.length < 4) return showRegErr('비밀번호를 4자 이상 입력해 주세요.');
    showRegErr('');
    regSubBtn.disabled = true;
    const prevTxt = regSubBtn.textContent;
    regSubBtn.textContent = '가입 처리 중...';
    try {
      const pwHash = await sha256(pw);
      const db = getUsersDB();
      if (db[uid]) return showRegErr('이미 사용 중인 아이디입니다. 로그인해 주세요.');
      const profile = createDefaultProfile(uid, 'local', nick || uid, pwHash);
      db[uid] = profile;
      saveUsersDB(db);
      const regRes = await syncUserToCloud('register', { user_id: uid, display_name: profile.display_name, password_hash: pwHash, hero_class: profile.hero_class, gold: profile.gold, unlocked_level: profile.unlocked_level, cleared_levels: profile.cleared_levels, owned_items: profile.owned_items, equipped: profile.equipped, equipped_by_class: profile.equipped_by_class });
      if (regRes && regRes.ok && regRes.user) {
        const merged = { ...profile, ...regRes.user, password_hash: pwHash };
        db[uid] = merged; saveUsersDB(db);
        document.getElementById('registerModal').classList.add('hidden');
        return finishLogin(merged, true);
      } else if (regRes && regRes.ok === false && regRes.error) {
        return showRegErr(regRes.error);
      }
      document.getElementById('registerModal').classList.add('hidden');
      finishLogin(profile, true);
    } finally {
      regSubBtn.disabled = false;
      regSubBtn.textContent = prevTxt;
    }
  });
}

const savedToggleBtn = document.getElementById('savedAccountsToggleBtn');
if (savedToggleBtn) {
  savedToggleBtn.addEventListener('click', () => {
    const dd = document.getElementById('savedAccountsDropdown');
    if (dd) dd.classList.toggle('hidden');
  });
}

document.getElementById('authSubmitBtn').addEventListener('click', async () => {
  const uid = document.getElementById('authIdInput').value.trim().toLowerCase();
  const pw = document.getElementById('authPwInput').value.trim();
  const nick = document.getElementById('authNickInput').value.trim();
  if (!uid || uid.length < 2) return showAuthErr('아이디를 2자 이상 입력해 주세요.');
  if (!pw || pw.length < 4) return showAuthErr('비밀번호를 4자 이상 입력해 주세요.');
  const subBtn = document.getElementById('authSubmitBtn');
  const prevBtnTxt = subBtn.textContent;
  subBtn.disabled = true;
  subBtn.textContent = '모험 준비 중...';
  try {
  const pwHash = await sha256(pw);
  const db = getUsersDB();

  if (authMode === 'register') {
    if (db[uid]) return showAuthErr('이미 사용 중인 아이디입니다. 로그인 탭을 이용해 주세요.');
    const profile = createDefaultProfile(uid, 'local', nick || uid, pwHash);
    db[uid] = profile;
    saveUsersDB(db);
    const regRes = await syncUserToCloud('register', { user_id: uid, display_name: profile.display_name, password_hash: pwHash, hero_class: profile.hero_class, gold: profile.gold, unlocked_level: profile.unlocked_level, cleared_levels: profile.cleared_levels, owned_items: profile.owned_items, equipped: profile.equipped, equipped_by_class: profile.equipped_by_class });
    if (regRes && regRes.ok && regRes.user) {
      const merged = { ...profile, ...regRes.user, password_hash: pwHash };
      db[uid] = merged; saveUsersDB(db);
      return finishLogin(merged, true);
    } else if (regRes && regRes.ok === false && regRes.error) {
      return showAuthErr(regRes.error);
    }
    finishLogin(profile, true);
  } else {
    const cloudRes = await syncUserToCloud('login', { user_id: uid, password_hash: pwHash });
    if (cloudRes && cloudRes.ok && cloudRes.user) {
      db[uid] = { ...cloudRes.user, password_hash: pwHash };
      saveUsersDB(db);
      return finishLogin(db[uid]);
    } else if (cloudRes && cloudRes.ok === false && cloudRes.error) {
      return showAuthErr(cloudRes.error);
    }
    const localUser = db[uid];
    if (!localUser) return showAuthErr('등록되지 않은 아이디입니다. 회원가입을 먼저 진행해 주세요.');
    if (localUser.password_hash !== pwHash) return showAuthErr('비밀번호가 일치하지 않습니다.');
    finishLogin(localUser);
  }
  } finally {
    subBtn.disabled = false;
    subBtn.textContent = prevBtnTxt;
  }
});

document.getElementById('googleLoginBtn').addEventListener('click', () => {
  document.getElementById('googleModal').classList.remove('hidden');
});
document.getElementById('closeGoogleModal').addEventListener('click', () => {
  document.getElementById('googleModal').classList.add('hidden');
});
document.getElementById('switchToLocalLoginBtn').addEventListener('click', (e) => {
  const prefill = e.currentTarget.dataset.prefill || '';
  document.getElementById('googleModal').classList.add('hidden');
  document.getElementById('tabLogin').click();
  if (prefill) document.getElementById('authIdInput').value = prefill;
  document.getElementById('authPwInput').focus();
});
document.getElementById('confirmGoogleEmailBtn').addEventListener('click', async () => {
  const email = document.getElementById('googleEmailInput').value.trim().toLowerCase();
  const errEl = document.getElementById('googleModalErr');
  const errTxt = document.getElementById('googleModalErrText');
  const swBtn = document.getElementById('switchToLocalLoginBtn');
  if (!email || !email.includes('@')) {
    errTxt.textContent = '올바른 이메일 주소를 입력해 주세요.';
    swBtn.classList.add('hidden');
    errEl.classList.remove('hidden');
    return;
  }
  errEl.classList.add('hidden');
  const uid = 'google_' + email;
  const name = email.split('@')[0];
  const db = getUsersDB();
  const cloudRes = await syncUserToCloud('google_login', { user_id: uid, email, display_name: name });
  if (cloudRes && cloudRes.ok && cloudRes.user) {
    db[uid] = cloudRes.user;
    saveUsersDB(db);
    return finishLogin(cloudRes.user);
  } else if (cloudRes && cloudRes.ok === false && cloudRes.error) {
    errTxt.textContent = cloudRes.error;
    swBtn.classList.toggle('hidden', !cloudRes.conflict_local);
    swBtn.dataset.prefill = name;
    errEl.classList.remove('hidden');
    return;
  }
  let isNewGoogle = false;
  if (!db[uid]) {
    db[uid] = createDefaultProfile(uid, 'google', name, '', email);
    saveUsersDB(db);
    isNewGoogle = true;
  }
  finishLogin(db[uid], isNewGoogle);
});

// Instant Guest Play (Zero Auth Wall!)
document.getElementById('guestPlayBtn').addEventListener('click', () => {
  const uid = 'guest_adventurer';
  const db = getUsersDB();
  let isNew = false;
  if (!db[uid]) {
    db[uid] = createDefaultProfile(uid, 'guest', '게스트 모험가', '');
    saveUsersDB(db);
    isNew = true;
  }
  finishLogin(db[uid], isNew);
});

document.getElementById('savedAccountsList').addEventListener('click', (e) => {
  const b = e.target.closest('.quick-acc');
  if (!b) return;
  const db = getUsersDB();
  const u = db[b.dataset.quickuid];
  if (u) finishLogin(u);
});

document.getElementById('logoutBtn').addEventListener('click', () => { const ap = document.getElementById('accountMenuPopover'); if (ap) ap.classList.add('hidden');
  if (!confirm('정말 로그아웃할까요?')) return;
  saveCurrentUser();
  currentUser = null;
  battle = null;
  try { localStorage.removeItem(STORAGE_SESSION_KEY); } catch {}
  renderSavedAccounts();
  document.getElementById('loginScreen').classList.remove('hidden');
});

// mapChangeHeroBtn consolidated into top header nav

document.getElementById('stageGrid').addEventListener('click', (e) => {
  const ib = e.target.closest('.start-idiom-btn');
  if (ib && !ib.disabled) { startIdiomDungeon(ib.dataset.idiomId); return; }
  const b = e.target.closest('.start-lv-btn');
  if (!b || b.disabled) return;
  startStage(Number(b.dataset.startlv));
});

document.getElementById('choicesGrid').addEventListener('click', (e) => {
  const b = e.target.closest('.choice-btn');
  if (!b || !battle || battle.phase !== 'fight') return;
  const opt = battle.currentQ.opts[Number(b.dataset.idx)];
  if (opt.ok) {
    b.classList.add('choice-correct');
    const elapsedSec = (Date.now() - (battle.qStartTime || Date.now())) / 1000;
    const usedHint = !!(battle.currentQ && battle.currentQ.hintUsed);
    const isCritical = !usedHint && (elapsedSec <= 5.00);
    battle.lastWasCritical = isCritical;
    // KR->EN: free 1x post-judgment auto-TTS (even when hints == 0) if HUD sound is ON
    if (battle.currentQ && battle.currentQ.direction === 'kr2en' && (typeof bgmEnabled === 'undefined' || bgmEnabled)) {
      speakWord(battle.currentQ.speak, { reason: 'kr2en_post_correct' });
    }
    battle.correctCnt = (battle.correctCnt || 0) + 1;
    if (currentUser && battle.currentQ) {
      const _mStageKey = battle.mode === 'idiom' ? String(battle.st.id) : (battle.mode === 'normal' ? String(battle.st.lv) : null);
      if (_mStageKey && typeof markWordMastered === 'function') {
        if (markWordMastered(currentUser, _mStageKey, battle.currentQ.word) && battle.newlyMasteredSet) {
          battle.newlyMasteredSet.add(_normWordKey(battle.currentQ.word));
        }
        if (battle.currentQ.word2 && markWordMastered(currentUser, _mStageKey, battle.currentQ.word2) && battle.newlyMasteredSet) {
          battle.newlyMasteredSet.add(_normWordKey(battle.currentQ.word2));
        }
      }
    }
    if (battle.mode === 'revenge' && currentUser && Array.isArray(currentUser.wrong_words) && battle.currentQ) {
      currentUser.wrong_words = currentUser.wrong_words.filter(x => x.word !== battle.currentQ.word);
    }
    battle.totalAnswers = (battle.totalAnswers || 0) + 1;
    battle.combo = (battle.combo || 0) + 1;
    if (battle.combo > (battle.maxCombo || 0)) battle.maxCombo = battle.combo;
    if (battle.combo >= 3) battle.isFever = true;
    if (battle.combo >= 10) unlockAchievement('combo_10');
    if (isCritical) {
      spawnFloatingText('CRITICAL! x2', battle.enemyX, 210, '#facc15');
    }
    if (battle.isFever) {
      spawnFloatingText('FEVER x2!', battle.heroX, 210, '#fb923c');
    }
    const _hm = HERO_META[getActiveHeroClass()] || HERO_META.knight;
    const isBossFinal = battle.isBoss && battle.bossHp <= (battle.playerStats ? battle.playerStats.totalAtk : 50);
    const isDoubleUlt = battle.isDouble;
    if (isDoubleUlt) {
      battle.ult = Math.min(2, battle.ult + 2);
      updateBattleHUD();
      showBattleBanner('⚔️ 더블 격파! ' + (_hm.ultName || '궁극기 발동!'), 1200);
      unlockAchievement('ult_master');
      triggerHeroAction('ultimate', true);
    } else if (isBossFinal) {
      battle.ult = 0;
      updateBattleHUD();
      showBattleBanner('👑 최후의 일격! ' + (_hm.ultName || '궁극기 발동!'), 1300);
      triggerHeroAction('ultimate', true);
    } else {
      battle.ult = Math.min(2, battle.ult + 1);
      updateBattleHUD();
      triggerHeroAction('attack1', false);
    }
  } else {
    // [Item 7] Immediately lock all 4 choices on wrong tap (prevent double-tap & stale UI)
    document.querySelectorAll('#choicesGrid button').forEach(btn => { btn.disabled = true; });
    b.classList.add('choice-wrong');
    const correctIdx = battle.currentQ.opts.findIndex(o => o.ok);
    const cBtn = document.querySelector(`#choicesGrid button[data-idx="${correctIdx}"]`);
    if (cBtn) cBtn.classList.add('choice-correct');
    triggerHeroAction('hurt', false);
  }
});

document.getElementById('btn-ult-charge').addEventListener('click', () => {
  if (!battle || battle.phase !== 'fight' || battle.ult < 2) return;
  battle.ult = 0;
  updateBattleHUD();
  const _hm = HERO_META[getActiveHeroClass()] || HERO_META.knight;
  showBattleBanner(_hm.ultName || '⚡ 궁극기 발동!', 1100);
  triggerHeroAction('ultimate', true);
});

document.getElementById('bgmToggleBtn').addEventListener('click', () => {
  bgmEnabled = !bgmEnabled;
  saveCfg({ ...getCfg(), bgm: bgmEnabled });
  const lbl = document.getElementById('bgmToggleLabel');
  if (lbl) lbl.textContent = bgmEnabled ? 'ON' : 'OFF';
  const _bgmB = document.getElementById('bgmToggleBtn');
  if (_bgmB) {
    _bgmB.classList.remove('opacity-60');
    _bgmB.classList.toggle('is-muted', !bgmEnabled);
    _bgmB.setAttribute('aria-label', bgmEnabled ? '사운드 ON' : '사운드 OFF');
    _bgmB.title = bgmEnabled ? '사운드 ON' : '사운드 OFF';
  }
  if (bgmEnabled && battle) startStageBGM(battle.st.lv);
  else stopStageBGM();
});
const _inlineTtsBtn = document.getElementById('btn-tts-inline');
if (_inlineTtsBtn) {
  _inlineTtsBtn.addEventListener('click', () => {
    if (!battle || !battle.currentQ || battle.phase !== 'fight') return;
    const q = battle.currentQ;
    if (q.direction === 'en2kr') {
      speakWord(q.speak, { reason: 'en2kr_manual' });
    } else if (q.hintUnlocked) {
      // Already unlocked on this question: free replay without additional deduction
      speakWord(q.speak, { reason: 'kr2en_replay_free' });
    } else {
      const res = (typeof consumeHint === 'function') ? consumeHint(currentUser) : { ok: false };
      if (!res.ok) {
        updateTtsHintButton();
        return;
      }
      q.hintUsed = true;
      q.hintUnlocked = true;
      updateTtsHintButton();
      speakWord(q.speak, { reason: 'kr2en_hint' });
    }
    _inlineTtsBtn.classList.remove('tts-rippling');
    void _inlineTtsBtn.offsetWidth;
    _inlineTtsBtn.classList.add('tts-rippling');
  });
}

document.getElementById('exitBattleBtn').addEventListener('click', () => {
  if (typeof cancelTts === 'function') cancelTts();
  stopStageBGM();
  battle = null;
  updateBossTopHpBar(null);
  showView('map');
  renderStageMap();
});

document.getElementById('openStageMapBtn').addEventListener('click', () => {
  stopStageBGM();
  battle = null;
  updateBossTopHpBar(null);
  showView('map');
  renderStageMap();
});


// Full-Size Character Selection Events
document.getElementById('openHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  openFullHeroSelect(currentUser.hero_class);
});
function previewHeroSwitch(idx) {
  selectHeroIdx = idx;
  previewFrame = 0; previewAccum = 0;
  renderFullHeroSelect();
}
document.getElementById('heroPrevBtn').addEventListener('click', () => {
  previewHeroSwitch((selectHeroIdx - 1 + HERO_ORDER.length) % HERO_ORDER.length);
  playTone(520, 0.06, 'sine');
});
document.getElementById('heroNextBtn').addEventListener('click', () => {
  previewHeroSwitch((selectHeroIdx + 1) % HERO_ORDER.length);
  playTone(580, 0.06, 'sine');
});
document.getElementById('fullSelectTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.fs-tab');
  if (!b) return;
  const idx = HERO_ORDER.indexOf(b.dataset.pick);
  if (idx >= 0) {
    previewHeroSwitch(idx);
    playTone(560, 0.06, 'sine');
  }
});

document.getElementById('confirmHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  const chosen = HERO_ORDER[selectHeroIdx];
  currentUser.hero_class = chosen;
  currentUser.needs_hero_select = false;
  if (typeof lockLocalHeroClass === 'function') lockLocalHeroClass(chosen);
  getClassEquipped(chosen);
  ensureHeroLoaded(chosen);
  saveCurrentUser('hero_selected:' + chosen);
  updateHUD();
  renderStageMap();
  showView('map');
  playTone(740, 0.14, 'triangle');
});
window.addEventListener('keydown', (e) => {
  const hsEl = document.getElementById('viewHeroSelect');
  if (!hsEl || hsEl.classList.contains('hidden')) return;
  if (e.key === 'ArrowLeft') document.getElementById('heroPrevBtn').click();
  else if (e.key === 'ArrowRight') document.getElementById('heroNextBtn').click();
  else if (e.key === 'Enter') document.getElementById('confirmHeroSelectBtn').click();
});

// Inventory & Dedicated Blacksmith Shop Modal Events
const openInventory = () => {
  if (!currentUser) return;
  if (typeof renderDiabloModal === 'function') renderDiabloModal();
  showView('inv');
};
const openShop = () => {
  if (!currentUser) return;
  if (typeof renderShopModal === 'function') renderShopModal('"장비를 골라보게!"');
  showView('shop');
};
document.getElementById('openDiabloInvBtn').addEventListener('click', openInventory);
document.getElementById('openShopModalBtn').addEventListener('click', openShop);

// Inventory filters & 1-Tap Direct Equip / Unequip
document.getElementById('invSlotFilters').addEventListener('click', (e) => {
  const b = e.target.closest('.if-btn');
  if (!b) return;
  invSlotFilter = b.dataset.ifilter;
  renderDiabloModal();
});
document.getElementById('diabloGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.inv-direct-btn');
  if (!btn || !currentUser) return;
  const act = btn.dataset.invact;
  const id = btn.dataset.id;
  const it = COSMETICS.find(c => c.id === id);
  if (!it) return;
  const eq = getClassEquipped(getActiveHeroClass());
  if (act === 'equip') {
    eq[it.slot] = id;
    playTone(620, 0.1, 'triangle');
  } else {
    eq[it.slot] = null;
    playTone(360, 0.08, 'sine');
  }
  saveCurrentUser();
  renderDiabloModal();
});
// Clicking equipped slot directly unequips it!
document.querySelectorAll('.eq-slot-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!currentUser) return;
    const sl = btn.dataset.eqslot;
    const eq = getClassEquipped(getActiveHeroClass());
    if (eq[sl]) {
      eq[sl] = null;
      playTone(360, 0.08, 'sine');
      saveCurrentUser();
      renderDiabloModal();
    }
  });
});

// Shop filters & 1-Tap Direct Buy / Equip!
document.getElementById('shopSlotFilters').addEventListener('click', (e) => {
  const b = e.target.closest('.sf-btn');
  if (!b) return;
  shopSlotFilter = b.dataset.sfilter;
  renderShopModal();
});
document.getElementById('shopToggleUnowned').addEventListener('click', () => {
  shopOnlyUnowned = !shopOnlyUnowned;
  renderShopModal();
});
document.getElementById('shopToggleAfford').addEventListener('click', () => {
  shopOnlyAfford = !shopOnlyAfford;
  renderShopModal();
});
const _shopSortModal = document.getElementById('shopSortModal');
document.getElementById('shopSortBtn').addEventListener('click', () => {
  if (typeof updateShopSortUI === 'function') updateShopSortUI();
  if (_shopSortModal) _shopSortModal.classList.remove('hidden');
});
document.getElementById('shopSortCloseBtn').addEventListener('click', () => {
  if (_shopSortModal) _shopSortModal.classList.add('hidden');
});
if (_shopSortModal) {
  _shopSortModal.addEventListener('click', (e) => {
    if (e.target === _shopSortModal) _shopSortModal.classList.add('hidden');
  });
}
document.getElementById('shopSortOptions').addEventListener('click', (e) => {
  const btn = e.target.closest('.shop-sort-opt');
  if (!btn) return;
  shopSortBy = btn.dataset.sort || 'tier_asc';
  if (_shopSortModal) _shopSortModal.classList.add('hidden');
  renderShopModal();
});

function openBuyConfirmModal(it) {
  pendingBuyItemId = it.id;
  const img = document.getElementById('buyConfirmImg');
  img.src = getItemImgSrc(it) || '';
  img.style.filter = '';
  document.getElementById('buyConfirmAura').className = `w-20 h-20 rounded-xl flex items-center justify-center item-aura-${it.rarity}`;
  document.getElementById('buyConfirmTier').textContent = `${it.rarLabel}`;
  document.getElementById('buyConfirmName').textContent = it.setName ? `[${it.setName}] ${it.name}` : it.name;
  document.getElementById('buyConfirmPrice').textContent = `가격: ${it.price.toLocaleString()}G`;
  const afterGold = Math.max(0, currentUser.gold - it.price);
  document.getElementById('buyConfirmAfter').textContent = `보유 골드: ${currentUser.gold.toLocaleString()}G → ${(currentUser.gold - it.price).toLocaleString()}G`;
  const spEl = document.getElementById('buyConfirmStatPreview');
  if (spEl && typeof simulateStatsWithItem === 'function') {
    const sim = simulateStatsWithItem(it);
    if (sim) {
      if (it.slot === 'weapon') {
        spEl.innerHTML = `⚔️ 공격력: ${sim.before.totalAtk} → ${sim.after.totalAtk} <span class="whitespace-nowrap">(${sim.dAtk >= 0 ? '+' : ''}${sim.dAtk} ${sim.dAtk >= 0 ? '▲' : '▼'})</span>`;
      } else {
        spEl.innerHTML = `❤️ 최대 체력: ${sim.before.maxHp.toLocaleString()} → ${sim.after.maxHp.toLocaleString()} (${sim.dHp >= 0 ? '+' : ''}${sim.dHp.toLocaleString()} ▲) · 🛡️ 방어력: ${sim.before.totalDef} → ${sim.after.totalDef} (+${sim.dDef})`;
      }
    }
  }
  document.getElementById('buyConfirmModal').classList.remove('hidden');
}

document.getElementById('buyCancelBtn').addEventListener('click', () => {
  pendingBuyItemId = null;
  document.getElementById('buyConfirmModal').classList.add('hidden');
});

document.getElementById('buyConfirmOkBtn').addEventListener('click', () => {
  if (!pendingBuyItemId || !currentUser) return;
  const id = pendingBuyItemId;
  pendingBuyItemId = null;
  document.getElementById('buyConfirmModal').classList.add('hidden');
  const it = COSMETICS.find(c => c.id === id);
  if (!it) return;
  if (currentUser.gold < it.price) {
    const need = (it.price - currentUser.gold).toLocaleString();
    renderShopModal(`"아쉽지만 ${need}G가 더 필요해요! 스테이지를 정복해 골드를 모아오세요."`);
    playTone(220, 0.12, 'square');
    return;
  }
  if (currentUser.owned_items.includes(id)) {
    renderShopModal(`"이미 보유하고 계신 장비예요!"`);
    return;
  }
  const shopBody = document.getElementById('shopScrollBody');
  const savedScrollTop = shopBody ? shopBody.scrollTop : 0;
  const eq = getClassEquipped(getActiveHeroClass());
  currentUser.gold -= it.price;
  currentUser.owned_items.push(id);
  eq[it.slot] = id;
  if (it.tier >= 17) unlockAchievement('legendary_collector');
  saveCurrentUser('shop_buy:' + id);
  playTone(784, 0.14, 'triangle');
  setTimeout(() => playTone(1046, 0.18, 'triangle'), 90);
  renderShopModal(`"훌륭한 선택입니다! ${it.name}${josa(it.name, '을', '를')} 구매하고 바로 장착해 드렸어요!"`);
  if (shopBody) shopBody.scrollTop = savedScrollTop;
});

document.getElementById('shopGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.shop-direct-btn');
  if (!btn || !currentUser) return;
  const act = btn.dataset.shopact;
  const id = btn.dataset.id;
  const it = COSMETICS.find(c => c.id === id);
  if (!it) return;
  const eq = getClassEquipped(getActiveHeroClass());

  const isOwnedNow = (currentUser.owned_items || []).includes(id);
  const lockInfoNow = (typeof getEquipmentUnlockInfo === 'function') ? getEquipmentUnlockInfo(it, currentUser) : { unlocked: true, label: '' };
  if (act === 'locked' || (act === 'buy' && !isOwnedNow && !lockInfoNow.unlocked)) {
    playTone(190, 0.14, 'square');
    renderShopModal(`"아직 해금되지 않은 장비예요! ${lockInfoNow.label} 후에 제작해 드릴게요."`);
    return;
  }
  if (act === 'buy') {
    if (currentUser.gold < it.price) {
      const need = (it.price - currentUser.gold).toLocaleString();
      renderShopModal(`"아쉽지만 ${need}G가 더 필요해요! 스테이지를 정복해 골드를 모아오세요."`);
      playTone(220, 0.12, 'square');
      return;
    }
    openBuyConfirmModal(it);
  } else if (act === 'equip') {
    eq[it.slot] = id;
    saveCurrentUser();
    playTone(620, 0.1, 'triangle');
    renderShopModal(`"${it.name}${josa(it.name, '을', '를')} 멋지게 장착하셨네요! 인벤토리에서 확인해 보세요."`);
  } else if (act === 'short') {
    const need = (it.price - currentUser.gold).toLocaleString();
    playTone(220, 0.12, 'square');
    renderShopModal(`"${it.name}${josa(it.name, '은', '는')} ${it.price.toLocaleString()}G예요! ${need}G만 더 모으면 살 수 있어요."`);
  }
});

// Account Popover Menu (Houses DB Refresh, App Install & Logout cleanly without header clutter!)
const shieldMenuBtn = document.getElementById('shieldMenuBtn');
const accMenuBtn = document.getElementById('accountMenuBtn');
const accPopover = document.getElementById('accountMenuPopover');
if (accPopover) {
  const toggleAccMenu = (e) => {
    e.stopPropagation();
    accPopover.classList.toggle('hidden');
  };
  if (shieldMenuBtn) shieldMenuBtn.addEventListener('click', toggleAccMenu);
  if (accMenuBtn) accMenuBtn.addEventListener('click', toggleAccMenu);
  document.addEventListener('click', (e) => {
    if (!accPopover.contains(e.target) &&
        !(shieldMenuBtn && shieldMenuBtn.contains(e.target)) &&
        !(accMenuBtn && accMenuBtn.contains(e.target))) {
      accPopover.classList.add('hidden');
    }
  });
}
const pushQuickBtn = document.getElementById('pushCloudQuickBtn');
if (pushQuickBtn) {
  pushQuickBtn.addEventListener('click', async () => {
    if (accPopover) accPopover.classList.add('hidden');
    if (!currentUser) return;
    if (currentUser.auth_provider === 'guest') {
      if (typeof showToast === 'function') showToast('게스트 계정은 기기 내부에만 저장됩니다. 이메일/ID 로그인을 이용해 주세요.');
      return;
    }
    const r = await saveCurrentUser('manual_cloud_save');
    if (typeof showToast === 'function') {
      if (r && r.ok) showToast('구글 시트 DB에 저장 완료! (' + currentUser.gold.toLocaleString() + 'G)');
      else showToast('DB 저장 실패: ' + ((r && r.error) || '로그아웃 후 다시 로그인해 주세요.'));
    }
  });
}
const pullQuickBtn = document.getElementById('pullCloudQuickBtn');
if (pullQuickBtn) {
  pullQuickBtn.addEventListener('click', async () => {
    if (accPopover) accPopover.classList.add('hidden');
    if (!currentUser) return;
    await pullUserFromCloud(currentUser.user_id);
    playTone(720, 0.08, 'sine');
  });
}

// Lobby Quick-Launch Current Stage Button
const contStBtn = document.getElementById('continueStageBtn');
if (contStBtn) {
  contStBtn.addEventListener('click', () => {
    const lv = Number(contStBtn.dataset.startlv || (currentUser && currentUser.unlocked_level) || 1);
    startStage(lv);
  });
}

// ==================== PWA INSTALL & URL ?api= AUTO-CONFIG ====================
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});
const installBtnEl = document.getElementById('installAppBtn');
if (installBtnEl) {
  installBtnEl.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
    } else {
      document.getElementById('installGuideModal').classList.remove('hidden');
    }
  });
}
const closeInst = () => document.getElementById('installGuideModal').classList.add('hidden');
const cBtn = document.getElementById('closeInstallGuideBtn');
const oBtn = document.getElementById('okInstallGuideBtn');
if (cBtn) cBtn.addEventListener('click', closeInst);
if (oBtn) oBtn.addEventListener('click', closeInst);

// Auto-configure backend URL if shared via ?api=https://script.google.com/...
try {
  const params = new URLSearchParams(window.location.search);
  const apiParam = params.get('api');
  if (apiParam && apiParam.startsWith('https://')) {
    const curCfg = getCfg();
    curCfg.gasUrl = apiParam.trim();
    saveCfg(curCfg);
  }
} catch {}

// Register Service Worker on https/http origins (GitHub Pages PWA)
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  let _swReloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (_swReloading) return;
    _swReloading = true;
    window.location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
}

(function initHeroPortraitsNow(){
  const lImg = document.getElementById('loginHeroImg'); if (lImg) lImg.src = HERO_PORTRAIT_SRC;
  const dImg = document.getElementById('diabloHeroPortrait'); if (dImg) dImg.src = HERO_PORTRAIT_SRC;
  const mImg = document.getElementById('mapActiveHeroImg'); if (mImg) mImg.src = HERO_PORTRAIT_SRC;
})();
window.onload = () => {
  document.getElementById('loginHeroImg').src = HERO_PORTRAIT_SRC;
  document.getElementById('diabloHeroPortrait').src = HERO_PORTRAIT_SRC;
  const mImgEl = document.getElementById('mapActiveHeroImg'); if (mImgEl) mImgEl.src = HERO_PORTRAIT_SRC;
  renderSavedAccounts();
  try {
    const savedUid = localStorage.getItem(STORAGE_SESSION_KEY);
    const db = getUsersDB();
    if (savedUid && db[savedUid]) {
      finishLogin(db[savedUid]);
      pullUserFromCloud(savedUid);
    }
  } catch {}
  updateCloudStatusUI();
  if (typeof syncLiveBalanceFromCloud === 'function') syncLiveBalanceFromCloud();
  startGameLoopIfNeeded();
};
  
// ==================== QA v24 EXTRA UX & RESILIENCE LISTENERS ====================
// Restore persisted BGM preference
try {
  const _c = getCfg();
  if (_c && _c.bgm === false) {
    bgmEnabled = false;
    const lbl = document.getElementById('bgmToggleLabel');
    if (lbl) lbl.textContent = 'OFF';
    const btn = document.getElementById('bgmToggleBtn');
    if (btn) btn.classList.add('opacity-60');
  }
} catch {}

// Password toggle & Enter submit
const _tPwBtn = document.getElementById('togglePwBtn');
if (_tPwBtn) {
  _tPwBtn.addEventListener('click', () => {
    const inp = document.getElementById('authPwInput');
    if (!inp) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    _tPwBtn.textContent = show ? '숨김' : '보기';
  });
}
['authIdInput', 'authPwInput', 'authNickInput'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('keydown', (e) => { if (e.key === 'Enter') document.getElementById('authSubmitBtn').click(); });
});

// Hero select swipe gesture (UX-052)
const _hStage = document.getElementById('fullHeroStage');
if (_hStage) {
  let _sx = 0;
  _hStage.addEventListener('touchstart', (e) => { _sx = e.touches && e.touches[0] ? e.touches[0].clientX : 0; }, { passive: true });
  _hStage.addEventListener('touchend', (e) => {
    const ex = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : 0;
    const dx = ex - _sx;
    if (Math.abs(dx) > 40) {
      document.getElementById(dx < 0 ? 'heroNextBtn' : 'heroPrevBtn').click();
    }
  }, { passive: true });
}

// Monster Codex modal events
const _openCodex = document.getElementById('openCodexBtn');
const _closeCodex = document.getElementById('closeCodexBtn');
if (_openCodex) _openCodex.addEventListener('click', () => { renderCodexModal(); document.getElementById('codexModal').classList.remove('hidden'); });
if (_closeCodex) _closeCodex.addEventListener('click', () => { document.getElementById('codexModal').classList.add('hidden'); });
const _codexGrid = document.getElementById('codexGrid');
if (_codexGrid) _codexGrid.addEventListener('click', (e) => {
  const b = e.target.closest('.codex-speak-btn');
  if (b && b.dataset.speak) speakWord(b.dataset.speak);
});
const _resWrongList = document.getElementById('resWrongList');
if (_resWrongList) _resWrongList.addEventListener('click', (e) => {
  const b = e.target.closest('.res-speak-btn');
  if (b && b.dataset.speak) speakWord(b.dataset.speak);
});

// Online reconnect auto-sync (IT-101, UX-119)
window.addEventListener('online', () => {
  if (currentUser && currentUser.auth_provider !== 'guest') {
    showToast('온라인 복귀 — 클라우드 동기화 중...');
    saveCurrentUser('online_reconnect_sync');
  }
});
window.addEventListener('offline', () => {
  showToast('오프라인 모드로 전환되었습니다 (로컬 자동 저장)');
});

// Visibility change dt-spike guard (IT-108)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) lastTs = 0;
});

// Hardware Back (popstate) modal/battle guard (IT-117)
window.addEventListener('popstate', () => {
  for (const mid of ['buyConfirmModal', 'shopModal', 'diabloModal', 'codexModal', 'googleModal', 'battleResultModal']) {
    const m = document.getElementById(mid);
    if (m && !m.classList.contains('hidden')) {
      m.classList.add('hidden');
      return;
    }
  }
  if (battle) {
    stopStageBGM();
    battle = null;
    showView('map');
    renderStageMap();
  }
});

  

// v64: Lobby School-Tier Filter Tabs Listener
const _stierTabs = document.getElementById('stageTierTabs');
if (_stierTabs) {
  _stierTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.stier-btn');
    if (!btn) return;
    activeStageTier = btn.dataset.stier;
    renderStageMap();
  });
}

// ==================== RC1: IDIOM DUNGEON & REVENGE BOSS LAUNCHERS ====================
function startIdiomDungeon(tierId) {
  if (typeof dismissToast === 'function') dismissToast();
  const st = IDIOM_STAGES.find(s => s.id === tierId) || IDIOM_STAGES[0];
  if (typeof window.getIdiomUnlockState === 'function') {
    const uState = window.getIdiomUnlockState(st);
    if (!uState.unlocked) {
      if (typeof showBattleBanner === 'function') showBattleBanner(uState.lockMsg, 1800);
      return;
    }
  }
  const pool = buildPriorityIdiomPool(st.id);
  if (!pool.length) return;
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'idiom',
    heroClass: _lockedHc,
    st,
    pool,
    wordIdx: 0,
    runUsedWords: new Set(),
    newlyMasteredSet: new Set(),
    wave: 1,
    maxWaves: 5,
    playerStats: getCurrentHeroStats(st.lv),
    hp: getCurrentHeroStats(st.lv).maxHp,
    maxHp: getCurrentHeroStats(st.lv).maxHp,
    ult: 0,
    bossHp: st.bossHp,
    bossMaxHp: st.bossHp,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 600,
    enemyShake: 0,
    phase: 'approach',
    timer: st.time,
    maxTimer: st.time,
    isDouble: false,
    isBoss: false,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    bgVfxList: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  updateHUD();
  if (typeof closeAttendanceModal === 'function') closeAttendanceModal();
  showView('battle');
  setupWave();
  if (bgmEnabled) startStageBGM(st.lv);
  startGameLoopIfNeeded();
}

function startRevengeBossBattle() {
  const wrongs = (currentUser && Array.isArray(currentUser.wrong_words)) ? currentUser.wrong_words : [];
  if (wrongs.length < 3) return;
  const lv = Math.max(1, Math.min(12, currentUser.unlocked_level || 1));
  const baseSt = STAGES.find(s => s.lv === lv) || STAGES[0];
  const revPool = shuffle(wrongs.map(w => [w.word, w.meaning, (w.isIdiom || w.word.includes(' ')) ? 'idiom' : 'word']));
  const combinedPool = revPool;
  const bossHp = Math.max(120, Math.min(4, wrongs.length) * Math.max(40, getCurrentHeroStats(lv).totalAtk));
  const revSt = { ...baseSt, name: '오답 복수전 · 망각의 제단', bossName: '망각의 복수 보스', bossHp, bossDef: Math.round((baseSt.bossDef || 15) * 0.5), bossTime: 50, reward: 200 };
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'revenge',
    heroClass: _lockedHc,
    st: revSt,
    pool: combinedPool,
    wordIdx: 0,
    wave: 1,
    maxWaves: 1,
    playerStats: getCurrentHeroStats(lv),
    hp: getCurrentHeroStats(lv).maxHp,
    maxHp: getCurrentHeroStats(lv).maxHp,
    ult: 1,
    bossHp,
    bossMaxHp: bossHp,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 560,
    enemyShake: 0,
    phase: 'approach',
    timer: 50,
    maxTimer: 50,
    isDouble: false,
    isBoss: true,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    bgVfxList: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(revSt.bg);
  ensureMonLoaded(revSt.boss);
  updateHUD();
  if (typeof closeAttendanceModal === 'function') closeAttendanceModal();
  showView('battle');
  setupWave();
  if (bgmEnabled) startStageBGM(lv);
  startGameLoopIfNeeded();
}

function renderIdiomModal() {
  const listEl = document.getElementById('idiomTierList');
  if (listEl) {
    listEl.innerHTML = IDIOM_STAGES.map(it => {
      const uState = (typeof window.getIdiomUnlockState === 'function')
        ? window.getIdiomUnlockState(it)
        : { unlocked: true, isCleared: false, lockMsg: '' };
      return `
      <div class="f-subbox p-2.5 flex items-center justify-between gap-2 ${uState.unlocked ? '' : 'opacity-70'}">
        <div class="min-w-0">
          <div class="text-xs font-black text-amber-950">${it.name}</div>
          <div class="text-[10px] font-bold text-amber-900/85">${it.shortLabel || it.id} · 보상 ${Math.round(it.reward * 1.5).toLocaleString()}G${uState.unlocked ? ' · 무제한 자유 입장' : ' · ' + uState.lockMsg}</div>
        </div>
        <button data-idiom-id="${it.id}" ${uState.unlocked ? '' : 'disabled'} class="idiom-start-btn px-3 py-1.5 ${uState.unlocked ? 'fantasy-btn-gold' : 'f-btn-wood opacity-60 cursor-not-allowed'} text-[11px] font-black whitespace-nowrap shrink-0">${uState.unlocked ? '입장' : `${uiIcon('lock', 'ui-ic-xs')} 잠김`}</button>
      </div>`;
    }).join('');
  }
}

const _openIdiomBtn = document.getElementById('openIdiomDungeonBtn');
if (_openIdiomBtn) _openIdiomBtn.addEventListener('click', () => { renderIdiomModal(); document.getElementById('idiomModal').classList.remove('hidden'); });
const _closeIdiomBtn = document.getElementById('closeIdiomModalBtn');
if (_closeIdiomBtn) _closeIdiomBtn.addEventListener('click', () => { document.getElementById('idiomModal').classList.add('hidden'); });
const _idiomList = document.getElementById('idiomTierList');
if (_idiomList) _idiomList.addEventListener('click', (e) => {
  const b = e.target.closest('.idiom-start-btn');
  if (!b || b.disabled) return;
  document.getElementById('idiomModal').classList.add('hidden');
  updateSpecialDungeonBar();
  startIdiomDungeon(b.dataset.idiomId);
});
const _openRevBtn = document.getElementById('openRevengeBossBtn');
if (_openRevBtn) _openRevBtn.addEventListener('click', () => { startRevengeBossBattle(); });

// ==================== RC28: ATTENDANCE MODAL BINDINGS ====================
const _openAttBtn = document.getElementById('openAttendanceBtn');
if (_openAttBtn) _openAttBtn.addEventListener('click', () => { if (typeof openAttendanceModal === 'function') openAttendanceModal(); });
const _closeAttBtn = document.getElementById('closeAttendanceModalBtn');
if (_closeAttBtn) _closeAttBtn.addEventListener('click', () => { if (typeof closeAttendanceModal === 'function') closeAttendanceModal(); });
const _attModal = document.getElementById('attendanceModal');
if (_attModal) _attModal.addEventListener('click', (e) => { if (e.target === _attModal && typeof closeAttendanceModal === 'function') closeAttendanceModal(); });
const _claimAttBtn = document.getElementById('btnClaimAttendance');
if (_claimAttBtn) _claimAttBtn.addEventListener('click', () => { if (typeof claimDailyAttendance === 'function') claimDailyAttendance(currentUser); });
const _graceAttBtn = document.getElementById('btnUseGracePass');
if (_graceAttBtn) _graceAttBtn.addEventListener('click', () => { if (typeof useWeeklyGracePass === 'function') useWeeklyGracePass(currentUser); });
