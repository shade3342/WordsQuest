/**
 * =========================================================================
 * 워드 크로니클 (Word Chronicle) — 하이브리드 라이브옵스 백엔드 (Code.gs v5.1)
 * =========================================================================
 * [아키텍처 역할 분담]
 * - 영단어 2,550개 + 숙어 450개 (총 3,000개 교육과정 데이터): 프론트엔드(data-world.js) 내장 (0ms 로딩, 오프라인 지원)
 * - Google Sheets + Apps Script 백엔드:
 *   1. GET  :
 *      - ?action=ping        : 백엔드 상태 확인
 *      - ?action=get_balance : 전투 공식/무기/방어구/스테이지 라이브 밸런스 조회 (CacheService 10분 캐싱)
 *      - ?action=clear_cache : 밸런스 캐시 즉시 초기화 (?nocache=1 로도 우회 가능)
 *   2. POST :
 *      - ping            : 백엔드 상태 확인
 *      - register        : 신규 회원가입 (SHA-256 해시 + 멀티 기기 세션 토큰 발급)
 *      - login           : 일반(local) 계정 전용 로그인 (Google/이메일 계정 우회 차단)
 *      - google_login    : 이메일 간편 로그인 (구버전 마이그레이션 계정 자동 복구 + 비밀번호 계정 보호)
 *      - get_user        : 세션 토큰 엄격 검증 + 레거시 행 토큰 자동 발급
 *      - save_user_state : 멀티 기기 세션 토큰(최대 10대) 검증 + updated_at 낙관적 잠금 + play_logs 기록
 *   3. onEdit(e) 단순 트리거 :
 *      - 관리자가 구글 시트 users 탭(6~14열)을 직접 수정하면 16열(updated_at)을 자동 갱신해 충돌 방지
 *
 * [배포 방법]
 * 1. Google Sheets -> [확장 프로그램] -> [Apps Script]
 * 2. 기존 코드를 모두 지우고 이 코드 전체 붙여넣기 -> 저장(Ctrl+S)
 * 3. [배포] -> [배포 관리] -> 연필 아이콘 -> 버전: [새 버전] -> [배포]
 *    (실행 주체: 나 / 액세스 권한: 모든 사용자)
 * =========================================================================
 */

const BACKEND_VERSION = 'Code.gs v5.5 (RC29 Phase 3: IAP Ad-Free + Starter Pack Milestones)';
const SHEET_USERS = 'users';
const SHEET_LOGS = 'play_logs';
const DEFAULT_HERO = 'knight';
const MAX_ACTIVE_TOKENS = 10;
const BALANCE_SPREADSHEET_ID = '1WGxEvonbhDbZBqbd8Bm3MCinilq2QtcNIvmHJnmuzB0';
const BALANCE_CACHE_KEY = 'wc_balance_v54';
const BALANCE_CACHE_TTL_SEC = 600; // 10분 스크립트 캐시

const USER_HEADERS = [
  'user_id', 'auth_provider', 'display_name', 'password_hash', 'email',
  'hero_class', 'needs_hero_select', 'gold', 'unlocked_level',
  'cleared_levels_json', 'owned_items_json', 'equipped_json',
  'equipped_by_class_json', 'wrong_words_json', 'created_at', 'updated_at',
  'session_token', 'stage_clear_counts_json', 'cleared_idioms_json',
  'daily_hint_count', 'daily_hint_date', 'bonus_hint_count',
  'vocab_mastery_json', 'attendance_json',
  'ad_free_pass', 'starter_pack', 'starter_milestones_json'
];

