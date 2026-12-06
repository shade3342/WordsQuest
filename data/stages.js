// Lv.1~Lv.9 스테이지 구성 데이터
const STAGES = [
  { lv:1, name:'초등 1학년 · 에메랄드 초원',   bossName:'킹 슬라임',       bg:'meadow',        mon:'slime',      monPool:['slime'],                  boss:'slime',      time:20, bossTime:60, bossHp:5, reward:250  },
  { lv:2, name:'초등 2학년 · 신비의 숲',       bossName:'오크 워로드',     bg:'forest',        mon:'goblin',     monPool:['slime','goblin'],         boss:'orc',        time:20, bossTime:60, bossHp:5, reward:500  },
  { lv:3, name:'초등 3학년 · 황금 사막 유적',   bossName:'파라오 스핑크스', bg:'field',         mon:'orc',        monPool:['goblin','orc'],           boss:'sphinx',     time:20, bossTime:60, bossHp:5, reward:750  },
  { lv:4, name:'초등 4학년 · 오로라 설원',     bossName:'프로스트 타이탄', bg:'desert',        mon:'golem',      monPool:['orc','golem'],            boss:'golem',      time:17, bossTime:52, bossHp:5, reward:1000 },
  { lv:5, name:'초등 5학년 · 화산 협곡',       bossName:'인페르노 드래곤', bg:'sun_temple',    mon:'skeleton',   monPool:['orc','skeleton'],         boss:'dragon',     time:17, bossTime:52, bossHp:5, reward:1250 },
  { lv:6, name:'초등 6학년 · 암흑 마왕성',     bossName:'암흑 마왕',       bg:'tundra',        mon:'skeleton',   monPool:['skeleton','golem'],       boss:'demon_lord', time:17, bossTime:52, bossHp:5, reward:1500 },
  { lv:7, name:'중등 1학년 · 붉은 달의 폐허',   bossName:'크림슨 리치',     bg:'ice_fortress',  mon:'skeleton',   monPool:['skeleton','orc','golem'], boss:'lich',       time:15, bossTime:45, bossHp:5, reward:1750 },
  { lv:8, name:'중등 2학년 · 심연의 설원',     bossName:'어비스 히드라',   bg:'castle',        mon:'golem',      monPool:['golem','skeleton','dragon'], boss:'hydra',   time:15, bossTime:45, bossHp:5, reward:2000 },
  { lv:9, name:'중등 3학년 · 아케인 성채',     bossName:'아케인 엠퍼러',   bg:'dragon_castle', mon:'demon_lord', monPool:['skeleton','dragon','demon_lord'], boss:'emperor', time:15, bossTime:45, bossHp:5, reward:2250 }
];

// Preload images (all 3 playable heroes + VFX strips!)
