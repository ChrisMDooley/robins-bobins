/*
 * registry.js — every Robin's Bobins app, in one list.
 *
 * Adding an app = add its folder under apps/ and one entry here.
 * Which child SEES which app is decided per child (Parent Mode → "Apps").
 *
 *   id             stable, never rename (it is stored in coin/activity records)
 *   path           the app's start page, relative to the platform root (apps in this repo)
 *   url            instead of path: an app with its own repository, e.g. '../europa-trainer/'
 *   storagePrefix  localStorage prefix the app uses for its own data (for backups)
 *   bridge         optional global with { sync(RB, childId), cardInfo(childId) } for apps
 *                  that keep their own ledger (Diktat did before the platform existed)
 */
(function (root) {
  'use strict';
  var R = root.RB.apps;

  R.register({
    id: 'diktat',
    title: 'Diktat Trainer',
    subject: 'Deutsch',
    icon: '🔊',
    color: '#1F6F8B',
    path: 'apps/diktat/index.html',
    storagePrefix: 'diktat-trainer:',
    bridge: 'RBDiktat'
  });

  // Sachunterricht: Bundesländer, Wappen, Nachbarländer, Hessen, Kartenkunde (for Alex, Klasse 4).
  R.register({
    id: 'geo',
    title: 'Deutschland & Hessen',
    subject: 'Sachunterricht',
    icon: '🗺️',
    color: '#3E8A5E',
    path: 'apps/geo/index.html',
    storagePrefix: 'rb-geo:',
    bridge: 'RBGeo',
    grantTo: ['alex']        // switched on for Alex once; Elternbereich can change it afterwards
  });

  // Erdkunde: Europe for the Europa-Arbeit (Lukas, Klasse 6). Its OWN repository and site
  // (github.com/ChrisMDooley/europa-trainer → chrismdooley.github.io/europa-trainer/).
  // Same site as Robin's Bobins, so it shares the family PIN, children, Robin and backups.
  R.register({
    id: 'europa',
    title: 'Europa-Trainer',
    subject: 'Erdkunde',
    icon: '🌍',
    color: '#2F6DB5',
    url: '../europa-trainer/',
    storagePrefix: 'europa-trainer:',
    bridge: 'RBEuropa',          // card line, from ../europa-trainer/rb-card.js (optional)
    grantTo: ['lukas']
  });

  // Bruch-Bobins (fractions, Klasse 6) — own repository, like Europa-Trainer.
  R.register({
    id: 'bruch',
    title: 'Bruch-Bobins',
    subject: 'Mathe',
    icon: '🍕',
    color: '#E0673B',
    url: '../bruch-bobins/',
    storagePrefix: 'bruch-bobins:',
    bridge: 'RBBruch',           // card line, from ../bruch-bobins/rb-card.js (optional)
    grantTo: ['lukas']
  });

  // Musik-Bobins (Musiktest 4.11.2026) — own repository, like Europa-Trainer.
  R.register({
    id: 'musik',
    title: 'Musik-Bobins',
    subject: 'Musik',
    icon: '🎵',
    color: '#7B5EA7',
    url: '../musik-bobins/',
    storagePrefix: 'musik-bobins:',
    bridge: 'RBMusik',           // card line, from ../musik-bobins/rb-card.js (optional)
    grantTo: ['lukas']
  });

  // English-Bobins (Englisch, Green Line 1/2) — own repository, like Europa-Trainer.
  R.register({
    id: 'english',
    title: 'English-Bobins',
    subject: 'Englisch',
    icon: '🇬🇧',
    color: '#1E3A6E',
    url: '../english-bobins/',
    storagePrefix: 'english-bobins:',
    bridge: 'RBEnglish',         // card line, from ../english-bobins/rb-card.js (optional)
    grantTo: ['lukas']
  });

  // Biologie-Bobins (Biologie Klasse 6, Lernkontrolle Nr. 1) — own repository, like Europa-Trainer.
  R.register({
    id: 'biologie',
    title: 'Biologie-Bobins',
    subject: 'Biologie',
    icon: '🌿',
    color: '#3E9A62',
    url: '../biologie-bobins/',
    storagePrefix: 'biologie-bobins:',
    bridge: 'RBBiologie',        // card line, from ../biologie-bobins/rb-card.js (optional)
    grantTo: ['lukas']
  });

  // Deutsch-Bobins (Deutsch Klasse 6: Sachtexte & Diagramme erschließen) — in this repo, like Geo.
  R.register({
    id: 'deutsch',
    title: 'Deutsch-Bobins',
    subject: 'Deutsch',
    icon: '📖',
    color: '#9C3A22',
    path: 'apps/deutsch/index.html',
    storagePrefix: 'rb-deutsch:',
    bridge: 'RBDeutsch',
    grantTo: ['lukas']
  });

  // Mathe-Bobins (Mathe Klasse 4: malnehmen, teilen, Geodreieck, spiegeln, Umfang & Fläche) — in this repo, like Geo.
  R.register({
    id: 'mathe',
    title: 'Mathe-Bobins',
    subject: 'Mathe',
    icon: '🧮',
    color: '#C9772B',
    path: 'apps/mathe/index.html',
    storagePrefix: 'rb-mathe:',
    bridge: 'RBMathe',
    grantTo: ['alex']
  });

  // Starter for new apps. Hidden from children; open apps/_template/?child=lukas to try it.
  R.register({
    id: 'template',
    title: 'Neue App',
    subject: 'Vorlage',
    icon: '🧪',
    color: '#6E6472',
    path: 'apps/_template/index.html',
    storagePrefix: 'rb-template:',
    hidden: true
  });
})(typeof window !== 'undefined' ? window : globalThis);
