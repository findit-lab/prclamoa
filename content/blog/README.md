# CLAMOA 블로그 원고

Claude Code 또는 사람이 이 폴더에 Markdown 파일을 추가하면 기존 `/insights`·`/journal`에 글이 연결됩니다. 예시 템플릿과 `_`로 시작하는 파일은 공개하지 않습니다.

## 새 글 만들기

```bash
bun run blog:new -- --locale ko --slug showroom-pr-checklist --title "쇼룸 PR 준비 사항"
# 검토 후 공개하려면 --draft 추가
bun run blog:new -- --locale en --slug korea-pr-guide --title "Korea PR Guide" --draft
```

지원 언어와 공개 주소:

| locale | 폴더 | 공개 주소 |
|---|---|---|
| ko | `content/blog/ko` | `/insights/<slug>` |
| en | `content/blog/en` | `/en/journal/<slug>` |
| ja | `content/blog/ja` | `/ja/journal/<slug>` |
| zh | `content/blog/zh` | `/zh/journal/<slug>` |
| vi | `content/blog/vi` | `/vi/journal/<slug>` |
| th | `content/blog/th` | `/th/journal/<slug>` |

`_template.md`를 복사해도 됩니다. 파일 이름은 소문자 영문·숫자·하이픈만 사용하고, 파일 이름이 곧 URL의 slug입니다. 같은 언어의 기존 글이나 다른 Markdown 글과 slug가 겹치면 생성이 중단됩니다.

## 필수 정보

```yaml
---
title: "화면과 SEO에 사용할 실제 제목"
excerpt: "목록·검색 설명·도입부에 함께 쓰는 사실 기반 요약"
category: "BRAND GUIDE"
status: published # published 또는 draft
publishedAt: 2026-12-14
updatedAt: 2026-12-14
serviceSlug: celebrity-seeding # 선택; 실제 서비스 slug만 가능
serviceLabel: "셀럽 협찬(Celebrity Seeding)" # serviceSlug가 있으면 필수
thumbnail: "/images/blog/example/cover.jpg" # 선택; 목록 썸네일
---
```

- frontmatter 값은 한 줄에 씁니다. 큰따옴표 문자열을 권장합니다.
- `published`는 검증 통과 후 공개 데이터에 포함되고, `draft`는 목록·상세·사이트맵에서 모두 제외됩니다.
- 본문 첫 문단으로 시작하고 `##` 소제목을 하나 이상 씁니다. 본문에 `#` H1은 쓰지 않습니다. 페이지 제목이 유일한 H1입니다.
- 문단, H2/H3, 목록, 굵은 글씨, 링크, 인용, 이미지를 지원합니다. 원시 HTML은 허용하지 않습니다.
- 링크는 `https://`, `/`, `#`, `mailto:`만 사용합니다. 이미지는 `https://` 또는 `/`로 시작하고 대체 텍스트가 필요합니다.
- `thumbnail`을 지정하면 블로그 목록 카드에 16:9 썸네일로 표시합니다. 실제 존재하는 이미지의 `/` 경로 또는 `https://` URL을 사용합니다.
- 실제로 확인하지 않은 고객사, 성과, 수치, 날짜, 외부 인용을 만들지 않습니다. `updatedAt`은 내용을 실제로 고친 날짜에만 변경합니다.
- 각 언어는 자동 번역본을 그대로 쓰지 말고 해당 언어의 제목·요약·본문·서비스명을 작성합니다. 같은 slug의 번역 글이 있는 언어끼리만 hreflang으로 연결됩니다.

## 검증과 반영

```bash
bun run blog:build                 # 원고 검증 + src/data/blog/generated.ts 생성
bun test scripts/*.test.*          # 규칙·렌더링 테스트
bun run blog:check                 # 생성 결과가 최신인지 확인
oj typecheck -b --noEmit            # 앱 타입 검사
```

일반 사이트 빌드 전에도 `blog:build`가 실행됩니다. Claude Code는 원고와 생성 파일을 함께 Git에 반영합니다. Git 반영과 공개 사이트 게시는 다르며, 공개 반영은 기존 Lovable Publish 절차를 따릅니다.
