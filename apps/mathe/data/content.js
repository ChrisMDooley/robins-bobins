/*
 * content.js — Mathe-Bobins (Alex, Klasse 4): topics, lessons and the fixed questions.
 * Built from Alex's Mathebuch pages (photos 12.12.2026): S. 48–51 (Geodreieck, senkrecht/parallel,
 * Rechtecke, Umfang & Flächeninhalt), S. 54–55 (Mal und geteilt mit Stufenzahlen), Achsensymmetrie,
 * halbschriftliches (Justus/Jette) und schriftliches Multiplizieren. All tasks are our own.
 *
 * Adding a fixed question: append to MB.bank with { id, skill, t, q, o, a, why, tip? } — skill must be
 * one of the bank skills (g_wissen, s_warum, f_rf, sp_wissen). Generated tasks live in js/gens.js.
 */
(function (root) {
  'use strict';
  var MB = root.MB = root.MB || {};
  MB.ROUND_SIZE = 10;
  MB.TEST_SIZE = 16;

  // topic → skills (in teaching order). "short" is used in round titles.
  MB.topics = [
    { id: 'mal0', icon: '✖️', title: 'Mal mit Nullen', short: 'Mal mit Nullen', page: 'S. 54',
      skills: ['m_stufe', 'm_zehner', 'm_finde'] },
    { id: 'geteilt0', icon: '➗', title: 'Geteilt mit Nullen', short: 'Geteilt', page: 'S. 55',
      skills: ['d_stufe', 'd_umkehr', 'd_raetsel'] },
    { id: 'halb', icon: '✏️', title: 'Halbschriftlich malnehmen', short: 'Halbschriftlich', page: 'Justus & Jette',
      skills: ['h_kreuz', 'h_zerlegen', 'h_direkt', 'h_muster'] },
    { id: 'schrift', icon: '🧮', title: 'Schriftlich malnehmen', short: 'Schriftlich', page: 'T H Z E',
      skills: ['s_rechnen', 's_schritt', 's_warum'] },
    { id: 'linien', icon: '📐', title: 'Senkrecht & parallel', short: 'Senkrecht & parallel', page: 'S. 48–49',
      skills: ['g_lage', 'g_wissen', 'g_form'] },
    { id: 'spiegel', icon: '🦋', title: 'Spiegeln', short: 'Spiegeln', page: 'Achsensymmetrie',
      skills: ['sp_gerade', 'sp_schraeg', 'sp_doppelt', 'sp_pruefen', 'sp_wissen'] },
    { id: 'flaeche', icon: '🟩', title: 'Umfang & Fläche', short: 'Umfang & Fläche', page: 'S. 50–51',
      skills: ['f_figur', 'f_rechteck', 'f_beet', 'f_rf'] }
  ];
  MB.skillNames = {
    m_stufe: 'Einmaleins mit H und T', m_zehner: 'Nullen zählen', m_finde: 'Aufgaben zum Ergebnis finden',
    d_stufe: 'Teilen mit Nullen', d_umkehr: 'Umkehraufgabe', d_raetsel: 'Zahlenrätsel',
    h_kreuz: 'Malkreuz', h_zerlegen: 'Zerlegen wie Jette', h_direkt: 'Zweistellig mal zweistellig', h_muster: 'Entdeckerpäckchen',
    s_rechnen: 'Schriftlich rechnen', s_schritt: 'Schreibe … merke …', s_warum: 'Warum von rechts?',
    g_lage: 'Senkrecht oder parallel?', g_wissen: 'Geodreieck & rechter Winkel', g_form: 'Welche Form entsteht?',
    sp_gerade: 'An gerader Achse spiegeln', sp_schraeg: 'An schräger Achse spiegeln', sp_doppelt: 'Doppelt spiegeln', sp_pruefen: 'Symmetrisch?', sp_wissen: 'Was ist Achsensymmetrie?',
    f_figur: 'Streichholz-Figuren', f_rechteck: 'Rechteck: Fläche und Umfang', f_beet: 'Beete planen', f_rf: 'Richtig oder falsch?'
  };

  // ---------------------------------------------------------------- lessons
  // l: lines (**fett**), ex: worked example as [left, right] rows, demo: a live picture (see app.js)
  MB.lessons = {
    mal0: [
      { h: 'Einmaleins mit Hundertern und Tausendern', l: ['**4 · 7 H** ist wie 4 · 7 = 28 – nur sind es Hunderter: **28 H = 2800**.', 'Genauso: 5 · 9 T = 45 T = **45 000**.'],
        ex: [['4 · 7 = 28', 'Einmaleins'], ['4 · 7 H = 28 H', 'Hunderter'], ['4 · 700 = 2800', 'zwei Nullen dran']] },
      { h: 'Nullen zählen', l: ['Bei **50 · 900** rechnest du erst **5 · 9 = 45**.', 'Dann zählst du die Nullen: 50 hat eine, 900 hat zwei → **drei Nullen**: **45 000**.', 'So schreibt es das Buch: 50 · 900 = 5 · 9 · 1000 = 45 000.'] },
      { h: '⚠️ Die Nullen-Falle', l: ['Bei **80 · 50** ist 8 · 5 = **40** – das hat **schon eine Null**!', 'Dazu kommen die zwei Nullen von 80 und 50: **4000** (drei Nullen).', 'Darum: erst das Einmaleins ganz hinschreiben, dann die Nullen anhängen.'] }
    ],
    geteilt0: [
      { h: 'Teilen mit Hundertern und Tausendern', l: ['**24 H : 3 H** – wie oft passen 3 Hunderter in 24 Hunderter? **8-mal**.', 'Also ist auch **2400 : 300 = 8**.', 'Aber **2400 : 3 = 800** – da teilst du durch eine einfache Zahl, die Hunderter bleiben.'] },
      { h: 'Nullen beim Teilen', l: ['**45 000 : 50**: Denke 45 : 5 = 9. Von den drei Nullen geht **eine** weg (die von 50) → **900**.', '45 000 : 500 = **90**, 45 000 : 5000 = **9**.'] },
      { h: 'Die Umkehraufgabe – dein Kontroll-Trick', l: ['Zu jeder Geteilt-Aufgabe gibt es eine Mal-Aufgabe:', '**4200 : 700 = 6** → Probe: **6 · 700 = 4200** ✓', 'Kommt bei der Probe die Zahl vom Anfang heraus, hast du richtig gerechnet.'] },
      { h: 'Zahlenrätsel: rückwärts rechnen', l: ['„Ich multipliziere meine Zahl mit 8000 und subtrahiere 2000. Dann erhalte ich 30 000.“', 'Rückwärts: 30 000 **+** 2000 = 32 000. 32 000 **:** 8000 = **4**.', 'Probe: 4 · 8000 − 2000 = 30 000 ✓'] }
    ],
    halb: [
      { h: 'Justus rechnet mit dem Malkreuz', l: ['**58 · 12**: Zerlege 58 = 50 + 8 und 12 = 10 + 2. Jedes Kästchen ist Zahl links mal Zahl oben. Zum Schluss alles addieren.'], demo: 'kreuz' },
      { h: 'Jette zerlegt beide Zahlen', l: ['**47 · 12**'], ex: [['40 · 10 = 400', ''], ['40 · 2 = 80', ''], ['7 · 10 = 70', ''], ['7 · 2 = 14', ''], ['47 · 12 = 564', '400 + 80 + 70 + 14']] },
      { h: '⚠️ Nicht vergessen', l: ['Es sind immer **vier** Teile! Wer nur 40 · 10 und 7 · 2 rechnet, vergisst 40 · 2 und 7 · 10.'] },
      { h: 'Entdeckerpäckchen', l: ['52 · 25, 53 · 26, 54 · 27 … – beide Zahlen werden jedes Mal um 1 größer.', 'Die Ergebnisse wachsen um 78, dann 80, dann 82 … **jedes Mal um 2 mehr**. So findest du die nächsten Aufgaben ohne zu rechnen.'] }
    ],
    schrift: [
      { h: 'Schriftlich multiplizieren', l: ['Schreib die Zahl in die Stellentafel **T H Z E**. Du fängst **rechts bei den Einern** an.'], demo: 'schrift' },
      { h: 'Schreibe … merke …', l: ['1728 · 2:', '**E:** 2 · 8 E = 16 E = 1 Z 6 E → schreibe **6**, merke **1**.', '**Z:** 2 · 2 Z = 4 Z, + 1 Z gemerkt = 5 Z → schreibe **5**.', '**H:** 2 · 7 H = 14 H = 1 T 4 H → schreibe **4**, merke **1**.', '**T:** 2 · 1 T = 2 T, + 1 T gemerkt = 3 T → schreibe **3**.', 'Ergebnis: **3456**.'] },
      { h: 'Warum von rechts?', l: ['Bei den Einern kann ein **Übertrag** entstehen (16 E = 1 Z 6 E). Den brauchst du bei den Zehnern.', 'Würdest du bei den Tausendern anfangen, müsstest du später schon geschriebene Ziffern wieder ändern.'] }
    ],
    linien: [
      { h: 'Senkrecht zueinander', l: ['Gerade Linien, die **senkrecht** zueinander verlaufen, bilden einen **rechten Winkel** (Zeichen: ⦜ mit Punkt).', 'Mit dem Geodreieck prüfst du: Die Mittellinie liegt auf der einen Linie – die andere läuft genau an der langen Kante entlang.'], demo: 'senk' },
      { h: 'Parallel zueinander', l: ['Gerade Linien, die **überall den gleichen Abstand** haben, sind **parallel**. Sie treffen sich nie.', 'Mit dem Geodreieck prüfst du es mit den **Hilfslinien**: Sie liegen auf beiden Linien genau gleich.'], demo: 'par' },
      { h: 'Rechtecke und Quadrate', l: ['Ein **Rechteck** hat vier rechte Winkel. Gegenüberliegende Seiten sind **gleich lang** und **parallel**.', 'Ein **Quadrat** ist ein Rechteck, bei dem **alle vier Seiten** gleich lang sind.'] },
      { h: 'Zwei Strecken – welche Form?', l: ['Zwei senkrechte Strecken, die sich **halbieren**, gleich lang → **Quadrat**.', 'Verschieden lang, beide halbiert → **Raute**.', 'Nur eine wird halbiert → **Drachenviereck**.'] }
    ],
    spiegel: [
      { h: 'Was heißt spiegeln?', l: ['Eine Figur ist **achsensymmetrisch**, wenn du sie an einer Linie (der **Symmetrieachse**) falten kannst und beide Hälften genau aufeinander passen.', 'Jedes Kästchen hat auf der anderen Seite einen Partner, **genauso weit von der Achse entfernt**.'], demo: 'mirror' },
      { h: 'Schräge Achse', l: ['Auch an einer schrägen Achse (von Ecke zu Ecke) kannst du spiegeln. Tipp: Dreh das Heft, bis die Achse gerade vor dir liegt.'] },
      { h: 'Doppelt spiegeln', l: ['Mit **zwei** Achsen spiegelst du erst an der einen, dann **alles** an der anderen. Am Ende steht die Figur viermal da.', 'Mit einem kleinen Spiegel kannst du prüfen: Stell ihn auf eine Achse – du siehst wieder das ganze Bild.'] }
    ],
    flaeche: [
      { h: 'Umfang und Flächeninhalt', l: ['Der **Umfang** gibt an, wie lang der **Rand** einer Figur ist – bei Streichholz-Figuren: wie viele Hölzchen rundherum liegen.', 'Der **Flächeninhalt** gibt an, **wie groß die Fläche** innen ist – wie viele **Einheitsquadrate (EQ)** hineinpassen.'], demo: 'matches' },
      { h: 'Gleicher Umfang – andere Fläche', l: ['Mit 16 Zaunteilen kannst du ein Beet 7 m × 1 m (7 m²) bauen – oder 4 m × 4 m (16 m²)!', 'Gleicher Umfang heißt **nicht** gleiche Fläche. Am meisten Fläche bekommst du mit einem **Quadrat**.'] },
      { h: 'Quadratmeter', l: ['Ein **Meterquadrat** hat 1 m lange Seiten. Sein Flächeninhalt ist **1 Quadratmeter (1 m²)**.', 'Ein Beet mit 12 m² – da passen 12 Meterquadrate hinein: z. B. 4 m × 3 m oder 6 m × 2 m.'] }
    ]
  };

  // ---------------------------------------------------------------- fixed questions
  MB.bank = [
    // Geodreieck & rechter Winkel
    { id: 'gw01', skill: 'g_wissen', t: 'choice', q: 'Zwei gerade Linien sind **senkrecht** zueinander. Was bilden sie?', o: ['einen rechten Winkel', 'gar keinen Winkel', 'zwei parallele Linien', 'einen Kreis'], a: 0,
      why: 'Senkrechte Linien bilden einen **rechten Winkel** – wie die Ecke eines Heftes.' },
    { id: 'gw02', skill: 'g_wissen', t: 'choice', q: 'Woran erkennst du **parallele** Linien?', o: ['Sie haben überall den gleichen Abstand.', 'Sie treffen sich in einem rechten Winkel.', 'Sie sind gleich lang.', 'Sie sind beide rot.'], a: 0,
      why: 'Parallele Linien haben **überall den gleichen Abstand** – sie treffen sich nie, auch nicht, wenn man sie verlängert.' },
    { id: 'gw03', skill: 'g_wissen', t: 'choice', q: 'Wie viele **rechte Winkel** hat ein Rechteck?', o: ['4', '2', '1', '0'], a: 0, keep: true,
      why: 'Ein Rechteck hat in **jeder der vier Ecken** einen rechten Winkel.' },
    { id: 'gw04', skill: 'g_wissen', t: 'multi', q: 'Was stimmt bei **jedem Rechteck**? Kreuze alle richtigen an.', o: ['Gegenüberliegende Seiten sind gleich lang.', 'Gegenüberliegende Seiten sind parallel.', 'Alle vier Seiten sind immer gleich lang.', 'Benachbarte Seiten sind senkrecht zueinander.'], a: [0, 1, 3],
      why: 'Gegenüberliegende Seiten sind gleich lang und parallel, benachbarte Seiten senkrecht. **Alle vier gleich lang** ist nur beim **Quadrat** so.' },
    { id: 'gw05', skill: 'g_wissen', t: 'choice', q: 'Ein Rechteck ist 6 cm lang und 3 cm breit. Wie lang ist die Seite **gegenüber** der 6-cm-Seite?', o: ['6 cm', '3 cm', '9 cm', '12 cm'], a: 0,
      why: 'Im Rechteck sind gegenüberliegende Seiten **gleich lang**: 6 cm.' },
    { id: 'gw06', skill: 'g_wissen', t: 'choice', q: 'Ist jedes **Quadrat** auch ein **Rechteck**?', o: ['Ja – es hat vier rechte Winkel.', 'Nein – Quadrate sind nie Rechtecke.'], a: 0, keep: true,
      why: 'Ein Quadrat hat vier rechte Winkel, also ist es ein Rechteck – ein besonderes, bei dem alle Seiten gleich lang sind.' },
    { id: 'gw07', skill: 'g_wissen', t: 'choice', q: 'Wie prüfst du mit dem Geodreieck, ob zwei Linien **senkrecht** sind?', o: ['Die Mittellinie auf die eine Linie legen – die andere muss genau an der langen Kante liegen.', 'Die beiden Linien mit dem Lineal verlängern und schauen, ob sie sich treffen.', 'Die Linien mit dem Geodreieck messen, ob sie gleich lang sind.'], a: 0,
      why: 'Die **Mittellinie** des Geodreiecks steht senkrecht auf der langen Kante. Liegt die Mittellinie auf der einen Linie und die lange Kante an der anderen, ist es ein rechter Winkel.' },
    { id: 'gw08', skill: 'g_wissen', t: 'choice', q: 'Du willst mit dem Geodreieck **drei parallele Linien mit 2 cm Abstand** zeichnen. Was nutzt du?', o: ['die Hilfslinien (parallelen Linien) auf dem Geodreieck', 'nur die Spitze des Geodreiecks', 'den Halbkreis mit den Gradzahlen'], a: 0,
      why: 'Auf dem Geodreieck sind **parallele Hilfslinien** im Abstand von 0,5 cm. Leg eine Hilfslinie auf deine Linie und zeichne an der Kante entlang – dann sind die Linien parallel.' },
    { id: 'gw09', skill: 'g_wissen', t: 'choice', q: 'Was ist eine **Strecke**?', o: ['eine gerade Linie mit zwei Endpunkten', 'eine krumme Linie', 'eine Linie ohne Anfang und Ende', 'ein Winkel'], a: 0,
      why: 'Eine **Strecke** ist gerade und hat **zwei Endpunkte** – man kann sie messen, z. B. 6 cm.' },
    { id: 'gw10', skill: 'g_wissen', t: 'choice', q: 'Wie viele **Paare paralleler Seiten** hat ein Rechteck?', o: ['2', '1', '4', '0'], a: 0, keep: true,
      why: 'Oben und unten sind parallel, links und rechts auch: **2 Paare**.' },
    // Warum schriftlich von rechts
    { id: 'sw01', skill: 's_warum', t: 'choice', q: 'Warum beginnt man beim schriftlichen Multiplizieren mit den **Einern**?', o: ['Weil dort ein Übertrag entstehen kann, den man bei der nächsten Stelle braucht.', 'Weil die Einer am wichtigsten sind.', 'Weil man immer rechts anfängt zu lesen.', 'Das ist egal, man kann auch links anfangen.'], a: 0,
      why: 'Bei 2 · 8 E = 16 E entsteht **1 Zehner Übertrag**. Den musst du bei den Zehnern dazuzählen – darum zuerst die Einer.' },
    { id: 'sw02', skill: 's_warum', t: 'choice', q: 'Bei 1728 · 2 rechnet jemand zuerst die Tausender: 2 · 1 T = 2 T, schreibt **2**. Was ist das Problem?', o: ['Später kommt von den Hundertern noch 1 T dazu – die 2 müsste eine 3 werden.', 'Es gibt kein Problem.', '2 · 1 ist nicht 2.'], a: 0,
      why: '2 · 7 H = 14 H = 1 T 4 H. Der eine Tausender kommt noch dazu: aus der 2 wird eine **3**. Wer links anfängt, muss Ziffern wieder ändern.' },
    { id: 'sw03', skill: 's_warum', t: 'choice', q: 'Was bedeutet „Schreibe 6, merke 1“ bei **16 E**?', o: ['16 Einer sind 1 Zehner und 6 Einer: die 6 kommt zu den Einern, der 1 Zehner zur nächsten Stelle.', 'Man schreibt 16 und merkt sich nichts.', 'Man schreibt 1 und merkt sich 6.'], a: 0,
      why: '**16 E = 1 Z 6 E.** Die 6 schreibst du bei den Einern hin, den 1 Zehner merkst du dir für die Zehner.' },
    { id: 'sw04', skill: 's_warum', t: 'choice', q: 'Ordne zu: **2 · 7 H = 14 H, 14 H = 1 T 4 H.** Was schreibst du?', o: ['Schreibe 4, merke 1.', 'Schreibe 1, merke 4.', 'Schreibe 14.', 'Schreibe 7, merke 2.'], a: 0,
      why: '14 H = 1 T 4 H: Die **4** kommt zu den Hundertern, die **1** (Tausender) merkst du dir.' },
    // Umfang & Fläche: richtig oder falsch
    { id: 'rf01', skill: 'f_rf', t: 'choice', q: 'Richtig oder falsch? „Figuren, die denselben **Flächeninhalt** haben, haben auch denselben **Umfang**.“', o: ['Richtig', 'Falsch'], a: 1, keep: true,
      why: '**Falsch.** Ein Beet 12 m × 1 m und ein Beet 4 m × 3 m haben beide 12 m², aber 26 m und 14 m Umfang.' },
    { id: 'rf02', skill: 'f_rf', t: 'choice', q: 'Richtig oder falsch? „Es gibt Figuren, die denselben **Umfang**, aber nicht denselben **Flächeninhalt** haben.“', o: ['Richtig', 'Falsch'], a: 0, keep: true,
      why: '**Richtig.** Mit 16 Zaunteilen: 7 m × 1 m = 7 m², 4 m × 4 m = 16 m².' },
    { id: 'rf03', skill: 'f_rf', t: 'choice', q: 'Richtig oder falsch? „Bei gleichem Umfang hat das **Quadrat** den größten Flächeninhalt (unter den Rechtecken).“', o: ['Richtig', 'Falsch'], a: 0, keep: true,
      why: '**Richtig.** 16 Zaunteile: 4 × 4 = 16 m² ist mehr als 5 × 3 = 15, 6 × 2 = 12 oder 7 × 1 = 7.' },
    { id: 'rf04', skill: 'f_rf', t: 'choice', q: 'Richtig oder falsch? „Der **Umfang** sagt, wie groß die Fläche innen ist.“', o: ['Richtig', 'Falsch'], a: 1, keep: true,
      why: '**Falsch.** Der Umfang ist die Länge des **Randes**. Wie groß die Fläche innen ist, sagt der **Flächeninhalt**.' },
    { id: 'rf05', skill: 'f_rf', t: 'choice', q: 'Ein **Meterquadrat** hat 1 m lange Seiten. Wie groß ist sein Flächeninhalt – und sein Umfang?', o: ['1 m² Fläche, 4 m Umfang', '4 m² Fläche, 1 m Umfang', '1 m² Fläche, 1 m Umfang', '4 m² Fläche, 4 m Umfang'], a: 0,
      why: 'Fläche: **1 Quadratmeter (1 m²)**. Umfang: 1 + 1 + 1 + 1 = **4 m**.' },
    { id: 'rf06', skill: 'f_rf', t: 'choice', q: 'Ein Rechteck aus 10 Streichhölzern ist 4 Hölzer lang und 1 Holz breit (4 EQ). Welches Rechteck aus **12** Hölzern hat eine **doppelt so große** Fläche?', o: ['4 lang, 2 breit', '5 lang, 1 breit', '3 lang, 3 breit', '6 lang, 1 breit'], a: 0,
      why: '4 × 2 = **8 EQ**, doppelt so viel wie 4 EQ. Umfang: 4 + 2 + 4 + 2 = 12 Hölzer ✓. (5 × 1 hat nur 5 EQ, 3 × 3 hat 9 EQ.)' },
    { id: 'rf07', skill: 'f_rf', t: 'choice', q: 'Mit **16 Streichhölzern** soll ein Rechteck mit dem **größtmöglichen** Flächeninhalt entstehen. Welches?', o: ['4 × 4 (16 EQ)', '7 × 1 (7 EQ)', '6 × 2 (12 EQ)', '5 × 3 (15 EQ)'], a: 0,
      why: 'Alle haben 16 Hölzer Umfang. Am meisten Fläche hat das **Quadrat 4 × 4 = 16 EQ**.' },
    // Spiegeln: Wissen
    { id: 'sy01', skill: 'sp_wissen', t: 'choice', q: 'Wann ist eine Figur **achsensymmetrisch**?', o: ['Wenn man sie an einer Linie falten kann und beide Hälften genau aufeinander passen.', 'Wenn sie viele Farben hat.', 'Wenn sie vier Ecken hat.', 'Wenn sie ganz groß ist.'], a: 0,
      why: 'Achsensymmetrisch heißt: An der **Symmetrieachse** gefaltet, passen beide Hälften **genau** aufeinander.' },
    { id: 'sy02', skill: 'sp_wissen', t: 'choice', q: 'Ein Kästchen liegt **3 Kästchen links** von der Spiegelachse. Wo liegt sein Spiegelbild?', o: ['3 Kästchen rechts von der Achse', '3 Kästchen links von der Achse', '6 Kästchen rechts von der Achse', 'direkt auf der Achse'], a: 0,
      why: 'Das Spiegelbild ist **genauso weit** von der Achse weg – nur auf der anderen Seite: 3 Kästchen rechts.' },
    { id: 'sy03', skill: 'sp_wissen', t: 'choice', q: 'Wie viele **Symmetrieachsen** hat ein **Quadrat**?', o: ['4', '2', '1', '0'], a: 0, keep: true,
      why: 'Ein Quadrat hat **4**: senkrecht, waagerecht und die zwei Diagonalen.' },
    { id: 'sy04', skill: 'sp_wissen', t: 'choice', q: 'Wie viele **Symmetrieachsen** hat ein Rechteck, das **kein Quadrat** ist?', o: ['2', '4', '1', '0'], a: 0, keep: true,
      why: 'Nur **2**: senkrecht und waagerecht durch die Mitte. An der Diagonale gefaltet passen die Hälften nicht aufeinander.' },
    { id: 'sy05', skill: 'sp_wissen', t: 'choice', q: 'Du spiegelst eine Figur an **zwei** Achsen (senkrecht und waagerecht). Wie oft ist die Figur am Ende zu sehen?', o: ['4-mal', '2-mal', '3-mal', '1-mal'], a: 0, keep: true,
      why: 'Original + Spiegelbild an der ersten Achse = 2. Beide noch einmal an der zweiten Achse gespiegelt = **4**.' },
    { id: 'sy06', skill: 'sp_wissen', t: 'choice', q: 'Wie kannst du prüfen, ob du richtig gespiegelt hast?', o: ['Einen Spiegel auf die Achse stellen – im Spiegel muss das gleiche Bild erscheinen.', 'Das Heft umdrehen.', 'Die Kästchen zählen, egal wo sie liegen.'], a: 0,
      why: 'Stellst du einen **Spiegel** auf die Achse, siehst du die eine Hälfte gespiegelt – sie muss genau wie die andere Hälfte aussehen.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
