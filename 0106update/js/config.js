/* ===== 운영 값: 여기만 고치면 페이지 전체에 반영됩니다 ===== */
window.CLS_CONFIG = {
  // 헤더 로고·Home 버튼 링크 (클로저스 글로벌)
  homeUrl: "https://closers.papayaplay.com/closers.do",

  // 왼쪽 탭 메뉴 링크 (두 페이지가 서로 오가는 탭. 실서버 주소가 정해지면 양쪽 config.js 모두 교체)
  sideNav: {
    whiteFang: "../1223update/index.html",
    voidUniverse: "../0106update/index.html"
  },

  // 지금 출시 중인 팀. 검은양 출시일(2027-01-19)에 "blackLambs" 로 바꾸면
  // 첫 화면·영상·판매 기간·보상·아이콘이 검은양으로 바뀌고 검은양 팀 버튼이 열립니다.
  // (미리 확인: 주소 뒤에 ?release=wildhuter 또는 ?release=blacklambs)
  release: "wildhuter",

  // 상단 팀 메뉴. true = 눌러서 이동, false = 비활성 + "Coming Soon"
  // 위 release 로 지정된 팀은 false 여도 자동으로 열림 → 1/19 에 release 만 바꾸면 검은양 메뉴도 함께 열립니다.
  teamMenu: { wildhuter: true, blackLambs: false, rattus: false, wolfDog: false },

  // 팀별 날짜·판매 기간·유튜브 영상 ID·View Details 링크 ("#" 이면 눌러도 이동하지 않음)
  // 검은양 영상은 아직 한국판 — 글로벌 영상과 게시물 주소가 나오면 교체
  releases: {
    wildhuter: {
      team: "Wildhüter",
      releaseDate: "JANUARY 5, 2027",
      salePeriod: "January 5, 2027 (after maintenance) – March 16, 2027 (before maintenance)",
      videos: { pv: "4zFI3P-AzQQ", town: "1tT18JPMp28", dungeon: "TWEQcX6DpwM" },
      productUrl: "https://closers.papayaplay.com/closers.do?tp=news.view&postid=6672"
    },
    blackLambs: {
      team: "Black Lambs",
      releaseDate: "JANUARY 19, 2027",
      salePeriod: "January 19, 2027 (after maintenance) – March 30, 2027 (before maintenance)",
      videos: { pv: "RWc67awS_Z0", town: "HtO9Jbae6cc", dungeon: "y3hr4qdsPn4" },
      productUrl: "#"
    }
  }
};
