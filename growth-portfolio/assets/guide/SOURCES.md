# 포트폴리오 가이드

## 로봇 이미지

- 생성일: 2026.11.04
- 생성 방식: 내장 image_gen 도구. 투명 배경 PNG를 생성했습니다.
- 최종 웹 에셋: `growth-portfolio/assets/guide/growth-guide-robot.webp` (512px, 투명 알파 유지)
- 프로젝트 내 원본: `output/imagegen/portfolio-guide-robot.png` (로컬 보관, 배포하지 않음)
- 리사이즈와 WebP 형식 변환만 적용했으며 이미지 내용은 합성·편집하지 않았습니다.

프롬프트:

Use case: stylized-concept. Asset type: website chatbot avatar, isolated transparent cutout. Primary request: a friendly 3D clay robot portfolio guide for a Korean UX/UI-based growth marketer resume. Match a muted forest-green (#185b49), sage green and warm ivory professional portfolio. A single charming small robot with a rounded ivory head, dark forest-green face panel, two warm mint eyes and a subtle friendly smile, sage-green rounded body, short soft clay arms and feet. One arm gives a welcoming wave, the other holds a small ivory tablet with a simple raised green upward growth chart (three bars and a small arrow; no text or numbers). A tiny rounded antenna. Premium matte sculpted clay with tactile softness and restrained detail, soft diffuse studio light, subtle ambient shadow. Three-quarter front view, full body, centered square composition with generous padding, clear silhouette recognizable at 56px. Genuinely transparent background with alpha. No scene, floor plane, lettering, words, logos or watermark. Friendly and polished, suitable for a professional resume; no shiny metal, neon, photorealism or flat vector style.

## 답변과 기능 범위

- `portfolio-guide.js`: 현재 공개 이력서의 내용을 바탕으로 직접 구성한 18개 항목별 요약과 관련 섹션 링크.
- 질문 선택 또는 키워드가 포함된 직접 입력으로 해당 요약을 안내합니다. 페이지 밖의 사실을 새로 생성하는 LLM 서비스는 아닙니다.
- 사용자 입력을 HTML로 실행하지 않으며, 외부 API로 전송하거나 영구 저장하지 않습니다.
- 블로그 집계, 기업 리뉴얼의 개선 목표와 실행, GPTers 13명 인터뷰, 실제 제작 경험과 향후 DB·A/B 테스트 운영 계획을 구분했습니다. 확인되지 않은 성과·기간·연봉·SQL 숙련도는 추가하지 않았습니다.
- 질문 분류와 키워드가 맞지 않는 경우 항목 선택을 안내합니다. 이력서 내용이 변경되면 이 파일의 요약도 함께 갱신해야 합니다.
- 키보드 열기·닫기, Escape, 포커스 복귀, 비모달 대화 영역, 모바일 크기, 인쇄 시 숨김을 지원합니다.

- 2026.11.06: 기업 리뉴얼의 수치 성과와 전후 분석 주장을 삭제하고 개선 목표로 수정했습니다.

- 2026.11.14: 공용 호칭을 UX/UI 기반 마케터로 넓히고 그로스 마케터 지향을 유지했습니다. 블로그 요약은 11월 진행 중 조회수와 최근 완료 주간의 방문·재방문·사용 시간으로 갱신했습니다. 계산 근거는 `../blog/SOURCES.md`에 기록했습니다.

- 2026.11.14 추가 수정: 당일 데이터를 제외해 11.01~13 조회수를 3,689회로 정정하고, 10.01~13의 295회 대비 증가율 약 +1,150.5%를 반영했습니다.

- 2026.11.30: SEO·GEO 요약에 2026.09.30~11.30 AI 인용 202,000회(본인 제공), 실제 공개 글 구성과 다음 운영 전략을 추가했습니다. 인용 횟수와 조회수·유입을 별도로 설명합니다.

- 2026.12.01: 블로그 답변을 최종 11월 조회수 15,842회, 동일 30일 대비 +354.2%(약 4.5배), 전체 월간 대비 +320.1%, 순방문자 13,081명, 재방문율 1.2%, 평균 사용 시간 3분 17초로 갱신했습니다. SEO·GEO 답변은 12.01 기준 AI 인용 21.2만회(본인 제공)를 사용합니다. 비교 범위와 계산 원자료는 assets/blog/SOURCES.md에 기록했습니다.

- 2026.12.01 추가: 각 월 10~30일 21일 비교(9월 168회, 10월 3,407회, 11월 13,243회)와 증가율을 블로그 답변·링크에 추가했습니다. 사용자의 정정에 따라 AI 인용 시작일은 09.01로 변경했으며 21.2만회 자체는 유지합니다.

- 2026.12.01 메인 비교 카드와 일치하도록 9~11월 각 월 1~30일 조회수(233 / 3,488 / 15,842), 9월 대비 11월 +6,699.1%(약 68배)를 추가했습니다. 21일 비교와 전체 월간 합계는 기존 기간 설명을 유지합니다.

- 2026.12.15: SEO·GEO 답변의 AI 인용을 40만회, 2026.09.01~12.15 누적(본인 제공)으로 갱신했습니다. 블로그 방문 통계는 기존 11월 최종 집계입니다.
