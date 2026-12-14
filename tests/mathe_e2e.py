"""End-to-end test of Mathe-Bobins (Alex, Klasse 4) inside Robin's Bobins.

    python3 tests/mathe_e2e.py [screenshot-dir]

Alex gets the app once → every skill of every topic answered right AND wrong through the real UI
(Malkreuz, Schreibe/merke, schriftlich digit boxes, mirror grid, choice, multi, number) with the ✓/✗ verdict
checked right after each answer → a similar task comes back after a mistake → coins land in the platform →
test round (no tips, verdict after each) → lessons → phone layout. Fails on any page error.
"""
import http.server, threading, functools, os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'tests', 'shots')
os.makedirs(OUT, exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8771), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:8771/'
GATE_HASH = 'c623d5d8fdd2353ef1861b66169370d4a168aeb62f94cf63e08da88cddb06639'
UNLOCK = "try { localStorage.setItem('rb:gate', '%s'); } catch (e) {}" % GATE_HASH
APPURL = URL + 'apps/mathe/index.html?child=alex'

errors, ok = [], []
def check(name, cond, info=''):
    (ok if cond else errors).append(name + ('' if cond else f'  → {info}'))

def cur(pg):
    return pg.evaluate("() => window.__mQ ? JSON.parse(JSON.stringify(window.__mQ)) : null")

