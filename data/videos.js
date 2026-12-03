/* ==========================================================================
   유튜브 영상 (메인 "유튜브" 섹션)
   - 채널 URL은 data/site.js 의 links.youtube 에서 관리합니다.
   - 새 영상 가져오기: python .github/scripts/update_videos.py (채널 피드에서 새 영상만 추가, 기존 항목은 그대로)
   - 메인에는 가로 본편을 먼저(최신순), 그다음 Shorts 순으로 최대 3개가 표시됩니다. short: true 가 Shorts 입니다.
   - id 에 유튜브 영상 ID(watch?v= 뒤 11자리)를 넣으면 썸네일과 링크가 자동으로 만들어집니다.

   항목 형식:
   {
     id: "dQw4w9WgXcQ",                          // 유튜브 영상 ID
     title: { ko: "제목", en: "Title" },
     date: "2026-12-01",                         // 공개일
     project: "cpu-benchmark"                    // (선택) 관련 프로젝트 slug
   }
   ========================================================================== */
window.VIDEOS = [
  { id: "poybDJ8GIAY", title: "AI 직원 3명이 2초 만에 동시에 멈췄다, 실패 이유는 '오류인데 성공'", date: "2026-12-02", short: true, project: "ai-office" },
  { id: "eY5Ea2FTWu4", title: "AI 직원 4명에게 기획 회의를 시켰더니, 6달러를 쓰고 결과가 0개였다", date: "2026-12-01", short: true, project: "ai-office" },
  { id: "wGRfLeFvgug", title: "AI 직원 4명에게 회의를 시켰더니, 3명은 파일을 열어 보지도 않았다", date: "2026-11-30", short: true, project: "ai-office" },
  { id: "uYrIxBGufpc", title: "AI한테 일 시키다 멈췄더니 비용이 0달러로 찍혔다", date: "2026-11-29", short: true, project: "ai-office" },
  { id: "NXg8xDydDNw", title: "AI가 \"못 하겠어요\"라고 했는데, 내 앱은 \"완료!\"라고 했다 | 코드반장 개발기 1편", date: "2026-11-28", short: false, project: "ai-office" },
  { id: "e9rCigvB8m8", title: "그래픽카드, 긴 슬롯에 꽂았다고 제 속도는 아닙니다", date: "2026-11-27", short: true, project: "cpu-benchmark" },
  { id: "2NWGgbOiUOA", title: "벤치마크 점수 1132, 좋은 건가요? 그래서 %로 바꿨습니다", date: "2026-11-26", short: true, project: "cpu-benchmark" },
  { id: "m2KDCnJtpWA", title: "벤치마크를 녹화했더니, 녹화 프로그램이 1위였다", date: "2026-11-25", short: true, project: "cpu-benchmark" },
  { id: "VQCUaacmxW0", title: "직접 만든 무료 프로그램, 백신 69곳 중 1곳이 악성이라고 했다", date: "2026-11-24", short: true, project: "cpu-benchmark" },
  { id: "GAqsxZUUIcQ", title: "백그라운드 프로그램 하나가 싱글 점수를 깎는다 — 직접 실험", date: "2026-11-23", short: true, project: "cpu-benchmark" },
  { id: "SZgg3NOWT6c", title: "점수를 만들고, 화면을 만들고, 처음으로 배포했습니다 | cpu-bench 개발기 2편", date: "2026-11-21", short: false, project: "cpu-benchmark" },
  { id: "qidjb0Sqmww", title: "내 PC가 제 성능을 내는지 알려 주는 벤치마크를 만들고 있습니다 | cpu-bench 개발기 1편", date: "2026-11-19", short: false, project: "cpu-benchmark" },
  { id: "M4M-VqIyWUk", title: "PC를 느리게 하는 프로그램 1위… 제 벤치마크였습니다", date: "2026-11-22", short: true, project: "cpu-benchmark" },
  { id: "Ir85I4jv_Ts", title: "드라이버 없이 CPU 클럭 재는 법 — 덧셈 체인", date: "2026-11-21", short: true, project: "cpu-benchmark" },
  { id: "f_qSFiY8JKM", title: "CPU가 램에서 값 하나 읽는 데 100나노초 — 캐시 계단 직접 재 봤다", date: "2026-11-20", short: true, project: "cpu-benchmark" },
  { id: "esKnvY-ZjpQ", title: "같은 CPU인데 코어마다 클럭이 다르다? 깨어나는 중이었다", date: "2026-11-18", short: true, project: "cpu-benchmark" },
  { id: "Lsrqw_LAIQQ", title: "30번 중 6번 멈추는 벤치마크, 범인은 '기다리는 방법'", date: "2026-11-17", short: true, project: "cpu-benchmark" }
];
