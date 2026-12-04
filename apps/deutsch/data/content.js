/*
 * content.js — Deutsch-Bobins: Sachtexte und Diagramme erschließen (Lukas, Klasse 6).
 * From Chris's photos (4 Dec 2026) of Lukas's Deutsch book/Arbeitsheft:
 *   "Einen Sachtext lesen und verstehen" (Fünf-Schritt-Lesemethode, "Die Golden Gate Bridge" S. 33–34,
 *   Zwischenüberschriften, W-Fragen, Methode "Grafiken entschlüsseln", Tabelle Anforderungen/Lösungen,
 *   unbekannte Wörter klären) · "Einen Sachtext und ein Diagramm erschließen" (Balkendiagramm
 *   "Welche Geräte nutzt du in der Schule oder in der Freizeit?") · "Dem Text Informationen entnehmen"
 *   (Absätze gliedern, Fremdwörter omnipräsent, mechanisch, überdimensioniert, kompakter, effizienter).
 *
 * The two reading texts are written by us (same facts, own words) — the book's texts are not copied.
 * The practice diagram has made-up numbers and says so.
 *
 * Question types:
 *   choice  { q, o:[…], a: index }                      one answer
 *   multi   { q, o:[…], a:[indices] }                   tick all that are right
 *   order   { q, items:[… in the right order] }        tap into the right order
 *   match   { q, left:[…], right:[…], a:[right index per left] }   (right may hold extra wrong options)
 *   input   { q, a:[accepted answers], num?: true }     short written answer, spelling-tolerant
 *   gap     { q: 'text with {0} {1}', bank:[…], a:[bank index per gap] }
 *   mark    { q, text, keys:[words], min }             tap the key words in a passage
 * Every question: id, topic, why (shown after answering — right or wrong), tip (only in Üben), text? (id of a text to show).
 */
