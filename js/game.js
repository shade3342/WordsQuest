/* === data-items.js === */
// knight 전용 코스메틱 무기·장비 카탈로그
const COSMETICS_KNIGHT = [{"id": "knight_weapon_01", "heroClass": "knight", "tier": 1, "slot": "weapon", "name": "녹슨 수련용 철검", "rarity": "common", "rarLabel": "일반", "price": 0, "icon": "k_weapon_1", "hue": 0, "lore": "[기사 전용 · Tier 1] 녹슨 철검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_02", "heroClass": "knight", "tier": 2, "slot": "weapon", "name": "견습 은빛 검", "rarity": "common", "rarLabel": "일반", "price": 1000, "icon": "k_weapon_1", "hue": 15, "lore": "[기사 전용 · Tier 2] 수습생 브로드소드. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_03", "heroClass": "knight", "tier": 3, "slot": "weapon", "name": "왕국 수호 장검", "rarity": "common", "rarLabel": "일반", "price": 1750, "icon": "k_weapon_1", "hue": -20, "lore": "[기사 전용 · Tier 3] 용병 강철검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_04", "heroClass": "knight", "tier": 4, "slot": "weapon", "name": "청기사 브로드소드", "rarity": "common", "rarLabel": "일반", "price": 2750, "icon": "k_weapon_1", "hue": 35, "lore": "[기사 전용 · Tier 4] 강철 롱소드. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_05", "heroClass": "knight", "tier": 5, "slot": "weapon", "name": "백은 기사검", "rarity": "rare", "rarLabel": "희귀", "price": 4400, "icon": "k_weapon_1", "hue": 0, "lore": "[기사 전용 · Tier 5] 왕국 기사검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_06", "heroClass": "knight", "tier": 6, "slot": "weapon", "name": "로열 블루 롱소드", "rarity": "rare", "rarLabel": "희귀", "price": 6500, "icon": "k_weapon_2", "hue": 0, "lore": "[기사 전용 · Tier 6] 백은 블레이드. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_07", "heroClass": "knight", "tier": 7, "slot": "weapon", "name": "새벽별 기사검", "rarity": "rare", "rarLabel": "희귀", "price": 9400, "icon": "k_weapon_2", "hue": -35, "lore": "[기사 전용 · Tier 7] 사자 대검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_08", "heroClass": "knight", "tier": 8, "slot": "weapon", "name": "성전사 백은검", "rarity": "rare", "rarLabel": "희귀", "price": 13100, "icon": "k_weapon_2", "hue": 0, "imgFilter": "saturate(0.75) brightness(0.88) contrast(1.16)", "lore": "[기사 전용 · Tier 8] 폭풍 검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_09", "heroClass": "knight", "tier": 9, "slot": "weapon", "name": "황금 문장 장검", "rarity": "rare", "rarLabel": "희귀", "price": 18750, "icon": "k_weapon_2", "hue": 0, "lore": "[기사 전용 · Tier 9] 화염 대검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_10", "heroClass": "knight", "tier": 10, "slot": "weapon", "name": "성좌의 롱소드", "rarity": "epic", "rarLabel": "영웅", "price": 26250, "icon": "k_weapon_2", "hue": 0, "imgFilter": "sepia(0.28) saturate(1.15) brightness(0.90) contrast(1.12)", "lore": "[기사 전용 · Tier 10] 빙결 검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_11", "heroClass": "knight", "tier": 11, "slot": "weapon", "name": "성기사의 백은 성광검", "rarity": "epic", "rarLabel": "영웅", "price": 36250, "icon": "k_weapon_3", "hue": 0, "lore": "[기사 전용 · Tier 11] 칠흑 클레이모어. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_12", "heroClass": "knight", "tier": 12, "slot": "weapon", "name": "태양 문장 대검", "rarity": "epic", "rarLabel": "영웅", "price": 50000, "icon": "k_weapon_3", "hue": 0, "imgFilter": "saturate(0.45) brightness(0.82) contrast(1.22)", "lore": "[기사 전용 · Tier 12] 황혼 룬소드. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_13", "heroClass": "knight", "tier": 13, "slot": "weapon", "name": "여명의 엑스칼리버", "rarity": "epic", "rarLabel": "영웅", "price": 68750, "icon": "k_weapon_3", "hue": 0, "imgFilter": "hue-rotate(-14deg) saturate(1.08) brightness(0.92) contrast(1.12)", "lore": "[기사 전용 · Tier 13] 태양 성검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_14", "heroClass": "knight", "tier": 14, "slot": "weapon", "name": "백금 성기사검", "rarity": "epic", "rarLabel": "영웅", "price": 93750, "icon": "k_weapon_3", "hue": 0, "imgFilter": "sepia(0.35) saturate(1.20) brightness(0.88) contrast(1.14)", "lore": "[기사 전용 · Tier 14] 용살자 대검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_15", "heroClass": "knight", "tier": 15, "slot": "weapon", "name": "천공의 성검", "rarity": "epic", "rarLabel": "영웅", "price": 125000, "icon": "k_weapon_3", "hue": -15, "lore": "[기사 전용 · Tier 15] 적월 마검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_16", "heroClass": "knight", "tier": 16, "slot": "weapon", "name": "세라핌 날개 검", "rarity": "mythic", "rarLabel": "신화", "price": 168750, "icon": "k_weapon_4", "hue": 0, "lore": "[기사 전용 · Tier 16] 세라핌 소드. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_17", "heroClass": "knight", "tier": 17, "slot": "weapon", "name": "대성당 수호 대검", "rarity": "mythic", "rarLabel": "신화", "price": 225000, "icon": "k_weapon_4", "hue": 0, "imgFilter": "saturate(0.38) brightness(0.84) contrast(1.22)", "lore": "[기사 전용 · Tier 17] 성운 성검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_18", "heroClass": "knight", "tier": 18, "slot": "weapon", "name": "영원의 성광 대검", "rarity": "mythic", "rarLabel": "신화", "price": 300000, "icon": "k_weapon_5", "hue": 0, "imgFilter": "hue-rotate(-20deg) saturate(1.12) brightness(0.90) contrast(1.14)", "lore": "[기사 전용 · Tier 18] 군주의 검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_19", "heroClass": "knight", "tier": 19, "slot": "weapon", "name": "신성 천사 대검", "rarity": "mythic", "rarLabel": "신화", "price": 400000, "icon": "k_weapon_5", "hue": 0, "imgFilter": "sepia(0.38) saturate(1.25) brightness(0.86) contrast(1.16)", "lore": "[기사 전용 · Tier 19] 뇌제 성검. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_weapon_20", "heroClass": "knight", "tier": 20, "slot": "weapon", "name": "창세의 엑스칼리버", "rarity": "mythic", "rarLabel": "신화", "price": 562500, "icon": "k_weapon_5", "hue": 0, "imgFilter": "saturate(1.18) brightness(1.06) contrast(1.08)", "lore": "[기사 전용 · Tier 20] 성검 엑스칼리버. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_01", "heroClass": "knight", "tier": 1, "slot": "armor", "name": "낡은 수습생 가죽 흉갑", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "k_armor_1", "hue": 0, "lore": "[기사 전용 · Tier 1] 기운 가죽 조끼. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_02", "heroClass": "knight", "tier": 2, "slot": "armor", "name": "견습 백은 경갑", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "k_armor_1", "hue": 15, "lore": "[기사 전용 · Tier 2] 견습 경갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_03", "heroClass": "knight", "tier": 3, "slot": "armor", "name": "왕국 청색 흉갑", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "k_armor_1", "hue": -20, "lore": "[기사 전용 · Tier 3] 용병 징 가죽갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_04", "heroClass": "knight", "tier": 4, "slot": "armor", "name": "청기사 강철 갑옷", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "k_armor_1", "hue": 35, "lore": "[기사 전용 · Tier 4] 강철 흉갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_05", "heroClass": "knight", "tier": 5, "slot": "armor", "name": "백은 플레이트", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "k_armor_1", "hue": 0, "lore": "[기사 전용 · Tier 5] 왕국 청색 판금. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_06", "heroClass": "knight", "tier": 6, "slot": "armor", "name": "로열 블루 판금", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "k_armor_2", "hue": 0, "lore": "[기사 전용 · Tier 6] 백은 플레이트. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_07", "heroClass": "knight", "tier": 7, "slot": "armor", "name": "새벽별 성기사 갑옷", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "k_armor_2", "hue": -35, "lore": "[기사 전용 · Tier 7] 사자심장 중갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_08", "heroClass": "knight", "tier": 8, "slot": "armor", "name": "성전사 백은 갑주", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "k_armor_2", "hue": 0, "imgFilter": "saturate(0.75) brightness(0.88) contrast(1.16)", "lore": "[기사 전용 · Tier 8] 폭풍 각인 갑옷. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_09", "heroClass": "knight", "tier": 9, "slot": "armor", "name": "황금 별문장 갑옷", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "k_armor_2", "hue": 0, "lore": "[기사 전용 · Tier 9] 화염 마철 갑옷. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_10", "heroClass": "knight", "tier": 10, "slot": "armor", "name": "성좌의 백은 갑주", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "k_armor_2", "hue": 0, "imgFilter": "sepia(0.28) saturate(1.15) brightness(0.90) contrast(1.12)", "lore": "[기사 전용 · Tier 10] 서리 결정 갑옷. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_11", "heroClass": "knight", "tier": 11, "slot": "armor", "name": "성기사의 백은 성광갑", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "k_armor_3", "hue": 0, "lore": "[기사 전용 · Tier 11] 흑기사 풀아머. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_12", "heroClass": "knight", "tier": 12, "slot": "armor", "name": "태양 문장 대갑주", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "k_armor_3", "hue": 0, "imgFilter": "saturate(0.45) brightness(0.82) contrast(1.22)", "lore": "[기사 전용 · Tier 12] 황혼 룬 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_13", "heroClass": "knight", "tier": 13, "slot": "armor", "name": "여명의 성기사 갑옷", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "k_armor_3", "hue": 0, "imgFilter": "hue-rotate(-14deg) saturate(1.08) brightness(0.92) contrast(1.12)", "lore": "[기사 전용 · Tier 13] 태양 성전사 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_14", "heroClass": "knight", "tier": 14, "slot": "armor", "name": "백금 수호 갑주", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "k_armor_3", "hue": 0, "imgFilter": "sepia(0.35) saturate(1.20) brightness(0.88) contrast(1.14)", "lore": "[기사 전용 · Tier 14] 청룡 비늘 중갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_15", "heroClass": "knight", "tier": 15, "slot": "armor", "name": "천공의 성광 갑옷", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "k_armor_3", "hue": -15, "lore": "[기사 전용 · Tier 15] 적월 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_16", "heroClass": "knight", "tier": 16, "slot": "armor", "name": "세라핌 날개 갑주", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "k_armor_4", "hue": 0, "lore": "[기사 전용 · Tier 16] 천공 백금 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_17", "heroClass": "knight", "tier": 17, "slot": "armor", "name": "대성당 성기사 갑주", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "k_armor_4", "hue": 0, "imgFilter": "saturate(0.38) brightness(0.84) contrast(1.22)", "lore": "[기사 전용 · Tier 17] 성운 판금갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_18", "heroClass": "knight", "tier": 18, "slot": "armor", "name": "영원의 백금 대갑주", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "k_armor_4", "hue": 0, "imgFilter": "hue-rotate(-20deg) saturate(1.12) brightness(0.90) contrast(1.14)", "lore": "[기사 전용 · Tier 18] 불멸 황제 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_19", "heroClass": "knight", "tier": 19, "slot": "armor", "name": "신성 천사 대갑주", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "k_armor_4", "hue": 0, "imgFilter": "sepia(0.38) saturate(1.25) brightness(0.86) contrast(1.16)", "lore": "[기사 전용 · Tier 19] 창공 패왕 갑주. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_armor_20", "heroClass": "knight", "tier": 20, "slot": "armor", "name": "창세의 성광 갑주", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "k_armor_4", "hue": 0, "imgFilter": "saturate(1.18) brightness(1.06) contrast(1.08)", "lore": "[기사 전용 · Tier 20] 전설 성왕 풀아머. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_01", "heroClass": "knight", "tier": 1, "slot": "helm", "name": "찌그러진 철 냄비 투구", "rarity": "common", "rarLabel": "일반", "price": 350, "icon": "k_helm_1", "hue": 0, "lore": "[기사 전용 · Tier 1] 천 머리띠. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_02", "heroClass": "knight", "tier": 2, "slot": "helm", "name": "견습 은빛 헬름", "rarity": "common", "rarLabel": "일반", "price": 700, "icon": "k_helm_1", "hue": 15, "lore": "[기사 전용 · Tier 2] 가죽 두건. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_03", "heroClass": "knight", "tier": 3, "slot": "helm", "name": "왕국 오픈 헬름", "rarity": "common", "rarLabel": "일반", "price": 1250, "icon": "k_helm_1", "hue": -20, "lore": "[기사 전용 · Tier 3] 철제 오픈 헬름. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_04", "heroClass": "knight", "tier": 4, "slot": "helm", "name": "청기사 강철 투구", "rarity": "common", "rarLabel": "일반", "price": 2000, "icon": "k_helm_1", "hue": 35, "lore": "[기사 전용 · Tier 4] 보병 철투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_05", "heroClass": "knight", "tier": 5, "slot": "helm", "name": "백은 바이저 투구", "rarity": "rare", "rarLabel": "희귀", "price": 3150, "icon": "k_helm_1", "hue": 0, "lore": "[기사 전용 · Tier 5] 왕국 기사 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_06", "heroClass": "knight", "tier": 6, "slot": "helm", "name": "로열 깃털 투구", "rarity": "rare", "rarLabel": "희귀", "price": 4700, "icon": "k_helm_2", "hue": 0, "lore": "[기사 전용 · Tier 6] 백은 바이저 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_07", "heroClass": "knight", "tier": 7, "slot": "helm", "name": "새벽별 기사 투구", "rarity": "rare", "rarLabel": "희귀", "price": 6750, "icon": "k_helm_2", "hue": -35, "lore": "[기사 전용 · Tier 7] 사자 갈기 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_08", "heroClass": "knight", "tier": 8, "slot": "helm", "name": "성전사 청깃 헬름", "rarity": "rare", "rarLabel": "희귀", "price": 9450, "icon": "k_helm_2", "hue": 0, "imgFilter": "saturate(0.75) brightness(0.88) contrast(1.16)", "lore": "[기사 전용 · Tier 8] 질풍 깃털 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_09", "heroClass": "knight", "tier": 9, "slot": "helm", "name": "황금 날개 투구", "rarity": "rare", "rarLabel": "희귀", "price": 13500, "icon": "k_helm_2", "hue": 0, "lore": "[기사 전용 · Tier 9] 화염 뿔 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_10", "heroClass": "knight", "tier": 10, "slot": "helm", "name": "성좌의 백은 투구", "rarity": "epic", "rarLabel": "영웅", "price": 18900, "icon": "k_helm_2", "hue": 0, "imgFilter": "sepia(0.28) saturate(1.15) brightness(0.90) contrast(1.12)", "lore": "[기사 전용 · Tier 10] 서리 왕관 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_11", "heroClass": "knight", "tier": 11, "slot": "helm", "name": "성기사의 백은 날개 투구", "rarity": "epic", "rarLabel": "영웅", "price": 26100, "icon": "k_helm_3", "hue": 0, "lore": "[기사 전용 · Tier 11] 흑기사 다크 헬름. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_12", "heroClass": "knight", "tier": 12, "slot": "helm", "name": "태양 문장 투구", "rarity": "epic", "rarLabel": "영웅", "price": 36000, "icon": "k_helm_3", "hue": 0, "imgFilter": "saturate(0.45) brightness(0.82) contrast(1.22)", "lore": "[기사 전용 · Tier 12] 황혼 서클릿. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_13", "heroClass": "knight", "tier": 13, "slot": "helm", "name": "여명의 백은 관", "rarity": "epic", "rarLabel": "영웅", "price": 49500, "icon": "k_helm_3", "hue": 0, "imgFilter": "hue-rotate(-14deg) saturate(1.08) brightness(0.92) contrast(1.12)", "lore": "[기사 전용 · Tier 13] 태양 빛 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_14", "heroClass": "knight", "tier": 14, "slot": "helm", "name": "백금 천사 투구", "rarity": "epic", "rarLabel": "영웅", "price": 67500, "icon": "k_helm_3", "hue": 0, "imgFilter": "sepia(0.35) saturate(1.20) brightness(0.88) contrast(1.14)", "lore": "[기사 전용 · Tier 14] 청룡 뿔 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_15", "heroClass": "knight", "tier": 15, "slot": "helm", "name": "천공의 기사 왕관", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "k_helm_3", "hue": -15, "lore": "[기사 전용 · Tier 15] 적월 면갑. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_16", "heroClass": "knight", "tier": 16, "slot": "helm", "name": "세라핌 날개 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 121500, "icon": "k_helm_4", "hue": 0, "lore": "[기사 전용 · Tier 16] 세라핌 날개 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_17", "heroClass": "knight", "tier": 17, "slot": "helm", "name": "대성당 황금 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "k_helm_4", "hue": 0, "imgFilter": "saturate(0.38) brightness(0.84) contrast(1.22)", "lore": "[기사 전용 · Tier 17] 성운 왕관 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_18", "heroClass": "knight", "tier": 18, "slot": "helm", "name": "영원의 성광 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "k_helm_4", "hue": 0, "imgFilter": "hue-rotate(-20deg) saturate(1.12) brightness(0.90) contrast(1.14)", "lore": "[기사 전용 · Tier 18] 군주의 금관 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_19", "heroClass": "knight", "tier": 19, "slot": "helm", "name": "신성 천사 대관", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "k_helm_4", "hue": 0, "imgFilter": "sepia(0.38) saturate(1.25) brightness(0.86) contrast(1.16)", "lore": "[기사 전용 · Tier 19] 뇌제 날개 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_helm_20", "heroClass": "knight", "tier": 20, "slot": "helm", "name": "창세의 성왕관", "rarity": "mythic", "rarLabel": "신화", "price": 405000, "icon": "k_helm_4", "hue": 0, "imgFilter": "saturate(1.18) brightness(1.06) contrast(1.08)", "lore": "[기사 전용 · Tier 20] 천상 날개 성왕 투구. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_01", "heroClass": "knight", "tier": 1, "slot": "cape", "name": "해진 수습생 천망토", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "k_cape_1", "hue": 0, "lore": "[기사 전용 · Tier 1] 낡은 천 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_02", "heroClass": "knight", "tier": 2, "slot": "cape", "name": "견습 기사 케이프", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "k_cape_1", "hue": 15, "lore": "[기사 전용 · Tier 2] 갈색 여행 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_03", "heroClass": "knight", "tier": 3, "slot": "cape", "name": "왕국 코발트 망토", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "k_cape_1", "hue": -20, "lore": "[기사 전용 · Tier 3] 회색 수호 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_04", "heroClass": "knight", "tier": 4, "slot": "cape", "name": "청기사 금사 망토", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "k_cape_1", "hue": 35, "lore": "[기사 전용 · Tier 4] 철제 견장 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_05", "heroClass": "knight", "tier": 5, "slot": "cape", "name": "백은 테두리 망토", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "k_cape_1", "hue": 0, "lore": "[기사 전용 · Tier 5] 왕국 청색 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_06", "heroClass": "knight", "tier": 6, "slot": "cape", "name": "로열 블루 대망토", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "k_cape_2", "hue": 0, "lore": "[기사 전용 · Tier 6] 백은 비단 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_07", "heroClass": "knight", "tier": 7, "slot": "cape", "name": "새벽별 수호 망토", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "k_cape_2", "hue": -35, "lore": "[기사 전용 · Tier 7] 사자 문장 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_08", "heroClass": "knight", "tier": 8, "slot": "cape", "name": "성전사 금장 망토", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "k_cape_2", "hue": 0, "imgFilter": "saturate(0.75) brightness(0.88) contrast(1.16)", "lore": "[기사 전용 · Tier 8] 질풍 깃털 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_09", "heroClass": "knight", "tier": 9, "slot": "cape", "name": "황금 사자 망토", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "k_cape_2", "hue": 0, "lore": "[기사 전용 · Tier 9] 화염 자수 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_10", "heroClass": "knight", "tier": 10, "slot": "cape", "name": "성좌의 순백 망토", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "k_cape_2", "hue": 0, "imgFilter": "sepia(0.28) saturate(1.15) brightness(0.90) contrast(1.12)", "lore": "[기사 전용 · Tier 10] 서리 모피 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_11", "heroClass": "knight", "tier": 11, "slot": "cape", "name": "성기사의 로열 블루 망토", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "k_cape_3", "hue": 0, "lore": "[기사 전용 · Tier 11] 칠흑 박쥐 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_12", "heroClass": "knight", "tier": 12, "slot": "cape", "name": "태양 문장 대망토", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "k_cape_3", "hue": 0, "imgFilter": "saturate(0.45) brightness(0.82) contrast(1.22)", "lore": "[기사 전용 · Tier 12] 황혼 벨벳 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_13", "heroClass": "knight", "tier": 13, "slot": "cape", "name": "여명의 성광 망토", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "k_cape_3", "hue": 0, "imgFilter": "hue-rotate(-14deg) saturate(1.08) brightness(0.92) contrast(1.12)", "lore": "[기사 전용 · Tier 13] 태양빛 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_14", "heroClass": "knight", "tier": 14, "slot": "cape", "name": "백금 자수 대망토", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "k_cape_3", "hue": 0, "imgFilter": "sepia(0.35) saturate(1.20) brightness(0.88) contrast(1.14)", "lore": "[기사 전용 · Tier 14] 청룡 비늘 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_15", "heroClass": "knight", "tier": 15, "slot": "cape", "name": "천공의 날개 망토", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "k_cape_3", "hue": -15, "lore": "[기사 전용 · Tier 15] 진홍 군주 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_16", "heroClass": "knight", "tier": 16, "slot": "cape", "name": "세라핌 황금 망토", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "k_cape_4", "hue": 0, "lore": "[기사 전용 · Tier 16] 천사의 흰 날개. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_17", "heroClass": "knight", "tier": 17, "slot": "cape", "name": "대성당 성기사 망토", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "k_cape_4", "hue": 0, "imgFilter": "saturate(0.38) brightness(0.84) contrast(1.22)", "lore": "[기사 전용 · Tier 17] 은하수 망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_18", "heroClass": "knight", "tier": 18, "slot": "cape", "name": "영원의 빛 대망토", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "k_cape_4", "hue": 0, "imgFilter": "hue-rotate(-20deg) saturate(1.12) brightness(0.90) contrast(1.14)", "lore": "[기사 전용 · Tier 18] 황금 용 날개. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_19", "heroClass": "knight", "tier": 19, "slot": "cape", "name": "신성 천사 날개 망토", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "k_cape_4", "hue": 0, "imgFilter": "sepia(0.38) saturate(1.25) brightness(0.86) contrast(1.16)", "lore": "[기사 전용 · Tier 19] 천공 빛날개. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_cape_20", "heroClass": "knight", "tier": 20, "slot": "cape", "name": "창세의 성광 대망토", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "k_cape_4", "hue": 0, "imgFilter": "saturate(1.18) brightness(1.06) contrast(1.08)", "lore": "[기사 전용 · Tier 20] 전설의 진홍 왕망토. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_01", "heroClass": "knight", "tier": 1, "slot": "pet", "name": "낡은 황동 랜턴 요정", "rarity": "common", "rarLabel": "일반", "price": 500, "icon": "k_pet_1", "hue": 0, "lore": "[기사 전용 · Tier 1] 푸른 마나 위습. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_02", "heroClass": "knight", "tier": 2, "slot": "pet", "name": "수습 성광 위습", "rarity": "common", "rarLabel": "일반", "price": 950, "icon": "k_pet_1", "hue": 15, "lore": "[기사 전용 · Tier 2] 나무 정령 램프. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_03", "heroClass": "knight", "tier": 3, "slot": "pet", "name": "새벽별 정령", "rarity": "common", "rarLabel": "일반", "price": 1700, "icon": "k_pet_1", "hue": -20, "lore": "[기사 전용 · Tier 3] 구리 오르브 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_04", "heroClass": "knight", "tier": 4, "slot": "pet", "name": "황금 반짝이 별", "rarity": "common", "rarLabel": "일반", "price": 2650, "icon": "k_pet_1", "hue": 35, "lore": "[기사 전용 · Tier 4] 철제 미니 골렘. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_05", "heroClass": "knight", "tier": 5, "slot": "pet", "name": "성광 수호 위습", "rarity": "rare", "rarLabel": "희귀", "price": 4200, "icon": "k_pet_1", "hue": 0, "lore": "[기사 전용 · Tier 5] 백은 물의 요정. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_06", "heroClass": "knight", "tier": 6, "slot": "pet", "name": "백은 아기 사자", "rarity": "rare", "rarLabel": "희귀", "price": 6250, "icon": "k_pet_2", "hue": 0, "lore": "[기사 전용 · Tier 6] 사자 정령 위습. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_07", "heroClass": "knight", "tier": 7, "slot": "pet", "name": "왕국 백사자 펫", "rarity": "rare", "rarLabel": "희귀", "price": 9000, "icon": "k_pet_2", "hue": -35, "lore": "[기사 전용 · Tier 7] 질풍 바람 요정. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_08", "heroClass": "knight", "tier": 8, "slot": "pet", "name": "금장 아기 사자", "rarity": "rare", "rarLabel": "희귀", "price": 12600, "icon": "k_pet_2", "hue": 0, "imgFilter": "saturate(0.75) brightness(0.88) contrast(1.16)", "lore": "[기사 전용 · Tier 8] 번개 구슬 오르브. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_09", "heroClass": "knight", "tier": 9, "slot": "pet", "name": "성기사 사자 펫", "rarity": "rare", "rarLabel": "희귀", "price": 18000, "icon": "k_pet_2", "hue": 0, "lore": "[기사 전용 · Tier 9] 아기 불사조 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_10", "heroClass": "knight", "tier": 10, "slot": "pet", "name": "찬란한 백사자", "rarity": "epic", "rarLabel": "영웅", "price": 25200, "icon": "k_pet_2", "hue": 0, "imgFilter": "sepia(0.28) saturate(1.15) brightness(0.90) contrast(1.12)", "lore": "[기사 전용 · Tier 10] 눈결정 요정 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_11", "heroClass": "knight", "tier": 11, "slot": "pet", "name": "순백의 새끼 그리핀", "rarity": "epic", "rarLabel": "영웅", "price": 34800, "icon": "k_pet_3", "hue": 0, "lore": "[기사 전용 · Tier 11] 그림자 까마귀 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_12", "heroClass": "knight", "tier": 12, "slot": "pet", "name": "백은 하늘 그리핀", "rarity": "epic", "rarLabel": "영웅", "price": 48000, "icon": "k_pet_3", "hue": 0, "imgFilter": "saturate(0.45) brightness(0.82) contrast(1.22)", "lore": "[기사 전용 · Tier 12] 황혼 나비 정령. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_13", "heroClass": "knight", "tier": 13, "slot": "pet", "name": "성광 아기 그리핀", "rarity": "epic", "rarLabel": "영웅", "price": 66000, "icon": "k_pet_3", "hue": 0, "imgFilter": "hue-rotate(-14deg) saturate(1.08) brightness(0.92) contrast(1.12)", "lore": "[기사 전용 · Tier 13] 빛의 미니 요정. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_14", "heroClass": "knight", "tier": 14, "slot": "pet", "name": "왕국 수호 그리핀", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "k_pet_3", "hue": 0, "imgFilter": "sepia(0.35) saturate(1.20) brightness(0.88) contrast(1.14)", "lore": "[기사 전용 · Tier 14] 아기 청룡 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_15", "heroClass": "knight", "tier": 15, "slot": "pet", "name": "천공의 그리핀", "rarity": "epic", "rarLabel": "영웅", "price": 120000, "icon": "k_pet_3", "hue": -15, "lore": "[기사 전용 · Tier 15] 붉은 화염조 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_16", "heroClass": "knight", "tier": 16, "slot": "pet", "name": "작은 빛의 천사", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "k_pet_4", "hue": 0, "lore": "[기사 전용 · Tier 16] 작은 수호 천사. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_17", "heroClass": "knight", "tier": 17, "slot": "pet", "name": "황금 날개 수호령", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "k_pet_4", "hue": 0, "imgFilter": "saturate(0.38) brightness(0.84) contrast(1.22)", "lore": "[기사 전용 · Tier 17] 별빛 위습 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_18", "heroClass": "knight", "tier": 18, "slot": "pet", "name": "성광 아기 세라핌", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "k_pet_4", "hue": 0, "imgFilter": "hue-rotate(-20deg) saturate(1.12) brightness(0.90) contrast(1.14)", "lore": "[기사 전용 · Tier 18] 황금 그리폰 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_19", "heroClass": "knight", "tier": 19, "slot": "pet", "name": "영원의 천사 펫", "rarity": "mythic", "rarLabel": "신화", "price": 384000, "icon": "k_pet_4", "hue": 0, "imgFilter": "sepia(0.38) saturate(1.25) brightness(0.86) contrast(1.16)", "lore": "[기사 전용 · Tier 19] 번개 드래곤 펫. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "knight_pet_20", "heroClass": "knight", "tier": 20, "slot": "pet", "name": "창세의 빛 세라핌", "rarity": "mythic", "rarLabel": "신화", "price": 540000, "icon": "k_pet_4", "hue": 0, "imgFilter": "saturate(1.18) brightness(1.06) contrast(1.08)", "lore": "[기사 전용 · Tier 20] 전설의 황금 정령. 기사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}];


// archer 전용 코스메틱 무기·장비 카탈로그
const COSMETICS_ARCHER = [{"id": "archer_weapon_01", "heroClass": "archer", "tier": 1, "slot": "weapon", "name": "투박한 낡은 나무 단궁", "rarity": "common", "rarLabel": "일반", "price": 0, "icon": "a_weapon_1", "hue": 0, "lore": "[궁수 전용 · Tier 1] 나무 단궁. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_02", "heroClass": "archer", "tier": 2, "slot": "weapon", "name": "사냥꾼 나무활", "rarity": "common", "rarLabel": "일반", "price": 1000, "icon": "a_weapon_1", "hue": 8, "lore": "[궁수 전용 · Tier 2] 사냥꾼 나무활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_03", "heroClass": "archer", "tier": 3, "slot": "weapon", "name": "초원 리커브 활", "rarity": "common", "rarLabel": "일반", "price": 1750, "icon": "a_weapon_1", "hue": -8, "lore": "[궁수 전용 · Tier 3] 초원 장궁. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_04", "heroClass": "archer", "tier": 4, "slot": "weapon", "name": "버드나무 장궁", "rarity": "common", "rarLabel": "일반", "price": 2750, "icon": "a_weapon_1", "hue": 14, "lore": "[궁수 전용 · Tier 4] 버드나무 복합궁. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_05", "heroClass": "archer", "tier": 5, "slot": "weapon", "name": "금장 참나무 활", "rarity": "rare", "rarLabel": "희귀", "price": 4400, "icon": "a_weapon_1", "hue": -14, "lore": "[궁수 전용 · Tier 5] 산들바람 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_06", "heroClass": "archer", "tier": 6, "slot": "weapon", "name": "숲의 바람 활", "rarity": "rare", "rarLabel": "희귀", "price": 6500, "icon": "a_weapon_2", "hue": 0, "lore": "[궁수 전용 · Tier 6] 백은 달빛 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_07", "heroClass": "archer", "tier": 7, "slot": "weapon", "name": "이슬빛 복합궁", "rarity": "rare", "rarLabel": "희귀", "price": 9400, "icon": "a_weapon_2", "hue": 8, "lore": "[궁수 전용 · Tier 7] 요정 꽃잎 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_08", "heroClass": "archer", "tier": 8, "slot": "weapon", "name": "올리브 엘프 활", "rarity": "rare", "rarLabel": "희귀", "price": 13100, "icon": "a_weapon_2", "hue": -8, "lore": "[궁수 전용 · Tier 8] 질풍 윈드 보우. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_09", "heroClass": "archer", "tier": 9, "slot": "weapon", "name": "에메랄드 장궁", "rarity": "rare", "rarLabel": "희귀", "price": 18750, "icon": "a_weapon_2", "hue": 14, "lore": "[궁수 전용 · Tier 9] 벚꽃 크리스탈 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_10", "heroClass": "archer", "tier": 10, "slot": "weapon", "name": "새벽이슬 엘프궁", "rarity": "epic", "rarLabel": "영웅", "price": 26250, "icon": "a_weapon_2", "hue": -14, "lore": "[궁수 전용 · Tier 10] 눈꽃 서리 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_11", "heroClass": "archer", "tier": 11, "slot": "weapon", "name": "레인저의 에메랄드 리커브 활", "rarity": "epic", "rarLabel": "영웅", "price": 36250, "icon": "a_weapon_3", "hue": 0, "lore": "[궁수 전용 · Tier 11] 황혼 그림자 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_12", "heroClass": "archer", "tier": 12, "slot": "weapon", "name": "숲지기 신목 활", "rarity": "epic", "rarLabel": "영웅", "price": 50000, "icon": "a_weapon_3", "hue": 8, "lore": "[궁수 전용 · Tier 12] 에메랄드 엘븐 보우. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_13", "heroClass": "archer", "tier": 13, "slot": "weapon", "name": "별빛 바람 장궁", "rarity": "epic", "rarLabel": "영웅", "price": 68750, "icon": "a_weapon_3", "hue": -8, "lore": "[궁수 전용 · Tier 13] 무지개 프리즘 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_14", "heroClass": "archer", "tier": 14, "slot": "weapon", "name": "비취 날개 복합궁", "rarity": "epic", "rarLabel": "영웅", "price": 93750, "icon": "a_weapon_3", "hue": 14, "lore": "[궁수 전용 · Tier 14] 여명 별빛 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_15", "heroClass": "archer", "tier": 15, "slot": "weapon", "name": "천공의 엘프 활", "rarity": "epic", "rarLabel": "영웅", "price": 125000, "icon": "a_weapon_3", "hue": -14, "lore": "[궁수 전용 · Tier 15] 아르테미스 황금 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_16", "heroClass": "archer", "tier": 16, "slot": "weapon", "name": "바람정령 날개궁", "rarity": "mythic", "rarLabel": "신화", "price": 168750, "icon": "a_weapon_4", "hue": 0, "lore": "[궁수 전용 · Tier 16] 성수 정화 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_17", "heroClass": "archer", "tier": 17, "slot": "weapon", "name": "에메랄드 별빛 활", "rarity": "mythic", "rarLabel": "신화", "price": 225000, "icon": "a_weapon_4", "hue": 8, "lore": "[궁수 전용 · Tier 17] 은하 크리스탈 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_18", "heroClass": "archer", "tier": 18, "slot": "weapon", "name": "영원의 질풍 대궁", "rarity": "mythic", "rarLabel": "신화", "price": 300000, "icon": "a_weapon_4", "hue": -8, "lore": "[궁수 전용 · Tier 18] 페가수스 천공 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_19", "heroClass": "archer", "tier": 19, "slot": "weapon", "name": "세계수 성목 활", "rarity": "mythic", "rarLabel": "신화", "price": 400000, "icon": "a_weapon_4", "hue": 14, "lore": "[궁수 전용 · Tier 19] 세계수 나뭇가지 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_weapon_20", "heroClass": "archer", "tier": 20, "slot": "weapon", "name": "창세의 바람 대궁", "rarity": "mythic", "rarLabel": "신화", "price": 562500, "icon": "a_weapon_4", "hue": 0, "lore": "[궁수 전용 · Tier 20] 전설 별빛 성수 활. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_01", "heroClass": "archer", "tier": 1, "slot": "armor", "name": "기운 여행자 가죽 튜닉", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "a_armor_1", "hue": 0, "lore": "[궁수 전용 · Tier 1] 낡은 가죽 조끼. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_02", "heroClass": "archer", "tier": 2, "slot": "armor", "name": "초원 플리츠 튜닉", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "a_armor_1", "hue": 8, "lore": "[궁수 전용 · Tier 2] 초원 정찰병 경갑. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_03", "heroClass": "archer", "tier": 3, "slot": "armor", "name": "정찰병 미니 튜닉", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "a_armor_1", "hue": -8, "lore": "[궁수 전용 · Tier 3] 나뭇잎 자수 튜닉. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_04", "heroClass": "archer", "tier": 4, "slot": "armor", "name": "올리브 가죽 코르셋", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "a_armor_1", "hue": 14, "lore": "[궁수 전용 · Tier 4] 버드나무 레인저복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_05", "heroClass": "archer", "tier": 5, "slot": "armor", "name": "금사 플리츠 스커트", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "a_armor_1", "hue": -14, "lore": "[궁수 전용 · Tier 5] 산들바람 경갑. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_06", "heroClass": "archer", "tier": 6, "slot": "armor", "name": "숲의 레이스 코르셋", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "a_armor_2", "hue": 0, "lore": "[궁수 전용 · Tier 6] 달빛 실크 경갑. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_07", "heroClass": "archer", "tier": 7, "slot": "armor", "name": "이슬빛 민소매 튜닉", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "a_armor_2", "hue": 8, "lore": "[궁수 전용 · Tier 7] 꽃잎 요정 원피스. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_08", "heroClass": "archer", "tier": 8, "slot": "armor", "name": "에메랄드 리본 튜닉", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "a_armor_2", "hue": -8, "lore": "[궁수 전용 · Tier 8] 질풍 스나이퍼 코트. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_09", "heroClass": "archer", "tier": 9, "slot": "armor", "name": "엘프 잎사귀 코르셋", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "a_armor_2", "hue": 14, "lore": "[궁수 전용 · Tier 9] 벚꽃 경갑 드레스. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_10", "heroClass": "archer", "tier": 10, "slot": "armor", "name": "새벽바람 미니 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "a_armor_2", "hue": -14, "lore": "[궁수 전용 · Tier 10] 눈꽃 털장식 코트. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_11", "heroClass": "archer", "tier": 11, "slot": "armor", "name": "레인저의 올리브 코르셋 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "a_armor_3", "hue": 0, "lore": "[궁수 전용 · Tier 11] 황혼 추적자 슈트. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_12", "heroClass": "archer", "tier": 12, "slot": "armor", "name": "비취 자수 코르셋복", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "a_armor_3", "hue": 8, "lore": "[궁수 전용 · Tier 12] 엘프 금빛 레인저복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_13", "heroClass": "archer", "tier": 13, "slot": "armor", "name": "별빛 실크 미니 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "a_armor_3", "hue": -8, "lore": "[궁수 전용 · Tier 13] 실피드 요정 드레스. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_14", "heroClass": "archer", "tier": 14, "slot": "armor", "name": "숲의 정령 홀터 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "a_armor_3", "hue": 14, "lore": "[궁수 전용 · Tier 14] 여명 별빛 레인저복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_15", "heroClass": "archer", "tier": 15, "slot": "armor", "name": "에메랄드 꽃잎 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "a_armor_3", "hue": -14, "lore": "[궁수 전용 · Tier 15] 아르테미스 여신복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_16", "heroClass": "archer", "tier": 16, "slot": "armor", "name": "바람정령 민소매 드레스", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "a_armor_4", "hue": 0, "lore": "[궁수 전용 · Tier 16] 숲의 무녀 경갑. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_17", "heroClass": "archer", "tier": 17, "slot": "armor", "name": "여명의 황금 꽃잎복", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "a_armor_4", "hue": 8, "lore": "[궁수 전용 · Tier 17] 은하 요정 드레스. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_18", "heroClass": "archer", "tier": 18, "slot": "armor", "name": "영원의 에메랄드 드레스", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "a_armor_4", "hue": -8, "lore": "[궁수 전용 · Tier 18] 백금 날개 레인저복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_19", "heroClass": "archer", "tier": 19, "slot": "armor", "name": "세계수 정령 드레스", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "a_armor_4", "hue": 14, "lore": "[궁수 전용 · Tier 19] 세계수 에메랄드복. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_armor_20", "heroClass": "archer", "tier": 20, "slot": "armor", "name": "창세의 바람 실크복", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "a_armor_4", "hue": 0, "lore": "[궁수 전용 · Tier 20] 전설 엘프 레인저 아머. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_01", "heroClass": "archer", "tier": 1, "slot": "helm", "name": "해진 나뭇잎 머리띠", "rarity": "common", "rarLabel": "일반", "price": 350, "icon": "a_helm_1", "hue": 0, "lore": "[궁수 전용 · Tier 1] 나뭇잎 머리핀. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_02", "heroClass": "archer", "tier": 2, "slot": "helm", "name": "올리브 가죽 핀", "rarity": "common", "rarLabel": "일반", "price": 700, "icon": "a_helm_1", "hue": 8, "lore": "[궁수 전용 · Tier 2] 갈색 사냥 모자. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_03", "heroClass": "archer", "tier": 3, "slot": "helm", "name": "금장 날개 머리핀", "rarity": "common", "rarLabel": "일반", "price": 1250, "icon": "a_helm_1", "hue": -8, "lore": "[궁수 전용 · Tier 3] 초록 정찰 두건. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_04", "heroClass": "archer", "tier": 4, "slot": "helm", "name": "에메랄드 날개 핀", "rarity": "common", "rarLabel": "일반", "price": 2000, "icon": "a_helm_1", "hue": 14, "lore": "[궁수 전용 · Tier 4] 깃털 머리핀. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_05", "heroClass": "archer", "tier": 5, "slot": "helm", "name": "이슬 보석 머리장식", "rarity": "rare", "rarLabel": "희귀", "price": 3150, "icon": "a_helm_1", "hue": -14, "lore": "[궁수 전용 · Tier 5] 은빛 달빛 리본. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_06", "heroClass": "archer", "tier": 6, "slot": "helm", "name": "초원 정찰 두건", "rarity": "rare", "rarLabel": "희귀", "price": 4700, "icon": "a_helm_2", "hue": 0, "lore": "[궁수 전용 · Tier 6] 꽃화관 티아라. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_07", "heroClass": "archer", "tier": 7, "slot": "helm", "name": "올리브 깃털 후드", "rarity": "rare", "rarLabel": "희귀", "price": 6750, "icon": "a_helm_2", "hue": 8, "lore": "[궁수 전용 · Tier 7] 질풍 고글 모자. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_08", "heroClass": "archer", "tier": 8, "slot": "helm", "name": "숲지기 깃털 두건", "rarity": "rare", "rarLabel": "희귀", "price": 9450, "icon": "a_helm_2", "hue": -8, "lore": "[궁수 전용 · Tier 8] 에메랄드 깃털 베레모. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_09", "heroClass": "archer", "tier": 9, "slot": "helm", "name": "에메랄드 장식 후드", "rarity": "rare", "rarLabel": "희귀", "price": 13500, "icon": "a_helm_2", "hue": 14, "lore": "[궁수 전용 · Tier 9] 벚꽃 비녀 리본. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_10", "heroClass": "archer", "tier": 10, "slot": "helm", "name": "바람깃 엘프 두건", "rarity": "epic", "rarLabel": "영웅", "price": 18900, "icon": "a_helm_2", "hue": -14, "lore": "[궁수 전용 · Tier 10] 눈꽃 베레모. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_11", "heroClass": "archer", "tier": 11, "slot": "helm", "name": "레인저의 에메랄드 날개 머리핀", "rarity": "epic", "rarLabel": "영웅", "price": 26100, "icon": "a_helm_3", "hue": 0, "lore": "[궁수 전용 · Tier 11] 보라 밤사냥 후드. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_12", "heroClass": "archer", "tier": 12, "slot": "helm", "name": "이슬 방울 월계관", "rarity": "epic", "rarLabel": "영웅", "price": 36000, "icon": "a_helm_3", "hue": 8, "lore": "[궁수 전용 · Tier 12] 에메랄드 왕관 티아라. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_13", "heroClass": "archer", "tier": 13, "slot": "helm", "name": "에메랄드 잎사귀 관", "rarity": "epic", "rarLabel": "영웅", "price": 49500, "icon": "a_helm_3", "hue": -8, "lore": "[궁수 전용 · Tier 13] 무지개 날개 핀. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_14", "heroClass": "archer", "tier": 14, "slot": "helm", "name": "숲의 여왕 월계관", "rarity": "epic", "rarLabel": "영웅", "price": 67500, "icon": "a_helm_3", "hue": 14, "lore": "[궁수 전용 · Tier 14] 별빛 리본 왕관. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_15", "heroClass": "archer", "tier": 15, "slot": "helm", "name": "별빛 월계 티아라", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "a_helm_3", "hue": -14, "lore": "[궁수 전용 · Tier 15] 황금 월계관. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_16", "heroClass": "archer", "tier": 16, "slot": "helm", "name": "바람날개 티아라", "rarity": "mythic", "rarLabel": "신화", "price": 121500, "icon": "a_helm_4", "hue": 0, "lore": "[궁수 전용 · Tier 16] 무녀 꽃장식 관. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_17", "heroClass": "archer", "tier": 17, "slot": "helm", "name": "비취 날개 서클릿", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "a_helm_4", "hue": 8, "lore": "[궁수 전용 · Tier 17] 은하 요정 티아라. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_18", "heroClass": "archer", "tier": 18, "slot": "helm", "name": "영원의 질풍 티아라", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "a_helm_4", "hue": -8, "lore": "[궁수 전용 · Tier 18] 페가수스 깃털관. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_19", "heroClass": "archer", "tier": 19, "slot": "helm", "name": "세계수 여왕 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "a_helm_4", "hue": 14, "lore": "[궁수 전용 · Tier 19] 세계수 나뭇잎 왕관. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_helm_20", "heroClass": "archer", "tier": 20, "slot": "helm", "name": "창세의 바람 대관", "rarity": "mythic", "rarLabel": "신화", "price": 405000, "icon": "a_helm_4", "hue": 0, "lore": "[궁수 전용 · Tier 20] 전설 깃털 베레모 티아라. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_01", "heroClass": "archer", "tier": 1, "slot": "cape", "name": "누더기 삼베 정찰 망토", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "a_cape_1", "hue": 0, "lore": "[궁수 전용 · Tier 1] 작은 가죽 화살통. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_02", "heroClass": "archer", "tier": 2, "slot": "cape", "name": "정찰병 후드 케이프", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "a_cape_1", "hue": 8, "lore": "[궁수 전용 · Tier 2] 초록 천 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_03", "heroClass": "archer", "tier": 3, "slot": "cape", "name": "가죽 화살통 숄", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "a_cape_1", "hue": -8, "lore": "[궁수 전용 · Tier 3] 나뭇잎 케이프. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_04", "heroClass": "archer", "tier": 4, "slot": "cape", "name": "금사 후드 망토", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "a_cape_1", "hue": 14, "lore": "[궁수 전용 · Tier 4] 산들바람 스카프. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_05", "heroClass": "archer", "tier": 5, "slot": "cape", "name": "숲의 나뭇잎 망토", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "a_cape_1", "hue": -14, "lore": "[궁수 전용 · Tier 5] 달빛 비단 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_06", "heroClass": "archer", "tier": 6, "slot": "cape", "name": "초록 바람 스카프", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "a_cape_2", "hue": 0, "lore": "[궁수 전용 · Tier 6] 투명 매미 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_07", "heroClass": "archer", "tier": 7, "slot": "cape", "name": "이슬빛 잎사귀 망토", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "a_cape_2", "hue": 8, "lore": "[궁수 전용 · Tier 7] 질풍 깃털 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_08", "heroClass": "archer", "tier": 8, "slot": "cape", "name": "에메랄드 브로치 망토", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "a_cape_2", "hue": -8, "lore": "[궁수 전용 · Tier 8] 에메랄드 요정 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_09", "heroClass": "archer", "tier": 9, "slot": "cape", "name": "숲지기 긴 망토", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "a_cape_2", "hue": 14, "lore": "[궁수 전용 · Tier 9] 벚꽃 흩날림 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_10", "heroClass": "archer", "tier": 10, "slot": "cape", "name": "새벽바람 케이프", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "a_cape_2", "hue": -14, "lore": "[궁수 전용 · Tier 10] 순백 눈꽃 케이프. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_11", "heroClass": "archer", "tier": 11, "slot": "cape", "name": "레인저의 올리브 화살통 망토", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "a_cape_3", "hue": 0, "lore": "[궁수 전용 · Tier 11] 황혼 그림자 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_12", "heroClass": "archer", "tier": 12, "slot": "cape", "name": "금장 엘프 숄", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "a_cape_3", "hue": 8, "lore": "[궁수 전용 · Tier 12] 연두빛 엘프 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_13", "heroClass": "archer", "tier": 13, "slot": "cape", "name": "비취 자수 화살통 망토", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "a_cape_3", "hue": -8, "lore": "[궁수 전용 · Tier 13] 무지개 요정 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_14", "heroClass": "archer", "tier": 14, "slot": "cape", "name": "별빛 숲의 망토", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "a_cape_3", "hue": 14, "lore": "[궁수 전용 · Tier 14] 별빛 반짝임 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_15", "heroClass": "archer", "tier": 15, "slot": "cape", "name": "천공의 정찰 망토", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "a_cape_3", "hue": -14, "lore": "[궁수 전용 · Tier 15] 황금 천사 소날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_16", "heroClass": "archer", "tier": 16, "slot": "cape", "name": "에메랄드 깃털 망토", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "a_cape_4", "hue": 0, "lore": "[궁수 전용 · Tier 16] 신성한 숲 깃털망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_17", "heroClass": "archer", "tier": 17, "slot": "cape", "name": "질풍의 날개 케이프", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "a_cape_4", "hue": 8, "lore": "[궁수 전용 · Tier 17] 은하 투명 나비날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_18", "heroClass": "archer", "tier": 18, "slot": "cape", "name": "영원의 바람 깃털망토", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "a_cape_4", "hue": -8, "lore": "[궁수 전용 · Tier 18] 백금 천공 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_19", "heroClass": "archer", "tier": 19, "slot": "cape", "name": "세계수 날개 대망토", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "a_cape_4", "hue": 14, "lore": "[궁수 전용 · Tier 19] 세계수 빛잎 날개. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_cape_20", "heroClass": "archer", "tier": 20, "slot": "cape", "name": "창세의 질풍 날개", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "a_cape_4", "hue": 0, "lore": "[궁수 전용 · Tier 20] 전설 요정 빛날개 망토. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_01", "heroClass": "archer", "tier": 1, "slot": "pet", "name": "숲속 꼬마 참새", "rarity": "common", "rarLabel": "일반", "price": 500, "icon": "a_pet_1", "hue": 0, "lore": "[궁수 전용 · Tier 1] 초록 숲의 요정. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_02", "heroClass": "archer", "tier": 2, "slot": "pet", "name": "올리브 숲 부엉이", "rarity": "common", "rarLabel": "일반", "price": 950, "icon": "a_pet_1", "hue": 8, "lore": "[궁수 전용 · Tier 2] 네잎클로버 위습. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_03", "heroClass": "archer", "tier": 3, "slot": "pet", "name": "에메랄드 눈 부엉이", "rarity": "common", "rarLabel": "일반", "price": 1700, "icon": "a_pet_1", "hue": -8, "lore": "[궁수 전용 · Tier 3] 작은 파랑새 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_04", "heroClass": "archer", "tier": 4, "slot": "pet", "name": "지혜의 숲 부엉이", "rarity": "common", "rarLabel": "일반", "price": 2650, "icon": "a_pet_1", "hue": 14, "lore": "[궁수 전용 · Tier 4] 다람쥐 정령 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_05", "heroClass": "archer", "tier": 5, "slot": "pet", "name": "금장 부엉이 펫", "rarity": "rare", "rarLabel": "희귀", "price": 4200, "icon": "a_pet_1", "hue": -14, "lore": "[궁수 전용 · Tier 5] 달토끼 인형 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_06", "heroClass": "archer", "tier": 6, "slot": "pet", "name": "숲속 아기 사슴", "rarity": "rare", "rarLabel": "희귀", "price": 6250, "icon": "a_pet_2", "hue": 0, "lore": "[궁수 전용 · Tier 6] 이슬 방울 요정. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_07", "heroClass": "archer", "tier": 7, "slot": "pet", "name": "이슬뿔 꽃사슴", "rarity": "rare", "rarLabel": "희귀", "price": 9000, "icon": "a_pet_2", "hue": 8, "lore": "[궁수 전용 · Tier 7] 바람 깃털 정령. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_08", "heroClass": "archer", "tier": 8, "slot": "pet", "name": "에메랄드 뿔 사슴", "rarity": "rare", "rarLabel": "희귀", "price": 12600, "icon": "a_pet_2", "hue": -8, "lore": "[궁수 전용 · Tier 8] 에메랄드 풀요정. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_09", "heroClass": "archer", "tier": 9, "slot": "pet", "name": "새벽숲 아기 사슴", "rarity": "rare", "rarLabel": "희귀", "price": 18000, "icon": "a_pet_2", "hue": 14, "lore": "[궁수 전용 · Tier 9] 벚꽃 나비 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_10", "heroClass": "archer", "tier": 10, "slot": "pet", "name": "황금빛 숲 사슴", "rarity": "epic", "rarLabel": "영웅", "price": 25200, "icon": "a_pet_2", "hue": -14, "lore": "[궁수 전용 · Tier 10] 하얀 북극여우 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_11", "heroClass": "archer", "tier": 11, "slot": "pet", "name": "에메랄드 바람 매", "rarity": "epic", "rarLabel": "영웅", "price": 34800, "icon": "a_pet_3", "hue": 0, "lore": "[궁수 전용 · Tier 11] 검은 고양이 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_12", "heroClass": "archer", "tier": 12, "slot": "pet", "name": "질풍의 숲 매", "rarity": "epic", "rarLabel": "영웅", "price": 48000, "icon": "a_pet_3", "hue": 8, "lore": "[궁수 전용 · Tier 12] 초록 도토리 정령. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_13", "heroClass": "archer", "tier": 13, "slot": "pet", "name": "에메랄드 하늘 매", "rarity": "epic", "rarLabel": "영웅", "price": 66000, "icon": "a_pet_3", "hue": -8, "lore": "[궁수 전용 · Tier 13] 무지개 꿀벌 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_14", "heroClass": "archer", "tier": 14, "slot": "pet", "name": "바람깃 황금 매", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "a_pet_3", "hue": 14, "lore": "[궁수 전용 · Tier 14] 별사탕 위습 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_15", "heroClass": "archer", "tier": 15, "slot": "pet", "name": "천공의 수호 매", "rarity": "epic", "rarLabel": "영웅", "price": 120000, "icon": "a_pet_3", "hue": -14, "lore": "[궁수 전용 · Tier 15] 황금 사슴 요정. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_16", "heroClass": "archer", "tier": 16, "slot": "pet", "name": "작은 숲의 요정", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "a_pet_4", "hue": 0, "lore": "[궁수 전용 · Tier 16] 숲의 부엉이 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_17", "heroClass": "archer", "tier": 17, "slot": "pet", "name": "이슬빛 바람 요정", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "a_pet_4", "hue": 8, "lore": "[궁수 전용 · Tier 17] 성운 미니 유니콘. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_18", "heroClass": "archer", "tier": 18, "slot": "pet", "name": "에메랄드 날개 요정", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "a_pet_4", "hue": -8, "lore": "[궁수 전용 · Tier 18] 천공 아기 그리폰. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_19", "heroClass": "archer", "tier": 19, "slot": "pet", "name": "영원의 숲 정령", "rarity": "mythic", "rarLabel": "신화", "price": 384000, "icon": "a_pet_4", "hue": 14, "lore": "[궁수 전용 · Tier 19] 세계수 씨앗 정령. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "archer_pet_20", "heroClass": "archer", "tier": 20, "slot": "pet", "name": "창세의 바람 여신령", "rarity": "mythic", "rarLabel": "신화", "price": 540000, "icon": "a_pet_4", "hue": 0, "lore": "[궁수 전용 · Tier 20] 전설 숲의 정령 펫. 궁수 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}];


// mage 전용 코스메틱 무기·장비 카탈로그
const COSMETICS_MAGE = [{"id": "mage_weapon_01", "heroClass": "mage", "tier": 1, "slot": "weapon", "name": "투박한 나뭇가지 지팡이", "rarity": "common", "rarLabel": "일반", "price": 0, "icon": "m_weapon_1", "hue": 0, "lore": "[마법사 전용 · Tier 1] 수습생 나무 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_02", "heroClass": "mage", "tier": 2, "slot": "weapon", "name": "하늘빛 수정 지팡이", "rarity": "common", "rarLabel": "일반", "price": 1000, "icon": "m_weapon_1", "hue": 8, "lore": "[마법사 전용 · Tier 2] 초급 수정 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_03", "heroClass": "mage", "tier": 3, "slot": "weapon", "name": "순백 마력 완드", "rarity": "common", "rarLabel": "일반", "price": 1750, "icon": "m_weapon_1", "hue": -8, "lore": "[마법사 전용 · Tier 3] 물방울 완드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_04", "heroClass": "mage", "tier": 4, "slot": "weapon", "name": "금장 수정 지팡이", "rarity": "common", "rarLabel": "일반", "price": 2750, "icon": "m_weapon_1", "hue": 14, "lore": "[마법사 전용 · Tier 4] 루비 불꽃 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_05", "heroClass": "mage", "tier": 5, "slot": "weapon", "name": "새벽별 완드", "rarity": "rare", "rarLabel": "희귀", "price": 4400, "icon": "m_weapon_1", "hue": -14, "lore": "[마법사 전용 · Tier 5] 자수정 점성 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_06", "heroClass": "mage", "tier": 6, "slot": "weapon", "name": "여명의 수정 스태프", "rarity": "rare", "rarLabel": "희귀", "price": 6500, "icon": "m_weapon_2", "hue": 0, "lore": "[마법사 전용 · Tier 6] 초승달 은빛 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_07", "heroClass": "mage", "tier": 7, "slot": "weapon", "name": "하늘수정 홀", "rarity": "rare", "rarLabel": "희귀", "price": 9400, "icon": "m_weapon_2", "hue": 8, "lore": "[마법사 전용 · Tier 7] 붉은 장미 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_08", "heroClass": "mage", "tier": 8, "slot": "weapon", "name": "별빛 날개 지팡이", "rarity": "rare", "rarLabel": "희귀", "price": 13100, "icon": "m_weapon_2", "hue": -8, "lore": "[마법사 전용 · Tier 8] 불사조 화염 로드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_09", "heroClass": "mage", "tier": 9, "slot": "weapon", "name": "성광 수정 스태프", "rarity": "rare", "rarLabel": "희귀", "price": 18750, "icon": "m_weapon_2", "hue": 14, "lore": "[마법사 전용 · Tier 9] 절대영도 빙정 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_10", "heroClass": "mage", "tier": 10, "slot": "weapon", "name": "은하수 지팡이", "rarity": "epic", "rarLabel": "영웅", "price": 26250, "icon": "m_weapon_2", "hue": -14, "lore": "[마법사 전용 · Tier 10] 매혹의 하트 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_11", "heroClass": "mage", "tier": 11, "slot": "weapon", "name": "빛의 마법사의 황금 수정 지팡이", "rarity": "epic", "rarLabel": "영웅", "price": 36250, "icon": "m_weapon_3", "hue": 0, "lore": "[마법사 전용 · Tier 11] 뇌전 룬 로드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_12", "heroClass": "mage", "tier": 12, "slot": "weapon", "name": "빛무리 황금 지팡이", "rarity": "epic", "rarLabel": "영웅", "price": 50000, "icon": "m_weapon_3", "hue": 8, "lore": "[마법사 전용 · Tier 12] 심연 보라 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_13", "heroClass": "mage", "tier": 13, "slot": "weapon", "name": "찬란한 성광 홀", "rarity": "epic", "rarLabel": "영웅", "price": 68750, "icon": "m_weapon_3", "hue": -8, "lore": "[마법사 전용 · Tier 13] 솔라리스 태양 로드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_14", "heroClass": "mage", "tier": 14, "slot": "weapon", "name": "서광의 태양륜 스태프", "rarity": "epic", "rarLabel": "영웅", "price": 93750, "icon": "m_weapon_3", "hue": 14, "lore": "[마법사 전용 · Tier 14] 아스트랄 별자리 로드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_15", "heroClass": "mage", "tier": 15, "slot": "weapon", "name": "백금 별빛 지팡이", "rarity": "epic", "rarLabel": "영웅", "price": 125000, "icon": "m_weapon_3", "hue": -14, "lore": "[마법사 전용 · Tier 15] 드래곤하트 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_16", "heroClass": "mage", "tier": 16, "slot": "weapon", "name": "천사의 날개 대지팡이", "rarity": "mythic", "rarLabel": "신화", "price": 168750, "icon": "m_weapon_4", "hue": 0, "lore": "[마법사 전용 · Tier 16] 은하 크리스탈 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_17", "heroClass": "mage", "tier": 17, "slot": "weapon", "name": "대성당 성광 홀", "rarity": "mythic", "rarLabel": "신화", "price": 225000, "icon": "m_weapon_4", "hue": 8, "lore": "[마법사 전용 · Tier 17] 이터니티 아케인 로드. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_18", "heroClass": "mage", "tier": 18, "slot": "weapon", "name": "영원의 태양륜 지팡이", "rarity": "mythic", "rarLabel": "신화", "price": 300000, "icon": "m_weapon_4", "hue": -8, "lore": "[마법사 전용 · Tier 18] 크로노스 시공간 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_19", "heroClass": "mage", "tier": 19, "slot": "weapon", "name": "태양빛 신성 대지팡이", "rarity": "mythic", "rarLabel": "신화", "price": 400000, "icon": "m_weapon_4", "hue": 14, "lore": "[마법사 전용 · Tier 19] 성좌 아케인 스태프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_weapon_20", "heroClass": "mage", "tier": 20, "slot": "weapon", "name": "창세의 성광 대지팡이", "rarity": "mythic", "rarLabel": "신화", "price": 562500, "icon": "m_weapon_4", "hue": 0, "lore": "[마법사 전용 · Tier 20] 전설 우주 행성 지팡이. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_01", "heroClass": "mage", "tier": 1, "slot": "armor", "name": "해진 견습생 무명 로브", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "m_armor_1", "hue": 0, "lore": "[마법사 전용 · Tier 1] 기운 수습생 로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_02", "heroClass": "mage", "tier": 2, "slot": "armor", "name": "하늘빛 실크 튜닉", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "m_armor_1", "hue": 8, "lore": "[마법사 전용 · Tier 2] 남색 입문자 로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_03", "heroClass": "mage", "tier": 3, "slot": "armor", "name": "순백 슬릿 드레스", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "m_armor_1", "hue": -8, "lore": "[마법사 전용 · Tier 3] 아쿠아 실크 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_04", "heroClass": "mage", "tier": 4, "slot": "armor", "name": "금사 리본 드레스", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "m_armor_1", "hue": 14, "lore": "[마법사 전용 · Tier 4] 적갈색 벨벳 로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_05", "heroClass": "mage", "tier": 5, "slot": "armor", "name": "새벽별 슬릿 드레스", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "m_armor_1", "hue": -14, "lore": "[마법사 전용 · Tier 5] 자수정 점성 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_06", "heroClass": "mage", "tier": 6, "slot": "armor", "name": "여명의 홀터넥 드레스", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "m_armor_2", "hue": 0, "lore": "[마법사 전용 · Tier 6] 은빛 달빛 로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_07", "heroClass": "mage", "tier": 7, "slot": "armor", "name": "하늘빛 리본 슬릿복", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "m_armor_2", "hue": 8, "lore": "[마법사 전용 · Tier 7] 와인빛 장미 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_08", "heroClass": "mage", "tier": 8, "slot": "armor", "name": "성광 금장 슬릿 드레스", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "m_armor_2", "hue": -8, "lore": "[마법사 전용 · Tier 8] 진홍 화염 아크로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_09", "heroClass": "mage", "tier": 9, "slot": "armor", "name": "순백 실크 하이슬릿", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "m_armor_2", "hue": 14, "lore": "[마법사 전용 · Tier 9] 빙정 여제 슬릿 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_10", "heroClass": "mage", "tier": 10, "slot": "armor", "name": "은하수 홀터 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "m_armor_2", "hue": -14, "lore": "[마법사 전용 · Tier 10] 흑자색 마녀 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_11", "heroClass": "mage", "tier": 11, "slot": "armor", "name": "빛의 마법사의 천공 성광 로브", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "m_armor_3", "hue": 0, "lore": "[마법사 전용 · Tier 11] 번개 룬 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_12", "heroClass": "mage", "tier": 12, "slot": "armor", "name": "천공의 체인 슬릿복", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "m_armor_3", "hue": 8, "lore": "[마법사 전용 · Tier 12] 심연 금장 슬릿 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_13", "heroClass": "mage", "tier": 13, "slot": "armor", "name": "찬란한 하늘빛 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "m_armor_3", "hue": -8, "lore": "[마법사 전용 · Tier 13] 순백 태양 여신 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_14", "heroClass": "mage", "tier": 14, "slot": "armor", "name": "서광의 별자리 드레스", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "m_armor_3", "hue": 14, "lore": "[마법사 전용 · Tier 14] 네이비 별빛 슬릿 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_15", "heroClass": "mage", "tier": 15, "slot": "armor", "name": "백금 오프숄더 가운", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "m_armor_3", "hue": -14, "lore": "[마법사 전용 · Tier 15] 용언 각성 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_16", "heroClass": "mage", "tier": 16, "slot": "armor", "name": "천사의 날개 슬릿복", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "m_armor_4", "hue": 0, "lore": "[마법사 전용 · Tier 16] 성운 은하 슬릿 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_17", "heroClass": "mage", "tier": 17, "slot": "armor", "name": "세라핌 순백 드레스", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "m_armor_4", "hue": 8, "lore": "[마법사 전용 · Tier 17] 아케인 여왕 로브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_18", "heroClass": "mage", "tier": 18, "slot": "armor", "name": "영원의 빛날개 드레스", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "m_armor_4", "hue": -8, "lore": "[마법사 전용 · Tier 18] 시공간 프리즘 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_19", "heroClass": "mage", "tier": 19, "slot": "armor", "name": "태양빛 신성 슬릿복", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "m_armor_4", "hue": 14, "lore": "[마법사 전용 · Tier 19] 성좌 빛의 마법사 가운. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_armor_20", "heroClass": "mage", "tier": 20, "slot": "armor", "name": "창세의 순백 대드레스", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "m_armor_4", "hue": 0, "lore": "[마법사 전용 · Tier 20] 전설 성좌 아케인 드레스. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_01", "heroClass": "mage", "tier": 1, "slot": "helm", "name": "구겨진 낡은 마법사 모자", "rarity": "common", "rarLabel": "일반", "price": 350, "icon": "m_helm_1", "hue": 0, "lore": "[마법사 전용 · Tier 1] 검은 천 리본. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_02", "heroClass": "mage", "tier": 2, "slot": "helm", "name": "하늘빛 챙 모자", "rarity": "common", "rarLabel": "일반", "price": 700, "icon": "m_helm_1", "hue": 8, "lore": "[마법사 전용 · Tier 2] 작은 마녀 핀. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_03", "heroClass": "mage", "tier": 3, "slot": "helm", "name": "금장 문양 모자", "rarity": "common", "rarLabel": "일반", "price": 1250, "icon": "m_helm_1", "hue": -8, "lore": "[마법사 전용 · Tier 3] 진주 머리장식. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_04", "heroClass": "mage", "tier": 4, "slot": "helm", "name": "새벽별 마법 모자", "rarity": "common", "rarLabel": "일반", "price": 2000, "icon": "m_helm_1", "hue": 14, "lore": "[마법사 전용 · Tier 4] 루비 티아라. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_05", "heroClass": "mage", "tier": 5, "slot": "helm", "name": "여명의 순백 모자", "rarity": "rare", "rarLabel": "희귀", "price": 3150, "icon": "m_helm_1", "hue": -14, "lore": "[마법사 전용 · Tier 5] 점성술 베일 모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_06", "heroClass": "mage", "tier": 6, "slot": "helm", "name": "별빛 날개 티아라", "rarity": "rare", "rarLabel": "희귀", "price": 4700, "icon": "m_helm_2", "hue": 0, "lore": "[마법사 전용 · Tier 6] 초승달 서클릿. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_07", "heroClass": "mage", "tier": 7, "slot": "helm", "name": "하늘보석 서클릿", "rarity": "rare", "rarLabel": "희귀", "price": 6750, "icon": "m_helm_2", "hue": 8, "lore": "[마법사 전용 · Tier 7] 붉은 장미 마녀모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_08", "heroClass": "mage", "tier": 8, "slot": "helm", "name": "성광 금장 티아라", "rarity": "rare", "rarLabel": "희귀", "price": 9450, "icon": "m_helm_2", "hue": -8, "lore": "[마법사 전용 · Tier 8] 화염 왕관. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_09", "heroClass": "mage", "tier": 9, "slot": "helm", "name": "은하수 별빛 관", "rarity": "rare", "rarLabel": "희귀", "price": 13500, "icon": "m_helm_2", "hue": 14, "lore": "[마법사 전용 · Tier 9] 얼음 결정 티아라. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_10", "heroClass": "mage", "tier": 10, "slot": "helm", "name": "천공의 날개 티아라", "rarity": "epic", "rarLabel": "영웅", "price": 18900, "icon": "m_helm_2", "hue": -14, "lore": "[마법사 전용 · Tier 10] 흑장미 리본 모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_11", "heroClass": "mage", "tier": 11, "slot": "helm", "name": "빛의 마법사의 순백 성광 모자", "rarity": "epic", "rarLabel": "영웅", "price": 26100, "icon": "m_helm_3", "hue": 0, "lore": "[마법사 전용 · Tier 11] 번개 룬 장식 모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_12", "heroClass": "mage", "tier": 12, "slot": "helm", "name": "별참 마법사 모자", "rarity": "epic", "rarLabel": "영웅", "price": 36000, "icon": "m_helm_3", "hue": 8, "lore": "[마법사 전용 · Tier 12] 심연 보라 마녀모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_13", "heroClass": "mage", "tier": 13, "slot": "helm", "name": "찬란한 순백 모자", "rarity": "epic", "rarLabel": "영웅", "price": 49500, "icon": "m_helm_3", "hue": -8, "lore": "[마법사 전용 · Tier 13] 황금 태양 티아라. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_14", "heroClass": "mage", "tier": 14, "slot": "helm", "name": "서광의 리본 모자", "rarity": "epic", "rarLabel": "영웅", "price": 67500, "icon": "m_helm_3", "hue": 14, "lore": "[마법사 전용 · Tier 14] 별자리 뾰족 모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_15", "heroClass": "mage", "tier": 15, "slot": "helm", "name": "백금 별빛 모자", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "m_helm_3", "hue": -14, "lore": "[마법사 전용 · Tier 15] 용뿔 아케인 왕관. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_16", "heroClass": "mage", "tier": 16, "slot": "helm", "name": "태양과 달의 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 121500, "icon": "m_helm_4", "hue": 0, "lore": "[마법사 전용 · Tier 16] 은하 별빛 마녀모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_17", "heroClass": "mage", "tier": 17, "slot": "helm", "name": "성좌의 황금 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "m_helm_4", "hue": 8, "lore": "[마법사 전용 · Tier 17] 아케인 황후 금관. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_18", "heroClass": "mage", "tier": 18, "slot": "helm", "name": "영원의 천공 대관", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "m_helm_4", "hue": -8, "lore": "[마법사 전용 · Tier 18] 시공간 링 헤일로. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_19", "heroClass": "mage", "tier": 19, "slot": "helm", "name": "신성 빛무리 왕관", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "m_helm_4", "hue": 14, "lore": "[마법사 전용 · Tier 19] 성좌 아케인 티아라. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_helm_20", "heroClass": "mage", "tier": 20, "slot": "helm", "name": "창세의 태양 대관", "rarity": "mythic", "rarLabel": "신화", "price": 405000, "icon": "m_helm_4", "hue": 0, "lore": "[마법사 전용 · Tier 20] 전설 별빛 마녀모자. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_01", "heroClass": "mage", "tier": 1, "slot": "cape", "name": "해진 무명 어깨 숄", "rarity": "common", "rarLabel": "일반", "price": 400, "icon": "m_cape_1", "hue": 0, "lore": "[마법사 전용 · Tier 1] 낡은 마도 숄. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_02", "heroClass": "mage", "tier": 2, "slot": "cape", "name": "순백 실크 케이프", "rarity": "common", "rarLabel": "일반", "price": 800, "icon": "m_cape_1", "hue": 8, "lore": "[마법사 전용 · Tier 2] 남색 짧은 케이프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_03", "heroClass": "mage", "tier": 3, "slot": "cape", "name": "금장 별빛 숄", "rarity": "common", "rarLabel": "일반", "price": 1400, "icon": "m_cape_1", "hue": -8, "lore": "[마법사 전용 · Tier 3] 물결 시스루 숄. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_04", "heroClass": "mage", "tier": 4, "slot": "cape", "name": "새벽별 실크 망토", "rarity": "common", "rarLabel": "일반", "price": 2200, "icon": "m_cape_1", "hue": 14, "lore": "[마법사 전용 · Tier 4] 벨벳 어깨 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_05", "heroClass": "mage", "tier": 5, "slot": "cape", "name": "여명의 하늘 숄", "rarity": "rare", "rarLabel": "희귀", "price": 3500, "icon": "m_cape_1", "hue": -14, "lore": "[마법사 전용 · Tier 5] 자수정 별무늬 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_06", "heroClass": "mage", "tier": 6, "slot": "cape", "name": "순백 금장 어깨망토", "rarity": "rare", "rarLabel": "희귀", "price": 5200, "icon": "m_cape_2", "hue": 0, "lore": "[마법사 전용 · Tier 6] 은빛 반투명 베일. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_07", "heroClass": "mage", "tier": 7, "slot": "cape", "name": "백금 별장식 케이프", "rarity": "rare", "rarLabel": "희귀", "price": 7500, "icon": "m_cape_2", "hue": 8, "lore": "[마법사 전용 · Tier 7] 붉은 레이스 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_08", "heroClass": "mage", "tier": 8, "slot": "cape", "name": "성광 순백 망토", "rarity": "rare", "rarLabel": "희귀", "price": 10500, "icon": "m_cape_2", "hue": -8, "lore": "[마법사 전용 · Tier 8] 불꽃 자수 장망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_09", "heroClass": "mage", "tier": 9, "slot": "cape", "name": "은하수 비단 숄", "rarity": "rare", "rarLabel": "희귀", "price": 15000, "icon": "m_cape_2", "hue": 14, "lore": "[마법사 전용 · Tier 9] 얼음 안개 케이프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_10", "heroClass": "mage", "tier": 10, "slot": "cape", "name": "천공의 순백 망토", "rarity": "epic", "rarLabel": "영웅", "price": 21000, "icon": "m_cape_2", "hue": -14, "lore": "[마법사 전용 · Tier 10] 어둠 박쥐 날개 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_11", "heroClass": "mage", "tier": 11, "slot": "cape", "name": "빛의 마법사의 하늘빛 리본 숄", "rarity": "epic", "rarLabel": "영웅", "price": 29000, "icon": "m_cape_3", "hue": 0, "lore": "[마법사 전용 · Tier 11] 번개 깃털 케이프. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_12", "heroClass": "mage", "tier": 12, "slot": "cape", "name": "사파이어 금사 망토", "rarity": "epic", "rarLabel": "영웅", "price": 40000, "icon": "m_cape_3", "hue": 8, "lore": "[마법사 전용 · Tier 12] 심연 룬 장망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_13", "heroClass": "mage", "tier": 13, "slot": "cape", "name": "찬란한 성좌 대망토", "rarity": "epic", "rarLabel": "영웅", "price": 55000, "icon": "m_cape_3", "hue": -8, "lore": "[마법사 전용 · Tier 13] 황금 빛 날개 베일. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_14", "heroClass": "mage", "tier": 14, "slot": "cape", "name": "서광의 은하수 망토", "rarity": "epic", "rarLabel": "영웅", "price": 75000, "icon": "m_cape_3", "hue": 14, "lore": "[마법사 전용 · Tier 14] 별무리 시스루 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_15", "heroClass": "mage", "tier": 15, "slot": "cape", "name": "백금 별빛 대망토", "rarity": "epic", "rarLabel": "영웅", "price": 100000, "icon": "m_cape_3", "hue": -14, "lore": "[마법사 전용 · Tier 15] 보라 용 날개 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_16", "heroClass": "mage", "tier": 16, "slot": "cape", "name": "천사의 깃털 베일", "rarity": "mythic", "rarLabel": "신화", "price": 135000, "icon": "m_cape_4", "hue": 0, "lore": "[마법사 전용 · Tier 16] 성운 우주 장망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_17", "heroClass": "mage", "tier": 17, "slot": "cape", "name": "세라핌 빛날개 망토", "rarity": "mythic", "rarLabel": "신화", "price": 180000, "icon": "m_cape_4", "hue": 8, "lore": "[마법사 전용 · Tier 17] 백금 아케인 날개. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_18", "heroClass": "mage", "tier": 18, "slot": "cape", "name": "영원의 순백 날개숄", "rarity": "mythic", "rarLabel": "신화", "price": 240000, "icon": "m_cape_4", "hue": -8, "lore": "[마법사 전용 · Tier 18] 시공간 오로라 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_19", "heroClass": "mage", "tier": 19, "slot": "cape", "name": "태양빛 천사 대망토", "rarity": "mythic", "rarLabel": "신화", "price": 320000, "icon": "m_cape_4", "hue": 14, "lore": "[마법사 전용 · Tier 19] 은하 별빛 장망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_cape_20", "heroClass": "mage", "tier": 20, "slot": "cape", "name": "창세의 성광 날개", "rarity": "mythic", "rarLabel": "신화", "price": 450000, "icon": "m_cape_4", "hue": 0, "lore": "[마법사 전용 · Tier 20] 전설 성운 은하 망토. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_01", "heroClass": "mage", "tier": 1, "slot": "pet", "name": "작은 밀랍 촛불 정령", "rarity": "common", "rarLabel": "일반", "price": 500, "icon": "m_pet_1", "hue": 0, "lore": "[마법사 전용 · Tier 1] 보라 마나 구슬. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_02", "heroClass": "mage", "tier": 2, "slot": "pet", "name": "작은 빛방울 요정", "rarity": "common", "rarLabel": "일반", "price": 950, "icon": "m_pet_1", "hue": 8, "lore": "[마법사 전용 · Tier 2] 파란 유리 정령. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_03", "heroClass": "mage", "tier": 3, "slot": "pet", "name": "이슬별 빛 요정", "rarity": "common", "rarLabel": "일반", "price": 1700, "icon": "m_pet_1", "hue": -8, "lore": "[마법사 전용 · Tier 3] 물 정령 방울. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_04", "heroClass": "mage", "tier": 4, "slot": "pet", "name": "새벽빛 위습 요정", "rarity": "common", "rarLabel": "일반", "price": 2650, "icon": "m_pet_1", "hue": 14, "lore": "[마법사 전용 · Tier 4] 작은 촛불 위습. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_05", "heroClass": "mage", "tier": 5, "slot": "pet", "name": "성광 반짝이 요정", "rarity": "rare", "rarLabel": "희귀", "price": 4200, "icon": "m_pet_1", "hue": -14, "lore": "[마법사 전용 · Tier 5] 보라 수정 펜듈럼. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_06", "heroClass": "mage", "tier": 6, "slot": "pet", "name": "순백 날개 토끼", "rarity": "rare", "rarLabel": "희귀", "price": 6250, "icon": "m_pet_2", "hue": 0, "lore": "[마법사 전용 · Tier 6] 초승달 정령 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_07", "heroClass": "mage", "tier": 7, "slot": "pet", "name": "별목걸이 아기 토끼", "rarity": "rare", "rarLabel": "희귀", "price": 9000, "icon": "m_pet_2", "hue": 8, "lore": "[마법사 전용 · Tier 7] 붉은 장미 위습. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_08", "heroClass": "mage", "tier": 8, "slot": "pet", "name": "성광 천사 토끼", "rarity": "rare", "rarLabel": "희귀", "price": 12600, "icon": "m_pet_2", "hue": -8, "lore": "[마법사 전용 · Tier 8] 아기 불사조 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_09", "heroClass": "mage", "tier": 9, "slot": "pet", "name": "달빛 날개 토끼", "rarity": "rare", "rarLabel": "희귀", "price": 18000, "icon": "m_pet_2", "hue": 14, "lore": "[마법사 전용 · Tier 9] 눈꽃 정령 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_10", "heroClass": "mage", "tier": 10, "slot": "pet", "name": "천공의 별토끼", "rarity": "epic", "rarLabel": "영웅", "price": 25200, "icon": "m_pet_2", "hue": -14, "lore": "[마법사 전용 · Tier 10] 검은 마법 고양이 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_11", "heroClass": "mage", "tier": 11, "slot": "pet", "name": "사파이어 수정 백조", "rarity": "epic", "rarLabel": "영웅", "price": 34800, "icon": "m_pet_3", "hue": 0, "lore": "[마법사 전용 · Tier 11] 번개 구체 오르브. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_12", "heroClass": "mage", "tier": 12, "slot": "pet", "name": "왕관 쓴 수정 백조", "rarity": "epic", "rarLabel": "영웅", "price": 48000, "icon": "m_pet_3", "hue": 8, "lore": "[마법사 전용 · Tier 12] 심연 마법서 그리모어. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_13", "heroClass": "mage", "tier": 13, "slot": "pet", "name": "별빛 호수 백조", "rarity": "epic", "rarLabel": "영웅", "price": 66000, "icon": "m_pet_3", "hue": -8, "lore": "[마법사 전용 · Tier 13] 황금 태양 호루스 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_14", "heroClass": "mage", "tier": 14, "slot": "pet", "name": "성광 은빛 백조", "rarity": "epic", "rarLabel": "영웅", "price": 90000, "icon": "m_pet_3", "hue": 14, "lore": "[마법사 전용 · Tier 14] 별빛 천구의 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_15", "heroClass": "mage", "tier": 15, "slot": "pet", "name": "천공의 수정 백조", "rarity": "epic", "rarLabel": "영웅", "price": 120000, "icon": "m_pet_3", "hue": -14, "lore": "[마법사 전용 · Tier 15] 자수정 아기 드래곤. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_16", "heroClass": "mage", "tier": 16, "slot": "pet", "name": "황금 날개 별요정", "rarity": "mythic", "rarLabel": "신화", "price": 162000, "icon": "m_pet_4", "hue": 0, "lore": "[마법사 전용 · Tier 16] 은하 행성 위습 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_17", "heroClass": "mage", "tier": 17, "slot": "pet", "name": "찬란한 빛의 요정", "rarity": "mythic", "rarLabel": "신화", "price": 216000, "icon": "m_pet_4", "hue": 8, "lore": "[마법사 전용 · Tier 17] 백금 아케인 뱀 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_18", "heroClass": "mage", "tier": 18, "slot": "pet", "name": "세라핌 작은 요정", "rarity": "mythic", "rarLabel": "신화", "price": 288000, "icon": "m_pet_4", "hue": -8, "lore": "[마법사 전용 · Tier 18] 시공간 모래시계 펫. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_19", "heroClass": "mage", "tier": 19, "slot": "pet", "name": "영원의 성광 요정", "rarity": "mythic", "rarLabel": "신화", "price": 384000, "icon": "m_pet_4", "hue": 14, "lore": "[마법사 전용 · Tier 19] 성좌 아케인 드래곤. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}, {"id": "mage_pet_20", "heroClass": "mage", "tier": 20, "slot": "pet", "name": "창세의 빛 여신령", "rarity": "mythic", "rarLabel": "신화", "price": 540000, "icon": "m_pet_4", "hue": 0, "lore": "[마법사 전용 · Tier 20] 전설 은하 미니 드래곤. 마법사 전용 상점에서만 구매·장착할 수 있는 전용 장비입니다."}];


// 전체 영웅 코스메틱 카탈로그 통합
const COSMETICS = [...COSMETICS_KNIGHT, ...COSMETICS_ARCHER, ...COSMETICS_MAGE];


/* === game-core.js === */

function getShortGradeLabel(lv) {
  const n = Number(lv) || 1;
  if (n <= 6) return `초${n}`;
  if (n <= 9) return `중${n - 6}`;
  return `고${n - 9}`;
}
function getCleanStageTitle(name) {
  return String(name || '').includes('·') ? String(name).split('·').slice(1).join('·').trim() : String(name || '');
}


// RC1: Seamless 1-time localStorage migration to word_chronicle_* keys
(function migrateLegacyStorage() {
  try {
    const pairs = [
      ['wq_users_v1', 'word_chronicle_users_v1'],
      ['wq_session_v1', 'word_chronicle_session_v1'],
      ['wq_cfg_v1', 'word_chronicle_cfg_v1'],
      ['wq_v33_balance_master', 'word_chronicle_balance_master']
    ];
    pairs.forEach(([oldK, newK]) => {
      if (!localStorage.getItem(newK) && localStorage.getItem(oldK)) {
        localStorage.setItem(newK, localStorage.getItem(oldK));
      }
    });
  } catch {}
})();

// === js/rpg-balance.js ===
// 워드 크로니클 v24 RPG 캐릭터 성장·전투 밸런스 엔진 및 실시간 스프레드시트 동기화 로더
const BALANCE_CACHE_KEY = 'wq_v33_balance_master';

const DEFAULT_COMBAT_FORMULAS = {
  BASE_ATK: 20,
  BASE_HP: 100,
  BASE_DEF: 0,
  HP_PER_EQUIPPED_GOLD: 0.1,
  DEF_PER_EQUIPPED_GOLD: 0.025,
  COLLECTION_HP_PER_OWNED_GOLD: 0.005,
  CRIT_MULT: 1.5,
  ULT_MULT: 2.0,
  FEVER_ATK_MULT: 1.15,
  DEF_MITIGATION_CAP: 0.75,
  MOB_DEF_MITIGATION_CAP: 0.45,
  BOSS_DEF_MITIGATION_CAP: 0.55,
  ULT_DEF_PENETRATION: 0.50,
  DEF_K_BASE: 100,
  DEF_K_PER_LV: 20,
  POTION_HEAL_RATIO: 0.35,
  FULL_HP_POTION_BONUS_G: 50,
  BOSS_HIT_BONUS_SEC: 2,
  REWARD_AD_MULT: 3,
  REWARD_AD_DAILY_CAP: 5
};

const DEFAULT_TIER_ATK_BONUS = {
  1:10, 2:30, 3:45, 4:60, 5:80, 6:100, 7:125, 8:155, 9:190, 10:225,
  11:270, 12:315, 13:370, 14:430, 15:500, 16:570, 17:655, 18:740, 19:850, 20:960
};

const DEFAULT_STAGE_STATS = {
  1:  { recTier:2,  recTotalAtk:50,  mobDef:10,  bossDef:15,  normalMobHp:46,  doubleMobEachHp:41,  bossHp:220,  mobRawAtk:35,     bossRawAtk:45,     estGoldPerRun:620 },
  2:  { recTier:3,  recTotalAtk:65,  mobDef:15,  bossDef:20,  normalMobHp:59,  doubleMobEachHp:53,  bossHp:285,  mobRawAtk:145,    bossRawAtk:190,    estGoldPerRun:970 },
  3:  { recTier:5,  recTotalAtk:100, mobDef:15,  bossDef:20,  normalMobHp:91,  doubleMobEachHp:82,  bossHp:445,  mobRawAtk:585,    bossRawAtk:760,    estGoldPerRun:1320 },
  4:  { recTier:7,  recTotalAtk:145, mobDef:25,  bossDef:40,  normalMobHp:127, doubleMobEachHp:114, bossHp:595,  mobRawAtk:1695,   bossRawAtk:2205,   estGoldPerRun:1670 },
  5:  { recTier:8,  recTotalAtk:175, mobDef:30,  bossDef:45,  normalMobHp:152, doubleMobEachHp:137, bossHp:715,  mobRawAtk:2515,   bossRawAtk:3270,   estGoldPerRun:2020 },
  6:  { recTier:10, recTotalAtk:245, mobDef:40,  bossDef:60,  normalMobHp:207, doubleMobEachHp:186, bossHp:960,  mobRawAtk:5360,   bossRawAtk:6970,   estGoldPerRun:2370 },
  7:  { recTier:12, recTotalAtk:335, mobDef:55,  bossDef:80,  normalMobHp:273, doubleMobEachHp:246, bossHp:1255, mobRawAtk:11000,  bossRawAtk:14300,  estGoldPerRun:2720 },
  8:  { recTier:13, recTotalAtk:390, mobDef:70,  bossDef:105, normalMobHp:307, doubleMobEachHp:276, bossHp:1390, mobRawAtk:15100,  bossRawAtk:19630,  estGoldPerRun:3070 },
  9:  { recTier:15, recTotalAtk:520, mobDef:90,  bossDef:135, normalMobHp:394, doubleMobEachHp:355, bossHp:1755, mobRawAtk:29890,  bossRawAtk:40355,  estGoldPerRun:3420 },
  10: { recTier:17, recTotalAtk:675, mobDef:120, bossDef:180, normalMobHp:482, doubleMobEachHp:434, bossHp:2110, mobRawAtk:53745,  bossRawAtk:69870,  estGoldPerRun:3770 },
  11: { recTier:18, recTotalAtk:760, mobDef:160, bossDef:240, normalMobHp:507, doubleMobEachHp:456, bossHp:2170, mobRawAtk:78800,  bossRawAtk:102440, estGoldPerRun:4120 },
  12: { recTier:20, recTotalAtk:980, mobDef:210, bossDef:315, normalMobHp:606, doubleMobEachHp:545, bossHp:2545, mobRawAtk:147680, bossRawAtk:191985, estGoldPerRun:4470 }
};

let COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS };
let LIVE_BALANCE_META = { source: 'local_default', updatedAt: '' };
const COSMETICS_BY_ID = {};

function initDefaultRpgStats() {
  const f = COMBAT_FORMULAS;
  COSMETICS.forEach(it => {
    COSMETICS_BY_ID[it.id] = it;
    if (it.slot === 'weapon') {
      it.atkBonus = DEFAULT_TIER_ATK_BONUS[it.tier] || 10;
      it.hpBonus = 0;
      it.defBonus = 0;
      it.collectionHpBonus = 0;
    } else {
      it.atkBonus = 0;
      it.hpBonus = Math.round((it.price || 0) * f.HP_PER_EQUIPPED_GOLD);
      it.defBonus = Math.round((it.price || 0) * f.DEF_PER_EQUIPPED_GOLD);
      it.collectionHpBonus = (it.price || 0) > 0 ? Math.max(1, Math.round(it.price * f.COLLECTION_HP_PER_OWNED_GOLD)) : 0;
    }
  });
  STAGES.forEach(st => {
    const d = DEFAULT_STAGE_STATS[st.lv] || DEFAULT_STAGE_STATS[1];
    Object.assign(st, d);
  });
}

function getItemById(id) {
  return id ? (COSMETICS_BY_ID[id] || null) : null;
}

function applyLiveBalanceConfig(bal, sourceLabel = 'live_sheet') {
  if (!bal || typeof bal !== 'object') return false;
  if (bal.formulas && typeof bal.formulas === 'object') {
    COMBAT_FORMULAS = { ...DEFAULT_COMBAT_FORMULAS, ...bal.formulas };
  }
  const f = COMBAT_FORMULAS;
  if (bal.weapons && typeof bal.weapons === 'object') {
    Object.keys(bal.weapons).forEach(id => {
      const w = bal.weapons[id];
      const it = COSMETICS_BY_ID[id];
      if (!it || !w) return;
      if (typeof w.price === 'number' && isFinite(w.price)) it.price = Math.max(0, Math.round(w.price));
      if (typeof w.atkBonus === 'number' && isFinite(w.atkBonus)) it.atkBonus = w.atkBonus;
    });
  }
  if (bal.armors && typeof bal.armors === 'object') {
    Object.keys(bal.armors).forEach(id => {
      const a = bal.armors[id];
      const it = COSMETICS_BY_ID[id];
      if (!it || !a) return;
      if (typeof a.price === 'number' && isFinite(a.price)) it.price = Math.max(0, Math.round(a.price));
      it.hpBonus = (typeof a.hpBonus === 'number' && isFinite(a.hpBonus)) ? Math.round(a.hpBonus) : Math.round(it.price * f.HP_PER_EQUIPPED_GOLD);
      it.defBonus = (typeof a.defBonus === 'number' && isFinite(a.defBonus)) ? Math.round(a.defBonus) : Math.round(it.price * f.DEF_PER_EQUIPPED_GOLD);
      it.collectionHpBonus = (typeof a.collectionHpBonus === 'number' && isFinite(a.collectionHpBonus)) ? Math.round(a.collectionHpBonus) : (it.price > 0 ? Math.max(1, Math.round(it.price * f.COLLECTION_HP_PER_OWNED_GOLD)) : 0);
    });
  }
  if (Array.isArray(bal.stages) && bal.stages.length) {
    bal.stages.forEach(sb => {
      const st = STAGES.find(s => s.lv === Number(sb.lv));
      if (!st) return;
      if (sb.recTier) st.recTier = Number(sb.recTier);
      if (sb.recTotalAtk) st.recTotalAtk = Number(sb.recTotalAtk);
      if (sb.normalMobHp) st.normalMobHp = Number(sb.normalMobHp);
      if (sb.doubleMobEachHp) st.doubleMobEachHp = Number(sb.doubleMobEachHp);
      if (sb.bossHp) st.bossHp = Number(sb.bossHp);
      if (sb.mobRawAtk) st.mobRawAtk = Number(sb.mobRawAtk);
      if (sb.bossRawAtk) st.bossRawAtk = Number(sb.bossRawAtk);
      if (sb.estGoldPerRun) st.estGoldPerRun = Number(sb.estGoldPerRun);
    });
  }
  LIVE_BALANCE_META = { source: sourceLabel, updatedAt: bal.updatedAt || new Date().toISOString() };
  return true;
}

async function syncLiveBalanceFromCloud() {
  // 1. Apply cached balance immediately for instant offline-ready startup
  try {
    const cached = localStorage.getItem(BALANCE_CACHE_KEY);
    if (cached) applyLiveBalanceConfig(JSON.parse(cached), 'local_cache');
  } catch {}
  // 2. Fetch fresh balance from Code.gs (?action=get_balance)
  try {
    const url = (typeof getActiveGasUrl === 'function') ? getActiveGasUrl() : '';
    if (!url) return;
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(url + sep + 'action=get_balance', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && data.balance) {
      applyLiveBalanceConfig(data.balance, 'live_sheet');
      try { localStorage.setItem(BALANCE_CACHE_KEY, JSON.stringify(data.balance)); } catch {}
      if (currentUser) {
        if (typeof renderStageMap === 'function' && !document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
        if (typeof renderDiabloModal === 'function' && !document.getElementById('viewInv').classList.contains('hidden')) renderDiabloModal();
        if (typeof renderShopModal === 'function' && !document.getElementById('viewShop').classList.contains('hidden')) renderShopModal();
      }
    }
  } catch {}
}

function computeHeroStats(heroClass, ownedItems, equippedByClass, stageLevel = 1) {
  const f = COMBAT_FORMULAS;
  const hc = heroClass || 'knight';
  const eq = (equippedByClass && equippedByClass[hc]) ? equippedByClass[hc] : {};
  const weaponItem = getItemById(eq.weapon);
  const weaponAtk = weaponItem ? (weaponItem.atkBonus || 10) : 10;
  const totalAtk = Math.round(f.BASE_ATK + weaponAtk);

  const defSlots = ['armor', 'helm', 'cape', 'pet'];
  const equippedIds = new Set();
  let eqHp = 0;
  let eqDef = 0;

  for (const slot of defSlots) {
    const item = getItemById(eq[slot]);
    if (item && item.price > 0) {
      equippedIds.add(item.id);
      eqHp += (item.hpBonus !== undefined ? item.hpBonus : Math.round(item.price * f.HP_PER_EQUIPPED_GOLD));
      eqDef += (item.defBonus !== undefined ? item.defBonus : Math.round(item.price * f.DEF_PER_EQUIPPED_GOLD));
    }
  }

  let otherArmorPriceSum = 0;
  const ownedArr = Array.isArray(ownedItems) ? ownedItems : [];
  for (const itemId of ownedArr) {
    if (equippedIds.has(itemId)) continue;
    const item = getItemById(itemId);
    if (item && item.heroClass === hc && defSlots.includes(item.slot) && item.price > 0) {
      otherArmorPriceSum += item.price;
    }
  }
  const collectionHp = otherArmorPriceSum > 0
    ? Math.max(1, Math.round(otherArmorPriceSum * f.COLLECTION_HP_PER_OWNED_GOLD))
    : 0;

  const maxHp = Math.round(f.BASE_HP + eqHp + collectionHp);
  const totalDef = Math.round(f.BASE_DEF + eqDef);
  const lv = Math.max(1, Number(stageLevel || 1));
  const mitigation = Math.min(f.DEF_MITIGATION_CAP, totalDef / (totalDef + f.DEF_K_BASE + f.DEF_K_PER_LV * lv));

  return {
    baseAtk: f.BASE_ATK,
    weaponAtk,
    totalAtk,
    baseHp: f.BASE_HP,
    eqHp,
    collectionHp,
    maxHp,
    totalDef,
    mitigation,
    mitigationPct: Math.round(mitigation * 100)
  };
}

function getCurrentHeroStats(stageLevel = null) {
  if (!currentUser) {
    return computeHeroStats('knight', ['knight_weapon_01'], { knight: { weapon: 'knight_weapon_01' } }, stageLevel || 1);
  }
  const hc = getActiveHeroClass();
  const lv = stageLevel || (battle ? battle.st.lv : (currentUser.unlocked_level || 1));
  const eqByClass = currentUser.equipped_by_class || { [hc]: currentUser.equipped || {} };
  return computeHeroStats(hc, currentUser.owned_items || [], eqByClass, lv);
}

function simulateStatsWithItem(it) {
  if (!currentUser || !it) return null;
  const hc = getActiveHeroClass();
  const lv = currentUser.unlocked_level || 1;
  const before = getCurrentHeroStats(lv);
  const ownedNext = Array.from(new Set([...(currentUser.owned_items || []), it.id]));
  const eqCur = (currentUser.equipped_by_class && currentUser.equipped_by_class[hc]) ? { ...currentUser.equipped_by_class[hc] } : {};
  eqCur[it.slot] = it.id;
  const eqNext = { ...(currentUser.equipped_by_class || {}), [hc]: eqCur };
  const after = computeHeroStats(hc, ownedNext, eqNext, lv);
  return {
    before,
    after,
    dAtk: after.totalAtk - before.totalAtk,
    dHp: after.maxHp - before.maxHp,
    dDef: after.totalDef - before.totalDef
  };
}

function calcPlayerAttackDamage(stats, isCrit = false, isUlt = false, isFever = false) {
  const f = COMBAT_FORMULAS;
  let dmg = stats.totalAtk;
  if (isUlt) dmg *= f.ULT_MULT;
  else if (isCrit) dmg *= f.CRIT_MULT;
  if (isFever) dmg *= f.FEVER_ATK_MULT;
  return Math.max(1, Math.round(dmg));
}

function calcMonsterMitigation(stageLv, rawDef, isBoss = false, isUlt = false) {
  const f = COMBAT_FORMULAS;
  const effDef = isUlt ? (rawDef * (1 - (f.ULT_DEF_PENETRATION ?? 0.5))) : rawDef;
  const cap = isBoss ? (f.BOSS_DEF_MITIGATION_CAP ?? 0.55) : (f.MOB_DEF_MITIGATION_CAP ?? 0.45);
  const denom = effDef + (f.DEF_K_BASE || 100) + (f.DEF_K_PER_LV || 20) * (stageLv || 1);
  return denom > 0 ? Math.min(cap, Math.max(0, effDef / denom)) : 0;
}

function calcPlayerDamageAgainstTarget(stats, stage, isBoss = false, isCrit = false, isUlt = false, isFever = false) {
  const rawPlayerDmg = calcPlayerAttackDamage(stats, isCrit, isUlt, isFever);
  const targetDef = isBoss ? (stage.bossDef || 0) : (stage.mobDef || 0);
  const targetMit = calcMonsterMitigation(stage.lv || 1, targetDef, isBoss, isUlt);
  const finalPlayerDmg = Math.max(5, Math.round(rawPlayerDmg * (1 - targetMit)));
  const defBlocked = Math.max(0, rawPlayerDmg - finalPlayerDmg);
  return { rawPlayerDmg, finalPlayerDmg, defBlocked, targetDef, targetMit };
}

function calcEnemyCounterDamage(rawAtk, mitigation) {
  const raw = Math.max(5, Math.round(Number(rawAtk || 35)));
  const actual = Math.max(5, Math.round(raw * (1 - (mitigation || 0))));
  const blocked = Math.max(0, raw - actual);
  return { raw, actual, blocked };
}

// Initialize default stats immediately on load
initDefaultRpgStats();


// === js/assets.js ===
// 지연 로딩 및 미사용 영웅 메모리 해제 매니저
const IMGS = { bg:{}, mon:{}, monDeath:{}, monAttack:{}, strip:{}, heroes:{ knight:{}, archer:{}, mage:{} }, vfx:{ archer:{}, mage:{} } };
let _loadedHeroClass = null;
let _loadedBgKey = null;

function ensureBgLoaded(bgKey) {
  if (!bgKey || !BGS_SRC[bgKey]) return null;
  if (_loadedBgKey && _loadedBgKey !== bgKey && IMGS.bg[_loadedBgKey]) {
    try { IMGS.bg[_loadedBgKey].src = ''; } catch {}
    delete IMGS.bg[_loadedBgKey];
  }
  if (!IMGS.bg[bgKey]) {
    const i = new Image();
    i.src = BGS_SRC[bgKey];
    IMGS.bg[bgKey] = i;
  }
  _loadedBgKey = bgKey;
  return IMGS.bg[bgKey];
}

function ensureMonLoaded(monKey) {
  if (!monKey) return null;
  if (!IMGS.mon[monKey] && MONS_SRC[monKey]) {
    const i = new Image();
    i.src = MONS_SRC[monKey];
    IMGS.mon[monKey] = i;
  }
  if (!IMGS.monDeath[monKey] && MONS_DEATH_SRC[monKey]) {
    const d = new Image();
    d.src = MONS_DEATH_SRC[monKey];
    IMGS.monDeath[monKey] = d;
  }
  if (!IMGS.monAttack[monKey] && typeof MONS_ATTACK_SRC !== 'undefined' && MONS_ATTACK_SRC[monKey]) {
    const a = new Image();
    a.src = MONS_ATTACK_SRC[monKey];
    IMGS.monAttack[monKey] = a;
  }
  return IMGS.mon[monKey] || null;
}

// Load ONLY the active hero's sprites + VFX and release previous hero from GPU RAM (cuts RAM by ~75%!)
function ensureHeroLoaded(hc) {
  hc = (hc && HERO_STRIPS_SRC[hc]) ? hc : 'knight';
  if (_loadedHeroClass === hc && IMGS.heroes[hc] && IMGS.heroes[hc].idle) {
    return IMGS.heroes[hc];
  }
  if (_loadedHeroClass && _loadedHeroClass !== hc) {
    const prev = _loadedHeroClass;
    Object.values(IMGS.heroes[prev] || {}).forEach(img => { try { if (img) img.src = ''; } catch {} });
    IMGS.heroes[prev] = {};
    Object.values(IMGS.vfx[prev] || {}).forEach(img => { try { if (img) img.src = ''; } catch {} });
    IMGS.vfx[prev] = {};
    releaseHeroAudioPool(prev);
  }
  const dst = {};
  Object.keys(HERO_STRIPS_SRC[hc]).forEach(k => {
    const i = new Image();
    i.src = HERO_STRIPS_SRC[hc][k];
    dst[k] = i;
  });
  // Reuse attack1/victory objects without duplicate GPU textures
  dst.attack2 = dst.attack1;
  dst.heal = dst.victory;
  IMGS.heroes[hc] = dst;
  IMGS.vfx[hc] = {};
  if (HERO_VFX_SRC[hc]) {
    Object.keys(HERO_VFX_SRC[hc]).forEach(k => {
      const i = new Image();
      i.src = HERO_VFX_SRC[hc][k];
      IMGS.vfx[hc][k] = i;
    });
  }
  _loadedHeroClass = hc;
  IMGS.strip = dst;
  return dst;
}
// Preload lightweight potion icon only
ensureMonLoaded('potion');
function getActiveHeroClass() {
  return (currentUser && currentUser.hero_class && HERO_META[currentUser.hero_class]) ? currentUser.hero_class : 'knight';
}



// === js/auth-cloud.js ===
// 계정 인증·로컬 저장·구글 시트 양방향 동기화
// ==================== AUTH & PER-ACCOUNT PERSISTENCE ====================
const STORAGE_USERS_KEY = 'wq_v6_users_db';
const STORAGE_SESSION_KEY = 'wq_v6_active_uid';
const STORAGE_CFG_KEY = 'wq_v6_cfg';

let authMode = 'login'; // 'login' | 'register'
let currentUser = null;
let invTab = 'bag'; // 'bag' | 'shop'

function normalizeUsersDB(raw) {
  if (!raw || typeof raw !== 'object') return {};
  const clean = {};
  Object.keys(raw).forEach(k => {
    const u = raw[k];
    if (!u || typeof u !== 'object') return;
    const normId = String(u.user_id || k || '').trim().toLowerCase();
    if (!normId) return;
    const existing = clean[normId];
    if (!existing || ((u.unlocked_level || 1) >= (existing.unlocked_level || 1))) {
      clean[normId] = { ...u, user_id: normId, display_name: u.display_name || u.nickname || normId };
    }
  });
  return clean;
}
function getUsersDB() {
  try { return normalizeUsersDB(JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}')); }
  catch { return {}; }
}
function saveUsersDB(db) {
  try { localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(normalizeUsersDB(db))); } catch {}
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
    cleared_levels: [], cleared_idioms: [],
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
const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbym6-80uBUbbVFj4QcObDs1cb4uH7aX4yP8CWIExUsVQ4HsOTg6sQqq9O4glZYW2pZL/exec';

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

let _localHeroLockedAt = 0;
let _localHeroLockedClass = null;
let _saveQueue = Promise.resolve();

function lockLocalHeroClass(hc) {
  if (hc && HERO_META[hc]) {
    _localHeroLockedAt = Date.now();
    _localHeroLockedClass = hc;
    if (typeof currentUser !== 'undefined' && currentUser) {
      currentUser.hero_class = hc;
    }
  }
}

function applyCloudUserToLocal(cloudUser, opts = {}) {
  if (!cloudUser || !cloudUser.user_id) return;
  const db = getUsersDB();
  const prev = db[cloudUser.user_id] || {};
  const inBattle = (typeof battle !== 'undefined' && !!battle);
  const reqStartAt = opts.reqStartAt || 0;
  const keepLocalHero = !!opts.preserveHero || inBattle ||
    (!!_localHeroLockedClass && (_localHeroLockedAt >= reqStartAt || reqStartAt === 0));
  const preservedHc = (currentUser && currentUser.user_id === cloudUser.user_id && currentUser.hero_class && HERO_META[currentUser.hero_class])
    ? currentUser.hero_class
    : (_localHeroLockedClass || prev.hero_class || cloudUser.hero_class || 'knight');
  const merged = {
    ...prev,
    ...cloudUser,
    password_hash: prev.password_hash || cloudUser.password_hash || '',
    hero_class: keepLocalHero ? preservedHc : (cloudUser.hero_class || prev.hero_class || 'knight'),
    needs_hero_select: keepLocalHero ? false : !!cloudUser.needs_hero_select
  };
  db[merged.user_id] = merged;
  saveUsersDB(db);
  if (currentUser && currentUser.user_id === merged.user_id) {
    currentUser = merged;
    updateHUD();
    if (!document.getElementById('viewMap').classList.contains('hidden')) renderStageMap();
    if (!document.getElementById('viewInv').classList.contains('hidden')) renderDiabloModal();
    if (!document.getElementById('viewShop').classList.contains('hidden')) renderShopModal();
  }
}

async function pullUserFromCloud(uid) {
  if (!uid || !getActiveGasUrl()) return null;
  if (currentUser && currentUser.auth_provider === 'guest') return null;
  const reqStartAt = Date.now();
  const res = await syncUserToCloud('get_user', { user_id: uid, session_token: (currentUser && currentUser.session_token) || '' });
  if (res && res.ok && res.user) {
    applyCloudUserToLocal(res.user, { reqStartAt });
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

async function _saveCurrentUserImpl(eventName = 'state_update', isRetry = false) {
  if (!currentUser) return null;
  const snapUid = currentUser.user_id;
  const snapHero = currentUser.hero_class || 'knight';
  const reqStartAt = Date.now();
  const db = getUsersDB();
  db[currentUser.user_id] = currentUser;
  saveUsersDB(db);
  if (currentUser.auth_provider === 'guest') return { ok: true, local_only: true };
  const res = await syncUserToCloud('save_user_state', {
    user_id: currentUser.user_id,
    session_token: currentUser.session_token || '',
    client_updated_at: currentUser.updated_at || '',
    display_name: currentUser.display_name,
    hero_class: snapHero,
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
    const isHeroEvent = String(eventName || '').startsWith('hero_selected:') || !!_localHeroLockedClass;
    if (isHeroEvent && !isRetry && currentUser && currentUser.user_id === snapUid) {
      // Adopt latest server timestamp & non-hero state, preserve user's chosen hero, and push once!
      applyCloudUserToLocal(res.user, { preserveHero: true, reqStartAt });
      currentUser.hero_class = _localHeroLockedClass || snapHero;
      currentUser.needs_hero_select = false;
      currentUser.updated_at = res.user.updated_at || currentUser.updated_at;
      const dbFix = getUsersDB();
      dbFix[currentUser.user_id] = currentUser;
      saveUsersDB(dbFix);
      return _saveCurrentUserImpl(eventName, true);
    }
    applyCloudUserToLocal(res.user, { reqStartAt });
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

function saveCurrentUser(eventName = 'state_update') {
  if (currentUser) {
    const db = getUsersDB();
    db[currentUser.user_id] = currentUser;
    saveUsersDB(db);
  }
  const run = () => _saveCurrentUserImpl(eventName, false);
  _saveQueue = _saveQueue.then(run, run);
  return _saveQueue;
}



// === js/ui-lobby.js ===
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


// v64: Preload & decode all 3 hero full-body images to guarantee 0ms flicker-free hero switching
(function preloadHeroFullImages() {
  if (typeof HERO_FULL_SRC === 'undefined') return;
  Object.values(HERO_FULL_SRC).forEach(src => {
    try {
      const im = new Image();
      im.src = src;
      if (typeof im.decode === 'function') im.decode().catch(() => {});
    } catch {}
  });
})();

function renderFullHeroSelect() {
  const hc = HERO_ORDER[selectHeroIdx];
  const m = HERO_META[hc];
  ['knight', 'archer', 'mage'].forEach(k => {
    const layer = document.getElementById('fullHeroImg_' + k);
    if (layer) layer.classList.toggle('is-active-hero', k === hc);
  });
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
  // v64: left active pill removed; bottom CTA suffices
  const cBtn = document.getElementById('confirmHeroSelectBtn');
  if (cBtn) {
    if (currentUser && currentUser.needs_hero_select) cBtn.textContent = '✦ 이 영웅으로 모험 시작! ✦';
    else if (isAlreadyActive) cBtn.textContent = '✓ 현재 출전 중 · 로비로';
    else cBtn.textContent = `✦ ${m.name}(으)로 영웅 변경! ✦`;
  }
  document.querySelectorAll('#fullSelectTabs .fs-tab').forEach(btn => {
    const on = btn.dataset.pick === hc;
    btn.className = on
      ? 'fs-tab px-3 py-1 fantasy-btn-gold is-active text-xs font-black whitespace-nowrap'
      : 'fs-tab px-3 py-1 f-btn-wood text-xs font-black whitespace-nowrap';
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
  const seen = new Set();
  const uids = Object.keys(db).filter(uid => {
    const norm = String(uid).trim().toLowerCase();
    if (!norm || seen.has(norm)) return false;
    seen.add(norm);
    return true;
  });
  const box = document.getElementById('savedAccountsBox');
  const list = document.getElementById('savedAccountsList');
  const lbl = document.getElementById('savedAccountsToggleLabel');
  const dd = document.getElementById('savedAccountsDropdown');
  if (!uids.length) {
    if (box) box.classList.add('hidden');
    if (dd) dd.classList.add('hidden');
    return;
  }
  if (box) box.classList.remove('hidden');
  if (dd) dd.classList.add('hidden');
  if (lbl) lbl.textContent = `저장된 계정 불러오기 (${uids.length}) ▾`;
  if (list) {
    list.innerHTML = uids.map(uid => {
      const u = db[uid];
      const icon = u.auth_provider === 'google' ? '🔵' : (u.auth_provider === 'guest' ? '🧭' : '👤');
      const dName = u.display_name || u.nickname || u.user_id || '모험가';
      return `<button type="button" data-quickuid="${uid}" class="quick-acc w-full px-2.5 py-1.5 f-btn-wood text-[11px] font-black text-left truncate">${icon} ${dName} (Lv.${u.unlocked_level || 1})</button>`;
    }).join('');
  }
}

function showAuthErr(msg) {
  const el = document.getElementById('authError');
  if (!msg) { el.classList.add('hidden'); return; }
  el.textContent = msg;
  el.classList.remove('hidden');
}

function updateHUD() {
  if (!currentUser) return;
  const hc = getActiveHeroClass();
  const hcName = (HERO_META[hc] && HERO_META[hc].name) || '성기사';
  const safeName = currentUser.display_name || currentUser.nickname || currentUser.user_id || '게스트 모험가';
  document.getElementById('userBadgeText').textContent = `${safeName} · ${hcName} Lv.${currentUser.unlocked_level || 1}`;
  document.getElementById('hudGold').textContent = currentUser.gold.toLocaleString();
  const ig = document.getElementById('invGold'); if (ig) ig.textContent = currentUser.gold.toLocaleString();
  const sg = document.getElementById('shopGold'); if (sg) sg.textContent = currentUser.gold.toLocaleString();
  const dhn = document.getElementById('diabloHeroName'); if (dhn) dhn.textContent = '장착 장비';
  // v64: Full-body hero artwork in Inventory!
  const dhp = document.getElementById('diabloHeroPortrait');
  if (dhp) dhp.src = (typeof HERO_FULL_SRC !== 'undefined' && HERO_FULL_SRC[hc]) ? HERO_FULL_SRC[hc] : HERO_PORTRAITS_SRC[hc];
}

function setActiveNavTab(activeKey) {
  document.querySelectorAll('#headerMetaNav .nav-tab-btn').forEach(btn => {
    const on = btn.dataset.nav === activeKey;
    btn.className = on
      ? 'nav-tab-btn py-1.5 px-1.5 sm:px-3 fantasy-btn-gold is-active text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1'
      : 'nav-tab-btn py-1.5 px-1.5 sm:px-3 f-btn-wood text-[11px] sm:text-xs font-black whitespace-nowrap flex items-center justify-center gap-1';
  });
}

function showView(v) {
  document.getElementById('viewHeroSelect').classList.toggle('hidden', v !== 'heroSelect');
  document.getElementById('viewMap').classList.toggle('hidden', v !== 'map');
  const vInv = document.getElementById('viewInv'); if (vInv) vInv.classList.toggle('hidden', v !== 'inv');
  const vShop = document.getElementById('viewShop'); if (vShop) vShop.classList.toggle('hidden', v !== 'shop');
  document.getElementById('viewBattle').classList.toggle('hidden', v !== 'battle');
  document.body.classList.toggle('battle-mode', v === 'battle');
  const metaNav = document.getElementById('headerMetaNav');
  if (metaNav) metaNav.classList.toggle('hidden', v === 'battle');
  if (v === 'map') setActiveNavTab('map');
  else if (v === 'heroSelect') setActiveNavTab('hero');
  else if (v === 'inv') setActiveNavTab('inv');
  else if (v === 'shop') setActiveNavTab('shop');
}

// ==================== STAGE MAP (FANTASY QUEST BOARD, HERO LOCKED) ====================
function renderActiveHeroBanner() {
  const activeHc = getActiveHeroClass();
  const m = HERO_META[activeHc] || HERO_META.knight;
  const imgEl = document.getElementById('mapActiveHeroImg');
  const titleEl = document.getElementById('mapActiveHeroTitle');
  const subEl = document.getElementById('mapActiveHeroSub');
  if (imgEl) imgEl.src = HERO_PORTRAITS_SRC[activeHc];
  if (titleEl) titleEl.textContent = m.name;
  if (subEl) subEl.textContent = m.role || m.sub;
}

let activeStageTier = null;
function getTierForLevel(lv) {
  if (lv >= 10) return 'high';
  if (lv >= 7) return 'mid';
  return 'elem';
}


function getTodayDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function getIdiomTicketState() {
  const key = 'word_chronicle_idiom_tickets_' + getTodayDateKey();
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '{}');
    return { freeUsed: Number(raw.freeUsed || 0), adRefills: Number(raw.adRefills || 0), bonusAvail: Number(raw.bonusAvail || 0), key };
  } catch {
    return { freeUsed: 0, adRefills: 0, bonusAvail: 0, key };
  }
}
function getIdiomTicketsRemaining() {
  const st = getIdiomTicketState();
  return Math.max(0, (3 - st.freeUsed) + st.bonusAvail);
}
function consumeIdiomTicket() {
  const st = getIdiomTicketState();
  if (st.freeUsed < 3) st.freeUsed += 1;
  else if (st.bonusAvail > 0) st.bonusAvail -= 1;
  else return false;
  try { localStorage.setItem(st.key, JSON.stringify({ freeUsed: st.freeUsed, adRefills: st.adRefills, bonusAvail: st.bonusAvail })); } catch {}
  return true;
}
function grantIdiomAdTicket() {
  const st = getIdiomTicketState();
  if (st.adRefills >= 3) return false;
  st.adRefills += 1;
  st.bonusAvail += 1;
  try { localStorage.setItem(st.key, JSON.stringify({ freeUsed: st.freeUsed, adRefills: st.adRefills, bonusAvail: st.bonusAvail })); } catch {}
  return true;
}
function updateSpecialDungeonBar() {
  const tBadge = document.getElementById('idiomTicketBadge');
  const rem = getIdiomTicketsRemaining();
  if (tBadge) tBadge.textContent = `${rem}/3`;
  const rBtn = document.getElementById('openRevengeBossBtn');
  const rBadge = document.getElementById('revengeCountBadge');
  const wrongs = (currentUser && Array.isArray(currentUser.wrong_words)) ? currentUser.wrong_words : [];
  if (rBadge) rBadge.textContent = `${wrongs.length}개`;
  if (rBtn) {
    const ready = wrongs.length >= 3;
    rBtn.disabled = !ready;
    rBtn.classList.toggle('is-revenge-ready', ready);
  }
}

function renderStageMap() {
  if (!currentUser) return;
  renderActiveHeroBanner();
  updateSpecialDungeonBar();
  const cleared = new Set(currentUser.cleared_levels || []);
  const curLv = Math.max(1, Math.min(12, currentUser.unlocked_level || 1));
  if (!activeStageTier) activeStageTier = 'all';

  document.getElementById('progressSummary').textContent = `${cleared.size}/12 정복`;
  const cxBadge = document.getElementById('codexCountBadge');
  if (cxBadge) { const ic = new Set(currentUser.cleared_idioms || []); const idiomDone = IDIOM_STAGES.filter(s => ic.has(s.id)).length; cxBadge.textContent = `${cleared.size + idiomDone}/${STAGES.length + IDIOM_STAGES.length}`; }
  const contBtn = document.getElementById('continueStageBtn');
  if (contBtn) {
    contBtn.innerHTML = `▶ ${getShortGradeLabel(curLv)} 이어서 도전`;
    contBtn.dataset.startlv = String(curLv);
  }

  document.querySelectorAll('#stageTierTabs .stier-btn').forEach(btn => {
    const on = btn.dataset.stier === activeStageTier;
    btn.className = on
      ? 'stier-btn wq-small-tab is-active py-1.5 px-1 text-[11px] font-black whitespace-nowrap'
      : 'stier-btn wq-small-tab py-1.5 px-1 text-[11px] font-black whitespace-nowrap';
  });

  const renderWordCard = (st) => {
    const unlocked = st.lv <= curLv;
    const isCleared = cleared.has(st.lv);
    const isCurrent = st.lv === curLv && !isCleared;
    const wc = (VOCAB[String(st.lv)] || []).length;
    const badgeCls = isCleared ? 'f-badge-cleared' : unlocked ? 'f-badge-gold' : 'bg-stone-200 border border-stone-400 text-stone-700';
    const badgeTxt = isCleared ? '✦ 정복 완료' : isCurrent ? '★ 진행 중' : unlocked ? '입장 가능' : '🔒 잠김';
    return `
      <div class="fantasy-card parchment-safe rounded-2xl flex flex-col justify-between ${unlocked ? '' : 'locked-card'} ${isCurrent ? 'ring-2 ring-amber-500' : ''}">
        <div>
          <div class="flex items-center justify-between text-xs mb-2 gap-2">
            <span class="px-2.5 py-0.5 rounded-full font-black text-[11px] ${badgeCls}">${badgeTxt}</span>
            <span class="px-2 py-0.5 rounded-full f-badge-parch text-[11px] font-black">+${st.reward}G</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="wq-lv-pill f-badge-gold flex items-center justify-center text-[11px] font-black shrink-0">${getShortGradeLabel(st.lv)}</span>
            <h3 class="fantasy-title text-sm sm:text-base font-black text-amber-950 leading-snug">${getCleanStageTitle(st.name)}</h3>
          </div>
          <p class="text-[10.5px] text-amber-900/85 font-bold mt-1.5 whitespace-nowrap overflow-hidden text-ellipsis">단어 ${wc} · ${st.time}초 · 보스 HP ${(st.bossHp||220).toLocaleString()} / DEF ${st.bossDef||15}</p>
          <div class="wq-stage-power-row mt-2 text-[10px] font-black">
            <span class="wq-atk-badge whitespace-nowrap">권장 공격력 ${st.recTotalAtk || 50}</span>
          </div>
        </div>
        <button data-startlv="${st.lv}" ${unlocked ? '' : 'disabled'} class="start-lv-btn mt-3.5 mb-1.5 w-full py-2.5 rounded-xl text-xs font-black transition ${unlocked ? 'fantasy-btn-gold shadow-lg' : 'bg-stone-300 border-2 border-stone-400 text-stone-700 cursor-not-allowed'}">
          ${unlocked ? '출전' : `🔒 ${getShortGradeLabel(st.lv - 1)} 클리어 시 해금`}
        </button>
      </div>
    `;
  };

  window.getIdiomUnlockState = function(it) {
    const clearedNorm = new Set((currentUser && currentUser.cleared_levels) || []);
    const clearedIdioms = new Set((currentUser && currentUser.cleared_idioms) || []);
    const idx = IDIOM_STAGES.findIndex(s => s.id === it.id);
    const gradeLabel = String(it.shortLabel || '').replace(/\s*숙어\s*$/, '').trim() || `Lv.${it.lv}`;
    const isCleared = clearedIdioms.has(it.id);
    if (idx <= 0) {
      const unlocked = clearedNorm.has(it.lv || 4);
      return {
        unlocked,
        isCleared,
        lockMsg: unlocked ? '' : `🔒 ${gradeLabel} 일반 스테이지 클리어 시 해금`
      };
    }
    const prev = IDIOM_STAGES[idx - 1];
    const hasNorm = clearedNorm.has(it.lv);
    const hasPrev = clearedIdioms.has(prev.id);
    const unlocked = hasNorm && hasPrev;
    let lockMsg = '';
    if (!unlocked) {
      if (!hasNorm && !hasPrev) lockMsg = `🔒 ${gradeLabel} 일반 + ${prev.shortLabel} 클리어 시 해금`;
      else if (!hasNorm) lockMsg = `🔒 ${gradeLabel} 일반 스테이지 클리어 시 해금`;
      else lockMsg = `🔒 ${prev.shortLabel} 클리어 시 해금`;
    }
    return { unlocked, isCleared, lockMsg };
  };

  const renderIdiomCard = (it) => {
    const ic = ((IDIOMS && IDIOMS[it.id]) || []).length;
    const goldBonus = Math.round((it.reward || 850) * 1.5);
    const gateNum = parseInt(String(it.id || '').replace(/[^0-9]/g, ''), 10) || 4;
    const gateTier = gateNum <= 6 ? 'elem' : (gateNum <= 9 ? 'mid' : 'high');
    const gateSrc = gateTier === 'elem' ? window.UI_PACK["icon_idiom_gate_elem.png"] : (gateTier === 'mid' ? window.UI_PACK["icon_idiom_gate_mid.png"] : window.UI_PACK["icon_idiom_gate_high.png"]);
    const uState = window.getIdiomUnlockState(it);
    const cardExtra = uState.unlocked ? '' : ' opacity-70 grayscale-[35%]';
    const badgeRight = uState.isCleared
      ? `<span class="px-2 py-0.5 rounded-full bg-emerald-700 text-amber-50 text-[11px] font-black">✓ 클리어</span>`
      : `<span class="px-2 py-0.5 rounded-full f-badge-parch text-[11px] font-black">+${goldBonus.toLocaleString()}G (1.5배)</span>`;
    const btnHtml = uState.unlocked
      ? `<button data-idiom-id="${it.id}" type="button" class="start-idiom-btn mt-3 mb-1 w-full py-2 rounded-xl text-xs font-black fantasy-btn-gold flex items-center justify-center gap-1.5">${uState.isCleared ? '⚔️ 다시 도전 (골드 1.5배)' : '⚔️ 숙어 던전 입장'}</button>`
      : `<button data-idiom-id="${it.id}" type="button" disabled class="start-idiom-btn mt-3 mb-1 w-full py-2 px-2 rounded-xl text-[10.5px] font-black f-btn-wood opacity-80 cursor-not-allowed flex items-center justify-center gap-1 leading-tight">${uState.lockMsg}</button>`;
    return `
      <div class="fantasy-card idiom-dungeon-card parchment-safe rounded-2xl flex flex-col justify-between${cardExtra}">
        <div>
          <div class="flex items-center justify-between text-xs mb-2 gap-2">
            <span class="px-2.5 py-0.5 rounded-full font-black text-[11px] f-badge-gold">${it.shortLabel}</span>
            ${badgeRight}
          </div>
          <div class="flex items-center gap-2.5">
            <img src="${gateSrc}" alt="${it.shortLabel} 던전 입구" class="idiom-gate-thumb shrink-0" />
            <div class="min-w-0 flex-1">
              <h3 class="fantasy-title text-sm sm:text-base font-black text-amber-950 leading-snug truncate">${it.name}</h3>
              <p class="text-[9.5px] text-amber-900/90 font-bold mt-1 whitespace-nowrap">숙어 ${ic}개 · 골드 1.5배 · 권장 공격력 ${it.recTotalAtk || 75}</p>
            </div>
          </div>
        </div>
        ${btnHtml}
      </div>
    `;
  };

  let htmlParts = [];
  if (activeStageTier === 'idiom') {
    htmlParts = IDIOM_STAGES.map(renderIdiomCard);
  } else if (activeStageTier === 'all') {
    let wList = STAGES.slice();
    const curStage = wList.find(s => s.lv === curLv);
    if (curStage) wList = [curStage, ...wList.filter(s => s.lv !== curLv)];
    htmlParts = [...wList.map(renderWordCard), ...IDIOM_STAGES.map(renderIdiomCard)];
  } else {
    htmlParts = STAGES.filter(s => s.tier === activeStageTier).map(renderWordCard);
  }

  const grid = document.getElementById('stageGrid');
  grid.innerHTML = htmlParts.join('');
}



// === js/shop-inventory.js ===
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
  if (!it) return '';
  if (it.imgFilter) return `filter:${it.imgFilter};`;
  return it.hue ? `filter:hue-rotate(${it.hue}deg) saturate(1.12);` : '';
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

  document.getElementById('collectionCount').textContent = `${ownedList.length} / ${classItems.length}`;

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
      img.style.filter = item.imgFilter ? item.imgFilter : (item.hue ? `hue-rotate(${item.hue}deg) saturate(1.18)` : '');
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
        <div class="f-card-item rar-${it.rarity} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between">
          <div class="flex items-center justify-between gap-1 text-[10px]">
            <span class="font-black text-amber-900 whitespace-nowrap">${it.rarLabel}</span>
            ${isEq ? '<span class="px-1.5 py-0.5 rounded-full f-badge-cleared text-[10px] font-black whitespace-nowrap">장착중</span>' : ''}
          </div>
          <div class="h-[90px] flex items-center justify-center my-1 item-aura-${it.rarity}">
            <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="w-[84px] h-[84px] object-contain drop-shadow" />
          </div>
          <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
          <div class="wq-stat-inline">
            ${it.slot==='weapon'
              ? `<div class="wq-stat-line wq-stat-atk">⚔️ 공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
              : `<div class="wq-stat-line wq-stat-hp">❤️ 체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-line wq-stat-def">🛡️ 방어 +${(it.defBonus||0).toLocaleString()}</div>`}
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

  // v64: verbose shopClassBanner removed
  document.getElementById('shopCollectionPill').textContent = `수집 ${ownedCount}/${classItems.length}`;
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
      <div class="f-card-item rar-${it.rarity} px-2.5 pt-3 pb-3 text-left flex flex-col justify-between relative">
        ${it.tier === ((currentUser.unlocked_level || 1) * 2) ? `<span class="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 border border-amber-900 text-[9px] font-black shadow whitespace-nowrap z-10">⭐ Lv.${currentUser.unlocked_level || 1} 추천</span>` : ''}
        <div class="flex items-center justify-between gap-1 text-[10px]">
          <span class="font-black text-amber-900 whitespace-nowrap">${it.rarLabel}</span>
          ${(isOwned && !isEq) ? '<span class="px-1.5 py-0.5 rounded-full f-badge-parch text-[10px] font-black whitespace-nowrap">보유</span>' : ''}
        </div>
        <div class="h-[90px] flex items-center justify-center my-1 item-aura-${it.rarity}">
          <img src="${ITEM_IMGS[it.icon]}" alt="${it.name}" style="${itemImgStyle(it)}" class="w-[84px] h-[84px] object-contain drop-shadow" />
        </div>
        <div class="text-xs font-black text-amber-950 leading-snug line-clamp-2 min-h-[32px]">${it.name}</div>
        <div class="wq-stat-inline">
          ${it.slot==='weapon'
            ? `<div class="wq-stat-line wq-stat-atk">⚔️ 공격력 +${(it.atkBonus||10).toLocaleString()}</div>`
            : `<div class="wq-stat-line wq-stat-hp">❤️ 체력 +${(it.hpBonus||0).toLocaleString()}</div><div class="wq-stat-line wq-stat-def">🛡️ 방어 +${(it.defBonus||0).toLocaleString()}</div>`}
        </div>
        ${btnHtml}
      </div>
    `;
  }).join('');
}



// === js/audio.js ===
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
  Object.values(p).forEach(entry => {
    const arr = Array.isArray(entry) ? entry : [entry];
    arr.forEach(a => { try { a.pause(); a.src = ''; a.load(); } catch {} });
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
    let slots = _heroAudioPool[hc][effKey];
    if (!Array.isArray(slots)) {
      const a0 = new Audio(bank[effKey]); a0.preload = 'auto';
      const a1 = new Audio(bank[effKey]); a1.preload = 'auto';
      slots = [a0, a1];
      slots._idx = 0;
      _heroAudioPool[hc][effKey] = slots;
    }
    // Prefer a finished/paused slot so an active voice clip is NEVER abruptly cut off!
    let a = slots.find(el => el.paused || el.ended);
    if (!a) {
      slots._idx = (slots._idx + 1) % slots.length;
      a = slots[slots._idx];
      try { a.pause(); } catch {}
    }
    a.volume = Math.min(1, Math.max(0, vol));
    try { a.currentTime = 0; } catch {}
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




// === js/systems.js ===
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
  { id: 'ult_master', title: '궁극기 마스터', bonus: 100 },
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


// ==================== REWARDED AD ABSTRACTION (v24 Ch.10 Opt-in 3x Policy) ====================
window.WordChronicleAds = window.WordsQuestAds = (() => {
  const getInitialMode = () => {
    try {
      const qs = new URLSearchParams(window.location.search || '');
      if (qs.get('ad_mock') === '1') return 'MOCK';
    } catch {}
    return 'PLACEHOLDER';
  };

  const getLocalDateKey = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const getCap = () => {
    const c = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_DAILY_CAP) || 5);
    return isFinite(c) && c > 0 ? Math.round(c) : 5;
  };

  const getMult = () => {
    const m = Number((typeof COMBAT_FORMULAS !== 'undefined' && COMBAT_FORMULAS.REWARD_AD_MULT) || 3);
    return isFinite(m) && m >= 2 ? m : 3;
  };

  const storageKey = (userId) => `wq_reward_ad_daily_${userId || 'guest'}`;
  const _memDaily = {};

  const getDailyStatus = (userId) => {
    const today = getLocalDateKey();
    const cap = getCap();
    const k = storageKey(userId);
    let used = 0;
    try {
      const raw = localStorage.getItem(k);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.date === today) {
          used = Math.max(0, Math.min(cap, Number(parsed.used) || 0));
        }
      }
    } catch {
      const m = _memDaily[k];
      if (m && m.date === today) used = Math.max(0, Math.min(cap, Number(m.used) || 0));
    }
    return { date: today, used, remaining: Math.max(0, cap - used), cap };
  };

  const recordDailyUse = (userId) => {
    const st = getDailyStatus(userId);
    const nextUsed = Math.min(st.cap, st.used + 1);
    const k = storageKey(userId);
    _memDaily[k] = { date: st.date, used: nextUsed };
    try {
      localStorage.setItem(k, JSON.stringify({ date: st.date, used: nextUsed }));
    } catch {}
    return { date: st.date, used: nextUsed, remaining: Math.max(0, st.cap - nextUsed), cap: st.cap };
  };

  const api = {
    mode: getInitialMode(),
    getMult,
    getCap,
    getDailyStatus,
    recordDailyUse,
    showRewardedAd({ stageLv, baseGold, onReward, onDismiss, onError } = {}) {
      const mode = api.mode || 'PLACEHOLDER';
      if (mode === 'PLACEHOLDER') {
        if (typeof showToast === 'function') {
          showToast('구글 보상형 광고 연동 준비 중입니다.', 2200);
        }
        return;
      }
      if (mode === 'MOCK') {
        // Developer Mock Mode (?ad_mock=1): 2s countdown overlay with early-dismiss option
        const existing = document.getElementById('wqMockAdOverlay');
        if (existing) existing.remove();
        const ov = document.createElement('div');
        ov.id = 'wqMockAdOverlay';
        let sec = 2;
        ov.innerHTML = `
          <div class="wq-mock-ad-box space-y-3">
            <div class="text-[11px] font-black text-amber-400 tracking-wider uppercase">DEVELOPER MOCK AD (?ad_mock=1)</div>
            <div class="text-base font-black">🎬 보상형 광고 시뮬레이션</div>
            <div id="wqMockAdTimer" class="text-2xl font-black text-amber-300">${sec}초 후 보상 지급</div>
            <div class="text-xs text-amber-100/80">Lv.${stageLv || 1} 클리어 · 기본 +${(baseGold || 0).toLocaleString()}G</div>
            <button id="wqMockAdDismissBtn" type="button" class="mt-2 px-4 py-2 rounded-lg f-btn-crimson text-xs font-black">✕ 중도 닫기 (보상 미지급)</button>
          </div>
        `;
        document.body.appendChild(ov);
        let finished = false;
        const cleanup = () => {
          clearInterval(iv);
          if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
        };
        const dismissBtn = ov.querySelector('#wqMockAdDismissBtn');
        if (dismissBtn) {
          dismissBtn.onclick = () => {
            if (finished) return;
            finished = true;
            cleanup();
            if (typeof onDismiss === 'function') onDismiss();
          };
        }
        const iv = setInterval(() => {
          sec -= 1;
          const tEl = ov.querySelector('#wqMockAdTimer');
          if (sec > 0) {
            if (tEl) tEl.textContent = `${sec}초 후 보상 지급`;
          } else {
            if (finished) return;
            finished = true;
            cleanup();
            if (typeof onReward === 'function') onReward();
          }
        }, 1000);
        return;
      }
      if (mode === 'LIVE') {
        // TODO: Google H5 Games Ads (adBreak) 또는 AdMob WebView 브리지 연결 지점
        if (typeof onError === 'function') onError(new Error('LIVE_AD_SDK_NOT_BOUND'));
        return;
      }
      if (typeof onError === 'function') onError(new Error('UNKNOWN_AD_MODE'));
    }
  };
  return api;
})();

function showBattleResultModal(isVictory) {
  const b = battle;
  const modal = document.getElementById('battleResultModal');
  if (!modal || !b) return;
  const hpRatio = b.maxHp > 0 ? (b.hp / b.maxHp) : 0;
  const rank = isVictory ? calcBattleRank(b.hitsTaken || 0, b.correctCnt || 0, b.totalAnswers || 1, hpRatio) : 'B';
  const acc = b.totalAnswers > 0 ? Math.round((b.correctCnt / b.totalAnswers) * 100) : 0;
  document.getElementById('resRankBadge').textContent = isVictory ? rank : '💀';
  document.getElementById('resTitle').textContent = isVictory ? `${b.mode==='idiom' ? (b.st.shortLabel || b.st.id) : b.mode==='revenge' ? '오답 복수전' : getShortGradeLabel(b.st.lv)} 정복 완료!` : '도전 실패';
  document.getElementById('resSub').textContent = `${getCleanStageTitle(b.st.name)} · 보스 ${b.st.bossName || ''}`;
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

  // Configure Opt-in Rewarded Ad Slot (Victory Only!)
  const adSlot = document.getElementById('rewardAdSlot');
  const adBtn = document.getElementById('btn-reward-ad-claim');
  const adMain = document.getElementById('rewardAdMainTxt');
  const adSub = document.getElementById('rewardAdSubTxt');
  const adPrep = document.getElementById('rewardAdPrepBadge');
  if (adSlot && adBtn && window.WordsQuestAds) {
    const uid = (currentUser && (currentUser.id || currentUser.user_id || currentUser.email)) || 'guest';
    const baseGold = Math.max(isVictory ? (b.st.reward || 250) : 0, Math.round(b.earnedGold || 0));
    if (isVictory && (!b.earnedGold || b.earnedGold < baseGold)) { b.earnedGold = baseGold; document.getElementById('resGold').textContent = `+${baseGold.toLocaleString()}G`; }
    if (isVictory && baseGold > 0) {
      adSlot.classList.remove('hidden');
      const mult = window.WordsQuestAds.getMult();
      const totalGold = Math.round(baseGold * mult);
      const extraGold = Math.round(baseGold * Math.max(0, mult - 1));
      const renderAdBtnState = () => {
        const st = window.WordsQuestAds.getDailyStatus(uid);
        adBtn.classList.remove('claimed', 'exhausted');
        if (adPrep) adPrep.classList.toggle('hidden', window.WordsQuestAds.mode !== 'PLACEHOLDER' || !!b.rewardAdClaimed || st.remaining <= 0);
        if (b.rewardAdClaimed) {
          adBtn.disabled = true;
          adBtn.classList.add('claimed');
          if (adMain) adMain.innerHTML = `✓ ${mult}배 보상 수령 완료 (+${totalGold.toLocaleString()}G)`;
          if (adSub) adSub.textContent = `오늘 ${st.remaining}/${st.cap} 남음`;
        } else if (st.remaining <= 0) {
          adBtn.disabled = true;
          adBtn.classList.add('exhausted');
          if (adMain) adMain.textContent = `오늘의 광고 보상 완료 (0/${st.cap})`;
          if (adSub) adSub.textContent = '내일 자정(00:00) 초기화';
        } else {
          adBtn.disabled = false;
          if (adMain) adMain.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" class="inline-block mr-1 -mt-0.5 shrink-0" fill="#fef08a" stroke="#4a2c15" stroke-width="2.2"><path d="M3 18h18v2H3zM4 16L2 7l5 4 5-6 5 6 5-4-2 9z"/></svg><span>광고 보고 ${mult}배 받기 (+${totalGold.toLocaleString()}G)</span>`;
          if (adSub) adSub.textContent = `오늘 ${st.remaining}/${st.cap} 남음`;
        }
      };
      renderAdBtnState();
      adBtn.onclick = () => {
        if (b.rewardAdClaimed || b._rewardAdPending) return;
        const st = window.WordsQuestAds.getDailyStatus(uid);
        if (st.remaining <= 0) { renderAdBtnState(); return; }
        b._rewardAdPending = true;
        window.WordsQuestAds.showRewardedAd({
          stageLv: b.st.lv,
          baseGold,
          onReward: () => {
            b._rewardAdPending = false;
            if (b.rewardAdClaimed) return;
            b.rewardAdClaimed = true;
            window.WordsQuestAds.recordDailyUse(uid);
            b.earnedGold = (b.earnedGold || 0) + extraGold;
            if (currentUser) currentUser.gold = (currentUser.gold || 0) + extraGold;
            document.getElementById('resGold').textContent = `+${b.earnedGold.toLocaleString()}G (${mult}배!)`;
            updateHUD();
            saveCurrentUser(`reward_ad_${mult}x`);
            if (typeof showToast === 'function') {
              showToast(`🎉 ${mult}배 보상 수령 완료! 총 +${totalGold.toLocaleString()}G 획득!`, 2400);
            }
            renderAdBtnState();
          },
          onDismiss: () => {
            b._rewardAdPending = false;
            if (typeof showToast === 'function') {
              showToast('광고를 끝까지 시청해야 보상이 지급됩니다.', 2000);
            }
          },
          onError: () => {
            b._rewardAdPending = false;
            if (typeof showToast === 'function') {
              showToast('광고를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 2000);
            }
          }
        });
        if (window.WordsQuestAds.mode === 'PLACEHOLDER') {
          b._rewardAdPending = false;
        }
      };
    } else {
      adSlot.classList.add('hidden');
      adBtn.onclick = null;
    }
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
  const idiomCleared = new Set(currentUser.cleared_idioms || []);
  const IDIOM_CODEX_SAMPLES = {
    ID4:  ['look for', '찾다'],
    ID5:  ['give up', '포기하다'],
    ID6:  ['take care of', '돌보다'],
    ID7:  ['be proud of', '~을 자랑스러워하다'],
    ID8:  ['depend on', '~에 의존하다'],
    ID9:  ['in spite of', '~에도 불구하고'],
    ID10: ['come up with', '~을 떠올리다'],
    ID11: ['take into account', '~을 고려하다'],
    ID12: ['be attributed to', '~의 덕분[탓]으로 돌리다']
  };
  const entries = [
    ...STAGES.map(st => ({
      tag: `Lv.${st.lv} 보스`,
      name: st.bossName,
      monKey: st.boss,
      unlocked: cleared.has(st.lv),
      unlockHint: `Lv.${st.lv} 정복 시 해금`,
      sampleWord: (VOCAB[String(st.lv)] || [['apple','사과']])[0]
    })),
    ...IDIOM_STAGES.map(st => ({
      tag: `${st.shortLabel} 보스`,
      name: st.bossName,
      monKey: st.boss,
      unlocked: idiomCleared.has(st.id),
      unlockHint: `${st.shortLabel} 정복 시 해금`,
      sampleWord: IDIOM_CODEX_SAMPLES[st.id] || ['look for', '찾다']
    }))
  ];
  grid.innerHTML = entries.map(en => {
    const imgSrc = MONS_SRC[en.monKey] || MONS_SRC.slime;
    return `
      <div class="fantasy-card parchment-safe rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5">
        <div class="text-[10px] font-black text-amber-800">${en.tag}</div>
        <img src="${imgSrc}" alt="${en.name}" class="w-[74px] h-[74px] object-contain ${en.unlocked ? '' : 'brightness-0 opacity-40'}" />
        <div class="text-xs font-black text-amber-950">${en.unlocked ? en.name : '??? (미해금)'}</div>
        ${en.unlocked
          ? `<button type="button" data-speak="${en.sampleWord[0]}" class="codex-speak-btn w-full py-1 f-btn-sky text-[10px] font-black">${en.sampleWord[0]} · ${en.sampleWord[1]}</button>`
          : `<div class="text-[10px] font-bold text-stone-600">${en.unlockHint}</div>`}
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



/* === game-battle.js === */
// === RC13 Battle Helpers: Hero Lock, Dynamic Scale & Boss Top HP Bar ===
const SMALL_MONSTERS = new Set(['slime', 'king_slime', 'mushroom_imp', 'hornet_wasp', 'crystal_bat', 'scarab_beetle', 'fire_imp', 'lava_salamander', 'void_stalker']);
const MON_VIS_RATIO = {
  dragon: 1.0, goblin: 1.0, golem: 1.0, slime: 0.88, king_slime: 0.871,
  forest_wolf: 0.65, boar_warrior: 0.704, scarab_beetle: 0.579,
  lava_salamander: 0.438, void_stalker: 0.458, astral_behemoth: 0.662, infernal_cerberus: 0.70
};
const MON_BOTTOM_PAD = {
  dragon: 0.0, goblin: 0.0, golem: 0.0,
  forest_wolf: 0.142, slime: 0.058, king_slime: 0.058
};

function getBattleHeroClass() {
  if (typeof battle !== 'undefined' && battle && battle.heroClass && HERO_META[battle.heroClass]) {
    return battle.heroClass;
  }
  return getActiveHeroClass();
}

function getHeroDrawSize(hc, H) {
  // Knight & Ranger visual height = 52% of battleH (50~54%); Mage (w/ tall hat) = 57% of battleH (56~58%)
  if (hc === 'mage') return Math.round((H * 0.57) / 0.754);
  return Math.round((H * 0.52) / 0.75);
}

function getMonsterDrawSize(monKey, isBossUnit, isDoubleUnit, H) {
  const visRatio = MON_VIS_RATIO[monKey] || 0.88;
  let targetFrac;
  if (isBossUnit) {
    targetFrac = (monKey === 'dragon' || monKey === 'seraphim_guardian' || monKey === 'abyssal_sovereign') ? 0.85 : 0.82;
  } else if (isDoubleUnit) {
    targetFrac = SMALL_MONSTERS.has(monKey) ? 0.34 : 0.42;
  } else {
    targetFrac = SMALL_MONSTERS.has(monKey) ? 0.345 : 0.47;
  }
  return Math.round((H * targetFrac) / visRatio);
}

function getTargetHitX(b, W, H) {
  if (!b) return Math.round(W * 0.74);
  const monKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
  const sz = getMonsterDrawSize(monKey, !!b.isBoss, !!b.isDouble, H);
  if (b.isBoss) {
    return Math.round(Math.min(b.enemyX - sz * 0.14, W * 0.74));
  }
  return Math.round(b.enemyX - sz * 0.06);
}

function updateBossTopHpBar(b) {
  const wrap = document.getElementById('bossTopHpBar');
  if (!wrap) return;
  const show = !!(b && b.isBoss && !b.enemyDeath && b.enemies && b.enemies[0]);
  wrap.classList.toggle('hidden', !show);
  if (!show) return;
  const unit = b.enemies[0];
  const cur = Math.max(0, Math.round(unit.currentHp));
  const max = Math.max(1, Math.round(unit.maxHp));
  const wHp = Math.max(cur, Math.round(unit.whiteHp != null ? unit.whiteHp : cur));
  const nameEl = document.getElementById('bossTopName');
  const valEl = document.getElementById('bossTopVal');
  const fillEl = document.getElementById('bossTopFill');
  const whiteEl = document.getElementById('bossTopWhite');
  if (nameEl) nameEl.textContent = '👑 ' + (b.st.bossName || 'BOSS');
  if (valEl) valEl.textContent = `${cur.toLocaleString()} / ${max.toLocaleString()}`;
  if (fillEl) fillEl.style.width = `${Math.max(0, Math.min(100, (cur / max) * 100))}%`;
  if (whiteEl) whiteEl.style.width = `${Math.max(0, Math.min(100, (wHp / max) * 100))}%`;
}

// === js/battle-engine.js ===
// 웨이브 진행·영단어 문제 출제·전투 판정·스테이지 클리어
function startStage(lv) {
  const st = STAGES.find(s => s.lv === lv);
  const pool = shuffle(VOCAB[String(lv)] || VOCAB['1']);
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'normal',
    heroClass: _lockedHc,
    st,
    pool,
    wordIdx: 0,
    wave: 1,
    maxWaves: 6, // waves 1-5 normal/double + potion, wave 6 boss
    playerStats: getCurrentHeroStats(lv),
    hp: getCurrentHeroStats(lv).maxHp,
    maxHp: getCurrentHeroStats(lv).maxHp,
    ult: 0,
    bossHp: st.bossHp || 250,
    bossMaxHp: st.bossHp || 250,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 600,
    enemyShake: 0,
    phase: 'approach', // approach | fight | resolving | end
    timer: st.time,
    maxTimer: st.time,
    isDouble: false,
    isBoss: false,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  (st.monPool || []).forEach(mk => ensureMonLoaded(mk));
  showView('battle');
  startStageBGM(lv);
  setupWave();
  startGameLoopIfNeeded();
}

function setupWave() {
  const b = battle;
  if (typeof updateHUD === 'function') updateHUD();
  b.isBoss = (b.mode === 'revenge') ? true : (b.wave === b.maxWaves);
  b.isDouble = (b.mode === 'normal' && !b.isBoss && (b.wave === 3 || b.wave === 5));
  b.hasPotion = (b.wave === 4);
  b.heroAnim = (b.wave === 1 || b.wave === 4) ? 'walk' : 'run';
  b.heroFrame = 0;
  b.heroAccum = 0;
  b.vfx = null;
  b.enemyX = 880;
  b.baseHeroX = 245;
  b.targetEnemyX = b.isBoss ? 560 : 575;
  b.enemyDeath = null;
  b.meleeDash = null;
  b.potionFly = null;
  b.healGlow = 0;
  b.heroX = b.baseHeroX;
  b.phase = 'approach';
  b.playerStats = getCurrentHeroStats(b.st.lv);
  if (b.isBoss) {
    const bhp = b.st.bossHp || 250;
    b.bossHp = bhp;
    b.bossMaxHp = bhp;
    b.enemies = [{ currentHp: bhp, maxHp: bhp, whiteHp: bhp }];
  } else if (b.isDouble) {
    const dhp = b.st.doubleMobEachHp || Math.round((b.st.normalMobHp || 50) * 0.9);
    b.enemies = [
      { currentHp: dhp, maxHp: dhp, whiteHp: dhp },
      { currentHp: dhp, maxHp: dhp, whiteHp: dhp }
    ];
  } else {
    const mhp = b.st.normalMobHp || 50;
    b.enemies = [{ currentHp: mhp, maxHp: mhp, whiteHp: mhp }];
  }
  clearWrongFeedbackBar();
  const cg = document.getElementById('choicesGrid');
  if (cg) cg.classList.remove('quiz-clearing');
  const bcm = document.getElementById('bossClearedMsg');
  if (bcm) bcm.classList.add('hidden');
  const _shortGrade = b.mode === 'idiom' ? (b.st.shortLabel || b.st.id) : b.mode === 'revenge' ? '복수전' : b.st.name.split('·')[0].trim().replace('초등 ', '초').replace('중학교 ', '중').replace('중등 ', '중').replace('고등 ', '고').replace('학년', '');
  document.getElementById('battleLevelTag').textContent = b.mode === 'idiom' ? `${_shortGrade}` : b.mode === 'revenge' ? '⚔️복수전' : getShortGradeLabel(b.st.lv);
  document.getElementById('battleWaveText').innerHTML = b.isBoss ? '👑 BOSS' : `W${b.wave}/${b.maxWaves - 1}`;
  const _bhw = document.getElementById('bossHpWrap'); if (_bhw) _bhw.classList.toggle('hidden', !b.isBoss);
  updateBattleHUD();
  buildQuestion();
}

function buildQuestion() {
  const b = battle;
  const pool = b.pool;
  const pick = () => {
    if (b.wordIdx >= pool.length) {
      let reshuffled = shuffle(pool);
      if (reshuffled.length > 1 && reshuffled[0][0] === b.lastWord) {
        [reshuffled[0], reshuffled[1]] = [reshuffled[1], reshuffled[0]];
      }
      b.pool = reshuffled;
      b.wordIdx = 0;
    }
    const w = b.pool[b.wordIdx++];
    b.lastWord = w[0];
    return w;
  };
  if (b.isDouble) {
    const w1 = pick();
    let w2 = pick();
    let guard = 0;
    while (w2[0] === w1[0] && guard++ < 10) w2 = pick();
    const others = shuffle(pool.filter(x => x[0] !== w1[0] && x[0] !== w2[0]));
    const d0 = (others[0] || ['sun'])[0], d1 = (others[1] || ['cup'])[0], d2 = (others[2] || ['dog'])[0], d3 = (others[3] || ['pen'])[0];
    const correctTxt = `${w1[0]} + ${w2[0]}`;
    const candSet = new Set([correctTxt]);
    const rawOpts = [{ text: correctTxt, ok: true }];
    for (const c of [`${w1[0]} + ${d0}`, `${d1} + ${w2[0]}`, `${d2} + ${d3}`, `${d0} + ${d2}`, `${d1} + ${d3}`]) {
      if (rawOpts.length >= 4) break;
      if (!candSet.has(c)) { candSet.add(c); rawOpts.push({ text: c, ok: false }); }
    }
    const opts = shuffle(rawOpts);
    const k1 = w1[1].split('/')[0].trim(), k2 = w2[1].split('/')[0].trim();
    b.currentQ = { prompt: `${k1} + ${k2}`, promptParts: [k1, k2], speak: `${w1[0]}, ${w2[0]}`, opts, word: w1[0], meaning: k1, word2: w2[0], meaning2: k2 };
    b.maxTimer = b.st.doubleTime || (b.st.time + 5);
  } else {
    const w = pick();
    const isIdiomQ = (b.mode === 'idiom') || (b.mode === 'revenge' && (w[2] === 'idiom' || (w[0] || '').includes(' ')));
    let dSource = pool;
    if (b.mode === 'revenge') {
      if (isIdiomQ) {
        dSource = [].concat(IDIOMS.I1 || [], IDIOMS.I2 || [], IDIOMS.I3 || [], IDIOMS.I4 || []);
      } else {
        const lvKey = String(Math.max(1, Math.min(12, b.st.lv || 1)));
        dSource = (VOCAB[lvKey] || VOCAB['1'] || []).filter(x => !x[0].includes(' '));
      }
    }
    const firstChar = (w[0] || '').trim().toLowerCase().charAt(0);
    const cands = shuffle(dSource.filter(x => x[0] !== w[0] && (isIdiomQ ? true : !x[0].includes(' '))));
    // Ensure distractors do NOT all share the same first letter as the answer!
    const diffStart = cands.filter(x => (x[0] || '').trim().toLowerCase().charAt(0) !== firstChar);
    const distractors = [];
    const usedTxt = new Set([w[0]]);
    for (const d of (diffStart.length >= 3 ? diffStart : cands)) {
      if (distractors.length >= 3) break;
      if (!usedTxt.has(d[0])) { usedTxt.add(d[0]); distractors.push(d); }
    }
    for (const d of cands) {
      if (distractors.length >= 3) break;
      if (!usedTxt.has(d[0])) { usedTxt.add(d[0]); distractors.push(d); }
    }
    const opts = shuffle([
      { text: w[0], ok: true },
      ...distractors.map(d => ({ text: d[0], ok: false }))
    ]);
    b.currentQ = { prompt: w[1], speak: w[0], opts, word: w[0], meaning: w[1], qType: isIdiomQ ? 'idiom' : 'word' };
    if (b.isBoss) {
      b.maxTimer = b.st.bossTime || 60;
      if (!b.bossTimerStarted) {
        b.timer = b.maxTimer;
        b.bossTimerStarted = true;
      }
    } else {
      b.maxTimer = b.st.time;
      b.timer = b.maxTimer;
    }
  }
  if (b.isDouble) b.timer = b.maxTimer;
  b.qStartTime = Date.now();

  document.getElementById('battleBanner').classList.add('hidden');
  /* v50: enemyTypeBadge removed */
  const qpEl = document.getElementById('questionPrompt');
  if (b.currentQ.promptParts) {
    qpEl.innerHTML = `<span class="wq-double-word">${b.currentQ.promptParts[0]}</span><span class="wq-double-plus">+</span><span class="wq-double-word">${b.currentQ.promptParts[1]}</span>`;
  } else {
    qpEl.textContent = b.currentQ.prompt;
  }
  clearWrongFeedbackBar();
  const cgEl = document.getElementById('choicesGrid');
  cgEl.classList.remove('quiz-clearing');
  cgEl.classList.add('choices-vertical');
  const bcmEl = document.getElementById('bossClearedMsg');
  if (bcmEl) bcmEl.classList.add('hidden');
  cgEl.innerHTML = b.currentQ.opts.map((o, idx) => {
    const len = (o.text || '').length;
    const lenCls = len >= 20 ? ' choice-text-long' : len >= 13 ? ' choice-text-mid' : '';
    return `<button data-idx="${idx}" class="choice-btn f-btn-sky font-black transition${lenCls}">${o.text}</button>`;
  }).join('');
}

function updateBattleHUD() {
  const b = battle;
  if (!b) return;
  const hpWrap = document.getElementById('playerHpWrap');
  const hpFill = document.getElementById('playerHpFill');
  const hpTxt = document.getElementById('playerHpText');
  if (hpFill && hpTxt) {
    const curHp = Math.max(0, Math.round(b.hp));
    const maxHp = Math.max(1, Math.round(b.maxHp));
    const ratio = curHp / maxHp;
    hpFill.style.width = `${Math.max(0, Math.min(100, ratio * 100))}%`;
    hpFill.className = 'player-hp-fill ' + (ratio > 0.5 ? 'hp-high' : ratio >= 0.25 ? 'hp-mid' : 'hp-low');
    if (hpWrap) hpWrap.classList.toggle('hp-danger', ratio < 0.25 && curHp > 0);
    hpTxt.textContent = `${curHp.toLocaleString()} / ${maxHp.toLocaleString()}`;
  }
  // v64: Genshin (Skirk) Style Character Ultimate Emblem + Liquid Energy Fill (0% / 50% / 100%, ZERO text!)
  const wfBar = document.getElementById('wrongFeedbackBar');
  const showingWrong = wfBar && !wfBar.classList.contains('hidden');
  const tBar = document.getElementById('thumbActionBar');
  if (tBar) tBar.classList.toggle('hidden', !showingWrong);

  const cBtn = document.getElementById('btn-ult-charge');
  const skImg = document.getElementById('ultSkillIcon');
  updateBossTopHpBar(b);
  if (cBtn) {
    const hc = getBattleHeroClass();
    const skSrc = (window.UI_PACK && window.UI_PACK[`ult_skill_${hc}.png`]) || `./assets/ui/ult_skill_${hc}.png?v=rc13`;
    if (skImg && skImg.dataset.hero !== hc) { skImg.src = skSrc; skImg.dataset.hero = hc; }

    const ch = Math.max(0, Math.min(2, b.ult || 0));
    const pct = Math.round((ch / 2) * 100);
    const isReady = ch >= 2;
    cBtn.dataset.hero = hc;
    cBtn.dataset.charge = String(ch);
    cBtn.dataset.pct = String(pct);
    cBtn.classList.toggle('is-ready', isReady);
    cBtn.disabled = !isReady || b.phase !== 'fight';
  }
}

function showBattleBanner(txt, ms = 1100) {
  const el = document.getElementById('battleBanner');
  el.textContent = txt;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), ms);
}

function getHeroAnimFps(hMeta, anim) {
  return (hMeta.animFps && hMeta.animFps[anim]) || hMeta.fps || 10;
}

const ONE_SHOT_ANIMS = new Set(['attack1', 'attack2', 'ultimate', 'hurt', 'death', 'victory', 'heal']);

function triggerHeroAction(anim, isUlt = false) {
  const b = battle;
  b.phase = 'resolving';
  const activeHc = getBattleHeroClass();
  const hMeta = HERO_META[activeHc] || HERO_META.knight;
  const frames = (hMeta.frames && hMeta.frames[anim]) || 8;
  const fps = getHeroAnimFps(hMeta, anim);
  const strikeMs = Math.round((frames / fps) * 1000);

  const spawnEnemyDeath = (isBossKill, labelText) => {
    const cnt = isBossKill ? 42 : 24;
    const parts = [];
    const palette = isBossKill ? ['#facc15', '#fb7185', '#f97316', '#ffffff'] : ['#facc15', '#34d399', '#fb923c', '#ffffff'];
    for (let i = 0; i < cnt; i++) {
      const ang = (Math.PI * 2 * i) / cnt + (Math.random() - 0.5) * 0.4;
      const spd = (isBossKill ? 120 : 85) + Math.random() * (isBossKill ? 210 : 140);
      parts.push({
        x: b.enemyX + (Math.random() - 0.5) * (isBossKill ? 90 : 45),
        y: 384 - (isBossKill ? 150 : 90) + (Math.random() - 0.5) * 50,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 90,
        r: (isBossKill ? 5 : 3.5) + Math.random() * 5,
        col: palette[i % palette.length]
      });
    }
    b.enemyDeath = {
      t: 0,
      dur: isBossKill ? 1.35 : 0.95,
      isBoss: isBossKill,
      label: labelText,
      particles: parts
    };
    playTone(isBossKill ? 220 : 300, 0.28, 'sawtooth');
  };

  const finishDamageResolution = (dmg, isCritHit = false, isUltHit = false) => {
    if (!battle) return;
    b.vfx = null;
    const _blk = b._lastDefBlocked || 0;
    const _defNote = _blk > 0 ? ` (적 방어 -${_blk})` : '';
    const dmgLabel = isUltHit ? `-${dmg.toLocaleString()} 궁극기!${_defNote}` : isCritHit ? `-${dmg.toLocaleString()} CRIT!${_defNote}` : `-${dmg.toLocaleString()}${_defNote}`;
    const dmgColor = isUltHit ? '#facc15' : isCritHit ? '#fb923c' : '#ffffff';
    const _cW = gCanvas ? (gCanvas.width || 530) : 530;
    const _cH = gCanvas ? (gCanvas.height || 440) : 440;
    const _gY = Math.round(_cH * 0.90);
    const _hitX = getTargetHitX(b, _cW, _cH);
    const _hitY = b.isBoss ? Math.round(_gY - _cH * 0.48) : Math.round(_gY - _cH * 0.42);
    spawnFloatingText(dmgLabel, _hitX, _hitY, dmgColor);

    // Apply damage to individual enemies
    if (Array.isArray(b.enemies) && b.enemies.length) {
      b.enemies.forEach(en => {
        if (en.currentHp > 0) en.currentHp = Math.max(0, en.currentHp - dmg);
      });
    }

    if (b.isBoss) {
      b.bossHp = b.enemies[0] ? b.enemies[0].currentHp : Math.max(0, b.bossHp - dmg);
      // Boss hit bonus time (+2s) to prevent unfair timeout with lower-tier weapon!
      const bonusSec = COMBAT_FORMULAS.BOSS_HIT_BONUS_SEC || 2;
      b.timer = Math.min(b.maxTimer, b.timer + bonusSec);
      spawnFloatingText(`+${bonusSec}s`, Math.min(_hitX + 32, _cW - 44), Math.max(76, _hitY - 34), '#38bdf8');
      updateBattleHUD();
      if (b.bossHp <= 0) {
        const cg = document.getElementById('choicesGrid');
        if (cg) {
          cg.classList.add('quiz-clearing');
          cg.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
        }
        const bcm = document.getElementById('bossClearedMsg');
        if (bcm) bcm.classList.remove('hidden');
        spawnEnemyDeath(true, '👑 BOSS SLAIN!');
        setTimeout(() => { if (battle) stageClear(); }, 1050);
      } else {
      // hit recoil already triggered on actual impact frame
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, 580);
      }
    } else {
      const anyAlive = (b.enemies || []).some(en => en.currentHp > 0);
      if (anyAlive) {
        // Multi-hit survival loop: enemy survives with remaining HP -> new quiz in 0.6s!
      // hit recoil already triggered on actual impact frame
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        updateBattleHUD();
        setTimeout(() => {
          if (!battle) return;
          b.phase = 'fight';
          buildQuestion();
          updateBattleHUD();
        }, 600);
        return;
      }
      const g = calcMonsterGold(b.st.lv, b.isDouble, isUltHit, b.isFever, b.lastWasCritical);
      b.earnedGold += g;
      currentUser.gold += g;
      saveCurrentUser();
      updateHUD();
      spawnEnemyDeath(false, b.isDouble ? `⚔️ DOUBLE KILL! +${g}G` : `💥 DEFEAT! +${g}G`);
      setTimeout(() => {
        if (!battle) return;
        if (b.hasPotion) {
          b.potionFly = { t: 0, dur: 0.52, startX: b.enemyX + 75, startY: 404 - 72, absorbed: false, trail: [] };
          playTone(620, 0.14, 'sine');
          setTimeout(() => {
            if (!battle) return;
            b.potionFly = null;
            b.hasPotion = false;
            if (b.hp < b.maxHp) {
              const healAmt = Math.max(1, Math.round(b.maxHp * (COMBAT_FORMULAS.POTION_HEAL_RATIO || 0.35)));
              b.hp = Math.min(b.maxHp, b.hp + healAmt);
              showBattleBanner(`❤️ 루비 물약! +${healAmt.toLocaleString()} HP 회복!`, 950);
              spawnFloatingText(`+${healAmt.toLocaleString()} HP HEAL!`, b.heroX, 235, '#34d399');
            } else {
              const bonusG = COMBAT_FORMULAS.FULL_HP_POTION_BONUS_G || 50;
              b.earnedGold += bonusG;
              currentUser.gold += bonusG;
              saveCurrentUser();
              updateHUD();
              showBattleBanner(`❤️ 풀피 보너스! +${bonusG}G 획득!`, 950);
              spawnFloatingText(`FULL HP! +${bonusG}G`, b.heroX, 235, '#facc15');
            }
            b.heroAnim = 'heal';
            b.heroFrame = 0;
            b.heroAccum = 0;
            b.healGlow = 0.75;
            updateBattleHUD();
            playTone(880, 0.2, 'triangle');
            b.wave++;
            setTimeout(() => { if (battle) setupWave(); }, 750);
          }, 540);
        } else {
          b.wave++;
          setupWave();
        }
      }, 700);
    }
  };

  if (anim === 'attack1' || anim === 'attack2' || anim === 'ultimate') {
    const _stats = b.playerStats || getCurrentHeroStats(b.st.lv);
    const _isCritHit = !isUlt && !!b.lastWasCritical;
    const _dmgInfo = calcPlayerDamageAgainstTarget(_stats, b.st, !!b.isBoss, _isCritHit, isUlt, !!b.isFever);
    const dmg = _dmgInfo.finalPlayerDmg;
    b._lastDefBlocked = _dmgInfo.defBlocked;

    if (activeHc === 'knight') {
      // KNIGHT MELEE DASH-STRIKE-RETURN (Swings EXACTLY ONCE right at synced torso Hit Anchor!)
      const _kW = gCanvas ? (gCanvas.width || 530) : 530;
      const _kH = gCanvas ? (gCanvas.height || 440) : 440;
      const _kDs = getHeroDrawSize('knight', _kH);
      const targetX = Math.max(b.baseHeroX + 40, getTargetHitX(b, _kW, _kH) - Math.round(_kDs * 0.30));
      b.heroAnim = 'run';
      b.heroFrame = 0;
      b.heroAccum = 0;
      b.meleeDash = {
        stage: 'dashIn',
        t: 0,
        dashInDur: 0.22,
        strikeDur: strikeMs / 1000,
        dashBackDur: 0.24,
        startX: b.baseHeroX,
        targetX: targetX,
        strikeAnim: anim,
        isUlt: isUlt,
        hitDone: false,
        onDone: () => finishDamageResolution(dmg, _isCritHit, isUlt)
      };
      return;
    }

    // ARCHER & MAGE (Ranged: Play attack/ultimate EXACTLY ONCE, then return to idle)
    b.heroAnim = anim;
    b.heroFrame = 0;
    b.heroAccum = 0;
    playHeroAudio(activeHc, isUlt ? 'v_ultimate' : 'v_attack', 0.9);
    playHeroAudio(activeHc, isUlt ? 's_ultimate' : 's_attack', 0.85);
    if (activeHc === 'archer' || activeHc === 'mage') {
      const vType = isUlt ? 'ultimate' : 'normal';
      const vFrames = (hMeta.vfxFrames && hMeta.vfxFrames[vType]) || (isUlt ? 16 : 12);
      b.vfx = {
        hero: activeHc,
        type: vType,
        elapsed: 0,
        delay: activeHc === 'mage' ? (isUlt ? 0.35 : 0.22) : (isUlt ? 0.42 : 0.24),
        fps: activeHc === 'mage' ? (isUlt ? 20 : 14) : (isUlt ? 18 : 16),
        frames: vFrames,
        hitTriggered: false
      };
    } else {
      b.enemyShake = 1.0;
    }
    // Return hero to idle right after single animation finishes so it NEVER loops!
    setTimeout(() => {
      if (battle && battle.heroAnim === anim) {
        battle.heroAnim = 'idle';
        battle.heroFrame = 0;
        battle.heroAccum = 0;
      }
    }, strikeMs);

    const totalMs = (isUlt && (activeHc === 'archer' || activeHc === 'mage')) ? Math.max(strikeMs, 1480) : (strikeMs + 140);
    setTimeout(() => finishDamageResolution(dmg, _isCritHit, isUlt), totalMs);
  } else if (anim === 'hurt') {
    const _mKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const _isRangedMon = ['sphinx','dragon','lich','hydra','emperor'].includes(_mKey);
    b.enemyAttack = {
      t: 0,
      dur: 0.68,
      monKey: _mKey,
      startX: b.enemyX,
      targetX: (b.heroX || 215) + 95,
      isRanged: _isRangedMon,
      impactDone: false
    };
    playMonsterAttackSfx(_mKey);
    setTimeout(() => {
      if (!battle) return;
      b.heroAnim = 'hurt';
      b.heroFrame = 0;
      b.heroAccum = 0;
      b.heroHurtRecoil = 1.0;
      playHeroAudio(activeHc, 'v_hit', 0.9);
    }, 230);
    const _pStats = b.playerStats || getCurrentHeroStats(b.st.lv);
    const _rawAtk = b.isBoss ? (b.st.bossRawAtk || 45) : (b.st.mobRawAtk || 35);
    const _dmgInfo = calcEnemyCounterDamage(_rawAtk, _pStats.mitigation);
    b.hp = Math.max(0, b.hp - _dmgInfo.actual);
    b.noDamage = false;
    b.hitsTaken = (b.hitsTaken || 0) + 1;
    b.combo = 0;
    b.isFever = false;
    b.totalAnswers = (b.totalAnswers || 0) + 1;
    const _hitTxt = _dmgInfo.blocked > 0
      ? `-${_dmgInfo.actual.toLocaleString()} HP (방어 -${_dmgInfo.blocked.toLocaleString()})`
      : `-${_dmgInfo.actual.toLocaleString()} HP`;
    spawnFloatingText(_hitTxt, b.heroX, 232, '#fb7185');
    if (b.currentQ) {
      recordWrongWord(b.currentQ.word, b.currentQ.meaning || b.currentQ.prompt, b.st.lv);
      if (b.currentQ.word2) recordWrongWord(b.currentQ.word2, b.currentQ.meaning2 || '', b.st.lv);
      showWrongReviewToast(b.currentQ.word2 ? `${b.currentQ.word} + ${b.currentQ.word2}` : b.currentQ.word, b.currentQ.prompt, b.currentQ.speak);
    }
    updateBattleHUD();
    // [Item 7] If fatal hit (HP <= 0), immediately fade out & lock quiz choices so stale answer is NEVER left exposed!
    if (b.hp <= 0) {
      const cg = document.getElementById('choicesGrid');
      if (cg) {
        cg.classList.add('quiz-clearing');
        cg.querySelectorAll('button').forEach(btn => { btn.disabled = true; });
      }
    }
    setTimeout(() => {
      if (!battle) return;
      if (b.hp <= 0) {
        b.heroAnim = 'death';
        b.heroFrame = 0;
        playHeroAudio(activeHc, 'v_death', 0.95);
        b.heroAccum = 0;
        b.phase = 'end';
        showBattleBanner('💀 도전 실패! 다시 도전해 보세요', 1800);
        const dFrames = (hMeta.frames && hMeta.frames.death) || 10;
        const dMs = Math.max(1400, Math.round((dFrames / getHeroAnimFps(hMeta, 'death')) * 1000) + 400);
        setTimeout(() => { stopStageBGM(); if (battle) showBattleResultModal(false); }, dMs);
      } else {
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        b.heroAccum = 0;
        b.phase = 'fight';
        buildQuestion();
        if (b.timer <= 0.05) b.timer = b.isBoss ? (b.st.time || 15) : b.maxTimer;
        updateBattleHUD();
      }
    }, Math.max(strikeMs + 120, 1200));
  }
}

function stageClear() {
  const b = battle;
  if (!b || !currentUser) return;
  b.phase = 'end';
  b.heroAnim = 'victory';
  b.heroFrame = 0;
  const bonus = b.mode === 'idiom' ? Math.round((b.st.reward || 650) * 1.5) : b.mode === 'revenge' ? 200 : b.st.reward;
  b.earnedGold = (b.earnedGold || 0) + bonus;
  currentUser.gold += bonus;
  if (b.mode === 'normal') {
    if (!currentUser.cleared_levels.includes(b.st.lv)) currentUser.cleared_levels.push(b.st.lv);
    if (currentUser.unlocked_level <= b.st.lv && b.st.lv < 12) currentUser.unlocked_level = b.st.lv + 1;
  } else if (b.mode === 'idiom' && b.st && b.st.id) {
    if (!Array.isArray(currentUser.cleared_idioms)) currentUser.cleared_idioms = [];
    if (!currentUser.cleared_idioms.includes(b.st.id)) currentUser.cleared_idioms.push(b.st.id);
  }
  if (b.noDamage) unlockAchievement('no_damage');
  saveCurrentUser('stage_clear:Lv' + b.st.lv);
  updateHUD();
  stopStageBGM();
  playHeroAudio(getBattleHeroClass(), 'v_victory', 0.95);
  showBattleBanner(`🏆 스테이지 클리어! +${bonus}G 획득`, 1800);
  setTimeout(() => {
    if (battle) showBattleResultModal(true);
  }, 1100);
}

// 30FPS Canvas Loop
const gCanvas = document.getElementById('gameCanvas');
const gCtx = gCanvas.getContext('2d');


// === js/battle-renderer.js ===
// 30FPS 캔버스 전투 렌더러 (동적 여백·몬스터 공격 모션·2D 그리드 영웅)

function gameLoop(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;

  if (battle) {
    const b = battle;
    const H = 440;
    const _cRect = gCanvas.getBoundingClientRect();
    if (_cRect.width > 40 && _cRect.height > 40) {
      const targetW = Math.max(440, Math.min(1100, Math.round(H * (_cRect.width / _cRect.height))));
      if (Math.abs(gCanvas.width - targetW) > 2) gCanvas.width = targetW;
      if (gCanvas.height !== H) gCanvas.height = H;
    }
    const W = gCanvas.width;
    const groundY = Math.round(H * 0.90); // 10% above bottom (spec: 8~12%)
    const _visW = W;
    const _visLeft = 0;
    const _visRight = W;
    const activeHc = getBattleHeroClass();
    const monKeyTop = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const _dynMobSz = getMonsterDrawSize(monKeyTop, false, false, H);
    const _dynDoubleSz = getMonsterDrawSize(monKeyTop, false, true, H);
    const _dynBossSz = getMonsterDrawSize(monKeyTop, true, false, H);
    // Hero X: 18~20% (19%) in Boss battle, 20~24% (22%) in Normal battle
    b.baseHeroX = Math.round(W * (b.isBoss ? 0.19 : 0.22));
    const _d1X = Math.round(W * 0.67);
    const _d2X = Math.round(W * 0.82);
    b.doubleX1 = _d1X;
    b.doubleX2 = _d2X;
    // Normal mob X: 74~78% (76%); Boss X: 82% allowing natural right-edge wing/tail bleed while keeping face & torso inside!
    b.targetEnemyX = b.isBoss
      ? Math.round(W * 0.82)
      : b.isDouble
        ? Math.round((_d1X + _d2X) / 2)
        : b.hasPotion
          ? Math.round(W * 0.74)
          : Math.round(W * 0.76);
    if (b.phase !== 'approach') b.enemyX = b.targetEnemyX;
    // Per-hero sprite frame ticker (Knight 30fps / Archer 10fps / Mage 9fps)
    const hMeta = HERO_META[activeHc];
    const maxF = (hMeta.frames && hMeta.frames[b.heroAnim]) || 4;
    const animFps = getHeroAnimFps(hMeta, b.heroAnim);
    b.heroAccum += dt * animFps;
    if (b.heroAccum >= 1) {
      const step = Math.floor(b.heroAccum);
      b.heroAccum -= step;
      if (ONE_SHOT_ANIMS.has(b.heroAnim)) {
        b.heroFrame = Math.min(maxF - 1, b.heroFrame + step);
      } else {
        b.heroFrame = (b.heroFrame + step) % maxF;
      }
    }

    if (b.phase === 'approach') {
      b.scrollX += dt * 210;
      b.enemyX -= dt * 360;
      if (b.enemyX <= b.targetEnemyX) {
        b.enemyX = b.targetEnemyX;
        b.phase = 'fight';
        b.heroAnim = 'idle';
        b.heroFrame = 0;
        updateBattleHUD();
      }
    } else if (b.phase === 'fight') {
      b.timer -= dt;
      const pct = Math.max(0, (b.timer / b.maxTimer) * 100);
      const tb = document.getElementById('timerBarFill');
      tb.style.width = pct + '%';
      tb.style.backgroundColor = pct > 50 ? '#22c55e' : pct > 25 ? '#f59e0b' : '#ef4444';
      document.getElementById('timerSecBadge').textContent = Math.max(0, b.timer).toFixed(1) + 's';
      if (b.timer <= 0) {
        b.timer = b.isBoss ? (b.st.time || 15) : b.maxTimer;
        triggerHeroAction('hurt');
      }
    }

    if (b.enemyShake > 0) b.enemyShake = Math.max(0, b.enemyShake - dt * 3);

    // Knight Melee Dash-In -> Single Strike -> Dash-Back State Machine
    if (b.meleeDash) {
      const md = b.meleeDash;
      md.t += dt;
      if (md.stage === 'dashIn') {
        const p = Math.min(1, md.t / md.dashInDur);
        const ease = 1 - Math.pow(1 - p, 2);
        b.heroX = md.startX + (md.targetX - md.startX) * ease;
        if (p >= 1) {
          md.stage = 'strike';
          md.t = 0;
          b.heroAnim = md.strikeAnim;
          b.heroFrame = 0;
          b.heroAccum = 0;
          playHeroAudio('knight', md.isUlt ? 'v_ultimate' : 'v_attack', 0.9);
          playHeroAudio('knight', md.isUlt ? 's_ultimate' : 's_attack', 0.85);
        }
      } else if (md.stage === 'strike') {
        b.heroX = md.targetX;
        if (!md.hitDone && md.t >= md.strikeDur * 0.42) {
          md.hitDone = true;
          b.enemyShake = md.isUlt ? 1.6 : 1.1;
          playTone(md.isUlt ? 840 : 600, 0.15, 'triangle');
        }
        if (md.t >= md.strikeDur) {
          md.stage = 'dashBack';
          md.t = 0;
          b.heroAnim = 'run';
          b.heroFrame = 0;
          b.heroAccum = 0;
        }
      } else if (md.stage === 'dashBack') {
        const p = Math.min(1, md.t / md.dashBackDur);
        const ease = p * (2 - p);
        b.heroX = md.targetX + (md.startX - md.targetX) * ease;
        if (p >= 1) {
          b.heroX = md.startX;
          b.heroAnim = 'idle';
          b.heroFrame = 0;
          b.heroAccum = 0;
          const cb = md.onDone;
          b.meleeDash = null;
  b.potionFly = null;
  b.healGlow = 0;
          if (cb) cb();
        }
      }
    } else {
      b.heroX = b.baseHeroX || 215;
    }

    // [v64 Fix] Always clear full canvas first to prevent ANY ghost trails (잔상),
    // and use GPU-safe mirrored seamless background tiling (no offscreen destination-in canvas!)
    gCtx.clearRect(0, 0, W, H);
    gCtx.fillStyle = '#0f172a';
    gCtx.fillRect(0, 0, W, H);
    const bg = ensureBgLoaded(b.st.bg);
    if (bg && bg.complete && bg.naturalWidth && bg.naturalHeight) {
      // True cover + bottom-center alignment: NEVER squish scaleY; only upper sky/foliage crops cleanly!
      const bgScale = Math.max((W * 1.12) / bg.naturalWidth, H / bg.naturalHeight);
      const tileW = Math.max(W, Math.round(bg.naturalWidth * bgScale));
      const tileH = Math.max(H, Math.round(bg.naturalHeight * bgScale));
      const bgY = H - tileH; // Anchor bottom of background image to bottom of battle canvas
      const period = tileW * 2;
      const rawScroll = Number.isFinite(b.scrollX) ? b.scrollX : 0;
      const shift = (((rawScroll * 0.55) + Math.round((tileW - W) * 0.5)) % period + period) % period;
      for (let k = 0; ; k++) {
        const tx = -shift + k * tileW;
        if (tx >= W) break;
        if (tx + tileW <= 0) continue;
        if (k % 2 === 0) {
          gCtx.drawImage(bg, tx, bgY, tileW, tileH);
        } else {
          gCtx.save();
          gCtx.translate(tx + tileW, bgY);
          gCtx.scale(-1, 1);
          gCtx.drawImage(bg, 0, 0, tileW, tileH);
          gCtx.restore();
        }
      }
    }

    // Ground dark vignette strip
    gCtx.fillStyle = 'rgba(0,0,0,0.32)';
    gCtx.fillRect(0, groundY, W, H - groundY);

    // 1) Draw ENEMY Sprite(s) FIRST so Knight's dash-attack & slash ALWAYS appear IN FRONT OF monsters!
    const monKey = b.isBoss ? b.st.boss : ((b.st.monPool && b.st.monPool.length) ? b.st.monPool[(b.wave - 1) % b.st.monPool.length] : b.st.mon);
    const mImg = ensureMonLoaded(monKey);
    const mShake = b.enemyShake > 0 ? Math.sin(ts * 0.08) * 10 * b.enemyShake : 0;
    const mBob = 0;
    let dProg = 0;
    if (b.enemyDeath) {
      b.enemyDeath.t += dt;
      dProg = Math.min(1, b.enemyDeath.t / b.enemyDeath.dur);
    }
    // Monsters whose raw sprite faces RIGHT must be horizontally flipped to face the HERO on the LEFT!
    const FLIP_MONSTERS = new Set();

    // Rich Multi-Phase Monster Attack Animation (Wind-up -> Strike/Cast -> Recovery for ALL 11 Monsters!)
    let enemyAttackOffsetX = 0;
    let enemyAttackLiftY = 0;
    let enemyAttackRot = 0;
    let enemyAttackScaleX = 1;
    let enemyAttackScaleY = 1;
    let enemyAttackGlow = 0;
    if (b.enemyAttack) {
      const ea = b.enemyAttack;
      ea.t += dt;
      const p = Math.min(1, ea.t / ea.dur);
      if (!ea.isRanged) {
        if (p < 0.24) {
          // Phase 1: Telegraph wind-up (pull back, crouch, lean back)
          const wp = p / 0.24;
          enemyAttackOffsetX = 22 * Math.sin(wp * Math.PI * 0.5);
          enemyAttackRot = 0.16 * wp;
          enemyAttackScaleX = 1 + 0.08 * wp;
          enemyAttackScaleY = 1 - 0.10 * wp;
          enemyAttackGlow = wp;
        } else if (p < 0.52) {
          // Phase 2: Aggressive forward leap & strike slash!
          const ep = (p - 0.24) / 0.28;
          const ease = 1 - Math.pow(1 - ep, 2);
          enemyAttackOffsetX = 22 + ((ea.targetX - ea.startX) - 22) * ease;
          enemyAttackLiftY = -Math.sin(ep * Math.PI) * 38;
          enemyAttackRot = 0.16 - 0.40 * ease;
          enemyAttackScaleX = 1.18;
          enemyAttackScaleY = 0.88;
          enemyAttackGlow = 1;
        } else if (p < 0.64) {
          // Impact hold
          enemyAttackOffsetX = ea.targetX - ea.startX;
          enemyAttackRot = -0.24;
          enemyAttackScaleX = 1.12;
          enemyAttackScaleY = 0.92;
          enemyAttackGlow = 0.7;
        } else {
          // Phase 3: Spring back to battle stance
          const rp = (p - 0.64) / 0.36;
          const ease = rp * (2 - rp);
          enemyAttackOffsetX = (ea.targetX - ea.startX) * (1 - ease);
          enemyAttackRot = -0.24 * (1 - ease);
          enemyAttackScaleX = 1 + 0.12 * (1 - ease);
          enemyAttackScaleY = 1 - 0.08 * (1 - ease);
          enemyAttackGlow = 0;
        }
      } else {
        // Ranged/Magic Monster: Dramatic rear-up, charge aura, forward cast thrust & settle!
        if (p < 0.26) {
          const wp = p / 0.26;
          enemyAttackOffsetX = 14 * wp;
          enemyAttackLiftY = -24 * wp;
          enemyAttackRot = 0.14 * wp;
          enemyAttackScaleX = 1 - 0.06 * wp;
          enemyAttackScaleY = 1 + 0.10 * wp;
          enemyAttackGlow = wp;
        } else if (p < 0.54) {
          const cp = (p - 0.26) / 0.28;
          enemyAttackOffsetX = 14 - 36 * Math.sin(cp * Math.PI * 0.5);
          enemyAttackLiftY = -24 + 14 * cp;
          enemyAttackRot = 0.14 - 0.30 * cp;
          enemyAttackScaleX = 1.12;
          enemyAttackScaleY = 0.94;
          enemyAttackGlow = 1;
        } else {
          const rp = (p - 0.54) / 0.46;
          enemyAttackOffsetX = -22 * (1 - rp);
          enemyAttackLiftY = -10 * (1 - rp);
          enemyAttackRot = -0.16 * (1 - rp);
          enemyAttackScaleX = 1 + 0.12 * (1 - rp);
          enemyAttackScaleY = 1 - 0.06 * (1 - rp);
          enemyAttackGlow = Math.max(0, 1 - rp * 2);
        }
      }
      if (p >= 1) b.enemyAttack = null;
    }

    const drawEnemy = (ex, sz, isBossUnit = false, yOffset = 0) => {
      const shouldFlip = FLIP_MONSTERS.has(monKey);
      let curEx = ex + enemyAttackOffsetX;
      // Bosses allow natural right-edge bleed (wings/tail) while face & torso remain inside viewport
      const curBob = mBob + enemyAttackLiftY + yOffset;
      const idleBreath = b.enemyDeath || b.enemyAttack ? 0 : Math.sin(ts * 0.0055) * 0.025;
      const sx = (enemyAttackScaleX + idleBreath) * (shouldFlip ? -1 : 1);
      const sy = enemyAttackScaleY - idleBreath;

      gCtx.save();
      if (isBossUnit && !b.enemyDeath) {
        const pulse = 0.55 + Math.sin(ts * 0.007) * 0.25;
        const aura = gCtx.createRadialGradient(curEx, groundY + 2, 10, curEx, groundY + 2, sz * 0.48);
        aura.addColorStop(0, `rgba(244, 63, 94, ${0.42 * pulse})`);
        aura.addColorStop(0.6, `rgba(245, 158, 11, ${0.18 * pulse})`);
        aura.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = aura;
        gCtx.beginPath(); gCtx.ellipse(curEx, groundY + 4, sz * 0.48, 22, 0, 0, Math.PI * 2); gCtx.fill();
      }
      if (enemyAttackGlow > 0.1 && !b.enemyDeath) {
        const atkAura = gCtx.createRadialGradient(curEx, groundY - sz * 0.45, 8, curEx, groundY - sz * 0.45, sz * 0.55);
        atkAura.addColorStop(0, `rgba(251, 113, 133, ${0.42 * enemyAttackGlow})`);
        atkAura.addColorStop(1, 'rgba(251, 113, 133, 0)');
        gCtx.fillStyle = atkAura;
        gCtx.beginPath(); gCtx.arc(curEx, groundY - sz * 0.45, sz * 0.55, 0, Math.PI * 2); gCtx.fill();
      }
      const dStrip = IMGS.monDeath && IMGS.monDeath[monKey];
      const aStrip = IMGS.monAttack && IMGS.monAttack[monKey];
      const fadeAlpha = b.enemyDeath ? (dProg < 0.72 ? 1 : Math.max(0, 1 - (dProg - 0.72) / 0.28)) : 1;
      gCtx.globalAlpha = fadeAlpha;
      gCtx.fillStyle = 'rgba(0,0,0,0.45)';
      gCtx.beginPath(); gCtx.ellipse(curEx + (b.enemyDeath ? dProg * 16 : 0), groundY + 4 + yOffset, sz * (isBossUnit ? 0.37 : 0.34), isBossUnit ? 13 : 8, 0, 0, Math.PI * 2); gCtx.fill();

      if (b.enemyDeath && dStrip && dStrip.complete && dStrip.naturalWidth) {
        const frameIdx = Math.min(3, Math.floor(dProg * 4.35));
        const fw = dStrip.naturalWidth / 4;
        const fh = dStrip.naturalHeight;
        const knockX = curEx + Math.min(1, dProg * 1.8) * (isBossUnit ? 26 : 18);
        const hitJitter = dProg < 0.22 ? Math.sin(ts * 0.14) * 6 : 0;
        const drawSz = sz * 1.12;
        if (dProg < 0.16) void 0;
        gCtx.drawImage(dStrip, frameIdx * fw, 0, fw, fh, knockX - drawSz / 2 + hitJitter, groundY - drawSz + 15, drawSz, drawSz);
        void 0;
      } else if (b.enemyDeath && mImg && mImg.complete && mImg.naturalWidth) {
        const knockX = curEx + Math.min(1, dProg * 1.6) * (isBossUnit ? 32 : 22);
        const jitter = dProg < 0.45 ? Math.sin(ts * 0.18) * 9 * (1 - dProg) : 0;
        const sinkY = groundY - sz + 8 + dProg * 28;
        if (dProg < 0.22) void 0;
        else if (dProg < 0.55) void 0;
        else void 0;
        const slices = 6;
        const sh = mImg.naturalHeight / slices;
        const dh = sz / slices;
        for (let si = 0; si < slices; si++) {
          const drift = dProg > 0.35 ? ((si % 2 === 0 ? 1 : -1) * (dProg - 0.35) * 46) : 0;
          gCtx.save();
          gCtx.translate(knockX + jitter + drift, sinkY + si * dh);
          if (shouldFlip) gCtx.scale(-1, 1);
          gCtx.drawImage(mImg, 0, si * sh, mImg.naturalWidth, sh, -sz / 2, 0, sz, dh);
          gCtx.restore();
        }
        void 0;
      } else if (!b.enemyDeath && b.enemyShake > 0.08 && dStrip && dStrip.complete && dStrip.naturalWidth) {
        const fw = dStrip.naturalWidth / 4;
        const fh = dStrip.naturalHeight;
        const drawSz = sz * 1.12;
        gCtx.drawImage(dStrip, 0, 0, fw, fh, curEx - drawSz / 2 + mShake, groundY - drawSz + 15, drawSz, drawSz);
      } else if (!b.enemyDeath && b.enemyAttack && aStrip && aStrip.complete && aStrip.naturalWidth) {
        const ea = b.enemyAttack;
        const aProg = Math.min(0.999, Math.max(0, (ea.t || 0) / (ea.dur || 0.68)));
        const aFrame = Math.min(3, Math.floor(aProg * 4));
        const afw = aStrip.naturalWidth / 4;
        const afh = aStrip.naturalHeight;
        const aSz = sz * 1.15;
        gCtx.translate(curEx + mShake, groundY + 14 + curBob);
        gCtx.drawImage(aStrip, aFrame * afw, 0, afw, afh, -aSz / 2, -aSz, aSz, aSz);
      } else if (mImg && mImg.complete && mImg.naturalWidth) {
        if (b.enemyShake > 0.08) void 0;
        else if (enemyAttackGlow > 0.4) void 0;
        // Pivot at monster's feet for natural lean/lunge/squash-stretch & preserve native aspect ratio!
        const _mAspect = (mImg.naturalWidth && mImg.naturalHeight) ? (mImg.naturalWidth / mImg.naturalHeight) : 1;
        const _mDrawH = sz;
        const _mDrawW = Math.round(sz * _mAspect);
        const _mFootPad = Math.round(_mDrawH * (MON_BOTTOM_PAD[monKey] != null ? MON_BOTTOM_PAD[monKey] : 0.04));
        gCtx.translate(curEx + mShake, groundY + _mFootPad + curBob);
        gCtx.rotate(enemyAttackRot);
        gCtx.scale(sx, sy);
        gCtx.drawImage(mImg, -_mDrawW / 2, -_mDrawH, _mDrawW, _mDrawH);
        void 0;
      }
      gCtx.restore();
    };

    // Helper: Draw individual numerical enemy HP gauge with Delayed White Bar!
    const drawUnitHpBar = (cx, topY, w, h, unit, isPotionMon = false, bossTitle = '') => {
      if (!unit || unit.maxHp <= 0) return;
      if (unit.whiteHp > unit.currentHp) {
        unit.whiteHp = Math.max(unit.currentHp, unit.whiteHp - Math.max(unit.maxHp * 0.9 * dt, 1));
      } else {
        unit.whiteHp = unit.currentHp;
      }
      const x0 = cx - w / 2;
      gCtx.save();
      gCtx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      gCtx.fillRect(x0 - 2, topY - 2, w + 4, h + 4);
      // Delayed white drain bar
      const wPct = Math.max(0, Math.min(1, unit.whiteHp / unit.maxHp));
      gCtx.fillStyle = '#ffffff';
      gCtx.fillRect(x0, topY, w * wPct, h);
      // Actual crimson/red HP bar
      const hpPct = Math.max(0, Math.min(1, unit.currentHp / unit.maxHp));
      gCtx.fillStyle = bossTitle ? '#dc2626' : '#ef4444';
      gCtx.fillRect(x0, topY, w * hpPct, h);
      // Border (emerald glow for potion guardian, gold for boss, dark for normal)
      gCtx.strokeStyle = bossTitle ? '#facc15' : (isPotionMon ? '#10b981' : '#f8fafc');
      gCtx.lineWidth = bossTitle ? 2 : 1.5;
      gCtx.strokeRect(x0 - 1, topY - 1, w + 2, h + 2);
      // Numeric HP text
      gCtx.font = bossTitle ? '900 12px "Noto Sans KR", sans-serif' : '900 10px "Noto Sans KR", sans-serif';
      gCtx.textAlign = 'center';
      gCtx.fillStyle = '#ffffff';
      gCtx.strokeStyle = 'rgba(0,0,0,0.9)';
      gCtx.lineWidth = 3;
      const lbl = bossTitle
        ? `👑 ${bossTitle}  ${Math.round(unit.currentHp).toLocaleString()} / ${Math.round(unit.maxHp).toLocaleString()}`
        : `${Math.round(unit.currentHp).toLocaleString()} / ${Math.round(unit.maxHp).toLocaleString()}`;
      gCtx.strokeText(lbl, cx, topY - 5);
      gCtx.fillText(lbl, cx, topY - 5);
      gCtx.restore();
    };

    if (b.isBoss) {
      drawEnemy(b.enemyX, _dynBossSz, true);
      // Boss floating HP bar disabled! Smoothly drain whiteHp and sync to dedicated top-fixed #bossTopHpBar
      if (b.enemies && b.enemies[0]) {
        const u = b.enemies[0];
        if (u.whiteHp > u.currentHp) {
          u.whiteHp = Math.max(u.currentHp, u.whiteHp - Math.max(u.maxHp * 0.9 * dt, 1));
        } else {
          u.whiteHp = u.currentHp;
        }
      }
      updateBossTopHpBar(b);
    } else if (b.isDouble) {
      updateBossTopHpBar(null);
      const _offD = b.enemyX - b.targetEnemyX;
      const _ex1 = b.doubleX1 + _offD;
      const _ex2 = b.doubleX2 + _offD;
      drawEnemy(_ex2, Math.round(_dynDoubleSz * 0.94), false, -14);
      drawEnemy(_ex1, _dynDoubleSz, false, 0);
      if (!b.enemyDeath && b.enemies) {
        const _visD = Math.round(_dynDoubleSz * (MON_VIS_RATIO[monKey] || 0.88));
        const _hp1Y = Math.max(54, groundY - _visD - 14);
        const _hp2Y = Math.max(36, _hp1Y - 22);
        if (b.enemies[0]) drawUnitHpBar(_ex1, _hp1Y, 64, 7, b.enemies[0], false);
        if (b.enemies[1]) drawUnitHpBar(_ex2, _hp2Y, 64, 7, b.enemies[1], false);
      }
    } else {
      updateBossTopHpBar(null);
      drawEnemy(b.enemyX, _dynMobSz, false);
      if (!b.enemyDeath && b.enemies && b.enemies[0]) {
        const _visM = Math.round(_dynMobSz * (MON_VIS_RATIO[monKey] || 0.88));
        const _mobHpY = Math.max(46, groundY - _visM - 16); // Clamp strictly below top timer badge!
        drawUnitHpBar(b.enemyX, _mobHpY, 84, 8, b.enemies[0], !!b.hasPotion);
      }
    }

    // Render Monster Counter-Attack Slash / Elemental Projectile VFX!
    if (b.enemyAttack) {
      const ea = b.enemyAttack;
      const p = Math.min(1, ea.t / ea.dur);
      const hx = b.heroX || 215;
      gCtx.save();
      if (ea.isRanged && p >= 0.14 && p <= 0.72) {
        const fp = (p - 0.14) / 0.58;
        const px = ea.startX - 40 + (hx - (ea.startX - 40)) * fp;
        const py = groundY - 115 + Math.sin(fp * Math.PI) * -18;
        const colMap = { sphinx:'#f59e0b', dragon:'#f97316', lich:'#e11d48', hydra:'#38bdf8', emperor:'#a855f7' };
        const col = colMap[ea.monKey] || '#f43f5e';
        const gr = gCtx.createRadialGradient(px, py, 6, px, py, 44);
        gr.addColorStop(0, '#ffffff');
        gr.addColorStop(0.35, col);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        gCtx.fillStyle = gr;
        gCtx.beginPath(); gCtx.arc(px, py, 44, 0, Math.PI * 2); gCtx.fill();
        // Energy trail
        gCtx.strokeStyle = col;
        gCtx.lineWidth = 8;
        gCtx.lineCap = 'round';
        gCtx.globalAlpha = 0.7;
        gCtx.beginPath(); gCtx.moveTo(px + 55, py); gCtx.lineTo(px, py); gCtx.stroke();
      } else if (!ea.isRanged && p >= 0.34 && p <= 0.62) {
        // Melee monster claw/axe/slam impact burst on hero!
        const sp = (p - 0.34) / 0.28;
        gCtx.strokeStyle = '#fb7185';
        gCtx.lineWidth = 7 * (1 - sp * 0.5);
        gCtx.lineCap = 'round';
        gCtx.beginPath();
        gCtx.arc(hx + 22, groundY - 105, 52, -Math.PI * 0.65, Math.PI * 0.45);
        gCtx.stroke();
        gCtx.strokeStyle = '#fef08a';
        gCtx.lineWidth = 3;
        gCtx.beginPath();
        gCtx.arc(hx + 22, groundY - 105, 42, -Math.PI * 0.55, Math.PI * 0.35);
        gCtx.stroke();
      }
      gCtx.restore();
    }

    // 2) Draw HERO Sprite IN FRONT OF Enemies (so Knight melee sword & golden ultimate effects are never behind monsters!)
    const heroX = b.heroX || 215;
    gCtx.fillStyle = 'rgba(0,0,0,0.42)';
    gCtx.beginPath(); gCtx.ellipse(heroX, groundY + 4, 30, 7, 0, 0, Math.PI * 2); gCtx.fill();
    if (b.healGlow > 0) {
      b.healGlow = Math.max(0, b.healGlow - dt);
      gCtx.save();
      const hg = gCtx.createRadialGradient(heroX, groundY - 82, 12, heroX, groundY - 82, 95);
      hg.addColorStop(0, `rgba(52, 211, 153, ${0.55 * b.healGlow})`);
      hg.addColorStop(0.6, `rgba(250, 204, 21, ${0.28 * b.healGlow})`);
      hg.addColorStop(1, 'rgba(52, 211, 153, 0)');
      gCtx.fillStyle = hg;
      gCtx.beginPath(); gCtx.arc(heroX, groundY - 82, 95, 0, Math.PI * 2); gCtx.fill();
      gCtx.restore();
    }
    // 1:1 Native 260x260 HD Original Hero Sprite Renderer (Exact Match to Hero Select, Zero Upscale Blur!)
    const heroStrips = ensureHeroLoaded(activeHc);
    const strip = heroStrips[b.heroAnim] || heroStrips.idle;
    if (strip && strip.complete && strip.naturalWidth) {
      const ds = getHeroDrawSize(activeHc, H);
      gCtx.save();
      gCtx.imageSmoothingEnabled = true;
      gCtx.imageSmoothingQuality = 'high';
      let drawX = heroX;
      let drawY = groundY - ds + Math.round(ds * 0.055);
      if (b.heroHurtRecoil > 0) {
        b.heroHurtRecoil = Math.max(0, b.heroHurtRecoil - dt * 2.8);
        drawX -= b.heroHurtRecoil * 20;
        if (b.heroHurtRecoil > 0.45) gCtx.globalAlpha = 0.78;
      }
      if (b.meleeDash && b.meleeDash.stage === 'dashBack') {
        drawY -= Math.sin((b.meleeDash.t / b.meleeDash.dashBackDur) * Math.PI) * 24;
      }
      const cols = Math.max(1, Math.floor(strip.naturalWidth / CELL_SZ));
      const rows = Math.max(1, Math.floor(strip.naturalHeight / CELL_SZ));
      const metaF = (hMeta.frames && hMeta.frames[b.heroAnim]) || (cols * rows);
      const maxF = Math.max(1, Math.min(metaF, cols * rows));
      const safeF = ONE_SHOT_ANIMS.has(b.heroAnim)
        ? Math.min(b.heroFrame, maxF - 1)
        : (b.heroFrame % maxF);
      const srcX = (safeF % cols) * CELL_SZ;
      const srcY = Math.floor(safeF / cols) * CELL_SZ;
      gCtx.drawImage(strip, srcX, srcY, CELL_SZ, CELL_SZ, drawX - ds / 2, drawY, ds, ds);
      gCtx.restore();
    }

    // Enemy Death Burst Particles & Floating Defeat Text
    if (b.enemyDeath) {
      gCtx.save();
      b.enemyDeath.particles.forEach(p => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 420 * dt;
        gCtx.globalAlpha = Math.max(0, 1 - dProg);
        gCtx.fillStyle = p.col;
        gCtx.shadowColor = p.col;
        gCtx.shadowBlur = 10;
        gCtx.beginPath();
        gCtx.arc(p.x, p.y, Math.max(1, p.r * (1 - dProg * 0.6)), 0, Math.PI * 2);
        gCtx.fill();
      });
      // Floating defeat text
      gCtx.globalAlpha = Math.max(0, 1 - Math.max(0, dProg - 0.35) / 0.65);
      gCtx.font = b.enemyDeath.isBoss ? '900 26px Cinzel, "Noto Sans KR", sans-serif' : '900 18px "Noto Sans KR", sans-serif';
      gCtx.textAlign = 'center';
      gCtx.fillStyle = '#fde047';
      gCtx.strokeStyle = 'rgba(0,0,0,0.85)';
      gCtx.lineWidth = 4;
      const ty = groundY - (b.enemyDeath.isBoss ? 225 : 135) - dProg * 36;
      gCtx.strokeText(b.enemyDeath.label, b.enemyX, ty);
      gCtx.fillText(b.enemyDeath.label, b.enemyX, ty);
      gCtx.restore();
    }

    // FOREGROUND LAYER: Real Sprite-Sheet Projectile & Ultimate VFX for BOTH 레인저 & 빛의 마법사!
    if ((activeHc === 'archer' || activeHc === 'mage') && b.vfx) {
      b.vfx.elapsed += dt;
      if (b.vfx.elapsed >= b.vfx.delay) {
        const t = b.vfx.elapsed - b.vfx.delay;
        const vfIdx = Math.floor(t * b.vfx.fps);
        const vImg = IMGS.vfx[activeHc] && IMGS.vfx[activeHc][b.vfx.type];
        if (vImg && vImg.complete && vImg.naturalWidth && vfIdx < b.vfx.frames) {
          const isUltVfx = b.vfx.type === 'ultimate';
          const isMageUlt = (activeHc === 'mage' && isUltVfx);
          const flyFrames = isMageUlt ? 9 : 7;
          const isFlying = (flyFrames > 0 && vfIdx < flyFrames);
          const vsz = isUltVfx ? (isFlying ? 175 : 255) : 165;
          // RC9b: Strict horizontal straight flight (0deg, zero tilt/rotation) using original VFX sprite animation!
          const heroDs = getHeroDrawSize(activeHc, H);
          const heroDrawY = groundY - heroDs + Math.round(heroDs * 0.055);
          // Exact weapon tip anchors: Mage staff crystal tip (0.35, 0.44), Archer bow center (0.33, 0.49)
          const startX = heroX + (activeHc === 'mage' ? Math.round(heroDs * 0.35) : Math.round(heroDs * 0.33));
          const startY = heroDrawY + (activeHc === 'mage' ? Math.round(heroDs * 0.44) : Math.round(heroDs * 0.49));
          const targetX = getTargetHitX(b, W, H);
          const targetY = startY; // Strictly horizontal straight line (dy = 0, angle = 0, zero arc)
          const dxLine = targetX - startX;

          let vx, vy;
          if (isFlying) {
            const flyT = Math.min(1, (t * b.vfx.fps) / flyFrames);
            vx = startX + flyT * dxLine;
            vy = startY;
          } else {
            if (!b.vfx.hitTriggered) {
              b.vfx.hitTriggered = true;
              b.enemyShake = isUltVfx ? 1.6 : 1.1;
              playTone(isUltVfx ? 880 : 620, 0.16, 'triangle');
            }
            vx = targetX;
            vy = targetY;
          }
          gCtx.save();
          const vCell = vImg.naturalHeight || 160;
          const vMaxF = Math.max(1, Math.floor(vImg.naturalWidth / vCell));
          const safeVf = Math.min(vfIdx, vMaxF - 1);
          gCtx.drawImage(vImg, safeVf * vCell, 0, vCell, vCell, vx - vsz / 2, vy - vsz / 2, vsz, vsz);
                    gCtx.restore();
        }
      }
    }

    // Floating Ruby Potion on wave 4 -> Flies in an arc to Hero and disappears on heal!
    if (b.potionFly && IMGS.mon.potion && IMGS.mon.potion.complete) {
      const pf = b.potionFly;
      pf.t += dt;
      const p = Math.min(1, pf.t / pf.dur);
      const ease = 1 - Math.pow(1 - p, 2);
      const targetX = heroX;
      const targetY = groundY - 88;
      const px = pf.startX + (targetX - pf.startX) * ease;
      const py = pf.startY + (targetY - pf.startY) * ease - Math.sin(p * Math.PI) * 78;
      const psz = Math.max(10, 54 * (1 - p * 0.65));
      pf.trail.push({ x: px, y: py, life: 0.35 });
      gCtx.save();
      pf.trail.forEach(tr => {
        tr.life -= dt;
        if (tr.life > 0) {
          gCtx.globalAlpha = Math.max(0, tr.life / 0.35) * 0.85;
          gCtx.fillStyle = '#34d399';
          gCtx.shadowColor = '#f43f5e';
          gCtx.shadowBlur = 12;
          gCtx.beginPath(); gCtx.arc(tr.x, tr.y, 6 * (tr.life / 0.35), 0, Math.PI * 2); gCtx.fill();
        }
      });
      pf.trail = pf.trail.filter(tr => tr.life > 0);
      gCtx.globalAlpha = Math.max(0, 1 - Math.max(0, p - 0.72) / 0.28);
      gCtx.shadowColor = '#fb7185';
      gCtx.shadowBlur = 18;
      gCtx.drawImage(IMGS.mon.potion, px - psz / 2, py - psz / 2, psz, psz);
      gCtx.restore();
    } else if (b.hasPotion && IMGS.mon.potion && IMGS.mon.potion.complete) {
      const _pMobSz = Math.round(Math.min(182, Math.max(122, _visW * 0.29)));
      const _rawPotX = Math.round(b.enemyX + _pMobSz * 0.36);
      const _potX = (b.phase === 'approach') ? _rawPotX : Math.round(Math.min(_rawPotX, _visRight - 56));
      const _potY = groundY - 56 + Math.sin(ts * 0.005) * 2;
      gCtx.save();
      gCtx.shadowColor = '#fb7185';
      gCtx.shadowBlur = 10;
      gCtx.drawImage(IMGS.mon.potion, _potX, _potY, 48, 48);
      gCtx.restore();
    }
  }
  // Render Floating Texts (CRITICAL!, +1 HP HEAL!, -1 HP) with thick stroke & auto GC
    if (battle && Array.isArray(battle.floatingTexts) && battle.floatingTexts.length) {
      for (let i = battle.floatingTexts.length - 1; i >= 0; i--) {
        const ft = battle.floatingTexts[i];
        ft.t += dt;
        if (ft.t >= ft.dur) { battle.floatingTexts.splice(i, 1); continue; }
        const p = ft.t / ft.dur;
        const alpha = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
        const sc = p < 0.15 ? 0.8 + (p / 0.15) * 0.35 : 1.05;
        gCtx.save();
        gCtx.globalAlpha = alpha;
        gCtx.font = '900 21px "Noto Sans KR", sans-serif';
        const _cw = gCanvas.width || 840, _ch = gCanvas.height || 440;
        const _cr = gCanvas.getBoundingClientRect();
        const _vw = (_cr.width > 0 && _cr.height > 0) ? Math.min(_cw, _ch * (_cr.width / _cr.height)) : _cw;
        const _vl = (_cw - _vw) / 2;
        const _vr = _vl + _vw;
        const _halfW = Math.ceil((gCtx.measureText(ft.text || '').width * sc) / 2) + 12;
        const _ftX = Math.max(_vl + _halfW, Math.min(_vr - _halfW, ft.x));
        gCtx.translate(_ftX, ft.y - p * 48);
        gCtx.scale(sc, sc);
        gCtx.textAlign = 'center';
        gCtx.lineWidth = 5;
        gCtx.strokeStyle = '#1c1917';
        gCtx.strokeText(ft.text, 0, 0);
        gCtx.fillStyle = ft.color;
        gCtx.fillText(ft.text, 0, 0);
        gCtx.restore();
      }
    }
  if (battle) {
    _rafId = requestAnimationFrame(gameLoop);
  } else {
    _rafId = 0;
    lastTs = 0;
  }
}
var _rafId = 0;
function startGameLoopIfNeeded() {
  if (!_rafId && battle) {
    lastTs = 0;
    _rafId = requestAnimationFrame(gameLoop);
  }
}



// === js/main.js ===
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
  const rm = document.getElementById('registerModal');
  if (rm) {
    const err = document.getElementById('regError');
    if (err) err.classList.add('hidden');
    rm.classList.remove('hidden');
    const ri = document.getElementById('regIdInput');
    if (ri) ri.focus();
  }
});

const closeRegBtn = document.getElementById('closeRegisterModal');
if (closeRegBtn) {
  closeRegBtn.addEventListener('click', () => {
    document.getElementById('registerModal').classList.add('hidden');
  });
}

const regSubBtn = document.getElementById('regSubmitBtn');
if (regSubBtn) {
  regSubBtn.addEventListener('click', async () => {
    const uid = (document.getElementById('regIdInput').value || '').trim().toLowerCase();
    const pw = (document.getElementById('regPwInput').value || '').trim();
    const nick = (document.getElementById('regNickInput').value || '').trim();
    const errEl = document.getElementById('regError');
    const showRegErr = (m) => { if (!m) errEl.classList.add('hidden'); else { errEl.textContent = m; errEl.classList.remove('hidden'); } };
    if (!uid || uid.length < 2) return showRegErr('아이디를 2자 이상 입력해 주세요.');
    if (!pw || pw.length < 4) return showRegErr('비밀번호를 4자 이상 입력해 주세요.');
    showRegErr('');
    regSubBtn.disabled = true;
    const prevTxt = regSubBtn.textContent;
    regSubBtn.textContent = '가입 처리 중...';
    try {
      const pwHash = await sha256(pw);
      const db = getUsersDB();
      if (db[uid]) return showRegErr('이미 사용 중인 아이디입니다. 로그인해 주세요.');
      const profile = createDefaultProfile(uid, 'local', nick || uid, pwHash);
      db[uid] = profile;
      saveUsersDB(db);
      const regRes = await syncUserToCloud('register', { user_id: uid, display_name: profile.display_name, password_hash: pwHash, hero_class: profile.hero_class, gold: profile.gold, unlocked_level: profile.unlocked_level, cleared_levels: profile.cleared_levels, owned_items: profile.owned_items, equipped: profile.equipped, equipped_by_class: profile.equipped_by_class });
      if (regRes && regRes.ok && regRes.user) {
        const merged = { ...profile, ...regRes.user, password_hash: pwHash };
        db[uid] = merged; saveUsersDB(db);
        document.getElementById('registerModal').classList.add('hidden');
        return finishLogin(merged, true);
      } else if (regRes && regRes.ok === false && regRes.error) {
        return showRegErr(regRes.error);
      }
      document.getElementById('registerModal').classList.add('hidden');
      finishLogin(profile, true);
    } finally {
      regSubBtn.disabled = false;
      regSubBtn.textContent = prevTxt;
    }
  });
}

const savedToggleBtn = document.getElementById('savedAccountsToggleBtn');
if (savedToggleBtn) {
  savedToggleBtn.addEventListener('click', () => {
    const dd = document.getElementById('savedAccountsDropdown');
    if (dd) dd.classList.toggle('hidden');
  });
}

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
  const ib = e.target.closest('.start-idiom-btn');
  if (ib && !ib.disabled) { startIdiomDungeon(ib.dataset.idiomId); return; }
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
    if (battle.mode === 'revenge' && currentUser && Array.isArray(currentUser.wrong_words) && battle.currentQ) {
      currentUser.wrong_words = currentUser.wrong_words.filter(x => x.word !== battle.currentQ.word);
    }
    battle.totalAnswers = (battle.totalAnswers || 0) + 1;
    battle.combo = (battle.combo || 0) + 1;
    if (battle.combo > (battle.maxCombo || 0)) battle.maxCombo = battle.combo;
    if (battle.combo >= 3) battle.isFever = true;
    if (battle.combo >= 10) unlockAchievement('combo_10');
    if (isCritical) {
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
      showBattleBanner('⚔️ 더블 격파! ' + (_hm.ultName || '궁극기 발동!'), 1200);
      unlockAchievement('ult_master');
      triggerHeroAction('ultimate', true);
    } else if (isBossFinal) {
      battle.ult = 0;
      updateBattleHUD();
      showBattleBanner('👑 최후의 일격! ' + (_hm.ultName || '궁극기 발동!'), 1300);
      triggerHeroAction('ultimate', true);
    } else {
      battle.ult = Math.min(2, battle.ult + 1);
      updateBattleHUD();
      triggerHeroAction('attack1', false);
    }
  } else {
    // [Item 7] Immediately lock all 4 choices on wrong tap (prevent double-tap & stale UI)
    document.querySelectorAll('#choicesGrid button').forEach(btn => { btn.disabled = true; });
    b.classList.add('choice-wrong');
    const correctIdx = battle.currentQ.opts.findIndex(o => o.ok);
    const cBtn = document.querySelector(`#choicesGrid button[data-idx="${correctIdx}"]`);
    if (cBtn) cBtn.classList.add('choice-correct');
    triggerHeroAction('hurt', false);
  }
});

document.getElementById('btn-ult-charge').addEventListener('click', () => {
  if (!battle || battle.phase !== 'fight' || battle.ult < 2) return;
  battle.ult = 0;
  updateBattleHUD();
  const _hm = HERO_META[getActiveHeroClass()] || HERO_META.knight;
  showBattleBanner(_hm.ultName || '⚡ 궁극기 발동!', 1100);
  triggerHeroAction('ultimate', true);
});

document.getElementById('bgmToggleBtn').addEventListener('click', () => {
  bgmEnabled = !bgmEnabled;
  saveCfg({ ...getCfg(), bgm: bgmEnabled });
  const lbl = document.getElementById('bgmToggleLabel');
  if (lbl) lbl.textContent = bgmEnabled ? 'ON' : 'OFF';
  const _bgmB = document.getElementById('bgmToggleBtn');
  if (_bgmB) {
    _bgmB.classList.remove('opacity-60');
    _bgmB.classList.toggle('is-muted', !bgmEnabled);
    _bgmB.setAttribute('aria-label', bgmEnabled ? '사운드 ON' : '사운드 OFF');
    _bgmB.title = bgmEnabled ? '사운드 ON' : '사운드 OFF';
  }
  if (bgmEnabled && battle) startStageBGM(battle.st.lv);
  else stopStageBGM();
});
const _inlineTtsBtn = document.getElementById('btn-tts-inline');
if (_inlineTtsBtn) {
  _inlineTtsBtn.addEventListener('click', () => {
    if (battle && battle.currentQ) {
      speakWord(battle.currentQ.speak);
      _inlineTtsBtn.classList.remove('tts-rippling');
      void _inlineTtsBtn.offsetWidth;
      _inlineTtsBtn.classList.add('tts-rippling');
    }
  });
}

document.getElementById('exitBattleBtn').addEventListener('click', () => {
  stopStageBGM();
  battle = null;
  updateBossTopHpBar(null);
  showView('map');
  renderStageMap();
});

document.getElementById('openStageMapBtn').addEventListener('click', () => {
  stopStageBGM();
  battle = null;
  updateBossTopHpBar(null);
  showView('map');
  renderStageMap();
});


// Full-Size Character Selection Events
document.getElementById('openHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  openFullHeroSelect(currentUser.hero_class);
});
function previewHeroSwitch(idx) {
  selectHeroIdx = idx;
  previewFrame = 0; previewAccum = 0;
  renderFullHeroSelect();
}
document.getElementById('heroPrevBtn').addEventListener('click', () => {
  previewHeroSwitch((selectHeroIdx - 1 + HERO_ORDER.length) % HERO_ORDER.length);
  playTone(520, 0.06, 'sine');
});
document.getElementById('heroNextBtn').addEventListener('click', () => {
  previewHeroSwitch((selectHeroIdx + 1) % HERO_ORDER.length);
  playTone(580, 0.06, 'sine');
});
document.getElementById('fullSelectTabs').addEventListener('click', (e) => {
  const b = e.target.closest('.fs-tab');
  if (!b) return;
  const idx = HERO_ORDER.indexOf(b.dataset.pick);
  if (idx >= 0) {
    previewHeroSwitch(idx);
    playTone(560, 0.06, 'sine');
  }
});

document.getElementById('confirmHeroSelectBtn').addEventListener('click', () => {
  if (!currentUser) return;
  const chosen = HERO_ORDER[selectHeroIdx];
  currentUser.hero_class = chosen;
  currentUser.needs_hero_select = false;
  if (typeof lockLocalHeroClass === 'function') lockLocalHeroClass(chosen);
  getClassEquipped(chosen);
  ensureHeroLoaded(chosen);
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
  if (!currentUser) return;
  if (typeof renderDiabloModal === 'function') renderDiabloModal();
  showView('inv');
};
const openShop = () => {
  if (!currentUser) return;
  if (typeof renderShopModal === 'function') renderShopModal('"장비를 골라보게!"');
  showView('shop');
};
document.getElementById('openDiabloInvBtn').addEventListener('click', openInventory);
document.getElementById('openShopModalBtn').addEventListener('click', openShop);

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
  img.style.filter = it.imgFilter ? it.imgFilter : (it.hue ? `hue-rotate(${it.hue}deg) saturate(1.18)` : '');
  document.getElementById('buyConfirmAura').className = `w-20 h-20 rounded-xl flex items-center justify-center item-aura-${it.rarity}`;
  document.getElementById('buyConfirmTier').textContent = `${it.rarLabel}`;
  document.getElementById('buyConfirmName').textContent = it.name;
  document.getElementById('buyConfirmPrice').textContent = `가격: ${it.price.toLocaleString()}G`;
  const afterGold = Math.max(0, currentUser.gold - it.price);
  document.getElementById('buyConfirmAfter').textContent = `보유 골드: ${currentUser.gold.toLocaleString()}G → ${(currentUser.gold - it.price).toLocaleString()}G`;
  const spEl = document.getElementById('buyConfirmStatPreview');
  if (spEl && typeof simulateStatsWithItem === 'function') {
    const sim = simulateStatsWithItem(it);
    if (sim) {
      if (it.slot === 'weapon') {
        spEl.innerHTML = `⚔️ 공격력: ${sim.before.totalAtk} → ${sim.after.totalAtk} <span class="whitespace-nowrap">(${sim.dAtk >= 0 ? '+' : ''}${sim.dAtk} ${sim.dAtk >= 0 ? '▲' : '▼'})</span>`;
      } else {
        spEl.innerHTML = `❤️ 최대 체력: ${sim.before.maxHp.toLocaleString()} → ${sim.after.maxHp.toLocaleString()} (${sim.dHp >= 0 ? '+' : ''}${sim.dHp.toLocaleString()} ▲) · 🛡️ 방어력: ${sim.before.totalDef} → ${sim.after.totalDef} (+${sim.dDef})`;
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

  

// v64: Lobby School-Tier Filter Tabs Listener
const _stierTabs = document.getElementById('stageTierTabs');
if (_stierTabs) {
  _stierTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.stier-btn');
    if (!btn) return;
    activeStageTier = btn.dataset.stier;
    renderStageMap();
  });
}

// ==================== RC1: IDIOM DUNGEON & REVENGE BOSS LAUNCHERS ====================
function startIdiomDungeon(tierId) {
  const st = IDIOM_STAGES.find(s => s.id === tierId) || IDIOM_STAGES[0];
  if (typeof window.getIdiomUnlockState === 'function') {
    const uState = window.getIdiomUnlockState(st);
    if (!uState.unlocked) {
      if (typeof showBattleBanner === 'function') showBattleBanner(uState.lockMsg, 1800);
      return;
    }
  }
  const pool = shuffle((IDIOMS && IDIOMS[st.id]) || []);
  if (!pool.length) return;
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'idiom',
    heroClass: _lockedHc,
    st,
    pool,
    wordIdx: 0,
    wave: 1,
    maxWaves: 5,
    playerStats: getCurrentHeroStats(st.lv),
    hp: getCurrentHeroStats(st.lv).maxHp,
    maxHp: getCurrentHeroStats(st.lv).maxHp,
    ult: 0,
    bossHp: st.bossHp,
    bossMaxHp: st.bossHp,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 600,
    enemyShake: 0,
    phase: 'approach',
    timer: st.time,
    maxTimer: st.time,
    isDouble: false,
    isBoss: false,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(st.bg);
  ensureMonLoaded(st.mon);
  ensureMonLoaded(st.boss);
  updateHUD();
  showView('battle');
  setupWave();
  if (bgmEnabled) startStageBGM(st.lv);
  startGameLoopIfNeeded();
}

function startRevengeBossBattle() {
  const wrongs = (currentUser && Array.isArray(currentUser.wrong_words)) ? currentUser.wrong_words : [];
  if (wrongs.length < 3) return;
  const lv = Math.max(1, Math.min(12, currentUser.unlocked_level || 1));
  const baseSt = STAGES.find(s => s.lv === lv) || STAGES[0];
  const revPool = shuffle(wrongs.map(w => [w.word, w.meaning, (w.isIdiom || w.word.includes(' ')) ? 'idiom' : 'word']));
  const combinedPool = revPool;
  const bossHp = Math.max(120, Math.min(4, wrongs.length) * Math.max(40, getCurrentHeroStats(lv).totalAtk));
  const revSt = { ...baseSt, name: '오답 복수전 · 망각의 제단', bossName: '망각의 복수 보스', bossHp, bossDef: Math.round((baseSt.bossDef || 15) * 0.5), bossTime: 50, reward: 200 };
  const _lockedHc = getActiveHeroClass();
  battle = {
    mode: 'revenge',
    heroClass: _lockedHc,
    st: revSt,
    pool: combinedPool,
    wordIdx: 0,
    wave: 1,
    maxWaves: 1,
    playerStats: getCurrentHeroStats(lv),
    hp: getCurrentHeroStats(lv).maxHp,
    maxHp: getCurrentHeroStats(lv).maxHp,
    ult: 1,
    bossHp,
    bossMaxHp: bossHp,
    enemies: [],
    heroAnim: 'run',
    heroFrame: 0,
    heroAccum: 0,
    scrollX: 0,
    heroX: 215,
    baseHeroX: 215,
    meleeDash: null,
    enemyX: 880,
    targetEnemyX: 560,
    enemyShake: 0,
    phase: 'approach',
    timer: 50,
    maxTimer: 50,
    isDouble: false,
    isBoss: true,
    hasPotion: false,
    currentQ: null,
    earnedGold: 0,
    combo: 0,
    maxCombo: 0,
    isFever: false,
    noDamage: true,
    hitsTaken: 0,
    correctCnt: 0,
    totalAnswers: 0,
    sessionWrongWords: [],
    floatingTexts: [],
    qStartTime: Date.now(),
    bossTimerStarted: false,
    lastWord: ''
  };
  ensureHeroLoaded(getActiveHeroClass());
  ensureBgLoaded(revSt.bg);
  ensureMonLoaded(revSt.boss);
  updateHUD();
  showView('battle');
  setupWave();
  if (bgmEnabled) startStageBGM(lv);
  startGameLoopIfNeeded();
}

function renderIdiomModal() {
  const rem = getIdiomTicketsRemaining();
  const st = getIdiomTicketState();
  const tTxt = document.getElementById('idiomModalTicketTxt');
  if (tTxt) tTxt.textContent = `오늘 남은 도전권: ${rem}/3`;
  const adBtn = document.getElementById('idiomAdRefillBtn');
  if (adBtn) {
    adBtn.classList.toggle('hidden', rem > 0 || st.adRefills >= 3);
    adBtn.textContent = `🎬 광고 보고 +1회 (${3 - st.adRefills}/3)`;
  }
  const listEl = document.getElementById('idiomTierList');
  if (listEl) {
    listEl.innerHTML = IDIOM_STAGES.map(it => `
      <div class="f-subbox p-2.5 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-black text-amber-950">${it.name}</div>
          <div class="text-[10px] font-bold text-amber-900/85">${it.desc} · 보상 ${Math.round(it.reward * 1.5).toLocaleString()}G</div>
        </div>
        <button data-idiom-id="${it.id}" ${rem <= 0 ? 'disabled' : ''} class="idiom-start-btn px-3 py-1.5 ${rem > 0 ? 'fantasy-btn-gold' : 'f-btn-wood opacity-50'} text-[11px] font-black whitespace-nowrap shrink-0">입장</button>
      </div>
    `).join('');
  }
}

const _openIdiomBtn = document.getElementById('openIdiomDungeonBtn');
if (_openIdiomBtn) _openIdiomBtn.addEventListener('click', () => { renderIdiomModal(); document.getElementById('idiomModal').classList.remove('hidden'); });
const _closeIdiomBtn = document.getElementById('closeIdiomModalBtn');
if (_closeIdiomBtn) _closeIdiomBtn.addEventListener('click', () => { document.getElementById('idiomModal').classList.add('hidden'); });
const _idiomList = document.getElementById('idiomTierList');
if (_idiomList) _idiomList.addEventListener('click', (e) => {
  const b = e.target.closest('.idiom-start-btn');
  if (!b || b.disabled) return;
  if (!consumeIdiomTicket()) return;
  document.getElementById('idiomModal').classList.add('hidden');
  updateSpecialDungeonBar();
  startIdiomDungeon(b.dataset.idiomId);
});
const _idiomAdBtn = document.getElementById('idiomAdRefillBtn');
if (_idiomAdBtn) _idiomAdBtn.addEventListener('click', () => {
  if (window.WordChronicleAds) {
    window.WordChronicleAds.showRewardedAd({
      onReward: () => { grantIdiomAdTicket(); renderIdiomModal(); updateSpecialDungeonBar(); }
    });
  }
});
const _openRevBtn = document.getElementById('openRevengeBossBtn');
if (_openRevBtn) _openRevBtn.addEventListener('click', () => { startRevengeBossBattle(); });
