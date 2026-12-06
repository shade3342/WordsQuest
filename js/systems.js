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

