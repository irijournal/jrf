/* The record may be open in several windows of one browser. The store joins what they write (src/core/store.js). This part
   notices that another window has written, takes it over as soon as the reader returns to this one, and draws the screen
   again, so that no screen goes on with old figures. */
(function (J) {
  'use strict';
  var U = J.UI, A = J.accounts, REG = J.BRAND.storage.registry, typed = 0, due = false, timer = null, gone = false;
  function seen() { return document.visibilityState !== 'hidden'; }
  /* A paper, a set or a dialog keeps its place; it works on the same record and needs no new screen */
  function engaged() { var s = J.session; return !!document.querySelector('.scrim') || !!(s && s.ids && !s.done && /^#quiz/.test(location.hash)); }
  function look() {
    clearTimeout(timer); if (!due || !seen()) return;
    if (engaged() || Date.now() - typed < 10000) { timer = setTimeout(look, 2000); return; }
    due = false; if (!document.querySelector('.shell')) return; U.applyPrefs(); U.route();
  }
  J.on('joined', function () { due = true; clearTimeout(timer); timer = setTimeout(look, 60); });
  /* Back in this window: what was typed here before is older than what was done elsewhere */
  function back() { if (!seen()) return; if (gone) { location.reload(); return; } if (J.refresh()) typed = 0; look(); }
  function link(a) { return a ? (a.cloud || '') + '|' + (a.out || '') : 'none'; }
  window.addEventListener('storage', function (e) {
    J.heard(e.key, e.newValue); if (e.key === J.recordKey && seen()) setTimeout(J.refresh, 60);
    if (e.key !== REG || !A.ok) return; var was = link(A.active()); A.relist();
    if (was !== link(A.active()) && was !== 'none') { gone = true; if (!seen() || !document.hasFocus()) location.reload(); }       // connected, signed out or removed in another window
  });
  document.addEventListener('input', function () { typed = Date.now(); }, true);
  document.addEventListener('visibilitychange', back); window.addEventListener('focus', back); window.addEventListener('pageshow', back);
})(window.JRF);