const STAGE_BALANCE_V2 = {
  1:  { bossHp: 470,   bossTime: 45, reward: 390,  estGoldPerRun: 650   },
  2:  { bossHp: 690,   bossTime: 45, reward: 570,  estGoldPerRun: 950   },
  3:  { bossHp: 1070,  bossTime: 45, reward: 810,  estGoldPerRun: 1350  },
  4:  { bossHp: 2010,  bossTime: 48, reward: 1110, estGoldPerRun: 1850  },
  5:  { bossHp: 2640,  bossTime: 50, reward: 1470, estGoldPerRun: 2450  },
  6:  { bossHp: 3585,  bossTime: 52, reward: 1920, estGoldPerRun: 3200  },
  7:  { bossHp: 6030,  bossTime: 55, reward: 2460, estGoldPerRun: 4100  },
  8:  { bossHp: 7190,  bossTime: 58, reward: 3090, estGoldPerRun: 5150  },
  9:  { bossHp: 10755, bossTime: 60, reward: 3840, estGoldPerRun: 6400  },
  10: { bossHp: 14395, bossTime: 62, reward: 4680, estGoldPerRun: 7800  },
  11: { bossHp: 17190, bossTime: 65, reward: 5640, estGoldPerRun: 9400  },
  12: { bossHp: 21330, bossTime: 65, reward: 6720, estGoldPerRun: 11200 }
};

function getLocalTodayKey_() {
  try {
    return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Seoul', 'yyyy-MM-dd');
  } catch (e) {
    return new Date().toISOString().slice(0, 10);
  }
}
const LOG_HEADERS = ['timestamp', 'user_id', 'display_name', 'event', 'hero_class', 'unlocked_level', 'cleared_levels', 'gold'];

// Simple Trigger: Auto-stamp updated_at (col 16) whenever Admin edits users sheet cols 6~14!
function onEdit(e) {
  try {
    if (!e || !e.range) return;
    const sh = e.range.getSheet();
    if (!sh || sh.getName() !== SHEET_USERS) return;
    const row = e.range.getRow();
    const col = e.range.getColumn();
    const numRows = e.range.getNumRows ? e.range.getNumRows() : 1;
    const numCols = e.range.getNumColumns ? e.range.getNumColumns() : 1;
    const endCol = col + numCols - 1;
    if (row + numRows - 1 >= 2 && endCol >= 6 && col <= 14) {
      const stamp = new Date().toISOString();
      const startR = Math.max(2, row);
      for (let r = startR; r < row + numRows; r++) {
        sh.getRange(r, 16).setValue(stamp);
      }
    }
  } catch (err) {}
}

function getOrCreateSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < headers.length) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
  return sh;
}

function findUserRow_(sh, uid) {
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return -1;
  const finder = sh.getRange(2, 1, lastRow - 1, 1)
    .createTextFinder(uid)
    .matchEntireCell(true)
    .matchCase(false);
  const cell = finder.findNext();
  return cell ? cell.getRow() : -1;
}

function parseTokens_(raw) {
  return String(raw || '').split(',').map(s => s.trim()).filter(Boolean);
}

function issueAndStoreToken_(sh, rowNum, existingRaw) {
  const newTok = Utilities.getUuid();
  const toks = parseTokens_(existingRaw);
  toks.push(newTok);
  const trimmed = toks.slice(-MAX_ACTIVE_TOKENS);
  sh.getRange(rowNum, 17).setValue(trimmed.join(','));
  return newTok;
}

function isTokenValid_(existingRaw, reqTok) {
  const toks = parseTokens_(existingRaw);
  if (!toks.length) return false;
  const t = String(reqTok || '').trim();
  if (!t) return false;
  return toks.indexOf(t) >= 0;
}

function appendLog_(ss, uid, displayName, eventName, heroClass, unlockedLv, clearedArr, gold) {
  const sh = getOrCreateSheet_(ss, SHEET_LOGS, LOG_HEADERS);
  sh.appendRow([
    new Date().toISOString(),
    String(uid || ''),
    String(displayName || ''),
    String(eventName || ''),
    String(heroClass || DEFAULT_HERO),
    Number(unlockedLv || 1),
    JSON.stringify(Array.isArray(clearedArr) ? clearedArr : []),
    Number(gold || 0)
  ]);
}

function safeParse_(str, fallback) {
  try {
    const v = JSON.parse(String(str || ''));
    return v !== null && v !== undefined ? v : fallback;
  } catch (e) {
    return fallback;
  }
}

