/*
 * logic.js — Mathe-Bobins: answer checking, progress per skill, round building. No DOM.
 *
 * check(q, answer) → { ok, wrongAt?, msg?, missing?, extra? }
 * Progress: localStorage['rb-mathe:<child>'] = { v:1, s:{ skill:{ n, ok, box, last } }, rounds:[…], coinDay:{ d, n } }
 *   box 0–5: wrong → max(0, box−2); right → box+1. "sicher" = box ≥ 3 after at least 4 tasks.
 */
(function (root) {
  'use strict';
  var MB = root.MB = root.MB || {};
  var U = MB.util;

  function toNum(s) {
    var t = String(s == null ? '' : s).replace(/[\s.  ']/g, '');
    if (!/^\d+$/.test(t)) return NaN;
    return +t;
  }
  function diagMsg(q, k, v) {
    var m = (q.diag || []).filter(function (d) { return d[0] === k && d[1] === v; })[0];
    return m ? m[2] : '';
  }

  function check(q, ans) {
    var t = q.t;
    if (t === 'choice') return { ok: +ans === q.a };
    if (t === 'multi') {
      var got = (ans || []).map(Number).sort(), want = q.a.slice().sort();
      return { ok: got.length === want.length && got.every(function (x, i) { return x === want[i]; }),
        missing: want.filter(function (x) { return got.indexOf(x) < 0; }), extra: got.filter(function (x) { return want.indexOf(x) < 0; }) };
    }
    if (t === 'num' || t === 'schrift') {
      if (String(ans == null ? '' : ans).trim() === '') return { ok: false, empty: true };
      var v = toNum(ans);
      return { ok: v === q.a, msg: v === q.a ? '' : diagMsg(q, 0, v) };
    }
    if (t === 'fields') {
      var vals = (ans || []).map(toNum), wrongAt = [], msg = '';
      q.a.forEach(function (a, k) { if (vals[k] !== a) { wrongAt.push(k); if (!msg) msg = diagMsg(q, k, vals[k]); } });
      return { ok: !wrongAt.length, wrongAt: wrongAt, msg: msg };
    }
    if (t === 'mirror') {
      var set = {}; (ans || []).forEach(function (k) { set[k] = 1; });
      var miss = q.a.filter(function (k) { return !set[k]; }), extra = Object.keys(set).filter(function (k) { return q.a.indexOf(k) < 0; });
      return { ok: !miss.length && !extra.length, missing: miss, extra: extra,
        msg: (miss.length ? miss.length + (miss.length === 1 ? ' Kästchen fehlt' : ' Kästchen fehlen') + (extra.length ? ', ' : ' noch.') : '') +
             (extra.length ? extra.length + (extra.length === 1 ? ' Kästchen ist' : ' Kästchen sind') + (miss.length ? ' falsch.' : ' zu viel.') : '') };
    }
    return { ok: false };
  }

  function answerText(q) {
    var f = U.fmt;
    if (q.t === 'choice') return q.o[q.a];
    if (q.t === 'multi') return q.a.map(function (i) { return q.o[i]; }).join(' · ');
    if (q.t === 'num' || q.t === 'schrift') return f(q.a);
    if (q.t === 'fields') return q.a.map(f).join(' | ');
    if (q.t === 'mirror') return 'die grün umrandeten Kästchen';
    return '';
  }

  // the question as one short line (results list)
  function oneLine(q) {
    var s = String(q.q).split('\n')[0].replace(/\*\*/g, '');
    if (q.t === 'schrift') s = q.s.top + ' · ' + q.s.m + ' schriftlich';
    if (q.t === 'fields' && q.layout === 'line' && /^Rechne\.|^Dividiere\./.test(s)) s = String(q.q).split('\n')[1].replace(/\{\d\}/g, '…');
    return s.length > 90 ? s.slice(0, 88) + '…' : s;
  }

  // ---------------------------------------------------------------- progress
  function Store(childId, storage) {
    this.key = 'rb-mathe:' + childId;
    this.storage = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var d = null;
    try { d = JSON.parse(this.storage && this.storage.getItem(this.key) || 'null'); } catch (e) { d = null; }
    if (!d || d.v !== 1) d = { v: 1, s: {}, rounds: [], coinDay: { d: '', n: 0 } };
    this.doc = d;
  }
  Store.prototype.save = function () { try { this.storage && this.storage.setItem(this.key, JSON.stringify(this.doc)); } catch (e) { /* full */ } };
  Store.prototype.stat = function (skill) { return this.doc.s[skill] || null; };
  Store.prototype.record = function (skill, ok, now) {
    var s = this.doc.s[skill] || (this.doc.s[skill] = { n: 0, ok: 0, box: 0, last: 0 });
    s.n++; if (ok) { s.ok++; s.box = Math.min(5, s.box + 1); } else s.box = Math.max(0, s.box - 2);
    s.last = now || Date.now();
    this.save();
    return s;
  };
  Store.prototype.sure = function (skill) { var s = this.stat(skill); return !!s && s.n >= 4 && s.box >= 3; };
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
    var t = MB.topics.filter(function (x) { return x.id === topic; })[0], self = this;
    var sure = t.skills.filter(function (s) { return self.sure(s); }).length, seen = t.skills.filter(function (s) { return self.stat(s); }).length;
    return { total: t.skills.length, sure: sure, seen: seen };
  };
  Store.prototype.todayCount = function () {
    var day = new Date().toDateString();
    return this.doc.rounds.filter(function (r) { return new Date(r.endedAt).toDateString() === day; }).reduce(function (n, r) { return n + r.n; }, 0);
  };

  // ---------------------------------------------------------------- rounds
  function topicOf(skill) { return MB.topics.filter(function (t) { return t.skills.indexOf(skill) >= 0; })[0].id; }
  function allSkills() { return MB.topics.reduce(function (a, t) { return a.concat(t.skills); }, []); }
  // lower = practise sooner: wrong recently → unseen → low box → long ago
  function weight(store, skill, now) {
    var s = store.stat(skill);
    if (!s) return 1;
    var days = ((now || Date.now()) - s.last) / 864e5;
    return (s.box === 0 ? 0 : 1 + s.box) - Math.min(2, days / 3);
  }
  function fresh(skill, rnd, used) {
    for (var k = 0; k < 12; k++) { var q = MB.make(skill, rnd); if (!used[q.id]) { used[q.id] = 1; return q; } }
    return MB.make(skill, rnd);
  }
  // opts: { topic, n, test } → array of questions
  function pick(store, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    var used = {}, out = [], n = opts.n || MB.ROUND_SIZE;
    if (opts.topic) {      // one topic: every skill in teaching order, weaker skills twice
      var t = MB.topics.filter(function (x) { return x.id === opts.topic; })[0], list = [];
      t.skills.forEach(function (s) { list.push(s); });
      var weak = t.skills.slice().sort(function (a, b) { return weight(store, a) - weight(store, b); });
      var i = 0; while (list.length < (opts.n || 8)) { list.push(weak[i % weak.length]); i++; }
      list.sort(function (a, b) { return t.skills.indexOf(a) - t.skills.indexOf(b); });
      return list.slice(0, opts.n || 8).map(function (s) { return fresh(s, rnd, used); });
    }
    if (opts.test) {       // like a Lernkontrolle: every topic, about the same number of tasks each
      var skills = [], topics = U.shuffle(rnd, MB.topics);
      for (var r = 0; skills.length < n && r < 6; r++) topics.forEach(function (t) { if (skills.length < n) skills.push(U.shuffle(rnd, t.skills)[0]); });
      return U.shuffle(rnd, skills).map(function (s) { return fresh(s, rnd, used); });
    }
    // Heute üben: weakest skills first, each at most twice, topics mixed
    var sorted = U.shuffle(rnd, allSkills()).sort(function (a, b) { return weight(store, a) - weight(store, b); });
    var count = {};
    for (var k = 0; out.length < n && k < sorted.length * 2; k++) {
      var sk = sorted[k % sorted.length];
      if ((count[sk] || 0) >= (k < sorted.length ? 1 : 2)) continue;
      count[sk] = (count[sk] || 0) + 1; out.push(sk);
    }
    return U.shuffle(rnd, out).map(function (s) { return fresh(s, rnd, used); });
  }

  MB.logic = { check: check, answerText: answerText, oneLine: oneLine, Store: Store, pick: pick, toNum: toNum, topicOf: topicOf, allSkills: allSkills };
})(typeof window !== 'undefined' ? window : globalThis);