def answer(pg, q, right=True):
    pg.wait_for_timeout(90)          # let the autofocus (60 ms) happen first, like a real child
    t = q['t']
    if t == 'choice':
        k = q['a'] if right else (q['a'] + 1) % len(q['o'])
        pg.click(f'.opt[data-k="{k}"]')
    elif t == 'multi':
        ks = q['a'] if right else [x for x in range(len(q['o'])) if x not in q['a']][:1]
        for k in ks: pg.click(f'.opt[data-k="{k}"]')
    elif t == 'num':
        pg.fill('.answer', str(q['a'] if right else q['a'] + 1))
    elif t == 'fields':
        for k, a in enumerate(q['a']):
            pg.locator(f'.fin[data-k="{k}"]').fill(str(a if right or k else a + 1))
    elif t == 'schrift':
        s = str(q['a'] if right else q['a'] + 1)
        pad = 5 - len(s)
        for k in range(4, -1, -1):        # right to left, like in the book
            if k >= pad: pg.locator(f'.din[data-c="{k}"]').fill(s[k - pad])
    elif t == 'mirror':
        cells = q['a'] if right else q['a'][1:] or ['0,0']
        for c in cells: pg.click(f'.mc[data-cell="{c}"]')
    pg.click('.task .check'); pg.wait_for_timeout(50)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1200, 'height': 900})
    ctx.add_init_script(UNLOCK)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'Failed to load resource' not in m.text and errors.append('console: ' + m.text))
    pg.on('response', lambda r: r.status >= 400 and not any(x in r.url for x in ['/europa-trainer/', '/bruch-bobins/', '/musik-bobins/', '/english-bobins/', '/biologie-bobins/']) and errors.append('HTTP %d %s' % (r.status, r.url)))

    # ---------- platform: Alex gets the app, Lukas does not ----------
    pg.goto(URL + 'index.html'); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(300)
    pg.click('.kid[data-child=lukas]'); pg.wait_for_timeout(250)
    check('no Mathe card for Lukas', pg.locator('.app-card[data-app=mathe]').count() == 0)
    pg.goto(URL + 'index.html'); pg.wait_for_timeout(250)
    if pg.locator('.kid[data-child=alex]').count() == 0:
        pg.evaluate("localStorage.removeItem('rb:current')"); pg.reload(); pg.wait_for_timeout(250)
    pg.click('.kid[data-child=alex]'); pg.wait_for_timeout(250)
    check('Mathe card on Alex home', pg.locator('.app-card[data-app=mathe]').count() == 1)
    check('Geo card still there', pg.locator('.app-card[data-app=geo]').count() == 1)
    check('card line', 'Malnehmen' in pg.inner_text('.app-card[data-app=mathe]'), pg.inner_text('.app-card[data-app=mathe]'))
    pg.screenshot(path=f'{OUT}/ma-0-alex-home.png', full_page=True)
    pg.click('.app-card[data-app=mathe]'); pg.wait_for_timeout(300)
    check('app opens with child', 'apps/mathe/index.html?child=alex' in pg.url, pg.url)
    check('home: greeting + 7 topics', 'Hallo Alex' in pg.inner_text('main') and pg.locator('.topic').count() == 7)
    pg.screenshot(path=f'{OUT}/ma-1-home.png', full_page=True)

    # ---------- every topic through the real UI ----------
    topics = pg.evaluate("MB.topics.map(t => t.id)")
    seen, verdicts, skills_done, shot = set(), 0, set(), set()
    for t in topics:
        pg.goto(APPURL + '#thema/' + t); pg.wait_for_selector('.lcard')
        pg.click('[data-go=thema]'); pg.wait_for_selector('.task')
        k, wrongs, agains = 0, 0, 0
        while pg.locator('.task').count() and k < 30:
            q = cur(pg); k += 1
            right = q.get('again') or (k % 3 != 2)
            if q.get('again'): agains += 1
            if not right: wrongs += 1
            answer(pg, q, right)
            v = pg.locator('.verdict')
            check(f'{q["id"]}: verdict right after answering', v.count() == 1, (q['id'], q['a'], pg.inner_text('.fb'), pg.evaluate("[...document.querySelectorAll('.fin')].map(x => x.value)")))
            if v.count():
                txt = v.inner_text(); verdicts += 1
                good = txt.startswith('✓') if right else ('falsch' in txt)
                check(f'{q["skill"]}: verdict {"right" if right else "wrong"}', good, (q['id'], txt[:200]))
                if right: skills_done.add(q['skill']); seen.add(q['t'] + ':' + q.get('layout', ''))
                key = q['t'] + q.get('layout', '') + ('R' if right else 'W')
                if key not in shot:
                    shot.add(key); pg.screenshot(path=f'{OUT}/ma-2-{q["skill"]}-{"right" if right else "wrong"}.png', full_page=True)
            pg.click('.task .check'); pg.wait_for_timeout(40)
        check(f'topic {t}: end screen', pg.locator('.end .score').count() == 1)
        check(f'topic {t}: similar task after each mistake', agains == wrongs, (agains, wrongs))
    allsk = pg.evaluate("MB.logic.allSkills()")
    check('every skill answered right through the UI', set(allsk) <= skills_done, set(allsk) - skills_done)
    check('all widget kinds', seen >= {'choice:', 'multi:', 'num:', 'fields:line', 'fields:kreuz', 'schrift:', 'mirror:'}, seen)

    # ---------- typical-mistake notes ----------
    pg.evaluate("MBApp.run([Object.assign(MB.make('m_zehner', MB.util.rng(11)))], { mode: 'thema', title: 'x' })"); pg.wait_for_selector('.task')
    q = cur(pg); pg.fill('.answer', str(q['a'] // 10)); pg.press('.answer', 'Enter'); pg.wait_for_timeout(60)
    check('missing zero is explained', 'Null' in pg.inner_text('.verdict'), pg.inner_text('.verdict'))
    pg.evaluate("""MBApp.run([(() => { for (let i = 1; ; i++) { const q = MB.make('s_rechnen', MB.util.rng(i)); if (q.diag.length) return q; } })()], { mode: 'thema', title: 'x' })"""); pg.wait_for_selector('.task')
    q = cur(pg); s = str(q['diag'][0][1]); pad = 5 - len(s)
    for k in range(4, -1, -1):
        if k >= pad: pg.locator(f'.din[data-c="{k}"]').fill(s[k - pad])
    pg.click('.task .check'); pg.wait_for_timeout(60)
    check('forgotten Merkzahl is explained', 'Merkzahl' in pg.inner_text('.verdict'), pg.inner_text('.verdict'))
    pg.screenshot(path=f'{OUT}/ma-3-merkzahl.png', full_page=True)
    # schriftlich: typing jumps left
    pg.evaluate("MBApp.run([MB.make('s_rechnen', MB.util.rng(4))], { mode: 'thema', title: 'x' })"); pg.wait_for_selector('.task')
    pg.wait_for_timeout(120); pg.keyboard.type('6')
    check('schriftlich: focus starts at E and moves left', pg.evaluate("document.querySelector('.din[data-c=\"4\"]').value === '6' && document.activeElement.getAttribute('data-c') === '3'"))

    # ---------- coins + activities in the platform ----------
    bal = pg.evaluate("RB.coins.balance('alex')")
    check('coins in the platform balance', bal > 20, bal)
    acts = pg.evaluate("JSON.parse(localStorage.getItem('rb:child:alex')).activities.filter(a => a.app === 'mathe').length")
    check('activities recorded', acts >= 7, acts)

    # ---------- Heute üben ----------
    pg.goto(APPURL); pg.wait_for_selector('.big-btn')
    pg.click('.big-btn[data-go=heute]'); pg.wait_for_selector('.task')
    check('heute: 10 tasks', pg.inner_text('.run-count') == '1 / 10', pg.inner_text('.run-count'))
    check('heute: tip button', pg.locator('.task .rb-btn-soft').count() == 1)
    pg.click('.task .rb-btn-soft'); check('tip shown', pg.locator('.tipbox p').count() >= 1)

    # ---------- test round: no tips, verdict after each, no repeats ----------
    pg.goto(APPURL); pg.wait_for_selector('.big-btn')
    pg.click('.big-btn[data-go=test]'); pg.wait_for_selector('.task')
    n = 0
    while pg.locator('.task').count() and n < 30:
        q = cur(pg); n += 1
        check('test: no tip button', pg.locator('.task .rb-btn-soft').count() == 0)
        answer(pg, q, n > 3)
        txt = pg.inner_text('.verdict')
        check('test: verdict after each answer', txt.startswith('✓') if n > 3 else ('falsch' in txt), (q['id'], txt[:120]))
        if n == 1: pg.screenshot(path=f'{OUT}/ma-4-test-verdict.png', full_page=True)
        pg.click('.task .check'); pg.wait_for_timeout(40)
    check('test: 16 tasks, no repeats', n == 16, n)
    check('test result 13 of 16', '13 von 16' in pg.inner_text('.end'), pg.inner_text('.end')[:200])
    pg.screenshot(path=f'{OUT}/ma-5-test-end.png', full_page=True)
    pg.click('[data-go=fehler]'); pg.wait_for_selector('.task')
    check('Fehler üben: 3 similar tasks', pg.inner_text('.run-count') == '1 / 3', pg.inner_text('.run-count'))

    # ---------- lessons ----------
    for t in topics:
        pg.goto(APPURL + '#thema/' + t); pg.wait_for_timeout(120)
        check(f'lesson {t} renders', pg.locator('.lcard').count() >= 3)
        pg.screenshot(path=f'{OUT}/ma-6-lesson-{t}.png', full_page=True)
    pg.goto(APPURL); pg.wait_for_selector('.topic')
    check('progress bars moved', pg.evaluate("[...document.querySelectorAll('.bar-in')].some(b => parseFloat(b.style.width) > 0)"))

    # ---------- phone ----------
    ph = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True); ph.add_init_script(UNLOCK)
    pp = ph.new_page(); pp.on('pageerror', lambda e: errors.append('phone pageerror: ' + str(e)))
    pp.goto(APPURL); pp.wait_for_selector('.big-btn')
    check('phone: no horizontal scroll (home)', pp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"))
    pp.screenshot(path=f'{OUT}/ma-7-phone-home.png', full_page=True)
    for sk in ['h_kreuz', 's_rechnen', 'sp_doppelt', 'h_zerlegen', 'f_figur']:
        pp.evaluate(f"MBApp.run([MB.make('{sk}', MB.util.rng(3))], {{ mode: 'thema', title: 'x' }})"); pp.wait_for_selector('.task')
        check(f'phone: {sk} fits', pp.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), pp.evaluate("document.documentElement.scrollWidth"))
        q = cur(pp); answer(pp, q, False)
        pp.screenshot(path=f'{OUT}/ma-8-phone-{sk}.png', full_page=True)
    b.close()

srv.shutdown()
for e in errors: print('  FAIL', e)
print(f'mathe e2e: {len(ok)} passed, {len(errors)} failed')
sys.exit(1 if errors else 0)
