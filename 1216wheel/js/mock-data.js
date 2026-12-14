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
    EventFinishDTStr: "Dec 25, 2026 (PDT)",     // 사업팀 12/14: UTC-7 표기는 PDT 로 (UTC 에서 -7 의미)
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

    ContentsMain: "<div style=\" text-align:center;\">\nSpin the wheel to unwrap a Christmas gift!<br>\nYou get <B>3 Free Spins</B> every day.<br>\n<span style=\"font-size:.85em; opacity:.75;\">* Daily spins reset at 15:00 (PDT).</span><br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px; padding:10px 40px; text-wrap:balance;\">\n<B>Rewards</B><br>\n<span style=\"white-space:nowrap\">Lucky Gear Boost I ×1</span> · <span style=\"white-space:nowrap\">Gear Booster Fortifier ×1</span> · <span style=\"white-space:nowrap\">Omega Equalizer (Lv. 93~100) ×1</span> · <span style=\"white-space:nowrap\">Bard's Broken Harp Selectable Box ×3</span> · <span style=\"white-space:nowrap\">Worn Fragment of the Black Book Selectable Box ×3</span> · <span style=\"white-space:nowrap\">Chip Protector ×3</span> · <span style=\"white-space:nowrap\">Costume Fusion Fiber ×5</span> · <span style=\"white-space:nowrap\">Gear Booster Fuel I ×7</span> · <span style=\"white-space:nowrap\">Perfect PNA Evolution Kit ×3</span> · <span style=\"white-space:nowrap\">Resurrection Capsule ×5</span><br>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:center; border-radius:10px; padding:10px 40px;\">\n<img src=\"images/items/bonus.png\" width=\"48\" height=\"48\" style=\"display:block; margin:0 auto 4px;\" alt=\"\">\nComplete <B>25 or more</B> Roulette Spins during the event period<br>\nto receive <B style=\"color:#ffd978\">“S Guaranteed D Component : Gear”</B> as a bonus reward!<br>\n<span style=\"font-size:.9em; opacity:.8;\">*Bonus reward will be distributed sequentially starting December 28 (PDT), after the event period ends.</span>\n</div>\n<br>\n<div style=\" background-color: rgba(255, 255, 255, 0.2); text-align:left; border-radius:10px; padding:10px 20px;\">\n<ul style=\"margin:0; padding-left:1.2em;\">\n<li>You can spin the wheel up to 3 times per day.</li>\n<li>All rewards will be sent directly to your in-game mailbox and can be stored for up to 30 days.</li>\n<li>Please make sure to claim and use them before they expire.</li>\n<li>All items obtained from this event are untradeable.</li>\n</ul>\n</div>",
    ContentsSub: "",
    LinkItemDetailURL: "",
    Enabled: true,
    ActiveYN: "Y"
  }],

  // 휠 칸 순서 = 배열 순서 (위 12시 오른쪽부터 시계방향). Rate = 상대 확률 가중치.
  // 12/10 확정 보상 10종 (피그잼 1748:3142 2차). 확률(Rate)은 가안: S 5 / A 100 / B 195 (합 1000)
  RandomEventItemInfo: [  // 12/14 최종 보상 (피그잼 3차, 등급 없음). 확률 = Rate/1000 (5%→50)
    { Sort: 1, EventItemCode: "CLS_I1", EventItemName: "Lucky Gear Boost I", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 50, ItemImageURL: "images/items/d1.png", ContentsMain: "Drop rate 5%" },
    { Sort: 2, EventItemCode: "CLS_I2", EventItemName: "Gear Booster Fuel I", EventItemCount: 7, EventItemExpiry: 1, EventItemRate: 200, ItemImageURL: "images/items/d2.png", ContentsMain: "Drop rate 20%" },
    { Sort: 3, EventItemCode: "CLS_I3", EventItemName: "Omega Equalizer (Lv. 93~100)", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 50, ItemImageURL: "images/items/d3.png", ContentsMain: "Drop rate 5%" },
    { Sort: 4, EventItemCode: "CLS_I4", EventItemName: "Gear Booster Fortifier", EventItemCount: 1, EventItemExpiry: 1, EventItemRate: 50, ItemImageURL: "images/items/d4.png", ContentsMain: "Drop rate 5%" },
    { Sort: 5, EventItemCode: "CLS_I5", EventItemName: "Costume Fusion Fiber", EventItemCount: 5, EventItemExpiry: 1, EventItemRate: 50, ItemImageURL: "images/items/d5.png", ContentsMain: "Drop rate 5%" },
    { Sort: 6, EventItemCode: "CLS_I6", EventItemName: "Perfect PNA Evolution Kit", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 180, ItemImageURL: "images/items/d6.png", ContentsMain: "Drop rate 18%" },
    { Sort: 7, EventItemCode: "CLS_I7", EventItemName: "Chip Protector", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 50, ItemImageURL: "images/items/d7.png", ContentsMain: "Drop rate 5%" },
    { Sort: 8, EventItemCode: "CLS_I8", EventItemName: "Bard's Broken Harp Selectable Box", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 80, ItemImageURL: "images/items/d8.png?v=1214", ContentsMain: "Drop rate 8%" },
    { Sort: 9, EventItemCode: "CLS_I9", EventItemName: "Resurrection Capsule", EventItemCount: 5, EventItemExpiry: 1, EventItemRate: 220, ItemImageURL: "images/items/d9.png", ContentsMain: "Drop rate 22%" },
    { Sort: 10, EventItemCode: "CLS_I10", EventItemName: "Worn Fragment of the Black Book Selectable Box", EventItemCount: 3, EventItemExpiry: 1, EventItemRate: 70, ItemImageURL: "images/items/d10.png", ContentsMain: "Drop rate 7%" }
  ]
};
