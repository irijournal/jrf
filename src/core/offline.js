/* Installation, offline copies and update notices. Only the published site registers a service worker; the single-file
   copies are complete in themselves. */
(function (J) {
  'use strict';
  var O = (J.offline = { on: false, waiting: null, prompt: null });
  var PACK = J.BRAND.slug + '-packs';
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); O.prompt = e; J.emit('offline'); });
  O.supported = function () { return !!(J.BUNDLE.base && 'serviceWorker' in navigator && window.caches && /^https?:$/.test(location.protocol)); };
  function url(name) { return J.BUNDLE.base + name + '.js?v=' + J.BUNDLE.build; }
  O.units = function () { return J.bundleNames().filter(function (n) { return n.indexOf('notes-') === 0; }); };
  O.app = function () { return J.bundleNames().filter(function (n) { return n !== 'core' && n.indexOf('notes-') !== 0 && (n !== 'supabase' && n !== 'cloud' && n !== 'owner' || J.cloudOn()); }); };
  /* Names of the bundles already stored for the present edition */
  O.saved = function () {
    if (!window.caches) return Promise.resolve([]);
    return caches.open(PACK).then(function (c) { return c.keys(); }).then(function (ks) { var have = ks.map(function (r) { return r.url; }); return J.bundleNames().filter(function (n) { return have.some(function (x) { return x.indexOf('/' + url(n)) >= 0; }); }); });
  };
  O.save = function (names, step) {
    return caches.open(PACK).then(function (c) {
      var i = 0;
      function one() { if (i >= names.length) return; var n = names[i++]; return c.match(url(n)).then(function (m) { return m || c.add(url(n)); }).then(function () { if (step) step(i, names.length); return one(); }); }
      return one();
    }).then(function () { return caches.open(PACK); }).then(function (c) {        // copies of earlier editions are dropped once the new ones are in place
      return c.keys().then(function (ks) { return Promise.all(ks.filter(function (r) { return r.url.indexOf('v=' + J.BUNDLE.build) < 0 && names.some(function (n) { return r.url.indexOf('/' + n + '.js') >= 0; }); }).map(function (r) { return c.delete(r); })); });
    });
  };
  O.drop = function (names) { return caches.open(PACK).then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.filter(function (r) { return names.some(function (n) { return r.url.indexOf('/' + n + '.js') >= 0; }); }).map(function (r) { return c.delete(r); })); }); }); };
  O.update = function () { if (O.waiting) O.waiting.postMessage('activate-now'); };
  J.offlineInit = function () {
    if (!O.supported()) return;
    var had = !!navigator.serviceWorker.controller, reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (had && !reloading) { reloading = true; J.save(true); location.reload(); } had = true; });
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      O.on = true;
      function found(w) { if (!w || !navigator.serviceWorker.controller) return; O.waiting = w; J.emit('offline'); J.UI.toast(J.UI.h('span', null, 'A new content edition is ready. ', J.UI.h('button', { class: 'linkish', style: { color: 'inherit', pointerEvents: 'auto' }, onclick: O.update }, 'Update now')), 12000); }
      if (reg.waiting) found(reg.waiting);
      reg.addEventListener('updatefound', function () { var w = reg.installing; w.addEventListener('statechange', function () { if (w.state === 'installed') found(w); }); });
      setInterval(function () { reg.update().catch(function () {}); }, 6 * 3600000);
    }).catch(function () {});
    window.addEventListener('offline', function () { J.UI.toast('You are offline. Sections already opened or saved remain available.'); });
  };
})(window.JRF);
