# 워즈 퀘스트 (Words Quest) v13 — 배포 가이드

초1~중3 9레벨(790단어) 밝은 2D 판타지 횡스크롤 영단어 액션 RPG PWA입니다.

## 포함된 파일
- `index.html` : 워즈 퀘스트 v13 단일 파일 웹앱 (신규 성기사·여성 궁수 풀 모션, 밝은 2D 판타지 배경 4종 & UI 이미지 에셋 4종, 더블/보스 피니시 필살기, 물약 흡수 모션, 풀사이즈 영웅 선택 포함)
- `manifest.json` / `sw.js` : 모바일 홈 화면 설치용 PWA 설정 파일
- `Code.gs` : Google Sheets 연동 Apps Script v3 완성본 (`users` 시트 + `play_logs` 시트 자동 생성)

## 1단계: Google Apps Script 백엔드 배포 (`Code.gs`)
1. `초등 영단어 횡스크롤 게임 DB` 구글 스프레드시트 → **[확장 프로그램] → [Apps Script]** 이동
2. 기존 코드를 지우고 `Code.gs` 전체를 붙여넣은 뒤 저장(`Ctrl+S`)
3. **[배포] → [새 배포] → 웹 앱** 선택 → 액세스 권한을 **모든 사용자**로 설정 후 배포
4. 발급된 웹 앱 URL(`https://script.google.com/macros/s/.../exec`) 복사

## 2단계: GitHub Pages 업로드
1. GitHub 저장소 루트에 `index.html`, `manifest.json`, `sw.js` 3개 파일을 업로드 (선택: `index.html`의 `const DEFAULT_GAS_URL = '';`에 1단계 URL을 미리 넣어두면 모든 기기에서 자동 연결됩니다)
2. 저장소 **[Settings] → [Pages] → Branch: `main` / `/ (root)`** 저장
3. 배포된 사이트 접속 후 우측 상단 **⚙ 설정**에서 Apps Script URL을 입력하고 **🧪 연결 테스트**를 눌러 `✅ 백엔드 연결 성공` 확인
