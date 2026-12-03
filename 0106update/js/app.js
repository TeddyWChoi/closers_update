/* Closers - Ethereal Costume "Void the Universe" / Wildhuter (EN) / Vue 2 */
(function () {
  var C = window.CLS_CONFIG;
  var ID = /^[A-Za-z0-9_-]{11}$/;

  // 팀 순서: 사냥터지기(오픈) / 검은양 / 시궁쥐 / 늑대개 (미오픈)
  var teams = [
    { name: "Wildhuter", emblem: "images/emb-team01.webp", open: true },
    { name: "Black Lambs", emblem: "images/emb-team02.webp", open: false },
    { name: "Rats", emblem: "images/emb-team03.webp", open: false },
    { name: "Wolfdogs", emblem: "images/emb-team04.webp", open: false }
  ];

  // 슬라이드: 영상(webm)·보이스(mp3)·문구. 보이스는 원본(한국어) 음성 그대로.
  var slides = [
    {
      file: "1-GATEKEEPER", team: 0,
      title: "Goddess of the Absolute Void",
      quote: "Watch over me… I'll restore the Law of the Gate once more!",
      lines: [
        "My future self got really strong…? Did I get my power back? No, I look just like I did back when I was a Lord…",
        "Eek?! Y-you were listening? N-no, it's just… you looked cool! The other version of me I saw before looked so frail…",
        "Yeah, I know. I can't get back all the power I let go of.",
        "Still… you wanted to tell me that even the me of now can restore the Law of the Gate, right?",
        "Seeing you, I realized something. I lost a lot when I became human, but I gained just as much.",
        "So I'll believe in myself and keep moving forward. Believe in me and watch over me, too. I'm Closer Moa, who'll set the Law of the Gate right!"
      ]
    },
    {
      file: "2-LIBRARIAN", team: 0,
      title: "Librarian of All Creation",
      quote: "Now, sit down. From here on, I'll teach you everything in the universe.",
      lines: [
        "So he took in the knowledge of “the Library”…",
        "Well, in some other space-time, there could be a version of me who knows no fear.",
        "Cramming what he can't handle into his head and playing guardian when he can barely carry himself…",
        "Exactly like a certain someone… No. I take that back. He looks like my father in a mask, and it's turning my stomach."
      ]
    },
    {
      file: "3-AEGIS", team: 0,
      title: "Shield of the Radiant Constellation",
      quote: "The me of now can light the way for my comrades to move forward!",
      lines: [
        "Huh, I don't get much taller… Oh, maybe I'm not done growing yet? What a relief…",
        "I always imagined that a flawless adult would be someone just like this. That's why I thought I was already grown up.",
        "I wanted to stand at the front, break the enemy lines completely, and protect everyone without a single scratch.",
        "I know. I know how hard that is. But you showed me it isn't impossible, right?",
        "Just you wait. I'll catch up to you soon!"
      ]
    },
    {
      file: "4-ASTRA", team: 0,
      title: "Elixir of the Blessed Universe",
      quote: "Take my hand. The Elixir of the Universe will protect you!",
      lines: [
        "Whoa… I'm so calm, it feels kind of strange. And it doesn't look like the Elixir has swallowed me, either.",
        "Honestly, I'm a little jealous. It seems like you never made the mistakes I made.",
        "I still think about it sometimes. If only I'd let go of Mom a little sooner. If only I'd stopped hating the Dimensionals a little sooner.",
        "Still… it's fine. I've said goodbye to Mom, and I've even become friends with Dimensionals.",
        "So even if I'm a little jealous, I really like who I am now!"
      ]
    },
    {
      file: "5-MYSTIC", team: 0,
      title: "Sword Saint of Absolute Zero",
      quote: "All creation, accept the stillness of the universe.",
      lines: [
        "A figure who silences everything with overwhelming might… No need to ask whose power you inherited.",
        "I must admit that strength, without question. It's at a level I could never reach.",
        "But I… don't wish to grow stronger at the cost of throwing away who I am.",
        "What did you have to become so strong for?"
      ]
    },
    {
      file: "6-BEAST", team: 0,
      title: "The Sun Who Reclaimed Her Name",
      quote: "I'll drive away the darkness of the universe! Shine bright like the sun!",
      lines: [
        "You look just like Seth, but you act like a grown-up… Hey! Seth is not a kid! You're not much bigger than Seth, either!",
        "Still, you're way cooler than Seth. Super warm, super bright… and even prettier than Seth.",
        "Huh? Seth can become like that someday too? Of course! Seth eats well, trains well, and studies hard, too!",
        "Seth will get super strong too, and become a queen who shares her warm power with everyone!"
      ]
    }
  ];

  var parts = ["Weapon", "Hair", "Top", "Bottom", "Shoes", "Gloves"];
  var accs = ["Halo<br>(Hat)", "Crown<br>(Face Middle)", "Orb<br>(Back)", "Star Eye<br>(Pupils)"];
  var partX = [108, 238, 368, 498, 628, 758];
  var accX = [238, 368, 498, 628];

  new Vue({
    el: "#app",
    data: {
      cfg: C,
      teams: teams,
      slides: slides,
      index: 0,
      voicePlaying: false,
      voiceReady: false,
      status: "",
      scenarioTeam: 0,
      activeVideo: "",
      parts: parts.map(function (t, i) { return { t: t, x: partX[i] }; }),
      accs: accs.map(function (t, i) { return { t: t, x: accX[i] }; }),
      rewards: [
        { n: 50, t: "Wildhuter: Void the Universe Outfit Exchange Ticket Selection Box" },
        { n: 100, t: "Void the Universe Visual Ticket Bundle" },
        { n: 150, t: "Wildhuter: Void the Universe Outfit Exchange Ticket Selection Box" },
        { n: 200, t: "Void the Universe Accessory Selection Box" },
        { n: 250, t: "SS Guaranteed D Component: Costume", wide: true },
        { n: 300, t: "Void the Universe Accessory Selection Box" },
        { n: 350, t: "EX Guaranteed D Component: Costume" },
        { n: 400, t: "Wildhuter: Void the Universe Complete Full Set Box" }
      ],
      rewardY: [76, 162, 254, 338, 428, 515, 603, 690],
      cards: {
        pv: { id: C.videos.pv, label: "PV" },
        town: { id: C.videos.town, label: "Town Motion" },
        dungeon: { id: C.videos.dungeon, label: "Dungeon Motion" }
      }
    },
    computed: {
      slide: function () { return this.slides[this.index]; },
      webm: function () { return "images/webm/" + this.slide.file + ".webm?v=2"; },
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
      thumb: function (id) { return ID.test(id) ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : ""; },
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
