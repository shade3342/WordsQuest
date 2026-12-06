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
  authMode = 'register';
  document.getElementById('tabRegister').className = 'py-2 rounded-lg text-xs font-black fantasy-btn-gold';
  document.getElementById('tabLogin').className = 'py-2 f-btn-wood text-xs font-black';
  document.getElementById('nicknameWrap').classList.remove('hidden');
  document.getElementById('authSubmitBtn').textContent = '회원가입 후 모험 시작';
  showAuthErr('');
});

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
      showBattleBanner('⚔️ 더블 격파! ' + (_hm.ultName || '필살기 발동!'), 1200);
      unlockAchievement('ult_master');
      triggerHeroAction('ultimate', true);
    } else if (isBossFinal) {
      battle.ult = 0;
      updateBattleHUD();
      showBattleBanner('👑 최후의 일격! ' + (_hm.ultName || '필살기 발동!'), 1300);
      triggerHeroAction('ultimate', true);
    } else {
      battle.ult = Math.min(2, battle.ult + 1);
      updateBattleHUD();
      triggerHeroAction('attack1', false);
    }
  } else {
    b.classList.add('choice-wrong');
    const correctIdx = battle.currentQ.opts.findIndex(o => o.ok);
    const cBtn = document.querySelector(`#choicesGrid button[data-idx="${correctIdx}"]`);
    if (cBtn) cBtn.classList.add('choice-correct');
    triggerHeroAction('hurt', false);
  }
});

document.getElementById('ultBtn').addEventListener('click', () => {
  if (!battle || battle.phase !== 'fight' || battle.ult < 2) return;
  battle.ult = 0;
  updateBattleHUD();
  const _hm = HERO_META[getActiveHeroClass()] || HERO_META.knight;
  showBattleBanner(_hm.ultName || '⚡ 필살기 발동!', 1100);
  triggerHeroAction('ultimate', true);
});

document.getElementById('bgmToggleBtn').addEventListener('click', () => {
  bgmEnabled = !bgmEnabled;
  saveCfg({ ...getCfg(), bgm: bgmEnabled });
  const lbl = document.getElementById('bgmToggleLabel');
  if (lbl) lbl.textContent = bgmEnabled ? 'BGM' : 'OFF';
  document.getElementById('bgmToggleBtn').classList.toggle('opacity-60', !bgmEnabled);
  if (bgmEnabled && battle) startStageBGM(battle.st.lv);
  else stopStageBGM();
});
document.getElementById('ttsBtn').addEventListener('click', () => {
  if (battle && battle.currentQ) speakWord(battle.currentQ.speak);
});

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
  document.getElementById('shopModal').classList.add('hidden');
  document.getElementById('diabloModal').classList.remove('hidden');
  setActiveNavTab('inv');
  renderDiabloModal();
};
const openShop = () => {
  document.getElementById('diabloModal').classList.add('hidden');
  document.getElementById('shopModal').classList.remove('hidden');
  setActiveNavTab('shop');
  const hm = HERO_META[getActiveHeroClass()];
  renderShopModal(`"어서 오세요, 모험가님! ${hm.name} 전용 장비를 둘러보시고, 마음에 드는 장비를 안전하게 구매해 보세요."`);
};

document.getElementById('openDiabloInvBtn').addEventListener('click', openInventory);
document.getElementById('openShopModalBtn').addEventListener('click', openShop);
document.getElementById('goToShopFromInvBtn').addEventListener('click', openShop);
document.getElementById('goToInvFromShopBtn').addEventListener('click', openInventory);
document.getElementById('closeDiabloBtn').addEventListener('click', () => { document.getElementById('diabloModal').classList.add('hidden'); setActiveNavTab(document.getElementById('viewHeroSelect').classList.contains('hidden') ? 'map' : 'hero'); });
document.getElementById('closeShopBtn').addEventListener('click', () => { document.getElementById('shopModal').classList.add('hidden'); setActiveNavTab(document.getElementById('viewHeroSelect').classList.contains('hidden') ? 'map' : 'hero'); });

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
  document.getElementById('buyConfirmTier').textContent = `T${it.tier} · ${it.rarLabel}`;
  document.getElementById('buyConfirmName').textContent = it.name;
  document.getElementById('buyConfirmPrice').textContent = `가격: ${it.price.toLocaleString()}G`;
  const afterGold = Math.max(0, currentUser.gold - it.price);
  document.getElementById('buyConfirmAfter').textContent = `보유 골드: ${currentUser.gold.toLocaleString()}G → 구매 후 ${afterGold.toLocaleString()}G`;
  const spEl = document.getElementById('buyConfirmStatPreview');
  if (spEl && typeof simulateStatsWithItem === 'function') {
    const sim = simulateStatsWithItem(it);
    if (sim) {
      if (it.slot === 'weapon') {
        spEl.textContent = `⚔️ 장착 시 공격력: ${sim.before.totalAtk} → ${sim.after.totalAtk} (${sim.dAtk >= 0 ? '+' : ''}${sim.dAtk} ${sim.dAtk >= 0 ? '▲' : '▼'})`;
      } else {
        spEl.textContent = `❤️ 최대 체력: ${sim.before.maxHp.toLocaleString()} → ${sim.after.maxHp.toLocaleString()} (${sim.dHp >= 0 ? '+' : ''}${sim.dHp.toLocaleString()} ▲) · 🛡️ 방어력: ${sim.before.totalDef} → ${sim.after.totalDef} (+${sim.dDef})`;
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

  
