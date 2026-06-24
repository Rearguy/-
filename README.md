# 효과적인 논문 쓰기 — 강의 랜딩페이지

전임의·전공의 대상 "효과적인 논문 쓰기 2시간 완성 클래스" 강의 신청 랜딩페이지입니다.

## 구성
- `index.html` — 랜딩페이지 (단일 HTML, 외부 빌드 불필요)
- `google-apps-script.gs` — 수강 신청 데이터를 Google Sheets에 저장하는 Apps Script
- `google-sheets-연동가이드.md` — Google Sheets 연동 설정 가이드

## 주요 기능
- 히어로 / 수강 이유 / 추천 대상 / 커리큘럼 / 강사 소개 / 후기 / FAQ / 가격·신청 섹션
- 수강 신청 모달 (입력 → 확인 → 완료) + Google Sheets 자동 저장 연동

## 배포
정적 사이트로, 별도 빌드 없이 `index.html`을 그대로 서빙합니다. (Vercel: Framework Preset = Other)
