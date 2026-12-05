/**
 * =========================================================================
 * 워즈 퀘스트 v20 — Google Sheets + Apps Script 통합 백엔드 (Code.gs v3.1)
 * =========================================================================
 * [지원 기능]
 * 1. GET  : 초1~중3 9레벨 790 영단어 조회 (grade_1 ~ grade_9) / ?action=ping 테스트
 * 2. POST :
 *    - ping            : 백엔드 연결 테스트
 *    - register        : 신규 회원가입 (users 시트 자동 생성 및 기록 + play_logs 기록)
 *    - login           : ID/비밀번호 로그인 (SHA-256 해시 검증)
 *    - google_login    : Google 계정 로그인 / 자동 신규 가입
 *    - get_user        : 구글 시트 users 탭에서 최신 사용자 데이터 불러오기 (관리자 DB 수정 즉시 반영!)
 *    - save_user_state : 캐릭터 선택(hero_class), 클리어 현황(unlocked_level, cleared_levels),
 *                        보유 금화(gold), 인벤토리·장착 장비(owned_items, equipped_by_class) 실시간 저장
 *
 * [배포 방법]
 * 1. '초등 영단어 횡스크롤 게임 DB' 구글 시트 -> [확장 프로그램] -> [Apps Script]
 * 2. 기존 코드를 모두 지우고 이 코드 전체를 붙여넣은 뒤 저장(Ctrl+S)
 * 3. [배포] -> [새 배포] (또는 [배포 관리] -> 연필 아이콘 -> 버전: 새 버전)
 *    - 유형: 웹 앱 / 실행 주체: 나 / 액세스 권한: 모든 사용자 -> [배포]
 * 4. 발급된 웹 앱 URL(https://script.google.com/macros/s/.../exec)을
 *    워즈 퀘스트 게임 우측 상단 ⚙ 설정(또는 index.html의 DEFAULT_GAS_URL)에 입력!
 * =========================================================================
 */

const GRADE_SHEETS = ['grade_1', 'grade_2', 'grade_3', 'grade_4', 'grade_5', 'grade_6', 'grade_7', 'grade_8', 'grade_9'];
const SHEET_PROGRESS = 'progress';
const SHEET_USERS = 'users';
const SHEET_LOGS = 'play_logs';

const WORD_HEADERS = ['id', 'grade', 'word', 'meaning', 'category'];
const PROGRESS_HEADERS = ['player', 'unlockedGrade', 'clearedGrades', 'totalCleared', 'bestCombo', 'heroClass', 'updatedAt'];
const USER_HEADERS = [
  'user_id', 'auth_provider', 'display_name', 'password_hash', 'email',
  'hero_class', 'needs_hero_select', 'gold', 'unlocked_level',
  'cleared_levels_json', 'owned_items_json', 'equipped_json',
  'equipped_by_class_json', 'wrong_words_json', 'created_at', 'updated_at'
];
const LOG_HEADERS = ['timestamp', 'user_id', 'display_name', 'event', 'hero_class', 'unlocked_level', 'cleared_levels', 'gold'];

function getOrCreateSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function appendLog_(ss, uid, displayName, eventName, heroClass, unlockedLv, clearedArr, gold) {
  const sh = getOrCreateSheet_(ss, SHEET_LOGS, LOG_HEADERS);
  sh.appendRow([
    new Date().toISOString(),
    String(uid || ''),
    String(displayName || ''),
    String(eventName || ''),
    String(heroClass || 'archer'),
    Number(unlockedLv || 1),
    JSON.stringify(Array.isArray(clearedArr) ? clearedArr : []),
    Number(gold || 0)
  ]);
}

function readGradeWords_(ss) {
  const allWords = [];
  const seen = {};
  GRADE_SHEETS.forEach((sheetName, idx) => {
    const gradeNum = idx + 1;
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) return;
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return;
    const values = sheet.getRange(2, 1, lastRow - 1, WORD_HEADERS.length).getValues();
    values.forEach((row, rIdx) => {
      const word = String(row[2] || '').trim();
      const meaning = String(row[3] || '').trim();
      if (!word || !meaning) return;
      const key = word.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      allWords.push({
        id: String(row[0] || ('g' + gradeNum + '_' + (rIdx + 1))),
        grade: Number(row[1]) || gradeNum,
        word: word,
        meaning: meaning,
        category: String(row[4] || '')
      });
    });
  });
  return allWords;
}

