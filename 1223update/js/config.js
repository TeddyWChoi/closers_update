/* ===== 운영 값: 여기만 고치면 페이지 전체에 반영됩니다 ===== */
window.CLS_CONFIG = {
  // 헤더 로고·Home 버튼 링크 (클로저스 글로벌)
  homeUrl: "https://closers.papayaplay.com/closers.do",

  // 왼쪽 탭 메뉴 링크 (두 페이지가 서로 오가는 탭. 실서버 주소가 정해지면 양쪽 config.js 모두 교체)
  sideNav: {
    whiteFang: "../1223update/index.html",
    voidUniverse: "../0106update/index.html"
  },

  // 업데이트 날짜 (히어로 아래 한 줄)
  updateDate: "DECEMBER 22, 2026 UPDATE",

  // 유튜브 영상 ID (11자리). 현재는 한국판 영상 ID — 글로벌 영상이 나오면 교체
  videoId: "E1ehljl3VTU",

  // 이벤트 기간 (사업팀 2026-12-07 피그잼 기준. 종료일 1/20·사용기한 1/28 은 "확인 필요" 상태)
  period: {
    firstEpic: "December 22, 2026 (After Maintenance) – Until the First Acquisition",
    dungeonClear: "December 22, 2026 (After Maintenance) – January 20, 2027 (Before Maintenance)",
    vaccine: "December 22, 2026 (After Maintenance) – January 20, 2027 (Before Maintenance)",
    vaccineExpire: "January 28, 2027"
  },

  // 이벤트 안내 바로가기 링크 ("#" 이면 눌러도 이동하지 않음)
  links: {
    firstEpic: "#",
    dungeonClear: "#",
    vaccine: "#"
  }
};
