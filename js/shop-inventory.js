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
        <div class="f-card-item rar-${it.rarity} px-3 pt-3 pb-4 text-left flex flex-col justify-between ${isEq ? 'ring-2 ring-emerald-600' : ''}">
          <div class="flex items-center justify-between gap-1 text-[10px]">
            <span class="font-black text-amber-900 whitespace-nowrap">T${it.tier} · ${it.rarLabel}</span>
            ${isEq ? '<span class="px-1.5 py-0.5 rounded-full f-badge-cleared text-[10px] font-black whitespace-nowrap">장착중</span>' : ''}
          </div>
          <div class="h-14 flex items-center justify-center my-1.5 rounded-xl item-aura-${it.rarity}">
            <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="max-h-12 max-w-full object-contain drop-shadow" />
          </div>
          <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
          <div class="text-[10px] font-extrabold ${it.slot==='weapon' ? 'text-amber-800' : 'text-emerald-800'} leading-tight mt-0.5">
            ${it.slot==='weapon' ? `⚔️ 공격력 +${it.atkBonus||10}` : `❤️+${(it.hpBonus||0).toLocaleString()} · 🛡️+${(it.defBonus||0).toLocaleString()}`}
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
      <div class="f-card-item rar-${it.rarity} px-3 pt-3 pb-4 text-left flex flex-col justify-between relative ${isEq ? 'ring-2 ring-emerald-600' : ''}">
        ${it.tier === ((currentUser.unlocked_level || 1) * 2) ? `<span class="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 border border-amber-900 text-[9px] font-black shadow whitespace-nowrap z-10">⭐ Lv.${currentUser.unlocked_level || 1} 추천</span>` : ''}
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <span class="font-black text-amber-900 whitespace-nowrap">T${it.tier} · ${it.rarLabel}</span>
          ${isOwned ? '<span class="px-1.5 py-0.5 rounded-full f-badge-parch text-[10px] font-black whitespace-nowrap">보유</span>' : ''}
        </div>
        <div class="h-14 flex items-center justify-center my-1.5 rounded-xl item-aura-${it.rarity}">
          <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="max-h-12 max-w-full object-contain drop-shadow" />
        </div>
        <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
        <div class="text-[10px] font-black ${it.slot==='weapon' ? 'text-amber-800 bg-amber-100/85 border border-amber-300' : 'text-emerald-900 bg-emerald-50 border border-emerald-300'} px-1.5 py-0.5 rounded-md mt-1 truncate">
          ${it.slot==='weapon' ? `⚔️ 공격력 +${it.atkBonus||10}` : `❤️ 체력 +${(it.hpBonus||0).toLocaleString()} · 🛡️ 방어 +${(it.defBonus||0).toLocaleString()}`}
        </div>
        ${btnHtml}
      </div>
    `;
  }).join('');
}