function sanitizeGold_(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  const n = Number(val);
  if (isNaN(n) || !isFinite(n)) return fallback;
  return Math.max(0, Math.floor(n));
}

function verifyGoogleIdToken_(idToken, expectedEmail) {
  if (!idToken) return false;
  try {
    const resp = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken), { muteHttpExceptions: true });
    if (resp.getResponseCode() !== 200) return false;
    const info = JSON.parse(resp.getContentText());
    return !!(info.email && String(info.email).toLowerCase() === String(expectedEmail || '').toLowerCase());
  } catch (e) {
    return false;
  }
}

function rowToUser_(r, issuedToken) {
  const hc = String(r[5] || DEFAULT_HERO);
  const defaultEqByClass = {
    knight: { weapon: 'PAL_S01_WPN', armor: null, helm: null, cape: null, boots: null },
    archer: { weapon: 'ARC_S01_WPN', armor: null, helm: null, cape: null, boots: null },
    mage:   { weapon: 'MAG_S01_WPN', armor: null, helm: null, cape: null, boots: null }
  };
  const defEq = defaultEqByClass[hc] || defaultEqByClass[DEFAULT_HERO];
  const parsedEq = safeParse_(r[11], defEq);
  const u = {
    user_id: String(r[0] || ''),
    auth_provider: String(r[1] || 'local'),
    display_name: String(r[2] || r[0] || ''),
    email: String(r[4] || ''),
    hero_class: hc,
    needs_hero_select: String(r[6]).toLowerCase() === 'true',
    gold: sanitizeGold_(r[7], 250),
    unlocked_level: Math.max(1, Math.min(12, Number(r[8] || 1))),
    cleared_levels: safeParse_(r[9], []),
    owned_items: safeParse_(r[10], ['PAL_S01_WPN', 'ARC_S01_WPN', 'MAG_S01_WPN']),
    equipped: (parsedEq && Object.keys(parsedEq).length) ? parsedEq : defEq,
    equipped_by_class: safeParse_(r[12], defaultEqByClass),
    wrong_words: safeParse_(r[13], []),
    created_at: String(r[14] || ''),
    updated_at: String(r[15] || ''),
    stageClearCounts: safeParse_(r[17], {}),
    cleared_idioms: safeParse_(r[18], []),
    daily_hint_count: sanitizeGold_(r[19], 30),
    daily_hint_date: String(r[20] || getLocalTodayKey_()),
    bonus_hint_count: sanitizeGold_(r[21], 0),
    vocab_mastery: safeParse_(r[22], {}),
    attendance: safeParse_(r[23], {}),
    ad_free_pass: String(r[24] || '').toLowerCase() === 'true' || r[24] === true,
    starter_pack: String(r[25] || '').toLowerCase() === 'true' || r[25] === true,
    starter_milestones: safeParse_(r[26], []),
    starter_milestones_json: safeParse_(r[26], [])
  };
  if (issuedToken) u.session_token = String(issuedToken);
  return u;
}

