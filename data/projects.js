/* ==========================================================================
   프로젝트 (메인 "프로젝트" 카드 + /projects/<slug>/ 상세)
   - status: "dev"(진행 중) | "released"(출시)
   - detail: true 이면 카드에 "자세히" 링크가 생깁니다.
     이 경우 /projects/<slug>/index.html 파일도 만들어야 합니다. (README "프로젝트 상세 추가" 참고)
   - github / download / video 가 비어 있으면 버튼이 숨겨집니다. (github·video는 로컬에서 TODO 표시)
   - image: (선택) 화면 캡처 경로. 예) "/assets/projects/<slug>.webp" — 카드 위쪽과 상세 페이지에 표시
   - sections: 상세 페이지 본문. { heading, body(문단 문자열) | items(목록 배열) }
   - 메인에는 GitHub 마지막 커밋이 최근인 순서로 6개씩 페이지를 나눠 표시됩니다.
     (커밋 날짜를 못 가져오거나 날짜가 같으면 이 배열 순서). hidden: true 인 항목은 숨겨집니다.
   ========================================================================== */
window.PROJECTS = [
  {
    slug: "odoo-mfg-erp",
    image: "/assets/projects/odoo-mfg-erp.webp",
    title: { ko: "제조업 ERP 커스터마이징 (Odoo 19)", en: "Manufacturing ERP customization (Odoo 19)" },
    summary: {
      ko: "가상의 전자부품 제조사를 놓고 Odoo 19를 커스터마이징한 작업 공간. 수주→출하→청구 흐름을 SQL로 먼저 풀고 모듈로 옮겼습니다. 납기 지연·여신 한도 차단·채권 연령, BOM 모든 단계의 날짜별 자재 소요 계획(발주 기한·늦음, 견적 요청·제조 오더 만들기, 기존 발주 앞당김·미룸·취소 제안), 불량 로트의 공통 원인 찾기와 리콜 범위·격리, 현재고와 맞춰 보는 재고 수불부(PDF)와 월 총평균 월 마감·마감 잠금, 제조 오더별 실제원가(재료비 + 가공비 배부, 부품 → 반제품 → 완제품 순), 금액별 결재선의 구매 품의와 품의 없는 큰 발주 확정 막기, AQL 샘플링 수입검사와 공급사 PPM, 옛 ERP 데이터 이관과 키별 정합성 검증.",
      en: "Odoo 19 customization for a fictional electronic parts maker: delivery delays, credit limit blocking, receivable aging, a time-phased multi-level material plan with order-by dates and reschedule messages, lot tracing from customer complaints to the shared component lot and recall scope, a monthly stock ledger checked against on-hand stock (PDF) with a monthly close at total average cost and a period lock, actual cost per manufacturing order (materials at the month's average cost plus allocated conversion cost, costed bottom-up), purchase requests with amount-based approval lines that gate large purchase orders, incoming inspection with AQL sampling and vendor PPM, and legacy data migration with key-by-key verification."
    },
    status: "dev",
    tags: ["Python", "Odoo", "PostgreSQL", "SQL"],
    github: "https://github.com/song-circle/odoo-mfg-erp",
    video: "",
    detail: false
  },
  {
    slug: "cpu-benchmark",
    image: "/assets/projects/cpu-benchmark.webp",
    title: { ko: "cpu-bench · 진단형 CPU 벤치마크", en: "cpu-bench · Diagnostic CPU benchmark" },
    summary: {
      ko: "점수만 보여 주지 않고, 내 PC가 제 성능을 내는지와 그 이유, 나아지는 방법까지 알려 주는 Windows용 무료 CPU 벤치마크. 개발 과정을 유튜브 '버그로그'에 연재합니다.",
      en: "A free Windows CPU benchmark that tells you not just a score, but whether your PC performs as it should, why, and how to improve it. Built on camera for the YouTube channel BugLog."
    },
    status: "released",
    tags: ["C/C++", "Windows", "DLL", "Named Pipe"],
    github: "https://github.com/song-circle/devlog-kr/tree/main/cpu-bench",
    download: "https://github.com/song-circle/devlog-kr/releases?q=cpu-bench",
    video: "https://www.youtube.com/watch?v=qidjb0Sqmww", // 개발기 1편 (재생목록이 생기면 교체)
    detail: true,
    sections: [
      {
        heading: "무엇을 알려 주나",
        items: [
          "제 성능 발휘율(%)과 한눈에 보는 상태: 발열·성능 유지, 메모리 이론 속도 대비, 쉴 때 CPU 사용, 전원 설정, 그래픽카드·SSD·랜 연결",
          "같은 CPU를 쓰는 다른 PC 기록과 비교(앱 안의 기준표, 인터넷 접속 없음)",
          "측정 결과는 이 PC에만 저장. [결과 보내기]는 보낼 내용을 먼저 보여 주고, 직접 GitHub에 제출할 때만 보내짐"
        ]
      },
      {
        heading: "구조",
        items: [
          "화면 앱(cpu-bench.exe)과 측정 러너(cpu-bench-runner.exe)를 분리. 러너는 우선순위 HIGH, 스레드를 코어에 고정, 하이브리드 CPU 대응",
          "부하 모듈: 공통 C 인터페이스를 구현한 DLL — int(CRC-32·SHA-256·정렬·파싱), mem(대역폭·캐시~DRAM 지연), fp(행렬곱·N-body, AVX2 지원 시 자동 사용)",
          "측정 절차: 워밍업 1회 → N회 측정 → 중앙값 채택, 회차 간 편차(CV)가 2%를 넘으면 경고"
        ]
      },
      {
        heading: "checksum으로 하는 두 가지 검증",
        items: [
          "계산이 실제로 일어났는지: 같은 계산을 Python으로 따로 구현한 기준값과 비교",
          "PC가 안정적인지: 반복 중 결과가 한 번이라도 달라지면 불안정한 오버클럭·메모리 설정(XMP)을 경고"
        ]
      },
      { heading: "다운로드", body: "최신 버전 0.9.0 (2026-11-30, 같은 CPU 비교·결과 보내기). 지금은 버그 수정만 합니다. GitHub Releases에서 cpu-bench-<버전>-win-x64.zip을 받아 압축을 풀고 cpu-bench.exe를 실행합니다. 설치가 필요 없고 Windows 10/11 x64에서 동작합니다. 아직 코드 서명 전 초기 버전이라 첫 실행 때 Windows 경고가 뜰 수 있습니다." }
    ]
  },
  {
    slug: "ai-office",
    image: "/assets/projects/ai-office.webp",
    title: { ko: "코드반장", en: "Codebanjang (AI team coding)" },
    summary: {
      ko: "요청 하나를 AI 팀(PM·개발·QA)이 나눠 실제 코드를 고치고, 테스트로 검증한 뒤 내가 승인해야만 반영되는 Windows 앱. 테스트 파일을 AI가 바꾸면 되돌리고 실패 처리하고, 비밀 파일은 읽지 못하게 막습니다. 비개발자용 쉬운 화면(물어보기·고쳐 줘)도 있습니다.",
      en: "A Windows app where an AI team (PM, dev, QA) splits a request, edits real code and verifies it with tests; nothing lands without my approval. Includes a simple mode for non-developers."
    },
    status: "dev",
    tags: ["Go", "Wails", "LLM", "AI Agent"],
    github: "https://github.com/song-circle/devlog-kr/tree/main/codebanjang",
    video: "https://www.youtube.com/watch?v=NXg8xDydDNw",
    detail: false
  },
  {
    slug: "tax-app",
    image: "/assets/projects/tax-app.webp",
    title: { ko: "내 세금 한눈에", en: "My taxes at a glance" },
    summary: {
      ko: "직장인이 놓친 세금 공제를 찾고 낼 돈·돌려받을 돈을 한곳에서 보는 웹·폰 앱. 연말정산 미리보기, 월세·의료비 등 공제 계산, 지난 5년 경정청구 예상. 서버 없이 자료는 내 기기에만 남고, 계산 근거(법 조항)를 같이 보여 줍니다.",
      en: "A web and Android app that finds missed tax deductions and shows what you owe or get back. Year-end tax preview, deduction calculators, 5-year refund claims. No server: your data stays on your device, with the legal basis shown for every number."
    },
    status: "dev",
    tags: ["TypeScript", "Capacitor", "Android"],
    github: "https://github.com/song-circle/tax_app",
    download: "https://song-circle.github.io/tax_app/",
    video: "",
    detail: false
  },
  {
    slug: "jjin-review",
    image: "/assets/projects/jjin-review.webp",
    title: { ko: "찐후기 필터", en: "Sponsored review badge (Chrome)" },
    summary: {
      ko: "블로그 검색 결과에 협찬 표기가 있는 글인지 배지로 보여 주는 크롬 확장. 본문의 협찬 문구와 배너 이미지 속 글자까지 확인하고 근거를 보여 줍니다. 데이터는 수집하지 않습니다. 네이버 검색 결과 지원.",
      en: "A Chrome extension that badges blog search results that disclose sponsorship, checking the post text and even text inside banner images. Collects no data."
    },
    status: "dev",
    tags: ["JavaScript", "Chrome Extension", "OCR"],
    github: "https://github.com/song-circle/devlog-kr/tree/main/jjin-review",
    video: "",
    detail: false
  },
  {
    slug: "sql-genius",
    image: "/assets/projects/sql-genius.webp",
    title: { ko: "SQL Genius", en: "SQL Genius" },
    summary: {
      ko: "자연어로 설명하면 SQL을 만들어 주고, 기존 쿼리를 분석해 더 빠른 버전을 제안하는 도구. MySQL·PostgreSQL·Oracle·SQL Server 지원, CLI와 웹 UI 제공.",
      en: "Turns plain language into SQL and suggests faster versions of existing queries. Supports MySQL, PostgreSQL, Oracle and SQL Server, with CLI and web UI."
    },
    status: "dev",
    tags: ["Go", "LLM", "Ollama"],
    github: "https://github.com/song-circle/sql-genius",
    video: "",
    detail: false
  },
  {
    slug: "account-monitor",
    image: "/assets/projects/account-monitor.webp",
    title: { ko: "가상계좌 입금 모니터링", en: "Virtual account deposit monitor" },
    summary: {
      ko: "가상계좌 입금 내역을 실시간으로 확인하는 웹 애플리케이션. 계좌번호·인증키 로그인, 30초 자동 갱신.",
      en: "A web app for monitoring virtual account deposits in near real time, with key-based login and auto refresh."
    },
    status: "dev",
    tags: ["Go", "Svelte"],
    github: "https://github.com/song-circle/account_monitor",
    video: "",
    detail: false
  },
  {
    slug: "market-monitor",
    image: "/assets/projects/market-monitor.webp",
    title: { ko: "시장 알리미", en: "Market notifier" },
    summary: {
      ko: "한국 주식시장 장 시작(09:00)·마감(15:30)에 환율·국제 유가·금 시세를 텔레그램으로 보내는 프로그램. 의존성 없는 단일 실행 파일.",
      en: "Sends FX rates, oil and gold prices to Telegram at the Korean market open and close. A single dependency-free executable."
    },
    status: "dev",
    tags: ["Go", "Telegram"],
    github: "https://github.com/song-circle/market_monitor",
    video: "",
    detail: false
  },
  {
    slug: "daily-log",
    image: "/assets/projects/daily-log.webp",
    title: { ko: "하루기록", en: "Daily Log" },
    summary: {
      ko: "삼성페이·카카오페이·카드사 앱 결제 알림을 자동으로 모아 하루 소비를 기록하는 Android 앱. 결제처별 자동 카테고리 분류.",
      en: "An Android app that collects payment notifications from Samsung Pay, Kakao Pay and card apps to log daily spending automatically."
    },
    status: "dev",
    tags: ["Android", "JavaScript"],
    github: "https://github.com/song-circle/daily-log",
    video: "",
    detail: false
  },
  {
    slug: "japanese-learn",
    image: "/assets/projects/japanese-learn.webp",
    title: { ko: "일본어 학습 앱", en: "Japanese learning app" },
    summary: {
      ko: "히라가나·가타카나부터 JLPT N5 단어, 문법, 여행·식당 회화까지 연습하는 앱. 퀴즈·플래시카드·듣기 등 6가지 연습 방식과 하루 목표·학습 통계를 제공하고, Android 앱으로도 빌드합니다.",
      en: "Practice Japanese from kana to JLPT N5 vocabulary, grammar and travel phrases, with six drill modes, daily goals and stats. Also ships as an Android app."
    },
    status: "dev",
    tags: ["React", "Capacitor", "Android"],
    github: "https://github.com/song-circle/japanese-learn",
    video: "",
    detail: false
  },
  {
    slug: "agent-workbench",
    image: "/assets/projects/agent-workbench.webp",
    title: { ko: "Agent Workbench", en: "Agent Workbench" },
    summary: {
      ko: "영어 유튜브 채널 'Agent Workbench'의 코드 저장소. Claude Code 스킬, MCP 서버, 훅 등을 영상마다 하나씩 실제로 만들고, 깨진 부분까지 기록합니다.",
      en: "Code from the Agent Workbench YouTube channel: real builds with Claude Code and AI agents — skills, MCP servers, hooks — one working thing per video."
    },
    status: "dev",
    tags: ["Python", "Claude Code", "MCP"],
    github: "https://github.com/song-circle/agent-workbench",
    video: "https://www.youtube.com/@agentworkbenchdev",
    detail: false
  },
  {
    slug: "game-prototype",
    image: "/assets/projects/game-prototype.webp",
    title: { ko: "스포츠 커리어 시뮬레이션 (프로토타입)", en: "Sports career simulation (prototype)" },
    summary: {
      ko: "여러 종목의 선수 커리어를 시뮬레이션하는 웹 게임 프로토타입. 화면과 분리된 게임 엔진, 시드 기반으로 재현 가능한 난수, 1만 명 대량 시뮬레이션으로 밸런스를 검증합니다.",
      en: "A web prototype of a multi-sport career simulation, with a UI-independent engine, seeded RNG and 10,000-player batch simulations for balancing."
    },
    status: "dev",
    tags: ["TypeScript", "Game"],
    github: "https://github.com/song-circle/game-prototype",
    video: "",
    detail: false
  },
  {
    slug: "unity-game",
    hidden: true, // 공개할 내용이 생기면 지우거나 false 로
    title: { ko: "Unity 게임 (클라이언트 + 서버)", en: "Unity game (client + server)" },
    summary: {
      ko: "C# Unity 클라이언트와 Go 서버로 만드는 게임 프로젝트.",
      en: "A game built with a C# Unity client and a Go server."
    },
    status: "dev",
    tags: ["C#", "Unity", "Go"],
    github: "", // TODO: GitHub 저장소 URL (공개 시)
    video: "",
    detail: false
  }
];
