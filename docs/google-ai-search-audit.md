# CLAMOA — Google AI 검색 매뉴얼 적용 점검

점검일: 2026-12-29 한국시간. 대상: https://clamoa.com 및 개발 미리보기. 첨부 매뉴얼과 Google 공식 원문, 실제 HTTP 응답, Search Console 저장 검사 결과를 비교했다. 기술 검사 합격은 검색 순위·색인·AI 인용 보장이 아니다.

공식 원문: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

## 1. 이미 적용된 항목

| 매뉴얼 항목 | 확인된 적용 | 근거와 한계 |
|---|---|---|
| 명확한 기술 구조 | 주요 콘텐츠가 서버 HTML에 포함됨. 제목·설명·canonical·og:url·H1 제공 | 공개 사이트와 미리보기의 사이트맵 114개 URL 검사. 로그인·문의 제출 없이 GET만 사용 |
| 크롤링 허용 | robots.txt 전체 허용 및 사이트맵 안내 | 공개 200 응답. Google 사이트맵 오류 0·경고 0, 마지막 다운로드 2026-12-24 |
| 색인 대상 분류 | 완성된 Markdown 글을 공개 데이터·사이트맵에 포함하고 미완성 글의 noindex 원칙 유지 | 현재 published 원고 4개, draft 0개. HTTP 검사로 실제 Google 색인을 대신 판단하지 않음 |
| 다국어·중복 제어 | 6개 언어 자기 canonical, 상호 hreflang | 검사 대상에서 상호 연결 실패 0·미검사 alternate 0 |
| 오류 페이지 | 없는 주소가 실제 404 응답 | 고정된 존재하지 않는 검사 URL로 확인 |
| 이해 가능한 본문 | CLAMO.AI 서비스·진행 방식·FAQ 제공 | PC 1280px·모바일 402px에서 제목·FAQ 펼침·가로 넘침 없음 확인 |
| 구조화 데이터 정확성 | Organization·WebSite·LocalBusiness·Service 등 기존 데이터 유지. CLAMO.AI FAQ 공유 원천 사용 | 이번 전수 검사는 JSON 구문 검사이며 schema 전체 필드 검증이나 Google 리치 결과 테스트는 아님 |
| 이미지·원고 | 기존 아카이브 이미지·블로그 썸네일·본문 이미지와 출처 작성 구조 유지 | 이미지 사용권과 개별 원고의 모든 인용 사실을 이번 작업에서 검증하지는 않음 |
| 기본 검색 계측 | Search Console 연결과 실제 검색 데이터 제공 | 단일 기간 스냅샷. 추세·원인·전환은 단정하지 않음 |

## 2. 이번에 추가 적용한 항목

| 작업 | 실행 결과 |
|---|---|
| 검색 요약 표시 적격성 점검 | 기존 읽기 전용 감사에 robots·googlebot 메타와 X-Robots-Tag 검사를 추가. noindex·none·nosnippet·max-snippet:0을 검출하며 다른 봇 전용 헤더는 Google 제한으로 오인하지 않음 |
| 회귀 테스트 | 네트워크 없는 Python 검사 9개와 기존 Bun 테스트 연결 추가. 기본 허용·Google 전용 제한·다른 봇 제한·제한 우선 적용을 검증 |
| 공유 이미지 정보 정확성 | 기존 이미지 실제 크기 1344×768과 다르게 선언된 1200×630을 root·다국어 공유 메타에서 수정. 이미지 자체·레이아웃·디자인·문구 변경 없음 |
| 재사용 SEO/GEO 가이드 | Google은 llms 파일을 사용하지 않는다는 점, 요약 제한 검사, AI 전용 성과와 전체 성과의 중복 합산 금지, 강제 청킹·키워드 변형 대량 생성 금지 기준 보강 |
| Claude Code 원고 기준 | 제공된 실제 경험·근거를 우선하고 AI 보조 원고는 사실·출처 검토 후 공개하도록 작성 지침 보강. 기존 글을 임의로 재작성하지 않음 |

llms.txt·llms-full.txt와 기존 FAQ 스키마는 삭제하지 않았다. 다른 시스템을 위한 선택적 자료 또는 기존 콘텐츠 표현으로 유지하되 Google AI 검색 최적화의 필수 조건이나 순위 요소로 취급하지 않는다. AI 봇의 학습 허용과 Google 검색 접근은 같은 개념이 아니다.

## 3. 실제 Google 검색 현황

Search Console 기간: 2026-11-28 ~ 2026-12-25, 최근 완료된 28일.

| 범위 | 클릭 | 노출 | CTR | 평균 순위 |
|---|---:|---:|---:|---:|
| 전체 검색 | 60 | 1,436 | 4.18% | 7.60 |
| AI Overviews + AI Mode 합산 | 19 | 241 | 7.88% | 제공되지 않음 |