function handleUserAuthAndSync_(ss, payload) {
  const sh = getOrCreateSheet_(ss, SHEET_USERS, USER_HEADERS);
  const action = String(payload.action || '');
  const uid = String(payload.user_id || '').trim().toLowerCase();
  if (!uid) return { ok: false, error: '아이디가 비어 있습니다.' };

  const foundRow = findUserRow_(sh, uid);
  const existingRow = foundRow > 0 ? sh.getRange(foundRow, 1, 1, USER_HEADERS.length).getValues()[0] : null;

  const now = new Date().toISOString();
  const defaultOwned = ['PAL_S01_WPN', 'ARC_S01_WPN', 'MAG_S01_WPN'];
  const defaultEqByClass = {
    knight: { weapon: 'PAL_S01_WPN', armor: null, helm: null, cape: null, boots: null },
    archer: { weapon: 'ARC_S01_WPN', armor: null, helm: null, cape: null, boots: null },
    mage:   { weapon: 'MAG_S01_WPN', armor: null, helm: null, cape: null, boots: null }
  };

  if (action === 'get_user') {
    if (!existingRow) return { ok: false, not_found: true, error: 'DB에 등록되지 않은 사용자입니다.' };
    const existingToks = parseTokens_(existingRow[16]);
    const reqTok = String(payload.session_token || '').trim();
    // Strict token verification: if row already has tokens, empty or mismatched reqTok is rejected!
    if (existingToks.length > 0) {
      if (!reqTok || existingToks.indexOf(reqTok) < 0) {
        return { ok: false, auth_error: true, error: '세션이 만료되었습니다. 다시 로그인해 주세요.' };
      }
      return { ok: true, user: rowToUser_(existingRow, reqTok) };
    }
    // Legacy row with empty session_token -> issue & bind a new token immediately!
    const boundTok = issueAndStoreToken_(sh, foundRow, '');
    return { ok: true, user: rowToUser_(existingRow, boundTok) };
  }

  if (action === 'register') {
    if (existingRow) return { ok: false, error: '이미 존재하는 아이디입니다.' };
    const pwHash = String(payload.password_hash || '').trim();
    if (!pwHash) return { ok: false, error: '비밀번호가 필요합니다.' };
    const hc = String(payload.hero_class || DEFAULT_HERO);
    const defEq = defaultEqByClass[hc] || defaultEqByClass[DEFAULT_HERO];
    const token = Utilities.getUuid();
    const newRow = [
      uid,
      'local',
      String(payload.display_name || uid),
      pwHash,
      String(payload.email || ''),
      hc,
      'true',
      sanitizeGold_(payload.gold, 250),
      Math.max(1, Math.min(12, Number(payload.unlocked_level || 1))),
      JSON.stringify(payload.cleared_levels || []),
      JSON.stringify(payload.owned_items || defaultOwned),
      JSON.stringify(payload.equipped || defEq),
      JSON.stringify(payload.equipped_by_class || defaultEqByClass),
      JSON.stringify(payload.wrong_words || []),
      now,
      now,
      token,
      JSON.stringify(payload.stageClearCounts || {}),
      JSON.stringify(payload.cleared_idioms || []),
      sanitizeGold_(payload.daily_hint_count, 30),
      String(payload.daily_hint_date || getLocalTodayKey_()),
      sanitizeGold_(payload.bonus_hint_count, 0),
      JSON.stringify(payload.vocab_mastery || {}),
      JSON.stringify(payload.attendance || {}),
      String(!!payload.ad_free_pass),
      String(!!payload.starter_pack),
      JSON.stringify(Array.isArray(payload.starter_milestones) ? payload.starter_milestones : [])
    ];
    sh.appendRow(newRow);
    appendLog_(ss, uid, newRow[2], 'register', hc, 1, [], newRow[7]);
    return { ok: true, user: rowToUser_(newRow, token) };
  }

  if (action === 'login') {
    if (!existingRow) return { ok: false, error: '존재하지 않는 아이디입니다.' };
    if (String(existingRow[1]) !== 'local') {
      return { ok: false, error: '이메일 간편 로그인으로 가입된 계정입니다. 이메일 간편 로그인을 이용해 주세요.' };
    }
    const storedHash = String(existingRow[3] || '').trim();
    const inputHash = String(payload.password_hash || '').trim();
    if (!storedHash) {
      return { ok: false, error: '비밀번호가 설정되지 않은 기존 계정입니다. 이메일 간편 로그인을 이용해 주세요.' };
    }
    if (storedHash !== inputHash) {
      return { ok: false, error: '비밀번호가 일치하지 않습니다.' };
    }
    const token = issueAndStoreToken_(sh, foundRow, existingRow[16]);
    return { ok: true, user: rowToUser_(existingRow, token) };
  }

  if (action === 'google_login') {
    const email = String(payload.email || '').trim().toLowerCase();
    if (!email || email.indexOf('@') < 1) return { ok: false, error: '올바른 이메일이 필요합니다.' };
    if (payload.id_token && !verifyGoogleIdToken_(payload.id_token, email)) {
      return { ok: false, error: '인증 토큰 검증에 실패했습니다.' };
    }
    if (!existingRow) {
      // Prevent duplicate/hijack if a local password account with same email prefix already exists
      const emailPrefix = email.split('@')[0];
      if (emailPrefix && emailPrefix !== uid) {
        const localConflictRowNum = findUserRow_(sh, emailPrefix);
        if (localConflictRowNum > 0) {
          const localConflictRow = sh.getRange(localConflictRowNum, 1, 1, USER_HEADERS.length).getValues()[0];
          if (String(localConflictRow[1] || '') === 'local' && String(localConflictRow[3] || '').trim() !== '') {
            return { ok: false, conflict_local: true, error: '이미 비밀번호가 설정된 일반 계정(' + emailPrefix + ')입니다. ID / 비밀번호 로그인을 이용해 주세요.' };
          }
        }
      }
      const hc = String(payload.hero_class || DEFAULT_HERO);
      const defEq = defaultEqByClass[hc] || defaultEqByClass[DEFAULT_HERO];
      const token = Utilities.getUuid();
      const newRow = [
        uid,
        'google',
        String(payload.display_name || email.split('@')[0] || uid),
        '',
        email,
        hc,
        'true',
        250,
        1,
        '[]',
        JSON.stringify(defaultOwned),
        JSON.stringify(defEq),
        JSON.stringify(defaultEqByClass),
        '[]',
        now,
        now,
        token,
        '{}',
        '[]',
        30,
        getLocalTodayKey_(),
        0,
        '{}',
        '{}',
        'false',
        'false',
        '[]'
      ];
      sh.appendRow(newRow);
      appendLog_(ss, uid, newRow[2], 'email_register', hc, 1, [], 250);
      return { ok: true, user: rowToUser_(newRow, token), is_new: true };
    }

    // Legacy Migration Unlock: If an old v3.1 offline-pushed account has auth_provider='local'
    // with EMPTY password_hash (e.g. google_shade3342@gmail.com), auto-migrate it cleanly to 'google'!
    const prov = String(existingRow[1] || '');
    const storedHash = String(existingRow[3] || '').trim();
    if (prov !== 'google') {
      if (storedHash === '' && (uid.indexOf('google_') === 0 || String(existingRow[4] || '').toLowerCase() === email)) {
        sh.getRange(foundRow, 2).setValue('google');
        sh.getRange(foundRow, 5).setValue(email);
        existingRow[1] = 'google';
        existingRow[4] = email;
      } else {
        return { ok: false, conflict_local: true, error: '이미 비밀번호가 설정된 일반 계정입니다. ID / 비밀번호 로그인을 이용해 주세요.' };
      }
    }
    const token = issueAndStoreToken_(sh, foundRow, existingRow[16]);
    return { ok: true, user: rowToUser_(existingRow, token), is_new: false };
  }

  if (action === 'save_user_state') {
    if (!existingRow) {
      return { ok: false, error: '등록되지 않은 계정입니다. 먼저 로그인해 주세요.' };
    }
    const existingToks = parseTokens_(existingRow[16]);
    const reqTok = String(payload.session_token || '').trim();
    let boundTok = null;
    if (existingToks.length > 0) {
      if (!isTokenValid_(existingRow[16], reqTok)) {
        return { ok: false, auth_error: true, error: '세션 인증에 실패했습니다. 다시 로그인해 주세요.' };
      }
    } else {
      // Bind a real token to legacy row on first authenticated save
      boundTok = issueAndStoreToken_(sh, foundRow, '');
    }

    // Admin-Edit Protection (Optimistic Locking, powered by onEdit trigger!)
    const sheetUpdated = String(existingRow[15] || '');
    const clientUpdated = String(payload.client_updated_at || '');
    if (sheetUpdated && clientUpdated && sheetUpdated !== clientUpdated) {
      const sTime = Date.parse(sheetUpdated);
      const cTime = Date.parse(clientUpdated);
      if (!isNaN(sTime) && !isNaN(cTime) && sTime > cTime + 1000) {
        return { ok: true, conflict: true, user: rowToUser_(existingRow, boundTok || reqTok) };
      }
    }

    const hc = String(payload.hero_class || existingRow[5] || DEFAULT_HERO);
    const defEq = defaultEqByClass[hc] || defaultEqByClass[DEFAULT_HERO];
    const eqObj = (payload.equipped && typeof payload.equipped === 'object' && Object.keys(payload.equipped).length)
      ? payload.equipped
      : defEq;
    const unlocked = Math.max(1, Math.min(12, Number(payload.unlocked_level || 1)));
    const cleared = Array.isArray(payload.cleared_levels) ? payload.cleared_levels : [];
    const gold = sanitizeGold_(payload.gold, sanitizeGold_(existingRow[7], 0));

    sh.getRange(foundRow, 6, 1, 9).setValues([[
      hc,
      String(!!payload.needs_hero_select),
      gold,
      unlocked,
      JSON.stringify(cleared),
      JSON.stringify(payload.owned_items || defaultOwned),
      JSON.stringify(eqObj),
      JSON.stringify(payload.equipped_by_class || defaultEqByClass),
      JSON.stringify(payload.wrong_words || [])
    ]]);
    sh.getRange(foundRow, 16).setValue(now);
    const sccObj = (payload.stageClearCounts && typeof payload.stageClearCounts === 'object')
      ? payload.stageClearCounts
      : safeParse_(existingRow[17], {});
    const cIdioms = Array.isArray(payload.cleared_idioms)
      ? payload.cleared_idioms
      : safeParse_(existingRow[18], []);
    const dailyHintCnt = sanitizeGold_(payload.daily_hint_count, sanitizeGold_(existingRow[19], 30));
    const dailyHintDate = String(payload.daily_hint_date || existingRow[20] || getLocalTodayKey_());
    const bonusHintCnt = sanitizeGold_(payload.bonus_hint_count, sanitizeGold_(existingRow[21], 0));
    const masteryObj = (payload.vocab_mastery && typeof payload.vocab_mastery === 'object')
      ? payload.vocab_mastery
      : safeParse_(existingRow[22], {});
    const attObj = (payload.attendance && typeof payload.attendance === 'object')
      ? payload.attendance
      : safeParse_(existingRow[23], {});
    const prevAdFree = String(existingRow[24] || '').toLowerCase() === 'true' || existingRow[24] === true;
    const prevStarter = String(existingRow[25] || '').toLowerCase() === 'true' || existingRow[25] === true;
    const prevMs = safeParse_(existingRow[26], []);
    const adFreeVal = (payload.ad_free_pass !== undefined) ? !!payload.ad_free_pass : prevAdFree;
    const starterVal = (payload.starter_pack !== undefined) ? !!payload.starter_pack : prevStarter;
    const rawMs = Array.isArray(payload.starter_milestones_json)
      ? payload.starter_milestones_json
      : (Array.isArray(payload.starter_milestones)
        ? payload.starter_milestones
        : (typeof payload.starter_milestones_json === 'string' ? safeParse_(payload.starter_milestones_json, prevMs) : prevMs));
    const msDedup = Array.from(new Set((Array.isArray(rawMs) ? rawMs : []).map(x => String(x))));
    sh.getRange(foundRow, 18, 1, 10).setValues([[
      JSON.stringify(sccObj),
      JSON.stringify(cIdioms),
      dailyHintCnt,
      dailyHintDate,
      bonusHintCnt,
      JSON.stringify(masteryObj),
      JSON.stringify(attObj),
      String(adFreeVal),
      String(starterVal),
      JSON.stringify(msDedup)
    ]]);

    const ev = String(payload.event || 'state_update');
    if (ev.indexOf('hero_selected') === 0 || ev.indexOf('stage_clear') === 0 || ev.indexOf('shop_buy') === 0) {
      appendLog_(ss, uid, existingRow[2] || uid, ev, hc, unlocked, cleared, gold);
    }
    const resp = { ok: true, updated_at: now };
    if (boundTok) resp.session_token = boundTok;
    return resp;
  }

  return { ok: false, error: '지원하지 않는 요청입니다: ' + action };
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}


