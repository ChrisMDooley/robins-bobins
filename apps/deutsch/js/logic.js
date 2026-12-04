/*
 * logic.js — Deutsch-Bobins: answer checking, progress, which questions go into a round. No DOM.
 *
 * check(question, answer) → { ok, spell?, msg? }
 *   ok    the answer counts as right (spelling slips in written answers still count, like in the other Bobins apps)
 *   spell the written answer was right but spelt differently → the right spelling is shown
 *
 * Progress per child: localStorage['rb-deutsch:<child>'] = { v:1, q:{ id:{ n, ok, box, last } }, rounds:[…], coinDay:{ d, n } }
 *   box 0–4: a wrong answer → box 0; right → box+1. Low boxes and unseen questions come first.
 */
(function (root) {
  'use strict';
  var DB = root.DB = root.DB || {};

  // ---------------------------------------------------------------- text helpers
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
      .replace(/[„“"'’‚‘.,;:!?()«»–-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function digits(s) { return String(s == null ? '' : s).replace(/[\s.'’]/g, '').replace(/,/g, '.'); }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }
  function allowed(len) { return len >= 10 ? 2 : len >= 4 ? 1 : 0; }
  var NUMWORDS = { null: 0, eins: 1, ein: 1, zwei: 2, drei: 3, vier: 4, fuenf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10 };

  // ---------------------------------------------------------------- checking
  function check(q, ans) {
    var t = q.t;
    if (t === 'choice') return { ok: +ans === q.a };
    if (t === 'multi') {
      var got = (ans || []).map(Number).sort(), want = q.a.slice().sort();
      return { ok: got.length === want.length && got.every(function (x, i) { return x === want[i]; }), missing: want.filter(function (x) { return got.indexOf(x) < 0; }), extra: got.filter(function (x) { return want.indexOf(x) < 0; }) };
    }
    if (t === 'order') {
      var ord = ans || [];
      return { ok: ord.length === q.items.length && ord.every(function (x, i) { return x === q.items[i]; }) };
    }
    if (t === 'match' || t === 'gap') {
      var picks = ans || [], wrongAt = [];
      q.a.forEach(function (x, i) { if (+picks[i] !== x) wrongAt.push(i); });
      return { ok: !wrongAt.length, wrongAt: wrongAt };
    }
    if (t === 'mark') {
      var chosen = (ans || []).map(function (w) { return norm(w); }), keys = q.keys.map(norm);
      var hits = chosen.filter(function (w) { return keys.indexOf(w) >= 0; }), misses = chosen.filter(function (w) { return keys.indexOf(w) < 0; });
      var small = misses.filter(function (w) { return SMALL[w]; });
      return { ok: hits.length >= q.min && misses.length <= 3 && small.length === 0, hits: hits.length, misses: misses, small: small,
               msg: hits.length < q.min ? 'Du hast ' + hits.length + ' Schlüsselwörter gefunden – es sollten mindestens ' + q.min + ' sein.' :
                    small.length ? 'Kleine Wörter wie „' + small[0] + '“ sind keine Schlüsselwörter.' :
                    misses.length > 3 ? 'Du hast zu viel markiert. Nur die wichtigsten Wörter!' : '' };
    }
    if (t === 'input') {
      var raw = String(ans || '').trim();
      if (!raw) return { ok: false, empty: true };
      if (q.num) {
        var nv = digits(raw).replace(/[^0-9.]/g, ''), wv = NUMWORDS[norm(raw)];
        var okn = q.a.some(function (a) { return digits(a) === nv || (wv != null && String(wv) === digits(a)); });
        return { ok: okn };
      }
      var n = norm(raw), best = null;
      q.a.forEach(function (a) {
        var na = norm(a), dist = lev(n, na);
        if (best === null || dist < best.dist) best = { dist: dist, a: a, na: na };
      });
      var exact = q.a.some(function (a) { return a === raw.replace(/[.!]+$/, '') || a === raw; });
      if (best.dist === 0) return { ok: true, spell: exact ? null : best.a };   // e.g. Groß-/Kleinschreibung, ue statt ü
      if (best.dist <= allowed(best.na.length)) return { ok: true, spell: best.a };
      return { ok: false };
    }
    return { ok: false };
  }
  // little words that are never key words
  var SMALL = {};
  ['es', 'die', 'der', 'das', 'und', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'in', 'im', 'zu', 'so', 'mit', 'am', 'an', 'auf', 'als', 'wie', 'sie', 'er', 'hatte', 'war', 'ist'].forEach(function (w) { SMALL[w] = 1; });

  // the right answer as text (for the feedback box)
  function answerText(q) {
    if (q.t === 'choice') return q.o[q.a];
    if (q.t === 'multi') return q.a.map(function (i) { return q.o[i]; }).join(' · ');
    if (q.t === 'order') return q.items.map(function (x, i) { return (i + 1) + '. ' + x; }).join('  ');
    if (q.t === 'match') return q.left.map(function (l, i) { return l.split(':')[0] + ' → ' + q.right[q.a[i]]; }).join(' · ');
    if (q.t === 'gap') return q.a.map(function (i) { return q.bank[i]; }).join(' · ');
    if (q.t === 'mark') return q.keys.join(', ');
    if (q.t === 'input') return q.a[0];
    return '';
  }

  // ---------------------------------------------------------------- progress
  function Store(childId, storage) {
    this.key = 'rb-deutsch:' + childId;
    this.storage = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var d = null;
    try { d = JSON.parse(this.storage && this.storage.getItem(this.key) || 'null'); } catch (e) { d = null; }
    if (!d || d.v !== 1) d = { v: 1, q: {}, rounds: [], coinDay: { d: '', n: 0 } };
    this.doc = d;
  }
  Store.prototype.save = function () { try { this.storage && this.storage.setItem(this.key, JSON.stringify(this.doc)); } catch (e) { /* full */ } };
  Store.prototype.stat = function (id) { return this.doc.q[id] || null; };
  Store.prototype.record = function (id, ok, now) {
    var s = this.doc.q[id] || (this.doc.q[id] = { n: 0, ok: 0, box: 0, last: 0 });
    s.n++; if (ok) { s.ok++; s.box = Math.min(4, s.box + 1); } else s.box = 0;
    s.last = now || Date.now();
    this.save();
    return s;
  };
  // coins for first-try right answers, at most 40 a day
  Store.prototype.coinFor = function (ok, now) {
    if (!ok) return 0;
    var day = new Date(now || Date.now()).toISOString().slice(0, 10);
    if (this.doc.coinDay.d !== day) this.doc.coinDay = { d: day, n: 0 };
    if (this.doc.coinDay.n >= 40) return 0;
    this.doc.coinDay.n++; this.save();
    return 1;
  };
  Store.prototype.logRound = function (r) { this.doc.rounds.push(r); if (this.doc.rounds.length > 300) this.doc.rounds = this.doc.rounds.slice(-200); this.save(); };
  Store.prototype.topicState = function (topic) {
    var qs = DB.questions.filter(function (x) { return x.topic === topic; }), self = this, sure = 0, seen = 0;
    qs.forEach(function (x) { var s = self.stat(x.id); if (s) { seen++; if (s.box >= 2) sure++; } });
    return { total: qs.length, seen: seen, sure: sure };
  };
  Store.prototype.todayCount = function () {
    var day = new Date().toDateString();
    return this.doc.rounds.filter(function (r) { return new Date(r.endedAt).toDateString() === day; }).reduce(function (n, r) { return n + r.n; }, 0);
  };

  // ---------------------------------------------------------------- rounds
  function shuffle(a, rnd) { a = a.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // weakest first: wrong last time (box 0, seen) → unseen → low box → long ago
  function rank(store, q) { var s = store.stat(q.id); if (!s) return 1; return s.box === 0 ? 0 : 1 + s.box + Math.min(1, (Date.now() - s.last) / 864e5 / 10) * -0.5; }
  function pick(store, opts, rnd) {
    opts = opts || {};
    var pool = DB.questions.filter(function (q) { return !opts.topic || q.topic === opts.topic; });
    var n = opts.n || DB.ROUND_SIZE;
    if (opts.test) {
      // spread over all topics: about two per topic, then fill
      var by = {}; shuffle(pool, rnd).forEach(function (q) { (by[q.topic] = by[q.topic] || []).push(q); });
      var out = [], k = 0, topics = Object.keys(by);
      while (out.length < n && k < 20) { topics.forEach(function (t) { if (out.length < n && by[t][k]) out.push(by[t][k]); }); k++; }
      return shuffle(out, rnd);
    }
    var sorted = shuffle(pool, rnd).sort(function (a, b) { return rank(store, a) - rank(store, b); });
    var chosen = sorted.slice(0, n);
    // in a topic round keep the book order roughly (lessons build up); mixed rounds stay shuffled
    if (opts.topic) chosen.sort(function (a, b) { return pool.indexOf(a) - pool.indexOf(b); });
    return chosen;
  }

  DB.logic = { norm: norm, lev: lev, check: check, answerText: answerText, Store: Store, pick: pick, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
