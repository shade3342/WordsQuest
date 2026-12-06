// 웨이브 진행·영단어 문제 출제·전투 판정·스테이지 클리어
function startStage(lv) {
  const st = STAGES.find(s => s.lv === lv);
  const pool = shuffle(VOCAB[String(lv)] || VOCAB['1']);
  battle = {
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
  b.isBoss = (b.wave === b.maxWaves);
  b.isDouble = (!b.isBoss && (b.wave === 3 || b.wave === 5));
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
  const _shortGrade = b.st.name.split('·')[0].trim().replace('초등 ', '초').replace('중학교 ', '중').replace('중등 ', '중').replace('학년', '');
  document.getElementById('battleLevelTag').textContent = `Lv.${b.st.lv}·${_shortGrade}`;
  document.getElementById('battleWaveText').textContent = b.isBoss ? '👑 BOSS' : `W${b.wave}/${b.maxWaves - 1}`;
  document.getElementById('bossHpWrap').classList.toggle('hidden', !b.isBoss);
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
    const w1 = pick(), w2 = pick();
    const distractors = shuffle(pool.filter(x => x[0] !== w1[0] && x[0] !== w2[0])).slice(0, 6);
    const correctTxt = `${w1[0]} + ${w2[0]}`;
    const opts = shuffle([
      { text: correctTxt, ok: true },
      { text: `${w1[0]} + ${distractors[0][0]}`, ok: false },
      { text: `${distractors[1][0]} + ${w2[0]}`, ok: false },
      { text: `${distractors[2][0]} + ${distractors[3][0]}`, ok: false }
    ]);
    const k1 = w1[1].split('/')[0].trim(), k2 = w2[1].split('/')[0].trim();
    b.currentQ = { prompt: `${k1} + ${k2}`, promptParts: [k1, k2], speak: `${w1[0]}, ${w2[0]}`, opts, word: w1[0], meaning: k1, word2: w2[0], meaning2: k2 };
    b.maxTimer = b.st.time + 5;
  } else {
    const w = pick();
    const distractors = shuffle(pool.filter(x => x[0] !== w[0])).slice(0, 3);
    const opts = shuffle([
      { text: w[0], ok: true },
      ...distractors.map(d => ({ text: d[0], ok: false }))
    ]);
    b.currentQ = { prompt: w[1], speak: w[0], opts, word: w[0], meaning: w[1] };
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
  document.getElementById('enemyTypeBadge').textContent = b.isBoss ? `👑 보스전 · 타격 시 +${COMBAT_FORMULAS.BOSS_HIT_BONUS_SEC}초 보너스` : b.isDouble ? '⚔️ 더블 몬스터 · 2배 광역 필살기 (+5초)' : b.hasPotion ? (b.hp >= b.maxHp ? `🧪 물약 수호 몬스터 · 풀피 보너스 +${COMBAT_FORMULAS.FULL_HP_POTION_BONUS_G}G` : `🧪 물약 수호 몬스터 · 처치 시 HP ${Math.round(COMBAT_FORMULAS.POTION_HEAL_RATIO*100)}% 회복`) : `일반 몬스터 · HP ${(b.enemies[0]?b.enemies[0].currentHp:50).toLocaleString()}`;
  const qpEl = document.getElementById('questionPrompt');
  if (b.currentQ.promptParts) {
    qpEl.innerHTML = `<span class="px-3 py-0.5 rounded-xl f-badge-parch">${b.currentQ.promptParts[0]}</span><span class="text-amber-700 font-black">+</span><span class="px-3 py-0.5 rounded-xl f-badge-parch">${b.currentQ.promptParts[1]}</span>`;
  } else {
    qpEl.textContent = b.currentQ.prompt;
  }
  clearWrongFeedbackBar();
  const cgEl = document.getElementById('choicesGrid');
  cgEl.classList.remove('quiz-clearing');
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
    hpTxt.textContent = `HP ${curHp.toLocaleString()} / ${maxHp.toLocaleString()}`;
  }
  // Thumb-zone ultimate bar (skip overriding while wrong feedback bar is showing)
  const wfBar = document.getElementById('wrongFeedbackBar');
  const showingWrong = wfBar && !wfBar.classList.contains('hidden');
  if (!showingWrong) {
    const uWrap = document.getElementById('ultChargeWrap');
    const uFill = document.getElementById('ultBarFill');
    const uLbl = document.getElementById('ultChargeLabel');
    const uBtn = document.getElementById('ultBtn');
    const uDbl = document.getElementById('ultDoubleBanner');
    if (b.isDouble) {
      if (uWrap) uWrap.classList.add('hidden');
      if (uBtn) uBtn.classList.add('hidden');
      if (uDbl) uDbl.classList.remove('hidden');
    } else if (b.ult >= 2) {
      if (uWrap) uWrap.classList.add('hidden');
      if (uDbl) uDbl.classList.add('hidden');
      if (uBtn) {
        uBtn.classList.remove('hidden');
        uBtn.disabled = b.phase !== 'fight';
      }
    } else {
      if (uBtn) uBtn.classList.add('hidden');
      if (uDbl) uDbl.classList.add('hidden');
      if (uWrap) uWrap.classList.remove('hidden');
      if (uFill) uFill.style.width = `${(b.ult / 2) * 100}%`;
      if (uLbl) uLbl.textContent = `⚡ 필살기 충전 ${b.ult}/2`;
    }
  }
  if (b.isBoss) {
    const rem = Math.max(0, b.bossHp);
    const lost = Math.max(0, b.bossMaxHp - rem);
    const bh = document.getElementById('bossHpHearts');
    if (bh) {
      bh.textContent = `${rem.toLocaleString()} / ${b.bossMaxHp.toLocaleString()}`;
    }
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
    const dmgLabel = isUltHit ? `-${dmg.toLocaleString()} 필살기!` : isCritHit ? `-${dmg.toLocaleString()} CRIT!` : `-${dmg.toLocaleString()}`;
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
    const dmg = calcPlayerAttackDamage(_stats, _isCritHit, isUlt, !!b.isFever);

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
    }, Math.max(strikeMs + 120, 1450));
  }
}

function stageClear() {
  const b = battle;
  if (!b || !currentUser) return;
  b.phase = 'end';
  b.heroAnim = 'victory';
  b.heroFrame = 0;
  const bonus = b.st.reward;
  b.earnedGold = (b.earnedGold || 0) + bonus;
  currentUser.gold += bonus;
  if (!currentUser.cleared_levels.includes(b.st.lv)) currentUser.cleared_levels.push(b.st.lv);
  if (currentUser.unlocked_level <= b.st.lv && b.st.lv < 9) currentUser.unlocked_level = b.st.lv + 1;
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