function parseNum_(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  if (typeof val === 'number') return isNaN(val) ? fallback : val;
  const s = String(val).replace(/,/g, '').trim();
  if (s.endsWith('%')) {
    const n = parseFloat(s.slice(0, -1));
    return isNaN(n) ? fallback : n / 100;
  }
  const n = Number(s);
  return isNaN(n) ? fallback : n;
}

function readBalanceConfig_() {
  try {
    if (!BALANCE_SPREADSHEET_ID) return null;
    const bss = SpreadsheetApp.openById(BALANCE_SPREADSHEET_ID);
    if (!bss) return null;

    // 1. combat_formulas
    const formulas = {};
    const fSh = bss.getSheetByName('combat_formulas');
    if (fSh && fSh.getLastRow() >= 2) {
      fSh.getRange(2, 1, fSh.getLastRow() - 1, 2).getValues().forEach(r => {
        const k = String(r[0] || '').trim();
        if (k) formulas[k] = parseNum_(r[1], 0);
      });
    }

    // 2. weapon_balance (adjusted_price_g takes priority over current_price_g)
    const weapons = {};
    const wSh = bss.getSheetByName('weapon_balance');
    if (wSh && wSh.getLastRow() >= 2) {
      wSh.getRange(2, 1, wSh.getLastRow() - 1, 13).getValues().forEach(r => {
        const id = String(r[0] || '').trim();
        if (!id) return;
        const curP = parseNum_(r[5], 0);
        const adjP = (r[6] !== '' && r[6] !== null && r[6] !== undefined) ? parseNum_(r[6], curP) : curP;
        weapons[id] = {
          id: id,
          heroClass: String(r[1] || '').trim(),
          tier: parseNum_(r[2], 1),
          grade: String(r[3] || '').trim(),
          name: String(r[4] || '').trim(),
          price: adjP,
          atkBonus: parseNum_(r[7], 10),
          totalAtk: parseNum_(r[8], 30),
          targetStageLv: parseNum_(r[9], 1),
          vfxType: String(r[12] || '').trim()
        };
      });
    }

    // 3. armor_balance (adjusted_price_g takes priority over current_price_g)
    const armors = {};
    const aSh = bss.getSheetByName('armor_balance');
    if (aSh && aSh.getLastRow() >= 2) {
      aSh.getRange(2, 1, aSh.getLastRow() - 1, 11).getValues().forEach(r => {
        const id = String(r[0] || '').trim();
        if (!id) return;
        const curP = parseNum_(r[6], 0);
        const adjP = (r[7] !== '' && r[7] !== null && r[7] !== undefined) ? parseNum_(r[7], curP) : curP;
        armors[id] = {
          id: id,
          heroClass: String(r[1] || '').trim(),
          slot: String(r[2] || '').trim(),
          tier: parseNum_(r[3], 1),
          grade: String(r[4] || '').trim(),
          name: String(r[5] || '').trim(),
          price: adjP,
          hpBonus: parseNum_(r[8], 0),
          defBonus: parseNum_(r[9], 0),
          collectionHpBonus: parseNum_(r[10], 0)
        };
      });
    }

    // 4. stage_balance
    const stages = [];
    const sSh = bss.getSheetByName('stage_balance');
    if (sSh && sSh.getLastRow() >= 2) {
      sSh.getRange(2, 1, sSh.getLastRow() - 1, 23).getValues().forEach(r => {
        const lv = parseNum_(r[0], 0);
        if (!lv) return;
        stages.push({
          lv: lv,
          gradeName: String(r[1] || '').trim(),
          bossName: String(r[2] || '').trim(),
          recTier: parseNum_(r[3], lv * 2),
          recWeaponPrice: parseNum_(r[4], 0),
          recTotalAtk: parseNum_(r[5], 50),
          normalMobHp: parseNum_(r[6], 50),
          doubleMobEachHp: parseNum_(r[7], 45),
          bossHp: (STAGE_BALANCE_V2[lv] && STAGE_BALANCE_V2[lv].bossHp) || parseNum_(r[8], 470),
          bossTime: (STAGE_BALANCE_V2[lv] && STAGE_BALANCE_V2[lv].bossTime) || 45,
          reward: (STAGE_BALANCE_V2[lv] && STAGE_BALANCE_V2[lv].reward) || 390,
          mobRawAtk: parseNum_(r[13], 35),
          bossRawAtk: parseNum_(r[14], 45),
          estGoldPerRun: (STAGE_BALANCE_V2[lv] && STAGE_BALANCE_V2[lv].estGoldPerRun) || parseNum_(r[21], 650)
        });
      });
    }

    return {
      formulas: formulas,
      weapons: weapons,
      armors: armors,
      stages: stages,
      updatedAt: new Date().toISOString()
    };
  } catch (err) {
    return null;
  }
}

