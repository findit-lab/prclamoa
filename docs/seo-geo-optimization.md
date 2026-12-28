# SEO / GEO Optimization — Lovable 개발·검증 가이드

작성 기준일: 2026-12-29. 다른 프로젝트에 첨부하고 아래 절차로 개발·검증을 요청한다. 문서의 목표는 검색과 AI가 읽을 수 있는 사이트를 만들고 성과를 계측하는 것이며, 순위·색인·AI 추천을 보장하는 것이 아니다.

## 1. 먼저 구분할 것

- SEO: 검색엔진 접근, 색인 적격성, 검색 노출·클릭·전환.
- GEO: 검색을 사용하는 생성형 AI 답변에서 브랜드 언급, 정확한 정보 전달, 출처 인용, 방문·전환.
- 기술 검사 통과율과 실제 검색 성과는 별개다. Lighthouse SEO 100점도 순위 1위 또는 완전한 최적화를 뜻하지 않는다.
- SSR은 원본 HTML에 정보를 실을 수 있는 구조다. 모든 페이지가 실제로 그렇게 렌더링되는지는 각각 검사한다.
- robots Allow는 접근 정책일 뿐 크롤링·학습·추천 보장이 아니다. 검색용 봇과 학습용 봇의 허용은 운영자 정책에 따라 별도로 결정한다.
- llms.txt와 llms-full.txt는 다른 시스템을 위한 선택적 제안 형식이다. Google Search는 이 파일을 사용하지 않으며, Google 검색·AI 검색의 가시성이나 순위를 높이거나 낮추지 않는다. 모든 AI 서비스가 읽는 표준으로 취급하지 않는다.
- FAQPage는 화면에 있는 정확한 FAQ를 표현할 수 있지만 일반 상업 사이트의 Google FAQ 리치 결과를 약속하지 않는다. 유효한 기존 FAQPage는 유지하되 점수를 올리기 위해 FAQ를 만들어 넣지 않는다.

## 2. 개발 전 필수 입력

확인된 브랜드명, 정식 도메인, 타깃 고객·시장, 우선 서비스, 실제 연락처, 공개 가능한 사례·근거, 지원 언어·우선순위를 받는다. 없는 실적·수치·인증·저자·주소·영업시간은 만들지 않는다. 도메인이 미정이면 가짜 도메인 대신 확정 후 canonical·사이트맵 설정을 완료한다.

기존 사이트는 변경 전 공개 URL, 200/리다이렉트/404, noindex, canonical, sitemap, robots, 원본 HTML, 검색 실적을 기록한다. 기존 UTM·문의 전송·전환 이벤트·외부 연결을 보존한다. 수정과 게시를 구분하고 사용자 승인 없이 게시하지 않는다.

## 3. 구현 순서

1. 공개 페이지와 비공개 페이지를 분류하고 URL 목록을 만든다.
2. 주요 페이지에 서버 HTML 제목·설명·본문·실제 링크를 제공한다.
3. 페이지별 고유 metadata, self-canonical, og:url을 정렬한다.
4. 실제 콘텐츠에 맞는 구조화 데이터를 같은 데이터 원천에서 만든다.
5. 색인 대상만 사이트맵에 넣고 robots 및 리다이렉트·404를 검증한다.
6. 다국어는 언어별 콘텐츠·주소·메타·상호 hreflang을 함께 검증한다.
7. 선택적으로 llms 파일에 검증된 공개 정보만 정리한다.
8. 자동 HTTP 검사, 성능 검사, Search Console 및 AI 질의 측정을 서로 분리해서 수행한다.

## 4. 페이지 및 metadata 기준

