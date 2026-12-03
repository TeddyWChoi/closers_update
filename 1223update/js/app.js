/* Closers - Whitefang Station update (EN) / Vue 2 */
(function () {
  var C = window.CLS_CONFIG;
  var I = "images/";

  new Vue({
    el: "#app",
    data: {
      cfg: C,
      playing: false,
      videoMsg: "",
      story: [
        "The Closers succeeded in driving the Cult out of New Seoul.",
        "The young Cult Leader and her Taoists fled,",
        "and the Legion of Gears and the Legion of the Great Plains vanished without a trace.",
        "But this was only half a victory.",
        "Soyoung and the Reservoir have been taken. Seo Jisu disappeared along with the Flame King.",
        "To bring them back, the Closers head for a new battlefield:",
        "the source of Dimensional Pressure, located in low Earth orbit,",
        "and the space station nearby — <Whitefang Station>."
      ],
      storyQuote: "“Godspeed. May the gods be with you, Closer.”",
      missions: [
        { img: I + "mission-siege.webp", name: "Space Siege" },
        { img: I + "mission-domain.webp", name: "Domain of Terror" },
        { img: I + "mission-gate.webp", name: "Gate of Heaven" }
      ],
      bosses: [
        { img: I + "boss-manticore.webp", sub: "Beast King", name: "Manticore", side: "left" },
        { img: I + "boss-mammon.webp", sub: "Flame King", name: "Mammon", side: "right" }
      ],
      showdownInfo: [
        { label: "Entry Level", value: "Lv 95" },
        { label: "Recommended Total CP", value: "350M" },
        { label: "Party Size", value: "1–4 Players" },
        { label: "Extra Reward", value: "Once daily per character" }
      ],
      materials: [
        { img: I + "ic-iron-parts.webp", name: "Beast King's Iron-Blood Parts", soft: true },
        { img: I + "ic-hot-crystal.webp", name: "Flame King's Hot Crystal", soft: true }
      ],
      upgrades: [
        {
          title: "1 Module",
          steps: [
            { img: I + "ic-tube-1.webp", name: "Dazzling Tube of Karma" },
            { img: I + "ic-tube-2.webp", name: "Super: Dazzling Tube of Karma" },
            { img: I + "ic-tube-3.webp", name: "Extreme: Dazzling Tube of Karma" }
          ]
        },
        {
          title: "9 Shields",
          steps: [
            { img: I + "ic-avatar-1.webp", name: "Prominence Avatar" },
            { img: I + "ic-avatar-2.webp", name: "Super: Prominence Avatar" },
            { img: I + "ic-avatar-3.webp", name: "Extreme: Prominence Avatar" }
          ]
        }
      ],
      extremes: [
        { img: I + "extreme-manticore.webp", title: "Extreme Program: Iron-Blooded King Manticore", ticket: "Extreme Program Ticket:", ticketName: "Iron-Blooded King Manticore" },
        { img: I + "extreme-mammon.webp", title: "Extreme Program: Golden King Mammon", ticket: "Extreme Program Ticket:", ticketName: "Golden King Mammon" }
      ],
      extremeInfo: [
        { label: "Entry Level", value: "Lv 95" },
        { label: "Recommended Total CP", value: "450M" },
        { label: "Party Size", value: "1–4 Players" },
        { label: "Extra Reward", value: "Once daily per character" }
      ],
      firstRewards: [
        { img: I + "ic-ex-d-gear.webp", name: "EX Guaranteed D Component: Gear", qty: "x1" },
        { img: I + "ic-vaccine.webp", name: "Enhancer Vaccine", qty: "x20" },
        { img: I + "ic-fuel-lucky.webp", name: "Lucky Enhancer Fuel", qty: "x20" },
        { img: I + "ic-transfer.webp", name: "Advanced Enhancement Transfer Device (Lv 32)", qty: "x1" }
      ],
      allRewards: [
        { img: I + "ic-vaccine.webp", name: "Enhancer Vaccine", qty: "x5" },
        { img: I + "ic-fuel-lucky.webp", name: "Lucky Enhancer Fuel", qty: "x3" },
        { img: I + "ic-fuel-normal.webp", name: "Standard Enhancer Fuel", qty: "x20" },
        { img: I + "ic-elixir.webp", name: "Elixir of Transcendence", qty: "x3" }
      ],
      milestones: [
        { count: 3, img: I + "ic-fuel-normal.webp", name: "Standard Enhancer Fuel", qty: "x10" },
        { count: 5, img: I + "ic-fuel-normal.webp", name: "Standard Enhancer Fuel", qty: "x10" },
        { count: 8, img: I + "ic-vaccine.webp", name: "Enhancer Vaccine", qty: "" },
        { count: 12, img: I + "ic-ex-c.webp", name: "EX~C Component", qty: "x2" },
        { count: 16, img: I + "ic-ex-c.webp", name: "EX~C Component", qty: "x3" },
        { count: 20, img: I + "ic-lv100-box.webp", name: "Lv 100 Box", qty: "", gold: true }
      ],
      vaccineNotes: [
        "‘Enhancer Vaccine (Lv 21)’ can only be used when enhancing equipment up to +21.",
        "You can exchange up to 300 times during the event period."
      ]
    },
    computed: {
      thumb: function () {
        return this.validId ? "url(https://i.ytimg.com/vi/" + C.videoId + "/hqdefault.jpg)" : "none";
      },
      validId: function () {
        return /^[\w-]{11}$/.test((C.videoId || "").trim());
      },
      embed: function () {
        return "https://www.youtube.com/embed/" + C.videoId + "?autoplay=1&playsinline=1&rel=0";
      }
    },
    methods: {
      play: function () {
        if (!this.validId) { this.videoMsg = "Video coming soon."; return; }
        this.playing = true;
      },
      go: function (e, url) {
        if (!url || url === "#") e.preventDefault();
      }
    }
  });
})();
