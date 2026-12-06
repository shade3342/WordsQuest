// === data/vocab.js ===
// 초1~중3 (Lv.1~Lv.9) 영단어 데이터베이스
const VOCAB = {"1": [["cat", "고양이"], ["bat", "박쥐 / 야구방망이"], ["hat", "모자"], ["mat", "매트 / 깔개"], ["rat", "쥐"], ["bag", "가방"], ["map", "지도"], ["cap", "야구모자"], ["tap", "수도꼭지 / 톡톡 치다"], ["fan", "선풍기 / 부채"], ["man", "남자"], ["pan", "팬 / 냄비"], ["van", "승합차"], ["can", "깡통 / ~할 수 있다"], ["jam", "잼"], ["ham", "햄"], ["dad", "아빠"], ["sad", "슬픈"], ["bed", "침대"], ["red", "빨간색"], ["pen", "펜"], ["hen", "암탉"], ["ten", "열 (10)"], ["net", "그물"], ["pet", "반려동물"], ["wet", "젖은"], ["jet", "제트기"], ["leg", "다리"], ["egg", "달걀"], ["web", "거미줄"], ["pig", "돼지"], ["big", "큰"], ["dig", "땅을 파다"], ["wig", "가발"], ["pin", "핀"], ["bin", "쓰레기통"], ["fin", "지느러미"], ["win", "이기다"], ["sit", "앉다"], ["hit", "치다 / 때리다"], ["kit", "도구 상자"], ["lip", "입술"], ["zip", "지퍼"], ["kid", "아이"], ["lid", "뚜껑"], ["six", "여섯 (6)"], ["mix", "섞다"], ["dog", "개"], ["log", "통나무"], ["fog", "안개"], ["fox", "여우"], ["box", "상자"], ["pot", "냄비"], ["hot", "뜨거운 / 더운"], ["dot", "점"], ["top", "팽이 / 꼭대기"], ["mop", "대걸레"], ["hop", "깡충 뛰다"], ["mom", "엄마"], ["bus", "버스"], ["cup", "컵"], ["pup", "강아지"], ["sun", "태양 / 해"], ["run", "달리다"], ["bun", "둥근 빵"], ["fun", "재미있는"], ["bug", "벌레"], ["hug", "안아주다"], ["mug", "머그컵"], ["rug", "양탄자"], ["nut", "견과류"], ["cut", "자르다"], ["hut", "오두막"], ["tub", "욕조"], ["cub", "새끼 곰/사자"], ["mud", "진흙"], ["ant", "개미"], ["bee", "꿀벌"], ["cow", "젖소"], ["owl", "부엉이"]], "2": [["cake", "케이크"], ["lake", "호수"], ["make", "만들다"], ["name", "이름"], ["game", "게임"], ["gate", "대문"], ["late", "늦은"], ["tape", "테이프"], ["wave", "파도 / 손을 흔들다"], ["cave", "동굴"], ["rain", "비"], ["tail", "꼬리"], ["bike", "자전거"], ["kite", "연"], ["five", "다섯 (5)"], ["nine", "아홉 (9)"], ["line", "줄 / 선"], ["pine", "소나무"], ["time", "시간"], ["hide", "숨다"], ["ride", "타다"], ["dive", "다이빙하다"], ["rice", "쌀 / 밥"], ["mice", "생쥐들"], ["rose", "장미"], ["nose", "코"], ["home", "집"], ["bone", "뼈"], ["cone", "원뿔 / 아이스크림콘"], ["rope", "밧줄"], ["hope", "바라다 / 희망"], ["hole", "구멍"], ["boat", "배 / 보트"], ["coat", "코트 / 외투"], ["goat", "염소"], ["soap", "비누"], ["cube", "정육면체"], ["tube", "튜브"], ["cute", "귀여운"], ["mule", "노새"], ["tune", "곡조 / 가락"], ["blue", "파란색"], ["glue", "풀 / 접착제"], ["tree", "나무"], ["frog", "개구리"], ["crab", "게"], ["drum", "드럼 / 북"], ["flag", "깃발"], ["clap", "박수 치다"], ["plan", "계획"], ["play", "놀다 / 연주하다"], ["sled", "썰매"], ["swim", "수영하다"], ["star", "별"], ["stop", "멈추다"], ["step", "걸음 / 계단"], ["spot", "점 / 장소"], ["ship", "큰 배"], ["shop", "가게"], ["fish", "물고기"], ["dish", "접시"], ["wish", "소원"], ["chin", "턱"], ["chip", "감자칩 / 조각"], ["chop", "썰다"], ["rich", "부유한"], ["king", "왕"], ["ring", "반지 / 울리다"], ["sing", "노래하다"], ["wing", "날개"], ["long", "긴"], ["song", "노래"], ["duck", "오리"], ["sock", "양말"], ["rock", "바위"], ["lock", "자물쇠 / 잠그다"], ["neck", "목"], ["kick", "발로 차다"], ["moon", "달"], ["book", "책"], ["bear", "곰"], ["lion", "사자"], ["desk", "책상"], ["milk", "우유"], ["snow", "눈"], ["wind", "바람"], ["fire", "불"], ["gold", "금"], ["jump", "뛰다"], ["read", "읽다"], ["draw", "그리다"], ["cook", "요리하다"], ["wash", "씻다"], ["hand", "손"], ["foot", "발"], ["bird", "새"], ["door", "문"], ["bell", "종"], ["tent", "텐트"], ["lamp", "램프"]], "3": [["hello", "안녕 / 안녕하세요"], ["goodbye", "잘 가 / 안녕히 가세요"], ["nice", "좋은 / 반가운"], ["meet", "만나다"], ["everyone", "모두 / 여러분"], ["please", "제발 / 부탁해요"], ["thank", "감사하다"], ["welcome", "환영하다"], ["open", "열다"], ["close", "닫다"], ["stand", "서다"], ["door", "문"], ["window", "창문"], ["great", "아주 좋은 / 멋진"], ["ball", "공"], ["clock", "시계"], ["doll", "인형"], ["pencil", "연필"], ["eraser", "지우개"], ["ruler", "자"], ["crayon", "크레용"], ["notebook", "공책"], ["scissors", "가위"], ["violin", "바이올린"], ["help", "돕다"], ["look", "보다"], ["apple", "사과"], ["candy", "사탕"], ["chicken", "치킨 / 닭고기"], ["cookie", "쿠키 / 과자"], ["milk", "우유"], ["pizza", "피자"], ["salad", "샐러드"], ["vegetable", "채소"], ["kiwi", "키위"], ["doughnut", "도넛"], ["like", "좋아하다"], ["good", "좋은"], ["tiger", "호랑이"], ["zebra", "얼룩말"], ["kangaroo", "캥거루"], ["bird", "새"], ["zoo", "동물원"], ["small", "작은"], ["one", "하나 (1)"], ["two", "둘 (2)"], ["three", "셋 (3)"], ["four", "넷 (4)"], ["seven", "일곱 (7)"], ["eight", "여덟 (8)"], ["many", "많은"], ["dance", "춤추다"], ["fly", "날다"], ["jump", "점프하다"], ["skate", "스케이트 타다"], ["walk", "걷다"], ["come", "오다"], ["foot", "발"], ["color", "색깔"], ["green", "초록색"], ["yellow", "노란색"], ["orange", "주황색 / 오렌지"], ["pink", "분홍색"], ["black", "검정색"], ["white", "하얀색"], ["flower", "꽃"], ["car", "자동차"], ["pretty", "예쁜"], ["know", "알다"], ["right", "옳은 / 오른쪽"], ["have", "가지다"], ["love", "사랑하다"], ["birthday", "생일"], ["happy", "행복한"], ["eat", "먹다"], ["old", "나이 든 / 오래된"], ["year", "해 / 나이"], ["brother", "형 / 오빠 / 남동생"], ["sister", "언니 / 누나 / 여동생"], ["grandfather", "할아버지"], ["grandmother", "할머니"], ["beautiful", "아름다운"], ["tall", "키가 큰"], ["weather", "날씨"], ["sunny", "화창한 / 맑은"], ["cloudy", "흐린"], ["windy", "바람 부는"], ["cold", "추운"], ["snow", "눈"], ["outside", "밖에"], ["chair", "의자"], ["table", "탁자"], ["board", "칠판"], ["paper", "종이"], ["glue", "풀"], ["tape", "테이프"], ["paint", "물감 / 칠하다"], ["brush", "붓"], ["bread", "빵"], ["butter", "버터"], ["water", "물"], ["juice", "주스"], ["melon", "멜론"], ["grape", "포도"], ["peach", "복숭아"], ["lemon", "레몬"], ["horse", "말"], ["sheep", "양"], ["snake", "뱀"], ["whale", "고래"], ["shark", "상어"], ["panda", "판다"], ["koala", "코알라"], ["eagle", "독수리"], ["angry", "화난"], ["sleepy", "졸린"], ["hungry", "배고픈"], ["thirsty", "목마른"], ["funny", "재미있는"], ["smart", "똑똑한"]], "4": [["Monday", "월요일"], ["Tuesday", "화요일"], ["Wednesday", "수요일"], ["Thursday", "목요일"], ["Friday", "금요일"], ["Saturday", "토요일"], ["Sunday", "일요일"], ["today", "오늘"], ["morning", "아침"], ["afternoon", "오후"], ["evening", "저녁"], ["night", "밤"], ["breakfast", "아침 식사"], ["lunch", "점심 식사"], ["dinner", "저녁 식사"], ["soccer", "축구"], ["baseball", "야구"], ["basketball", "농구"], ["badminton", "배드민턴"], ["sports", "스포츠 / 운동"], ["school", "학교"], ["classroom", "교실"], ["teacher", "선생님"], ["student", "학생"], ["friend", "친구"], ["class", "수업 / 학급"], ["music", "음악"], ["math", "수학"], ["science", "과학"], ["art", "미술"], ["shirt", "셔츠"], ["skirt", "치마"], ["pants", "바지"], ["shoes", "신발"], ["dress", "원피스 / 드레스"], ["jacket", "재킷"], ["gloves", "장갑"], ["blouse", "블라우스"], ["cheese", "치즈"], ["chocolate", "초콜릿"], ["hamburger", "햄버거"], ["juice", "주스"], ["soup", "수프 / 국"], ["bread", "빵"], ["water", "물"], ["drink", "마시다"], ["cook", "요리하다"], ["wash", "씻다"], ["clean", "청소하다 / 깨끗한"], ["study", "공부하다"], ["read", "읽다"], ["write", "쓰다"], ["draw", "그리다"], ["sleep", "자다"], ["watch", "지켜보다 / 손목시계"], ["want", "원하다"], ["need", "필요하다"], ["find", "찾다"], ["tired", "피곤한"], ["hungry", "배고픈"], ["thirsty", "목마른"], ["angry", "화난"], ["sick", "아픈"], ["strong", "강한 / 튼튼한"], ["fast", "빠른"], ["slow", "느린"], ["short", "짧은 / 키가 작은"], ["new", "새로운"], ["bad", "나쁜"], ["body", "몸 / 신체"], ["head", "머리"], ["hand", "손"], ["eye", "눈"], ["ear", "귀"], ["mouth", "입"], ["father", "아버지"], ["mother", "어머니"], ["puppy", "강아지"], ["rabbit", "토끼"], ["monkey", "원숭이"], ["computer", "컴퓨터"], ["robot", "로봇"], ["piano", "피아노"], ["guitar", "기타"], ["party", "파티"], ["card", "카드"], ["ribbon", "리본"], ["hundred", "백 (100)"], ["girl", "소녀"], ["boy", "소년"], ["weather", "날씨"], ["cloudy", "흐린"], ["stormy", "폭풍우 치는"], ["foggy", "안개 낀"], ["sunny", "화창한"], ["rainy", "비 오는"], ["windy", "바람 부는"], ["snowy", "눈 오는"], ["tennis", "테니스"], ["skiing", "스키"], ["skating", "스케이트"], ["swimming", "수영"], ["hiking", "등산"], ["camping", "캠핑"], ["fishing", "낚시"], ["jogging", "조깅"], ["sweater", "스웨터"], ["coat", "코트"], ["boots", "부츠"], ["socks", "양말"], ["scarf", "목도리"], ["mittens", "벙어리장갑"], ["jeans", "청바지"], ["belt", "허리띠"], ["noodle", "국수"], ["steak", "스테이크"], ["curry", "카레"], ["yogurt", "요거트"], ["honey", "꿀"], ["sugar", "설탕"], ["salt", "소금"], ["pepper", "후추"], ["violin", "바이올린"], ["drum", "드럼"], ["flute", "플루트"], ["trumpet", "트럼펫"], ["concert", "콘서트"], ["stage", "무대"], ["uncle", "삼촌"], ["aunt", "이모 / 고모"], ["cousin", "사촌"], ["nephew", "조카(남)"], ["niece", "조카(여)"], ["grandma", "할머니"], ["grandpa", "할아버지"], ["baby", "아기"], ["early", "일찍"], ["late", "늦게"], ["quickly", "빠르게"], ["slowly", "천천히"]], "5": [["January", "1월"], ["February", "2월"], ["March", "3월"], ["April", "4월"], ["May", "5월"], ["June", "6월"], ["July", "7월"], ["August", "8월"], ["September", "9월"], ["October", "10월"], ["November", "11월"], ["December", "12월"], ["always", "항상"], ["usually", "보통 / 대개"], ["often", "자주"], ["sometimes", "가끔"], ["never", "결코 ~않다"], ["every", "모든 / 매~"], ["country", "나라 / 시골"], ["Korea", "한국"], ["world", "세계"], ["city", "도시"], ["town", "마을 / 읍"], ["park", "공원"], ["library", "도서관"], ["museum", "박물관"], ["hospital", "병원"], ["bank", "은행"], ["market", "시장"], ["bakery", "빵집"], ["beach", "해변"], ["mountain", "산"], ["river", "강"], ["forest", "숲"], ["kitchen", "부엌"], ["bedroom", "침실"], ["bathroom", "화장실 / 욕실"], ["garden", "정원"], ["subway", "지하철"], ["train", "기차"], ["taxi", "택시"], ["airplane", "비행기"], ["ticket", "표 / 티켓"], ["trip", "여행"], ["vacation", "방학 / 휴가"], ["camp", "캠프 / 야영하다"], ["camera", "카메라"], ["picture", "사진 / 그림"], ["movie", "영화"], ["hobby", "취미"], ["comic", "만화"], ["puzzle", "퍼즐"], ["visit", "방문하다"], ["travel", "여행하다"], ["stay", "머무르다"], ["buy", "사다"], ["sell", "팔다"], ["give", "주다"], ["take", "가져가다 / 타다"], ["bring", "가져오다"], ["send", "보내다"], ["wear", "입다 / 쓰다"], ["listen", "듣다"], ["speak", "말하다"], ["tell", "말해주다"], ["learn", "배우다"], ["teach", "가르치다"], ["start", "시작하다"], ["finish", "끝내다"], ["wait", "기다리다"], ["early", "일찍 / 이른"], ["yesterday", "어제"], ["tomorrow", "내일"], ["weekend", "주말"], ["holiday", "휴일 / 명절"], ["delicious", "맛있는"], ["sweet", "달콤한"], ["spicy", "매운"], ["salty", "짠"], ["sour", "신 / 새콤한"], ["cheap", "값이 싼"], ["expensive", "비싼"], ["easy", "쉬운"], ["hard", "어려운 / 단단한"], ["busy", "바쁜"], ["free", "한가한 / 무료의"], ["heavy", "무거운"], ["light", "가벼운 / 빛"], ["uncle", "삼촌"], ["aunt", "이모 / 고모"], ["airport", "공항"], ["station", "역"], ["harbor", "항구"], ["bridge", "다리"], ["tunnel", "터널"], ["highway", "고속도로"], ["crosswalk", "횡단보도"], ["sidewalk", "인도"], ["pharmacy", "약국"], ["post office", "우체국"], ["stadium", "경기장"], ["theater", "극장"], ["aquarium", "수족관"], ["gallery", "미술관"], ["temple", "사원"], ["palace", "궁전"], ["island", "섬"], ["valley", "계곡"], ["desert", "사막"], ["jungle", "정글"], ["ocean", "대양"], ["waterfall", "폭포"], ["volcano", "화산"], ["glacier", "빙하"], ["pillow", "베개"], ["blanket", "담요"], ["curtain", "커튼"], ["carpet", "카펫"], ["cabinet", "수납장"], ["drawer", "서랍"], ["mirror", "거울"], ["towel", "수건"], ["bicycle", "자전거"], ["scooter", "스쿠터"], ["ferry", "여객선"], ["helicopter", "헬리콥터"], ["rocket", "로켓"], ["spaceship", "우주선"], ["submarine", "잠수함"], ["tractor", "트랙터"], ["passport", "여권"], ["luggage", "수하물"], ["suitcase", "여행 가방"], ["souvenir", "기념품"], ["compass", "나침반"], ["lantern", "랜턴"], ["backpack", "배낭"], ["bitter", "쓴"], ["crispy", "바삭한"], ["fresh", "신선한"], ["juicy", "즙이 많은"], ["polite", "예의 바른"], ["honest", "정직한"], ["kind", "친절한"], ["patient", "참을성 있는"], ["curious", "호기심 많은"], ["active", "활동적인"], ["gentle", "온화한"], ["cheerful", "쾌활한"], ["celebrate", "축하하다"], ["decorate", "장식하다"], ["prepare", "준비하다"], ["collect", "모으다"], ["discover", "발견하다"], ["explore", "탐험하다"], ["protect", "보호하다"], ["rescue", "구조하다"], ["recycle", "재활용하다"], ["reuse", "재사용하다"], ["save", "절약하다 / 구하다"]], "6": [["spring", "봄"], ["summer", "여름"], ["fall", "가을 / 떨어지다"], ["winter", "겨울"], ["season", "계절"], ["warm", "따뜻한"], ["cool", "시원한 / 멋진"], ["leaf", "나뭇잎"], ["elementary", "초등학교의 / 기초의"], ["grade", "학년 / 성적"], ["subject", "과목 / 주제"], ["history", "역사"], ["language", "언어"], ["club", "동아리 / 클럽"], ["doctor", "의사"], ["nurse", "간호사"], ["pilot", "조종사"], ["singer", "가수"], ["driver", "운전기사"], ["engineer", "엔지니어 / 기술자"], ["scientist", "과학자"], ["artist", "예술가 / 화가"], ["police", "경찰"], ["firefighter", "소방관"], ["dream", "꿈 / 꿈꾸다"], ["future", "미래"], ["between", "사이에"], ["behind", "뒤에"], ["near", "가까이에"], ["across", "건너편에 / 가로질러"], ["straight", "똑바로"], ["corner", "모퉁이"], ["street", "거리 / 길"], ["building", "건물"], ["floor", "층 / 바닥"], ["bookstore", "서점"], ["restaurant", "식당 / 레스토랑"], ["office", "사무실"], ["headache", "두통"], ["stomachache", "복통"], ["toothache", "치통"], ["earache", "귀 통증"], ["fever", "열 / 발열"], ["cough", "기침"], ["medicine", "약"], ["healthy", "건강한"], ["exercise", "운동 / 운동하다"], ["rest", "휴식 / 쉬다"], ["worry", "걱정하다"], ["surprise", "놀라게 하다 / 놀람"], ["excited", "신난 / 흥분한"], ["nervous", "긴장한"], ["proud", "자랑스러운"], ["careful", "조심하는"], ["important", "중요한"], ["different", "다른"], ["same", "같은"], ["special", "특별한"], ["famous", "유명한"], ["popular", "인기 있는"], ["lucky", "운이 좋은"], ["wonderful", "멋진 / 훌륭한"], ["concert", "콘서트 / 음악회"], ["festival", "축제"], ["musical", "뮤지컬"], ["contest", "대회 / 경연"], ["invite", "초대하다"], ["celebrate", "축하하다"], ["congratulations", "축하해요"], ["present", "선물 / 현재"], ["remember", "기억하다"], ["forget", "잊다"], ["understand", "이해하다"], ["believe", "믿다"], ["decide", "결정하다"], ["choose", "고르다 / 선택하다"], ["change", "바꾸다 / 변화"], ["move", "움직이다 / 이사하다"], ["carry", "나르다 / 운반하다"], ["hold", "잡다 / 개최하다"], ["pass", "건네주다 / 통과하다"], ["protect", "보호하다"], ["recycle", "재활용하다"], ["earth", "지구"], ["energy", "에너지"], ["nature", "자연"], ["already", "이미 / 벌써"], ["soon", "곧"], ["because", "~때문에"], ["however", "하지만 / 그러나"], ["architect", "건축가"], ["chef", "요리사"], ["dentist", "치과의사"], ["designer", "디자이너"], ["farmer", "농부"], ["journalist", "기자"], ["lawyer", "변호사"], ["librarian", "사서"], ["mechanic", "정비사"], ["musician", "음악가"], ["painter", "화가"], ["photographer", "사진작가"], ["professor", "교수"], ["programmer", "프로그래머"], ["veterinarian", "수의사"], ["writer", "작가"], ["biology", "생물학"], ["chemistry", "화학"], ["physics", "물리학"], ["geography", "지리학"], ["literature", "문학"], ["grammar", "문법"], ["algebra", "대수학"], ["geometry", "기하학"], ["sneeze", "재채기"], ["sore", "아픈 / 쓰린"], ["dizzy", "어지러운"], ["bruise", "멍"], ["bandage", "붕대"], ["vitamin", "비타민"], ["temperature", "온도 / 체온"], ["humidity", "습도"], ["forecast", "일기예보"], ["typhoon", "태풍"], ["lightning", "번개"], ["thunder", "천둥"], ["rainbow", "무지개"], ["breeze", "산들바람"], ["planet", "행성"], ["galaxy", "은하"], ["universe", "우주"], ["comet", "혜성"], ["meteor", "유성"], ["satellite", "인공위성"], ["telescope", "망원경"], ["eclipse", "일식 / 월식"], ["battery", "배터리"], ["charger", "충전기"], ["keyboard", "키보드"], ["monitor", "모니터"], ["printer", "프린터"], ["speaker", "스피커"], ["website", "웹사이트"], ["password", "비밀번호"], ["parade", "퍼레이드"], ["ceremony", "의식"], ["tradition", "전통"], ["custom", "관습"], ["culture", "문화"], ["heritage", "유산"], ["monument", "기념비"], ["volunteer", "자원봉사자"], ["donate", "기부하다"], ["charity", "자선 단체"], ["community", "지역사회"], ["citizen", "시민"], ["justice", "정의"], ["freedom", "자유"], ["peace", "평화"], ["confident", "자신감 있는"], ["creative", "창의적인"], ["diligent", "부지런한"], ["generous", "관대한"], ["grateful", "감사하는"], ["humble", "겸손한"], ["loyal", "충성스러운"], ["sincere", "진실한"], ["explain", "설명하다"], ["imagine", "상상하다"], ["promise", "약속하다"], ["solve", "해결하다"], ["succeed", "성공하다"], ["fail", "실패하다"], ["compete", "경쟁하다"], ["cheer", "응원하다"], ["applaud", "박수 치다"], ["whisper", "속삭이다"], ["shout", "외치다"], ["argue", "다투다"], ["observe", "관찰하다"]], "7": [["survival", "생존"], ["mirror", "거울"], ["tightly", "단단히 / 꽉"], ["erase", "지우다"], ["mistake", "실수"], ["favorite", "가장 좋아하는"], ["hurt", "다치게 하다 / 아프다"], ["twin", "쌍둥이"], ["uniform", "교복 / 유니폼"], ["classmate", "반 친구"], ["comedy", "코미디 / 희극"], ["magician", "마법사"], ["both", "둘 다"], ["alarm", "알람 / 경보"], ["backpack", "책가방 / 배낭"], ["grab", "움켜잡다"], ["coin", "동전"], ["empty", "빈 / 비어 있는"], ["seat", "좌석 / 자리"], ["practice", "연습 / 연습하다"], ["bump", "부딪치다"], ["happen", "일어나다 / 발생하다"], ["picnic", "소풍"], ["relax", "휴식을 취하다"], ["advice", "조언 / 충고"], ["presentation", "발표"], ["astronaut", "우주비행사"], ["fact", "사실"], ["machine", "기계"], ["past", "과거 / 지난"], ["price", "가격"], ["round", "둥근"], ["person", "사람 / 개인"], ["gym", "체육관"], ["match", "경기 / 어울리다"], ["neighbor", "이웃"], ["nod", "고개를 끄덕이다"], ["laugh", "웃다"], ["guide", "안내인 / 안내하다"], ["wide", "넓은"], ["fair", "박람회 / 공정한"], ["prize", "상 / 상품"], ["bowl", "그릇"], ["chef", "요리사"], ["flour", "밀가루"], ["real", "진짜의 / 실제의"], ["host", "진행자 / 주인"], ["garlic", "마늘"], ["enjoy", "즐기다"], ["thick", "두꺼운 / 걸쭉한"], ["topic", "주제"], ["sentence", "문장"], ["trash", "쓰레기"], ["instead", "대신에"], ["regularly", "규칙적으로"], ["attitude", "태도"], ["positive", "긍정적인"], ["culture", "문화"], ["tradition", "전통"], ["respect", "존중하다 / 존경"], ["volunteer", "자원봉사자 / 봉사하다"], ["share", "공유하다 / 나누다"], ["create", "창조하다 / 만들다"], ["imagine", "상상하다"], ["discover", "발견하다"], ["invent", "발명하다"], ["prepare", "준비하다"], ["arrive", "도착하다"], ["return", "돌아오다 / 반납하다"], ["collect", "모으다 / 수집하다"], ["solve", "해결하다 / 풀다"], ["explain", "설명하다"], ["agree", "동의하다"], ["promise", "약속 / 약속하다"], ["secret", "비밀"], ["memory", "기억 / 추억"], ["moment", "순간"], ["reason", "이유"], ["result", "결과"], ["example", "예시 / 본보기"], ["opinion", "의견"], ["danger", "위험"], ["safety", "안전"], ["polite", "예의 바른"], ["honest", "정직한"], ["brave", "용감한"], ["clever", "영리한"], ["curious", "호기심이 많은"], ["active", "활동적인"], ["quiet", "조용한"], ["ability", "능력"], ["account", "계좌 / 계정"], ["activity", "활동"], ["adventure", "모험"], ["amount", "양 / 총액"], ["ancestor", "조상"], ["angle", "각도"], ["anniversary", "기념일"], ["appearance", "외모 / 출현"], ["appetite", "식욕"], ["applause", "박수갈채"], ["appointment", "약속"], ["area", "지역 / 넓이"], ["article", "기사 / 물품"], ["athlete", "운동선수"], ["audience", "관객"], ["author", "저자"], ["average", "평균"], ["award", "상 / 수여하다"], ["background", "배경"], ["balance", "균형"], ["barrier", "장벽"], ["behavior", "행동"], ["belief", "믿음"], ["benefit", "이익 / 혜택"], ["billion", "10억"], ["biography", "전기(인물)"], ["border", "국경 / 경계"], ["branch", "나뭇가지 / 지점"], ["breath", "숨결"], ["budget", "예산"], ["calendar", "달력"], ["campaign", "캠페인"], ["campus", "캠퍼스"], ["candidate", "후보자"], ["captain", "선장 / 주장"], ["career", "경력 / 직업"], ["category", "범주"], ["cause", "원인 / 야기하다"], ["century", "세기(100년)"], ["character", "성격 / 등장인물"], ["charity", "자선"], ["chemical", "화학 물질"], ["choice", "선택"], ["circle", "원 / 동아리"], ["climate", "기후"], ["clue", "단서"], ["coach", "코치"], ["coast", "해안"], ["college", "대학"], ["column", "기둥 / 칼럼"], ["comfort", "편안함"], ["command", "명령"], ["comment", "논평 / 댓글"], ["commerce", "상업"], ["committee", "위원회"], ["company", "회사 / 동료"], ["competition", "경쟁 / 대회"], ["complaint", "불만"], ["concept", "개념"], ["concern", "걱정 / 관심"], ["condition", "조건 / 상태"], ["conference", "회의"], ["confidence", "자신감"], ["conflict", "갈등"], ["connection", "연결"], ["consequence", "결과"], ["contact", "연락"], ["container", "용기 / 컨테이너"], ["content", "내용 / 만족한"], ["contest", "대회"], ["continent", "대륙"], ["contract", "계약"], ["contrast", "대조"], ["control", "통제"], ["convenience", "편의"], ["conversation", "대화"], ["courage", "용기"], ["course", "강좌 / 경로"], ["court", "법정 / 경기장"], ["creature", "생물"], ["credit", "신용 / 학점"], ["crew", "승무원"], ["crime", "범죄"], ["crisis", "위기"], ["critic", "비평가"], ["crop", "농작물"], ["crowd", "군중"], ["crown", "왕관"], ["crystal", "수정"], ["curiosity", "호기심"], ["currency", "통화 / 화폐"], ["current", "현재의 / 흐름"], ["customer", "고객"], ["cycle", "순환"], ["damage", "피해"], ["data", "자료"], ["debate", "토론"], ["decade", "10년"], ["decision", "결정"], ["decline", "감소 / 거절하다"], ["decrease", "감소하다"], ["defeat", "패배시키다"], ["defense", "방어"], ["degree", "정도 / 학위"], ["delay", "지연"], ["delivery", "배달"], ["demand", "수요 / 요구하다"], ["democracy", "민주주의"], ["department", "부서"]], "8": [["anyway", "어쨌든"], ["figure", "인물 / 수치 / 모습"], ["matter", "문제 / 중요하다"], ["cover", "덮다 / 다루다"], ["experience", "경험 / 경험하다"], ["challenge", "도전 / 도전하다"], ["effort", "노력"], ["achieve", "성취하다 / 이루다"], ["improve", "향상시키다 / 개선하다"], ["develop", "발전시키다 / 개발하다"], ["produce", "생산하다"], ["reduce", "줄이다 / 감소시키다"], ["increase", "증가하다 / 늘리다"], ["compare", "비교하다"], ["connect", "연결하다"], ["communicate", "의사소통하다"], ["express", "표현하다"], ["describe", "묘사하다 / 설명하다"], ["recommend", "추천하다"], ["suggest", "제안하다"], ["encourage", "격려하다"], ["support", "지지하다 / 지원하다"], ["depend", "의지하다 / 달려 있다"], ["prevent", "예방하다 / 막다"], ["avoid", "피하다"], ["ignore", "무시하다"], ["accept", "받아들이다 / 수락하다"], ["refuse", "거절하다"], ["continue", "계속하다"], ["focus", "집중하다 / 초점"], ["notice", "알아차리다 / 공지"], ["realize", "깨닫다 / 실현하다"], ["recognize", "알아보다 / 인정하다"], ["expect", "기대하다 / 예상하다"], ["predict", "예측하다"], ["consider", "고려하다"], ["environment", "환경"], ["pollution", "오염"], ["climate", "기후"], ["resource", "자원"], ["species", "종(생물)"], ["ecosystem", "생태계"], ["technology", "기술"], ["digital", "디지털의"], ["device", "장치 / 기기"], ["research", "연구 / 조사하다"], ["experiment", "실험"], ["evidence", "증거"], ["solution", "해결책"], ["method", "방법"], ["purpose", "목적"], ["effect", "효과 / 영향"], ["cause", "원인 / 야기하다"], ["benefit", "이익 / 혜택"], ["advantage", "장점 / 이점"], ["opportunity", "기회"], ["ability", "능력"], ["talent", "재능"], ["confidence", "자신감"], ["patience", "인내심"], ["courage", "용기"], ["freedom", "자유"], ["community", "지역사회 / 공동체"], ["citizen", "시민"], ["society", "사회"], ["global", "세계적인 / 지구의"], ["local", "지역의 / 현지의"], ["common", "흔한 / 공통의"], ["familiar", "익숙한 / 친숙한"], ["various", "다양한"], ["similar", "비슷한"], ["useful", "유용한"], ["necessary", "필요한"], ["possible", "가능한"], ["comfortable", "편안한"], ["convenient", "편리한"], ["effective", "효과적인"], ["creative", "창의적인"], ["serious", "심각한 / 진지한"], ["ancient", "고대의"], ["modern", "현대의"], ["average", "평균 / 평균의"], ["certain", "확실한 / 어떤"], ["foreign", "외국의"], ["actually", "실제로 / 사실은"], ["especially", "특히"], ["probably", "아마도"], ["suddenly", "갑자기"], ["finally", "마침내"], ["although", "비록 ~일지라도"], ["abandon", "버리다"], ["absorb", "흡수하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["academic", "학문적인"], ["accelerate", "가속하다"], ["access", "접근"], ["accommodate", "수용하다"], ["accompany", "동행하다"], ["accomplish", "성취하다"], ["accurate", "정확한"], ["accuse", "비난하다 / 고발하다"], ["acknowledge", "인정하다"], ["acquire", "습득하다"], ["adapt", "적응하다"], ["adequate", "적절한"], ["adjust", "조정하다"], ["administration", "행정 / 관리"], ["admire", "존경하다"], ["admit", "인정하다"], ["adopt", "채택하다 / 입양하다"], ["advance", "진보 / 전진하다"], ["advertise", "광고하다"], ["advocate", "옹호하다"], ["affect", "영향을 미치다"], ["afford", "여유가 있다"], ["agency", "기관 / 대리점"], ["agenda", "의제"], ["aggressive", "공격적인"], ["agriculture", "농업"], ["aid", "원조 / 돕다"], ["aim", "목표"], ["alert", "기민한 / 경보"], ["allocate", "할당하다"], ["allow", "허락하다"], ["alter", "바꾸다"], ["alternative", "대안"], ["amateur", "아마추어"], ["ambition", "야망"], ["amend", "수정하다"], ["ample", "충분한"], ["amuse", "즐겁게 하다"], ["analyze", "분석하다"], ["annual", "매년의"], ["anticipate", "예상하다"], ["anxiety", "불안"], ["apologize", "사과하다"], ["apparent", "분명한"], ["appeal", "호소하다 / 매력"], ["apply", "적용하다 / 지원하다"], ["appoint", "임명하다"], ["appreciate", "감사하다 / 감상하다"], ["approach", "접근하다"], ["appropriate", "적절한"], ["approve", "승인하다"], ["approximate", "대략의"], ["arbitrary", "임의적인"], ["architecture", "건축"], ["arise", "발생하다"], ["arouse", "불러일으키다"], ["arrange", "배열하다 / 준비하다"], ["arrest", "체포하다"], ["artificial", "인공의"], ["ascend", "오르다"], ["ashamed", "부끄러운"], ["aspect", "측면"], ["aspire", "열망하다"], ["assemble", "조립하다 / 모이다"], ["assert", "주장하다"], ["assess", "평가하다"], ["asset", "자산"], ["assign", "배정하다"], ["assist", "돕다"], ["associate", "연상하다 / 제휴하다"], ["assume", "가정하다"], ["assure", "확신시키다"], ["astonish", "놀라게 하다"], ["attach", "붙이다"], ["attain", "달성하다"], ["attempt", "시도하다"], ["attend", "참석하다"], ["attract", "끌어들이다"], ["attribute", "~의 탓으로 돌리다"], ["auction", "경매"], ["audio", "오디오"], ["authentic", "진짜의"], ["authority", "권위 / 당국"], ["automatic", "자동의"], ["available", "이용 가능한"], ["avenue", "대로 / 수단"], ["aware", "인식하는"], ["awful", "끔찍한"], ["awkward", "어색한"], ["ban", "금지하다"], ["bankrupt", "파산한"], ["bare", "벌거벗은 / 간신히"], ["bargain", "흥정 / 특가품"], ["beam", "광선 / 들보"], ["beast", "야수"], ["behalf", "이익 / 대표"], ["beloved", "사랑하는"], ["beneath", "~아래에"], ["beneficial", "유익한"], ["betray", "배신하다"], ["beware", "조심하다"], ["bias", "편견"], ["bid", "입찰하다"], ["bind", "묶다"], ["bitter", "쓴 / 괴로운"], ["blame", "비난하다"], ["blast", "폭발"], ["blaze", "화염"], ["bleed", "피를 흘리다"], ["blend", "섞다"], ["bless", "축복하다"], ["blink", "깜박이다"], ["block", "막다"], ["bloom", "개화하다"], ["blossom", "꽃"], ["blush", "얼굴을 붉히다"], ["boast", "자랑하다"], ["bold", "대담한"], ["bond", "유대 / 채권"], ["boom", "호황"], ["boost", "증대시키다"], ["bother", "괴롭히다"], ["bounce", "튀어 오르다"], ["bound", "경계 / 향하는"], ["bow", "절하다 / 활"], ["boycott", "불매 운동하다"]], "9": [["influence", "영향 / 영향을 미치다"], ["responsibility", "책임"], ["independent", "독립적인"], ["persuade", "설득하다"], ["convince", "확신시키다 / 납득시키다"], ["negotiate", "협상하다"], ["cooperate", "협력하다"], ["contribute", "기여하다 / 공헌하다"], ["participate", "참여하다"], ["represent", "대표하다 / 나타내다"], ["require", "요구하다 / 필요로 하다"], ["provide", "제공하다"], ["maintain", "유지하다"], ["preserve", "보존하다"], ["restore", "복원하다 / 회복시키다"], ["transform", "변화시키다 / 탈바꿈하다"], ["adapt", "적응하다"], ["survive", "생존하다 / 살아남다"], ["observe", "관찰하다 / 준수하다"], ["analyze", "분석하다"], ["evaluate", "평가하다"], ["establish", "설립하다 / 확립하다"], ["overcome", "극복하다"], ["struggle", "고군분투하다 / 투쟁"], ["hesitate", "망설이다"], ["regret", "후회하다 / 유감"], ["appreciate", "감사하다 / 감상하다"], ["admire", "존경하다 / 감탄하다"], ["inspire", "영감을 주다"], ["motivate", "동기를 부여하다"], ["concentrate", "집중하다"], ["memorize", "암기하다"], ["comprehend", "이해하다"], ["conclude", "결론짓다"], ["confirm", "확인하다"], ["reveal", "드러내다 / 밝히다"], ["indicate", "나타내다 / 가리키다"], ["emphasize", "강조하다"], ["distinguish", "구별하다"], ["estimate", "추정하다 / 견적"], ["phenomenon", "현상"], ["gravity", "중력"], ["atmosphere", "대기 / 분위기"], ["biodiversity", "생물 다양성"], ["sustainable", "지속 가능한"], ["renewable", "재생 가능한"], ["artificial", "인공의"], ["innovation", "혁신"], ["algorithm", "알고리즘"], ["privacy", "사생활 / 개인정보"], ["democracy", "민주주의"], ["equality", "평등"], ["justice", "정의 / 공정"], ["heritage", "유산"], ["civilization", "문명"], ["generation", "세대"], ["economy", "경제"], ["consumer", "소비자"], ["budget", "예산"], ["strategy", "전략"], ["perspective", "관점 / 시각"], ["prejudice", "편견"], ["empathy", "공감"], ["identity", "정체성"], ["potential", "잠재력 / 잠재적인"], ["significant", "중요한 / 상당한"], ["essential", "필수적인"], ["efficient", "효율적인"], ["accurate", "정확한"], ["appropriate", "적절한"], ["relevant", "관련 있는"], ["obvious", "명백한"], ["complex", "복잡한"], ["flexible", "유연한"], ["reliable", "믿을 수 있는"], ["universal", "보편적인 / 전 세계의"], ["temporary", "일시적인"], ["permanent", "영구적인"], ["frequent", "빈번한 / 잦은"], ["gradual", "점진적인"], ["critical", "비판적인 / 중대한"], ["logical", "논리적인"], ["reasonable", "합리적인"], ["consequently", "결과적으로"], ["nevertheless", "그럼에도 불구하고"], ["furthermore", "게다가 / 더욱이"], ["meanwhile", "그동안에 / 한편"], ["therefore", "그러므로"], ["otherwise", "그렇지 않으면"], ["whereas", "반면에"], ["abolish", "폐지하다"], ["abrupt", "갑작스러운"], ["absolute", "절대적인"], ["absurd", "터무니없는"], ["abundant", "풍부한"], ["acclaim", "찬사"], ["accountable", "책임이 있는"], ["accumulate", "축적하다"], ["accusation", "고발 / 비난"], ["ache", "통증"], ["acoustic", "음향의"], ["acquisition", "인수 / 습득"], ["acute", "극심한 / 예리한"], ["adhere", "고수하다 / 들러붙다"], ["adjacent", "인접한"], ["adolescent", "청소년"], ["adverse", "불리한 / 해로운"], ["aesthetic", "미적인"], ["affection", "애정"], ["affiliate", "제휴하다"], ["affirm", "단언하다"], ["affluent", "풍유로운"], ["aggravate", "악화시키다"], ["aggregate", "총합"], ["agile", "민첩한"], ["agony", "극심한 고통"], ["ailment", "질병"], ["akin", "유사한"], ["albeit", "비록 ~일지라도"], ["alienate", "소외시키다"], ["align", "정렬하다"], ["allege", "주장하다"], ["alleviate", "완화하다"], ["alliance", "동맹"], ["allot", "할당하다"], ["allude", "암시하다"], ["allure", "유혹 / 매력"], ["aloof", "냉담한"], ["altar", "제단"], ["altitude", "고도"], ["altruism", "이타주의"], ["amalgamate", "합병하다"], ["amass", "모으다"], ["ambiguous", "모호한"], ["ambivalent", "양면적인"], ["amble", "느긋하게 걷다"], ["ambush", "매복"], ["ameliorate", "개선하다"], ["amenable", "순응하는"], ["amenity", "편의 시설"], ["amiable", "상냥한"], ["amicable", "우호적인"], ["amid", "~의 한가운데에"], ["amnesty", "사면"], ["amplify", "증폭하다"], ["analogy", "비유 / 유추"], ["anarchy", "무정부 상태"], ["anatomy", "해부학"], ["ancestry", "혈통 / 가계"], ["anecdote", "일화"], ["anguish", "괴로움"], ["animate", "생기를 불어넣다"], ["animosity", "적개심"], ["annex", "합병하다"], ["annihilate", "전멸시키다"], ["annotate", "주석을 달다"], ["anonymous", "익명의"], ["antagonist", "적대자"], ["antecedent", "선행하는"], ["anthem", "국가 / 찬가"], ["anthology", "선집"], ["anthropology", "인류학"], ["antibiotic", "항생제"], ["antidote", "해독제"], ["antiquity", "고대 / 유물"], ["antithesis", "정반대"], ["apathy", "무관심"], ["aperture", "틈 / 조리개"], ["apex", "정점"], ["aphorism", "격언"], ["apocalypse", "대재앙"], ["appall", "섬뜩하게 하다"], ["apparatus", "기구 / 장치"], ["apparel", "의류"], ["appease", "달래다"], ["append", "덧붙이다"], ["appendix", "부록 / 맹장"], ["applaud", "칭찬하다"], ["applicable", "적용 가능한"], ["appraise", "감정하다 / 평가하다"], ["apprehend", "체포하다 / 이해하다"], ["apprentice", "견습생"], ["apprise", "알리다"], ["approbation", "승인 / 칭찬"], ["aptitude", "적성"], ["aquatic", "수생의"], ["arable", "경작할 수 있는"], ["arbiter", "중재자"], ["arbitrary", "자의적인"], ["arbitrate", "중재하다"], ["arcane", "신비로운 / 난해한"], ["archaeology", "고고학"], ["archaic", "고풍의"], ["archetype", "원형"], ["archive", "기록 보관소"], ["ardent", "열렬한"], ["arduous", "힘든 / 고된"], ["arena", "경기장 / 무대"], ["arid", "건조한"], ["aristocracy", "귀족 계급"], ["armistice", "휴전"], ["aroma", "향기"], ["arrogant", "오만한"], ["arsenal", "무기고"], ["articulate", "분명히 표현하다"], ["artifact", "유물 / 공예품"], ["artifice", "책략"], ["artisan", "장인"], ["ascendancy", "우세 / 지배권"], ["ascertain", "확인하다"], ["ascetic", "금욕적인"], ["ascribe", "~의 탓으로 돌리다"], ["aspiration", "포부 / 열망"], ["assail", "공격하다"], ["assassinate", "암살하다"], ["assault", "폭행 / 공격"], ["assent", "동의하다"], ["assertion", "단언 / 주장"], ["assiduous", "근면한"], ["assimilate", "동화하다 / 흡수하다"], ["assuage", "누그러뜨리다"], ["astute", "기민한 / 영악한"], ["asylum", "망명 / 보호소"], ["asymmetry", "비대칭"], ["atone", "속죄하다"], ["atrocity", "잔학 행위"], ["atrophy", "위축"], ["attenuate", "약화시키다"], ["attest", "증명하다"], ["attire", "복장"], ["audacious", "대담한"], ["audible", "들리는"], ["audit", "감사하다"], ["augment", "늘리다 / 증대하다"], ["augur", "조짐을 보이다"], ["august", "위엄 있는"], ["aura", "분위기 / 오라"], ["auspicious", "상서로운"], ["austere", "엄격한 / 검소한"], ["autonomy", "자율성"], ["auxiliary", "보조의"], ["avail", "도움이 되다"], ["avalanche", "눈사태"], ["avarice", "탐욕"], ["avenge", "복수하다"], ["aver", "단언하다"], ["averse", "싫어하는"], ["avert", "피하다 / 돌리다"], ["avid", "열렬한"], ["avocation", "부업 / 취미"]]};


// === data/assets-manifest.js ===
// 배경·몬스터·영웅·VFX·오디오·장비 에셋 경로 매니페스트
const BGS_SRC = {
  "meadow": "./assets_char/bg/meadow.webp",
  "desert": "./assets_char/bg/desert.webp",
  "tundra": "./assets_char/bg/tundra.webp",
  "castle": "./assets_char/bg/castle.webp",
  "forest": "./assets_char/bg/forest.webp",
  "field": "./assets_char/bg/field.webp",
  "sun_temple": "./assets_char/bg/sun_temple.webp",
  "ice_fortress": "./assets_char/bg/ice_fortress.webp",
  "dragon_castle": "./assets_char/bg/dragon_castle.webp"
};
const HERO_AUDIO_SRC = {
  "knight": {
    "v_attack": "./assets_ui/audio/knight/v_attack.mp3",
    "v_hit": "./assets_ui/audio/knight/v_hit.mp3",
    "v_death": "./assets_ui/audio/knight/v_death.mp3",
    "v_victory": "./assets_ui/audio/knight/v_victory.mp3",
    "s_attack": "./assets_ui/audio/knight/s_attack.mp3",
    "s_ultimate": "./assets_ui/audio/knight/s_ultimate.mp3",
    "v_ultimate": "./assets_ui/audio/knight/v_ultimate.mp3"
  },
  "archer": {
    "v_attack": "./assets_ui/audio/archer/v_attack.mp3",
    "v_ultimate": "./assets_ui/audio/archer/v_ultimate.mp3",
    "v_hit": "./assets_ui/audio/archer/v_hit.mp3",
    "v_death": "./assets_ui/audio/archer/v_death.mp3",
    "v_victory": "./assets_ui/audio/archer/v_victory.mp3",
    "s_attack": "./assets_ui/audio/archer/s_attack.mp3",
    "s_ultimate": "./assets_ui/audio/archer/s_ultimate.mp3"
  },
  "mage": {
    "v_attack": "./assets_ui/audio/mage/v_attack.mp3",
    "v_hit": "./assets_ui/audio/mage/v_hit.mp3",
    "v_death": "./assets_ui/audio/mage/v_death.mp3",
    "v_victory": "./assets_ui/audio/mage/v_victory.mp3",
    "s_attack": "./assets_ui/audio/mage/s_attack.mp3",
    "s_ultimate": "./assets_ui/audio/mage/s_ultimate.mp3",
    "v_ultimate": "./assets_ui/audio/mage/v_ultimate.mp3"
  }
};
const MONS_SRC = {
  "slime": "./assets_char/monsters/slime.webp",
  "goblin": "./assets_char/monsters/goblin.webp",
  "golem": "./assets_char/monsters/golem.webp",
  "dragon": "./assets_char/monsters/dragon.webp",
  "potion": "./assets_char/monsters/potion.webp",
  "orc": "./assets_char/monsters/orc.webp",
  "skeleton": "./assets_char/monsters/skeleton.webp",
  "sphinx": "./assets_char/monsters/sphinx.webp",
  "demon_lord": "./assets_char/monsters/demon_lord.webp",
  "lich": "./assets_char/monsters/lich.webp",
  "hydra": "./assets_char/monsters/hydra.webp",
  "emperor": "./assets_char/monsters/emperor.webp"
};
const MONS_DEATH_SRC = {
  "slime": "./assets_char/monsters/death_slime.webp",
  "goblin": "./assets_char/monsters/death_goblin.webp",
  "golem": "./assets_char/monsters/death_golem.webp",
  "dragon": "./assets_char/monsters/death_dragon.webp"
};
const HERO_STRIPS_SRC = {
  "knight": {
    "idle": "./assets_char/heroes/knight/idle.webp",
    "walk": "./assets_char/heroes/knight/walk.webp",
    "run": "./assets_char/heroes/knight/run.webp",
    "attack1": "./assets_char/heroes/knight/attack1.webp",
    "ultimate": "./assets_char/heroes/knight/ultimate.webp",
    "hurt": "./assets_char/heroes/knight/hurt.webp",
    "death": "./assets_char/heroes/knight/death.webp",
    "victory": "./assets_char/heroes/knight/victory.webp"
  },
  "archer": {
    "idle": "./assets_char/heroes/archer/idle.webp",
    "walk": "./assets_char/heroes/archer/walk.webp",
    "run": "./assets_char/heroes/archer/run.webp",
    "attack1": "./assets_char/heroes/archer/attack1.webp",
    "ultimate": "./assets_char/heroes/archer/ultimate.webp",
    "hurt": "./assets_char/heroes/archer/hurt.webp",
    "death": "./assets_char/heroes/archer/death.webp",
    "victory": "./assets_char/heroes/archer/victory.webp"
  },
  "mage": {
    "idle": "./assets_char/heroes/mage/idle.webp",
    "walk": "./assets_char/heroes/mage/walk.webp",
    "run": "./assets_char/heroes/mage/run.webp",
    "attack1": "./assets_char/heroes/mage/attack1.webp",
    "ultimate": "./assets_char/heroes/mage/ultimate.webp",
    "hurt": "./assets_char/heroes/mage/hurt.webp",
    "death": "./assets_char/heroes/mage/death.webp",
    "victory": "./assets_char/heroes/mage/victory.webp"
  }
};
const HERO_PORTRAITS_SRC = {
  "knight": "./assets_char/heroes/knight/portrait.webp",
  "archer": "./assets_char/heroes/archer/portrait.webp",
  "mage": "./assets_char/heroes/mage/portrait.webp"
};
const HERO_FULL_SRC = {
  "knight": "./assets_char/heroes/knight/full.webp",
  "archer": "./assets_char/heroes/archer/full.webp",
  "mage": "./assets_char/heroes/mage/full.webp"
};
const HERO_VFX_SRC = {
  "archer": {
    "normal": "./assets_char/heroes/archer/vfx_normal.webp",
    "ultimate": "./assets_char/heroes/archer/vfx_ultimate.webp"
  },
  "mage": {
    "normal": "./assets_char/heroes/mage/vfx_normal.webp",
    "ultimate": "./assets_char/heroes/mage/vfx_ultimate.webp"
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
  "k_weapon_1": "./assets_ui/items/k_weapon_1.webp",
  "k_weapon_2": "./assets_ui/items/k_weapon_2.webp",
  "k_weapon_3": "./assets_ui/items/k_weapon_3.webp",
  "k_weapon_4": "./assets_ui/items/k_weapon_4.webp",
  "k_weapon_5": "./assets_ui/items/k_weapon_5.webp",
  "k_armor_1": "./assets_ui/items/k_armor_1.webp",
  "k_armor_2": "./assets_ui/items/k_armor_2.webp",
  "k_armor_3": "./assets_ui/items/k_armor_3.webp",
  "k_armor_4": "./assets_ui/items/k_armor_4.webp",
  "k_helm_1": "./assets_ui/items/k_helm_1.webp",
  "k_helm_2": "./assets_ui/items/k_helm_2.webp",
  "k_helm_3": "./assets_ui/items/k_helm_3.webp",
  "k_helm_4": "./assets_ui/items/k_helm_4.webp",
  "k_cape_1": "./assets_ui/items/k_cape_1.webp",
  "k_cape_2": "./assets_ui/items/k_cape_2.webp",
  "k_cape_3": "./assets_ui/items/k_cape_3.webp",
  "k_cape_4": "./assets_ui/items/k_cape_4.webp",
  "k_pet_1": "./assets_ui/items/k_pet_1.webp",
  "k_pet_2": "./assets_ui/items/k_pet_2.webp",
  "k_pet_3": "./assets_ui/items/k_pet_3.webp",
  "k_pet_4": "./assets_ui/items/k_pet_4.webp",
  "a_weapon_1": "./assets_ui/items/a_weapon_1.webp",
  "a_weapon_2": "./assets_ui/items/a_weapon_2.webp",
  "a_weapon_3": "./assets_ui/items/a_weapon_3.webp",
  "a_weapon_4": "./assets_ui/items/a_weapon_4.webp",
  "a_armor_1": "./assets_ui/items/a_armor_1.webp",
  "a_armor_2": "./assets_ui/items/a_armor_2.webp",
  "a_helm_1": "./assets_ui/items/a_helm_1.webp",
  "a_helm_2": "./assets_ui/items/a_helm_2.webp",
  "a_cape_1": "./assets_ui/items/a_cape_1.webp",
  "a_pet_1": "./assets_ui/items/a_pet_1.webp",
  "m_weapon_1": "./assets_ui/items/m_weapon_1.webp",
  "m_weapon_2": "./assets_ui/items/m_weapon_2.webp",
  "m_weapon_3": "./assets_ui/items/m_weapon_3.webp",
  "m_weapon_4": "./assets_ui/items/m_weapon_4.webp",
  "m_armor_1": "./assets_ui/items/m_armor_1.webp",
  "m_armor_2": "./assets_ui/items/m_armor_2.webp",
  "m_helm_1": "./assets_ui/items/m_helm_1.webp",
  "m_helm_2": "./assets_ui/items/m_helm_2.webp",
  "m_cape_1": "./assets_ui/items/m_cape_1.webp",
  "m_pet_1": "./assets_ui/items/m_pet_1.webp"
};


// === data/stages.js ===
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
