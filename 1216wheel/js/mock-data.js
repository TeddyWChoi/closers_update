/* =====================================================================
 * 미리보기용 이벤트 데이터 (실서버 ext_GetRandomEventInfo 응답과 같은 모양)
 * 실서비스에서는 어드민에 아래 값·이미지를 입력하면 되고, 이 파일은 쓰지 않습니다.
 * 이미지 교체: 같은 이름·같은 크기로 images/ 안의 파일을 바꾸면 됩니다.
 * ===================================================================== */
window.CLS_WHEEL_MOCK = {
  // ── 미리보기 옵션 ──
  preview: {
    login: true,          // false = 로그아웃 상태 화면 (주소 뒤 ?login=0 으로도 가능)
    userID: "CLOSER_TEST",
    balance: 24,          // 보유 이벤트 포인트(P)
    freeSpin: true,       // 오늘 무료 1회 남음
    startNow: true        // 시작일 전이라도 카운트다운이 돌도록 시작 시각을 지금으로 간주
  },

  RandomEventInfo: [{
    EventID: 1216,
    ServiceID: 0,
    EventName: "Christmas Lucky Wheel",
    EventMessage: "Christmas Lucky Wheel",
    FreePerDay: 1,
    LimitPerDay: 20,
    Price: 10,                               // 10 P = 1회 (CLC 아님)
    EventStartDT: "2026-12-16 08:00:00.0",   // CET 입력 (= 12/16 00:00 UTC-7)
    EventFinishDT: "2026-12-28 07:59:59.0",  // CET 입력 (= 12/27 23:59:59 UTC-7, 잔여 포인트 사용 종료)
    EventStartDTStr: "Dec 16, 2026",
    EventFinishDTStr: "Dec 25, 2026",
    TimeDifference: -7,                      // (UTC-7) 표기
    EventTempletType: "SPIN_DFT3",
    EventMainTitle: "DAILY SUPPLY AND CHANCE TO WIN GRAND PRIZE",
    EventSubTitle: "Daily Free Spin",
    SubGroup: "ALL",

    EventMainTitleImageURL: "images/title.png",          // 595x143
    BackgroundImageURL: "images/bg.jpg",                 // 1920x1080
    SubBackgroundImageURL: "images/light.png",           // 840x840 (휠 뒤 빛)
    TertiaryImage1URL: "images/left_chr.png",            // 왼쪽 캐릭터
    TertiaryImage2URL: "images/right_chr.png",           // 오른쪽 캐릭터
    ButtonBackgroundImageURL: "images/wheel_board.png",  // 554x554 (10칸)
    ButtonDetailImageURL: "",

    EventSignText: "Try Your Luck today!",
    EventSignLoginText: "Please Log-in for participate.",
    EventSignTryText: "Try Your Luck today!",
    EventSignSpinngInText: "-----SPINNING-----",
    EventSignFreeText: "Try Your Luck today!",
    EventSignSoldOutText: "Please come back tomorrow again.",

    ButtonFreeImageURL: "images/wheel_btn1.png",      // 246x246 무료
    ButtonLoginImageURL: "images/wheel_btn2.png",     // 로그인 필요
    ButtonSpinngInImageURL: "images/wheel_btn3.png",  // 회전 중
    ButtonImageURL: "images/wheel_btn4.png",          // 유료 (10 P)
    ButtonTryImageURL: "images/wheel_btn4.png",
    ButtonSoldOutImageURL: "images/wheel_btn5.png",   // 오늘 횟수 소진

    ContentsMain: "<div style=\" text-align:center;\">\nSpin the wheel to claim prizes.<br>\nOne Free Spin every day, and each additional spin costs <B>10 Points</B>.<br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px; padding:10px 0;\">\n<B>How to earn Points</B><br>\n· Log in to the game: 2 P per day<br>\n· Play time: 5 P per 30 minutes (up to 3 hours per day)<br>\n· Contribution: 1 P per 30 Contribution (no daily limit)<br>\n· Spend CLC in the in-game shop: 1 P per 50 CLC<br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px;\">\nYou can spin the wheel upto 20 times per day.</BR>\nAll rewards will be directly injected to your post box with only 30 day of storage time.</BR>\nPlease make sure you receive and activate them before they expire.</BR>\nRemaining points can be used until December 27, 2026, but new points can only be earned until December 25 (UTC-7).</BR>\n<div>",
    ContentsSub: "",
    LinkItemDetailURL: "",
    Enabled: true,
    ActiveYN: "Y"
  }],

  // 휠 칸 순서 = 배열 순서 (위 12시 오른쪽부터 시계방향). Rate = 상대 확률 가중치.
  RandomEventItemInfo: [
    { Sort: 1,  EventItemCode: "CLS001", EventItemName: "Standard Enhancer Fuel",   EventItemCount: 10, EventItemExpiry: 1, EventItemRate: 150, ItemImageURL: "images/items/d1.png",  ContentsMain: "Enhancement material" },
    { Sort: 2,  EventItemCode: "CLS002", EventItemName: "Lv 100 Box",               EventItemCount: 1,  EventItemExpiry: 1, EventItemRate: 2,   ItemImageURL: "images/items/d2.png",  ContentsMain: "Grand Prize" },
    { Sort: 3,  EventItemCode: "CLS003", EventItemName: "Enhancer Vaccine",         EventItemCount: 5,  EventItemExpiry: 1, EventItemRate: 128, ItemImageURL: "images/items/d3.png",  ContentsMain: "Enhancement material" },
    { Sort: 4,  EventItemCode: "CLS004", EventItemName: "Lucky Enhancer Fuel",      EventItemCount: 3,  EventItemExpiry: 1, EventItemRate: 180, ItemImageURL: "images/items/d4.png",  ContentsMain: "Enhancement material" },
    { Sort: 5,  EventItemCode: "CLS005", EventItemName: "EX~C Component",           EventItemCount: 1,  EventItemExpiry: 1, EventItemRate: 165, ItemImageURL: "images/items/d5.png",  ContentsMain: "Component" },
    { Sort: 6,  EventItemCode: "CLS006", EventItemName: "Brilliant Tube of Karma",  EventItemCount: 1,  EventItemExpiry: 1, EventItemRate: 7,   ItemImageURL: "images/items/d6.png",  ContentsMain: "Rare Prize" },
    { Sort: 7,  EventItemCode: "CLS007", EventItemName: "EX Guaranteed D Component: Gear", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 15, ItemImageURL: "images/items/d7.png", ContentsMain: "Rare Prize" },
    { Sort: 8,  EventItemCode: "CLS008", EventItemName: "Elixir of Transcendence",  EventItemCount: 1,  EventItemExpiry: 1, EventItemRate: 83,  ItemImageURL: "images/items/d8.png",  ContentsMain: "Consumable" },
    { Sort: 9,  EventItemCode: "CLS009", EventItemName: "Advanced Enhancement Transfer Device (Lv 32)", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 100, ItemImageURL: "images/items/d9.png", ContentsMain: "Consumable" },
    { Sort: 10, EventItemCode: "CLS010", EventItemName: "Flame King's Hot Crystal", EventItemCount: 1,  EventItemExpiry: 1, EventItemRate: 170, ItemImageURL: "images/items/d10.png", ContentsMain: "Material" }
  ]
};