- 공개 핵심 페이지는 로그인 없이 200 응답, 의미 있는 원본 HTML H1·본문을 제공한다. 빈 앱 껍데기나 숨겨진 reveal 콘텐츠를 본문 접근성 검증 없이 합격 처리하지 않는다.
- 없는 페이지는 실제 404/410을 반환한다. 200 + “없음”은 soft 404 위험이다.
- 변경된 공개 경로는 관련 새 페이지로 301/308을 적용한다. 전부 홈으로 보내지 않는다.
- 각 페이지에 고유 title·description, 정확한 self-canonical 1개, canonical과 일치하는 og:url, og:title·description·type, 적절한 공유 이미지와 Twitter card를 제공한다.
- title·description 길이는 엄격한 순위 공식이 아니다. 중복·잘림·검색 의도 충족 여부를 확인한다.
- 공유 이미지는 공개 절대 URL, 권장 1200×630, 작은 파일 용량으로 실제 다운로드 크기를 확인한다.
- navigation은 실제 링크를 제공한다. 해시 섹션은 독립 페이지의 검색·공유 주소를 대체하지 않는다.
- UTM 등 추적 매개변수는 canonical에서 제외한다. 의미 있는 다른 콘텐츠는 임의로 홈 canonical로 합치지 않는다.
- 미완성·중복·비공개 페이지는 필요에 따라 noindex 처리하고 사이트맵·hreflang에서 제외한다. noindex를 읽어야 하는 페이지를 robots로 동시에 차단하지 않는다.
- Google AI 검색 노출의 기반은 Google 색인과 검색 요약 표시 적격성이다. robots·googlebot 메타와 X-Robots-Tag의 noindex·nosnippet·max-snippet:0을 함께 검사하되, 의도한 제한은 승인 없이 제거하지 않는다. 부분 data-nosnippet과 unavailable_after 등은 별도 수동 검토한다.

## 5. Lovable / TanStack Start 구현 규칙

- 기존 구조를 유지하고 `createFileRoute(...).head()`에서 페이지별 `meta`, `links`, `scripts`를 반환한다.
- title은 `meta: [{ title: "..." }]`로 설정한다. top-level title로 이동하지 않는다.
- canonical은 leaf route에서만 제공한다. root와 leaf의 중복 canonical을 피한다.
- 부모 route는 Outlet을 렌더링한다. 목록 페이지는 index route로 분리해서 상세 URL이 목록을 보여주지 않도록 한다.
- JSON-LD는 `head().scripts`의 `application/ld+json`으로 원본 HTML head에 제공한다. 새 기능은 서버 HTML과 실제 브라우저를 별도로 검증한다.
- hydration mismatch, 무작위 SSR 데이터, 브라우저 전용 API의 서버 사용을 검사한다. 검사 도구가 HTML을 읽었다는 이유만으로 브라우저 동작까지 합격 처리하지 않는다.
- 기존 메타 관리 방식을 확장하고 또 다른 메타 라이브러리를 덧붙이지 않는다.

## 6. 구조화 데이터

- Organization: 실제 브랜드·URL·로고·sameAs, 안정적인 `/#organization` ID.
- WebSite: 홈페이지에서 사이트명·정식 root URL·`/#website` ID, publisher의 Organization ID 연결. 실존하지 않는 검색 기능의 SearchAction을 추가하지 않는다.
- LocalBusiness: 실제 주소·전화만 사용하고 화면 또는 검증된 사업 정보에 없는 영업시간·가격을 추정하지 않는다.
- Service: 실제 서비스 페이지 URL·설명, provider의 Organization ID.
- Article: 실제 본문·제목·저자·게시/수정일을 사용한다. 가짜 저자나 오늘 날짜 자동 갱신을 하지 않는다.
- BreadcrumbList: 실제 계층·절대 URL을 사용한다.
- FAQPage: 보이는 질문·답변 데이터와 정확히 같은 원천으로 생성한다. 보이지 않는 FAQ·과장된 답변을 추가하지 않는다.
- Schema Markup Validator로 일반 schema를, Google Rich Results Test로 지원되는 리치 결과 적격성을 확인한다. 두 검사 결과를 혼동하지 않는다. 필수 오류 0을 목표로 하고 선택 필드 경고는 사실에 맞는 정보가 있을 때만 보완한다.

## 7. 다국어

- locale registry에 URL prefix, BCP47, html lang/dir, OG locale, 표시명을 정의한다.
- 실제 언어로 완성된 indexable 200 페이지만 상호 hreflang + x-default에 포함한다.
- 각 언어는 자기 canonical·og:url·제목·설명을 갖는다. 한국어로 canonical을 몰지 않는다.
- noindex·404·미번역 페이지는 alternate 대상에서 제외한다. 번역되지 않은 페이지를 다른 언어의 대체 페이지로 연결하지 않는다.
- 하나의 공개 사이트맵 진입점과 언어별 xhtml alternate를 사용한다.
- 검색 의도·용어·CTA를 현지화한다. 국가별 법률·고위험 표현은 현지 검토가 필요하다고 표시한다.
- Geo-IP/Accept-Language 강제 이동은 기본으로 적용하지 않는다. 사용자가 언어를 선택하게 한다.

