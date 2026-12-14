/*
 * figs.js — Mathe-Bobins pictures as SVG strings (no DOM, so the tests can build them too).
 *   MB.fig(spec) → '<svg …>'   spec.k: 'lines' | 'cross' | 'cells' | 'rect'
 */
(function (root) {
  'use strict';
  var MB = root.MB = root.MB || {};
  var INK = '#2A2530', BLUE = '#2F6DB5', RED = '#C8402C', GRID = '#D9E4EF', FILL = '#CFE7D6', WOOD = '#C9954C';

  function svg(vb, label, body) {
    return '<svg viewBox="' + vb + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }
  function line(a, b, color, w, extra) { return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (extra || '') + '/>'; }

  function lines(sp) {
    var body = '<g transform="rotate(' + (sp.rot || 0) + ')">' + line(sp.seg.a[0], sp.seg.a[1], BLUE, 4) + line(sp.seg.b[0], sp.seg.b[1], RED, 4) + '</g>';
    return svg('-100 -90 200 180', 'zwei Linien', body);
  }

  function cross(sp) {          // two perpendicular segments; half=false → the long one is cut at a quarter (Drachenviereck)
    var k = 16, L1 = sp.l1 * k, L2 = sp.l2 * k, cx = sp.half ? 0 : -L1 / 4;
    var a = [-L1 / 2, 0], b = [L1 / 2, 0], c = [cx, -L2 / 2], d = [cx, L2 / 2];
    var body = line(a, b, BLUE, 3) + line(c, d, RED, 3);
    [a, b, c, d].forEach(function (p) { body += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + INK + '"/>'; });
    body += '<path d="M' + (cx + 9) + ' 0 v-9 h-9" fill="none" stroke="' + INK + '" stroke-width="1.3"/><circle cx="' + (cx + 4.5) + '" cy="-4.5" r="1.4" fill="' + INK + '"/>';
    body += '<text x="' + (L1 / 2 - 4) + '" y="18" font-size="13" text-anchor="end" fill="' + BLUE + '" font-weight="700">' + sp.l1 + ' cm</text>';
    body += '<text x="' + (cx + 8) + '" y="' + (-L2 / 2 + 12) + '" font-size="13" fill="' + RED + '" font-weight="700">' + sp.l2 + ' cm</text>';
    var W = Math.max(L1, L2) / 2 + 30;
    return svg((-W) + ' ' + (-W) + ' ' + (2 * W) + ' ' + (2 * W), 'zwei senkrechte Strecken', body);
  }

  // grid with filled cells; matches: draw the border as matchsticks; axis 'v' | 'h' (red line in the middle)
  function cells(sp) {
    var s = 34, w = sp.w, h = sp.h, set = {}, body = '';
    sp.cells.forEach(function (k) { set[k] = 1; });
    for (var r = 0; r < h; r++) for (var c = 0; c < w; c++) {
      var on = set[r + ',' + c];
      body += '<rect x="' + c * s + '" y="' + r * s + '" width="' + s + '" height="' + s + '" fill="' + (on ? FILL : '#fff') + '" stroke="' + GRID + '" stroke-width="1"/>';
    }
    sp.cells.forEach(function (k) {
      var r = +k.split(',')[0], c = +k.split(',')[1], x = c * s, y = r * s;
      [[-1, 0, x, y, x + s, y], [1, 0, x, y + s, x + s, y + s], [0, -1, x, y, x, y + s], [0, 1, x + s, y, x + s, y + s]].forEach(function (e) {
        if (set[(r + e[0]) + ',' + (c + e[1])]) return;
        if (sp.matches) {
          var hor = e[3] === e[5], x1 = e[2] + (hor ? 4 : 0), y1 = e[3] + (hor ? 0 : 4), x2 = e[4] - (hor ? 4 : 0), y2 = e[5] - (hor ? 0 : 4);
          body += line([x1, y1], [x2, y2], WOOD, 5) + '<circle cx="' + x2 + '" cy="' + y2 + '" r="3.6" fill="' + RED + '"/>';
        } else body += line([e[2], e[3]], [e[4], e[5]], INK, 2.5);
      });
    });
    if (sp.axis === 'v') body += line([w * s / 2, -8], [w * s / 2, h * s + 8], RED, 3);
    if (sp.axis === 'h') body += line([-8, h * s / 2], [w * s + 8, h * s / 2], RED, 3);
    return svg('-10 -10 ' + (w * s + 20) + ' ' + (h * s + 20), sp.matches ? 'Streichholz-Figur' : 'Figur auf Kästchenpapier', body);
  }

  function rect(sp) {
    var s = 34, a = sp.a, b = sp.b, body = '';
    for (var r = 0; r < b; r++) for (var c = 0; c < a; c++) body += '<rect x="' + c * s + '" y="' + r * s + '" width="' + s + '" height="' + s + '" fill="#E7F2DA" stroke="#B9D39F"/>';
    body += '<rect x="0" y="0" width="' + a * s + '" height="' + b * s + '" fill="none" stroke="' + WOOD + '" stroke-width="4"/>';
    body += '<text x="' + (a * s / 2) + '" y="' + (b * s + 22) + '" font-size="15" text-anchor="middle" font-weight="700" fill="' + INK + '">' + a + ' m</text>';
    body += '<text x="' + (a * s + 10) + '" y="' + (b * s / 2 + 5) + '" font-size="15" font-weight="700" fill="' + INK + '">' + b + ' m</text>';
    return svg('-10 -10 ' + (a * s + 60) + ' ' + (b * s + 44), 'Rechteckiges Beet ' + a + ' m mal ' + b + ' m', body);
  }

  MB.fig = function (sp) {
    if (sp.k === 'lines') return lines(sp);
    if (sp.k === 'cross') return cross(sp);
    if (sp.k === 'cells') return cells(sp);
    if (sp.k === 'rect') return rect(sp);
    return '';
  };
})(typeof window !== 'undefined' ? window : globalThis);
