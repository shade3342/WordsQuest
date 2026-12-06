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
    const _dynBossSz = Math.min(256, Math.max(196, Math.round(_visW * 0.46)));
    b.baseHeroX = Math.round(_visLeft + Math.max(72, _visW * 0.22));
    b.targetEnemyX = b.isBoss
      ? Math.round(_visRight - _dynBossSz * 0.5 - 18)
      : Math.round(_visRight - (b.isDouble ? 112 : 86));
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

    // Draw natural non-mirrored scrolling biome background (eliminates decalcomania mirror symmetry!)
    const bg = ensureBgLoaded(b.st.bg);
    if (bg && bg.complete && bg.naturalWidth) {
      const tileW = Math.round(W * 1.24);
      const overlap = 90;
      const stepW = tileW - overlap;
      const shift = (((b.scrollX * 0.55) + 140) % stepW + stepW) % stepW;
      for (let tx = -shift; tx < W + stepW; tx += stepW) {
        gCtx.drawImage(bg, tx, 0, tileW, H);
      }
    } else {
      gCtx.fillStyle = '#0f172a';
      gCtx.fillRect(0, 0, W, H);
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

    const drawEnemy = (ex, sz, isBossUnit = false) => {
      const shouldFlip = FLIP_MONSTERS.has(monKey);
      let curEx = ex + enemyAttackOffsetX;
      // Guarantee boss never clips past right edge on narrow mobile viewports
      if (isBossUnit && b.phase !== 'approach') {
        curEx = Math.min(curEx, _visRight - sz * 0.5 - 16);
      }
      const curBob = mBob + enemyAttackLiftY;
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
      gCtx.beginPath(); gCtx.ellipse(curEx + (b.enemyDeath ? dProg * 16 : 0), groundY + 4, sz * (isBossUnit ? 0.37 : 0.34), isBossUnit ? 14 : 10, 0, 0, Math.PI * 2); gCtx.fill();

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
      drawEnemy(b.enemyX - 48, 148, false);
      drawEnemy(b.enemyX + 58, 148, false);
      if (!b.enemyDeath && b.enemies) {
        if (b.enemies[0]) drawUnitHpBar(b.enemyX - 48, groundY - 156, 72, 7, b.enemies[0], false);
        if (b.enemies[1]) drawUnitHpBar(b.enemyX + 58, groundY - 156, 72, 7, b.enemies[1], false);
      }
    } else {
      drawEnemy(b.enemyX, 174, false);
      if (!b.enemyDeath && b.enemies && b.enemies[0]) {
        drawUnitHpBar(b.enemyX, groundY - 182, 84, 8, b.enemies[0], !!b.hasPotion);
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
    gCtx.beginPath(); gCtx.ellipse(heroX, groundY + 4, 48, 10, 0, 0, Math.PI * 2); gCtx.fill();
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
      const ds = 315;
      gCtx.save();
      gCtx.imageSmoothingEnabled = true;
      gCtx.imageSmoothingQuality = 'high';
      let drawX = heroX;
      let drawY = groundY - ds + 18;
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

    // FOREGROUND LAYER: Real Sprite-Sheet Projectile & Ultimate VFX for BOTH 레인저 & 대마도사!
    if ((activeHc === 'archer' || activeHc === 'mage') && b.vfx) {
      b.vfx.elapsed += dt;
      if (b.vfx.elapsed >= b.vfx.delay) {
        const t = b.vfx.elapsed - b.vfx.delay;
        const vfIdx = Math.floor(t * b.vfx.fps);
        const vImg = IMGS.vfx[activeHc] && IMGS.vfx[activeHc][b.vfx.type];
        if (vImg && vImg.complete && vImg.naturalWidth && vfIdx < b.vfx.frames) {
          const isUltVfx = b.vfx.type === 'ultimate';
          const vsz = isUltVfx ? 290 : 195;
          const frontHitX = b.enemyX - (b.isBoss ? 58 : 22);
          const flyFrames = (activeHc === 'mage' && isUltVfx) ? 0 : 4;
          let vx, vy;
          if (flyFrames > 0 && vfIdx < flyFrames) {
            const flyT = (vfIdx + 0.5) / flyFrames;
            vx = heroX + 54 + flyT * (frontHitX - (heroX + 54));
            vy = groundY - (b.isBoss ? 148 : 118);
          } else {
            if (!b.vfx.hitTriggered) {
              b.vfx.hitTriggered = true;
              b.enemyShake = isUltVfx ? 1.6 : 1.1;
              playTone(isUltVfx ? 880 : 620, 0.16, 'triangle');
            }
            vx = frontHitX + 10;
            vy = groundY - (b.isBoss ? 152 : 118);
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
        const _ftScale = Math.max(gameCanvas.clientWidth / 900, gameCanvas.clientHeight / 384) || 1;
        const _ftVisW = Math.min(900, (gameCanvas.clientWidth || 900) / _ftScale);
        const _ftLeft = (900 - _ftVisW) / 2;
        const _ftRight = _ftLeft + _ftVisW;
        const _ftPad = Math.min(_ftVisW * 0.32, Math.max(58, (ft.text || '').length * 6.5));
        const _ftX = Math.max(_ftLeft + _ftPad, Math.min(_ftRight - _ftPad, ft.x));
        gCtx.translate(_ftX, ft.y - p * 48);
        gCtx.scale(sc, sc);
        gCtx.font = '900 22px "Noto Sans KR", sans-serif';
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

