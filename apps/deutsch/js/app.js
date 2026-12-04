/*
 * app.js — Deutsch-Bobins screens: start page, lessons, texts, practice rounds, test rounds.
 * Every answer gets feedback right away (✓ / ✗, the right answer and why) — in practice AND in the test.
 */
(function (root) {
  'use strict';
  var DB = root.DB, L = DB.logic, RB = root.RB, APP = 'deutsch';
  var child = RB && RB.requireChild ? RB.requireChild() : { id: 'lukas', name: 'Lukas' };
  if (!child) return;
  var store = new L.Store(child.id);
  var main = document.getElementById('main'), backBtn = document.getElementById('back');
  var appsLink = document.getElementById('apps-link');
  if (RB && RB.nav) appsLink.href = RB.nav.homeUrl(child.id); else appsLink.hidden = true;
  backBtn.addEventListener('click', function () { location.hash = ''; });

  function showCoins() { var el = document.getElementById('coins'); if (el && RB && RB.coins) el.textContent = RB.coins.balance(child.id); }
  showCoins();

  // ---------------------------------------------------------------- tiny DOM helpers
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') el.textContent = v;
      else if (k === 'rich') el.innerHTML = rich(v);
      else if (k === 'class') el.className = v;
      else if (/^on/.test(k)) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    [].concat(kids || []).forEach(function (c) { if (c == null || c === false) return; el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); }
  function robin(pose, size) { return RB && RB.robin ? RB.robin.el(pose, size) : h('span'); }
  function view(node, opts) {
    main.innerHTML = ''; main.appendChild(node);
    backBtn.hidden = !(opts && opts.back);
    window.scrollTo(0, 0);
    speak.stop();
  }

  // ---------------------------------------------------------------- read aloud (German)
  var speak = {
    ok: typeof speechSynthesis !== 'undefined',
    say: function (text, rate) {
      if (!this.ok) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = rate || 0.92;
      var v = speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); })[0]; if (v) u.voice = v;
      speechSynthesis.speak(u);
    },
    stop: function () { if (this.ok) try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  };
  function sayBtn(text, label) { return speak.ok ? h('button', { class: 'say', type: 'button', 'aria-label': 'vorlesen', text: label || '🔊', onclick: function () { speak.say(text); } }) : null; }

  // ---------------------------------------------------------------- figures
  function bridgeFig() {
    var ns = 'http://www.w3.org/2000/svg', W = 640, k = 600 / 1980, x0 = 20, t1 = x0 + 350 * k, t2 = t1 + 1280 * k, x3 = x0 + 600;
    var deck = 150, top = 42, mid = (t1 + t2) / 2;
    var s = '<svg viewBox="0 0 ' + W + ' 250" role="img" aria-label="Zeichnung der Golden Gate Bridge mit Maßen: 350 m, 1280 m, 350 m, gesamt 1980 m, Pylone 227 m hoch" xmlns="' + ns + '">';
    s += '<rect x="0" y="160" width="' + W + '" height="26" fill="#DCEBF5"/>';
    // cables
    s += '<path d="M' + x0 + ' ' + deck + ' Q ' + ((x0 + t1) / 2) + ' ' + (deck - 40) + ' ' + t1 + ' ' + top + ' Q ' + mid + ' ' + (deck + 105) + ' ' + t2 + ' ' + top + ' Q ' + ((t2 + x3) / 2) + ' ' + (deck - 40) + ' ' + x3 + ' ' + deck + '" fill="none" stroke="#B5462B" stroke-width="3"/>';
    // hangers
    for (var x = t1 + 14; x < t2 - 6; x += 16) {
      var u = (x - t1) / (t2 - t1), yc = (1 - u) * (1 - u) * top + 2 * (1 - u) * u * (deck + 105) + u * u * top;
      s += '<line x1="' + x + '" y1="' + yc.toFixed(1) + '" x2="' + x + '" y2="' + deck + '" stroke="#B5462B" stroke-width="1"/>';
    }
    s += '<rect x="' + x0 + '" y="' + deck + '" width="600" height="6" fill="#7A2E1C"/>';
    [t1, t2].forEach(function (t) { s += '<rect x="' + (t - 5) + '" y="' + top + '" width="10" height="' + (186 - top) + '" fill="#9C3A22"/><rect x="' + (t - 9) + '" y="' + (top + 30) + '" width="18" height="4" fill="#9C3A22"/><rect x="' + (t - 9) + '" y="' + (top + 70) + '" width="18" height="4" fill="#9C3A22"/>'; });
    // dimensions
    function dim(a, b, y, label) {
      return '<line x1="' + a + '" y1="' + y + '" x2="' + b + '" y2="' + y + '" stroke="#2A2530" stroke-width="1.2" marker-start="url(#ar)" marker-end="url(#ar)"/>' +
             '<line x1="' + a + '" y1="' + (y - 7) + '" x2="' + a + '" y2="' + (y + 7) + '" stroke="#2A2530"/><line x1="' + b + '" y1="' + (y - 7) + '" x2="' + b + '" y2="' + (y + 7) + '" stroke="#2A2530"/>' +
             '<text x="' + ((a + b) / 2) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#2A2530">' + label + '</text>';
    }
    s += '<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2A2530"/></marker></defs>';
    s += dim(x0, t1, 208, '350 m') + dim(t1, t2, 208, '1280 m') + dim(t2, x3, 208, '350 m') + dim(x0, x3, 238, '1980 m');
    s += '<line x1="' + (t2 + 22) + '" y1="' + top + '" x2="' + (t2 + 22) + '" y2="186" stroke="#2A2530" stroke-dasharray="3 3"/><text x="' + (t2 + 28) + '" y="' + (top + 40) + '" font-size="13" fill="#2A2530">227 m hoch</text>';
    s += '<text x="' + t1 + '" y="' + (top - 8) + '" text-anchor="middle" font-size="12" fill="#6E6472">Pylon</text><text x="' + mid + '" y="178" text-anchor="middle" font-size="12" fill="#4A6A8A">Fahrbahn an Hängeseilen</text>';
    s += '</svg>';
    var d = h('figure', { class: 'fig' }); d.innerHTML = s;
    d.appendChild(h('figcaption', { text: 'Die Golden Gate Bridge (nach der Abbildung im Buch, S. 34)' }));
    return d;
  }
  function chartFig(id) {
    var c = DB.charts[id], rows = c.rows, W = 640, rowH = 58, top = 46, left = 190, max = 100;
    if (c.unit) max = Math.max.apply(null, rows.map(function (r) { return Math.max(r[1] || 0, r[2] || 0); })) * 1.15;
    var Hh = top + rows.length * rowH + 30, sc = (W - left - 70) / max, unit = c.unit || ' %';
    var s = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + esc(c.title) + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect x="' + left + '" y="12" width="14" height="14" fill="#2F4F7A"/><text x="' + (left + 20) + '" y="24" font-size="13" fill="#2A2530">' + esc(c.legend[0]) + '</text>';
    s += '<rect x="' + (left + 210) + '" y="12" width="14" height="14" fill="#A9C1E0"/><text x="' + (left + 230) + '" y="24" font-size="13" fill="#2A2530">' + esc(c.legend[1]) + '</text>';
    rows.forEach(function (r, i) {
      var y = top + i * rowH;
      s += '<text x="' + (left - 10) + '" y="' + (y + 24) + '" text-anchor="end" font-size="14" font-weight="700" fill="#2A2530">' + esc(r[0]) + '</text>';
      [[r[1], '#2F4F7A', 0], [r[2], '#A9C1E0', 22]].forEach(function (b) {
        if (b[0] == null) { s += '<text x="' + (left + 4) + '" y="' + (y + b[2] + 15) + '" font-size="12" fill="#6E6472">(Zahl im Buch nachsehen)</text>'; return; }
        s += '<rect x="' + left + '" y="' + (y + b[2]) + '" width="' + Math.max(2, b[0] * sc) + '" height="18" rx="3" fill="' + b[1] + '"/>';
        s += '<text x="' + (left + b[0] * sc + 6) + '" y="' + (y + b[2] + 14) + '" font-size="13" fill="#2A2530">' + b[0] + unit + '</text>';
      });
    });
    s += '<text x="8" y="' + (Hh - 8) + '" font-size="12" fill="#6E6472">Quelle: ' + esc(c.src) + '</text></svg>';
    var f = h('figure', { class: 'fig chart' }, [h('figcaption', { class: 'chart-title', text: c.title })]);
    var box = h('div'); box.innerHTML = s; f.appendChild(box);
    return f;
  }
  function textBlock(id, opts) {
    var t = DB.texts[id], wrap = h('div', { class: 'textbox' });
    wrap.appendChild(h('div', { class: 'text-head' }, [h('h2', { text: t.title }), sayBtn(t.title + '. ' + t.parts.join(' '), '🔊 Ganzen Text vorlesen')]));
    if (!opts || !opts.short) wrap.appendChild(h('p', { class: 'note', text: t.note }));
    t.parts.forEach(function (p, i) {
      wrap.appendChild(h('div', { class: 'part' }, [h('div', { class: 'part-n' }, [h('span', { text: (id === 'gg' ? 'Abschnitt ' : 'Absatz ') + (i + 1) }), sayBtn(p)]), h('p', { text: p })]));
    });
    if (t.figure && (!opts || !opts.noFig)) wrap.appendChild(bridgeFig());
    return wrap;
  }

  // ---------------------------------------------------------------- start page
  function home() {
    var v = h('section', { class: 'home' });
    var today = store.todayCount();
    v.appendChild(h('div', { class: 'hero' }, [robin(today ? 'happy' : 'glasses', 88), h('div', {}, [
      h('h1', { text: 'Hallo ' + child.name + '!' }),
      h('p', { class: 'hero-line', text: today ? 'Heute schon ' + today + ' Aufgaben – stark!' : 'Sachtexte knacken: lesen, gliedern, zusammenfassen, Diagramme verstehen.' })])]));
    v.appendChild(h('div', { class: 'big' }, [
      h('button', { class: 'big-btn primary', type: 'button', 'data-go': 'heute', onclick: function () { run(L.pick(store, { n: DB.ROUND_SIZE }), { mode: 'heute', title: '▶ Heute üben' }); } }, [
        h('span', { class: 'bb-ico', text: '▶' }), h('span', {}, [h('b', { text: 'Heute üben' }), h('small', { text: DB.ROUND_SIZE + ' Aufgaben aus allen Themen – was noch wackelt, kommt zuerst' })])]),
      h('button', { class: 'big-btn', type: 'button', 'data-go': 'test', onclick: function () { run(L.pick(store, { test: true, n: DB.TEST_SIZE }), { mode: 'test', title: '📝 Test üben' }); } }, [
        h('span', { class: 'bb-ico', text: '📝' }), h('span', {}, [h('b', { text: 'Test üben' }), h('small', { text: DB.TEST_SIZE + ' Aufgaben wie in einer Arbeit – ohne Tipps, aber nach jeder Aufgabe siehst du, ob sie stimmt' })])])
    ]));
    v.appendChild(h('h2', { class: 'section-h', text: '📄 Die Texte' }));
    v.appendChild(h('div', { class: 'cards two' }, ['gg', 'computer'].map(function (id) {
      return h('a', { class: 'card text-card', href: '#text/' + id }, [h('b', { text: DB.texts[id].title }), h('small', { text: id === 'gg' ? 'Buch S. 33–34 · 4 Abschnitte · mit Grafik' : 'zum Arbeitsblatt S. 32 · 6 Absätze · Fremdwörter' })]);
    })));
    v.appendChild(h('h2', { class: 'section-h', text: 'Themen' }));
    v.appendChild(h('div', { class: 'cards' }, DB.topics.map(function (t) {
      var s = store.topicState(t.id);
      return h('a', { class: 'card topic', href: '#thema/' + t.id }, [
        h('span', { class: 'ico', text: t.icon }), h('span', { class: 'tt' }, [h('b', { text: t.title }),
          h('span', { class: 'bar-out' }, [h('span', { class: 'bar-in', style: 'width:' + Math.round(100 * s.sure / s.total) + '%' })]),
          h('small', { text: s.sure + ' von ' + s.total + ' sicher' })])]);
    })));
    view(v);
  }

  // ---------------------------------------------------------------- lesson
  function lesson(id) {
    var t = DB.topics.filter(function (x) { return x.id === id; })[0]; if (!t) return home();
    var v = h('section', { class: 'lesson' }, [h('h1', { class: 'screen-h', text: t.icon + ' ' + t.title })]);
    (DB.lessons[id] || []).forEach(function (b) {
      var c = h('div', { class: 'card lcard' }, [h('h2', { text: b.h })]);
      (b.l || []).forEach(function (line) { c.appendChild(h('p', { rich: line })); });
      if (b.steps) c.appendChild(h('ol', { class: 'steps' }, b.steps.map(function (s) { return h('li', {}, [h('b', { text: s[0] }), h('span', { rich: s[1] })]); })));
      if (b.table) c.appendChild(h('table', { class: 'tbl' }, b.table.map(function (r) { return h('tr', {}, [h('th', { text: r[0] }), h('td', { text: r[1] })]); })));
      if (b.figure) c.insertBefore(bridgeFig(), c.children[1]);
      v.appendChild(c);
    });
    if (id === 'diagramm') { v.appendChild(chartFig('buch')); v.appendChild(chartFig('lesen')); }
    var textId = id === 'gg' || id === 'gliedern' || id === 'zusammen' ? 'gg' : id === 'computer' ? 'computer' : null;
    v.appendChild(h('div', { class: 'row' }, [
      h('button', { class: 'rb-btn', type: 'button', text: '▶ Üben (' + Math.min(DB.ROUND_SIZE, store.topicState(id).total) + ' Aufgaben)', onclick: function () { run(L.pick(store, { topic: id }), { mode: 'thema', title: t.icon + ' ' + t.short, topic: id }); } }),
      textId ? h('a', { class: 'rb-btn rb-btn-soft', href: '#text/' + textId, text: '📄 Text lesen' }) : null]));
    view(v, { back: true });
  }

  // ---------------------------------------------------------------- text reader
  function reader(id) {
    if (!DB.texts[id]) return home();
    var v = h('section', { class: 'reader' });
    if (id === 'gg') v.appendChild(h('div', { class: 'card tip-card' }, [h('p', { rich: '**So liest du:** 1. Überschrift und Grafik ansehen · 2. zügig lesen · 3. sorgfältig lesen, Wörter klären · 4. gliedern · 5. zusammenfassen.' })]));
    v.appendChild(textBlock(id));
    v.appendChild(h('div', { class: 'row' }, [h('button', { class: 'rb-btn', type: 'button', text: '▶ Fragen zum Text', onclick: function () { run(L.pick(store, { topic: id }), { mode: 'thema', title: id === 'gg' ? '🌉 Golden Gate' : '💻 Computer', topic: id }); } })]));
    view(v, { back: true });
  }

  // ---------------------------------------------------------------- a round
  function run(qs, o) {
    var test = o.mode === 'test', i = 0, results = [], coins = 0, requeued = {}, started = Date.now(), list = qs.slice();
    var v = h('section', { class: 'run' + (test ? ' is-test' : '') });
    var count = h('span', { class: 'run-count' }), prog = h('span', { class: 'run-prog' }, [h('span', { class: 'run-fill' })]);
    v.appendChild(h('div', { class: 'run-head' }, [h('span', { class: 'run-title', text: o.title }), prog, count,
      h('button', { class: 'rb-link small', type: 'button', text: 'Beenden', onclick: function () { if (results.length) finish(); else home(); } })]));
    var body = h('div', { class: 'run-body' }); v.appendChild(body);
    view(v, { back: false });
    next();

    function next() {
      speak.stop();
      if (i >= list.length) return finish();
      count.textContent = (i + 1) + ' / ' + list.length;
      prog.firstChild.style.width = Math.round(100 * i / list.length) + '%';
      body.innerHTML = '';
      ask(list[i]);
      window.scrollTo(0, 0);
    }
    function ask(q) {
      var card = h('div', { class: 'card task', 'data-q': q.id, 'data-t': q.t });
      root.__dbQ = q;
      card.appendChild(h('div', { class: 'q-row' }, [h('p', { class: 'q', rich: q.t === 'gap' ? 'Ergänze den Text.' : q.q }), sayBtn(q.t === 'gap' ? q.q.replace(/\{\d\}/g, '…') : q.q)]));
      if (q.text && q.t !== 'mark') card.appendChild(h('details', { class: 'text-peek' }, [h('summary', { text: '📄 Text ansehen' }), textBlock(q.text, { short: true, noFig: true })]));
      if (q.fig === 'bridge') card.appendChild(bridgeFig());
      if (q.chart) card.appendChild(chartFig(q.chart));
      var w = widget(q); card.appendChild(w.el);
      var fb = h('div', { class: 'fb', 'aria-live': 'polite' });
      var tipBox = h('div', { class: 'tipbox' });
      var check = h('button', { class: 'rb-btn check', type: 'button', text: 'Prüfen' });
      var tipBtn = !test && q.tip ? h('button', { class: 'rb-btn rb-btn-soft', type: 'button', text: '💡 Tipp', onclick: function () { tipBox.innerHTML = ''; tipBox.appendChild(h('p', { rich: '💡 ' + q.tip })); } }) : null;
      card.appendChild(h('div', { class: 'row actions' }, [check, tipBtn]));
      card.appendChild(tipBox); card.appendChild(fb);
      body.appendChild(card);
      var done = false;
      check.addEventListener('click', function () {
        if (done) { i++; return next(); }
        var ans = w.value();
        if (ans === undefined) { fb.innerHTML = ''; fb.appendChild(h('p', { class: 'soft', text: w.incomplete || 'Bitte erst antworten.' })); return; }
        var r = L.check(q, ans);
        if (r.empty) { fb.innerHTML = ''; fb.appendChild(h('p', { class: 'soft', text: 'Schreib deine Antwort hinein.' })); return; }
        done = true;
        store.record(q.id, r.ok);
        if (r.ok && !requeued[q.id]) coins += store.coinFor(true);
        results.push({ q: q, ok: r.ok, again: !!requeued[q.id] });
        w.lock(r);
        if (tipBtn) tipBtn.hidden = true;
        fb.innerHTML = '';
        var box = h('div', { class: 'verdict ' + (r.ok ? 'ok' : 'no') }, [h('p', { class: 'v-title', text: r.ok ? '✓ Richtig!' : '✗ Leider falsch.' })]);
        if (r.ok && r.spell) box.appendChild(h('p', {}, [h('span', { class: 'lab', text: 'Achte auf die Schreibung: ' }), h('b', { text: r.spell })]));
        if (!r.ok) {
          if (r.msg) box.appendChild(h('p', { text: r.msg }));
          box.appendChild(h('p', {}, [h('span', { class: 'lab', text: 'Richtig ist: ' }), h('b', { text: L.answerText(q) })]));
        }
        box.appendChild(h('p', { class: 'why', rich: q.why }));
        if (!r.ok && !test) box.appendChild(h('p', { class: 'soft', text: requeued[q.id] ? 'Schau es dir gut an.' : 'Diese Aufgabe kommt gleich noch einmal.' }));
        fb.appendChild(box);
        if (!r.ok && !test && !requeued[q.id]) { requeued[q.id] = 1; list.splice(Math.min(list.length, i + 3), 0, q); }
        check.textContent = i + 1 >= list.length ? 'Ergebnis ›' : 'Weiter ›';
        setTimeout(function () { check.focus(); fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 40);
      });
      if (q.t === 'input') w.el.querySelector('input').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check.click(); } });
    }

    function finish() {
      speak.stop(); root.__dbQ = null;
      var firsts = results.filter(function (x) { return !x.again; }), right = firsts.filter(function (x) { return x.ok; }).length, n = firsts.length;
      var bonus = n >= 8 ? (test ? 5 : 3) : 0, total = coins + bonus;
      if (total && RB && RB.coins) RB.coins.add(child.id, { amount: total, reason: test ? 'Deutsch: Test geübt' : 'Deutsch: Sachtexte geübt', app: APP });
      if (n && RB && RB.activity) RB.activity.record(child.id, { app: APP, kind: 'session', startedAt: started, endedAt: Date.now(), summary: { tasks: n, right: right, mode: o.mode } });
      store.logRound({ mode: o.mode, n: n, right: right, startedAt: started, endedAt: Date.now() });
      showCoins();
      var share = n ? right / n : 0, wrong = firsts.filter(function (x) { return !x.ok; });
      var v2 = h('section', { class: 'end' }, [
        h('div', { class: 'hero' }, [robin(share >= 0.8 ? 'celebrating' : 'encouraging', 84), h('div', {}, [
          h('p', { class: 'kicker', text: test ? 'Test üben' : 'Geschafft!' }),
          h('h1', { class: 'score', text: right + ' von ' + n + ' richtig' }),
          total ? h('p', { class: 'end-coins' }, [h('span', { class: 'rb-coin', 'aria-hidden': 'true' }), ' +' + total + ' Robin-Münzen']) : null,
          h('p', { text: share >= 0.8 ? 'Super gemacht, ' + child.name + '!' : share >= 0.5 ? 'Gut! Ein paar Sachen üben wir noch.' : 'Gut, dass du geübt hast – jetzt weißt du, was noch fehlt.' })])]),
        h('ol', { class: 'res-list' }, firsts.map(function (x) { return h('li', { class: x.ok ? 'ok' : 'no' }, [h('span', { class: 'mark', text: x.ok ? '✓' : '✗' }), h('span', { rich: x.q.t === 'gap' ? 'Lückentext' : x.q.q })]); })),
        h('div', { class: 'row' }, [
          wrong.length ? h('button', { class: 'rb-btn', type: 'button', text: '✏️ Fehler noch einmal (' + wrong.length + ')', onclick: function () { run(wrong.map(function (x) { return x.q; }), { mode: 'fehler', title: '✏️ Fehler verbessern' }); } }) : null,
          h('button', { class: wrong.length ? 'rb-btn rb-btn-soft' : 'rb-btn', type: 'button', text: 'Zur Startseite', onclick: function () { location.hash = ''; home(); } })])
      ]);
      view(v2);
    }
  }

  // ---------------------------------------------------------------- answer widgets
  // value() → the answer, or undefined if not complete yet; lock(result) shows right/wrong in the widget
  function widget(q) {
    var t = q.t;
    if (t === 'choice' || t === 'multi') {
      var multi = t === 'multi', sel = [], order = q.o.map(function (_, k) { return k; });
      var btns = order.map(function (k) {
        return h('button', { class: 'opt', type: 'button', 'data-k': k, 'aria-pressed': 'false', onclick: function (e) {
          var b = e.currentTarget;
          if (b.disabled) return;
          if (multi) { var at = sel.indexOf(k); if (at >= 0) sel.splice(at, 1); else sel.push(k); }
          else sel = [k];
          btns.forEach(function (x) { x.setAttribute('aria-pressed', sel.indexOf(+x.getAttribute('data-k')) >= 0 ? 'true' : 'false'); });
        } }, [h('span', { class: 'box', 'aria-hidden': 'true' }), h('span', { text: q.o[k] })]);
      });
      return { el: h('div', { class: 'opts' + (multi ? ' multi' : '') }, [multi ? h('p', { class: 'hint', text: 'Mehrere Antworten können richtig sein.' }) : null].concat(btns)),
        incomplete: multi ? 'Kreuze mindestens eine Antwort an.' : 'Wähle eine Antwort.',
        value: function () { return sel.length ? (multi ? sel.slice() : sel[0]) : undefined; },
        lock: function () {
          var right = multi ? q.a : [q.a];
          btns.forEach(function (b) { var k = +b.getAttribute('data-k'); b.disabled = true; if (right.indexOf(k) >= 0) b.classList.add('right'); else if (sel.indexOf(k) >= 0) b.classList.add('wrong'); });
        } };
    }
    if (t === 'order') {
      var pool = L.shuffle(q.items), placed = [];
      while (pool.join('|') === q.items.join('|') && q.items.length > 1) pool = L.shuffle(q.items);
      var top = h('ol', { class: 'placed' }), bottom = h('div', { class: 'chips' });
      function draw() {
        top.innerHTML = ''; bottom.innerHTML = '';
        placed.forEach(function (x) { top.appendChild(h('li', {}, [h('button', { class: 'chip on', type: 'button', text: x, onclick: function () { placed.splice(placed.indexOf(x), 1); draw(); } })])); });
        if (!placed.length) top.appendChild(h('li', { class: 'empty', text: 'Tippe unten an, was zuerst kommt …' }));
        pool.filter(function (x) { return placed.indexOf(x) < 0; }).forEach(function (x) { bottom.appendChild(h('button', { class: 'chip', type: 'button', text: x, onclick: function () { placed.push(x); draw(); } })); });
      }
      draw();
      return { el: h('div', { class: 'order' }, [top, bottom, h('button', { class: 'rb-link small', type: 'button', text: '↺ von vorn', onclick: function () { placed = []; draw(); } })]),
        incomplete: 'Bring erst alle Teile in eine Reihenfolge.',
        value: function () { return placed.length === q.items.length ? placed.slice() : undefined; },
        lock: function () {
          top.querySelectorAll('button').forEach(function (b, k) { b.disabled = true; b.classList.add(b.textContent === q.items[k] ? 'right' : 'wrong'); });
          bottom.innerHTML = '';
        } };
    }
    if (t === 'match' || t === 'gap') {
      var opts = t === 'match' ? q.right : q.bank, mix = L.shuffle(opts.map(function (_, k) { return k; }));
      var sels = q.a.map(function () {
        return h('select', { class: 'pick' }, [h('option', { value: '', text: '– wählen –' })].concat(mix.map(function (k) { return h('option', { value: String(k), text: opts[k] }); })));
      });
      var el;
      if (t === 'match') el = h('div', { class: 'match' }, q.left.map(function (l, k) { return h('label', { class: 'm-row' }, [h('span', { class: 'm-left', text: l }), sels[k]]); }));
      else {
        el = h('p', { class: 'gaptext' });
        String(q.q).split(/(\{\d\})/).forEach(function (part) { var m = /^\{(\d)\}$/.exec(part); el.appendChild(m ? sels[+m[1]] : document.createTextNode(part)); });
      }
      return { el: el, incomplete: 'Fülle erst alle Felder aus.',
        value: function () { var v = sels.map(function (s) { return s.value; }); return v.some(function (x) { return x === ''; }) ? undefined : v.map(Number); },
        lock: function (r) {
          sels.forEach(function (s, k) {
            s.disabled = true; var bad = r.wrongAt.indexOf(k) >= 0; s.classList.add(bad ? 'wrong' : 'right');
            if (bad) s.parentNode.insertBefore(h('span', { class: 'fix', text: '→ ' + opts[q.a[k]] }), s.nextSibling);
          });
        } };
    }
    if (t === 'mark') {
      var chosen = [], words = q.passage.split(/(\s+)/);
      var keysN = q.keys.map(L.norm);
      var wbtns = [];
      var p = h('p', { class: 'markable' }, words.map(function (wd) {
        if (/^\s+$/.test(wd)) return document.createTextNode(wd);
        var core = wd.replace(/[.,;:!?]/g, ''), b = h('button', { class: 'wd', type: 'button', 'aria-pressed': 'false', text: wd, onclick: function () {
          if (b.disabled) return;
          var at = chosen.indexOf(core); if (at >= 0) chosen.splice(at, 1); else chosen.push(core);
          b.setAttribute('aria-pressed', at >= 0 ? 'false' : 'true');
        } });
        b._core = core; wbtns.push(b); return b;
      }));
      return { el: h('div', { class: 'mark-wrap' }, [h('p', { class: 'hint', text: 'Tippe die wichtigsten Wörter an (noch einmal tippen = wieder weg).' }), p]),
        incomplete: 'Markiere erst ein paar Wörter.',
        value: function () { return chosen.length ? chosen.slice() : undefined; },
        lock: function () {
          wbtns.forEach(function (b) {
            b.disabled = true; var isKey = keysN.indexOf(L.norm(b._core)) >= 0, on = chosen.indexOf(b._core) >= 0;
            if (isKey && on) b.classList.add('right'); else if (isKey) b.classList.add('missed'); else if (on) b.classList.add('wrong');
          });
        } };
    }
    // input
    var inp = h('input', { class: 'answer', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'deine Antwort', inputmode: q.num ? 'numeric' : null, placeholder: q.num ? 'Zahl' : 'Deine Antwort …' });
    setTimeout(function () { try { inp.focus(); } catch (e) { /* ignore */ } }, 60);
    return { el: h('div', { class: 'input-wrap' }, [inp]),
      value: function () { return inp.value; },
      lock: function (r) { inp.readOnly = true; inp.classList.add(r.ok ? 'right' : 'wrong'); } };
  }

  // ---------------------------------------------------------------- router
  function render() {
    var r = (location.hash || '').replace(/^#\/?/, '');
    if (/^thema\//.test(r)) return lesson(r.slice(6));
    if (/^text\//.test(r)) return reader(r.slice(5));
    home();
  }
  window.addEventListener('hashchange', render);
  render();
  root.DBApp = { home: home, run: run, store: store };
})(typeof window !== 'undefined' ? window : globalThis);