## 8. GEO 콘텐츠 및 AI 접근

- 회사 소개는 누가, 누구에게, 어떤 서비스를, 어디서 제공하는지 확인 가능한 표현으로 작성한다.
- 사례는 목표 → 실행 서비스 → 확인 가능한 결과 → 활용으로 설명하고 허가된 근거를 연결한다.
- 질문에 직접 답하는 짧은 요약, 명확한 제목 구조, 정확한 엔티티·연락처를 제공한다. AI용 숨김 키워드·가짜 리뷰·과장된 시장 점유율을 만들지 않는다.
- 요약 길이·문단 크기·키워드 밀도를 AI 노출 공식으로 삼지 않는다. 실제 쇼룸 운영 경험과 독자에게 유용한 판단 기준을 우선하고, 검색어 변형만 다른 글을 대량 생성하지 않는다. AI 보조 원고는 사실·출처·권리 검토 후 공개한다.
- 외부 기사·파트너 소개·브랜드 언급은 실제 편집 가치와 검증 가능한 근거를 통해 확보한다. 자동 대량 백링크·가짜 인용을 만들지 않는다.
- llms.txt를 요청받으면 H1, 요약, H2 링크 목록, 마지막 Optional 섹션으로 작성한다. 공개 안전 URL만 넣고 관리자·계정·API·콜백을 제외한다.
- llms-full.txt는 선택적 요약이며 사이트 전체 본문을 무작정 복제하지 않는다. 본문 변경 시 함께 점검한다.
- 봇 User-Agent만으로 진짜 AI 크롤러임을 단정하지 않는다. 제공자 검증 방식과 로그를 확인하고 학습 접근과 검색 접근을 구분한다.

## 9. 정량 평가표

| 영역 | 측정과 분모 | 목표/해석 | 도구 |
|---|---|---|---|
| 공개 URL 접근 | 200 URL / 검사한 공개 URL | 의도한 공개 URL 100%; redirect는 별도 집계 | HTTP 검사 |
| metadata | 제목·설명·canonical·og:url 검사 통과 / 실행 검사 | 100% 목표; 내부 검사 통과율일 뿐 SEO 종합 점수 아님 | 원본 HTML 파서 |
| 서버 본문 | H1·필수 본문 확인 / 핵심 페이지 | 100%; JS 없이 직접 확인 | curl/HTML 파서 |
| sitemap | indexable self-canonical 200 URL / sitemap URL | 100%; Google 색인 여부와 별개 | HTTP + XML |
| hreflang | 유효한 상호 링크 / 검사한 alternate 링크 | 100%; 미검사 링크는 별도 표시 | HTML + URL 대응표 |
| JSON-LD | 구문·필수 필드·화면 일치 오류 | 오류 0; Google 지원 여부 별도 | schema validator |
| CWV | 실사용 p75 LCP, INP, CLS | LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; 모바일·PC 분리 | PSI/CrUX/Search Console |
| 검색 색인 | 색인된 URL / 목표 indexable URL | 언어·페이지군별 추적; 제출≠색인 | Search Console |
| 검색 성과 | 클릭, 노출, CTR, 순위 | 28일 vs 이전 28일; 브랜드/비브랜드·언어 분리 | Search Console |
| Google AI 검색 성과 | AI Overviews·AI Mode 합산 클릭·노출·CTR | 전체 검색 수치에 이미 포함; 다시 더하지 않음. AI 전용 평균 순위는 보고하지 않음 | Search Console generativeAi 범위 |
| 전환 | 성공 문의 / 해당 유입 세션 | 단순 버튼 클릭이 아닌 성공 전송; 중복 제거 | 기존 분석·문의 결과 |
| AI 언급 | 브랜드 언급 답변 / 유효 실행 답변 | 플랫폼·언어별 추적; 합격 기준 보편값 없음 | 고정 질의 패널 |
| AI 출처 | 자사 URL 인용 답변 / 유효 실행 답변 | 언급률과 구분; 실패 요청은 분모에서 제외·별도 집계 | 답변과 출처 기록 |
| 정보 정확성 | 올바른 정보 항목 / 확인 가능한 항목 | 주소·서비스·연락처 등 오류 0 목표 | 사람이 근거 대조 |
| AI 유입·전환 | 확인 가능한 AI referrer 세션·성공 문의 | referrer 누락 가능; 전체 AI 영향이라고 주장하지 않음 | 기존 분석 |