function safeParse_(str, fallback) {
  try {
    const v = JSON.parse(String(str || ''));
    return v !== null && v !== undefined ? v : fallback;
  } catch (e) {
    return fallback;
  }
}

function rowToUser_(r) {
  const hc = String(r[5] || 'archer');
  const defaultEqByClass = {
    knight: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
    archer: { weapon: 'archer_weapon_01', armor: null, helm: null, cape: null, pet: null },
    mage:   { weapon: 'mage_weapon_01',   armor: null, helm: null, cape: null, pet: null }
  };
  const goldVal = (r[7] !== '' && r[7] !== null && r[7] !== undefined && !isNaN(Number(r[7]))) ? Number(r[7]) : 250;
  return {
    user_id: String(r[0] || ''),
    auth_provider: String(r[1] || 'local'),
    display_name: String(r[2] || r[0] || ''),
    email: String(r[4] || ''),
    hero_class: hc,
    needs_hero_select: String(r[6]).toLowerCase() === 'true',
    gold: goldVal,
    unlocked_level: Math.max(1, Math.min(9, Number(r[8] || 1))),
    cleared_levels: safeParse_(r[9], []),
    owned_items: safeParse_(r[10], ['knight_weapon_01', 'archer_weapon_01', 'mage_weapon_01']),
    equipped: safeParse_(r[11], defaultEqByClass[hc] || defaultEqByClass.archer),
    equipped_by_class: safeParse_(r[12], defaultEqByClass),
    wrong_words: safeParse_(r[13], []),
    created_at: String(r[14] || ''),
    updated_at: String(r[15] || '')
  };
}

