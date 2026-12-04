"""End-to-end test of Deutsch-Bobins (Sachtexte & Diagramme) inside Robin's Bobins.

    python3 tests/deutsch_e2e.py [screenshot-dir]

Lukas gets the app once → every question of every type answered right AND wrong through the real UI,
with the ✓/✗ verdict checked right after each answer (practice and test) → wrong ones come back once
→ coins land in the platform → lessons, texts, figures → phone layout. Fails on any page error.
"""
import http.server, threading, functools, os, sys, json
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'tests', 'shots')
os.makedirs(OUT, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8769), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:8769/'
GATE_HASH = 'c623d5d8fdd2353ef1861b66169370d4a168aeb62f94cf63e08da88cddb06639'
UNLOCK = "try { localStorage.setItem('rb:gate', '%s'); } catch (e) {}" % GATE_HASH

errors, ok = [], []
def check(name, cond, info=''):
    (ok if cond else errors).append(name + ('' if cond else f'  → {info}'))

def cur(pg):
    return pg.evaluate("() => window.__dbQ ? JSON.parse(JSON.stringify(window.__dbQ)) : null")

def answer(pg, q, right=True):
    t = q['t']
    if t == 'choice':
        k = q['a'] if right else (q['a'] + 1) % len(q['o'])
        pg.click(f'.opt[data-k="{k}"]')
    elif t == 'multi':
        ks = q['a'] if right else [x for x in range(len(q['o'])) if x not in q['a']][:1]
        for k in ks: pg.click(f'.opt[data-k="{k}"]')
    elif t == 'order':
        items = q['items'] if right else list(reversed(q['items']))
        for it in items: pg.locator('.chips .chip', has_text=it).first.click()
    elif t in ('match', 'gap'):
        n = len(q['right'] if t == 'match' else q['bank'])
        for k, a in enumerate(q['a']):
            v = a if right or k else (a + 1) % n
            if not right and k == 0 and v in q['a']:
                v = next(x for x in range(n) if x != a)
            pg.locator('.pick').nth(k).select_option(str(v))
    elif t == 'mark':
        words = q['keys'] if right else ['die', 'und']
        for w in words:
            pg.evaluate("""w => { const b = [...document.querySelectorAll('.wd')].find(x => x._core === w && x.getAttribute('aria-pressed') !== 'true'); if (b) b.click(); }""", w)
    else:
        pg.fill('.answer', q['a'][0] if right else 'Banane')
    pg.click('.task .check'); pg.wait_for_timeout(60)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1200, 'height': 900})
    ctx.add_init_script(UNLOCK)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'Failed to load resource' not in m.text and errors.append('console: ' + m.text))
    pg.on('response', lambda r: r.status >= 400 and not any(x in r.url for x in ['/europa-trainer/', '/bruch-bobins/', '/musik-bobins/', '/english-bobins/', '/biologie-bobins/']) and errors.append('HTTP %d %s' % (r.status, r.url)))

    # ---------- platform: Lukas gets the app ----------
    pg.goto(URL + 'index.html'); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(300)
    pg.click('.kid[data-child=lukas]'); pg.wait_for_timeout(250)
    check('Deutsch card on Lukas home', pg.locator('.app-card[data-app=deutsch]').count() == 1)
    check('card line', 'Sachtexte' in pg.inner_text('.app-card[data-app=deutsch]'), pg.inner_text('.app-card[data-app=deutsch]'))
    pg.click('.app-card[data-app=deutsch]'); pg.wait_for_timeout(300)
    check('app opens with child', 'apps/deutsch/index.html?child=lukas' in pg.url, pg.url)
    check('home: greeting, two texts, 8 topics', 'Hallo Lukas' in pg.inner_text('main') and pg.locator('.text-card').count() == 2 and pg.locator('.topic').count() == 8)
    pg.screenshot(path=f'{OUT}/de-0-home.png', full_page=True)

    # ---------- every question, through the real UI: first wrong, then right (topic rounds) ----------
    all_q = pg.evaluate("DB.questions.map(q => q.id)")
    seen_types, verdicts = set(), 0
    topics = pg.evaluate("DB.topics.map(t => t.id)")
    for t in topics:
        ids = pg.evaluate("t => DB.questions.filter(q => q.topic === t).map(q => q.id)", t)
        # run all of this topic's questions in a practice round
        pg.evaluate("t => DBApp.run(DB.questions.filter(q => q.topic === t), { mode: 'thema', title: t })", t)
        pg.wait_for_selector('.task')
        asked, k = {}, 0
        while pg.locator('.task').count() and k < 80:
            q = cur(pg); k += 1
            first = q['id'] not in asked
            asked[q['id']] = asked.get(q['id'], 0) + 1
            right = not first or (k % 3 != 1)       # every third first answer is wrong → comes back once
            answer(pg, q, right)
            v = pg.locator('.verdict')
            check(f'{q["id"]}: verdict right after answering', v.count() == 1, q['id'])
            if v.count():
                txt = v.inner_text(); verdicts += 1
                check(f'{q["id"]}: verdict matches ({ "right" if right else "wrong" })', ('Richtig!' in txt) if right else ('falsch' in txt and 'Richtig ist' in txt), txt[:160])
                if q['t'] not in seen_types and not right:
                    pg.screenshot(path=f'{OUT}/de-1-wrong-{q["t"]}.png', full_page=True)
                if q['t'] not in seen_types and right:
                    seen_types.add(q['t'])
            pg.click('.task .check'); pg.wait_for_timeout(40)
        check(f'topic {t}: all questions asked', set(ids) <= set(asked), set(ids) - set(asked))
        check(f'topic {t}: wrong ones came back', all(asked[i] <= 2 for i in asked) and any(asked[i] == 2 for i in asked), asked)
        check(f'topic {t}: end screen', pg.locator('.end .score').count() == 1)
    check('all 7 question types answered right through the UI', seen_types >= {'choice', 'multi', 'order', 'match', 'gap', 'mark', 'input'}, seen_types)
    check('verdicts shown', verdicts >= len(all_q), verdicts)

    # ---------- spelling-tolerant input ----------
    pg.evaluate("DBApp.run([DB.questions.find(q => q.id === 'g05')], { mode: 'thema', title: 'x' })"); pg.wait_for_selector('.task')
    pg.fill('.answer', 'Straus'); pg.press('.answer', 'Enter'); pg.wait_for_timeout(60)
    check('Straus counts, spelling shown', 'Richtig' in pg.inner_text('.verdict') and 'Strauss' in pg.inner_text('.verdict'), pg.inner_text('.verdict'))

    # ---------- coins went into the platform ----------
    bal = pg.evaluate("RB.coins.balance('lukas')")
    check('coins in the platform balance', bal > 20, bal)
    acts = pg.evaluate("JSON.parse(localStorage.getItem('rb:child:lukas')).activities.filter(a => a.app === 'deutsch').length")
    check('activities recorded', acts >= 8, acts)

    # ---------- test round: no tips, verdict after each, result list, Fehler noch einmal ----------
    pg.goto(URL + 'apps/deutsch/index.html?child=lukas'); pg.wait_for_selector('.big-btn')
    pg.click('.big-btn[data-go=test]'); pg.wait_for_selector('.task')
    n = 0
    while pg.locator('.task').count() and n < 30:
        q = cur(pg); n += 1
        check('test: no tip button', pg.locator('.task .rb-btn-soft').count() == 0)
        answer(pg, q, n > 2)
        txt = pg.inner_text('.verdict')
        check('test: verdict after each answer', ('Richtig!' in txt) if n > 2 else ('falsch' in txt), txt[:100])
        if n == 1: pg.screenshot(path=f'{OUT}/de-2-test-verdict.png', full_page=True)
        pg.click('.task .check'); pg.wait_for_timeout(40)
    check('test: 14 tasks, no repeats', n == 14, n)
    check('test result 12 of 14', '12 von 14' in pg.inner_text('.end'), pg.inner_text('.end')[:200])
    pg.screenshot(path=f'{OUT}/de-3-test-end.png', full_page=True)
    pg.click('text=Fehler noch einmal'); pg.wait_for_selector('.task')
    check('Fehler noch einmal: 2 tasks', pg.inner_text('.run-count') == '1 / 2', pg.inner_text('.run-count'))

    # ---------- lessons, texts, figures ----------
    for t in topics:
        pg.goto(URL + f'apps/deutsch/index.html?child=lukas#thema/{t}'); pg.wait_for_timeout(120)
        check(f'lesson {t} renders', pg.locator('.lcard').count() >= 1)
    pg.goto(URL + 'apps/deutsch/index.html?child=lukas#thema/grafik'); pg.wait_for_timeout(150)
    check('bridge figure with measures', '1980 m' in pg.inner_html('.fig svg') and '1280 m' in pg.inner_html('.fig svg'))
    pg.screenshot(path=f'{OUT}/de-4-lesson-grafik.png', full_page=True)
    pg.goto(URL + 'apps/deutsch/index.html?child=lukas#thema/diagramm'); pg.wait_for_timeout(150)
    check('two charts', pg.locator('.fig.chart').count() == 2)
    pg.screenshot(path=f'{OUT}/de-5-lesson-diagramm.png', full_page=True)
    pg.goto(URL + 'apps/deutsch/index.html?child=lukas#text/gg'); pg.wait_for_timeout(150)
    check('Golden Gate text: 4 Abschnitte', pg.locator('.part').count() == 4)
    pg.screenshot(path=f'{OUT}/de-6-text.png', full_page=True)

    # ---------- phone ----------
    ph = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True); ph.add_init_script(UNLOCK)
    pp = ph.new_page(); pp.on('pageerror', lambda e: errors.append('phone pageerror: ' + str(e)))
    pp.goto(URL + 'apps/deutsch/index.html?child=lukas'); pp.wait_for_selector('.big-btn')
    check('phone: no horizontal scroll', pp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"))
    pp.screenshot(path=f'{OUT}/de-7-phone-home.png', full_page=True)
    pp.evaluate("DBApp.run([DB.questions.find(q => q.id === 'l01')], { mode: 'thema', title: 'x' })"); pp.wait_for_selector('.task')
    check('phone: match fits', pp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"))
    q = cur(pp); answer(pp, q, False)
    pp.screenshot(path=f'{OUT}/de-8-phone-match.png', full_page=True)
    b.close()

srv.shutdown()
for e in errors: print('  FAIL', e)
print(f'deutsch e2e: {len(ok)} passed, {len(errors)} failed')
sys.exit(1 if errors else 0)
