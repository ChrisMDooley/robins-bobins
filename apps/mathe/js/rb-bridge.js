/*
 * rb-bridge.js — the line on Mathe-Bobins' card on the Robin's Bobins home screen.
 * Coins and activities go straight into the platform, so there is nothing to sync.
 */
(function (root) {
  'use strict';
  root.RBMathe = {
    cardInfo: function (childId) {
      var doc = null;
      try { doc = JSON.parse(localStorage.getItem('rb-mathe:' + childId) || 'null'); } catch (e) { doc = null; }
      if (!doc) return 'Neu: Malnehmen, Geodreieck, Spiegeln';
      var day = new Date().toDateString();
      var n = doc.rounds.filter(function (r) { return new Date(r.endedAt).toDateString() === day; }).reduce(function (a, r) { return a + r.n; }, 0);
      return n ? 'Heute ' + n + ' Aufgaben gerechnet' : 'Malnehmen, Geodreieck, Spiegeln';
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
