/*
 * rb-bridge.js — the line on Deutsch-Bobins' card on the Robin's Bobins home screen.
 * Coins and activities go straight into the platform, so there is nothing to sync.
 */
(function (root) {
  'use strict';
  root.RBDeutsch = {
    cardInfo: function (childId) {
      var doc = null;
      try { doc = JSON.parse(localStorage.getItem('rb-deutsch:' + childId) || 'null'); } catch (e) { doc = null; }
      if (!doc) return 'Neu: Sachtexte & Diagramme';
      var day = new Date().toDateString();
      var n = doc.rounds.filter(function (r) { return new Date(r.endedAt).toDateString() === day; }).reduce(function (a, r) { return a + r.n; }, 0);
      return n ? 'Heute ' + n + ' Aufgaben geübt' : 'Sachtexte & Diagramme';
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
