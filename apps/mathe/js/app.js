/*
 * app.js — Mathe-Bobins screens: start page, topics with lessons, practice rounds, test rounds.
 * Every answer gets its verdict right away (✓ / ✗, the right answer and why) — in practice AND in the test.
 */
(function (root) {
  'use strict';
  var MB = root.MB, L = MB.logic, U = MB.util, RB = root.RB, APP = 'mathe';
  var child = RB && RB.requireChild ? RB.requireChild() : { id: 'alex', name: 'Alex' };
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
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.className = v;
      else if (/^on/.test(k)) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    [].concat(kids || []).forEach(function (c) { if (c == null || c === false) return; el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function robin(pose, size) { return RB && RB.robin ? RB.robin.el(pose, size) : h('span'); }
  function fig(spec, cls) { return h('figure', { class: 'fig ' + (cls || ''), html: MB.fig(spec) }); }
  function view(node, opts) {
    main.innerHTML = ''; main.appendChild(node);
    backBtn.hidden = !(opts && opts.back);
    window.scrollTo(0, 0);
  }
  function numInput(cls, label) {
    return h('input', { class: cls, type: 'text', inputmode: 'numeric', autocomplete: 'off', spellcheck: 'false', 'aria-label': label || 'Zahl' });
  }

  // ---------------------------------------------------------------- lesson demos
  function kreuzTable(rows, cols, vals, inputs) {
    var t = h('table', { class: 'kreuz' });
    t.appendChild(h('tr', {}, [h('th', { class: 'corner', text: '·' })].concat(cols.map(function (c) { return h('th', { text: U.fmt(c) }); }))));
    rows.forEach(function (r, i) {
      t.appendChild(h('tr', {}, [h('th', { text: U.fmt(r) })].concat(cols.map(function (c, j) {
        return h('td', {}, [inputs ? inputs[i * 2 + j] : h('span', { text: U.fmt(vals[i * 2 + j]) })]);
      }))));
    });
    return t;
  }
  function schriftDemo() {
    var g = h('div', { class: 'schrift demo' });
    var rows = [['', 'T', 'H', 'Z', 'E', ''], ['', '1', '7', '2', '8', '· 2'], ['', '', '1', '', '1', ''], ['', '3', '4', '5', '6', '']];
    rows.forEach(function (r, i) { r.forEach(function (c) { g.appendChild(h('span', { class: 'sc ' + (i === 0 ? 'head' : i === 2 ? 'carry' : i === 3 ? 'res' : 'top'), text: c })); }); });
    return h('div', {}, [g, h('p', { class: 'soft small', text: 'Die kleinen Zahlen sind die Merkzahlen.' })]);
  }
  function demo(kind) {
    if (kind === 'kreuz') {
      var w = h('div', { class: 'demo-kreuz' }, [kreuzTable([50, 8], [10, 2], [500, 100, 80, 16])]);
      w.appendChild(h('p', { rich: '500 + 100 + 80 + 16 = **696**, also **58 · 12 = 696**.' }));
      return w;
    }
    if (kind === 'schrift') return schriftDemo();
    if (kind === 'senk') return fig({ k: 'lines', seg: { a: [[-70, 20], [70, 20]], b: [[0, 20], [0, -60]] }, rot: -20 }, 'small-fig');
    if (kind === 'par') return fig({ k: 'lines', seg: { a: [[-70, -20], [70, -20]], b: [[-70, 25], [70, 25]] }, rot: 15 }, 'small-fig');
    if (kind === 'mirror') return fig({ k: 'cells', w: 8, h: 5, axis: 'v', cells: ['1,2', '1,3', '2,1', '2,2', '2,3', '3,3', '1,4', '1,5', '2,4', '2,5', '2,6', '3,4'] }, 'small-fig');
    if (kind === 'matches') {
      var c = ['1,1', '1,2', '1,3', '2,1', '2,2', '2,3', '0,2'];
      return h('div', {}, [fig({ k: 'cells', w: 5, h: 4, cells: c, matches: true }, 'small-fig'), h('p', { rich: 'Umfang: **' + MB.perimeter(c) + ' Streichhölzer** · Flächeninhalt: **' + c.length + ' EQ**' })]);
    }
    return null;
  }

  // ---------------------------------------------------------------- start page
  function home() {
    var v = h('section', { class: 'home' });
    var today = store.todayCount();
    v.appendChild(h('div', { class: 'hero' }, [robin(today ? 'happy' : 'glasses', 88), h('div', {}, [
      h('h1', { text: 'Hallo ' + child.name + '!' }),
      h('p', { class: 'hero-line', text: today ? 'Heute schon ' + today + ' Aufgaben – stark!' : 'Malnehmen, Teilen, Geodreieck, Spiegeln und Flächen – los geht’s!' })])]));
    v.appendChild(h('div', { class: 'big' }, [
      h('button', { class: 'big-btn primary', type: 'button', 'data-go': 'heute', onclick: function () { run(L.pick(store, { n: MB.ROUND_SIZE }), { mode: 'heute', title: '▶ Heute üben' }); } }, [
        h('span', { class: 'bb-ico', text: '▶' }), h('span', {}, [h('b', { text: 'Heute üben' }), h('small', { text: MB.ROUND_SIZE + ' Aufgaben aus allen Themen – was noch wackelt, kommt zuerst' })])]),
      h('button', { class: 'big-btn', type: 'button', 'data-go': 'test', onclick: function () { run(L.pick(store, { test: true, n: MB.TEST_SIZE }), { mode: 'test', title: '📝 Test üben' }); } }, [
        h('span', { class: 'bb-ico', text: '📝' }), h('span', {}, [h('b', { text: 'Test üben' }), h('small', { text: MB.TEST_SIZE + ' Aufgaben wie in einer Arbeit – ohne Tipps, aber nach jeder Aufgabe siehst du, ob sie stimmt' })])])
    ]));
    v.appendChild(h('h2', { class: 'section-h', text: 'Themen' }));
    v.appendChild(h('div', { class: 'cards' }, MB.topics.map(function (t) {
      var s = store.topicState(t.id);
      return h('a', { class: 'card topic', href: '#thema/' + t.id, 'data-topic': t.id }, [
        h('span', { class: 'ico', text: t.icon }), h('span', { class: 'tt' }, [h('b', { text: t.title }),
          h('span', { class: 'bar-out' }, [h('span', { class: 'bar-in', style: 'width:' + Math.round(100 * s.sure / s.total) + '%' })]),
          h('small', { text: s.sure + ' von ' + s.total + ' sicher · ' + t.page })])]);
    })));
    view(v);
  }

  // ---------------------------------------------------------------- topic page (lesson + practise)
  function lesson(id) {
    var t = MB.topics.filter(function (x) { return x.id === id; })[0]; if (!t) return home();
    var v = h('section', { class: 'lesson' }, [h('h1', { class: 'screen-h', text: t.icon + ' ' + t.title })]);
    var go = function () { run(L.pick(store, { topic: id, n: 8 }), { mode: 'thema', title: t.icon + ' ' + t.short, topic: id }); };
    v.appendChild(h('div', { class: 'row' }, [h('button', { class: 'rb-btn', type: 'button', 'data-go': 'thema', text: '▶ Üben (8 Aufgaben)', onclick: go })]));
    (MB.lessons[id] || []).forEach(function (b) {
      var c = h('div', { class: 'card lcard' }, [h('h2', { text: b.h })]);
      (b.l || []).forEach(function (line) { c.appendChild(h('p', { rich: line })); });
      if (b.ex) c.appendChild(h('table', { class: 'ex' }, b.ex.map(function (r) { return h('tr', {}, [h('td', { class: 'ex-l', text: r[0] }), h('td', { class: 'ex-r', text: r[1] })]); })));
      if (b.demo) { var d = demo(b.demo); if (d) c.appendChild(d); }
      v.appendChild(c);
    });
    v.appendChild(h('div', { class: 'card lcard' }, [h('h2', { text: 'Das übst du hier' }), h('ul', { class: 'skills' }, t.skills.map(function (s) {
      var st = store.stat(s);
      return h('li', { class: store.sure(s) ? 'sure' : '' }, [h('span', { class: 'sk-mark', text: store.sure(s) ? '✓' : st ? '·' : '○' }), h('span', { text: MB.skillNames[s] }),
        st ? h('small', { text: st.ok + ' von ' + st.n + ' richtig' }) : h('small', { text: 'noch nicht geübt' })]);
    }))]));
    v.appendChild(h('div', { class: 'row' }, [h('button', { class: 'rb-btn', type: 'button', text: '▶ Üben (8 Aufgaben)', onclick: go })]));
    view(v, { back: true });
  }

  // ---------------------------------------------------------------- a round
  function run(qs, o) {
    var test = o.mode === 'test', i = 0, results = [], coins = 0, started = Date.now(), list = qs.slice(), again = 0;
    var v = h('section', { class: 'run' + (test ? ' is-test' : '') });
    var count = h('span', { class: 'run-count' }), prog = h('span', { class: 'run-prog' }, [h('span', { class: 'run-fill' })]);
    v.appendChild(h('div', { class: 'run-head' }, [h('span', { class: 'run-title', text: o.title }), prog, count,
      h('button', { class: 'rb-link small', type: 'button', text: 'Beenden', onclick: function () { if (results.length) finish(); else home(); } })]));
    var body = h('div', { class: 'run-body' }); v.appendChild(body);
    view(v, { back: false });
    next();

    function next() {
      if (i >= list.length) return finish();
      count.textContent = (i + 1) + ' / ' + list.length;
      prog.firstChild.style.width = Math.round(100 * i / list.length) + '%';
      body.innerHTML = '';
      ask(list[i]);
      window.scrollTo(0, 0);
    }
    function ask(q) {
      var card = h('div', { class: 'card task', 'data-q': q.id, 'data-t': q.t, 'data-skill': q.skill });
      root.__mQ = q;
      var lines = String(q.q).split('\n'), head = q.t === 'fields' && q.layout === 'line' ? lines[0] : q.q;
      card.appendChild(h('p', { class: 'q', rich: head }));
      if (q.fig) card.appendChild(fig(q.fig, q.fig.k === 'lines' || q.fig.k === 'cross' ? 'small-fig' : ''));
      var w = widget(q); card.appendChild(w.el);
      var fb = h('div', { class: 'fb', 'aria-live': 'polite' });
      var tipBox = h('div', { class: 'tipbox' });
      var check = h('button', { class: 'rb-btn check', type: 'button', text: 'Prüfen' });
      var tipBtn = !test && q.tip ? h('button', { class: 'rb-btn rb-btn-soft', type: 'button', text: '💡 Tipp', onclick: function () {
        tipBox.innerHTML = ''; tipBox.appendChild(h('p', { rich: '💡 ' + q.tip }));
        if (q.kreuzTip) tipBox.appendChild(kreuzTable(q.kreuzTip.rows, q.kreuzTip.cols, null, [0, 1, 2, 3].map(function () { return h('span', { class: 'qm', text: '?' }); })));
      } }) : null;
      card.appendChild(h('div', { class: 'row actions' }, [check, tipBtn]));
      card.appendChild(tipBox); card.appendChild(fb);
      body.appendChild(card);
      var done = false;
      w.onEnter = function () { check.click(); };
      check.addEventListener('click', function () {
        if (done) { i++; return next(); }
        var ans = w.value();
        if (ans === undefined) { fb.innerHTML = ''; fb.appendChild(h('p', { class: 'soft', text: w.incomplete || 'Bitte erst antworten.' })); return; }
        var r = L.check(q, ans);
        if (r.empty) { fb.innerHTML = ''; fb.appendChild(h('p', { class: 'soft', text: 'Schreib deine Antwort hinein.' })); return; }
        done = true;
        if (!q.again) store.record(q.skill, r.ok);
        if (r.ok && !q.again) coins += store.coinFor(true);
        results.push({ q: q, ok: r.ok, again: !!q.again });
        w.lock(r);
        if (tipBtn) tipBtn.hidden = true;
        fb.innerHTML = '';
        var box = h('div', { class: 'verdict ' + (r.ok ? 'ok' : 'no') }, [h('p', { class: 'v-title', text: r.ok ? pickPraise() : '✗ Leider falsch.' })]);
        if (!r.ok) {
          if (r.msg) box.appendChild(h('p', { class: 'v-msg', text: r.msg }));
          if (q.t !== 'mirror' && q.t !== 'fields') box.appendChild(h('p', {}, [h('span', { class: 'lab', text: 'Richtig ist: ' }), h('b', { text: L.answerText(q) })]));
        }
        if (q.why) box.appendChild(h('p', { class: 'why', rich: q.why }));
        if (!r.ok && !test && !q.again && again < 3) {
          var nq = MB.make(q.skill); nq.again = true; again++;
          list.splice(Math.min(list.length, i + 3), 0, nq);
          box.appendChild(h('p', { class: 'soft', text: 'Gleich kommt noch eine ähnliche Aufgabe.' }));
        }
        fb.appendChild(box);
        check.textContent = i + 1 >= list.length ? 'Ergebnis ›' : 'Weiter ›';
        setTimeout(function () { check.focus(); fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 40);
      });
      setTimeout(function () { if (w.focus) try { w.focus(); } catch (e) { /* ignore */ } }, 60);
    }

    function finish() {
      root.__mQ = null;
      var firsts = results.filter(function (x) { return !x.again; }), right = firsts.filter(function (x) { return x.ok; }).length, n = firsts.length;
      var bonus = n >= 8 ? (test ? 5 : 3) : 0, total = coins + bonus;
      if (total && RB && RB.coins) RB.coins.add(child.id, { amount: total, reason: test ? 'Mathe: Test geübt' : 'Mathe geübt', app: APP });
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
        h('ol', { class: 'res-list' }, firsts.map(function (x) { return h('li', { class: x.ok ? 'ok' : 'no' }, [h('span', { class: 'mark', text: x.ok ? '✓' : '✗' }), h('span', { text: L.oneLine(x.q) })]); })),
        h('div', { class: 'row' }, [
          wrong.length ? h('button', { class: 'rb-btn', type: 'button', 'data-go': 'fehler', text: '✏️ Ähnliche Aufgaben üben (' + wrong.length + ')', onclick: function () {
            run(wrong.map(function (x) { return MB.make(x.q.skill); }), { mode: 'fehler', title: '✏️ Fehler üben' }); } }) : null,
          h('button', { class: wrong.length ? 'rb-btn rb-btn-soft' : 'rb-btn', type: 'button', text: 'Zur Startseite', onclick: function () { location.hash = ''; home(); } })])
      ]);
      view(v2);
    }
  }
  var PRAISE = ['✓ Richtig!', '✓ Super!', '✓ Genau!', '✓ Stark!', '✓ Richtig gerechnet!'];
  function pickPraise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }

  // ---------------------------------------------------------------- answer widgets
  // value() → the answer, or undefined if not complete; lock(result) shows right/wrong; onEnter set by run()
  function widget(q) {
    var t = q.t, w;
    if (t === 'choice' || t === 'multi') {
      var multi = t === 'multi', sel = [];
      var btns = q.o.map(function (txt, k) {
        return h('button', { class: 'opt', type: 'button', 'data-k': k, 'aria-pressed': 'false', onclick: function (e) {
          var b = e.currentTarget; if (b.disabled) return;
          if (multi) { var at = sel.indexOf(k); if (at >= 0) sel.splice(at, 1); else sel.push(k); } else sel = [k];
          btns.forEach(function (x) { x.setAttribute('aria-pressed', sel.indexOf(+x.getAttribute('data-k')) >= 0 ? 'true' : 'false'); });
        } }, [h('span', { class: 'box', 'aria-hidden': 'true' }), h('span', { rich: txt })]);
      });
      return { el: h('div', { class: 'opts' + (multi ? ' multi' : '') }, [multi ? h('p', { class: 'hint', text: 'Mehrere Antworten können richtig sein.' }) : null].concat(btns)),
        incomplete: multi ? 'Kreuze mindestens eine Antwort an.' : 'Wähle eine Antwort.',
        value: function () { return sel.length ? (multi ? sel.slice() : sel[0]) : undefined; },
        lock: function () {
          var right = multi ? q.a : [q.a];
          btns.forEach(function (b) { var k = +b.getAttribute('data-k'); b.disabled = true; if (right.indexOf(k) >= 0) b.classList.add('right'); else if (sel.indexOf(k) >= 0) b.classList.add('wrong'); });
        } };
    }
    if (t === 'num') {
      var inp = numInput('answer', 'deine Antwort');
      inp.placeholder = 'Ergebnis';
      w = { el: h('div', { class: 'input-wrap' }, [inp]), value: function () { return inp.value; }, focus: function () { inp.focus(); },
        lock: function (r) { inp.readOnly = true; inp.classList.add(r.ok ? 'right' : 'wrong'); } };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); w.onEnter && w.onEnter(); } });
      return w;
    }
    if (t === 'fields') {
      var ins = q.a.map(function (_, k) { return numInput('fin', 'Feld ' + (k + 1)); }), el;
      ins.forEach(function (x, k) { x.setAttribute('data-k', k); x.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return; e.preventDefault();
        if (k + 1 < ins.length && !ins[k + 1].readOnly && ins.slice(k + 1).some(function (y) { return !y.value; })) ins[k + 1].focus(); else w.onEnter && w.onEnter();
      }); });
      if (q.layout === 'kreuz') {
        el = h('div', { class: 'kreuz-wrap' }, [kreuzTable(q.kreuz.rows, q.kreuz.cols, null, ins.slice(0, 4)),
          h('p', { class: 'eq total' }, [h('span', { text: 'Zusammen: ' + q.q.replace(/.*\*\*(.+?)\*\*$/, '$1') + ' = ' }), ins[4]])]);
      } else {
        el = h('div', { class: 'fields' });
        String(q.q).split('\n').slice(1).forEach(function (line) {
          if (!/\{\d\}/.test(line)) { el.appendChild(h('p', { class: 'pre', rich: line })); return; }
          var p = h('p', { class: 'eq' });
          line.split(/(\{\d\})/).forEach(function (part) { var m = /^\{(\d)\}$/.exec(part); p.appendChild(m ? ins[+m[1]] : h('span', { rich: part })); });
          el.appendChild(p);
        });
      }
      w = { el: el, incomplete: 'Fülle erst alle Felder aus.', focus: function () { ins[0].focus(); },
        value: function () { var v = ins.map(function (x) { return x.value.trim(); }); return v.some(function (x) { return x === ''; }) ? undefined : v; },
        lock: function (r) {
          ins.forEach(function (x, k) {
            x.readOnly = true; var bad = r.wrongAt.indexOf(k) >= 0; x.classList.add(bad ? 'wrong' : 'right');
            if (bad) x.parentNode.insertBefore(h('span', { class: 'fix', text: '→ ' + U.fmt(q.a[k]) }), x.nextSibling);
          });
        } };
      return w;
    }
    if (t === 'schrift') {
      var top = String(q.s.top), cols = 5, g = h('div', { class: 'schrift' }), res = [], car = [];
      ['', 'T', 'H', 'Z', 'E', ''].forEach(function (c) { g.appendChild(h('span', { class: 'sc head', text: c })); });
      for (var c = 0; c < cols; c++) { var d = top[c - (cols - top.length)]; g.appendChild(h('span', { class: 'sc top', text: d == null ? '' : d })); }
      g.appendChild(h('span', { class: 'sc top op', text: '· ' + q.s.m }));
      for (c = 0; c < cols; c++) { var ci = numInput('cin', 'Merkzahl'); ci.maxLength = 1; car.push(ci); g.appendChild(h('span', { class: 'sc carry' }, [c ? ci : h('span')])); }
      g.appendChild(h('span', { class: 'sc carry lbl', text: 'merke' }));
      for (c = 0; c < cols; c++) { var ri = numInput('din', 'Ziffer'); ri.maxLength = 1; ri.setAttribute('data-c', c); res.push(ri); g.appendChild(h('span', { class: 'sc res' }, [ri])); }
      g.appendChild(h('span', { class: 'sc res lbl', text: '' }));
      // typing a digit jumps one box to the left (schriftlich rechnet man von rechts nach links)
      res.forEach(function (x, k) {
        x.addEventListener('input', function () { x.value = x.value.replace(/\D/g, '').slice(-1); if (x.value && k > 0) res[k - 1].focus(); });
        x.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); w.onEnter && w.onEnter(); }
          if (e.key === 'Backspace' && !x.value && k < cols - 1) { e.preventDefault(); res[k + 1].focus(); res[k + 1].value = ''; }
        });
      });
      car.forEach(function (x) { x.addEventListener('input', function () { x.value = x.value.replace(/\D/g, '').slice(-1); }); });
      w = { el: h('div', { class: 'schrift-wrap' }, [g, h('p', { class: 'hint', text: 'Fang rechts bei den Einern an. Merkzahlen kannst du oben klein eintragen (freiwillig).' })]),
        incomplete: 'Schreib erst dein Ergebnis in die Kästchen.', focus: function () { res[cols - 1].focus(); },
        value: function () {
          var d = res.map(function (x) { return x.value; }), first = d.findIndex(function (x) { return x !== ''; });
          if (first < 0 || d.slice(first).some(function (x) { return x === ''; })) return undefined;   // a gap → not finished
          return d.slice(first).join('');
        },
        lock: function (r) {
          var want = String(q.a), pad = cols - want.length;
          res.forEach(function (x, k) {
            x.readOnly = true; var exp = k >= pad ? want[k - pad] : '';
            if (x.value === exp) { if (exp) x.classList.add('right'); } else x.classList.add('wrong');
          });
          car.forEach(function (x) { x.readOnly = true; });
        } };
      return w;
    }
    if (t === 'mirror') {
      var on = {}, gset = {}, cellsEl = {};
      q.given.forEach(function (k) { gset[k] = 1; });
      var grid = h('div', { class: 'mgrid', style: 'grid-template-columns: repeat(' + q.w + ', 1fr); aspect-ratio: ' + q.w + ' / ' + q.h });
      for (var r = 0; r < q.h; r++) for (var cc = 0; cc < q.w; cc++) {
        (function (k) {
          var b = h('button', { class: 'mc' + (gset[k] ? ' given' : ''), type: 'button', 'data-cell': k, 'aria-label': 'Kästchen ' + k, 'aria-pressed': 'false', onclick: function () {
            if (gset[k] || b.disabled) return;
            if (on[k]) delete on[k]; else on[k] = 1;
            b.setAttribute('aria-pressed', on[k] ? 'true' : 'false');
          } });
          if (gset[k]) b.disabled = true;
          cellsEl[k] = b; grid.appendChild(b);
        })(r + ',' + cc);
      }
      var ax = '';
      q.axes.forEach(function (a) {
        var p = a === 'v' ? [q.w / 2, -0.3, q.w / 2, q.h + 0.3] : a === 'h' ? [-0.3, q.h / 2, q.w + 0.3, q.h / 2] : a === 'd' ? [0, 0, q.w, q.h] : [q.w, 0, 0, q.h];
        ax += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p[2] + '" y2="' + p[3] + '" stroke="#C8402C" stroke-width="0.12" stroke-linecap="round"/>';
      });
      var overlay = h('div', { class: 'maxis', html: '<svg viewBox="0 0 ' + q.w + ' ' + q.h + '" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' + ax + '</svg>' });
      var wrap = h('div', { class: 'mwrap' }, [grid, overlay]);
      return { el: h('div', {}, [wrap, h('button', { class: 'rb-link small', type: 'button', text: '↺ alles löschen', onclick: function () { Object.keys(on).forEach(function (k) { delete on[k]; cellsEl[k].setAttribute('aria-pressed', 'false'); }); } })]),
        incomplete: 'Tippe erst Kästchen an.',
        value: function () { var k = Object.keys(on); return k.length ? k : undefined; },
        lock: function () {
          Object.keys(cellsEl).forEach(function (k) {
            var b = cellsEl[k]; b.disabled = true;
            var want = q.a.indexOf(k) >= 0;
            if (want && on[k]) b.classList.add('right'); else if (want) b.classList.add('missed'); else if (on[k]) b.classList.add('wrong');
          });
        } };
    }
    return { el: h('p', { text: '?' }), value: function () { return undefined; }, lock: function () {} };
  }

  // ---------------------------------------------------------------- router
  function render() {
    var r = (location.hash || '').replace(/^#\/?/, '');
    if (/^thema\//.test(r)) return lesson(r.slice(6));
    home();
  }
  window.addEventListener('hashchange', render);
  render();
  root.MBApp = { home: home, run: run, store: store };
})(typeof window !== 'undefined' ? window : globalThis);
