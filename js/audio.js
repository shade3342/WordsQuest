// 영웅 음성 풀·몬스터 효과음·9스테이지 BGM·TTS 발음
// ==================== 30FPS BATTLE ENGINE ====================
let battle = null;
let lastTs = 0;

function playTone(freq, dur = 0.12, type = 'triangle') {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!window._ac) window._ac = new AC();
    const o = window._ac.createOscillator();
    const g = window._ac.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, window._ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, window._ac.currentTime + dur);
    o.connect(g); g.connect(window._ac.destination);
    o.start(); o.stop(window._ac.currentTime + dur);
  } catch {}
}


// ==================== REAL HERO VOICES, SFX, MONSTER SFX & 9-STAGE FANTASY BGM ====================
let bgmEnabled = true;
let bgmTimer = null;
let bgmStep = 0;

function getAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!window._ac) window._ac = new AC();
  if (window._ac.state === 'suspended') window._ac.resume().catch(() => {});
  return window._ac;
}

const _heroAudioPool = {};
function releaseHeroAudioPool(hc) {
  const p = _heroAudioPool[hc];
  if (!p) return;
  Object.values(p).forEach(a => {
    try { a.pause(); a.src = ''; a.load(); } catch {}
  });
  delete _heroAudioPool[hc];
}
function playHeroAudio(hc, key, vol = 0.85) {
  try {
    const bank = HERO_AUDIO_SRC[hc];
    if (!bank) return;
    const effKey = bank[key] ? key : (key === 'v_ultimate' ? 'v_attack' : null);
    if (!effKey || !bank[effKey]) return;
    if (!_heroAudioPool[hc]) _heroAudioPool[hc] = {};
    let a = _heroAudioPool[hc][effKey];
    if (!a) {
      a = new Audio(bank[effKey]);
      a.preload = 'auto';
      _heroAudioPool[hc][effKey] = a;
    }
    a.volume = Math.min(1, Math.max(0, vol));
    a.currentTime = 0;
    a.play().catch(() => {});
  } catch {}
}

// 4 Distinct Monster-Specific Attack Sounds (Slime / Goblin / Golem / Dragon)
function playMonsterAttackSfx(monKey) {
  try {
    const ac = getAudioCtx();
    const now = ac.currentTime;
    const playOsc = (type, f1, f2, dur, vol, delay = 0) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1, now + delay);
      o.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + delay + dur);
      g.gain.setValueAtTime(vol, now + delay);
      g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      o.connect(g); g.connect(ac.destination);
      o.start(now + delay); o.stop(now + delay + dur + 0.02);
    };
    if (monKey === 'slime') {
      playOsc('sine', 210, 540, 0.12, 0.24, 0);
      playOsc('triangle', 460, 150, 0.20, 0.20, 0.10);
    } else if (monKey === 'goblin') {
      playOsc('sawtooth', 520, 260, 0.14, 0.20, 0);
      playOsc('square', 190, 80, 0.18, 0.22, 0.14);
    } else if (monKey === 'orc') {
      // Heavy axe swing + low grunt thud
      playOsc('sawtooth', 160, 58, 0.26, 0.28, 0);
      playOsc('triangle', 320, 95, 0.18, 0.22, 0.14);
    } else if (monKey === 'skeleton') {
      // Sharp metallic sword clang + eerie rattle
      playOsc('square', 980, 340, 0.14, 0.16, 0);
      playOsc('sawtooth', 640, 220, 0.18, 0.18, 0.10);
    } else if (monKey === 'golem') {
      // Massive seismic ice smash
      playOsc('triangle', 110, 36, 0.34, 0.32, 0);
      playOsc('sawtooth', 260, 75, 0.22, 0.18, 0.08);
    } else if (monKey === 'sphinx') {
      // Mystical desert sandstorm wave
      playOsc('sine', 420, 860, 0.18, 0.20, 0);
      playOsc('triangle', 740, 240, 0.26, 0.22, 0.14);
    } else if (monKey === 'dragon') {
      // Deep fiery roar + flame burst
      playOsc('sawtooth', 150, 48, 0.38, 0.30, 0);
      playOsc('sawtooth', 380, 120, 0.28, 0.20, 0.12);
    } else if (monKey === 'demon_lord') {
      // Dark thunderous greatsword cleave
      playOsc('sawtooth', 130, 38, 0.36, 0.32, 0);
      playOsc('square', 460, 110, 0.24, 0.22, 0.12);
    } else if (monKey === 'lich') {
      // Haunted necromantic curse bolt
      playOsc('sine', 780, 210, 0.28, 0.22, 0);
      playOsc('triangle', 310, 140, 0.26, 0.20, 0.10);
    } else if (monKey === 'hydra') {
      // Triple-headed frost shriek
      playOsc('sawtooth', 540, 190, 0.16, 0.18, 0);
      playOsc('sawtooth', 440, 150, 0.18, 0.18, 0.09);
      playOsc('sawtooth', 340, 110, 0.22, 0.20, 0.18);
    } else {
      // Arcane Emperor cosmic beam
      playOsc('sine', 880, 290, 0.24, 0.22, 0);
      playOsc('triangle', 620, 180, 0.30, 0.24, 0.10);
    }
  } catch {}
}

