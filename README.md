# 워즈 퀘스트 (Words Quest) v31 — 모듈화 아키텍처

단일 대용량 `index.html` 구조를 주제별 소스 파일(모든 소스 파일 100KB 이하)과 독립 바이너리 에셋 폴더(`assets/`)로 전면 분리했습니다. 별도 빌드 과정 없이 GitHub Pages에 그대로 업로드하여 실행할 수 있습니다.

## 폴더 구조
- `index.html` — 시맨틱 마크업 및 모듈 로더
- `css/` — `theme.css`(UI 에셋 경로), `base.css`(판타지 UI 컴포넌트), `battle.css`(모바일 1스크린 전투 레이아웃)
- `data/` — `vocab.js`(1,450 영단어), `assets-manifest.js`(에셋 경로·메타), `cosmetics.js`(장비 카탈로그), `stages.js`(9개 스테이지)
- `js/` — `assets.js`(지연 로딩/메모리 해제), `auth-cloud.js`(인증/클라우드 동기화), `ui-lobby.js`(영웅 선택/로비), `shop-inventory.js`(인벤토리/상점), `audio.js`(음성 풀/BGM/TTS), `systems.js`(토스트/업적/결과/도감), `battle-engine.js`(전투 로직), `battle-renderer.js`(30FPS 캔버스 렌더러), `main.js`(이벤트/부트스트랩)
- `assets/` — `ui/`, `bg/`, `heroes/`, `monsters/`, `items/`, `audio/` 독립 파일
- `Code.gs`, `sw.js` (`words-quest-v31-cache`), `manifest.json`
