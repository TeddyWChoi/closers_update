/* Closers - Ethereal Costume "Void the Universe" / Black Lambs · Wildhüter (EN) / Vue 2 */
(function () {
  var C = window.CLS_CONFIG;
  // 주소의 ?release=wildhuter / ?release=blacklambs (대소문자 무관). 없으면 config.js 의 release
  var asked = (new URLSearchParams(location.search).get("release") || "").toLowerCase();
  var releaseKey = Object.keys(C.releases).filter(function (k) { return k.toLowerCase() === asked; })[0] || C.release;
  var REL = C.releases[releaseKey];
  var isBL = releaseKey === "blackLambs";
  document.title = "[CLOSERS] Ethereal Costume: Void the Universe – " + REL.team;
  var isApple = /Apple/.test(navigator.vendor);
  // PC·태블릿은 고화질(webm = 한국판 원본, safari = 원본에서 변환), 휴대폰 폭은 용량을 줄인 영상(webm-m, safari-m)
  var isSmall = window.matchMedia("(max-width: 899px)").matches;
  var ID = /^[A-Za-z0-9_-]{11}$/;

  // 팀 순서: 사냥터지기 / 검은양(출시 후 오픈) / 시궁쥐·늑대개(미오픈)
  var teams = [
    { name: "Wildhüter", emblem: "images/emb-team01.webp?v=2", open: true },
    { name: "Black Lambs", emblem: "images/emb-team02.webp?v=2", open: isBL },
    { name: "Rattus", emblem: "images/emb-team03.webp?v=2", open: false },
    { name: "Wolf Dog", emblem: "images/emb-team04.webp?v=2", open: false }
  ];

  // 상단 팀 메뉴
  var menu = ["wildhuter", "blackLambs", "rattus", "wolfDog"].map(function (k, i) {
    var current = k === releaseKey;
    return { release: k, name: teams[i].name, emblem: teams[i].emblem, current: current, open: current || !!((C.teamMenu[k] || k === C.release) && C.releases[k]) };
  });

  // 슬라이드: 영상(webm)·보이스(mp3)·문구. 보이스는 원본(한국어) 음성 그대로.
  var slides = [
    {
      file: "1-GATEKEEPER", team: 0,
      title: "Goddess of the Absolute Void",
      quote: "Just watch… I’ll restore the Laws of the Gate myself!",
      lines: [
        "Wow, future me got so strong… Did I get my powers back? Or maybe that’s what I was like back when I was a Lord…",
        "Eek! Y-you heard me?! N-no, I was just saying you looked cool…! The other me I saw before looked so helpless…",
        "I know. I can’t get back all the power I sent to the Netherworld.",
        "But… you wanted to show me that even as I am now, I can restore the Laws of the Gate. Right?",
        "Seeing you reminded me of something. I lost a lot when I became human, but I’ve gained so much, too.",
        "So I’ll put my trust in you and keep going. You can trust me, too. Keep your eyes on me! I’m Mois, the Closer who’ll set the Laws of the Gate right!"
      ]
    },
    {
      file: "2-LIBRARIAN", team: 0,
      title: "Librarian of All Creation",
      quote: "Come on, take a seat. I’ll teach you all there is to know about the universe!",
      lines: [
        "So you took in all the knowledge in the Library…",
        "Well, somewhere out there in time and space, there was bound to be a me with more guts than sense.",
        "You crammed all that into your head, and now you’re barely holding it together. How do you expect to look after anyone else…?",
        "You remind me of a certain someone… No, scratch that. The thought of you doing all that with my face just turned my stomach."
      ]
    },
    {
      file: "3-AEGIS", team: 0,
      title: "Shield of the Radiant Constellation",
      quote: "Now I can light the way for my friends!",
      lines: [
        "I don’t get much taller, do I…? Oh, you’re still growing? What a relief…",
        "You’re exactly how I pictured a flawless grown-up would be. That’s why I thought you were all grown up already.",
        "I’ve always wanted to take the lead, break straight through the enemy lines, and bring everyone home without a scratch.",
        "I know how hard that is. But you showed me it’s possible, didn’t you?",
        "Just you wait. I’ll catch up to you soon!"
      ]
    },
    {
      file: "4-ASTRA", team: 0,
      title: "Blessed Elixir of the Cosmos",
      quote: "Take my hand. The elixir of the cosmos… will keep you safe!",
      lines: [
        "Whoa… It’s weird seeing myself so calm. You don’t look like the elixir’s taken over, either.",
        "Honestly, I’m a little jealous. I bet you never made the mistakes I did.",
        "I still think about it sometimes. If only I’d let go of Mom a little sooner. If only I’d stopped hating Dimensional Monsters a little sooner.",
        "But… it’s okay. I got to say a proper goodbye to Mom, too. I even made friends with a Dimensional Monster.",
        "So even if I’m a teensy bit jealous, I really, really like who I am now!"
      ]
    },
    {
      file: "5-MYSTIC", team: 0,
      title: "Sword Saint of Absolute Zero",
      quote: "Let all creation embrace the silence of the cosmos.",
      lines: [
        "Such overwhelming force that all falls silent before you… I need hardly ask whom you inherited it from.",
        "I must concede that much to him. His power is far beyond my reach.",
        "But I… have no wish to grow so strong that I would turn my back on Xue.",
        "What was it that drove you to seek such strength?"
      ]
    },
    {
      file: "6-BEAST", team: 0,
      title: "The Sun That Reclaimed Its Name",
      quote: "I’ll drive away the darkness of the universe! I’ll shine as bright as the sun!",
      lines: [
        "You look just like Seth, but you seem so grown-up… Hey! Seth is NOT a little kid! You’re barely bigger than Seth!",
        "Still, Seth thinks you might be even cooler than Seth. So warm, so bright… Even more like the sun than Seth!",
        "Hmm? Seth will be just like you someday? Of course! Seth eats well and trains very hard!",
        "Seth will get strong soon, too, and be a king who gives everyone lots and lots of warm power!"
      ]
    },
    {
      file: "7-caster", team: 1,
      title: "A Drizzle in a Solar Storm",
      quote: "Even in the wake of a storm, the stars still shine.",
      lines: [
        "I’ve never regretted the years I spent living for revenge.",
        "Those years made me a Closer, brought me to the Black Lambs, and gave me back a friend I’d lost.",
        "They let me defeat the one who killed my parents and protect the people I love.",
        "But… the truth is, I spent a lot of that time struggling on my own.",
        "So, in my own way, I want to be like a gentle drizzle.",
        "The kind of rain that helps new life take root where everything’s been lost to the flames."
      ]
    },
    {
      file: "8-striker", team: 1,
      title: "Star of a New Dawn",
      quote: "No more hesitation. Together, we’ll protect this planet.",
      lines: [
        "…Becoming a guardian didn’t change me as much as I thought it would. I guess that’s a relief.",
        "But I’m ready to accept whatever ending comes my way.",
        "I hesitated for a long time because I didn’t want to lose my ordinary life…",
        "If it means sacrificing my friends… and Mom, then even a moment’s hesitation is more than I can afford.",
        "When I get another chance, I just hope I make my choice in time."
      ]
    },
    {
      file: "9-ranger", team: 1,
      title: "The Blade That Cuts Through the Cosmos",
      quote: "There’s nothing I can’t cut! Want proof? Let’s fight!",
      lines: [
        "A Sword Master… I’ve seen one in that game Seha and Seokbong play! They make them look so strong and cool!",
        "I’m really going to get that good? Cutting through rifts in space… I can’t even picture it, let alone believe it.",
        "Still, it feels great to know I can get so much stronger!",
        "Fighting alongside the Black Lambs, protecting my family, learning the ropes at the Inspection Department… That means I can do it all, right?",
        "Haha, now I’m itching to train! Come on, teach me a move or two. Please?"
      ]
    },
    {
      file: "10-fighter", team: 1,
      title: "Wanderer of the Void",
      quote: "How about we just go wherever our feet take us? It’s a big universe out there.",
      lines: [
        "Hmm… You sure you can just drift around like that? What? You could spend your whole life taking it easy and still not have time to see all the sights in the universe?",
        "Haha, so the kids can handle themselves now, and I can finally put my feet up.",
        "Yeah, the kids on my team are already fine Closers. They’ve got the skills and the nerve. I know I can count on them.",
        "But that’s one thing… and worrying about them is another. I can’t help it.",
        "Even when they’re my age and they’ve gone on to do greater things than I ever did, I’ll still worry. That’s what it means to look after someone."
      ]
    },
    {
      file: "11-lancer", team: 1,
      title: "The Spear That Feeds on Nebulae",
      quote: "I want to show you a little more of what I can do. As a guardian of the universe.",
      lines: [
        "So now that you and Misteltein make the perfect team, it’s time to study the theory, too, instead of just learning by doing…?",
        "Is that why you’re reading all these hard books? I still can’t read anything that complicated…",
        "Ahaha! Bona and Gremory tried to recruit you for their research team? But you’d still rather be a Closer!",
        "Yeah, I know. It was fun traveling around the outer dimensions and studying all those strange things…",
        "But I think it’s way more fun to hunt down the bad guys and save people together. It feels so much more worthwhile, too!"
      ]
    },
    {
      file: "12-idol", team: 1,
      title: "Interstellar Idol",
      quote: "Right here, right now… this’ll be the brightest stage in the universe!",
      lines: [
        "Ahaha! You’re amazing! You’re giving it your all as a Closer AND an idol, and you’re absolutely nailing both!",
        "Me? I want to focus on being a Closer for a while. I’m still pretty new at this, after all…",
        "We’ve got a big fight coming up, so I’m going to give my teammates all the support I can.",
        "Someday, when we’ve driven back all the bad Dimensional Monsters and the world’s a little more peaceful… maybe I’ll put on a special concert.",
        "The greatest show in the universe, just for the fans who waited for me and all the heroes who kept this world safe!"
      ]
    }
  ];

  var parts = ["Weapon", "Hair", "Chest", "Legs", "Feet", "Hands"];
  var accs = ["Halo<br>(Hat)", "Crown<br>(Cheeks)", "Orb<br>(Back)", "Star Eye<br>(Eye)"];
  var partX = [108, 238, 368, 498, 628, 758];
  var accX = [238, 368, 498, 628];

  // 아직 열리지 않은 팀의 캐릭터는 좌우 버튼에서도 빠짐
  slides = slides.filter(function (s) { return teams[s.team].open; });

  new Vue({
    el: "#app",
    data: {
      cfg: C,
      rel: REL,
      menu: menu,
      hero: isBL ? "0-caster" : "0-mois",
      img: isBL ? "-bl" : "",
      teams: teams,
      slides: slides,
      index: isBL ? 6 : 0, // 처음 보이는 캐릭터: 출시 팀의 첫 번째
      voicePlaying: false,
      voiceReady: false,
      status: "",
      scenarioTeam: 0,
      activeVideo: "",
      parts: parts.map(function (t, i) { return { t: t, x: partX[i] }; }),
      accs: accs.map(function (t, i) { return { t: t, x: accX[i] }; }),
      rewards: [
        { n: 45, t: REL.team + ": Void the Universe Costume Exchange Ticket Selectable Box" },
        { n: 85, t: "Void the Universe Visual Ticket Bundle" },
        { n: 130, t: REL.team + ": Void the Universe Costume Exchange Ticket Selectable Box" },
        { n: 175, t: "Void the Universe Accessory Selectable Box" },
        { n: 225, t: "SS Guaranteed D Component : Costume ×2" },
        { n: 260, t: "Void the Universe Accessory Selectable Box" },
        { n: 300, t: "EX Guaranteed D Component : Costume" },
        { n: 350, t: REL.team + ": Void the Universe Complete Full Set Box" }
      ],
      rewardY: [76, 162, 254, 338, 428, 515, 603, 690],
      cards: {
        pv: { id: REL.videos.pv, label: "PV" },
        town: { id: REL.videos.town, label: "Town Motion" },
        dungeon: { id: REL.videos.dungeon, label: "Dungeon Motion" }
      }
    },
    computed: {
      slide: function () { return this.slides[this.index]; },
      webm: function () { return this.clip(this.slide.file); },
      voice: function () { return "images/voice/" + this.slide.file + ".mp3"; }
    },
    watch: {
      index: function () { this.stopVoice(); this.voiceReady = false; this.status = ""; this.$nextTick(this.playSlide); }
    },
    mounted: function () {
      this.playSlide();
      var title = this.$el.querySelector(".wh-title");
      if (title && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
        setTimeout(function () { title.classList.add("is-sweeping"); }, 200);
      }
    },
    methods: {
      // 사파리(아이폰 포함)는 webm 투명 배경을 지원하지 않음 → 첫 화면은 투명 mov, 슬라이드는 mp4
      // (투명 mov 는 반드시 애플 avconvert 로 만들 것. ffmpeg 로 만든 것은 사파리에서 재생되지 않음)
      clip: function (f) {
        if (!isApple) return (isSmall ? "images/webm-m/" : "images/webm/") + f + ".webm?v=3";
        return (isSmall ? "images/safari-m/" : "images/safari/") + f + (f.indexOf("0-") === 0 ? ".mov" : ".mp4") + "?v=2";
      },
      // 섹션 이미지에서 아이콘 하나를 잘라 쓰는 배경 스타일 (x, y = 아이콘 중심)
      sprite: function (n, x, y, size) {
        return { width: size + "px", height: size + "px", backgroundImage: "url(images/section" + n + this.img + ".webp?v=2)", backgroundPosition: (size / 2 - x) + "px " + (size / 2 - y) + "px" };
      },
      thumb: function (id) { return ID.test(id) ? "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg" : ""; },
      // 1280px 썸네일이 없는 영상은 유튜브가 120px 회색 그림을 보냄 → 640px, 480px 순으로 바꿔 씀
      thumbFallback: function (e) {
        var img = e.target;
        if (img.naturalWidth > 120) return;
        if (/maxresdefault/.test(img.src)) img.src = img.src.replace("maxresdefault", "sddefault");
        else if (/sddefault/.test(img.src)) img.src = img.src.replace("sddefault", "hqdefault");
      },
      embed: function (id) { return "https://www.youtube.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0"; },
      openVideo: function (key) {
        if (!ID.test(this.cards[key].id)) return;
        this.stopVoice();
        this.activeVideo = key;
      },
      playSlide: function () {
        var v = this.$refs.slideVideo;
        if (v) { v.load(); v.play().catch(function () {}); }
      },
      prev: function () { this.index = (this.index - 1 + this.slides.length) % this.slides.length; },
      next: function () { this.index = (this.index + 1) % this.slides.length; },
      pickTeam: function (t) {
        if (!this.teams[t].open) return;
        for (var i = 0; i < this.slides.length; i++) if (this.slides[i].team === t) { this.index = i; return; }
      },
      stopVoice: function () {
        var a = this.$refs.voice;
        if (a) { a.pause(); a.currentTime = 0; }
        this.voicePlaying = false;
      },
      toggleVoice: function () {
        var a = this.$refs.voice, vm = this;
        if (!a) return;
        if (!a.paused) { this.stopVoice(); return; }
        this.activeVideo = "";
        a.play().then(function () { vm.voicePlaying = true; })
          .catch(function () { vm.voicePlaying = false; vm.status = "Unable to play the voice."; });
      },
      onSlideError: function () { this.status = "Unable to load the character video."; },
      openScenario: function () {
        this.scenarioTeam = this.slide.team;
        this.$refs.dialog.showModal();
        this.$nextTick(function () { this.$refs.scenarioBody.scrollTop = 0; });
      },
      pickScenario: function (t) {
        if (!this.teams[t].open) return;
        this.scenarioTeam = t;
        this.$refs.scenarioBody.scrollTop = 0;
      },
      go: function (e, url) { if (!url || url === "#") e.preventDefault(); }
    }
  });
})();
