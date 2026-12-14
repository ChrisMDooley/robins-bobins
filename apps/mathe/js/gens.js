/*
 * gens.js — Mathe-Bobins task generators (Klasse 4). No DOM.
 *
 * Every skill has a generator  gen(rnd) → question. Questions are plain JSON (no functions), so the
 * page, the tests and the e2e driver can all read them.
 *
 * Question types (q.t):
 *   num     one number                     a: number
 *   fields  several numbers in a layout    a: [numbers]; layout 'line' (q.q has {0},{1}…), 'kreuz' (Malkreuz)
 *   schrift schriftlich multiplizieren      a: number; s: {top, m}
 *   choice  one option                     o: [text], a: index
 *   multi   several options                o: [text], a: [indexes]
 *   mirror  tap cells on a grid            w, h, axes ['v'|'h'|'d'|'a'], given: ['r,c'], a: ['r,c'] (cells to add)
 * Optional: why (shown after every answer), tip (💡, not in the test), fig (picture spec, see figs.js),
 *           diag: [[field, wrongValue, message]] — friendly note for a typical mistake.
 */
(function (root) {
  'use strict';
  var MB = root.MB = root.MB || {};

  // ---------------------------------------------------------------- helpers
  function rng(seed) {           // mulberry32 — deterministic for tests
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function ri(rnd, a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }
  function shuffle(rnd, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // 45000 → "45 000" (thin space from 10 000 on, like the book); 4800 stays "4800"
  function fmt(n) {
    var s = String(n);
    if (Math.abs(n) < 10000) return s;
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
  function pow10(z) { return Math.pow(10, z); }
  function zeros(n) { var z = 0; while (n && n % 10 === 0) { z++; n /= 10; } return z; }
  // shuffle options and keep track of the right one(s)
  function opts(rnd, list) {   // list: [[text, right?], …]
    var s = shuffle(rnd, list), a = [];
    s.forEach(function (x, i) { if (x[1]) a.push(i); });
    return { o: s.map(function (x) { return x[0]; }), a: a };
  }

  var G = {};

  // ================================================================ A  Mal mit Nullen (S. 54)
  G.m_stufe = function (rnd) {
    var a = ri(rnd, 2, 9), b = ri(rnd, 2, 9), T = rnd() < 0.45, unit = T ? 'T' : 'H', big = b * (T ? 1000 : 100);
    return { t: 'fields', layout: 'line', id: 'm_stufe:' + a + 'x' + b + unit,
      q: '**Rechne.**\n' + a + ' · ' + b + ' ' + unit + ' = {0} ' + unit + '\n' + a + ' · ' + fmt(big) + ' = {1}',
      a: [a * b, a * big],
      tip: a + ' · ' + b + ' kennst du aus dem Einmaleins. ' + b + ' ' + (T ? 'Tausender' : 'Hunderter') + ' sind ' + fmt(big) + '.',
      why: a + ' · ' + b + ' = ' + (a * b) + ', also ' + a + ' · ' + b + ' ' + unit + ' = ' + (a * b) + ' ' + unit + ' = **' + fmt(a * big) + '**.',
      diag: [[1, a * big / 10, 'Da fehlt eine Null. ' + (a * b) + ' ' + (T ? 'Tausender' : 'Hunderter') + ' – wie viele Nullen hat ein ' + (T ? 'Tausender' : 'Hunderter') + '?'],
             [1, a * big * 10, 'Da ist eine Null zu viel.']] };
  };

  G.m_zehner = function (rnd) {
    var trap = rnd() < 0.3, d1, d2;
    if (trap) { var p = pick(rnd, [[5, 2], [5, 4], [5, 6], [5, 8], [2, 5], [4, 5], [6, 5], [8, 5]]); d1 = p[0]; d2 = p[1]; }
    else { do { d1 = ri(rnd, 2, 9); d2 = ri(rnd, 2, 9); } while ((d1 * d2) % 10 === 0); }
    var z1 = ri(rnd, 1, 2), z2 = ri(rnd, 1, 3);
    if (z1 + z2 > 4) z2 = 4 - z1;            // stays below 1 Million (Zahlenraum Klasse 4)
    var x = d1 * pow10(z1), y = d2 * pow10(z2), r = x * y, p0 = d1 * d2, zs = z1 + z2;
    var why = 'Rechne ' + d1 + ' · ' + d2 + ' = ' + p0 + '. Dann die Nullen zählen: ' + fmt(x) + ' hat ' + z1 + ', ' + fmt(y) + ' hat ' + z2 + ' – zusammen ' + zs + '. ' +
      (p0 % 10 === 0 ? '**Achtung:** ' + p0 + ' hat selbst schon eine Null! Also ' + p0 + ' und noch ' + zs + ' Nullen: **' + fmt(r) + '**.' : 'Also ' + p0 + ' mit ' + zs + ' Nullen: **' + fmt(r) + '**.');
    var diag = [[0, r / 10, p0 % 10 === 0 ? 'Fast! ' + d1 + ' · ' + d2 + ' = ' + p0 + ' hat schon eine Null – die kommt zu den anderen Nullen dazu.' : 'Da fehlt eine Null. Zähl die Nullen in beiden Zahlen.'],
                [0, r * 10, 'Da ist eine Null zu viel. Zähl die Nullen noch einmal.']];
    return { t: 'num', id: 'm_zehner:' + x + 'x' + y, q: fmt(x) + ' · ' + fmt(y) + ' = ?', a: r, trap: p0 % 10 === 0,
      tip: 'Erst ohne Nullen rechnen: ' + d1 + ' · ' + d2 + '. Dann alle Nullen anhängen. So: ' + fmt(x) + ' · ' + fmt(y) + ' = ' + d1 + ' · ' + d2 + ' · ' + fmt(pow10(zs)) + '.',
      why: why, diag: diag };
  };

  G.m_finde = function (rnd) {
    var base = pick(rnd, [12, 15, 16, 18, 20, 21, 24, 28, 30, 32, 35, 36, 40, 42, 45, 48, 54, 56, 63, 72]);
    var z = ri(rnd, 2, 4), T = base * pow10(z);
    var pairs = [];
    for (var d = 2; d <= 9; d++) if (base % d === 0 && base / d >= 2 && base / d <= 9) pairs.push([d, base / d]);
    // also 1-digit times "Zehnerzahl" with the product's own zero (40 = 4 · 10 …) is covered by the trap below
    var seen = {}, list = [];
    function add(x, y) { var k = Math.min(x, y) + 'x' + Math.max(x, y); if (seen[k] || x < 2 || y < 2) return; seen[k] = 1; list.push([fmt(x) + ' · ' + fmt(y), x * y === T]); }
    var tries = 0;
    while (list.filter(function (x) { return x[1]; }).length < 3 && tries++ < 40) {
      var p = pick(rnd, pairs), z1 = ri(rnd, 0, z), z2 = z - z1;
      if (z1 > 3 || z2 > 4) continue;
      add(p[0] * pow10(z1), p[1] * pow10(z2));
    }
    tries = 0;
    while (list.length < 6 && tries++ < 60) {
      var q = pick(rnd, pairs), kind = ri(rnd, 0, 2), a1 = ri(rnd, 0, Math.min(3, z)), a2 = z - a1;
      if (kind === 0) a2 += pick(rnd, [-1, 1]);                         // one zero wrong
      else if (kind === 1) { q = [q[0], q[1] + pick(rnd, [-1, 1])]; }   // wrong times table
      else { q = [q[0] + 1, q[1]]; }
      if (a2 < 0 || q[1] < 2 || q[0] > 9) continue;
      add(q[0] * pow10(a1), q[1] * pow10(a2));
    }
    var o = opts(rnd, list);
    return { t: 'multi', id: 'm_finde:' + T, q: 'Welche Malaufgaben haben das Ergebnis **' + fmt(T) + '**? Kreuze alle richtigen an.', o: o.o, a: o.a,
      tip: fmt(T) + ' = ' + base + ' mit ' + z + ' Nullen. Welche Einmaleins-Aufgabe ergibt ' + base + '? Und zusammen müssen es ' + z + ' Nullen sein.',
      why: fmt(T) + ' ist ' + base + ' mit ' + z + ' Nullen. Richtig sind die Aufgaben, bei denen das Einmaleins ' + base + ' ergibt und die zusammen ' + z + ' Nullen haben' + (base % 10 === 0 ? ' (die Null von ' + base + ' zählt mit!)' : '') + '.' };
  };

  // ================================================================ B  Geteilt mit Nullen (S. 55)
  G.d_stufe = function (rnd) {
    var v = ri(rnd, 0, 2), q = ri(rnd, 2, 9), d = ri(rnd, 2, 9);
    if (v === 0) {
      var T = rnd() < 0.5, u = T ? 'T' : 'H', f = T ? 1000 : 100;
      return { t: 'fields', layout: 'line', id: 'd_stufe:' + (q * d) + u + ':' + d,
        q: '**Dividiere.**\n' + (q * d) + ' ' + u + ' : ' + d + ' ' + u + ' = {0}\n' + fmt(q * d * f) + ' : ' + fmt(d * f) + ' = {1}',
        a: [q, q],
        tip: 'Wie oft passen ' + d + ' ' + u + ' in ' + (q * d) + ' ' + u + '? Das ist wie ' + (q * d) + ' : ' + d + '.',
        why: (q * d) + ' : ' + d + ' = ' + q + '. ' + d + ' ' + (T ? 'Tausender' : 'Hunderter') + ' passen ' + q + '-mal in ' + (q * d) + ' ' + (T ? 'Tausender' : 'Hunderter') + ' – das Ergebnis ist bei beiden **' + q + '**. Probe: ' + q + ' · ' + fmt(d * f) + ' = ' + fmt(q * d * f) + '.',
        diag: [[1, q * f, 'Pass auf: Hier wird ' + fmt(q * d * f) + ' durch ' + fmt(d * f) + ' geteilt, nicht durch ' + d + '. Mach die Probe mit der Umkehraufgabe!']] };
    }
    var z = ri(rnd, 2, 4), k = v === 1 ? 0 : ri(rnd, 1, Math.min(3, z)), big = q * d * pow10(z), div = d * pow10(k), r = big / div;
    return { t: 'num', id: 'd_stufe:' + big + ':' + div, q: fmt(big) + ' : ' + fmt(div) + ' = ?', a: r,
      tip: 'Denke an ' + (q * d) + ' : ' + d + ' = ' + q + '. Dann: Wie viele Nullen bleiben übrig? Prüfe mit der Umkehraufgabe: ? · ' + fmt(div) + ' = ' + fmt(big) + '.',
      why: (q * d) + ' : ' + d + ' = ' + q + '. ' + (k ? 'Beim Teilen fallen ' + k + ' Null' + (k > 1 ? 'en' : '') + ' weg' : 'Die Nullen bleiben') + ': **' + fmt(r) + '**. Probe: ' + fmt(r) + ' · ' + fmt(div) + ' = ' + fmt(big) + '.',
      diag: [[0, r * 10, 'Eine Null zu viel. Probe: ' + fmt(r * 10) + ' · ' + fmt(div) + ' = ' + fmt(r * 10 * div) + ' – das ist zu viel.'],
             [0, r / 10, 'Eine Null zu wenig. Probe: ' + fmt(r / 10) + ' · ' + fmt(div) + ' = ' + fmt(r / 10 * div) + ' – das ist zu wenig.']] };
  };

  G.d_umkehr = function (rnd) {
    var q = ri(rnd, 2, 9), d = ri(rnd, 2, 9), z = ri(rnd, 2, 4), k = ri(rnd, 0, Math.min(3, z));
    var big = q * d * pow10(z), div = d * pow10(k), r = big / div;
    if (rnd() < 0.5) {
      var o = opts(rnd, [[fmt(r) + ' · ' + fmt(div) + ' = ' + fmt(big), true], [fmt(big) + ' · ' + fmt(div) + ' = ' + fmt(r), false],
        [fmt(div) + ' : ' + fmt(r) + ' = ' + fmt(big), false], [fmt(r) + ' + ' + fmt(div) + ' = ' + fmt(big), false]]);
      return { t: 'choice', id: 'd_umkehr:u:' + big + ':' + div, q: 'Welche **Umkehraufgabe** passt zu ' + fmt(big) + ' : ' + fmt(div) + ' = ' + fmt(r) + '?', o: o.o, a: o.a[0],
        tip: 'Die Umkehraufgabe vom Teilen ist eine Malaufgabe: Ergebnis mal die Zahl, durch die du geteilt hast.',
        why: 'Umkehraufgabe: **' + fmt(r) + ' · ' + fmt(div) + ' = ' + fmt(big) + '**. Wenn sie stimmt, war das Teilen richtig.' };
    }
    var wrong = rnd() < 0.55, shown = wrong ? (rnd() < 0.5 ? r * 10 : (r % 10 === 0 ? r / 10 : r * 10)) : r;
    var o2 = { o: ['Richtig', 'Falsch'], a: [wrong ? 1 : 0] };
    return { t: 'choice', id: 'd_umkehr:p:' + big + ':' + div + ':' + shown, q: 'Stimmt das? Prüfe mit der Umkehraufgabe.\n**' + fmt(big) + ' : ' + fmt(div) + ' = ' + fmt(shown) + '**', o: o2.o, a: o2.a[0],
      tip: 'Rechne ' + fmt(shown) + ' · ' + fmt(div) + '. Kommt ' + fmt(big) + ' heraus?',
      why: 'Probe: ' + fmt(shown) + ' · ' + fmt(div) + ' = ' + fmt(shown * div) + (wrong ? ' – das ist nicht ' + fmt(big) + '. Richtig ist **' + fmt(big) + ' : ' + fmt(div) + ' = ' + fmt(r) + '**.' : ' ✓ Also stimmt es.') };
  };

  G.d_raetsel = function (rnd) {
    var v = ri(rnd, 0, 2), x, a, b, c, text, why;
    if (v === 0) {        // x · a − b = c   (Buch: · 8000, − 2000, Hälfte von 60 000)
      x = ri(rnd, 2, 9); a = ri(rnd, 2, 9) * 1000; b = ri(rnd, 1, 5) * 1000; c = x * a - b;
      var half = rnd() < 0.4 && c <= 200000;
      text = 'Wenn ich meine Zahl mit ' + fmt(a) + ' multipliziere und dann ' + fmt(b) + ' subtrahiere, erhalte ich ' + (half ? 'die Hälfte von ' + fmt(2 * c) : fmt(c)) + '.';
      why = 'Rückwärts rechnen: ' + (half ? 'Die Hälfte von ' + fmt(2 * c) + ' ist ' + fmt(c) + '. ' : '') + fmt(c) + ' + ' + fmt(b) + ' = ' + fmt(c + b) + '. ' + fmt(c + b) + ' : ' + fmt(a) + ' = **' + x + '**. Probe: ' + x + ' · ' + fmt(a) + ' − ' + fmt(b) + ' = ' + fmt(c) + '.';
    } else if (v === 1) { // x : a + b = c      (Buch: : 7, + 3000, = 9000)
      a = ri(rnd, 2, 9); var q = ri(rnd, 2, 9) * 1000; b = ri(rnd, 1, 6) * 1000; c = q + b; x = q * a;
      text = 'Wenn ich meine Zahl durch ' + a + ' dividiere und dann ' + fmt(b) + ' addiere, erhalte ich ' + fmt(c) + '.';
      why = 'Rückwärts rechnen: ' + fmt(c) + ' − ' + fmt(b) + ' = ' + fmt(q) + '. ' + fmt(q) + ' · ' + a + ' = **' + fmt(x) + '**. Probe: ' + fmt(x) + ' : ' + a + ' + ' + fmt(b) + ' = ' + fmt(c) + '.';
    } else {              // x · a + b = c
      x = ri(rnd, 2, 9); a = ri(rnd, 2, 9) * 100; b = ri(rnd, 1, 9) * 100; c = x * a + b;
      text = 'Wenn ich meine Zahl mit ' + a + ' multipliziere und dann ' + b + ' addiere, erhalte ich ' + fmt(c) + '.';
      why = 'Rückwärts rechnen: ' + fmt(c) + ' − ' + b + ' = ' + fmt(c - b) + '. ' + fmt(c - b) + ' : ' + a + ' = **' + x + '**. Probe: ' + x + ' · ' + a + ' + ' + b + ' = ' + fmt(c) + '.';
    }
    return { t: 'num', id: 'd_raetsel:' + v + ':' + x + ':' + a + ':' + b, q: '**Zahlenrätsel:** ' + text + ' Wie heißt meine Zahl?', a: x,
      tip: 'Rechne rückwärts – von hinten nach vorn. Aus „addieren“ wird „subtrahieren“, aus „mal“ wird „geteilt“ (und umgekehrt).', why: why };
  };

  // ================================================================ C  Halbschriftlich multiplizieren (Justus & Jette)
  function twoDigit(rnd, lo) { var t, o; do { t = ri(rnd, lo || 1, 9); o = ri(rnd, 1, 9); } while (t * 10 + o < 12); return t * 10 + o; }
  G.h_kreuz = function (rnd) {
    var a = twoDigit(rnd, 2), b = twoDigit(rnd, 1), at = a - a % 10, ao = a % 10, bt = b - b % 10, bo = b % 10;
    var cells = [at * bt, at * bo, ao * bt, ao * bo], r = a * b;
    return { t: 'fields', layout: 'kreuz', id: 'h_kreuz:' + a + 'x' + b, q: 'Rechne mit dem **Malkreuz** (wie Justus): **' + a + ' · ' + b + '**',
      kreuz: { rows: [at, ao], cols: [bt, bo] }, a: cells.concat([r]),
      tip: 'Jedes Kästchen: Zahl links mal Zahl oben. Z. B. ' + at + ' · ' + bt + ' = ' + cells[0] + '. Zum Schluss alle vier Ergebnisse addieren.',
      why: at + '·' + bt + ' = ' + cells[0] + ', ' + at + '·' + bo + ' = ' + cells[1] + ', ' + ao + '·' + bt + ' = ' + cells[2] + ', ' + ao + '·' + bo + ' = ' + cells[3] + '. Zusammen: ' + cells.join(' + ') + ' = **' + r + '**.',
      diag: [[4, at * bt + ao * bo, 'Du hast nur zwei Kästchen addiert. Alle vier gehören dazu!']] };
  };
  G.h_zerlegen = function (rnd) {
    var a = twoDigit(rnd, 2), b = twoDigit(rnd, 1), at = a - a % 10, ao = a % 10, bt = b - b % 10, bo = b % 10;
    var parts = [at * bt, at * bo, ao * bt, ao * bo], r = a * b;
    return { t: 'fields', layout: 'line', id: 'h_zerlegen:' + a + 'x' + b,
      q: 'Rechne wie **Jette**: **' + a + ' · ' + b + '**\n' + at + ' · ' + bt + ' = {0}\n' + at + ' · ' + bo + ' = {1}\n' + ao + ' · ' + bt + ' = {2}\n' + ao + ' · ' + bo + ' = {3}\n' + a + ' · ' + b + ' = {4}',
      a: parts.concat([r]),
      tip: 'Jette zerlegt beide Zahlen in Zehner und Einer: ' + a + ' = ' + at + ' + ' + ao + ' und ' + b + ' = ' + bt + ' + ' + bo + '. Am Ende alle vier Teile addieren.',
      why: parts.join(' + ') + ' = **' + r + '**.',
      diag: [[4, at * bt + ao * bo, 'Du hast nur zwei Teile addiert. Alle vier gehören dazu!']] };
  };
  G.h_direkt = function (rnd) {
    var a = twoDigit(rnd, 2), b = twoDigit(rnd, 1), at = a - a % 10, ao = a % 10, bt = b - b % 10, bo = b % 10, r = a * b;
    return { t: 'num', id: 'h_direkt:' + a + 'x' + b, q: a + ' · ' + b + ' = ?', a: r, kreuzTip: { rows: [at, ao], cols: [bt, bo] },
      tip: 'Mach dir ein Malkreuz: ' + a + ' = ' + at + ' + ' + ao + ', ' + b + ' = ' + bt + ' + ' + bo + '.',
      why: at + '·' + bt + ' + ' + at + '·' + bo + ' + ' + ao + '·' + bt + ' + ' + ao + '·' + bo + ' = ' + (at * bt) + ' + ' + (at * bo) + ' + ' + (ao * bt) + ' + ' + (ao * bo) + ' = **' + r + '**.',
      diag: [[0, at * bt + ao * bo, 'Fast: Du hast nur Zehner mal Zehner und Einer mal Einer gerechnet. ' + at + ' · ' + bo + ' und ' + ao + ' · ' + bt + ' fehlen noch!']] };
  };
  G.h_muster = function (rnd) {
    var a = ri(rnd, 31, 62), b = ri(rnd, 13, 29), rows = [];
    for (var i = 0; i < 5; i++) rows.push((a + i) + ' · ' + (b + i) + ' = ' + fmt((a + i) * (b + i)));
    var n5 = (a + 5) * (b + 5), d = [];
    for (i = 0; i < 5; i++) d.push((a + i + 1) * (b + i + 1) - (a + i) * (b + i));
    return { t: 'fields', layout: 'line', id: 'h_muster:' + a + 'x' + b,
      q: '**Entdeckerpäckchen.** Schau dir die Ergebnisse an:\n' + rows.join('\n') + '\nWie geht es weiter?\n' + (a + 5) + ' · ' + (b + 5) + ' = {0}', a: [n5],
      tip: 'Wie viel größer wird das Ergebnis jedes Mal? ' + d.slice(0, 4).map(function (x) { return '+' + x; }).join(', ') + ' … und dann?',
      why: 'Die Ergebnisse werden um ' + d.slice(0, 4).join(', ') + ' größer – jedes Mal um 2 mehr. Als Nächstes also +' + d[4] + ': ' + fmt((a + 4) * (b + 4)) + ' + ' + d[4] + ' = **' + fmt(n5) + '**.' };
  };

  // ================================================================ D  Schriftlich multiplizieren
  function sDigits(rnd) {
    var m = ri(rnd, 2, 9), top;
    do { top = ri(rnd, 1000, Math.floor(99999 / m)); } while (top > 9999);
    return { top: top, m: m };
  }
  function noCarry(top, m) {      // result if the Merkzahlen are forgotten (digit by digit, only the Einer of each product)
    var s = String(top), out = '';
    for (var i = s.length - 1; i >= 0; i--) { var p = (+s[i]) * m; out = (i === 0 ? String(p) : String(p % 10)) + out; }
    return +out;
  }
  G.s_rechnen = function (rnd) {
    var p = sDigits(rnd), r = p.top * p.m, nc = noCarry(p.top, p.m);
    var why = [], s = String(p.top), carry = 0, names = ['E', 'Z', 'H', 'T'];
    for (var i = s.length - 1, k = 0; i >= 0; i--, k++) {
      var prod = (+s[i]) * p.m + carry, line = p.m + ' · ' + s[i] + ' ' + names[k] + (carry ? ' + ' + carry : '') + ' = ' + prod + ' ' + names[k];
      if (i > 0) { line += prod >= 10 ? ': schreibe ' + (prod % 10) + ', merke ' + Math.floor(prod / 10) : ': schreibe ' + prod; carry = Math.floor(prod / 10); }
      else line += ': schreibe ' + prod;
      why.push(line);
    }
    return { t: 'schrift', id: 's_rechnen:' + p.top + 'x' + p.m, q: 'Multipliziere **schriftlich**.', s: p, a: r,
      tip: 'Fang bei den Einern an (ganz rechts). Wenn das Ergebnis 10 oder mehr ist: Einer hinschreiben, Zehner merken – und beim nächsten Schritt dazuzählen.',
      why: why.join('\n') + '\nErgebnis: **' + fmt(r) + '**.',
      diag: nc !== r ? [[0, nc, 'Du hast die Merkzahlen vergessen! Was du dir merkst, musst du beim nächsten Schritt dazuzählen.']] : [] };
  };
  G.s_schritt = function (rnd) {
    var p, s, k, carry, prod, tries = 0, names = ['Einern', 'Zehnern', 'Hundertern', 'Tausendern'], short = ['E', 'Z', 'H', 'T'];
    do {
      p = sDigits(rnd); s = String(p.top); k = ri(rnd, 0, 2); carry = 0;
      for (var i = 0; i < k; i++) carry = Math.floor(((+s[s.length - 1 - i]) * p.m + carry) / 10);
      prod = (+s[s.length - 1 - k]) * p.m + carry;
    } while (prod < 10 && tries++ < 30);
    var d = +s[s.length - 1 - k];
    var q = 'Rechne **' + p.top + ' · ' + p.m + '** schriftlich. Du bist bei den **' + names[k] + '**' + (k ? ' und hast dir vorher **' + carry + '** gemerkt' : '') + '.\n' +
      p.m + ' · ' + d + ' ' + short[k] + (k ? ' + ' + carry + ' ' + short[k] : '') + ' = {0} ' + short[k] + '\nSchreibe {1}, merke {2}.';
    return { t: 'fields', layout: 'line', id: 's_schritt:' + p.top + 'x' + p.m + ':' + k, q: q, a: [prod, prod % 10, Math.floor(prod / 10)],
      tip: 'Rechne ' + p.m + ' · ' + d + (k ? ' und zähle die gemerkte ' + carry + ' dazu' : '') + '. Ist das 10 oder mehr? Dann schreibst du nur die letzte Ziffer hin und merkst dir die vordere.',
      why: p.m + ' · ' + d + (k ? ' + ' + carry : '') + ' = ' + prod + '. Die letzte Ziffer (**' + (prod % 10) + '**) schreibst du hin, die vordere (**' + Math.floor(prod / 10) + '**) merkst du dir für die nächste Stelle.' };
  };

  // ================================================================ E  Senkrecht & parallel (S. 48/49)
  G.g_lage = function (rnd) {
    var kind = pick(rnd, ['senk', 'par', 'keins', 'senk', 'par']), rot = ri(rnd, 0, 11) * 15, seg;
    if (kind === 'par') seg = { a: [[-60, -25], [60, -25]], b: [[-50 + ri(rnd, -20, 20), 25], [55 + ri(rnd, -20, 20), 25]] };
    else if (kind === 'senk') { var cx = ri(rnd, -30, 30), touch = rnd() < 0.4; seg = { a: [[-65, 10], [65, 10]], b: [[cx, touch ? 10 : 45], [cx, -55]] }; }
    else { var ang = pick(rnd, [30, 45, 60, 120, 135, 150]) * Math.PI / 180, L = 60; seg = { a: [[-65, 10], [65, 10]], b: [[0, 30], [Math.round(L * 1.4 * Math.cos(ang)), Math.round(30 - L * 1.4 * Math.sin(ang))]] }; }
    var o = { o: ['senkrecht zueinander', 'parallel zueinander', 'weder senkrecht noch parallel'], a: kind === 'senk' ? 0 : kind === 'par' ? 1 : 2 };
    return { t: 'choice', id: 'g_lage:' + kind + ':' + rot + ':' + JSON.stringify(seg.b), q: 'Wie liegen die beiden Linien zueinander?', fig: { k: 'lines', seg: seg, rot: rot }, o: o.o, a: o.a,
      tip: 'Leg in Gedanken das Geodreieck an: Bilden die Linien einen rechten Winkel? Oder haben sie überall den gleichen Abstand?',
      why: kind === 'senk' ? 'Die Linien bilden einen **rechten Winkel** – sie sind senkrecht zueinander (auch wenn sie schräg im Bild liegen).' :
           kind === 'par' ? 'Die Linien haben **überall den gleichen Abstand** – sie sind parallel. Sie treffen sich nie.' :
           'Die Linien treffen sich schräg, aber **nicht im rechten Winkel**. Und parallel sind sie auch nicht.' };
  };
  G.g_form = function (rnd) {
    var v = pick(rnd, ['quadrat', 'raute', 'drachen']), l1, l2, txt;
    if (v === 'quadrat') { l1 = l2 = pick(rnd, [4, 6, 8]); txt = 'die beide ' + l1 + ' cm lang sind und sich **halbieren**'; }
    else if (v === 'raute') { l1 = pick(rnd, [6, 8, 10]); l2 = pick(rnd, [2, 4]); txt = 'die ' + l1 + ' cm und ' + l2 + ' cm lang sind und sich **halbieren**'; }
    else { l1 = pick(rnd, [6, 8]); l2 = 4; txt = 'die ' + l1 + ' cm und ' + l2 + ' cm lang sind. **Nur eine** Strecke wird halbiert'; }
    var o = opts(rnd, [['Quadrat', v === 'quadrat'], ['Raute', v === 'raute'], ['Drachenviereck', v === 'drachen'], ['Rechteck', false], ['Dreieck', false]]);
    return { t: 'choice', id: 'g_form:' + v + ':' + l1 + ':' + l2, q: 'Du zeichnest zwei zueinander senkrechte Strecken, ' + txt + '. Dann verbindest du die Endpunkte. Welche Form entsteht?',
      fig: { k: 'cross', l1: l1, l2: l2, half: v !== 'drachen' }, o: o.o, a: o.a[0],
      tip: 'Stell dir die vier Endpunkte vor und verbinde sie der Reihe nach. Sind alle vier Seiten gleich lang?',
      why: v === 'quadrat' ? 'Gleich lange Strecken, die sich halbieren → alle Seiten gleich lang und vier rechte Winkel: ein **Quadrat**.' :
           v === 'raute' ? 'Verschieden lange Strecken, die sich halbieren → vier gleich lange Seiten, aber keine rechten Winkel: eine **Raute**.' :
           'Nur eine Strecke wird halbiert → je zwei benachbarte Seiten sind gleich lang: ein **Drachenviereck** (wie ein Drachen zum Steigenlassen).' };
  };

  // ================================================================ F  Achsensymmetrie (spiegeln)
  function key(r, c) { return r + ',' + c; }
  function grow(rnd, k, ok, start) {        // connected blob of k cells, ok(r,c) says where cells may go
    var cells = [start], set = {}; set[key(start[0], start[1])] = 1;
    var tries = 0;
    while (cells.length < k && tries++ < 400) {
      var b = pick(rnd, cells), d = pick(rnd, [[0, 1], [1, 0], [0, -1], [-1, 0]]), r = b[0] + d[0], c = b[1] + d[1];
      if (!ok(r, c) || set[key(r, c)]) continue;
      set[key(r, c)] = 1; cells.push([r, c]);
    }
    return cells;
  }
  function mirrorCell(ax, w, h, r, c) {
    if (ax === 'v') return [r, w - 1 - c];
    if (ax === 'h') return [h - 1 - r, c];
    if (ax === 'd') return [c, r];                 // diagonal top-left → bottom-right
    return [w - 1 - c, h - 1 - r];                 // 'a': diagonal top-right → bottom-left
  }
  MB.mirrorCell = mirrorCell;
  function mirrorTask(rnd, axes) {
    var w, h, ok, start, k;
    if (axes.length === 2) { w = 8; h = 8; ok = function (r, c) { return r >= 0 && c >= 0 && r < 4 && c < 4; }; start = [ri(rnd, 1, 3), 3]; k = ri(rnd, 3, 5); }
    else if (axes[0] === 'v') { w = 8; h = 6; ok = function (r, c) { return r >= 0 && r < h && c >= 0 && c < 4; }; start = [ri(rnd, 1, 4), 3]; k = ri(rnd, 4, 7); }
    else if (axes[0] === 'h') { w = 7; h = 8; ok = function (r, c) { return r >= 0 && r < 4 && c >= 0 && c < w; }; start = [3, ri(rnd, 1, 5)]; k = ri(rnd, 4, 7); }
    else if (axes[0] === 'd') { w = h = 7; ok = function (r, c) { return r >= 0 && c >= 0 && r < h && c < w && r > c; }; start = [ri(rnd, 2, 6), 0]; start[1] = start[0] - 1; k = ri(rnd, 4, 6); }
    else { w = h = 7; ok = function (r, c) { return r >= 0 && c >= 0 && r < h && c < w && r + c > w - 1; }; start = [ri(rnd, 1, 6), 0]; start[1] = w - start[0]; k = ri(rnd, 4, 6); }
    var given = grow(rnd, k, ok, start), want = {}, gset = {};
    given.forEach(function (g) { gset[key(g[0], g[1])] = 1; });
    given.forEach(function (g) {
      var imgs = [g];
      axes.forEach(function (ax) { imgs = imgs.concat(imgs.map(function (x) { return mirrorCell(ax, w, h, x[0], x[1]); })); });
      imgs.forEach(function (x) { var kk = key(x[0], x[1]); if (!gset[kk]) want[kk] = 1; });
    });
    return { w: w, h: h, given: given.map(function (g) { return key(g[0], g[1]); }).sort(), a: Object.keys(want).sort() };
  }
  function mirrorQ(rnd, axes, skill, text) {
    var m = mirrorTask(rnd, axes);
    return { t: 'mirror', id: skill + ':' + axes.join('') + ':' + m.given.join(';'), q: text, w: m.w, h: m.h, axes: axes, given: m.given, a: m.a,
      tip: axes.length === 2 ? 'Erst an der einen Achse spiegeln, dann alles (auch das Spiegelbild!) an der anderen Achse. Am Ende sind es vier gleiche Teile.' :
        'Jedes Kästchen hat auf der anderen Seite der Achse einen Partner – genauso weit von der Achse weg. Zähl die Kästchen bis zur Achse.',
      why: axes.length === 2 ? 'Doppelt gespiegelt: Die Figur steht am Ende **viermal** da – in jeder Ecke einmal. Mit dem Spiegel kannst du es an beiden Achsen prüfen.' :
        'Beim Spiegeln ist jedes Kästchen vom Spiegelbild **genauso weit von der Achse entfernt** wie das Original – nur auf der anderen Seite.' };
  }
  G.sp_gerade = function (rnd) { var ax = rnd() < 0.55 ? 'v' : 'h'; return mirrorQ(rnd, [ax], 'sp_gerade', 'Spiegle die Figur an der **roten Achse**. Tippe die Kästchen an.'); };
  G.sp_schraeg = function (rnd) { return mirrorQ(rnd, [rnd() < 0.5 ? 'd' : 'a'], 'sp_schraeg', 'Spiegle die Figur an der **schrägen Achse**. Tippe die Kästchen an.'); };
  G.sp_doppelt = function (rnd) { return mirrorQ(rnd, ['v', 'h'], 'sp_doppelt', '**Doppelt spiegeln:** Spiegle die Figur an **beiden** Achsen. Tippe alle Kästchen an.'); };
  G.sp_pruefen = function (rnd) {
    var w = 8, h = 6, half = grow(rnd, ri(rnd, 4, 6), function (r, c) { return r >= 0 && r < h && c >= 0 && c < 4; }, [ri(rnd, 1, 4), 3]);
    var cells = {}, sym = rnd() < 0.5;
    half.forEach(function (g) { cells[key(g[0], g[1])] = 1; var m = mirrorCell('v', w, h, g[0], g[1]); cells[key(m[0], m[1])] = 1; });
    if (!sym) {        // move one cell on the right side → not symmetric any more
      var right = Object.keys(cells).filter(function (k) { return +k.split(',')[1] >= 4; }), moved = false;
      for (var t = 0; t < 30 && !moved; t++) {
        var k0 = pick(rnd, right), r = +k0.split(',')[0], c = +k0.split(',')[1], d = pick(rnd, [[1, 0], [-1, 0], [0, 1]]), nr = r + d[0], nc = c + d[1];
        if (nr < 0 || nr >= h || nc < 4 || nc >= w || cells[key(nr, nc)]) continue;
        delete cells[k0]; cells[key(nr, nc)] = 1; moved = true;
      }
      if (!moved) sym = true;
    }
    var list = Object.keys(cells).sort();
    return { t: 'choice', id: 'sp_pruefen:' + list.join(';'), q: 'Ist die Figur **achsensymmetrisch** zur roten Linie?', fig: { k: 'cells', w: w, h: h, cells: list, axis: 'v' },
      o: ['Ja, sie ist achsensymmetrisch.', 'Nein, sie ist nicht achsensymmetrisch.'], a: sym ? 0 : 1,
      tip: 'Vergleiche Reihe für Reihe: Ist rechts von der Achse alles genauso weit weg wie links?',
      why: sym ? 'Jedes Kästchen hat auf der anderen Seite einen Partner im gleichen Abstand. Mit einem Spiegel auf der roten Linie siehst du wieder die ganze Figur.' :
        'Ein Kästchen auf der rechten Seite ist verrutscht – es hat links keinen passenden Partner. Also **nicht** achsensymmetrisch.' };
  };

  // ================================================================ G  Umfang & Flächeninhalt (S. 50/51)
  function perimeter(cells) {
    var set = {}; cells.forEach(function (c) { set[key(c[0], c[1])] = 1; });
    var p = 0;
    cells.forEach(function (c) { [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(function (d) { if (!set[key(c[0] + d[0], c[1] + d[1])]) p++; }); });
    return p;
  }
  MB.perimeter = function (list) { return perimeter(list.map(function (k) { return k.split(',').map(Number); })); };
  function holeFree(cells, w, h) {   // no empty cell enclosed (Streichholz-Figuren haben keine Löcher)
    var set = {}, seen = {}, stack = [];
    cells.forEach(function (c) { set[key(c[0], c[1])] = 1; });
    for (var r = -1; r <= h; r++) for (var c = -1; c <= w; c++) if (r === -1 || c === -1 || r === h || c === w) stack.push([r, c]);
    while (stack.length) {
      var x = stack.pop(), kk = key(x[0], x[1]);
      if (seen[kk] || set[kk] || x[0] < -1 || x[1] < -1 || x[0] > h || x[1] > w) continue;
      seen[kk] = 1; stack.push([x[0] + 1, x[1]], [x[0] - 1, x[1]], [x[0], x[1] + 1], [x[0], x[1] - 1]);
    }
    for (r = 0; r < h; r++) for (c = 0; c < w; c++) if (!set[key(r, c)] && !seen[key(r, c)]) return false;
    return true;
  }
  G.f_figur = function (rnd) {
    var cells, w = 6, h = 5, tries = 0;
    do { cells = grow(rnd, ri(rnd, 5, 10), function (r, c) { return r >= 0 && c >= 0 && r < h && c < w; }, [ri(rnd, 1, 3), ri(rnd, 1, 4)]); } while (!holeFree(cells, w, h) && tries++ < 20);
    var list = cells.map(function (c) { return key(c[0], c[1]); }).sort(), A = cells.length, U = perimeter(cells);
    return { t: 'fields', layout: 'line', id: 'f_figur:' + list.join(';'), q: 'Die Figur ist mit Streichhölzern gelegt. Jedes Hölzchen ist eine Kästchenseite lang.\nUmfang: {0} Streichhölzer\nFlächeninhalt: {1} EQ',
      fig: { k: 'cells', w: w, h: h, cells: list, matches: true }, a: [U, A],
      tip: 'Umfang: Zähle die Hölzchen **rundherum** am Rand. Flächeninhalt: Zähle die **Kästchen** (Einheitsquadrate, EQ) innen.',
      why: 'Rundherum liegen **' + U + '** Hölzchen – das ist der Umfang. Innen sind **' + A + '** Kästchen – das ist der Flächeninhalt (' + A + ' EQ).',
      diag: [[0, A, 'Das ist die Zahl der Kästchen. Für den Umfang zählst du die Hölzchen am Rand.'], [1, U, 'Das ist die Zahl der Hölzchen am Rand. Für den Flächeninhalt zählst du die Kästchen.']] };
  };
  G.f_rechteck = function (rnd) {
    var a = ri(rnd, 2, 8), b = ri(rnd, 1, 5); if (b > a) { var t = a; a = b; b = t; }
    var A = a * b, U = 2 * (a + b);
    return { t: 'fields', layout: 'line', id: 'f_rechteck:' + a + 'x' + b, q: 'Ein rechteckiges Beet ist **' + a + ' m lang** und **' + b + ' m breit**. Ein Zaunteil ist 1 m lang.\nFlächeninhalt: {0} m²\nUmfang (Zaunteile): {1} m',
      fig: { k: 'rect', a: a, b: b }, a: [A, U],
      tip: 'Flächeninhalt: Wie viele Quadratmeter-Kästchen passen hinein? ' + b + ' Reihen mit je ' + a + '. Umfang: einmal rundherum gehen: ' + a + ' + ' + b + ' + ' + a + ' + ' + b + '.',
      why: 'Flächeninhalt: ' + b + ' · ' + a + ' = **' + A + ' m²**. Umfang: ' + a + ' + ' + b + ' + ' + a + ' + ' + b + ' = **' + U + ' m** – also ' + U + ' Zaunteile.',
      diag: [[1, a + b, 'Das ist nur eine lange und eine kurze Seite. Der Zaun geht ganz herum: alle vier Seiten!'], [0, U, 'Das ist der Umfang. Für die Fläche zählst du die Quadratmeter innen.']] };
  };
  function rects(A) { var out = []; for (var b = 1; b * b <= A; b++) if (A % b === 0) out.push([A / b, b]); return out; }
  G.f_beet = function (rnd) {
    var v = ri(rnd, 0, 2);
    if (v === 0) {      // Fläche gegeben → welche Rechtecke passen (Buch 7a)
      var A = pick(rnd, [12, 16, 18, 20, 24, 30, 36]), good = rects(A), list = good.map(function (r) { return [r[0] + ' m × ' + r[1] + ' m', true]; });
      var bad = [[good[0][0] - 1, good[0][1]], [good[good.length - 1][0] + 1, good[good.length - 1][1]], [A / 2, 1]];
      if (A % 4 === 0) bad.push([A / 4, 2]);
      bad.forEach(function (r) { if (r[0] * r[1] !== A && r[0] > 0 && !list.some(function (x) { return x[0] === r[0] + ' m × ' + r[1] + ' m'; })) list.push([r[0] + ' m × ' + r[1] + ' m', false]); });
      var o = opts(rnd, list.slice(0, 6));
      return { t: 'multi', id: 'f_beet:A:' + A, q: 'Die Klasse 4 in Wehrheim möchte ein rechteckiges Beet anlegen, **' + A + ' m²** groß. Welche Beete passen? Kreuze alle an.', o: o.o, a: o.a,
        tip: 'Länge mal Breite muss ' + A + ' ergeben. Welche Malaufgaben ergeben ' + A + '?',
        why: 'Passend sind alle Rechtecke mit Länge · Breite = ' + A + ': ' + good.map(function (r) { return r[0] + ' · ' + r[1]; }).join(', ') + '.' };
    }
    if (v === 1) {      // Zaunteile gegeben → größte / kleinste Fläche (Buch 8c)
      var U = pick(rnd, [12, 14, 16, 18, 20]), half = U / 2, rs = [], biggest = rnd() < 0.7;
      for (var b = 1; b <= half / 2; b++) rs.push([half - b, b]);
      var best = biggest ? rs[rs.length - 1] : rs[0];
      var o2 = opts(rnd, rs.slice(0, 5).map(function (r) { return [r[0] + ' m × ' + r[1] + ' m', r === best]; }));
      return { t: 'choice', id: 'f_beet:U:' + U + ':' + biggest, q: 'Die Klasse hat **' + U + ' Zaunteile** (je 1 m). Alle Beete unten haben ' + U + ' m Umfang. Welches Beet hat den **' + (biggest ? 'größten' : 'kleinsten') + '** Flächeninhalt?',
        o: o2.o, a: o2.a[0],
        tip: 'Rechne bei jedem Beet Länge mal Breite aus und vergleiche.',
        why: rs.map(function (r) { return r[0] + '·' + r[1] + ' = ' + r[0] * r[1] + ' m²'; }).join(', ') + '. ' + (biggest ? 'Am größten ist es, wenn das Beet (fast) **quadratisch** ist.' : 'Am kleinsten ist das lange, schmale Beet.') };
    }
    // Fläche UND Zaunteile gegeben (Buch 7c: 12 m², 14 Zaunteile)
    var A3 = pick(rnd, [12, 18, 20, 24, 30, 36]), rs3 = rects(A3), pickR = pick(rnd, rs3), U3 = 2 * (pickR[0] + pickR[1]);
    var o3 = opts(rnd, rs3.map(function (r) { return [r[0] + ' m × ' + r[1] + ' m', r === pickR]; }).slice(0, 5));
    return { t: 'choice', id: 'f_beet:AU:' + A3 + ':' + U3, q: 'Das Beet soll **' + A3 + ' m²** groß sein. Das Geld reicht nur für **' + U3 + ' Zaunteile** (je 1 m). Für welches Beet entscheidet sich die Klasse?',
      o: o3.o, a: o3.a[0],
      tip: 'Alle Beete haben ' + A3 + ' m². Rechne bei jedem den Umfang aus: einmal rundherum.',
      why: rs3.map(function (r) { return r[0] + ' × ' + r[1] + ' → Umfang ' + 2 * (r[0] + r[1]) + ' m'; }).join(', ') + '. Nur **' + pickR[0] + ' m × ' + pickR[1] + ' m** braucht genau ' + U3 + ' Zaunteile.' };
  };

  // ================================================================ fixed questions (from data/content.js)
  function bankGen(skill) {
    return function (rnd) {
      var list = (MB.bank || []).filter(function (q) { return q.skill === skill; });
      var q = JSON.parse(JSON.stringify(pick(rnd, list)));
      if (q.t === 'choice' && !q.keep) { var o = opts(rnd, q.o.map(function (x, i) { return [x, i === q.a]; })); q.o = o.o; q.a = o.a[0]; }
      if (q.t === 'multi') { var o2 = opts(rnd, q.o.map(function (x, i) { return [x, q.a.indexOf(i) >= 0]; })); q.o = o2.o; q.a = o2.a; }
      return q;
    };
  }
  ['g_wissen', 's_warum', 'f_rf', 'sp_wissen'].forEach(function (s) { G[s] = bankGen(s); });

  MB.gens = G;
  MB.util = { rng: rng, ri: ri, pick: pick, shuffle: shuffle, fmt: fmt, zeros: zeros };
  // one fresh task for a skill
  MB.make = function (skill, rnd) {
    var q = G[skill](rnd || Math.random);
    q.skill = skill;
    // a "typical mistake" note only makes sense if that number is not the right answer
    if (q.diag) q.diag = q.diag.filter(function (d) { return d[1] !== (Array.isArray(q.a) ? q.a[d[0]] : q.a) && Number.isInteger(d[1]); });
    return q;
  };
})(typeof window !== 'undefined' ? window : globalThis);
