// === js/battle-engine.js ===
// 웨이브 진행·영단어 문제 출제·전투 판정·스테이지 클리어
function startStage(lv) {
  const st = STAGES.find(s => s.lv === lv);
  const pool = shuffle(VOCAB[String(lv)] || VOCAB['1']);
  battle = {
    mode: 'normal',
    st,
    pool,
    wordIdx: 0,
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
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  (st.monPool || []).forEach(mk => ensureMonLoaded(mk));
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
  document.getElementById('battleLevelTag').textContent = b.mode === 'idiom' ? `${_shortGrade}` : b.mode === 'revenge' ? '⚔️복수전' : getShortGradeLabel(b.st.lv);
  document.getElementById('battleWaveText').innerHTML = b.isBoss ? '👑 BOSS' : `W${b.wave}/${b.maxWaves - 1}`;
  const _bhw = document.getElementById('bossHpWrap'); if (_bhw) _bhw.classList.toggle('hidden', !b.isBoss);
  updateBattleHUD();
  buildQuestion();
}

function buildQuestion() {
  const b = battle;
  const pool = b.pool;
  const pick = () => {
    if (b.wordIdx >= pool.length) {
      let reshuffled = shuffle(pool);
      if (reshuffled.length > 1 && reshuffled[0][0] === b.lastWord) {
        [reshuffled[0], reshuffled[1]] = [reshuffled[1], reshuffled[0]];
      }
      b.pool = reshuffled;
      b.wordIdx = 0;
    }
    const w = b.pool[b.wordIdx++];
    b.lastWord = w[0];
    return w;
  };
  if (b.isDouble) {
    const w1 = pick();
    let w2 = pick();
    let guard = 0;
    while (w2[0] === w1[0] && guard++ < 10) w2 = pick();
    const others = shuffle(pool.filter(x => x[0] !== w1[0] && x[0] !== w2[0]));
    const d0 = (others[0] || ['sun'])[0], d1 = (others[1] || ['cup'])[0], d2 = (others[2] || ['dog'])[0], d3 = (others[3] || ['pen'])[0];
    const correctTxt = `${w1[0]} + ${w2[0]}`;
    const candSet = new Set([correctTxt]);
    const rawOpts = [{ text: correctTxt, ok: true }];
    for (const c of [`${w1[0]} + ${d0}`, `${d1} + ${w2[0]}`, `${d2} + ${d3}`, `${d0} + ${d2}`, `${d1} + ${d3}`]) {
      if (rawOpts.length >= 4) break;
      if (!candSet.has(c)) { candSet.add(c); rawOpts.push({ text: c, ok: false }); }
    }
    const opts = shuffle(rawOpts);
    const k1 = w1[1].split('/')[0].trim(), k2 = w2[1].split('/')[0].trim();
    b.currentQ = { prompt: `${k1} + ${k2}`, promptParts: [k1, k2], speak: `${w1[0]}, ${w2[0]}`, opts, word: w1[0], meaning: k1, word2: w2[0], meaning2: k2 };
    b.maxTimer = b.st.doubleTime || (b.st.time + 5);
  } else {
    const w = pick();
    const isIdiomQ = (b.mode === 'idiom') || (b.mode === 'revenge' && (w[2] === 'idiom' || (w[0] || '').includes(' ')));
    let dSource = pool;
    if (b.mode === 'revenge') {
      if (isIdiomQ) {
        dSource = [].concat(IDIOMS.I1 || [], IDIOMS.I2 || [], IDIOMS.I3 || [], IDIOMS.I4 || []);
      } else {
        const lvKey = String(Math.max(1, Math.min(12, b.st.lv || 1)));
        dSource = (VOCAB[lvKey] || VOCAB['1'] || []).filter(x => !x[0].includes(' '));
      }
    }
    const firstChar = (w[0] || '').trim().toLowerCase().charAt(0);
    const cands = shuffle(dSource.filter(x => x[0] !== w[0] && (isIdiomQ ? true : !x[0].includes(' '))));
    // Ensure distractors do NOT all share the same first letter as the answer!
    const diffStart = cands.filter(x => (x[0] || '').trim().toLowerCase().charAt(0) !== firstChar);
    const distractors = [];
    const usedTxt = new Set([w[0]]);
    for (const d of (diffStart.length >= 3 ? diffStart : cands)) {
      if (distractors.length >= 3) break;
      if (!usedTxt.has(d[0])) { usedTxt.add(d[0]); distractors.push(d); }
    }
    for (const d of cands) {
      if (distractors.length >= 3) break;
      if (!usedTxt.has(d[0])) { usedTxt.add(d[0]); distractors.push(d); }
    }
    const opts = shuffle([
      { text: w[0], ok: true },
      ...distractors.map(d => ({ text: d[0], ok: false }))
    ]);
    b.currentQ = { prompt: w[1], speak: w[0], opts, word: w[0], meaning: w[1], qType: isIdiomQ ? 'idiom' : 'word' };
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
  if (b.currentQ.promptParts) {
    qpEl.innerHTML = `<span class="wq-double-word">${b.currentQ.promptParts[0]}</span><span class="wq-double-plus">+</span><span class="wq-double-word">${b.currentQ.promptParts[1]}</span>`;
  } else {
    qpEl.textContent = b.currentQ.prompt;
  }
  clearWrongFeedbackBar();
  const cgEl = document.getElementById('choicesGrid');
  cgEl.classList.remove('quiz-clearing');
  const isVerticalChoices = (b.mode === 'idiom') || (b.currentQ && b.currentQ.qType === 'idiom');
  cgEl.classList.toggle('choices-vertical', !!isVerticalChoices);
  const bcmEl = document.getElementById('bossClearedMsg');
  if (bcmEl) bcmEl.classList.add('hidden');
  cgEl.innerHTML = b.currentQ.opts.map((o, idx) => `
    <button data-idx="${idx}" class="choice-btn f-btn-sky font-black transition">${o.text}</button>
  `).join('');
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
  if (cBtn) {
    const hc = getActiveHeroClass();
    const skSrc = `./assets/ui/ult_skill_${hc}.png?v=rc9`;
    if (skImg && !skImg.src.includes(`ult_skill_${hc}.png`)) skImg.src = skSrc;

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
  const activeHc = getActiveHeroClass();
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
    spawnFloatingText(dmgLabel, b.enemyX, 230, dmgColor);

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
      spawnFloatingText(`+${bonusSec}s`, b.enemyX + 40, 195, '#38bdf8');
      updateBattleHUD();
      if (b.bossHp <= 0) {
        const cg = document.getElementById('choicesGrid');
        if (cg) {
          cg.classList.add('quiz-clearing');
          cg.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
        }
        const bcm = document.getElementById('bossClearedMsg');
        if (bcm) bcm.classList.remove('hidden');
        spawnEnemyDeath(true, '👑 BOSS SLAIN!');
        setTimeout(() => { if (battle) stageClear(); }, 1050);
      } else {
        b.enemyShake = 1.0;
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, 580);
      }
    } else {
      const anyAlive = (b.enemies || []).some(en => en.currentHp > 0);
      if (anyAlive) {
        // Multi-hit survival loop: enemy survives with remaining HP -> new quiz in 0.6s!
        b.enemyShake = 1.0;
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        updateBattleHUD();
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, 600);
        return;
      }
      const g = calcMonsterGold(b.st.lv, b.isDouble, isUltHit, b.isFever, b.lastWasCritical);
      b.earnedGold += g;
      currentUser.gold += g;
      saveCurrentUser();
      updateHUD();
      spawnEnemyDeath(false, b.isDouble ? `⚔️ DOUBLE KILL! +${g}G` : `💥 DEFEAT! +${g}G`);
      setTimeout(() => {
        if (!battle) return;
        if (b.hasPotion) {
          b.potionFly = { t: 0, dur: 0.52, startX: b.enemyX + 75, startY: 384 - 115, absorbed: false, trail: [] };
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
      }, 700);
    }
  };

  if (anim === 'attack1' || anim === 'attack2' || anim === 'ultimate') {
    const _stats = b.playerStats || getCurrentHeroStats(b.st.lv);
    const _isCritHit = !isUlt && !!b.lastWasCritical;
    const _dmgInfo = calcPlayerDamageAgainstTarget(_stats, b.st, !!b.isBoss, _isCritHit, isUlt, !!b.isFever);
    const dmg = _dmgInfo.finalPlayerDmg;
    b._lastDefBlocked = _dmgInfo.defBlocked;

    if (activeHc === 'knight') {
      // KNIGHT MELEE DASH-STRIKE-RETURN (Swings EXACTLY ONCE right in front of enemy!)
      const targetX = b.enemyX - (b.isBoss ? 150 : 95);
      b.heroAnim = 'run';
      b.heroFrame = 0;
      b.heroAccum = 0;
      b.meleeDash = {
        stage: 'dashIn',
        t: 0,
        dashInDur: 0.22,
        strikeDur: strikeMs / 1000,
        dashBackDur: 0.24,
        startX: b.baseHeroX,
        targetX: targetX,
        strikeAnim: anim,
        isUlt: isUlt,
        hitDone: false,
        onDone: () => finishDamageResolution(dmg, _isCritHit, isUlt)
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
      b.vfx = {
        hero: activeHc,
        type: vType,
        elapsed: 0,
        delay: activeHc === 'mage' ? (isUlt ? 0.35 : 0.22) : (isUlt ? 0.42 : 0.24),
        fps: activeHc === 'mage' ? (isUlt ? 20 : 14) : (isUlt ? 18 : 16),
        frames: vFrames,
        hitTriggered: false
      };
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

    const totalMs = (isUlt && (activeHc === 'archer' || activeHc === 'mage')) ? Math.max(strikeMs, 1480) : (strikeMs + 140);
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
      recordWrongWord(b.currentQ.word, b.currentQ.meaning || b.currentQ.prompt, b.st.lv);
      if (b.currentQ.word2) recordWrongWord(b.currentQ.word2, b.currentQ.meaning2 || '', b.st.lv);
      showWrongReviewToast(b.currentQ.word2 ? `${b.currentQ.word} + ${b.currentQ.word2}` : b.currentQ.word, b.currentQ.prompt, b.currentQ.speak);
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
  const bonus = b.mode === 'idiom' ? Math.round((b.st.reward || 650) * 1.5) : b.mode === 'revenge' ? 200 : b.st.reward;
  b.earnedGold = (b.earnedGold || 0) + bonus;
  currentUser.gold += bonus;
  if (b.mode === 'normal') {
    if (!currentUser.cleared_levels.includes(b.st.lv)) currentUser.cleared_levels.push(b.st.lv);
    if (currentUser.unlocked_level <= b.st.lv && b.st.lv < 12) currentUser.unlocked_level = b.st.lv + 1;
  }
  if (b.noDamage) unlockAchievement('no_damage');
  saveCurrentUser('stage_clear:Lv' + b.st.lv);
  updateHUD();
  stopStageBGM();
  playHeroAudio(getActiveHeroClass(), 'v_victory', 0.95);
  showBattleBanner(`🏆 스테이지 클리어! +${bonus}G 획득`, 1800);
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
    const W = gCanvas.width, H = gCanvas.height;
    const groundY = 384;
    const _cRect = gCanvas.getBoundingClientRect();
    const _visW = (_cRect.width > 0 && _cRect.height > 0) ? Math.min(W, H * (_cRect.width / _cRect.height)) : W;
    const _visLeft = (W - _visW) / 2;
    const _visRight = (W + _visW) / 2;
    const _dynMobSz = 106;
    const _dynDoubleSz = 90;
    const _dynBossSz = Math.min(202, Math.max(162, Math.round(_dynMobSz * 1.88)));
    b.baseHeroX = Math.round(_visLeft + Math.max(32, _visW * 0.125));
    const _d1X = Math.round(_visLeft + _visW * 0.70);
    const _d2X = Math.round(Math.min(_visLeft + _visW * 0.87, _visRight - _dynDoubleSz * 0.5 - 8));
    b.doubleX1 = _d1X;
    b.doubleX2 = _d2X;
    b.targetEnemyX = b.isBoss
      ? Math.round(Math.min(_visLeft + _visW * 0.82, _visLeft + _visW * 0.95 - _dynBossSz * 0.5, _visRight - _dynBossSz * 0.5 - 16))
      : b.isDouble
        ? Math.round((_d1X + _d2X) / 2)
        : Math.round(Math.min(_visLeft + _visW * 0.83, _visRight - _dynMobSz * 0.5 - 12));
    if (b.phase !== 'approach') b.enemyX = b.targetEnemyX;
    // Per-hero sprite frame ticker (Knight 30fps / Archer 10fps / Mage 9fps)
    const activeHc = getActiveHeroClass();
    const hMeta = HERO_META[activeHc];
    const maxF = (hMeta.frames && hMeta.frames[b.heroAnim]) || 4;
    const animFps = getHeroAnimFps(hMeta, b.heroAnim);
    b.heroAccum += dt * animFps;
    if (b.heroAccum >= 1) {
      const step = Math.floor(b.heroAccum);
      b.heroAccum -= step;
      if (ONE_SHOT_ANIMS.has(b.heroAnim)) {
        b.heroFrame = Math.min(maxF - 1, b.heroFrame + step);
      } else {
        b.heroFrame = (b.heroFrame + step) % maxF;
      }
    }

    if (b.phase === 'approach') {
      b.scrollX += dt * 210;
      b.enemyX -= dt * 360;
      if (b.enemyX <= b.targetEnemyX) {
        b.enemyX = b.targetEnemyX;
        b.phase = 'fight';
        b.heroAnim = 'idle';
        b.heroFrame = 0;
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
        if (!md.hitDone && md.t >= md.strikeDur * 0.42) {
          md.hitDone = true;
          b.enemyShake = md.isUlt ? 1.6 : 1.1;
          playTone(md.isUlt ? 840 : 600, 0.15, 'triangle');
        }
        if (md.t >= md.strikeDur) {
          md.stage = 'dashBack';
          md.t = 0;
          b.heroAnim = 'run';
          b.heroFrame = 0;
          b.heroAccum = 0;
        }
      } else if (md.stage === 'dashBack') {
        const p = Math.min(1, md.t / md.dashBackDur);
        const ease = p * (2 - p);
        b.heroX = md.targetX + (md.startX - md.targetX) * ease;
        if (p >= 1) {
          b.heroX = md.startX;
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
    if (bg && bg.complete && bg.naturalWidth) {
      const tileW = Math.round(W * 1.26);
      const period = tileW * 2;
      const rawScroll = Number.isFinite(b.scrollX) ? b.scrollX : 0;
      const shift = (((rawScroll * 0.55) + 120) % period + period) % period;
      for (let k = 0; ; k++) {
        const tx = -shift + k * tileW;
        if (tx >= W) break;
        if (tx + tileW <= 0) continue;
        if (k % 2 === 0) {
          gCtx.drawImage(bg, tx, 0, tileW, H);
        } else {
          gCtx.save();
          gCtx.translate(tx + tileW, 0);
          gCtx.scale(-1, 1);
          gCtx.drawImage(bg, 0, 0, tileW, H);
          gCtx.restore();
        }
      }
    }

    // Ground dark vignette strip
    gCtx.fillStyle = 'rgba(0,0,0,0.32)';
    gCtx.fillRect(0, groundY, W, H - groundY);

    // 1) Draw ENEMY Sprite(s) FIRST so Knight's dash-attack & slash ALWAYS appear IN FRONT OF monsters!
    const monKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const mImg = ensureMonLoaded(monKey);
    const mShake = b.enemyShake > 0 ? Math.sin(ts * 0.08) * 10 * b.enemyShake : 0;
    const mBob = b.enemyDeath ? 0 : Math.sin(ts * 0.005) * 5;
    let dProg = 0;
    if (b.enemyDeath) {
      b.enemyDeath.t += dt;
      dProg = Math.min(1, b.enemyDeath.t / b.enemyDeath.dur);
    }
    // Monsters whose raw sprite faces RIGHT must be horizontally flipped to face the HERO on the LEFT!
    const FLIP_MONSTERS = new Set(['skeleton', 'lich', 'emperor']);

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
      // Guarantee boss never clips past right edge on narrow mobile viewports
      if (isBossUnit && b.phase !== 'approach') {
        curEx = Math.min(curEx, _visRight - sz * 0.5 - 16);
      }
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
        gCtx.drawImage(dStrip, frameIdx * fw, 0, fw, fh, knockX - drawSz / 2 + hitJitter, groundY - drawSz + 12, drawSz, drawSz);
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
        gCtx.drawImage(dStrip, 0, 0, fw, fh, curEx - drawSz / 2 + mShake, groundY - drawSz + 12, drawSz, drawSz);
      } else if (mImg && mImg.complete && mImg.naturalWidth) {
        if (b.enemyShake > 0.08) void 0;
        else if (enemyAttackGlow > 0.4) void 0;
        // Pivot at monster's feet for natural lean/lunge/squash-stretch & facing-left flip!
        gCtx.translate(curEx + mShake, groundY + 8 + curBob);
        gCtx.rotate(enemyAttackRot);
        gCtx.scale(sx, sy);
        gCtx.drawImage(mImg, -sz / 2, -sz, sz, sz);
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
      if (!b.enemyDeath && b.enemies && b.enemies[0]) {
        drawUnitHpBar((_visLeft + _visRight) / 2, 46, Math.min(220, Math.round(_visW * 0.56)), 14, b.enemies[0], false, b.st.bossName || 'BOSS');
      }
    } else if (b.isDouble) {
      const _offD = b.enemyX - b.targetEnemyX;
      const _ex1 = b.doubleX1 + _offD;
      const _ex2 = b.doubleX2 + _offD;
      // Draw back monster (Y - 14px) first, then front monster (Y = baseline) for crisp RPG depth!
      drawEnemy(_ex2, Math.round(_dynDoubleSz * 0.94), false, -14);
      drawEnemy(_ex1, _dynDoubleSz, false, 0);
      if (!b.enemyDeath && b.enemies) {
        const _hp1Y = groundY - _dynDoubleSz - 10;
        const _hp2Y = groundY - _dynDoubleSz - 32;
        if (b.enemies[0]) drawUnitHpBar(_ex1, _hp1Y, 64, 7, b.enemies[0], false);
        if (b.enemies[1]) drawUnitHpBar(_ex2, _hp2Y, 64, 7, b.enemies[1], false);
      }
    } else {
      drawEnemy(b.enemyX, _dynMobSz, false);
      if (!b.enemyDeath && b.enemies && b.enemies[0]) {
        drawUnitHpBar(b.enemyX, groundY - _dynMobSz - 12, 80, 8, b.enemies[0], !!b.hasPotion);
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
      const ds = 196;
      gCtx.save();
      gCtx.imageSmoothingEnabled = true;
      gCtx.imageSmoothingQuality = 'high';
      let drawX = heroX;
      let drawY = groundY - ds + 11;
      if (b.heroHurtRecoil > 0) {
        b.heroHurtRecoil = Math.max(0, b.heroHurtRecoil - dt * 2.8);
        drawX -= b.heroHurtRecoil * 20;
        if (b.heroHurtRecoil > 0.45) gCtx.globalAlpha = 0.78;
      }
      if (b.meleeDash && b.meleeDash.stage === 'dashBack') {
        drawY -= Math.sin((b.meleeDash.t / b.meleeDash.dashBackDur) * Math.PI) * 24;
      }
      const cols = Math.max(1, Math.floor(strip.naturalWidth / CELL_SZ));
      const rows = Math.max(1, Math.floor(strip.naturalHeight / CELL_SZ));
      const metaF = (hMeta.frames && hMeta.frames[b.heroAnim]) || (cols * rows);
      const maxF = Math.max(1, Math.min(metaF, cols * rows));
      const safeF = ONE_SHOT_ANIMS.has(b.heroAnim)
        ? Math.min(b.heroFrame, maxF - 1)
        : (b.heroFrame % maxF);
      const srcX = (safeF % cols) * CELL_SZ;
      const srcY = Math.floor(safeF / cols) * CELL_SZ;
      gCtx.drawImage(strip, srcX, srcY, CELL_SZ, CELL_SZ, drawX - ds / 2, drawY, ds, ds);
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
          const flyFrames = isMageUlt ? 9 : 7;
          const isFlying = (flyFrames > 0 && vfIdx < flyFrames);
          const vsz = isUltVfx ? (isFlying ? 175 : 255) : 165;
          // RC9: Exact weapon muzzle origin (Mage crystal staff tip / Ranger bow center) & PURE LINEAR trajectory!
          const heroDs = 196;
          const heroDrawY = groundY - heroDs + 11;
          const startX = heroX + (activeHc === 'mage' ? Math.round(heroDs * 0.37) : Math.round(heroDs * 0.35));
          const startY = heroDrawY + (activeHc === 'mage' ? Math.round(heroDs * 0.47) : Math.round(heroDs * 0.44));
          const targetX = b.enemyX - (b.isBoss ? 36 : 16);
          const targetY = groundY - (b.isBoss ? 115 : 86);
          const dxLine = targetX - startX;
          const dyLine = targetY - startY;
          const lineDist = Math.hypot(dxLine, dyLine) || 1;
          const ux = dxLine / lineDist;
          const uy = dyLine / lineDist;
          const flyAngle = Math.atan2(dyLine, dxLine);

          let vx, vy;
          if (isFlying) {
            const flyT = Math.min(1, (t * b.vfx.fps) / flyFrames);
            vx = startX + flyT * dxLine;
            vy = startY + flyT * dyLine;
            // Straight-line glowing projectile flight trail from exact weapon muzzle to monster center
            gCtx.save();
            const traveled = flyT * lineDist;
            const tailLen = Math.min(traveled, isMageUlt ? 185 : 120);
            const tailX = vx - ux * tailLen;
            const tailY = vy - uy * tailLen;
            const tCol = isMageUlt ? 'rgba(253,224,71,' : (activeHc === 'mage' ? 'rgba(125,211,252,' : 'rgba(52,211,153,');
            const grad = gCtx.createLinearGradient(tailX, tailY, vx, vy);
            grad.addColorStop(0, tCol + '0)');
            grad.addColorStop(0.55, isMageUlt ? 'rgba(125,211,252,0.68)' : tCol + '0.58)');
            grad.addColorStop(0.85, tCol + '0.92)');
            grad.addColorStop(1, 'rgba(255,255,255,0.98)');
            gCtx.strokeStyle = grad;
            gCtx.lineWidth = isMageUlt ? 15 : (isUltVfx ? 9 : 5.5);
            gCtx.lineCap = 'round';
            gCtx.beginPath();
            gCtx.moveTo(tailX, tailY);
            gCtx.lineTo(vx, vy);
            gCtx.stroke();
            if (isMageUlt) {
              const orbGrad = gCtx.createRadialGradient(vx, vy, 4, vx, vy, 40);
              orbGrad.addColorStop(0, 'rgba(255,255,255,1)');
              orbGrad.addColorStop(0.32, 'rgba(254,240,138,0.95)');
              orbGrad.addColorStop(0.68, 'rgba(125,211,252,0.55)');
              orbGrad.addColorStop(1, 'rgba(125,211,252,0)');
              gCtx.fillStyle = orbGrad;
              gCtx.beginPath();
              gCtx.arc(vx, vy, 40, 0, Math.PI * 2);
              gCtx.fill();
              gCtx.fillStyle = 'rgba(255,255,245,0.95)';
              gCtx.beginPath();
              gCtx.moveTo(vx, vy - 24); gCtx.lineTo(vx + 4, vy - 4); gCtx.lineTo(vx + 24, vy);
              gCtx.lineTo(vx + 4, vy + 4); gCtx.lineTo(vx, vy + 24); gCtx.lineTo(vx - 4, vy + 4);
              gCtx.lineTo(vx - 24, vy); gCtx.lineTo(vx - 4, vy - 4); gCtx.closePath();
              gCtx.fill();
            }
            const sparkCount = isMageUlt ? 6 : 4;
            for (let k = 1; k <= sparkCount; k++) {
              const distBack = k * (isMageUlt ? 24 : 20);
              if (distBack < traveled) {
                const px = vx - ux * distBack;
                const py = vy - uy * distBack;
                gCtx.fillStyle = (k % 2 === 0 && isMageUlt ? 'rgba(186,230,253,' : tCol) + Math.max(0.2, 0.85 - k * 0.12) + ')';
                gCtx.beginPath();
                gCtx.arc(px, py, Math.max(2, (isMageUlt ? 6.5 : 4.5) - k * 0.6), 0, Math.PI * 2);
                gCtx.fill();
              }
            }
            gCtx.restore();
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
          gCtx.translate(vx, vy);
          if (isFlying) gCtx.rotate(flyAngle);
          gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, -vsz / 2, -vsz / 2, vsz, vsz);
          gCtx.restore();
        }
      }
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
      gCtx.drawImage(IMGS.mon.potion, b.enemyX + 75, groundY - 95 + Math.sin(ts * 0.006) * 8, 52, 52);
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
        const _cw = gCanvas.width || 840, _ch = gCanvas.height || 440;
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
    const isCritical = elapsedSec <= 5.00;
    battle.lastWasCritical = isCritical;
    battle.correctCnt = (battle.correctCnt || 0) + 1;
    if (battle.mode === 'revenge' && currentUser && Array.isArray(currentUser.wrong_words) && battle.currentQ) {
      currentUser.wrong_words = currentUser.wrong_words.filter(x => x.word !== battle.currentQ.word);
    }
    battle.totalAnswers = (battle.totalAnswers || 0) + 1;
    battle.combo = (battle.combo || 0) + 1;
    if (battle.combo > (battle.maxCombo || 0)) battle.maxCombo = battle.combo;
    if (battle.combo >= 3) battle.isFever = true;
    if (battle.combo >= 10) unlockAchievement('combo_10');
    if (isCritical) {
      battle.enemyShake = 1.0;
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
  document.getElementById('bgmToggleBtn').classList.toggle('opacity-60', !bgmEnabled);
  if (bgmEnabled && battle) startStageBGM(battle.st.lv);
  else stopStageBGM();
});
const _inlineTtsBtn = document.getElementById('btn-tts-inline');
if (_inlineTtsBtn) {
  _inlineTtsBtn.addEventListener('click', () => {
    if (battle && battle.currentQ) {
      speakWord(battle.currentQ.speak);
      _inlineTtsBtn.classList.remove('tts-rippling');
      void _inlineTtsBtn.offsetWidth;
      _inlineTtsBtn.classList.add('tts-rippling');
    }
  });
}

document.getElementById('exitBattleBtn').addEventListener('click', () => {
  stopStageBGM();
  battle = null;
  showView('map');
  renderStageMap();
});

document.getElementById('openStageMapBtn').addEventListener('click', () => {
  stopStageBGM();
  battle = null;
  showView('map');
  renderStageMap();
});


// Full-Size Character Selection Events
document.getElementById('openHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  openFullHeroSelect(currentUser.hero_class);
});
document.getElementById('heroPrevBtn').addEventListener('click', () => {
  selectHeroIdx = (selectHeroIdx - 1 + HERO_ORDER.length) % HERO_ORDER.length;
  previewFrame = 0; previewAccum = 0;
  renderFullHeroSelect();
  playTone(520, 0.06, 'sine');
});
document.getElementById('heroNextBtn').addEventListener('click', () => {
  selectHeroIdx = (selectHeroIdx + 1) % HERO_ORDER.length;
  previewFrame = 0; previewAccum = 0;
  renderFullHeroSelect();
  playTone(580, 0.06, 'sine');
});
document.getElementById('fullSelectTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.fs-tab');
  if (!b) return;
  const idx = HERO_ORDER.indexOf(b.dataset.pick);
  if (idx >= 0) {
    selectHeroIdx = idx;
    previewFrame = 0; previewAccum = 0;
    renderFullHeroSelect();
    playTone(560, 0.06, 'sine');
  }
});

    document.getElementById('confirmHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  const chosen = HERO_ORDER[selectHeroIdx];
  currentUser.hero_class = chosen;
  currentUser.needs_hero_select = false;
  getClassEquipped(chosen);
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
document.getElementById('shopSortSelect').addEventListener('change', (e) => {
  shopSortBy = e.target.value;
  renderShopModal();
});

function openBuyConfirmModal(it) {
  pendingBuyItemId = it.id;
  const img = document.getElementById('buyConfirmImg');
  img.src = ITEM_IMGS[it.icon] || '';
  img.style.filter = it.hue ? `hue-rotate(${it.hue}deg) saturate(1.18)` : '';
  document.getElementById('buyConfirmAura').className = `w-20 h-20 rounded-xl flex items-center justify-center item-aura-${it.rarity}`;
  document.getElementById('buyConfirmTier').textContent = `${it.rarLabel}`;
  document.getElementById('buyConfirmName').textContent = it.name;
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
  navigator.serviceWorker.register('./sw.js').catch(() => {});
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
  const st = IDIOM_STAGES.find(s => s.id === tierId) || IDIOM_STAGES[0];
  const pool = shuffle((IDIOMS && IDIOMS[st.id]) || []);
  if (!pool.length) return;
  battle = {
    mode: 'idiom',
    st,
    pool,
    wordIdx: 0,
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
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  updateHUD();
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
  battle = {
    mode: 'revenge',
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
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(revSt.bg);
  ensureMonLoaded(revSt.boss);
  updateHUD();
  showView('battle');
  setupWave();
  if (bgmEnabled) startStageBGM(lv);
  startGameLoopIfNeeded();
}

function renderIdiomModal() {
  const rem = getIdiomTicketsRemaining();
  const st = getIdiomTicketState();
  const tTxt = document.getElementById('idiomModalTicketTxt');
  if (tTxt) tTxt.textContent = `오늘 남은 도전권: ${rem}/3`;
  const adBtn = document.getElementById('idiomAdRefillBtn');
  if (adBtn) {
    adBtn.classList.toggle('hidden', rem > 0 || st.adRefills >= 3);
    adBtn.textContent = `🎬 광고 보고 +1회 (${3 - st.adRefills}/3)`;
  }
  const listEl = document.getElementById('idiomTierList');
  if (listEl) {
    listEl.innerHTML = IDIOM_STAGES.map(it => `
      <div class="f-subbox p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-black text-amber-950">${it.name}</div>
          <div class="text-[10px] font-bold text-amber-900/85">${it.desc} · 보상 ${Math.round(it.reward * 1.5).toLocaleString()}G</div>
        </div>
        <button data-idiom-id="${it.id}" ${rem <= 0 ? 'disabled' : ''} class="idiom-start-btn px-3 py-1.5 ${rem > 0 ? 'fantasy-btn-gold' : 'f-btn-wood opacity-50'} text-[11px] font-black whitespace-nowrap shrink-0">입장</button>
      </div>
    `).join('');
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
  if (!consumeIdiomTicket()) return;
  document.getElementById('idiomModal').classList.add('hidden');
  updateSpecialDungeonBar();
  startIdiomDungeon(b.dataset.idiomId);
});
const _idiomAdBtn = document.getElementById('idiomAdRefillBtn');
if (_idiomAdBtn) _idiomAdBtn.addEventListener('click', () => {
  if (window.WordChronicleAds) {
    window.WordChronicleAds.showRewardedAd({
      onReward: () => { grantIdiomAdTicket(); renderIdiomModal(); updateSpecialDungeonBar(); }
    });
  }
});
const _openRevBtn = document.getElementById('openRevengeBossBtn');
if (_openRevBtn) _openRevBtn.addEventListener('click', () => { startRevengeBossBattle(); });
