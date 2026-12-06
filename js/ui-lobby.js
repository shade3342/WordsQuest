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
  document.getElementById('fullHeroImg').src = HERO_FULL_SRC[hc] || HERO_PORTRAITS_SRC[hc];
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
    else if (isAlreadyActive) cBtn.textContent = '✓ 현재 출전 중 · 로비로 돌아가기';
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
    contBtn.textContent = `▶ Lv.${curLv} 이어서 도전`;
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
            <span class="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-400 text-amber-950">⚔️ 권장 ATK ${st.recTotalAtk || 50} (T${st.recTier || st.lv*2})</span>
            ${unlocked && getCurrentHeroStats(st.lv).totalAtk < (st.recTotalAtk || 50)
              ? '<span class="px-2 py-0.5 rounded-md bg-orange-100 border border-orange-500 text-orange-900">⚠ 무기 강화 추천</span>'
              : '<span class="px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-400 text-emerald-900">✓ 적정 전투력</span>'}
          </div>
        </div>
        <button data-startlv="${st.lv}" ${unlocked ? '' : 'disabled'} class="start-lv-btn mt-4 mb-2 w-full py-2.5 rounded-xl text-xs font-black transition ${unlocked ? 'fantasy-btn-gold shadow-lg' : 'bg-stone-300 border-2 border-stone-400 text-stone-700 cursor-not-allowed'}">
          ${unlocked ? '모험 출발' : '이전 관문 정복 필요'}
        </button>
      </div>
    `;
  }).join('');
}

