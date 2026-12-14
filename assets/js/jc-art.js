/* Journal club: ilustrações geradas por código (compartilhadas pela revista, tendências e Journal club). */
(function () {
  function rng(seed) { var a = 0; for (var i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) | 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var PAL = {
    moire: ['#0b1d3a', '#132f5c', '#34d3e6', '#ff5fa2', '#ffd25e'],
    espectro: ['#140f2b', '#2b1858', '#ffb347', '#53e0c3', '#ff6f91'],
    torcao: ['#06231f', '#0d3b33', '#7cf0c8', '#f6e27a', '#ffffff'],
    rede: ['#1b1030', '#3a1c5c', '#c58bff', '#5ee7ff', '#ffd25e'],
    luz: ['#030b1f', '#0e2350', '#8fd3ff', '#ff9ad5', '#fff3b0'],
    passeio: ['#22120b', '#4a2414', '#ff9f43', '#ffd8a8', '#6ee7ff'],
    favo: ['#0c1a2b', '#173a5e', '#5ab0ff', '#ff8a5c', '#e8f1ff'],
    sensor: ['#0d2017', '#1c4a33', '#7be495', '#ffe066', '#ff7a7a'],
    ions: ['#1d0f12', '#4b1b24', '#ff6b6b', '#ffd166', '#7ae7ff'],
    cristal: ['#10141f', '#26304a', '#9fb7ff', '#ff9e64', '#f7f7ff']
  };
  function bg(p, id) { return '<defs><linearGradient id="g' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[0] + '"/></linearGradient><radialGradient id="r' + id + '" cx=".7" cy=".25" r=".8"><stop offset="0" stop-color="' + p[2] + '" stop-opacity=".28"/><stop offset="1" stop-color="' + p[2] + '" stop-opacity="0"/></radialGradient></defs><rect width="400" height="560" fill="url(#g' + id + ')"/><rect width="400" height="560" fill="url(#r' + id + ')"/>'; }
  function hexPts(cx, cy, r) { var s = ''; for (var k = 0; k < 6; k++) { var a = Math.PI / 3 * k + Math.PI / 6; s += (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1) + ' '; } return s; }
  function art(type, seed) {
    var p = PAL[type] || PAL.moire, R = rng(seed + type), id = (seed + type).replace(/\W/g, '').slice(-10) + Math.floor(R() * 1e6), s = bg(p, id), i, j, x, y;
    if (type === 'moire' || type === 'torcao') {
      var th = (type === 'moire' ? 4.2 : 2.6) + R() * 1.5, d = type === 'moire' ? 13 : 11;
      [0, th].forEach(function (ang, n) {
        var g = '<g transform="rotate(' + ang.toFixed(2) + ' 200 280)" fill="' + p[2 + n] + '" opacity="' + (n ? .85 : .75) + '">';
        for (j = -30; j < 52; j++) for (i = -24; i < 40; i++) { x = i * d + (j % 2 ? d / 2 : 0); y = j * d * .866; if (x > -120 && x < 520 && y > -120 && y < 680) g += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (type === 'moire' ? 2.3 : 1.8) + '"/>'; }
        s += g + '</g>';
      });
      if (type === 'torcao') { s += '<g stroke="' + p[4] + '" stroke-opacity=".18" stroke-width="1">'; for (i = -20; i < 60; i++) s += '<line x1="' + (i * 14) + '" y1="-50" x2="' + (i * 14 - 120) + '" y2="610"/>'; s += '</g>'; }
    } else if (type === 'espectro') {
      for (j = 0; j < 16; j++) {
        var yb = 120 + j * 24, path = 'M0 ' + yb, c1 = 60 + R() * 60, c2 = 170 + R() * 80, c3 = 290 + R() * 70, a1 = 30 + R() * 60, a2 = 20 + R() * 50, a3 = 10 + R() * 40;
        for (x = 0; x <= 400; x += 4) { var v = a1 * Math.exp(-Math.pow((x - c1) / 9, 2)) + a2 * Math.exp(-Math.pow((x - c2) / 22, 2)) + a3 * Math.exp(-Math.pow((x - c3) / 45, 2)); path += ' L' + x + ' ' + (yb - v).toFixed(1); }
        s += '<path d="' + path + '" fill="none" stroke="' + (j % 3 === 0 ? p[3] : j % 3 === 1 ? p[2] : p[4]) + '" stroke-width="1.6" stroke-opacity="' + (.35 + j / 26).toFixed(2) + '"/>';
      }
    } else if (type === 'rede') {
      var layers = [5, 8, 9, 8, 4], nodes = [];
      layers.forEach(function (n, li) { var col = []; for (i = 0; i < n; i++) col.push([50 + li * 75, 90 + (i + .5) * (380 / n) + (R() - .5) * 14]); nodes.push(col); });
      s += '<g fill="none" stroke-width="1">';
      for (var li = 0; li < nodes.length - 1; li++) nodes[li].forEach(function (a) { nodes[li + 1].forEach(function (b) { if (R() < .55) s += '<path d="M' + a[0] + ' ' + a[1].toFixed(1) + ' C' + (a[0] + 38) + ' ' + a[1].toFixed(1) + ' ' + (b[0] - 38) + ' ' + b[1].toFixed(1) + ' ' + b[0] + ' ' + b[1].toFixed(1) + '" stroke="' + (R() < .2 ? p[4] : p[3]) + '" stroke-opacity="' + (.15 + R() * .4).toFixed(2) + '"/>'; }); });
      s += '</g>';
      nodes.forEach(function (col) { col.forEach(function (a) { var r = 4 + R() * 6; s += '<circle cx="' + a[0] + '" cy="' + a[1].toFixed(1) + '" r="' + (r + 4).toFixed(1) + '" fill="' + p[2] + '" opacity=".18"/><circle cx="' + a[0] + '" cy="' + a[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + p[2] + '"/>'; }); });
    } else if (type === 'luz') {
      for (j = 0; j < 22; j++) for (i = 0; i < 16; i++) { x = 20 + i * 24 + (j % 2) * 12; y = 30 + j * 24; var dd = Math.hypot(x - 200, y - 260); s += '<circle cx="' + x + '" cy="' + y + '" r="' + (1.2 + 2.2 * Math.exp(-dd / 140)).toFixed(2) + '" fill="' + p[4] + '" opacity="' + (.25 + .6 * Math.exp(-dd / 160)).toFixed(2) + '"/>'; }
      for (i = 1; i < 12; i++) s += '<rect x="' + (200 - i * 17) + '" y="' + (260 - i * 21) + '" width="' + (i * 34) + '" height="' + (i * 42) + '" rx="' + (i * 14) + '" fill="none" stroke="' + (i % 2 ? p[2] : p[3]) + '" stroke-opacity="' + (.9 - i * .07).toFixed(2) + '" stroke-width="' + (i < 4 ? 2.4 : 1.4) + '"/>';
      s += '<circle cx="200" cy="260" r="10" fill="' + p[4] + '"/><circle cx="200" cy="260" r="34" fill="' + p[4] + '" opacity=".2"/>';
    } else if (type === 'passeio') {
      s += '<line x1="0" y1="190" x2="400" y2="190" stroke="' + p[4] + '" stroke-dasharray="6 6" stroke-width="1.5" opacity=".8"/>';
      for (j = 0; j < 9; j++) { var px = 0, py = 420 + (R() - .5) * 60, d2 = 'M0 ' + py.toFixed(1); for (x = 4; x <= 400; x += 4) { py += (R() - .5) * 18 - .9; d2 += ' L' + x + ' ' + py.toFixed(1); } s += '<path d="' + d2 + '" fill="none" stroke="' + (j === 0 ? p[4] : j % 2 ? p[2] : p[3]) + '" stroke-width="' + (j === 0 ? 2.4 : 1.3) + '" stroke-opacity="' + (j === 0 ? 1 : .55) + '"/>'; }
      for (i = 0; i < 70; i++) s += '<circle cx="' + (R() * 400).toFixed(1) + '" cy="' + (R() * 560).toFixed(1) + '" r="' + (R() * 1.6 + .4).toFixed(2) + '" fill="' + p[3] + '" opacity=".5"/>';
    } else if (type === 'favo') {
      var r0 = 22;
      for (j = -1; j < 16; j++) for (i = -1; i < 11; i++) { x = i * r0 * 1.732 + (j % 2 ? r0 * .866 : 0); y = j * r0 * 1.5; var f = R(), top = y < 280; s += '<polygon points="' + hexPts(x, y, r0 - 2) + '" fill="' + (f < .16 ? (top ? p[2] : p[3]) : 'none') + '" fill-opacity=".85" stroke="' + p[4] + '" stroke-opacity=".35" stroke-width="1.2"/>'; }
      s += '<line x1="0" y1="280" x2="400" y2="280" stroke="' + p[4] + '" stroke-opacity=".5" stroke-width="1" stroke-dasharray="3 5"/>';
    } else if (type === 'sensor') {
      for (j = 0; j < 7; j++) for (i = 0; i < 18; i++) { x = i * 26 - (j * 13) + 30; y = 360 + j * 22; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (5 - j * .3).toFixed(1) + '" fill="' + p[2] + '" opacity="' + (1 - j * .1).toFixed(2) + '"/>'; }
      for (i = 0; i < 9; i++) { x = 40 + i * 40 + (R() - .5) * 20; y = 110 + R() * 190; var c = i % 3 === 0 ? p[4] : p[3]; s += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="350" stroke="' + c + '" stroke-dasharray="3 5" stroke-opacity=".6"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9" fill="' + c + '"/><circle cx="' + (x - 11).toFixed(1) + '" cy="' + (y - 6).toFixed(1) + '" r="5" fill="' + c + '" opacity=".8"/><circle cx="' + (x + 11).toFixed(1) + '" cy="' + (y - 6).toFixed(1) + '" r="5" fill="' + c + '" opacity=".8"/>'; }
    } else if (type === 'ions') {
      for (j = 0; j < 7; j++) { var yy = 70 + j * 70; s += '<path d="M-10 ' + yy + ' C 120 ' + (yy - 40) + ', 260 ' + (yy + 40) + ', 410 ' + yy + '" fill="none" stroke="' + p[2] + '" stroke-opacity=".25" stroke-width="26" stroke-linecap="round"/>'; for (i = 0; i < 9; i++) { var t = (i + R()) / 9, bx = t * 420 - 10, by = yy + Math.sin(t * Math.PI * 2 - .3) * 22; s += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="' + (3 + R() * 4).toFixed(1) + '" fill="' + (R() < .3 ? p[4] : p[3]) + '"/>'; } }
    } else if (type === 'cristal') {
      var u = 34;
      for (j = 0; j < 9; j++) for (i = 0; i < 7; i++) { x = 30 + i * u * 1.6 + (j % 2) * u * .8; y = 40 + j * u * 1.45; var hl = R() < .18, col = hl ? p[3] : p[2], op = hl ? .95 : .45;
        s += '<g stroke="' + col + '" stroke-opacity="' + op + '" fill="none" stroke-width="1.3"><polygon points="' + x + ',' + y + ' ' + (x + u * .8) + ',' + (y - u * .45) + ' ' + (x + u * 1.6) + ',' + y + ' ' + (x + u * .8) + ',' + (y + u * .45) + '"' + (hl ? ' fill="' + col + '" fill-opacity=".35"' : '') + '/><line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + u * .8) + '"/><line x1="' + (x + u * 1.6) + '" y1="' + y + '" x2="' + (x + u * 1.6) + '" y2="' + (y + u * .8) + '"/><line x1="' + (x + u * .8) + '" y1="' + (y + u * .45) + '" x2="' + (x + u * .8) + '" y2="' + (y + u * 1.25) + '"/></g>'; }
    }
    return '<svg class="mz-svg" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + s + '</svg>';
  }
  function barcode(seed) { var R = rng(seed), x = 0, s = ''; while (x < 96) { var w = R() < .5 ? 1 : R() < .7 ? 2 : 3; if (R() < .6) s += '<rect x="' + x + '" y="0" width="' + w + '" height="34" fill="#fff"/>'; x += w + 1; } return '<svg class="mz-bar" viewBox="0 0 100 44" aria-hidden="true">' + s + '<text x="0" y="43" font-size="7" fill="#fff" font-family="monospace">' + seed.replace(/-/g, '') + '</text></svg>'; }
  window.JCArt = { art: art, barcode: barcode, rng: rng, PAL: PAL };
})();
