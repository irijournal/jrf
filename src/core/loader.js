/* Loads content and feature bundles on demand. The published site ships a small core and fetches the rest when a
   screen needs it; the single-file copies already contain every bundle, so the same calls resolve at once. */
(function (J) {
  'use strict';
  var have = (J.loaded = J.loaded || {}), waiting = {};
  J.BUNDLE = J.BUNDLE || { base: '', build: '', needs: {} };

  function one(name) {
    if (have[name]) return Promise.resolve();
    if (waiting[name]) return waiting[name];
    var deps = (J.BUNDLE.needs || {})[name] || [];
    waiting[name] = J.need(deps).then(function () {
      if (have[name]) return;
      if (!J.BUNDLE.base) throw new Error('The “' + name + '” section is missing from this copy.');
      return new Promise(function (ok, fail) {
        var s = document.createElement('script');
        s.src = J.BUNDLE.base + name + '.js?v=' + J.BUNDLE.build;
        s.onload = function () { have[name] = 1; ok(); };
        s.onerror = function () { s.remove(); fail(new Error(navigator.onLine === false ? 'You are offline and this section has not been saved on this device yet.' : 'This section could not be downloaded.')); };
        document.head.appendChild(s);
      });
    }).then(function () { delete waiting[name]; J.emit('bundle', name); }, function (e) { delete waiting[name]; throw e; });
    return waiting[name];
  }
  J.need = function (names) {
    names = [].concat(names || []);
    return Promise.all(names.map(one)).then(function () {});
  };
  J.ready = function (names) { return [].concat(names || []).every(function (n) { return have[n]; }); };
  J.bundleNames = function () { return Object.keys(J.BUNDLE.needs || {}); };
  /* Quietly fetch bundles the reader is likely to open next. */
  J.prefetch = function (names) {
    var go = function () { J.need(names).catch(function () {}); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 1200);
  };
})(window.JRF);
