# Mathe-Bobins (Mathe, Klasse 4)

Robin's Bobins app for Alex, built 14 Dec 2026 from his Mathebuch pages (photos 12.12.2026).
Open `apps/mathe/index.html?child=alex` (or Alex's card on the Robin's Bobins home). Registry id `mathe`,
storage `rb-mathe:<child>`, card line `RBMathe` (`js/rb-bridge.js`).

| Thema | Buch | Skills |
|---|---|---|
| ✖️ Mal mit Nullen | S. 54 | 4 · 7 H = 28 H = 2800 · Nullen zählen (incl. the 80 · 50 = 4000 trap) · Aufgaben zu 18 000 finden |
| ➗ Geteilt mit Nullen | S. 55 | 24 H : 3 H, 45 000 : 500 · Umkehraufgabe (choose / richtig-falsch prüfen) · Zahlenrätsel (rückwärts rechnen) |
| ✏️ Halbschriftlich | Justus & Jette | Malkreuz · Zerlegen in vier Teile · ZE · ZE · Entdeckerpäckchen (52·25, 53·26 …) |
| 🧮 Schriftlich | T H Z E | four-digit · one-digit in digit boxes (right to left, optional Merkzahlen) · „Schreibe …, merke …“ · warum von rechts |
| 📐 Senkrecht & parallel | S. 48–49 | which lines are senkrecht/parallel · Geodreieck & Rechteck facts · Quadrat/Raute/Drachen from two Strecken |
| 🦋 Spiegeln | Achsensymmetrie | tap the mirror image: senkrechte/waagerechte, schräge, doppelte Achse · symmetric or not · facts |
| 🟩 Umfang & Fläche | S. 50–51 | Streichholz-Figuren (Umfang/EQ) · Beet a × b · 12 m² Beete / 16 Zaunteile · richtig oder falsch |

All tasks are generated (our own numbers) or our own wording; nothing copied from the book.

**Behaviour:** verdict ✓/✗ + why **after every answer**, also in „Test üben“ (16 tasks over all 7 topics, no tips).
After a mistake a *similar* task (same skill, new numbers) comes later in the round. Typical mistakes get a
friendly note: a missing/extra zero, the 8 · 5 = 40 zero, forgotten Merkzahlen, only two of four Malkreuz parts,
Umfang/Fläche swapped. Heute üben = 10 tasks from the 10 weakest skills. Coins: 1 per right first answer
(max 40/day), +3 per round (≥ 8 tasks), +5 per test. One activity per round.

**Files:** `data/content.js` (topics, lessons, fixed questions) · `js/gens.js` (25 skill generators) ·
`js/figs.js` (SVG pictures) · `js/logic.js` (checking, progress, rounds) · `js/app.js` (screens, widgets).

**Tests:** `node tests/mathe_logic.test.js` (~290k checks: every generator × 600 seeds),
`python3 tests/mathe_e2e.py <shots>` (219, real UI). Adding material: a new generator in `gens.js` + its id in a
topic's `skills` and in `MB.skillNames`; new files into the root `sw.js` FILES; bump sw VERSION.