AI 검색 수치는 전체 검색에 이미 포함되어 있다. 두 행을 더하지 않는다. 이전 기간과 비교하지 않았으므로 상승·하락이나 이번 변경의 효과를 주장하지 않는다.

- 홈페이지: Google 저장 결과 “Submitted and indexed”, 마지막 크롤링 2026-12-21. Google canonical은 https://clamoa.com.
- CLAMO.AI: `https://clamoa.com/clamo-ai`의 저장 결과는 “URL is unknown to Google”. 공개 HTTP는 200이며 사이트맵과 내부 링크에 존재하지만, Google 색인 완료는 확인되지 않았다.
- URL Inspection API 읽기는 실시간 URL 테스트·색인 요청·재크롤링 요청이 아니다. 이번 작업에서는 이를 요청하거나 게시하지 않았다.
- Google 사이트맵의 제출 URL 개수는 응답 당시 113, 현재 공개 XML URL은 114였다. 제출 개수 차이만으로 원인이나 미색인 URL을 추정하지 않는다. deprecated indexed 값은 판단에 사용하지 않았다.
- SEO 탭의 저장 스캐너는 오래되었거나 미실행 상태여서 현재 합격 근거로 사용하지 않았다.

## 4. 아직 필요한 작업과 기다리는 자료

| 우선순위 | 남은 작업 | 필요한 조건 |
|---|---|---|
| 높음 | CLAMO.AI 색인 확인 | Search Console에서 해당 URL 실시간 검사·색인 요청 후 저장 결과 재확인. 이 API는 요청 기능을 제공하지 않음 |
| 높음 | 고유한 쇼룸·AX 경험 콘텐츠 | 공개 가능한 실제 프로젝트 목표, 수행 내용, 결과 근거, 사진 사용 허가. 자료 없이 성과 수치·고객명·후기를 생성하지 않음 |
| 중간 | 반복 성과 비교 | 최근 28일 vs 이전 28일의 페이지·언어·기기별 전체/AI 검색 데이터. 이번에는 단일 기간 기준선만 확인 |
| 중간 | 실사용 성능 | PSI/CrUX/Search Console의 LCP·INP·CLS 자료. 브라우저 화면 확인을 CWV 합격으로 보고하지 않음 |
| 중간 | 지역 비즈니스·소셜 속성 | 실제 Google Business Profile 및 Instagram·영상 플랫폼 속성 접근 권한·등록 상태. 이번 연결 목록만으로 설정 완료 여부를 확인할 수 없음 |
| 중간 | 공유 이미지 용량 | 기존 공유 이미지 약 792KB. 실제 크기 메타는 수정했지만 이미지 재제작·압축·교체는 하지 않음 |
| 별도 검토 | Google 생성형 AI 포함 설정 | 실제 AI 실적은 확인했지만 계정의 설정 화면 자체는 조회하지 않음. 설정을 임의 변경하지 않음 |

상품을 직접 판매하는 페이지가 아닌 PR/AX 상담 사이트에 Merchant Center·UCP를 억지로 추가하지 않았다. 새 AI 전용 페이지·숨김 키워드·가짜 외부 언급·불필요한 FAQ도 만들지 않았다.

## 5. 최종 검증

- 공개 사이트: 사이트맵 114개 URL, HTTP·서버 HTML·검색 요약 제한 내부 검사 1,260/1,260 통과.
- 수정 후 미리보기: 사이트맵 114개 URL, 같은 내부 검사 1,260/1,260 통과.
- 양쪽 모두 hreflang 상호 연결 실패 0, 미검사 target 0, 존재하지 않는 검사 URL 404.
- 6개 언어 홈과 CLAMO.AI의 SSR 공유 이미지 크기 메타 1344×768 확인.
- `bun test scripts/*.test.*`: 11개 통과, 실패 0. 그 안에 새 Python 검사 9개 실행 포함.
- `bun run blog:check`: published 원고 4개 검사 통과.
- 최신 플랫폼 자동 빌드 로그: build OK. 별도 타입 검사 명령은 실행하지 않음.
- CLAMO.AI PC·모바일 FAQ 동작 확인, pageerror 0. 이는 전체 사이트의 모든 브라우저 동작 검증은 아님.
- 디자인·화면 문구·문의 전달·UTM·분석 이벤트는 변경하지 않음. 문의 폼 제출 없음. 게시 없음.
- 수정한 메타정보는 다음 게시 후 공개 사이트에 반영됨. 공개 사이트 감사는 이번 변경 이전 게시본을 대상으로 함.

## 6. 변경 파일

- `src/routes/__root.tsx`
- `src/i18n/config.ts`
- `scripts/check-seo.py`
- `scripts/seo-audit.test.ts`
- `scripts/test-seo-audit.py`
- `CLAUDE.md`
- `docs/seo-geo-optimization.md`
- `docs/google-ai-search-audit.md`
- `roadmap.md`