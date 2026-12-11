# 홈 첫 화면 배경 이미지 추가

## 목표
홈 첫 화면(현재 흰 배경)에 압구정 패션 PR 쇼룸 분위기의 새 이미지를 배경으로 넣어 CLAMOA를 대표하는 인상을 만듭니다. 문구와 버튼, 오른쪽 네온 카드는 그대로 둡니다.

## 이미지
- 새로 1장 제작: 압구정의 미니멀한 패션 PR 쇼룸 내부. 행거에 걸린 의상, 콘크리트·흑백 톤, 자연광, 사람·글자·로고 없음. 가로형 고해상도.
- 홈 색상(검정·아이보리·네온)과 어울리도록 차분한 흑백 계열로.

## 화면 구성
- 첫 화면 전체에 이미지를 꽉 차게 깔고, 위에 어두운 반투명 막을 덮어 제목을 밝은 색으로 읽히게 함.
- 제목·설명·버튼 색을 밝은 배경용에서 어두운 배경용으로 바꿈(네온 강조선, 네온 카드 유지).
- PC·모바일 모두 확인, 6개 언어 홈에 동일 적용.

## Technical details
- `lovable image generate`로 생성 → `lovable-assets create`로 `src/assets/hero-showroom.jpg.asset.json` 저장.
- `HomePage.tsx` Hero `<section>`을 `relative overflow-hidden`으로, `<img>` absolute `object-cover` + `fetchpriority="high"`(첫 화면이라 lazy 금지), 위에 `bg-deep-ink/60` 오버레이; 텍스트 `text-surface`, 버튼 테두리/색 대비 조정.
- 기존 `reveal`은 유지, alt 텍스트는 장식용이 아니라 "CLAMOA 압구정 패션 PR 쇼룸".
- Playwright로 1280·390 폭 스크린샷 확인, 빌드 로그 확인, 커밋. 게시는 하지 않음.