function getCachedBalance_(forceRefresh) {
  const cache = CacheService.getScriptCache();
  if (!forceRefresh) {
    try {
      const hit = cache.get(BALANCE_CACHE_KEY);
      if (hit) {
        return { balance: JSON.parse(hit), cacheHit: true };
      }
    } catch (e) {}
  }
  const bal = readBalanceConfig_();
  if (bal) {
    try {
      const raw = JSON.stringify(bal);
      if (raw.length < 95000) {
        cache.put(BALANCE_CACHE_KEY, raw, BALANCE_CACHE_TTL_SEC);
      }
    } catch (e) {}
  }
  return { balance: bal, cacheHit: false };
}

function clearBalanceCache_() {
  try {
    CacheService.getScriptCache().remove(BALANCE_CACHE_KEY);
    return true;
  } catch (e) {
    return false;
  }
}

// Admin utility: Run once in Apps Script editor to write RC28 Phase 2 Boss HP & Gold directly to stage_balance sheet
function syncStageBalanceSheetV2() {
  const bss = SpreadsheetApp.openById(BALANCE_SPREADSHEET_ID);
  const sSh = bss.getSheetByName('stage_balance');
  if (!sSh || sSh.getLastRow() < 2) return false;
  const rows = sSh.getRange(2, 1, sSh.getLastRow() - 1, 23).getValues();
  rows.forEach((r, idx) => {
    const lv = parseNum_(r[0], 0);
    const v2 = STAGE_BALANCE_V2[lv];
    if (!v2) return;
    sSh.getRange(idx + 2, 9).setValue(v2.bossHp);
    sSh.getRange(idx + 2, 22).setValue(v2.estGoldPerRun);
  });
  clearBalanceCache_();
  return true;
}