실사용 데이터가 없으면 “데이터 부족”으로 기록한다. 실험실 Lighthouse 측정값을 실사용 CWV로 바꾸어 보고하지 않는다. 평균 순위는 고정 키워드의 실제 추천 순서와 다른 지표다.

## 10. AI 질의 패널 운영

- 20개 고정 질의를 브랜드/비브랜드, 서비스, 지역, 비교·선택 의도로 나눈다. 타깃 언어별 현지 표현을 사용한다.
- 플랫폼, 모델/버전, 웹 검색 여부, 언어·지역, 실행일, 질의 원문을 고정·기록한다.
- 매 질의를 3회 독립 실행하고 본문·출처 URL·추천 순서·주소 오류를 저장한다. 브랜드를 넣은 질의와 넣지 않은 질의를 섞어서 성과를 부풀리지 않는다.
- 언급률과 출처 인용률은 각각 계산한다. 자사 URL 직접 인용과 제3자 기사 언급을 구분한다.
- 소표본·응답 변동성을 명시하고 반복 측정 추이를 본다. API 모델 답변이 소비자용 ChatGPT Search 답변을 재현한다고 가정하지 않는다.
- 이 문서는 유료 AI 반복 실행을 자동 생성하지 않는다. 자동 측정은 별도 승인·예산 상한·횟수 제한이 있어야 한다.

## 11. 검사 명령과 산출물

이 문서와 함께 제공한 `check-seo.py`는 Python 표준 라이브러리만 사용한다. API·문의 폼을 제출하지 않고 sitemap 공개 URL을 GET으로 읽는다.

```bash
python3 check-seo.py --base http://localhost:8080 --canonical-base https://실제도메인 > seo-audit-preview.json
python3 check-seo.py --base https://실제도메인 --canonical-base https://실제도메인 > seo-audit-production.json
```

예시 도메인을 실제 도메인으로 교체한다. `--limit 12`는 표본 검사이며 전수 합격으로 보고하지 않는다. 스크립트는 HTML·HTTP 기초 검사와 검색 요약 제한을 검사한다. FAQ 화면 일치, 제목 중복 전수, 모든 내부 링크, 이미지 크기, Google 색인, schema 적격성, 실사용 성능, AI 인용을 별도로 확인한다. script의 head_jsonld_valid는 JSON 구문 검사이지 schema 적격성 검사가 아니다. no_redirect는 최종 경로 기준 검사이며 호스트 이동·중간 redirect chain은 별도 확인한다.

완료 보고에는 변경 파일, 검사 일시·환경·URL 수, 통과/실패·미검사, 게시 여부, 남은 외부 확인을 포함한다. 증거 없이 “100% 수집”, “GEO 최상위”, “색인 완료”라고 보고하지 않는다.

## 12. 운영 및 우선순위

- P0: 크롤링 차단, 잘못된 canonical, 빈 서버 본문, 깨진 상세 route, 잘못된 HTTP 상태.
- P1: 실제 사례·기사 완성, 사실 기반 스키마, 연락처 일관성, 다국어 상호 링크, 전환 측정 정확성.
- P2: CWV 개선, 외부 근거 강화, 고정 AI 질의 측정, 선택적 llms 요약.
- 변경 후: preview HTTP/SSR 검사·타입 검사 → 승인 후 게시 → production 재검사.
- 매주: 검색·언어별 유입·문의 추이, 오류 URL 확인. 매월: AI 패널·콘텐츠·외부 근거 점검. 일정은 운영 권장안이며 자동 실행이 설정되었다는 뜻이 아니다.

## 13. CLAMOA 적용 범위와 남은 검증

이번 적용: 6개 언어 홈에서 공유 WebSite JSON-LD 추가, 기존 Organization ID 연결, 공개 정보 기반 llms-full.txt 및 llms.txt 선택 링크 추가, 읽기 전용 HTTP 검사 도구 제공. 화면·문의 전송·UTM은 변경하지 않는다.

확인된 주의점: 저장된 SEO scanner는 오래된 상태 또는 미실행 상태여서 현재 합격 근거가 아니다. 개발 서버 기록에는 이미지 순서에 따른 hydration mismatch가 있어 별도 개선 후보로 남긴다. 이 작업에서는 화면 이미지 동작을 변경하지 않는다.

