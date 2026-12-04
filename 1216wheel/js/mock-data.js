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
    balance: 1000,        // 보유 CLC
    freeSpin: true,       // 오늘 무료 1회 남음
    startNow: true        // 시작일 전이라도 카운트다운이 돌도록 시작 시각을 지금으로 간주
  },

  RandomEventInfo: [{
    EventID: 1216,
    ServiceID: 0,
    EventName: "Closers Lucky Wheel",
    EventMessage: "Closers Lucky Wheel",
    FreePerDay: 1,
    LimitPerDay: 20,
    Price: 50,
    EventStartDT: "2026-12-16 02:00:00.0",   // 임시값 (확정 필요)
    EventFinishDT: "2027-01-13 02:00:00.0",  // 임시값 (확정 필요)
    EventStartDTStr: "December 16",
    EventFinishDTStr: "January 13",
    TimeDifference: 0,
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
    ButtonImageURL: "images/wheel_btn4.png",          // 유료 (50 CLC)
    ButtonTryImageURL: "images/wheel_btn4.png",
    ButtonSoldOutImageURL: "images/wheel_btn5.png",   // 오늘 횟수 소진

    ContentsMain: "<div style=\" text-align:center;\">\nSpin the wheel to claim prizes.<br>\nOne Free Spin everyday and additional spin will cost <B>50 CLC</B> per spin.<br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px;\">\nYou can spin the wheel upto 20 times per day.</BR>\nAll rewards will be directly injected to your post box with only 30 day of storage time.</BR>\nPlease make sure you receive and activate them before they expire.</BR>\n<div>",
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
