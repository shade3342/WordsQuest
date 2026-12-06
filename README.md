# 워즈 퀘스트 (Words Quest) v34 — GitHub 웹 업로드 최적화판

모든 하위 폴더의 파일 수를 **100개 미만**으로, 모든 소스 파일 용량을 **100KB 미만**으로 정리한 GitHub 웹 업로드 최적화 패키지입니다.

## 폴더 구조
- 루트 (`/`): `index.html`, `app.css`, `manifest.json`, `sw.js`, `Code.gs`, `icon-192.png`, `icon-512.png`, `README.md` (8개)
- `js/`: 통합 소스 파일 4~5개 (각 100KB 미만)
- `assets_char/`: 영웅·몬스터·배경 이미지 (59개)
- `assets_ui/`: 판타지 UI·아이템 아이콘·오디오 (77개)

## GitHub 웹 UI 업로드 방법 (총 3회 드래그)
1. **1차 업로드**: 루트 파일 전체 + `js` 폴더를 함께 드래그 → `Commit changes`
2. **2차 업로드**: `assets_char` 폴더 통째로 드래그 (59개) → `Commit changes`
3. **3차 업로드**: `assets_ui` 폴더 통째로 드래그 (77개) → `Commit changes`