아직 별도 확인이 필요한 항목: 현재 Google 색인·검색 성과, 실사용 CWV, 각 schema의 Google 지원/적격성, 실제 AI 답변 인용률, 게시 후 동일 적용 여부. 다음 단계는 실제 사례·기사의 고유한 정보와 근거를 보강하고 위 평가표로 기준선을 수집하는 것이다. 자료 없이 실적이나 기사 본문을 새로 만들지 않는다.

## 14. 공식 참고 자료

- Google AI 검색 가이드: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google 사이트명 / WebSite: https://developers.google.com/search/docs/appearance/site-names
- FAQ 리치 결과 제한: https://developers.google.com/search/blog/2023/08/howto-faq-changes
- Core Web Vitals: https://web.dev/articles/vitals
- llms.txt 제안: https://llmstxt.org/
- Search Console: https://search.google.com/search-console
- Schema Markup Validator: https://validator.schema.org/
- Google Rich Results Test: https://search.google.com/test/rich-results

공식 정책은 바뀔 수 있으므로 새 프로젝트 적용 시 최신 문서를 다시 확인한다.

## 15. 이번 CLAMOA 검사 기록

2026-12-11 개발 서버 `http://localhost:8080`에서 sitemap 139개 URL을 전수 검사했다. 정식 canonical 기준은 `https://clamoa.com`이다.

- HTTP/서버 HTML 내부 검사: 1,396 / 1,396 통과 (100%). 이 값은 해당 스크립트가 실행한 검사 통과율이며 SEO/GEO 종합 점수가 아니다.
- 검사한 hreflang의 상호 연결 실패 0, 미검사 target 0.
- robots.txt, llms.txt, llms-full.txt: 200. 존재하지 않는 검사 URL: 404.
- 6개 언어 홈에서 새 WebSite JSON-LD를 실제 브라우저에서도 확인했다.
- 변경 후 자동 검사 로그: build OK. 별도 Lighthouse·Google 색인·AI 인용 측정은 수행하지 않았다.
- 브라우저에서 기존 이미지 hydration 불일치, hreflang/fetchpriority React 속성 경고, localhost에서 외부 UTM 요청의 CORS 차단을 관찰했다. 새 구조화 데이터 확인은 통과했지만 전체 브라우저 오류 0이라고 보고하지 않는다. 이 작업에서는 기존 이미지·추적 로직을 변경하지 않았다.
- 게시하지 않았으며 문의 폼을 제출하지 않았다. 공개 사이트 반영과 실서비스 재검사는 게시 후 별도로 진행해야 한다.

## 16. Google AI 검색 매뉴얼 반영 원칙 — 2026-12-29

- 공식 AI 검색 가이드는 기초 SEO와 고유하고 유용한 콘텐츠를 우선한다. 특수 마크업·llms 파일·키워드 변형·강제 청킹은 Google AI 검색의 필수 조건이 아니다.
- Google Search Console의 생성형 AI 포함 설정과 생성형 AI 실적을 확인한다. 계정 설정을 읽지 못한 경우 활성화 여부를 추정하지 않는다. 실제 AI 실적이 있어도 모든 페이지의 적격성이나 향후 노출을 보장하지 않는다.
- 생성형 AI 실적은 AI Overviews와 AI Mode 합산으로 보고하고, 전체 클릭·노출에 더하지 않는다. 비교 기간과 분모를 명시한다. 특정 페이지가 상위 페이지 목록에 없다는 이유로 미색인이라고 판단하지 않는다.
- 새 페이지는 URL Inspection의 저장된 색인 결과와 공개 HTTP 결과를 구분한다. 저장 검사에서 unknown이면 Search Console에서 게시 후 URL 검사·색인 요청을 확인한다. 이 API 읽기는 색인 요청이나 실시간 검사가 아니다.
- Google Business Profile, 소셜·영상 플랫폼 속성 및 실사용 CWV는 접근 가능한 실제 계정·데이터로 별도 확인한다. 상품 판매 사이트가 아닌 PR/AX 상담 사이트에 Merchant Center·UCP를 억지로 추가하지 않는다.
- 회귀 검사는 `bun test scripts/*.test.*`에 포함된다. 검색 차단 제어 검사는 네트워크 없이 실행하며, 전수 HTTP 감사는 별도로 실행한다.