const STAGE_BGM_PROFILES = {
  1: { bpm: 108, wave: 'sine',     notes: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 1046.5], bass: [261.63, 196.00] }, // 초원 하프
  2: { bpm: 100, wave: 'triangle', notes: [392.00, 493.88, 587.33, 739.99, 659.25, 587.33, 493.88, 587.33], bass: [196.00, 146.83] }, // 숲 첼레스타
  3: { bpm: 116, wave: 'triangle', notes: [587.33, 659.25, 739.99, 880.00, 739.99, 659.25, 587.33, 493.88], bass: [293.66, 220.00] }, // 들판 류트
  4: { bpm: 106, wave: 'sine',     notes: [440.00, 466.16, 554.37, 587.33, 659.25, 587.33, 554.37, 466.16], bass: [220.00, 164.81] }, // 사막 오드
  5: { bpm: 98,  wave: 'sine',     notes: [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33], bass: [261.63, 220.00] }, // 태양 신전
  6: { bpm: 92,  wave: 'sine',     notes: [440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 440.00], bass: [220.00, 174.61] }, // 서리 설원
  7: { bpm: 104, wave: 'triangle', notes: [293.66, 349.23, 440.00, 523.25, 466.16, 440.00, 349.23, 329.63], bass: [146.83, 110.00] }, // 빙하 요새
  8: { bpm: 114, wave: 'triangle', notes: [329.63, 392.00, 493.88, 466.16, 493.88, 392.00, 369.99, 329.63], bass: [164.81, 123.47] }, // 마왕성 회랑
  9: { bpm: 124, wave: 'sawtooth', notes: [261.63, 311.13, 392.00, 466.16, 523.25, 466.16, 392.00, 311.13], bass: [130.81, 98.00] }   // 드래곤 성
};

function stopStageBGM() {
  if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
}

function startStageBGM(lv) {
  stopStageBGM();
  if (!bgmEnabled) return;
  const prof = STAGE_BGM_PROFILES[lv] || STAGE_BGM_PROFILES[1];
  const stepMs = Math.round((60 / prof.bpm) * 500); // 8th-note gentle arpeggio
  bgmStep = 0;
  const playStep = () => {
    if (!bgmEnabled || !battle) return;
    try {
      const ac = getAudioCtx();
      const now = ac.currentTime;
      const freq = prof.notes[bgmStep % prof.notes.length];
      const o = ac.createOscillator();
      const g = ac.createGain();
      const lf = ac.createBiquadFilter();
      lf.type = 'lowpass';
      lf.frequency.value = prof.wave === 'sawtooth' ? 900 : 1800;
      o.type = prof.wave;
      o.frequency.value = freq;
      const peak = prof.wave === 'sawtooth' ? 0.028 : 0.048;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs / 1000) * 1.45);
      o.connect(lf); lf.connect(g); g.connect(ac.destination);
      o.start(now); o.stop(now + (stepMs / 1000) * 1.5);

      // Soft bass pad every 4 steps
      if (bgmStep % 4 === 0) {
        const bFreq = prof.bass[Math.floor(bgmStep / 4) % prof.bass.length];
        const bo = ac.createOscillator();
        const bg = ac.createGain();
        bo.type = 'sine';
        bo.frequency.value = bFreq;
        bg.gain.setValueAtTime(0.0001, now);
        bg.gain.linearRampToValueAtTime(0.04, now + 0.08);
        bg.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs / 1000) * 3.8);
        bo.connect(bg); bg.connect(ac.destination);
        bo.start(now); bo.stop(now + (stepMs / 1000) * 3.9);
      }
      bgmStep++;
    } catch {}
  };
  playStep();
  bgmTimer = setInterval(playStep, stepMs);
}

function speakWord(w) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(w);
    u.lang = 'en-US'; u.rate = 0.92;
    speechSynthesis.speak(u);
  } catch {}
}