function handleUserAuthAndSync_(ss, payload) {
  const sh = getOrCreateSheet_(ss, SHEET_USERS, USER_HEADERS);
  const rows = sh.getDataRange().getValues();
  const action = String(payload.action || '');
  const uid = String(payload.user_id || '').trim().toLowerCase();
  if (!uid) return { ok: false, error: '아이디가 비어 있습니다.' };

  let foundRow = -1;
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === uid) {
      foundRow = i + 1;
      break;
    }
  }

  const now = new Date().toISOString();
  const defaultOwned = ['knight_weapon_01', 'archer_weapon_01', 'mage_weapon_01'];
  const defaultEqByClass = {
    knight: { weapon: 'knight_weapon_01', armor: null, helm: null, cape: null, pet: null },
    archer: { weapon: 'archer_weapon_01', armor: null, helm: null, cape: null, pet: null },
    mage:   { weapon: 'mage_weapon_01',   armor: null, helm: null, cape: null, pet: null }
  };

  if (action === 'get_user') {
    if (foundRow < 0) return { ok: false, not_found: true, error: 'DB에 등록되지 않은 사용자입니다.' };
    return { ok: true, user: rowToUser_(rows[foundRow - 1]) };
  }

  if (action === 'register') {
    if (foundRow > 0) return { ok: false, error: '이미 존재하는 아이디입니다.' };
    const hc = String(payload.hero_class || 'archer');
    const goldVal = (payload.gold !== undefined && payload.gold !== null && !isNaN(Number(payload.gold))) ? Number(payload.gold) : 250;
    const newRow = [
      uid,
      'local',
      String(payload.display_name || uid),
      String(payload.password_hash || ''),
      String(payload.email || ''),
      hc,
      'true',
      goldVal,
      Math.max(1, Number(payload.unlocked_level || 1)),
      JSON.stringify(payload.cleared_levels || []),
      JSON.stringify(payload.owned_items || defaultOwned),
      JSON.stringify(payload.equipped || defaultEqByClass[hc] || defaultEqByClass.archer),
      JSON.stringify(payload.equipped_by_class || defaultEqByClass),
      JSON.stringify(payload.wrong_words || []),
      now,
      now
    ];
    sh.appendRow(newRow);
    appendLog_(ss, uid, newRow[2], 'register', hc, 1, [], newRow[7]);
    return { ok: true, user: rowToUser_(newRow) };
  }

  if (action === 'login') {
    if (foundRow < 0) return { ok: false, error: '존재하지 않는 아이디입니다.' };
    const r = rows[foundRow - 1];
    if (String(r[1]) === 'local' && String(r[3]) !== String(payload.password_hash || '')) {
      return { ok: false, error: '비밀번호가 일치하지 않습니다.' };
    }
    return { ok: true, user: rowToUser_(r) };
  }

  if (action === 'google_login') {
    if (foundRow < 0) {
      const hc = String(payload.hero_class || 'archer');
      const newRow = [
        uid,
        'google',
        String(payload.display_name || payload.email || uid),
        '',
        String(payload.email || ''),
        hc,
        'true',
        250,
        1,
        '[]',
        JSON.stringify(defaultOwned),
        JSON.stringify(defaultEqByClass.archer),
        JSON.stringify(defaultEqByClass),
        '[]',
        now,
        now
      ];
      sh.appendRow(newRow);
      appendLog_(ss, uid, newRow[2], 'google_register', hc, 1, [], 250);
      return { ok: true, user: rowToUser_(newRow), is_new: true };
    }
    return { ok: true, user: rowToUser_(rows[foundRow - 1]), is_new: false };
  }

  if (action === 'save_user_state') {
    const hc = String(payload.hero_class || 'archer');
    const unlocked = Math.max(1, Math.min(9, Number(payload.unlocked_level || 1)));
    const cleared = Array.isArray(payload.cleared_levels) ? payload.cleared_levels : [];
    const gold = Number(payload.gold || 0);
    if (foundRow < 0) {
      const newRow = [
        uid, 'local', String(payload.display_name || uid), '', '',
        hc, String(!!payload.needs_hero_select), gold, unlocked,
        JSON.stringify(cleared),
        JSON.stringify(payload.owned_items || defaultOwned),
        JSON.stringify(payload.equipped || defaultEqByClass[hc] || defaultEqByClass.archer),
        JSON.stringify(payload.equipped_by_class || defaultEqByClass),
        JSON.stringify(payload.wrong_words || []),
        now, now
      ];
      sh.appendRow(newRow);
    } else {
      sh.getRange(foundRow, 6, 1, 9).setValues([[
        hc,
        String(!!payload.needs_hero_select),
        gold,
        unlocked,
        JSON.stringify(cleared),
        JSON.stringify(payload.owned_items || defaultOwned),
        JSON.stringify(payload.equipped || {}),
        JSON.stringify(payload.equipped_by_class || defaultEqByClass),
        JSON.stringify(payload.wrong_words || [])
      ]]);
      sh.getRange(foundRow, 16).setValue(now);
    }
    const ev = String(payload.event || 'state_update');
    if (ev.indexOf('hero_selected') === 0 || ev.indexOf('stage_clear') === 0 || ev.indexOf('shop_buy') === 0 || ev.indexOf('initial_cloud_push') === 0) {
      appendLog_(ss, uid, payload.display_name || uid, ev, hc, unlocked, cleared, gold);
    }
    return { ok: true, updated_at: now };
  }

  return { ok: false, error: '지원하지 않는 요청입니다: ' + action };
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    if (e && e.parameter && e.parameter.action === 'ping') {
      return jsonResponse_({ ok: true, version: 'Code.gs v3.1 (Words Quest v20)', time: new Date().toISOString() });
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    return jsonResponse_({
      ok: true,
      version: 'Code.gs v3.1 (Words Quest v20)',
      words: readGradeWords_(ss),
      syncedAt: new Date().toISOString()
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
      return jsonResponse_({ ok: true, version: 'Code.gs v3.1 (Words Quest v20)', time: new Date().toISOString() });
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
