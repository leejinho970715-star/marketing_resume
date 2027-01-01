'use strict';

// Curated summaries of the public resume. Keep evidence and future plans separate.
// No external model, user-input transmission, or persistent chat storage is used.
(() => {
  const root = document.querySelector('.portfolio-guide');
  if (!root) return;
  const launcher = root.querySelector('.guide-launcher');
  const panel = root.querySelector('.guide-panel');
  const closeButton = root.querySelector('.guide-close');
  const resetButton = root.querySelector('.guide-reset');
  const select = root.querySelector('.guide-select');
  const log = root.querySelector('.guide-log');
  const form = root.querySelector('.guide-form');
  const input = root.querySelector('.guide-input');
  const send = root.querySelector('.guide-send');
  const avatar = launcher.querySelector('img').getAttribute('src');
  function updateViewport() {
    const viewport = window.visualViewport;
    const height = viewport && viewport.scale === 1 ? viewport.height : window.innerHeight;
    const inset = viewport && viewport.scale === 1 && !panel.hidden ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
    root.style.setProperty('--guide-viewport-height', `${height}px`);
    root.style.setProperty('--guide-keyboard-inset', `${inset}px`);
  }
  const topics = [
  {
    "id": "overview",
    "title": "핵심 역량",
    "question": "핵심 역량에 대해 알려주세요.",
    "aliases": [
      "강점",
      "디자인",
      "웹",
      "자기소개",
      "지원자"
    ],
    "lead": "UX/UI 설계와 웹 구현, 콘텐츠 제작을 직접 맡고 채널 데이터를 보고 개선할 지점을 찾습니다.",
    "points": [],
    "sections": [
      [
        "main",
        "핵심 역량 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "blog",
    "title": "블로그 성과",
    "question": "블로그 성과에 대해 알려주세요.",
    "aliases": [
      "조회수",
      "성과",
      "방문",
      "블로그"
    ],
    "lead": "11월 조회수는 15,842회입니다. 10월 전체 3,771회에서 11월 15,842회로 320.1% 증가했습니다.",
    "points": [],
    "sections": [
      [
        "blog",
        "블로그 성과 보기"
      ]
    ],
    "follow": [
      "market",
      "contact"
    ],
    "action": null
  },
  {
    "id": "ai-work",
    "title": "AI 활용 경험",
    "question": "AI를 어떻게 활용했나요?",
    "aliases": ["ai 활용", "ai 도구", "인공지능", "코덱스", "codex", "생성형"],
    "lead": "Codex를 활용해 이 포트폴리오의 검색 설명과 공유 카드를 만들고, market_hub의 지표 계산 화면을 구현했습니다. 대시보드의 실험 제안은 미리 정한 규칙에 따라 작동합니다.",
    "points": [],
    "sections": [["ai-search","검색과 공유"],["ai-build","대시보드 제작"]],
    "follow": ["market","seo"],
    "action": null
  },
  {
    "id": "market",
    "title": "MARKET_HUB",
    "question": "MARKET_HUB에 대해 알려주세요.",
    "aliases": [
      "광고",
      "대시보드",
      "지표",
      "marketing",
      "분석"
    ],
    "lead": "입력한 광고 수치로 핵심 지표를 계산하고 정해진 규칙에 따라 실험 가설을 제안하는 대시보드를 만들었습니다.",
    "points": [],
    "sections": [
      [
        "market-hub",
        "MARKET_HUB 보기"
      ]
    ],
    "follow": [
      "blog",
      "contact"
    ],
    "action": null
  },
  {
    "id": "seo",
    "title": "SEO·GEO·AEO",
    "question": "SEO·GEO·AEO에 대해 알려주세요.",
    "aliases": [
      "검색",
      "인용",
      "seo",
      "geo", "aeo"
    ],
    "lead": "SEO는 검색 의도에 맞춘 제목과 내부 링크, GEO는 공식 출처와 적용 조건, AEO는 첫 문단의 핵심 답변과 체크리스트로 설명할 수 있습니다.",
    "points": [],
    "sections": [
      [
        "blog-geo",
        "SEO·GEO·AEO 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "campaign",
    "title": "캠페인 기획",
    "question": "캠페인 기획에 대해 알려주세요.",
    "aliases": [
      "마케팅",
      "캠페인",
      "여행",
      "에어비앤비"
    ],
    "lead": "여행자가 인증 사진을 공유하면서 숙소와 체험을 발견하는 캠페인을 제안했습니다.",
    "points": [],
    "sections": [
      [
        "campaigns",
        "캠페인 기획 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "experience",
    "title": "경력과 도구",
    "question": "경력과 도구에 대해 알려주세요.",
    "aliases": [
      "경력",
      "기업",
      "인턴",
      "업무",
      "도구"
    ],
    "lead": "취업매니저 8개월과 두 기업의 통합 디자인 인턴 6개월 동안 상담 운영과 웹·콘텐츠 디자인을 경험했습니다.",
    "points": [],
    "sections": [
      [
        "experience",
        "경력과 도구 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "next",
    "title": "다음 목표",
    "question": "다음 목표에 대해 알려주세요.",
    "aliases": [
      "목표",
      "입사",
      "포부", "실험", "가설", "계획"
    ],
    "lead": "ROAS 계산법을 설명하는 글에서 계산기 링크의 위치에 따라 실제 계산 이용률이 달라지는지 비교할 계획입니다. 아직 실행 전입니다.",
    "points": [],
    "sections": [
      [
        "experiment", "실험 계획 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "evidence",
    "title": "성과와 기획 구분",
    "question": "성과와 기획 구분에 대해 알려주세요.",
    "aliases": [
      "검증",
      "증거",
      "증빙",
      "측정"
    ],
    "lead": "블로그에는 측정한 지표를, 마케팅 도구에는 구현한 기능을, 캠페인에는 제안 내용을 담았습니다.",
    "points": [],
    "sections": [
      [
        "blog",
        "성과와 기획 구분 보기"
      ]
    ],
    "follow": [
      "blog",
      "market"
    ],
    "action": null
  },
  {
    "id": "pdf",
    "title": "PDF 다운로드",
    "question": "PDF 다운로드에 대해 알려주세요.",
    "aliases": [
      "이력서",
      "문서",
      "pdf",
      "다운로드"
    ],
    "lead": "핵심 사례와 경력을 정리한 문서입니다.",
    "points": [],
    "sections": [],
    "follow": [
      "blog",
      "market"
    ],
    "action": "pdf"
  },
  {
    "id": "contact",
    "title": "연락처",
    "question": "연락처에 대해 알려주세요.",
    "aliases": [
      "연락",
      "이메일",
      "메일",
      "채용"
    ],
    "lead": "leejinho970715@gmail.com으로 연락하실 수 있습니다.",
    "points": [],
    "sections": [],
    "follow": [
      "blog",
      "market"
    ],
    "action": "contact"
  }
];
  const byId = new Map(topics.map(topic => [topic.id, topic]));
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text && (tag === 'p' || tag === 'li')) {
      const sentences = text.split(/(?<=다\.)\s*(?=\S)/u);
      sentences.forEach((sentence, index) => {
        if (index) node.append(document.createElement('br'));
        node.append(document.createTextNode(sentence));
      });
    } else if (text) node.textContent = text;
    return node;
  };
  const scrollLog = node => {
    log.scrollTop = node ? node.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 8 : log.scrollHeight;
  };
  function message(role) {
    const node = element('article', `guide-message guide-message--${role}`);
    node.setAttribute('aria-label', role === 'user' ? '나의 질문' : '포트폴리오 가이드 답변');
    log.append(node);
    while (log.children.length > 40) log.firstElementChild.remove();
    return node;
  }
  function questionButton(id) {
    const topic = byId.get(id);
    const button = element('button', 'guide-question', topic.title);
    button.type = 'button';
    button.addEventListener('click', () => answerTopic(id, true));
    return button;
  }
  function close(restoreFocus = true) {
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', '포트폴리오 가이드 열기');
    updateViewport();
    if (restoreFocus) launcher.focus({ preventScroll: true });
  }
  function sectionLink(id, label) {
    const link = element('a', 'guide-source-link', `${label} ↗`);
    link.href = `#${id}`;
    link.addEventListener('click', () => {
      if (id === 'archive') document.querySelector('.archive-disclosure').open = true;
      close(false);
      window.ScrollTrigger?.refresh();
      requestAnimationFrame(() => {
        const section = document.getElementById(id);
        if (!section) return;
        const heading = section.querySelector('h1, h2') || section;
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      });
    });
    return link;
  }
  function answerTopic(id, showQuestion) {
    const topic = byId.get(id);
    if (!topic) return;
    if (showQuestion) message('user').append(element('p', '', topic.question));
    const node = message('assistant');
    node.append(element('h3', 'guide-message-title', topic.title));
    node.append(element('p', '', topic.lead));
    if (topic.points?.length) {
      const list = element('ul', 'guide-answer-list');
      topic.points.forEach(point => list.append(element('li', '', point)));
      node.append(list);
    }
    if (topic.note) node.append(element('p', 'guide-answer-note', topic.note));
    const links = element('div', 'guide-answer-links');
    topic.sections.forEach(([id, label]) => links.append(sectionLink(id, label)));
    if (topic.action) {
      const source = document.querySelector(topic.action === 'pdf' ? '.download' : '.closing a[href^="mailto:"]');
      const link = element('a', 'guide-source-link', topic.action === 'pdf' ? 'PDF 열기 ↗' : '이메일 작성 ↗');
      link.href = source.getAttribute('href');
      if (topic.action === 'pdf') { link.target = '_blank'; link.rel = 'noopener'; }
      links.append(link);
    }
    node.append(links);
    const follow = element('div', 'guide-followups');
    topic.follow.forEach(id => follow.append(questionButton(id)));
    node.append(follow);
    select.value = id;
    scrollLog(node);
  }
  function welcome() {
    log.replaceChildren();
    select.value = '';
    const node = message('assistant');
    node.classList.add('guide-welcome');
    const image = element('img', 'guide-welcome-avatar');
    image.src = avatar; image.alt = ''; image.width = 92; image.height = 92;
    node.append(image);
    node.append(element('h3', 'guide-message-title', '어떤 경험이 궁금하신가요?'));
    node.append(element('p', '', '이은규님의 포트폴리오를 항목별로 짧게 정리해 드려요. 질문을 선택하거나 직접 입력해 보세요.'));
    const questions = element('div', 'guide-welcome-questions');
    ['overview','blog','market','experience'].forEach(id => questions.append(questionButton(id)));
    node.append(questions);
    log.scrollTop = 0;
  }
  function findTopic(question) {
    const query = normalize(question);
    if (/연봉|생년월일|주민번호|전화번호|집주소|비밀번호|합격확률/.test(query)) return null;
    if (/^(안녕|반가|hello|hi$|도움말|사용법)/.test(query)) return byId.get('overview');
    const ranked = topics.map(topic => ({ topic, score: topic.aliases.reduce((score, alias) => {
      const word = normalize(alias);
      return query.includes(word) ? score + Math.max(2, Math.min(word.length, 12)) : score;
    }, 0) })).sort((a, b) => b.score - a.score);
    return ranked[0].score >= 2 ? ranked[0].topic : null;
  }
  topics.forEach(topic => {
    const option = element('option', '', topic.title);
    option.value = topic.id;
    select.append(option);
  });
  launcher.hidden = false;
  launcher.addEventListener('click', () => {
    if (!panel.hidden) { close(); return; }
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    launcher.setAttribute('aria-label', '포트폴리오 가이드 닫기');
    updateViewport();
    input.focus({ preventScroll: true });
  });
  closeButton.addEventListener('click', () => close());
  resetButton.addEventListener('click', () => { welcome(); input.value = ''; send.disabled = true; input.focus(); });
  select.addEventListener('change', () => { if (select.value) answerTopic(select.value, true); });
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const question = input.value.trim().slice(0, 200);
    if (!question) return;
    input.value = ''; send.disabled = true;
    message('user').append(element('p', '', question));
    const topic = findTopic(question);
    if (topic) answerTopic(topic.id, false);
    else {
      const node = message('assistant');
      node.append(element('p', '', '그 내용은 공개된 이력서에서 확인하기 어려워요. 경험과 성과, 제작물, 앞으로의 업무 계획을 안내해 드릴 수 있습니다. 위의 항목 선택을 이용하거나 아래 질문을 골라주세요.'));
      const follow = element('div', 'guide-followups');
      ['overview', 'evidence', 'contact'].forEach(id => follow.append(questionButton(id)));
      node.append(follow); scrollLog(node);
    }
    input.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); close(); }
  });
  window.visualViewport?.addEventListener('resize', updateViewport);
  window.visualViewport?.addEventListener('scroll', updateViewport);
  window.addEventListener('resize', updateViewport);
  updateViewport();
  welcome();
})();
