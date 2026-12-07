// 크리스마스 장식 공용 함수 (1216_wr_wheel/_src/tools/deco.html 에서 가져옴)
var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
function f(n) { return n.toFixed(1); }

var DEFS = '<defs>' +
  '<linearGradient id="snowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3f8ff"/><stop offset="1" stop-color="#c9dcf0"/></linearGradient>' +
  '<linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fa354"/><stop offset=".55" stop-color="#1c6e33"/><stop offset="1" stop-color="#0b4220"/></linearGradient>' +
  '<radialGradient id="berryG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff8a80"/><stop offset=".45" stop-color="#e3202a"/><stop offset="1" stop-color="#7d0710"/></radialGradient>' +
  '<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#2a0a05" flood-opacity=".55"/></filter>' +
  '<filter id="soft"><feGaussianBlur stdDeviation="1.4"/></filter>' +
  '<filter id="soft2"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<radialGradient id="spark"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '</defs>';

// 호랑가시 잎 (원점에서 오른쪽으로 뻗음, 길이 64)
var LEAF = 'M0,0 Q7,-9 13,-7 Q15,-15 25,-12 Q29,-19 39,-14 Q45,-19 55,-11 L66,0 L55,11 Q45,19 39,14 Q29,19 25,12 Q15,15 13,7 Q7,9 0,0 Z';
function leaf(x, y, rot, s) {
  return '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
    '<path d="' + LEAF + '" fill="url(#leafG)" stroke="#06301a" stroke-width="1"/>' +
    '<path d="M3,0 Q32,-2 60,0" fill="none" stroke="#8fd48f" stroke-width="1.4" stroke-opacity=".7"/></g>';
}
function berry(x, y, r) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#berryG)" stroke="#5a0309" stroke-width=".8"/>' +
    '<circle cx="' + f(x - r * .35) + '" cy="' + f(y - r * .38) + '" r="' + f(r * .28) + '" fill="#fff" fill-opacity=".85"/>';
}
function holly(x, y, s, flip) {
  var k = flip ? -1 : 1;
  return '<g filter="url(#sh)" transform="translate(' + x + ',' + y + ') scale(' + (k * s) + ',' + s + ')">' +
    leaf(0, 0, -160, 1) + leaf(0, 0, -20, 1) + leaf(0, 0, 95, .78) +
    berry(-6, 4, 8) + berry(7, 6, 8) + berry(0, -6, 7.5) + '</g>';
}
// 눈 덮개: 위쪽 가장자리(x0~x1, 기준 y)를 따라 울퉁불퉁한 띠
function snowCap(x0, x1, yTop, yBot, droop) {
  var pts = [], n = 90, i, x, y;
  for (i = 0; i <= n; i++) {
    x = x0 + (x1 - x0) * i / n;
    var e = Math.min(i, n - i) / n; // 양끝 처짐
    y = yTop - 3 * Math.sin(i * .55) - 2.5 * Math.sin(i * 1.7 + 1) - 2 * rnd() + (e < .06 ? (0.06 - e) * droop * 18 : 0);
    pts.push([x, y]);
  }
  var bot = [];
  for (i = n; i >= 0; i--) {
    x = x0 + (x1 - x0) * i / n;
    var e2 = Math.min(i, n - i) / n;
    y = yBot + 1.5 * Math.sin(i * 1.1) + (e2 < .06 ? (0.06 - e2) * droop * 22 : 0);
    if (i % 9 === 4 && e2 > .08) y += 5 + rnd() * 5; // 고드름처럼 흘러내린 눈
    bot.push([x, y]);
  }
  var all = pts.concat(bot), d = 'M' + f(all[0][0]) + ',' + f(all[0][1]);
  for (i = 1; i < all.length; i++) {
    var p = all[i - 1], q = all[i];
    d += ' Q' + f(p[0]) + ',' + f(p[1]) + ' ' + f((p[0] + q[0]) / 2) + ',' + f((p[1] + q[1]) / 2);
  }
  return '<path d="' + d + ' Z" fill="url(#snowG)" stroke="#aac4de" stroke-width=".8" filter="url(#sh)"/>';
}
function sparkle(x, y, r) {
  return '<g transform="translate(' + x + ',' + y + ')"><circle r="' + r + '" fill="url(#spark)"/>' +
    '<path d="M0,-' + r * 1.6 + ' L' + r * .18 + ',0 L0,' + r * 1.6 + ' L-' + r * .18 + ',0Z M-' + r * 1.6 + ',0 L0,' + r * .18 + ' L' + r * 1.6 + ',0 L0,-' + r * .18 + 'Z" fill="#fff"/></g>';
}
function flake(x, y, s, op) {
  var arms = '';
  for (var a = 0; a < 6; a++) arms += '<g transform="rotate(' + (a * 60) + ')"><line x1="0" y1="0" x2="0" y2="-10"/><line x1="0" y1="-6" x2="3" y2="-9"/><line x1="0" y1="-6" x2="-3" y2="-9"/></g>';
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="' + op + '">' + arms + '</g>';
}
