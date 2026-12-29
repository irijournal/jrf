/* Start-up: preferences, account, shell, then the first screen. */
(function (J) {
  'use strict';
  var U = J.UI;
  function start() {
    U.applyPrefs();
    if (!J.gate.begin(go)) go();
  }
  function go() {
    var need = J.accounts && J.accounts.needsLogin();
    if (need) { U.loginScreen(need, run); return; }
    run();
  }
  function run() {
    var splash = document.getElementById('splash'); if (splash) splash.remove();
    U.buildShell();
    J.on('badge', function (b) { U.toast('Milestone reached: ' + b.t.charAt(0).toLowerCase() + b.t.slice(1)); });
    J.on('toast', function (x) { U.toast(x.t); });
    window.addEventListener('hashchange', U.route);
    J.checkBadges(true); J.weeklyCopy();
    U.route();
    if (J.syncInit) J.syncInit();
    J.gate.wake();
    if (J.offlineInit) J.offlineInit();
    // Save on hide so nothing is lost when the phone locks
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') J.save(true); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window.JRF);