(function (root) {
  'use strict';
  var DD = root.DB = root.DB || {};

  DD.topics = [
    { id: 'methode', icon: '🖐️', title: 'Die Fünf-Schritt-Lesemethode', short: '5 Schritte' },
    { id: 'gg', icon: '🌉', title: 'Text: Die Golden Gate Bridge', short: 'Golden Gate' },
    { id: 'gliedern', icon: '✂️', title: 'Gliedern & Zwischenüberschriften', short: 'Gliedern' },
    { id: 'zusammen', icon: '📝', title: 'Zusammenfassen mit W-Fragen', short: 'Zusammenfassen' },
    { id: 'woerter', icon: '🔎', title: 'Unbekannte Wörter & Fremdwörter klären', short: 'Wörter klären' },
    { id: 'grafik', icon: '📐', title: 'Grafiken entschlüsseln', short: 'Grafiken' },
    { id: 'diagramm', icon: '📊', title: 'Balkendiagramme lesen', short: 'Diagramme' },
    { id: 'computer', icon: '💻', title: 'Text: Vom Rechenkasten zum Smartphone', short: 'Computer' }
  ];

  // ------------------------------------------------------------------ texts (own wording)
  DD.texts = {
    gg: {
      title: 'Die Golden Gate Bridge – ein Wunderwerk der Baukunst',
      note: 'Unser eigener Text mit den Informationen aus dem Buch (S. 33–34). Im Buch ist er anders formuliert.',
      figure: 'bridge',
      parts: [
        'Im Jahr 1933 begann in San Francisco ein Bauprojekt, das viele für unmöglich hielten. Über das Golden Gate, die Einfahrt in die Bucht von San Francisco, sollte eine Brücke führen. Noch nie hatte jemand gewagt, eine so breite Wasserstraße zu überbrücken. Dazu kamen schwierige Bedingungen: Die Gegend ist stark erdbebengefährdet, es wehen heftige Winde und reißende Strömungen ziehen durch die Meerenge. Außerdem durfte die Brücke den Schiffsverkehr nicht behindern. Das amerikanische Kriegsministerium verlangte, dass sogar das größte Schiff der Marine unter ihr hindurchfahren kann. Viele Bewohner San Franciscos rechneten deshalb mit einem Fehlschlag, als am 5. Januar 1933 die ersten Maschinen anrückten. Die Brücke musste sturmfest und erdbebensicher sein, und ihre Spannweite und Höhe sollten alle Rekorde brechen.',
        'Chefingenieur Joseph B. Strauss und sein Team mussten zuerst feste Fundamente schaffen. Für die Fundamente der beiden Türme, der Pylone, und für die Verankerung der Tragseile an den Ufern verbauten sie rund 140 000 Kubikmeter Beton. Besonders schwierig war das Fundament des südlichen Pylons, denn er sollte 350 Meter vom Ufer entfernt in 30 Meter tiefem Wasser stehen. Helmtaucher sprengten unter Wasser Löcher in den Grund der Bucht. Wegen der starken Gezeitenströmung konnten sie nur etwa 20 Minuten am Tag arbeiten – in der kurzen Zeit zwischen Ebbe und Flut, in der das Wasser ruhig ist. Danach bauten die Arbeiter aus Stahlarmierungen und Betonschalen einen Senkkasten, so groß wie ein Fußballfeld, und pumpten das Meerwasser heraus. Zum Schluss füllten sie den Senkkasten mit Beton, bis er 11 Meter über die Wasseroberfläche ragte.',
        'Auf diese Fundamente setzten die Ingenieure zwei elegante Pylone im Art-déco-Stil. Sie bestehen aus Stahlplatten, die miteinander vernietet sind. Mit 227 Metern waren sie lange Zeit die höchsten Brückentürme der Welt. Danach spannten die Arbeiter zwei Tragekabel zwischen den Ufern und über die Pylone. An ihnen hängt die gesamte Fahrbahn. Jedes Kabel ist fast einen Meter dick und besteht aus 27 572 einzelnen Stahldrähten. Allein für das Flechten und Spannen der Kabel brauchten die Handwerker mehr als sechs Monate. Anschließend befestigten sie die Fahrbahn an senkrechten Hängeseilen. Weil der salzige Nebel der Bucht den Stahl angreift, ließ Brückenarchitekt Irving Morrow die Brücke mit einer besonderen Rostschutzfarbe streichen. Ihr Name: „International Orange“. So passt die Brücke viel besser in die Landschaft, als wenn sie grau wäre.',
        'Am 27. Mai 1937, nach nur vier Jahren Bauzeit, wurde die Brücke eröffnet. Chefingenieur Strauss hatte alle Befürchtungen widerlegt. Zur Eröffnung gingen rund 200 000 Menschen zu Fuß über die Brücke, am nächsten Tag fuhren 32 000 Autos hinüber. Heute überqueren täglich etwa 100 000 Fahrzeuge die Golden Gate Bridge. Wie die Freiheitsstatue gehört sie zu den bekanntesten Wahrzeichen Amerikas.'
      ],
      book: ['Ein großes Wagnis', 'Meisterhafte Ingenieurleistung', 'Stahl mit Stil', 'Ein grandioser Erfolg']
    },
    computer: {
      title: 'Vom Rechenkasten zum Smartphone',
      note: 'Ein Übungstext von uns zum gleichen Thema wie im Buch („Eine Erfindung verändert die Welt“, S. 30). Er enthält dieselben schwierigen Wörter.',
      parts: [
        'Computer sind heute omnipräsent. Wir finden sie in der Schule, zu Hause, im Auto, in der Waschmaschine und in fast jeder Hosentasche. Man nutzt sie zum Schreiben, Rechnen, Lernen und Spielen und um Nachrichten zu verschicken.',
        'Die Idee, Rechenarbeit von Maschinen erledigen zu lassen, ist aber schon sehr alt. Bereits im 17. Jahrhundert bauten Erfinder wie Wilhelm Schickard und Blaise Pascal die ersten Rechenmaschinen. Sie arbeiteten rein mechanisch: Zahnräder und Kurbeln drehten sich, Strom gab es dafür nicht.',
        '1941 stellte Konrad Zuse in Berlin die Z3 vor. Sie gilt als erster funktionsfähiger Computer, den man programmieren konnte. Statt Zahnrädern arbeiteten in ihr elektrische Schalter.',
        'Die ersten großen Elektronenrechner entstanden in den 1940er-Jahren. Der amerikanische Rechner ENIAC wog 1946 etwa 27 Tonnen und füllte einen ganzen Saal. Aus heutiger Sicht war er völlig überdimensioniert: riesig groß, aber er konnte viel weniger als ein heutiges Smartphone.',
        'Mit der Erfindung von Transistoren und Mikrochips wurden die Geräte immer kompakter. Sie passten bald auf einen Schreibtisch, später in eine Tasche. Gleichzeitig wurden sie effizienter: Sie rechneten schneller und brauchten weniger Strom. Ab den 1980er-Jahren standen in vielen Wohnungen Personal Computer, kurz PCs.',
        'Seit dem Jahr 2007 gibt es Smartphones, wie wir sie heute kennen. Sie sind Telefon, Kamera, Lexikon und Spielkonsole in einem. Viele Menschen können sich ein Leben ohne sie kaum noch vorstellen. Deshalb diskutieren Schulen und Familien darüber, wie man sie sinnvoll nutzt.'
      ]
    }
  };

  // ------------------------------------------------------------------ lessons (shown before practising a topic)
  DD.lessons = {
    methode: [
      { h: 'Wozu?', l: ['Mit der **Fünf-Schritt-Lesemethode** verstehst du einen **Sachtext** (einen Text, der informiert) und kannst dir das Wichtigste merken.'] },
      { h: 'Die fünf Schritte', steps: [
        ['1 · Überblick verschaffen', 'Lies nur die **Überschrift** (und Zwischenüberschriften) und die **ersten Zeilen**. Schau dir die **Abbildungen** an. Frag dich: *Worum geht es? Was weiß ich schon darüber?*'],
        ['2 · Zügig lesen', 'Lies den **ganzen Text zügig** durch. **Überspringe**, was du nicht sofort verstehst. Klär für dich: *Was ist das Thema?*'],
        ['3 · Sorgfältig lesen', 'Lies den Text **ein zweites Mal genau**. Kläre danach **unbekannte oder schwierige Wörter**.'],
        ['4 · Gliedern', '**Markiere die Schlüsselwörter** (die für die Aussage besonders wichtig sind) und teile den Text in **Sinnabschnitte**.'],
        ['5 · Zusammenfassen', 'Fasse die **wichtigsten Informationen knapp** zusammen. Beantworte dabei die **W-Fragen**: Was? Wo? Wann? Wer? Wie? Warum?']] },
      { h: 'Merksatz', l: ['**Ü**berblick – **Z**ügig – **S**orgfältig – **G**liedern – **Z**usammenfassen.', 'Eselsbrücke: „**Ü**ber **Z**äune **s**pringen **g**ute **Z**iegen.“'] }
    ],
    gg: [
      { h: 'Worum geht es?', l: ['Der Text erklärt, **wie die Golden Gate Bridge in San Francisco gebaut wurde** – von 1933 bis 1937.', 'Lies den Text zuerst zügig, dann genau. Mit 🔊 kannst du ihn dir vorlesen lassen.'] },
      { h: 'Die wichtigsten Zahlen', table: [['5. Januar 1933', 'Baubeginn'], ['140 000 m³', 'Beton für Fundamente und Verankerung'], ['350 m / 30 m', 'südlicher Pylon: so weit vom Ufer, so tief das Wasser'], ['20 Minuten', 'so lange konnten die Taucher pro Tag arbeiten'], ['11 m', 'so hoch ragt der Senkkasten aus dem Wasser'], ['227 m', 'Höhe der Pylone'], ['27 572', 'Drähte in einem Tragekabel (fast 1 m dick)'], ['27. Mai 1937', 'Eröffnung nach 4 Jahren'], ['200 000 / 32 000', 'Fußgänger am 1. Tag / Autos am 2. Tag'], ['100 000', 'Fahrzeuge heute pro Tag']] }
    ],
    gliedern: [
      { h: 'Sinnabschnitte', l: ['Ein **Sinnabschnitt** ist ein Teil des Textes, in dem es um **eine Sache** geht. Oft (nicht immer) ist es ein Absatz.', 'Eine **Zwischenüberschrift** sagt in wenigen Wörtern, worum es in diesem Abschnitt geht.'] },
      { h: 'Die richtige Überschrift finden', l: ['Lies den Abschnitt und frag: *Was ist hier das Wichtigste?*', 'Achtung, Falle: Eine Überschrift kann **gut klingen**, aber **nicht stimmen**. „Der große Fehlschlag“ passt nicht zur Golden Gate Bridge – der Bau war ein Erfolg!', 'Prüfe jede Überschrift mit dem Text: Steht das wirklich da?'] },
      { h: 'Golden Gate: die Lösung', table: [['Abschnitt 1', 'Ein großes Wagnis – niemand hatte so eine Brücke gewagt, viele erwarteten einen Fehlschlag'], ['Abschnitt 2', 'Meisterhafte Ingenieurleistung – Fundamente unter Wasser, Taucher, Senkkasten'], ['Abschnitt 3', 'Stahl mit Stil – elegante Art-déco-Pylone aus Stahl, Kabel, orange Farbe'], ['Abschnitt 4', 'Ein grandioser Erfolg – Eröffnung, 200 000 Besucher, Wahrzeichen'], ['passen nicht', '„Der große Fehlschlag“ (falsch) und „So viele Besucher wie noch nie“ (das steht so nicht im Text)']] },
      { h: 'Schlüsselwörter markieren', l: ['Markiere **nur wenige Wörter** pro Abschnitt – **keine ganzen Sätze**.', 'Gute Schlüsselwörter: **Namen, Zahlen, Fachwörter** und Wörter, ohne die man den Abschnitt nicht versteht.', 'Unwichtig: kleine Wörter wie *der, und, sehr, auch, dann*.'] }
    ],
    zusammen: [
      { h: 'So fasst du zusammen', l: ['Nur das **Wichtigste**, **knapp** und in **eigenen Worten** (nicht abschreiben!).', 'Im **Präsens** oder wie im Text im Präteritum – aber **ohne deine Meinung** und ohne Ausschmückungen.', 'Die **W-Fragen** helfen: **Wann? Wo? Wer? Was? Wie? Warum?**'] },
      { h: 'Beispiel aus dem Heft (Abschnitt 1)', l: ['*Stichworte:* Wann? 1933 – Wo? San Francisco – Was? längste und höchste Brücke in einer Gegend mit Gefahren, Zweifel am Gelingen – Wie? großer Aufwand, Anforderungen an die Konstruktion', '*Zusammenfassung:* 1933 wurde in San Francisco die damals längste und höchste Brücke der Welt gebaut. Die Konstruktion musste Erdbeben, Winden und Strömungen standhalten. Viele zweifelten, dass man eine Hängebrücke über das Golden Gate bauen könne.'] },
      { h: 'Abschnitt 2 bis 4 – Musterlösungen', l: [
        '**Abschnitt 2:** Chefingenieur Joseph B. Strauss und sein Team bauten zuerst die Fundamente. Am schwierigsten war der südliche Pylon im 30 m tiefen Wasser: Taucher konnten wegen der Strömung nur 20 Minuten am Tag arbeiten. Ein Senkkasten so groß wie ein Fußballfeld wurde leergepumpt und mit Beton gefüllt.',
        '**Abschnitt 3:** Auf den Fundamenten entstanden zwei 227 m hohe Pylone aus vernietetem Stahl. Zwei fast meterdicke Tragekabel halten die Fahrbahn. Gegen Rost wurde die Brücke in „International Orange“ gestrichen.',
        '**Abschnitt 4:** Am 27. Mai 1937 wurde die Brücke nach vier Jahren eröffnet. 200 000 Menschen liefen am ersten Tag hinüber. Heute fahren täglich 100 000 Fahrzeuge darüber, und die Brücke ist ein Wahrzeichen Amerikas.'] }
    ],
    woerter: [
      { h: 'Drei Wege, ein Wort zu klären', steps: [
        ['Aus dem Textzusammenhang', 'Lies den **ganzen Satz** und die Sätze **davor und danach**. Oft wird das Wort dort erklärt.'],
        ['Nachschlagen', '**Fachbegriffe** (z. B. zum Brückenbau) findest du im **Lexikon** oder im Internet, z. B. mit der Kinder-Suchmaschine **blinde-kuh.de**.'],
        ['Zerlegen', '**Zusammengesetzte Wörter** zerlegst du und suchst das **Grundwort** (es steht hinten): Chef**ingenieur** = Chef + Ingenieur → ein Ingenieur, der der Chef ist.']] },
      { h: 'Die Fremdwörter aus dem Computer-Text', table: [['omnipräsent', 'überall vorhanden – „es gibt sie überall“'], ['mechanisch', 'mit Zahnrädern, Hebeln, Kurbeln – ohne Strom'], ['überdimensioniert', 'viel zu groß (für das, was es kann)'], ['kompakter', 'kleiner, platzsparender'], ['effizienter', 'leistungsfähiger: schafft mehr mit weniger Aufwand (z. B. weniger Strom)']] },
      { h: 'Fachwörter zur Golden Gate Bridge', table: [['Pylon', 'hoher Turm einer Brücke, über den die Tragekabel laufen'], ['Fundament', 'fester Unterbau, auf dem ein Bauwerk steht'], ['Verankerung', 'die Stelle, an der die Seile fest im Boden befestigt sind'], ['Helmtaucher', 'Taucher mit schwerem Taucherhelm'], ['Gezeiten', 'Ebbe und Flut'], ['Senkkasten', 'großer Kasten, der im Wasser abgesenkt, leergepumpt und mit Beton gefüllt wird'], ['Stahlarmierung', 'Stahlstäbe im Beton, die ihn fester machen'], ['vernietet', 'mit Nieten (Metallbolzen) fest verbunden'], ['Hängebrücke', 'Brücke, deren Fahrbahn an Seilen hängt'], ['Spannweite', 'Abstand zwischen zwei Stützen einer Brücke'], ['Wahrzeichen', 'ein Bauwerk, das typisch für eine Stadt oder ein Land ist']] }
    ],
    grafik: [
      { h: 'Was eine Grafik zeigen kann', l: ['**Zahlen** (z. B. Größenverhältnisse) · **Konstruktionen und Funktionen** (z. B. Bauwerke) · **Orts- oder Lageangaben** (z. B. Landkarten).'] },
      { h: 'Grafiken entschlüsseln – 4 Schritte', steps: [
        ['1', 'Stelle fest, **worum es in der Grafik geht**.'],
        ['2', 'Untersuche, **was die Grafik darstellt**: einen Vorgang, eine Konstruktion, eine Funktion oder die Lage von etwas.'],
        ['3', 'Prüfe, ob die Grafik **Farben, Beschriftungen oder Symbole** enthält, die erklärt werden.'],
        ['4', 'Schreibe auf, **worüber die Grafik informiert**.']] },
      { h: 'Die Grafik zur Golden Gate Bridge', figure: 'bridge', l: ['Sie zeigt die **Maße der Brücke**: die Länge zwischen den Pylonen (**1280 m**), die beiden Seitenteile (je **350 m**) und die **Gesamtlänge 1980 m**. Man sieht, dass es eine **Hängebrücke** mit zwei Pylonen ist.', 'Sie veranschaulicht vor allem **Abschnitt 1** (Spannweite und Höhe sollten Rekorde brechen – „die geplanten Dimensionen, siehe Abbildung“) und **Abschnitt 3** (Pylone und Tragekabel).'] },
      { h: 'Tipp für deine Antwort im Heft', l: ['Schreib **nur, was die Grafik wirklich zeigt**. „Robust“ kann man in einer Zeichnung nicht sehen – Längen und Form schon.', 'Gute Antwort: *Die Grafik zeigt die Maße der Brücke. Sie ist insgesamt 1980 m lang, zwischen den beiden Pylonen sind es 1280 m. Es ist eine Hängebrücke mit zwei Türmen.*', 'Achte auf: die **Maße** (nicht „Masen“), die **Brücke**, **dass** die Brücke … (dass mit ss nach „zeigt“).'] },
      { h: 'Tabelle: Anforderungen und Lösungen', table: [['sturmfest und erdbebensicher', 'elastische Hängebrücke'], ['passierbar für alle Schiffe', 'große Spannweite (1280 m) und Höhe, nur zwei Pylone im Wasser'], ['Pylon in 30 m tiefem Wasser', 'Senkkasten, leergepumpt und mit Beton gefüllt'], ['starke Gezeitenströmung', 'Taucher arbeiten nur die 20 ruhigen Minuten zwischen Ebbe und Flut'], ['schwere Fahrbahn tragen', 'zwei fast meterdicke Tragekabel aus 27 572 Drähten'], ['salziger Nebel lässt Stahl rosten', 'Rostschutzfarbe „International Orange“']] }
    ],
    diagramm: [
      { h: 'Ein Balkendiagramm lesen', l: ['1. **Überschrift**: Worum geht es? (Oft ist es eine Frage aus einer Umfrage.)', '2. **Legende**: Was bedeuten die Farben? (z. B. dunkel = im Unterricht, hell = in der Freizeit)', '3. **Zahlen**: Was wird verglichen? In Prozent (%) = „von 100 Befragten“.', '4. **Quelle**: Wer hat die Umfrage gemacht, wann und mit wem?', '5. **Vergleichen**: Was ist am meisten/wenigsten? Was fällt auf?'] },
      { h: 'Prozent', l: ['**27 %** heißt: **27 von 100** Befragten.', '**96 %** sind fast alle, **5 %** sind sehr wenige.'] },
      { h: 'Das Diagramm aus dem Buch', l: ['Frage: *Welche Geräte nutzt du in der Schule oder in der Freizeit?* – Befragt wurden Schülerinnen und Schüler an Grundschulen und weiterführenden Schulen (Quelle: mmb Institut / Bertelsmann Stiftung).', '**Im Unterricht:** Computer 27 % · Smartphone 22 % · Tablet 5 %', '**In der Freizeit:** Smartphone 96 % · Computer 73 % · Tablet (Zahl im Buch nachsehen)', '**Was auffällt:** Alle Geräte werden in der Freizeit **viel häufiger** genutzt als in der Schule. Im Unterricht liegt der Computer vorn, in der Freizeit das Smartphone.'] }
    ],
    computer: [
      { h: 'Worum geht es?', l: ['Ein Übungstext zum Thema des Buchtextes „Eine Erfindung verändert die Welt“: **Wie Computer entstanden sind** und **welche Rolle sie heute spielen**.', 'Er hat **sechs Absätze** und enthält die schwierigen Wörter **omnipräsent, mechanisch, überdimensioniert, kompakter, effizienter**.'] },
      { h: 'Gliederung', table: [['Absatz 1', 'Computer heute: überall, wofür man sie nutzt'], ['Absatz 2', 'Rechenmaschinen im 17. Jahrhundert, mechanisch'], ['Absatz 3', '1941: Zuses Z3, erster programmierbarer Computer'], ['Absatz 4', 'ENIAC: riesig, überdimensioniert'], ['Absatz 5', 'Mikrochips: kompakter und effizienter, PCs ab den 1980ern'], ['Absatz 6', 'Smartphones ab 2007']] }
    ]
  };

  // ------------------------------------------------------------------ the practice diagram (made-up numbers)
  DD.charts = {
    buch: { title: 'Welche Geräte nutzt du in der Schule oder in der Freizeit?', src: 'Buchdiagramm (Zahlen ohne Tablet-Freizeit)',
            legend: ['nutze ich im Unterricht', 'nutze ich in der Freizeit'],
            rows: [['Computer (PC, Notebook)', 27, 73], ['Smartphone', 22, 96], ['Tablet', 5, null]] },
    lesen: { title: 'Wie lange lesen Kinder an einem Tag?', src: 'Übungsdiagramm – die Zahlen sind ausgedacht',
             legend: ['Schultag', 'Wochenende'], unit: ' min',
             rows: [['Bücher', 20, 35], ['Zeitschriften/Comics', 10, 25], ['Texte am Handy', 30, 45], ['Schulbuch', 25, 5]] }
  };

  // ------------------------------------------------------------------ questions
  var Q = DD.questions = [];
  function q(o) { Q.push(o); }

  // ---- methode
  q({ id: 'm01', topic: 'methode', t: 'order', q: 'Bring die fünf Schritte der Lesemethode in die richtige Reihenfolge.', items: ['Überblick verschaffen', 'Zügig lesen', 'Sorgfältig lesen', 'Gliedern', 'Zusammenfassen'], why: 'Erst den Überblick, dann einmal zügig und einmal genau lesen, dann gliedern und zum Schluss zusammenfassen.', tip: 'Eselsbrücke: Über Zäune springen gute Ziegen.' });
  q({ id: 'm02', topic: 'methode', t: 'choice', q: 'Was machst du beim Schritt „Überblick verschaffen“?', o: ['Überschrift, erste Zeilen und Bilder ansehen', 'Den ganzen Text genau lesen', 'Schlüsselwörter markieren', 'Die W-Fragen beantworten'], a: 0, why: 'Beim Überblick liest du nur Überschrift(en) und die ersten Zeilen und schaust dir die Abbildungen an.' });
  q({ id: 'm03', topic: 'methode', t: 'choice', q: 'Beim zügigen Lesen kommt ein Wort, das du nicht verstehst. Was tust du?', o: ['Überspringen und weiterlesen', 'Sofort im Lexikon nachschlagen', 'Aufhören zu lesen', 'Das Wort markieren und abschreiben'], a: 0, why: 'Beim zügigen Lesen überspringst du, was du nicht sofort verstehst. Geklärt wird erst nach dem sorgfältigen Lesen.' });
  q({ id: 'm04', topic: 'methode', t: 'choice', q: 'In welchem Schritt klärst du unbekannte Wörter?', o: ['Sorgfältig lesen', 'Überblick verschaffen', 'Zügig lesen', 'Zusammenfassen'], a: 0, why: 'Schritt 3: Text ein zweites Mal sorgfältig lesen und danach unbekannte oder schwierige Wörter klären.' });
  q({ id: 'm05', topic: 'methode', t: 'choice', q: 'Was sind Schlüsselwörter?', o: ['Wörter, die für die Aussage des Textes besonders wichtig sind', 'Alle Wörter, die man nicht versteht', 'Die längsten Wörter im Text', 'Wörter, die fett gedruckt sind'], a: 0, why: 'Schlüsselwörter sind die Wörter, die für die Aussage eines Textes besonders wichtig sind.' });
  q({ id: 'm06', topic: 'methode', t: 'multi', q: 'Was gehört zum Schritt „Gliedern“? Kreuze alles Richtige an.', o: ['Schlüsselwörter markieren', 'Den Text in Sinnabschnitte teilen', 'Die Überschrift lesen', 'Die eigene Meinung aufschreiben'], a: [0, 1], why: 'Gliedern = Schlüsselwörter markieren und den Text in Sinnabschnitte einteilen.' });
  q({ id: 'm07', topic: 'methode', t: 'choice', q: 'Was hilft dir beim Zusammenfassen?', o: ['Die W-Fragen: Was? Wo? Wann? Wie? …', 'Möglichst viele Sätze abschreiben', 'Nur die Überschrift abschreiben', 'Alle Zahlen weglassen'], a: 0, why: 'Beim Zusammenfassen beantwortest du knapp die W-Fragen.' });
  q({ id: 'm08', topic: 'methode', t: 'input', q: 'Wie heißt der 2. Schritt der Lesemethode? (zwei Wörter)', a: ['zügig lesen', 'zuegig lesen'], why: 'Schritt 2: Zügig lesen – den ganzen Text einmal zügig durchlesen.', tip: 'Erst schnell, dann genau …' });
  q({ id: 'm09', topic: 'methode', t: 'match', q: 'Ordne jedem Schritt zu, was du dabei tust.', left: ['Überblick verschaffen', 'Zügig lesen', 'Sorgfältig lesen', 'Gliedern', 'Zusammenfassen'], right: ['Überschrift und Bilder ansehen', 'Ganzen Text schnell lesen, Thema erkennen', 'Genau lesen, Wörter klären', 'Schlüsselwörter, Sinnabschnitte', 'Das Wichtigste knapp aufschreiben'], a: [0, 1, 2, 3, 4], why: 'Ü – Z – S – G – Z.' });
  q({ id: 'm10', topic: 'methode', t: 'choice', q: 'Was ist ein Sachtext?', o: ['Ein Text, der über etwas informiert', 'Eine ausgedachte Geschichte', 'Ein Gedicht', 'Ein Brief an einen Freund'], a: 0, why: 'Ein Sachtext informiert über Tatsachen, z. B. über den Bau einer Brücke.' });

  // ---- Golden Gate: content
  var GG = { text: 'gg' };
  function g(o) { q(Object.assign({ topic: 'gg', text: 'gg' }, o)); }
  g({ id: 'g01', t: 'input', num: true, q: 'In welchem Jahr begann der Bau der Golden Gate Bridge?', a: ['1933'], why: 'Am 5. Januar 1933 rückten die ersten Maschinen an (Abschnitt 1).' });
  g({ id: 'g02', t: 'choice', q: 'In welcher Stadt steht die Golden Gate Bridge?', o: ['San Francisco', 'New York', 'Los Angeles', 'London'], a: 0, why: 'Sie führt über das Golden Gate, die Einfahrt in die Bucht von San Francisco.' });
  g({ id: 'g03', t: 'multi', q: 'Welche Gefahren gab es am Golden Gate? Kreuze alle an.', o: ['Erdbeben', 'heftige Winde', 'reißende Strömungen', 'Vulkanausbrüche', 'Lawinen'], a: [0, 1, 2], why: 'Die Gegend ist erdbebengefährdet, es wehen heftige Winde und es gibt reißende Strömungen.' });
  g({ id: 'g04', t: 'choice', q: 'Was verlangte das amerikanische Kriegsministerium?', o: ['Auch das größte Schiff der Marine muss unter der Brücke durchpassen.', 'Die Brücke muss grau gestrichen werden.', 'Die Brücke darf nur für Soldaten sein.', 'Die Brücke muss in zwei Jahren fertig sein.'], a: 0, why: 'Der Schiffsverkehr durfte nicht behindert werden – sogar das größte Schiff der Navy sollte hindurchpassen.' });
  g({ id: 'g05', t: 'input', q: 'Wie hieß der Chefingenieur der Brücke? (Nachname reicht)', a: ['Strauss', 'Joseph B. Strauss', 'Joseph Strauss', 'Strauß'], why: 'Joseph B. Strauss leitete das Team (Abschnitt 2).' });
  g({ id: 'g06', t: 'input', num: true, q: 'Wie viele Kubikmeter Beton wurden für die Fundamente und die Verankerung verbaut?', a: ['140000'], why: 'Rund 140 000 m³ Beton (Abschnitt 2).' });
  g({ id: 'g07', t: 'choice', q: 'Warum war das Fundament des südlichen Pylons besonders schwierig?', o: ['Er stand 350 m vom Ufer in 30 m tiefem Wasser.', 'Dort war der Boden aus Sand.', 'Dort gab es keine Maschinen.', 'Es war dort immer dunkel.'], a: 0, why: 'Der südliche Pylon sollte 350 m vom Ufer entfernt in 30 m tiefem Wasser stehen.' });
  g({ id: 'g08', t: 'choice', q: 'Warum konnten die Taucher nur etwa 20 Minuten am Tag arbeiten?', o: ['Nur zwischen Ebbe und Flut war das Wasser ruhig.', 'Das Wasser war zu kalt.', 'Sie hatten nur wenig Luft.', 'Es gab nur 20 Minuten Tageslicht.'], a: 0, why: 'Wegen der starken Gezeitenströmung – nur in der kurzen Zeit zwischen Ebbe und Flut war Gleichgewicht.' });
  g({ id: 'g09', t: 'choice', q: 'Wie groß war der Senkkasten?', o: ['so groß wie ein Fußballfeld', 'so groß wie ein Haus', 'so groß wie ein Auto', 'so groß wie die ganze Bucht'], a: 0, why: 'Ein Senkkasten von der Größe eines Fußballfeldes (Abschnitt 2).' });
  g({ id: 'g10', t: 'order', q: 'Bring die Arbeiten am südlichen Fundament in die richtige Reihenfolge.', items: ['Taucher sprengen Löcher in den Grund', 'Senkkasten aus Stahl und Beton bauen', 'Meerwasser herauspumpen', 'Senkkasten mit Beton füllen'], why: 'Erst sprengen, dann den Senkkasten bauen, leerpumpen und zum Schluss mit Beton füllen.' });
  g({ id: 'g11', t: 'input', num: true, q: 'Wie hoch sind die Pylone? (in Metern)', a: ['227'], why: 'Mit 227 m waren sie lange die höchsten Brückentürme der Welt (Abschnitt 3).' });
  g({ id: 'g12', t: 'choice', q: 'In welchem Stil sind die Pylone gebaut?', o: ['Art-déco-Stil', 'gotischer Stil', 'römischer Stil', 'modern aus Glas'], a: 0, why: 'Zwei elegante Pylone im Art-déco-Stil aus vernieteten Stahlplatten.' });
  g({ id: 'g13', t: 'input', num: true, q: 'Aus wie vielen einzelnen Drähten besteht ein Tragekabel?', a: ['27572'], why: 'Jedes Kabel ist fast einen Meter dick und besteht aus 27 572 Drähten.' });
  g({ id: 'g14', t: 'choice', q: 'Warum wurde die Brücke orange gestrichen?', o: ['Die Rostschutzfarbe schützt vor dem salzigen Nebel – und passt gut in die Landschaft.', 'Orange war die Lieblingsfarbe von Strauss.', 'Graue Farbe war zu teuer.', 'Damit Flugzeuge sie nachts sehen.'], a: 0, why: 'Der salzhaltige Nebel greift den Stahl an. Die Rostschutzfarbe „International Orange“ schützt ihn und passt besser zur Landschaft als Grau.' });
  g({ id: 'g15', t: 'input', q: 'Wie heißt die Farbe der Brücke?', a: ['International Orange', 'Orange'], why: '„International Orange“ – eine spezielle Rostschutzfarbe.' });
  g({ id: 'g16', t: 'input', q: 'An welchem Tag wurde die Brücke eröffnet?', a: ['27. Mai 1937', '27 Mai 1937', '27.5.1937', '27.05.1937', 'am 27. Mai 1937'], why: 'Am 27. Mai 1937, nach nur vier Jahren Bauzeit.' });
  g({ id: 'g17', t: 'input', num: true, q: 'Wie viele Jahre dauerte der Bau?', a: ['4', 'vier'], why: '1933 bis 1937 – nur vier Jahre.' });
  g({ id: 'g18', t: 'choice', q: 'Wie viele Menschen gingen am Eröffnungstag über die Brücke?', o: ['200 000', '32 000', '100 000', '27 572'], a: 0, why: '200 000 Fußgänger am ersten Tag; 32 000 Autos am Tag danach; heute 100 000 Fahrzeuge täglich.' });
  g({ id: 'g19', t: 'match', q: 'Welche Zahl gehört wozu?', left: ['32 000', '100 000', '11 m', '1280 m'], right: ['Autos am Tag nach der Eröffnung', 'Fahrzeuge heute pro Tag', 'so hoch ragt der Senkkasten aus dem Wasser', 'Länge zwischen den Pylonen', 'Höhe der Pylone'], a: [0, 1, 2, 3], why: 'Die 227 m (Höhe der Pylone) blieb übrig.' });
  g({ id: 'g20', t: 'choice', q: 'Mit welchem anderen Wahrzeichen wird die Brücke am Ende verglichen?', o: ['Freiheitsstatue', 'Eiffelturm', 'Big Ben', 'Kölner Dom'], a: 0, why: 'Wie die Freiheitsstatue gehört sie zu den bekanntesten Wahrzeichen Amerikas.' });
  g({ id: 'g21', t: 'choice', q: 'Was ist das Thema des Textes?', o: ['Wie die Golden Gate Bridge geplant, gebaut und eröffnet wurde', 'Wie man in San Francisco Urlaub macht', 'Warum Erdbeben entstehen', 'Das Leben von Joseph B. Strauss'], a: 0, why: 'Der Text erzählt von den Schwierigkeiten, vom Bau und von der Eröffnung der Brücke.' });
  g({ id: 'g22', t: 'choice', q: 'Viele Bewohner San Franciscos …', o: ['… rechneten am Anfang mit einem Fehlschlag.', '… wollten unbedingt eine orange Brücke.', '… halfen als Taucher mit.', '… waren gegen den Schiffsverkehr.'], a: 0, why: 'Viele befürchteten einen Fehlschlag, als 1933 die Arbeiten begannen.' });

  // ---- gliedern
  function gl(o) { q(Object.assign({ topic: 'gliedern', text: 'gg' }, o)); }
  gl({ id: 'l01', t: 'match', q: 'Welche Zwischenüberschrift passt zu welchem Sinnabschnitt? Achtung: Zwei passen nicht.', left: ['Abschnitt 1: Niemand hatte das gewagt, Gefahren, Zweifel', 'Abschnitt 2: Fundamente unter Wasser, Taucher, Senkkasten', 'Abschnitt 3: Pylone, Kabel, orange Farbe', 'Abschnitt 4: Eröffnung 1937, Wahrzeichen'], right: ['Ein großes Wagnis', 'Meisterhafte Ingenieurleistung', 'Stahl mit Stil', 'Ein grandioser Erfolg', 'Der große Fehlschlag', 'So viele Besucher wie noch nie'], a: [0, 1, 2, 3], why: '„Der große Fehlschlag“ ist falsch (der Bau gelang) und „So viele Besucher wie noch nie“ steht so nicht im Text.', tip: 'Lies jede Überschrift und frag: Steht das wirklich so im Text?' });
  gl({ id: 'l02', t: 'choice', q: 'Welche Zwischenüberschrift passt NICHT zum Golden-Gate-Text, weil sie etwas Falsches behauptet?', o: ['Der große Fehlschlag', 'Ein großes Wagnis', 'Stahl mit Stil', 'Ein grandioser Erfolg'], a: 0, why: 'Der Bau war kein Fehlschlag, sondern ein Erfolg. Viele hatten nur einen Fehlschlag befürchtet.' });
  gl({ id: 'l03', t: 'choice', q: 'Zu welchem Abschnitt passt „Stahl mit Stil“?', o: ['Abschnitt 3 – elegante Pylone aus Stahl, Art-déco', 'Abschnitt 1 – Gefahren am Golden Gate', 'Abschnitt 2 – Taucher und Senkkasten', 'Abschnitt 4 – Eröffnung'], a: 0, why: 'Abschnitt 3 beschreibt die eleganten Stahl-Pylone im Art-déco-Stil – Stahl mit Stil.' });
  gl({ id: 'l04', t: 'choice', q: 'Zu welchem Abschnitt passt „Meisterhafte Ingenieurleistung“?', o: ['Abschnitt 2 – die schwierigen Fundamente', 'Abschnitt 4 – die Eröffnung', 'Abschnitt 1 – die Zweifel', 'zu keinem'], a: 0, why: 'In Abschnitt 2 lösen die Ingenieure die schwierigste Aufgabe: das Fundament im tiefen Wasser.' });
  gl({ id: 'l05', t: 'choice', q: 'Warum passt „Ein großes Wagnis“ zu Abschnitt 1?', o: ['Noch nie hatte jemand so eine Brücke gewagt, und es gab viele Gefahren.', 'Weil die Brücke sehr groß ist.', 'Weil viele Besucher kamen.', 'Weil die Brücke orange ist.'], a: 0, why: 'Wagnis = etwas Gefährliches, bei dem man nicht weiß, ob es klappt.' });
  gl({ id: 'l06', t: 'choice', q: 'Was ist ein Sinnabschnitt?', o: ['Ein Teil des Textes, in dem es um eine Sache geht', 'Ein einzelner Satz', 'Die Überschrift', 'Ein Wort, das man nicht versteht'], a: 0, why: 'In einem Sinnabschnitt geht es um ein Thema – oft ist es ein Absatz.' });
  gl({ id: 'l07', t: 'choice', q: 'Was ist die beste Zwischenüberschrift für Abschnitt 2 des Computer-Textes (Rechenmaschinen im 17. Jahrhundert)?', text: 'computer', o: ['Rechnen mit Zahnrädern', 'Computer in der Hosentasche', 'Ein riesiger Rechner', 'Smartphones verändern alles'], a: 0, why: 'In Absatz 2 geht es um die ersten, mechanischen Rechenmaschinen mit Zahnrädern und Kurbeln.' });
  gl({ id: 'l08', t: 'match', q: 'Computer-Text: Welche Überschrift passt zu welchem Absatz?', text: 'computer', left: ['Absatz 1', 'Absatz 3', 'Absatz 4', 'Absatz 6'], right: ['Computer sind überall', 'Die Z3 von Konrad Zuse', 'Ein Riese namens ENIAC', 'Das Smartphone kommt', 'Computer in der Steinzeit'], a: [0, 1, 2, 3], why: '„Computer in der Steinzeit“ passt zu keinem Absatz – das ist erfunden.' });
  gl({ id: 'l09', t: 'mark', q: 'Markiere die Schlüsselwörter in Abschnitt 1 (tippe sie an). Nimm nur die wichtigsten – mindestens 5.', text: 'gg',
       passage: 'Noch nie hatte jemand gewagt, eine so breite Wasserstraße zu überbrücken. Die Gegend ist stark erdbebengefährdet, es wehen heftige Winde und reißende Strömungen ziehen durch die Meerenge. Viele Bewohner rechneten deshalb mit einem Fehlschlag, als am 5. Januar 1933 die ersten Maschinen anrückten.',
       keys: ['nie', 'gewagt', 'breite', 'Wasserstraße', 'erdbebengefährdet', 'Winde', 'Strömungen', 'Fehlschlag', '1933'], min: 5, why: 'Schlüsselwörter: noch nie gewagt, breite Wasserstraße, erdbebengefährdet, Winde, Strömungen, Fehlschlag, 1933. Kleine Wörter wie „die, und, es“ markierst du nicht.' });
  gl({ id: 'l10', t: 'mark', q: 'Markiere die Schlüsselwörter (mindestens 5).', text: 'gg',
       passage: 'Helmtaucher sprengten unter Wasser Löcher in den Grund der Bucht. Wegen der starken Gezeitenströmung konnten sie nur etwa 20 Minuten am Tag arbeiten. Danach bauten die Arbeiter einen Senkkasten, so groß wie ein Fußballfeld, und pumpten das Meerwasser heraus.',
       keys: ['Helmtaucher', 'sprengten', 'Löcher', 'Gezeitenströmung', '20', 'Minuten', 'Senkkasten', 'Fußballfeld', 'Meerwasser', 'pumpten'], min: 5, why: 'Wichtig sind: Helmtaucher, sprengten Löcher, Gezeitenströmung, 20 Minuten, Senkkasten, Fußballfeld, Meerwasser herausgepumpt.' });
  gl({ id: 'l11', t: 'choice', q: 'Wie viel solltest du markieren?', o: ['Wenige wichtige Wörter pro Abschnitt', 'Ganze Sätze', 'Jedes zweite Wort', 'Gar nichts, nur lesen'], a: 0, why: 'Nur wenige Schlüsselwörter – wenn alles markiert ist, sieht man das Wichtige nicht mehr.' });
  gl({ id: 'l12', t: 'multi', q: 'Welche Wörter sind gute Schlüsselwörter in diesem Satz? „Mit 227 Metern waren die Pylone lange Zeit die höchsten Brückentürme der Welt.“', o: ['227 Metern', 'Pylone', 'höchsten', 'Brückentürme', 'mit', 'die'], a: [0, 1, 2, 3], why: 'Zahl, Fachwort, „höchsten“ und „Brückentürme“ tragen die Aussage. „mit“ und „die“ sind kleine Füllwörter.' });

  // ---- zusammenfassen
  function z(o) { q(Object.assign({ topic: 'zusammen', text: 'gg' }, o)); }
  z({ id: 'z01', t: 'match', q: 'Abschnitt 2 – beantworte die W-Fragen: Was passt?', left: ['Wer?', 'Was?', 'Wo?', 'Warum nur 20 Minuten?'], right: ['Joseph B. Strauss und sein Team', 'feste Fundamente bauen', '350 m vom Ufer, 30 m tiefes Wasser', 'starke Gezeitenströmung', 'am 27. Mai 1937'], a: [0, 1, 2, 3], why: '„am 27. Mai 1937“ gehört zu Abschnitt 4 (Eröffnung).' });
  z({ id: 'z02', t: 'choice', q: 'Welche Zusammenfassung von Abschnitt 4 ist am besten?', o: ['Am 27. Mai 1937 wurde die Brücke nach vier Jahren eröffnet. 200 000 Menschen liefen am ersten Tag hinüber. Heute ist sie ein Wahrzeichen Amerikas.', 'Ich finde die Brücke sehr schön und will da auch mal hin.', 'Am 27. Mai 1937, nach nur vier Jahren Bauzeit, wurde die Brücke eröffnet. Chefingenieur Strauss hatte alle Befürchtungen widerlegt. Zur Eröffnung gingen rund 200 000 Menschen zu Fuß über die Brücke, am nächsten Tag fuhren 32 000 Autos …', 'Die Brücke ist orange.'], a: 0, why: 'Knapp, eigene Worte, die wichtigsten W-Fragen. Die zweite ist nur Meinung, die dritte ist abgeschrieben, die vierte gehört nicht zu Abschnitt 4.' });
  z({ id: 'z03', t: 'multi', q: 'Was gehört in eine gute Zusammenfassung? Kreuze alles Richtige an.', o: ['das Wichtigste', 'eigene Worte', 'kurze, klare Sätze', 'deine Meinung', 'ganze Sätze aus dem Text abschreiben', 'jede Kleinigkeit'], a: [0, 1, 2], why: 'Zusammenfassen = knapp, das Wichtigste, in eigenen Worten. Keine Meinung, nicht abschreiben, keine Kleinigkeiten.' });
  z({ id: 'z04', t: 'order', q: 'Bring die Sätze zu einer Zusammenfassung von Abschnitt 3 in eine sinnvolle Reihenfolge.', items: ['Auf den Fundamenten entstanden zwei 227 m hohe Stahl-Pylone.', 'Dann spannten Arbeiter zwei dicke Tragekabel über die Pylone.', 'An den Kabeln wurde die Fahrbahn befestigt.', 'Zum Schutz vor Rost bekam die Brücke einen orangen Anstrich.'], why: 'Erst die Pylone, dann die Kabel, dann die Fahrbahn, zum Schluss die Farbe – so wie im Text.' });
  z({ id: 'z05', t: 'gap', q: 'Ergänze die Zusammenfassung von Abschnitt 2: Chefingenieur {0} ließ zuerst die {1} bauen. Der südliche Pylon stand in {2} tiefem Wasser. Taucher konnten wegen der {3} nur 20 Minuten am Tag arbeiten. Ein {4} wurde leergepumpt und mit Beton gefüllt.',
      bank: ['Strauss', 'Fundamente', '30 m', 'Gezeitenströmung', 'Senkkasten', 'Morrow', 'Pylone', '227 m', 'Kälte'], a: [0, 1, 2, 3, 4], why: 'Morrow ist der Architekt der Farbe, 227 m ist die Höhe der Pylone.' });
  z({ id: 'z06', t: 'choice', q: 'Welche W-Frage beantwortet „1933“?', o: ['Wann?', 'Wo?', 'Wer?', 'Wie?'], a: 0, why: '1933 ist eine Zeitangabe – Wann?' });
  z({ id: 'z07', t: 'choice', q: 'Welche W-Frage beantwortet „mit einem Senkkasten so groß wie ein Fußballfeld“?', o: ['Wie?', 'Wann?', 'Wer?', 'Wo?'], a: 0, why: 'Es beschreibt die Art und Weise – Wie wurde das Fundament gebaut?' });
  z({ id: 'z08', t: 'match', q: 'Abschnitt 1 in Stichworten: Ordne zu.', left: ['Wann?', 'Wo?', 'Was?', 'Wie?'], right: ['1933', 'San Francisco', 'längste und höchste Brücke in einer Gegend mit Gefahren', 'großer Aufwand, hohe Anforderungen an die Konstruktion', 'Freiheitsstatue'], a: [0, 1, 2, 3], why: 'So steht es auch im Beispiel im Buch (Schritt 1).' });
  z({ id: 'z09', t: 'choice', q: 'In welcher Zeitform schreibst du die Zusammenfassung zum Golden-Gate-Text am besten?', o: ['wie der Text im Präteritum oder im Präsens – aber einheitlich', 'im Futur', 'jeder Satz in einer anderen Zeitform', 'in der Befehlsform'], a: 0, why: 'Wichtig ist, dass du bei einer Zeitform bleibst. Das Heft-Beispiel nutzt das Präteritum („wurde … gebaut“).' });

  // ---- woerter
  function w(o) { q(Object.assign({ topic: 'woerter' }, o)); }
  w({ id: 'w01', t: 'match', q: 'Was bedeuten die Fremdwörter aus dem Computer-Text?', text: 'computer', left: ['omnipräsent', 'mechanisch', 'überdimensioniert', 'kompakter', 'effizienter'], right: ['überall vorhanden', 'mit Zahnrädern und Kurbeln, ohne Strom', 'viel zu groß', 'kleiner, platzsparender', 'schafft mehr mit weniger Aufwand', 'sehr alt'], a: [0, 1, 2, 3, 4], why: '„sehr alt“ passt zu keinem der Wörter.' });
  w({ id: 'w02', t: 'choice', text: 'computer', q: '„Computer sind heute omnipräsent. Wir finden sie in der Schule, zu Hause, im Auto …“ – Was heißt omnipräsent?', o: ['Es gibt sie überall.', 'Sie sind sehr teuer.', 'Sie sind kaputt.', 'Sie sind neu.'], a: 0, why: 'Der nächste Satz erklärt es: in der Schule, zu Hause, im Auto … – also überall.' });
  w({ id: 'w03', t: 'choice', text: 'computer', q: '„Sie arbeiteten rein mechanisch: Zahnräder und Kurbeln drehten sich, Strom gab es dafür nicht.“ – mechanisch heißt …', o: ['mit beweglichen Teilen wie Zahnrädern, ohne Strom', 'mit Strom und Mikrochips', 'mit der Hand geschrieben', 'sehr schnell'], a: 0, why: 'Der Satz nach dem Doppelpunkt erklärt das Wort: Zahnräder, Kurbeln, kein Strom.' });
  w({ id: 'w04', t: 'choice', text: 'computer', q: '„Aus heutiger Sicht war er völlig überdimensioniert: riesig groß, aber er konnte viel weniger als ein Smartphone.“ – überdimensioniert heißt …', o: ['viel zu groß für das, was er kann', 'sehr klein', 'besonders schön', 'unsichtbar'], a: 0, why: 'Über-dimension-iert: die Dimensionen (Größe) sind „über“ – zu groß.' });
  w({ id: 'w05', t: 'choice', text: 'computer', q: '„Die Geräte wurden immer kompakter. Sie passten bald auf einen Schreibtisch, später in eine Tasche.“ – kompakter heißt …', o: ['kleiner und platzsparender', 'lauter', 'schwerer', 'bunter'], a: 0, why: 'Erst Schreibtisch, dann Tasche – sie werden kleiner.' });
  w({ id: 'w06', t: 'choice', text: 'computer', q: '„Sie wurden effizienter: Sie rechneten schneller und brauchten weniger Strom.“ – effizienter heißt …', o: ['sie schaffen mehr mit weniger Aufwand', 'sie sind langsamer', 'sie sind teurer', 'sie sind größer'], a: 0, why: 'Schneller rechnen und weniger Strom brauchen = mehr Leistung mit weniger Aufwand.' });
  w({ id: 'w07', t: 'choice', q: 'Wie klärst du am besten ein Fremdwort, ohne etwas nachzuschlagen?', o: ['Den ganzen Satz und die Sätze davor und danach lesen', 'Raten und weiterlesen', 'Das Wort weglassen', 'Das Wort laut wiederholen'], a: 0, why: 'Aus dem Satzzusammenhang: Oft erklären die Nachbarsätze das Wort.' });
  w({ id: 'w08', t: 'input', q: 'Zerlege das Wort „Chefingenieur“. Was ist das Grundwort?', a: ['Ingenieur'], why: 'Chef + Ingenieur. Das Grundwort steht hinten: Ein Chefingenieur ist ein Ingenieur (der der Chef ist).' });
  w({ id: 'w09', t: 'input', q: 'Was ist das Grundwort von „Rostschutzfarbe“?', a: ['Farbe'], why: 'Rost + Schutz + Farbe: eine Farbe, die vor Rost schützt.' });
  w({ id: 'w10', t: 'input', q: 'Was ist das Grundwort von „Gezeitenströmung“?', a: ['Strömung'], why: 'Gezeiten + Strömung: eine Strömung, die durch Ebbe und Flut (die Gezeiten) entsteht.' });
  w({ id: 'w11', t: 'match', q: 'Fachwörter zum Brückenbau: Was bedeuten sie?', text: 'gg', left: ['Pylon', 'Senkkasten', 'Gezeiten', 'Helmtaucher', 'Wahrzeichen'], right: ['hoher Turm der Brücke', 'großer Kasten im Wasser, mit Beton gefüllt', 'Ebbe und Flut', 'Taucher mit schwerem Helm', 'typisches Bauwerk einer Stadt', 'ein kleiner Spaten'], a: [0, 1, 2, 3, 4], why: '„ein kleiner Spaten“ passt zu keinem – das ist ein trowel aus Englisch!' });
  w({ id: 'w12', t: 'choice', q: 'Wo kannst du Fachbegriffe zum Brückenbau nachschlagen?', o: ['Im Lexikon oder mit einer Kinder-Suchmaschine wie blinde-kuh.de', 'Im Wörterbuch Englisch–Deutsch', 'Im Mathebuch', 'Nirgends'], a: 0, why: 'Fachbegriffe stehen im Lexikon oder im Internet (z. B. blinde-kuh.de).' });
  w({ id: 'w13', t: 'choice', q: 'Was heißt „vernietet“ (Stahlplatten, die miteinander vernietet sind)?', o: ['mit Metallbolzen (Nieten) fest verbunden', 'zusammengeklebt', 'angemalt', 'aufeinandergelegt'], a: 0, why: 'Nieten sind Metallbolzen, mit denen man Stahlplatten fest verbindet.' });
  w({ id: 'w14', t: 'choice', q: 'Was ist eine Hängebrücke?', o: ['Eine Brücke, deren Fahrbahn an Seilen hängt', 'Eine Brücke aus Holz', 'Eine Brücke, die man hochklappen kann', 'Eine Brücke nur für Fußgänger'], a: 0, why: 'Bei der Golden Gate Bridge hängt die Fahrbahn an senkrechten Seilen, die an den Tragekabeln befestigt sind.' });
  w({ id: 'w15', t: 'input', q: 'Ein anderes Wort für „omnipräsent“ (aus dem Arbeitsblatt): „Es gibt sie …“', a: ['überall', 'ueberall'], why: 'Computer sind heute omnipräsent: Es gibt sie überall.' });

  // ---- grafik
  function gr(o) { q(Object.assign({ topic: 'grafik', fig: 'bridge' }, o)); }
  gr({ id: 'r01', t: 'order', q: 'Bring die Schritte zum Entschlüsseln einer Grafik in die richtige Reihenfolge.', fig: null, items: ['Feststellen, worum es geht', 'Untersuchen, was sie darstellt (Vorgang, Konstruktion, Funktion, Lage)', 'Farben, Beschriftungen, Symbole prüfen', 'Aufschreiben, worüber sie informiert'], why: 'Die vier Schritte aus dem Methodenkasten.' });
  gr({ id: 'r02', t: 'multi', q: 'Was kann eine Grafik darstellen? Kreuze alles Richtige an.', fig: null, o: ['Zahlen, z. B. Größenverhältnisse', 'Konstruktionen und Funktionen, z. B. Bauwerke', 'Orts- und Lageangaben, z. B. Landkarten', 'Gerüche und Geräusche'], a: [0, 1, 2], why: 'Zahlen, Konstruktionen/Funktionen und Lageangaben – so steht es im Methodenkasten.' });
  gr({ id: 'r03', t: 'choice', q: 'Was zeigt die Grafik zur Golden Gate Bridge?', o: ['Die Maße der Brücke (Längen)', 'Wie viele Autos täglich fahren', 'Die Farbe der Brücke', 'Wie stabil die Brücke ist'], a: 0, why: 'Sie zeigt die Längen: 350 m + 1280 m + 350 m = 1980 m.' });
  gr({ id: 'r04', t: 'input', num: true, q: 'Wie lang ist das Mittelstück zwischen den beiden Pylonen? (in m)', a: ['1280'], why: 'Zwischen den Pylonen: 1280 m.' });
  gr({ id: 'r05', t: 'input', num: true, q: 'Wie lang ist die Brücke laut Grafik insgesamt? (in m)', a: ['1980'], why: '350 m + 1280 m + 350 m = 1980 m.', tip: 'Rechne die drei Teile zusammen.' });
  gr({ id: 'r06', t: 'input', num: true, q: 'Wie lang ist jedes der beiden Seitenteile? (in m)', a: ['350'], why: 'Links und rechts je 350 m.' });
  gr({ id: 'r07', t: 'multi', q: 'Welche Eigenschaften der Brücke kann man in der Grafik SEHEN? Kreuze alles Richtige an.', o: ['Sie ist sehr lang (1980 m).', 'Sie hat zwei Pylone.', 'Es ist eine Hängebrücke mit Tragekabeln.', 'Sie ist robust.', 'Sie ist orange.'], a: [0, 1, 2], why: 'Länge, zwei Pylone und die Kabel sieht man. „Robust“ kann man in einer Zeichnung nicht sehen – und die Grafik ist nicht farbig.' });
  gr({ id: 'r08', t: 'multi', q: 'Welche Sinnabschnitte im Text veranschaulicht die Grafik?', o: ['Abschnitt 1 (Spannweite und Höhe sollen Rekorde brechen)', 'Abschnitt 3 (Pylone und Tragekabel)', 'Abschnitt 4 (Eröffnung)'], a: [0, 1], why: 'In Abschnitt 1 geht es um die Dimensionen (im Buch steht dort „s. Abbildung S. 34“), in Abschnitt 3 um Pylone und Kabel, die man in der Grafik sieht.' });
  gr({ id: 'r09', t: 'choice', q: 'Welcher Satz fasst die Grafik am besten zusammen?', o: ['Die Grafik zeigt, dass die Golden Gate Bridge eine Hängebrücke mit zwei Pylonen ist. Sie ist 1980 m lang, zwischen den Pylonen sind es 1280 m.', 'Die Grafik zeigt, dass die Brücke robust, lang und hoch ist.', 'Die Brücke ist schön.', 'Die Grafik zeigt San Francisco.'], a: 0, why: 'Ein guter Text nennt, was die Grafik wirklich zeigt – mit den Zahlen.' });
  gr({ id: 'r10', t: 'match', q: 'Anforderungen und Lösungen der Brückenbauer: Was gehört zusammen?', fig: null, text: 'gg', left: ['sturmfest und erdbebensicher', 'passierbar für alle Schiffe', 'Pylon in 30 m tiefem Wasser', 'salziger Nebel lässt Stahl rosten'], right: ['elastische Hängebrücke', 'große Spannweite und Höhe', 'Senkkasten mit Beton', 'Rostschutzfarbe „International Orange“', 'graue Farbe'], a: [0, 1, 2, 3], why: 'Das ist die Tabelle aus Aufgabe 8 – „graue Farbe“ war gerade NICHT die Lösung.' });
  gr({ id: 'r11', t: 'choice', q: 'Die Brücke muss eine riesige Fahrbahn tragen. Welche Lösung fanden die Bauer?', fig: null, text: 'gg', o: ['Zwei fast meterdicke Tragekabel aus 27 572 Drähten', 'Viele Pfeiler im Wasser', 'Eine Fahrbahn aus Holz', 'Ballons'], a: 0, why: 'An den Tragekabeln hängt die gesamte Fahrbahn.' });
  gr({ id: 'r12', t: 'choice', q: 'Die Taucher hatten nur ruhiges Wasser zwischen Ebbe und Flut. Wie lösten sie das?', fig: null, text: 'gg', o: ['Sie arbeiteten nur die etwa 20 ruhigen Minuten am Tag.', 'Sie warteten auf den Winter.', 'Sie bauten eine Mauer gegen das Meer.', 'Sie arbeiteten nachts.'], a: 0, why: 'Wegen der Gezeitenströmung konnten sie nur etwa 20 Minuten am Tag arbeiten.' });
  gr({ id: 'r13', t: 'gap', q: 'Die Grafik informiert über die {0} der Brücke. Zwischen den beiden {1} sind es {2}, insgesamt ist die Brücke {3} lang.', bank: ['Maße', 'Pylonen', '1280 m', '1980 m', 'Farbe', 'Ufern', '227 m', '350 m'], a: [0, 1, 2, 3], why: 'Maße – Pylonen – 1280 m – 1980 m.' });

  // ---- diagramm
  function d(o) { q(Object.assign({ topic: 'diagramm' }, o)); }
  d({ id: 'd01', t: 'choice', chart: 'buch', q: 'Worum geht es in dem Balkendiagramm aus dem Buch?', o: ['Welche Geräte Schüler im Unterricht und in der Freizeit nutzen', 'Wie viel Geräte kosten', 'Wie lange Schüler lesen', 'Welche Apps am beliebtesten sind'], a: 0, why: 'Die Überschrift ist die Umfrage-Frage: „Welche Geräte nutzt du in der Schule oder in der Freizeit?“' });
  d({ id: 'd02', t: 'choice', chart: 'buch', q: 'Welches Gerät wird im Unterricht am häufigsten genutzt?', o: ['Computer (27 %)', 'Smartphone (22 %)', 'Tablet (5 %)'], a: 0, why: 'Computer 27 % – dann Smartphone 22 %, auf Platz 3 Tablet 5 %.' });
  d({ id: 'd03', t: 'choice', chart: 'buch', q: 'Welches Gerät wird in der Freizeit am häufigsten genutzt?', o: ['Smartphone (96 %)', 'Computer (73 %)', 'Tablet'], a: 0, why: '96 von 100 Befragten nutzen in der Freizeit ein Smartphone.' });
  d({ id: 'd04', t: 'input', num: true, chart: 'buch', q: 'Wie viele von 100 Befragten nutzen den Computer im Unterricht?', a: ['27'], why: '27 % = 27 von 100.' });
  d({ id: 'd05', t: 'choice', chart: 'buch', q: 'Was bedeutet „96 %“?', o: ['96 von 100 Befragten', '96 Geräte', '96 Minuten', '96 Schulen'], a: 0, why: 'Prozent heißt „von hundert“.' });
  d({ id: 'd06', t: 'choice', chart: 'buch', q: 'Was fällt auf, wenn man Schule und Freizeit vergleicht?', o: ['Alle Geräte werden in der Freizeit viel häufiger genutzt als im Unterricht.', 'In der Schule werden mehr Geräte genutzt.', 'Es gibt keinen Unterschied.', 'Tablets sind am beliebtesten.'], a: 0, why: 'Bei jedem Gerät ist der Freizeit-Balken viel länger.' });
  d({ id: 'd07', t: 'order', chart: 'buch', q: 'Bring die Geräte nach der Nutzung im Unterricht in eine Reihenfolge (am häufigsten zuerst).', items: ['Computer', 'Smartphone', 'Tablet'], why: '27 % – 22 % – 5 %.' });
  d({ id: 'd08', t: 'choice', chart: 'buch', q: 'Wofür steht die Legende („nutze ich im Unterricht“ / „nutze ich in der Freizeit“)?', o: ['Sie erklärt, was die beiden Balkenfarben bedeuten.', 'Sie nennt die Quelle.', 'Sie ist die Überschrift.', 'Sie zeigt die Zahlen.'], a: 0, why: 'Die Legende erklärt die Farben bzw. Symbole – Schritt 3 beim Grafiken-Entschlüsseln.' });
  d({ id: 'd09', t: 'input', num: true, chart: 'buch', q: 'Um wie viele Prozentpunkte wird das Smartphone in der Freizeit häufiger genutzt als im Unterricht? (96 − 22)', a: ['74'], why: '96 − 22 = 74.' });
  d({ id: 'd10', t: 'choice', chart: 'buch', q: 'Wer wurde befragt?', o: ['Schülerinnen und Schüler an Grundschulen und weiterführenden Schulen', 'Nur Lehrer', 'Eltern', 'Firmen, die Computer verkaufen'], a: 0, why: 'Das steht unter dem Diagramm bei der Befragung.' });
  d({ id: 'd11', t: 'gap', chart: 'buch', q: 'Lückentext: Im Unterricht wird am häufigsten der {0} genutzt ({1} von 100 Befragten). Auf Platz 3 steht das {2}. In der Freizeit greifen die Schüler am häufigsten zum {3}.', bank: ['Computer', '27', 'Tablet', 'Smartphone', '73', 'Fernseher', '96'], a: [0, 1, 2, 3], why: 'Computer – 27 – Tablet – Smartphone.' });
  d({ id: 'd12', t: 'choice', chart: 'lesen', q: 'Übungsdiagramm: Was wird am Wochenende am längsten gelesen?', o: ['Texte am Handy (45 min)', 'Bücher (35 min)', 'Zeitschriften/Comics (25 min)', 'Schulbuch (5 min)'], a: 0, why: 'Der längste Wochenend-Balken: Texte am Handy, 45 Minuten.' });
  d({ id: 'd13', t: 'choice', chart: 'lesen', q: 'Übungsdiagramm: Was wird am Schultag LÄNGER gelesen als am Wochenende?', o: ['Schulbuch', 'Bücher', 'Texte am Handy', 'Zeitschriften/Comics'], a: 0, why: 'Nur beim Schulbuch ist der Schultag-Balken länger (25 statt 5 min) – logisch!' });
  d({ id: 'd14', t: 'input', num: true, chart: 'lesen', q: 'Übungsdiagramm: Wie viele Minuten mehr werden am Wochenende Bücher gelesen als am Schultag?', a: ['15'], why: '35 − 20 = 15 Minuten.' });
  d({ id: 'd15', t: 'choice', chart: 'lesen', q: 'Übungsdiagramm: Warum darf man aus diesem Diagramm keine echten Schlüsse ziehen?', o: ['Die Zahlen sind ausgedacht – das steht in der Quelle.', 'Weil es bunt ist.', 'Weil es zu wenige Balken hat.', 'Man darf es doch.'], a: 0, why: 'Immer die Quelle prüfen: Hier steht, dass die Zahlen ausgedacht sind.' });

  // ---- computer text
  function c(o) { q(Object.assign({ topic: 'computer', text: 'computer' }, o)); }
  c({ id: 'c01', t: 'choice', q: 'Worum geht es im ersten Absatz?', o: ['Computer sind heute überall und haben viele Aufgaben.', 'Wie der erste Computer gebaut wurde', 'Was ein Smartphone kostet', 'Wer Konrad Zuse war'], a: 0, why: 'Absatz 1: Computer spielen im heutigen Alltag eine wichtige Rolle – man nutzt sie zum Schreiben, Rechnen, Lernen …' });
  c({ id: 'c02', t: 'multi', q: 'Wofür nutzt man Computer heute laut Absatz 1? Kreuze alles an, was im Text steht.', o: ['Schreiben', 'Rechnen', 'Lernen', 'Spielen', 'Nachrichten verschicken', 'Kochen'], a: [0, 1, 2, 3, 4], why: 'Kochen steht nicht im Text.' });
  c({ id: 'c03', t: 'choice', q: 'Wann wurden die ersten Rechenmaschinen gebaut?', o: ['im 17. Jahrhundert', '1941', '1946', '2007'], a: 0, why: 'Schon im 17. Jahrhundert (Schickard, Pascal).' });
  c({ id: 'c04', t: 'input', q: 'Wie hieß der Computer, den Konrad Zuse 1941 vorstellte?', a: ['Z3', 'die Z3', 'Z 3'], why: 'Die Z3 – der erste funktionsfähige programmierbare Computer.' });
  c({ id: 'c05', t: 'input', num: true, q: 'Wie viele Tonnen wog der ENIAC?', a: ['27'], why: 'Etwa 27 Tonnen – er füllte einen ganzen Saal.' });
  c({ id: 'c06', t: 'choice', q: 'Was machte die Computer kompakter und effizienter?', o: ['Transistoren und Mikrochips', 'Zahnräder', 'größere Säle', 'mehr Kurbeln'], a: 0, why: 'Mit Transistoren und Mikrochips wurden die Geräte kleiner und schneller.' });
  c({ id: 'c07', t: 'input', num: true, q: 'Seit welchem Jahr gibt es Smartphones, wie wir sie heute kennen?', a: ['2007'], why: 'Seit 2007.' });
  c({ id: 'c08', t: 'order', q: 'Bring die Entwicklung in die richtige zeitliche Reihenfolge.', items: ['mechanische Rechenmaschinen (17. Jh.)', 'Zuses Z3 (1941)', 'ENIAC (1946)', 'PCs in vielen Wohnungen (1980er)', 'Smartphones (2007)'], why: 'So erzählt es der Text Absatz für Absatz.' });
  c({ id: 'c09', t: 'match', q: 'Welche Information steht in welchem Absatz?', left: ['Absatz 2', 'Absatz 4', 'Absatz 5', 'Absatz 6'], right: ['Zahnräder und Kurbeln', 'ein Riese von 27 Tonnen', 'Mikrochips, PCs ab den 1980ern', 'Telefon, Kamera und Lexikon in einem', 'Computer im Weltall'], a: [0, 1, 2, 3], why: '„Computer im Weltall“ kommt im Text nicht vor.' });
  c({ id: 'c10', t: 'choice', q: 'Welche Aussage passt am besten zu einem Diagramm über die heutige Nutzung von Smartphones?', o: ['„Viele Menschen können sich ein Leben ohne sie kaum noch vorstellen.“ (Absatz 6)', '„Zahnräder und Kurbeln drehten sich.“ (Absatz 2)', '„Der ENIAC wog 27 Tonnen.“ (Absatz 4)', '„1941 stellte Konrad Zuse die Z3 vor.“ (Absatz 3)'], a: 0, why: 'Das Diagramm zeigt die heutige Nutzung – dazu passen Aussagen über heute (Absatz 1 und 6).' });
  c({ id: 'c11', t: 'gap', q: 'Zusammenfassung: In dem Sachtext geht es um die Herkunft der {0} und um ihre Rolle heute. Die ersten Rechenmaschinen arbeiteten {1}. Später waren Computer riesig und {2}. Durch Mikrochips wurden sie {3} und effizienter. Heute sind sie {4}.', bank: ['Computer', 'mechanisch', 'überdimensioniert', 'kompakter', 'omnipräsent', 'Smartphones', 'elektrisch', 'langsamer'], a: [0, 1, 2, 3, 4], why: 'So kann eine Zusammenfassung mit den Fremdwörtern aussehen.' });

  DD.TEST_SIZE = 14;
  DD.ROUND_SIZE = 10;
})(typeof window !== 'undefined' ? window : globalThis);
