// 계정 인증·로컬 저장·구글 시트 양방향 동기화
// ==================== AUTH & PER-ACCOUNT PERSISTENCE ====================
const STORAGE_USERS_KEY = 'wq_v6_users_db';
const STORAGE_SESSION_KEY = 'wq_v6_active_uid';
const STORAGE_CFG_KEY = 'wq_v6_cfg';

let authMode = 'login'; // 'login' | 'register'
let currentUser = null;
let invTab = 'bag'; // 'bag' | 'shop'

function getUsersDB() {
  try { return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}'); }
  catch { return {}; }
}
function saveUsersDB(db) {
  try { localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(db)); } catch {}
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
    cleared_levels: [],
    owned_items: ['knight_weapon_01', 'archer_weapon_01', 'mage_weapon_01'],
    equipped: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
    equipped_by_class: {
      knight: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
      archer: { weapon: 'archer_weapon_01', armor: null, helm: null, cape: null, pet: null },
      mage:   { weapon: 'mage_weapon_01',   armor: null, helm: null, cape: null, pet: null }
    },
    wrong_words: []
  };
}

// Google Apps Script Web App URL (설정 모달에서 입력하거나 여기에 직접 기입하면 즉시 클라우드 동기화)
const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbz5B3Ft-AUY1sAf7OMcgdUdItgBgzEIW1tgzYe7Oo1DbL-W7cJe4GYvQ3__LdntCDTF/exec';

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

function applyCloudUserToLocal(cloudUser) {
  if (!cloudUser || !cloudUser.user_id) return;
  const db = getUsersDB();
  const prev = db[cloudUser.user_id] || {};
  const merged = {
    ...prev,
    ...cloudUser,
    password_hash: prev.password_hash || cloudUser.password_hash || ''
  };
  db[merged.user_id] = merged;
  saveUsersDB(db);
  if (currentUser && currentUser.user_id === merged.user_id) {
    currentUser = merged;
    updateHUD();
    if (!document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
    if (!document.getElementById('diabloModal').classList.contains('hidden')) renderDiabloModal();
    if (!document.getElementById('shopModal').classList.contains('hidden')) renderShopModal();
  }
}

async function pullUserFromCloud(uid) {
  if (!uid || !getActiveGasUrl()) return null;
  if (currentUser && currentUser.auth_provider === 'guest') return null;
  const res = await syncUserToCloud('get_user', { user_id: uid, session_token: (currentUser && currentUser.session_token) || '' });
  if (res && res.ok && res.user) {
    applyCloudUserToLocal(res.user);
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

async function saveCurrentUser(eventName = 'state_update') {
  if (!currentUser) return null;
  const snapUid = currentUser.user_id;
  const db = getUsersDB();
  db[currentUser.user_id] = currentUser;
  saveUsersDB(db);
  if (currentUser.auth_provider === 'guest') return { ok: true, local_only: true };
  const res = await syncUserToCloud('save_user_state', {
    user_id: currentUser.user_id,
    session_token: currentUser.session_token || '',
    client_updated_at: currentUser.updated_at || '',
    display_name: currentUser.display_name,
    hero_class: currentUser.hero_class || 'archer',
    needs_hero_select: !!currentUser.needs_hero_select,
    gold: currentUser.gold,
    unlocked_level: currentUser.unlocked_level,
    cleared_levels: currentUser.cleared_levels || [],
    owned_items: currentUser.owned_items || [],
    equipped: currentUser.equipped || {},
    equipped_by_class: currentUser.equipped_by_class || {},
    wrong_words: currentUser.wrong_words || [],
    event: eventName
  });
  if (res && res.auth_error) { if (typeof showToast === 'function') showToast('세션이 만료되어 DB 저장에 실패했습니다. 다시 로그인해 주세요.'); }
  if (res && res.conflict && res.user) {
    // Admin edited Google Sheets directly -> honor server DB state!
    applyCloudUserToLocal(res.user);
  } else if (res && res.ok === false && res.error) {
    if (typeof showToast === 'function') showToast('클라우드 저장 실패: ' + res.error);
  } else if (res && res.ok && res.updated_at) {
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

