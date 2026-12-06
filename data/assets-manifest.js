// 배경·몬스터·영웅·VFX·오디오·장비 에셋 경로 매니페스트
const BGS_SRC = {
  "meadow": "./assets/bg/meadow.webp",
  "desert": "./assets/bg/desert.webp",
  "tundra": "./assets/bg/tundra.webp",
  "castle": "./assets/bg/castle.webp",
  "forest": "./assets/bg/forest.webp",
  "field": "./assets/bg/field.webp",
  "sun_temple": "./assets/bg/sun_temple.webp",
  "ice_fortress": "./assets/bg/ice_fortress.webp",
  "dragon_castle": "./assets/bg/dragon_castle.webp"
};
const HERO_AUDIO_SRC = {
  "knight": {
    "v_attack": "./assets/audio/knight/v_attack.mp3",
    "v_hit": "./assets/audio/knight/v_hit.mp3",
    "v_death": "./assets/audio/knight/v_death.mp3",
    "v_victory": "./assets/audio/knight/v_victory.mp3",
    "s_attack": "./assets/audio/knight/s_attack.mp3",
    "s_ultimate": "./assets/audio/knight/s_ultimate.mp3",
    "v_ultimate": "./assets/audio/knight/v_ultimate.mp3"
  },
  "archer": {
    "v_attack": "./assets/audio/archer/v_attack.mp3",
    "v_ultimate": "./assets/audio/archer/v_ultimate.mp3",
    "v_hit": "./assets/audio/archer/v_hit.mp3",
    "v_death": "./assets/audio/archer/v_death.mp3",
    "v_victory": "./assets/audio/archer/v_victory.mp3",
    "s_attack": "./assets/audio/archer/s_attack.mp3",
    "s_ultimate": "./assets/audio/archer/s_ultimate.mp3"
  },
  "mage": {
    "v_attack": "./assets/audio/mage/v_attack.mp3",
    "v_hit": "./assets/audio/mage/v_hit.mp3",
    "v_death": "./assets/audio/mage/v_death.mp3",
    "v_victory": "./assets/audio/mage/v_victory.mp3",
    "s_attack": "./assets/audio/mage/s_attack.mp3",
    "s_ultimate": "./assets/audio/mage/s_ultimate.mp3",
    "v_ultimate": "./assets/audio/mage/v_ultimate.mp3"
  }
};
const MONS_SRC = {
  "slime": "./assets/monsters/slime.webp",
  "goblin": "./assets/monsters/goblin.webp",
  "golem": "./assets/monsters/golem.webp",
  "dragon": "./assets/monsters/dragon.webp",
  "potion": "./assets/monsters/potion.webp",
  "orc": "./assets/monsters/orc.webp",
  "skeleton": "./assets/monsters/skeleton.webp",
  "sphinx": "./assets/monsters/sphinx.webp",
  "demon_lord": "./assets/monsters/demon_lord.webp",
  "lich": "./assets/monsters/lich.webp",
  "hydra": "./assets/monsters/hydra.webp",
  "emperor": "./assets/monsters/emperor.webp"
};
const MONS_DEATH_SRC = {
  "slime": "./assets/monsters/death_slime.webp",
  "goblin": "./assets/monsters/death_goblin.webp",
  "golem": "./assets/monsters/death_golem.webp",
  "dragon": "./assets/monsters/death_dragon.webp"
};
const HERO_STRIPS_SRC = {
  "knight": {
    "idle": "./assets/heroes/knight/idle.webp",
    "walk": "./assets/heroes/knight/walk.webp",
    "run": "./assets/heroes/knight/run.webp",
    "attack1": "./assets/heroes/knight/attack1.webp",
    "ultimate": "./assets/heroes/knight/ultimate.webp",
    "hurt": "./assets/heroes/knight/hurt.webp",
    "death": "./assets/heroes/knight/death.webp",
    "victory": "./assets/heroes/knight/victory.webp"
  },
  "archer": {
    "idle": "./assets/heroes/archer/idle.webp",
    "walk": "./assets/heroes/archer/walk.webp",
    "run": "./assets/heroes/archer/run.webp",
    "attack1": "./assets/heroes/archer/attack1.webp",
    "ultimate": "./assets/heroes/archer/ultimate.webp",
    "hurt": "./assets/heroes/archer/hurt.webp",
    "death": "./assets/heroes/archer/death.webp",
    "victory": "./assets/heroes/archer/victory.webp"
  },
  "mage": {
    "idle": "./assets/heroes/mage/idle.webp",
    "walk": "./assets/heroes/mage/walk.webp",
    "run": "./assets/heroes/mage/run.webp",
    "attack1": "./assets/heroes/mage/attack1.webp",
    "ultimate": "./assets/heroes/mage/ultimate.webp",
    "hurt": "./assets/heroes/mage/hurt.webp",
    "death": "./assets/heroes/mage/death.webp",
    "victory": "./assets/heroes/mage/victory.webp"
  }
};
const HERO_PORTRAITS_SRC = {
  "knight": "./assets/heroes/knight/portrait.webp",
  "archer": "./assets/heroes/archer/portrait.webp",
  "mage": "./assets/heroes/mage/portrait.webp"
};
const HERO_FULL_SRC = {
  "knight": "./assets/heroes/knight/full.webp",
  "archer": "./assets/heroes/archer/full.webp",
  "mage": "./assets/heroes/mage/full.webp"
};
const HERO_VFX_SRC = {
  "archer": {
    "normal": "./assets/heroes/archer/vfx_normal.webp",
    "ultimate": "./assets/heroes/archer/vfx_ultimate.webp"
  },
  "mage": {
    "normal": "./assets/heroes/mage/vfx_normal.webp",
    "ultimate": "./assets/heroes/mage/vfx_ultimate.webp"
  }
};
const HERO_META = {
  "knight": {
    "name": "성기사",
    "sub": "ActionGameAsset 최종 성기사 · 체형 고정 & 자연스러운 달리기 보정",
    "desc": "단단한 성기사 갑옷과 성검으로 전방을 돌파하는 열혈 검사입니다. 빠른 참격과 성검 강림 필살기로 보스를 압도합니다.",
    "ultName": "⚡ 필살기: 성검 강림!",
    "role": "근접 밸런스 · 성검 참격",
    "badge": "⚔️ 성기사",
    "themeFrom": "#1e3a8a",
    "themeGlow": "rgba(250, 204, 21, 0.35)",
    "accentText": "text-amber-800",
    "fps": 14,
    "frames": {
      "idle": 8,
      "walk": 24,
      "run": 12,
      "attack1": 8,
      "ultimate": 24,
      "hurt": 8,
      "death": 10,
      "victory": 8,
      "attack2": 8,
      "heal": 8
    },
    "vfxColor": "#facc15",
    "animFps": {
      "idle": 10,
      "walk": 18,
      "run": 16,
      "attack1": 14,
      "attack2": 14,
      "ultimate": 18,
      "hurt": 12,
      "death": 10,
      "victory": 10,
      "heal": 10
    }
  },
  "archer": {
    "name": "레인저",
    "sub": "ActionGameAsset 풀 모션 · 에메랄드 화살 & 필살기 VFX",
    "desc": "민첩한 몸놀림과 에메랄드 바람 화살로 적을 꿰뚫는 숲의 명사수입니다. 일반 화살과 필살기 마법진 화살이 적에게 직접 날아가 폭발합니다.",
    "ultName": "🏹 필살기: 에메랄드 스타 애로우!",
    "role": "원거리 고속 · 관통 화살 VFX",
    "badge": "🏹 레인저",
    "themeFrom": "#064e3b",
    "themeGlow": "rgba(52, 211, 153, 0.40)",
    "accentText": "text-emerald-300",
    "fps": 14,
    "animFps": {
      "idle": 10,
      "walk": 14,
      "run": 16,
      "attack1": 15,
      "attack2": 15,
      "ultimate": 16,
      "hurt": 12,
      "death": 10,
      "victory": 12,
      "heal": 12
    },
    "frames": {
      "idle": 12,
      "walk": 24,
      "run": 24,
      "attack1": 12,
      "ultimate": 24,
      "hurt": 8,
      "death": 12,
      "victory": 12,
      "attack2": 12,
      "heal": 12
    },
    "vfxFrames": {
      "normal": 12,
      "ultimate": 16
    },
    "vfxColor": "#34d399"
  },
  "mage": {
    "name": "대마도사",
    "sub": "ActionGameAsset 풀 모션 · 아케인 투사체 & 24f 성운 폭발 VFX",
    "desc": "성운의 마력을 다루는 매혹적인 대마도사입니다. 고위 마법진을 전개해 강력한 아케인 구체와 성운 폭발로 몬스터를 제압합니다.",
    "ultName": "🔮 필살기: 갤럭시 아케인 노바!",
    "role": "원거리 광역 · 아케인 마법",
    "badge": "🔮 대마도사",
    "themeFrom": "#4c1d95",
    "themeGlow": "rgba(192, 132, 252, 0.38)",
    "accentText": "text-purple-300",
    "fps": 14,
    "frames": {
      "idle": 4,
      "walk": 24,
      "run": 24,
      "attack1": 11,
      "ultimate": 24,
      "hurt": 12,
      "death": 16,
      "victory": 8,
      "attack2": 11,
      "heal": 8
    },
    "vfxColor": "#c084fc",
    "animFps": {
      "idle": 6,
      "walk": 18,
      "run": 22,
      "attack1": 14,
      "attack2": 14,
      "ultimate": 16,
      "hurt": 14,
      "death": 12,
      "victory": 10,
      "heal": 10
    },
    "vfxFrames": {
      "normal": 8,
      "ultimate": 24
    }
  }
};
const STRIPS_SRC = HERO_STRIPS_SRC.knight;
const STRIP_FRAMES = HERO_META.knight.frames;
const CELL_SZ = 260;
const HERO_PORTRAIT_SRC = HERO_PORTRAITS_SRC.knight;
const ITEM_IMGS = {
  "k_weapon_1": "./assets/items/k_weapon_1.webp",
  "k_weapon_2": "./assets/items/k_weapon_2.webp",
  "k_weapon_3": "./assets/items/k_weapon_3.webp",
  "k_weapon_4": "./assets/items/k_weapon_4.webp",
  "k_weapon_5": "./assets/items/k_weapon_5.webp",
  "k_armor_1": "./assets/items/k_armor_1.webp",
  "k_armor_2": "./assets/items/k_armor_2.webp",
  "k_armor_3": "./assets/items/k_armor_3.webp",
  "k_armor_4": "./assets/items/k_armor_4.webp",
  "k_helm_1": "./assets/items/k_helm_1.webp",
  "k_helm_2": "./assets/items/k_helm_2.webp",
  "k_helm_3": "./assets/items/k_helm_3.webp",
  "k_helm_4": "./assets/items/k_helm_4.webp",
  "k_cape_1": "./assets/items/k_cape_1.webp",
  "k_cape_2": "./assets/items/k_cape_2.webp",
  "k_cape_3": "./assets/items/k_cape_3.webp",
  "k_cape_4": "./assets/items/k_cape_4.webp",
  "k_pet_1": "./assets/items/k_pet_1.webp",
  "k_pet_2": "./assets/items/k_pet_2.webp",
  "k_pet_3": "./assets/items/k_pet_3.webp",
  "k_pet_4": "./assets/items/k_pet_4.webp",
  "a_weapon_1": "./assets/items/a_weapon_1.webp",
  "a_weapon_2": "./assets/items/a_weapon_2.webp",
  "a_weapon_3": "./assets/items/a_weapon_3.webp",
  "a_weapon_4": "./assets/items/a_weapon_4.webp",
  "a_armor_1": "./assets/items/a_armor_1.webp",
  "a_armor_2": "./assets/items/a_armor_2.webp",
  "a_helm_1": "./assets/items/a_helm_1.webp",
  "a_helm_2": "./assets/items/a_helm_2.webp",
  "a_cape_1": "./assets/items/a_cape_1.webp",
  "a_pet_1": "./assets/items/a_pet_1.webp",
  "m_weapon_1": "./assets/items/m_weapon_1.webp",
  "m_weapon_2": "./assets/items/m_weapon_2.webp",
  "m_weapon_3": "./assets/items/m_weapon_3.webp",
  "m_weapon_4": "./assets/items/m_weapon_4.webp",
  "m_armor_1": "./assets/items/m_armor_1.webp",
  "m_armor_2": "./assets/items/m_armor_2.webp",
  "m_helm_1": "./assets/items/m_helm_1.webp",
  "m_helm_2": "./assets/items/m_helm_2.webp",
  "m_cape_1": "./assets/items/m_cape_1.webp",
  "m_pet_1": "./assets/items/m_pet_1.webp"
};
