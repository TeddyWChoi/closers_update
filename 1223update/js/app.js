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
        "The Closers have successfully driven the cult out of New Seoul.",
        "The young cult leader and her followers have fled,",
        "while the Order of the Cogwheels and the Order of the Great Plains have vanished without a trace.",
        "But their victory is only half-won.",
        "Susan and Suji Jeo have been abducted, while Jisu Seo has disappeared alongside the Flame King.",
        "To bring them back, the Closers set out for a new battlefield.",
        "Their destination <White Fang Station>,",
        "a space station near the source of dimensional pressure in low Earth orbit."
      ],
      storyQuote: "“Godspeed. May divine protection be with you, Closer.”",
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
        { label: "Required Level", value: "Lv 95" },
        { label: "Recommended TCP", value: "350M" },
        { label: "Party Size", value: "1–4 Players" },
        { label: "Extra Reward", value: "Once daily per character" }
      ],
      materials: [
        { img: I + "ic-iron-parts.webp", name: "Beast King's Ironblood Parts", soft: true },
        { img: I + "ic-hot-crystal.webp", name: "Flame King's Burning Crystal", soft: true }
      ],
      upgrades: [
        {
          title: "1 Module Type",
          steps: [
            { img: I + "ic-tube-1.webp", name: "Dazzling Inferno Tube" },
            { img: I + "ic-tube-2.webp", name: "Transcendent: Dazzling Inferno Tube" },
            { img: I + "ic-tube-3.webp", name: "Ultimate: Dazzling Inferno Tube" }
          ]
        },
        {
          title: "9 Shield Types",
          steps: [
            { img: I + "ic-avatar-1.webp", name: "Prominence Avatar" },
            { img: I + "ic-avatar-2.webp", name: "Super: Prominence Avatar" },
            { img: I + "ic-avatar-3.webp", name: "Extreme: Prominence Avatar" }
          ]
        }
      ],
      extremes: [
        { img: I + "extreme-manticore.webp", title: "Extreme Program: Ironblood King Manticore", ticket: "Extreme Program Entry Ticket:", ticketName: "Ironblood King Manticore" },
        { img: I + "extreme-mammon.webp", title: "Extreme Program: Golden King Mammon", ticket: "Extreme Program Entry Ticket:", ticketName: "Golden King Mammon" }
      ],
      extremeInfo: [
        { label: "Required Level", value: "Lv 95" },
        { label: "Recommended TCP", value: "450M" },
        { label: "Party Size", value: "1–4 Players" },
        { label: "Extra Reward", value: "Once daily per character" }
      ],
      firstRewards: [
        { img: I + "ic-ex-d-gear.webp", name: "EX Guaranteed D Component : Gear", qty: "×1" },
        { img: I + "ic-vaccine.webp", name: "Gear Booster Fortifier", qty: "×20" },
        { img: I + "ic-fuel-lucky.webp", name: "Lucky Gear Booster Fuel", qty: "×20" },
        { img: I + "ic-transfer.webp", name: "Uncommon Enhancement Transfer Device (Level 32)", qty: "×1" }
      ],
      allRewards: [
        { img: I + "ic-vaccine.webp", name: "Gear Booster Fortifier", qty: "×5" },
        { img: I + "ic-fuel-lucky.webp", name: "Lucky Gear Booster Fuel", qty: "×3" },
        { img: I + "ic-fuel-normal.webp", name: "Gear Booster Fuel I", qty: "×20" },
        { img: I + "ic-elixir.webp", name: "Transcendental Elixir", qty: "×3" }
      ],
      milestones: [
        { count: 3, img: I + "ic-fuel-normal.webp", name: "Gear Booster Fuel I", qty: "x10" },
        { count: 5, img: I + "ic-fuel-normal.webp", name: "Gear Booster Fuel I", qty: "x10" },
        { count: 8, img: I + "ic-vaccine.webp", name: "Gear Booster Fortifier", qty: "" },
        { count: 12, img: I + "ic-ex-c.webp", name: "EX~C Component", qty: "x2" },
        { count: 16, img: I + "ic-ex-c.webp", name: "EX~C Component", qty: "x3" },
        { count: 20, img: I + "ic-lv100-box.webp", name: "Lv 100 Box", qty: "", gold: true }
      ],
      vaccineNotes: [
        "Gear Booster Fortifier (Level 21) can only be used to enhance gear at +21 or below.",
        "Up to 300 exchanges can be made during the event period."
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
