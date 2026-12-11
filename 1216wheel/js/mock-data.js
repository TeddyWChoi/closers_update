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
    EventName: "Christmas Lucky Wheel",
    EventMessage: "Christmas Lucky Wheel",
    FreePerDay: 3,                           // 일일 무료 3회 (사업팀 12/11 요청, 어드민 옵션)
    LimitPerDay: 3,                          // 일일 최대 3회 = 무료 횟수와 동일
    Price: 50,                               // 무료 전용이라 화면에서 쓰이지 않음 (CLC 결제 버튼·확인창 막음)
    EventStartDT: "2026-12-16 08:00:00.0",   // CET 입력 (= 12/16 00:00 UTC-7)
    EventFinishDT: "2026-12-26 07:59:59.0",  // CET 입력 (= 12/25 23:59:59 UTC-7)
    EventStartDTStr: "Dec 16, 2026",
    EventFinishDTStr: "Dec 25, 2026 (UTC-7)",   // 템플릿 표기 시간대에 UTC-7 이 없어 문자열에 포함
    TimeDifference: -7,                      // 템플릿 라벨(CET·PST 등) 미표시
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

    EventSignText: "Spin to unwrap a Christmas gift!",
    EventSignLoginText: "Please Log-in for participate.",
    EventSignTryText: "Spin to unwrap a Christmas gift!",
    EventSignSpinngInText: "-----SPINNING-----",
    EventSignFreeText: "Spin to unwrap a Christmas gift!",
    EventSignSoldOutText: "Please come back tomorrow again.",

    ButtonFreeImageURL: "images/wheel_btn1.png",      // 246x246 무료
    ButtonLoginImageURL: "images/wheel_btn2.png",     // 로그인 필요
    ButtonSpinngInImageURL: "images/wheel_btn3.png",  // 회전 중
    ButtonImageURL: "images/wheel_btn4.png",          // 유료 (50 CLC)
    ButtonTryImageURL: "images/wheel_btn4.png",
    ButtonSoldOutImageURL: "images/wheel_btn5.png",   // 오늘 횟수 소진

    ContentsMain: "<div style=\" text-align:center;\">\nSpin the wheel to unwrap a Christmas gift!<br>\nYou get <B>3 Free Spins</B> every day.<br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px; padding:10px 40px; text-wrap:balance;\">\n<B>Rewards</B><br>\n<B style=\"color:#ffd978\">S</B> <span style=\"white-space:nowrap\">Unique Accessory Selectable Box ×1</span> · <span style=\"white-space:nowrap\">SS Guaranteed D Component : Costume ×1</span> · <span style=\"white-space:nowrap\">+18 Gear Booster ×1</span><br>\n<B style=\"color:#7fe8ff\">A</B> <span style=\"white-space:nowrap\">Omega Equalizer ×4</span> · <span style=\"white-space:nowrap\">Costume Fusion Fiber ×1</span> · <span style=\"white-space:nowrap\">Chip Protector ×2</span> · <span style=\"white-space:nowrap\">Worn Fragment of the Black Book ×3</span><br>\n<B>B</B> <span style=\"white-space:nowrap\">Gear Booster Fuel ×4</span> · <span style=\"white-space:nowrap\">Perfect PNA Evolution Kit ×3</span> · <span style=\"white-space:nowrap\">Resurrection Capsule (5-pack) ×1</span><br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px;\">\nYou can spin the wheel up to 3 times per day.</BR>\nAll rewards will be directly injected to your post box with only 30 day of storage time.</BR>\nPlease make sure you receive and activate them before they expire.</BR>\n<div>",
    ContentsSub: "",
    LinkItemDetailURL: "",
    Enabled: true,
    ActiveYN: "Y"
  }],

  // 휠 칸 순서 = 배열 순서 (위 12시 오른쪽부터 시계방향). Rate = 상대 확률 가중치.
  // 12/10 확정 보상 10종 (피그잼 1748:3142 2차). 확률(Rate)은 가안: S 5 / A 100 / B 195 (합 1000)
  RandomEventItemInfo: [
    { Sort: 1, EventItemCode: "CLS_S1", EventItemName: "Unique Accessory Selectable Box", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 5, ItemImageURL: "images/items/d1.png", ContentsMain: "S Tier" },
    { Sort: 2, EventItemCode: "CLS_B1", EventItemName: "Gear Booster Fuel", EventItemCount: 4, EventItemExpiry: 1, EventItemRate: 195, ItemImageURL: "images/items/d2.png", ContentsMain: "B Tier" },
    { Sort: 3, EventItemCode: "CLS_A1", EventItemName: "Omega Equalizer", EventItemCount: 4, EventItemExpiry: 1, EventItemRate: 100, ItemImageURL: "images/items/d3.png", ContentsMain: "A Tier" },
    { Sort: 4, EventItemCode: "CLS_S2", EventItemName: "SS Guaranteed D Component : Costume", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 5, ItemImageURL: "images/items/d4.png", ContentsMain: "S Tier" },
    { Sort: 5, EventItemCode: "CLS_A2", EventItemName: "Costume Fusion Fiber", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 100, ItemImageURL: "images/items/d5.png", ContentsMain: "A Tier" },
    { Sort: 6, EventItemCode: "CLS_B2", EventItemName: "Perfect PNA Evolution Kit", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 195, ItemImageURL: "images/items/d6.png", ContentsMain: "B Tier" },
    { Sort: 7, EventItemCode: "CLS_A3", EventItemName: "Chip Protector", EventItemCount: 2, EventItemExpiry: 1, EventItemRate: 100, ItemImageURL: "images/items/d7.png", ContentsMain: "A Tier" },
    { Sort: 8, EventItemCode: "CLS_S3", EventItemName: "+18 Gear Booster", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 5, ItemImageURL: "images/items/d8.png", ContentsMain: "S Tier" },
    { Sort: 9, EventItemCode: "CLS_B3", EventItemName: "Resurrection Capsule (5-pack)", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 195, ItemImageURL: "images/items/d9.png", ContentsMain: "B Tier" },
    { Sort: 10, EventItemCode: "CLS_A4", EventItemName: "Worn Fragment of the Black Book", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 100, ItemImageURL: "images/items/d10.png", ContentsMain: "A Tier" }
  ]
};