function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const act = params.action ? String(params.action) : '';
    const forceRefresh = String(params.nocache || '') === '1';

    if (act === 'ping') {
      return jsonResponse_({
        ok: true,
        version: BACKEND_VERSION,
        contentMode: 'frontend_bundled',
        time: new Date().toISOString()
      });
    }

    if (act === 'clear_cache') {
      return jsonResponse_({
        ok: clearBalanceCache_(),
        version: BACKEND_VERSION,
        cleared: true,
        time: new Date().toISOString()
      });
    }

    // Default & action=get_balance: return cached live-ops balance (no grade_1~12 sheet scan)
    const res = getCachedBalance_(forceRefresh);
    return jsonResponse_({
      ok: !!res.balance,
      version: BACKEND_VERSION,
      contentMode: 'frontend_bundled',
      cacheHit: res.cacheHit,
      balance: res.balance,
      updatedAt: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (body.action === 'ping') {
      return jsonResponse_({
        ok: true,
        version: BACKEND_VERSION,
        contentMode: 'frontend_bundled',
        time: new Date().toISOString()
      });
    }
    if (body.action === 'clear_cache') {
      return jsonResponse_({
        ok: clearBalanceCache_(),
        version: BACKEND_VERSION,
        cleared: true,
        time: new Date().toISOString()
      });
    }
    if (['get_user', 'register', 'login', 'google_login', 'save_user_state'].indexOf(body.action) >= 0) {
      return jsonResponse_(handleUserAuthAndSync_(ss, body));
    }
    return jsonResponse_({ ok: false, error: 'Unsupported action: ' + body.action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
