/* The way into the account. This small part is loaded with the page. It decides whether accounts are offered here at all,
   notices when the reader comes back from Google or from a link in a message, shows the state of the synchronisation in
   the header, and loads the rest (bundle `cloud`) only when it is needed. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, A = J.accounts, CFG = window.JRF_CLOUD || J.BRAND.cloud || {}, G = (J.gate = {});
  var SCREENS = ['sign-in', 'register', 'reset', 'workspace', 'workspace-profile', 'workspace-move', 'workspace-backup', 'workspace-versions', 'workspace-devices', 'workspace-activity', 'workspace-students', 'workspace-student'];
  J.cloudConfig = { url: String(CFG.url || '').replace(/\/+$/, ''), key: String(CFG.key || '') };
  J.cloudOn = function () { return !!(J.cloudConfig.url && J.cloudConfig.key && A && A.ok && J.BUNDLE.base && /^https?:$/.test(location.protocol) && !(window.claude && typeof window.claude.use === 'function')); };

  /* ---------- the state, and its mark beside the account ---------- */
  var ST = J.cloudState = { state: 'off', why: '', at: 0 };
  var WORDS = { opening: 'Connecting with the account', working: 'Synchronising', synced: 'Everything is stored in the account', waiting: 'No connection; changes are kept here and sent later', held: 'Changes from another device wait until you have finished here', resting: 'Another window of this browser is synchronising', ask: 'A question has to be answered before synchronising', full: 'This browser has no room left for the record', fresh: 'This record is not yet in the account', 'signed-out': 'Signed out of the account', stopped: 'Synchronisation has stopped' };
  J.cloudSet = function (state, why, more) { ST.state = state; ST.why = why || ''; for (var k in more || {}) ST[k] = more[k]; J.emit('cloud', ST); mark(); };
  J.cloudWords = function () { return WORDS[ST.state] || ''; };
  function kind() { return { synced: 'good', resting: 'good', working: 'busy', opening: 'busy', held: 'busy', waiting: 'wait' }[ST.state] || 'bad'; }
  J.cloudDot = function () { return h('span', { class: 'cloud-dot ' + kind(), 'aria-hidden': 'true' }); };
  var host = null;
  function mark(el) {
    host = el || host; if (!host) return; var old = host.querySelector('.cloud-dot'), a = A.active(); if (old) old.remove(); if (ST.state === 'off' || !a) return;
    host.appendChild(J.cloudDot()); host.setAttribute('aria-label', 'Account: ' + a.name + '. ' + J.cloudWords()); host.title = J.cloudWords(); host.href = a.cloud ? '#workspace' : '#account';
  }
  G.mark = mark;

  /* ---------- coming back from a sign-in ---------- */
  /* The answer is taken out of the address at once: it can be used a single time and must not stay in the history. */
  G.read = function () {
    var q = new URLSearchParams(location.search), f = new URLSearchParams(/[=&]/.test(location.hash) ? location.hash.slice(1) : ''), o = null, inv = /^#join-([\w-]{4,40})$/.exec(location.hash);
    if (inv) { try { localStorage.setItem('ctrl-jrf-invite', inv[1].toUpperCase()); } catch (e) {} G.want = 'register'; history.replaceState(null, '', location.pathname + '#register'); }
    if (q.get('error') || f.get('error') || f.get('error_code')) o = { error: f.get('error_description') || q.get('error_description') || q.get('error') || f.get('error') || '', code: f.get('error_code') || q.get('error_code') || '' };
    else if (q.get('code')) o = { code: q.get('code') };
    else if (f.get('access_token')) o = { access: f.get('access_token'), refresh: f.get('refresh_token') || '', type: f.get('type') || '' };
    else if (q.get('token_hash')) o = { hash: q.get('token_hash'), type: q.get('type') || 'email' };
    if (o) history.replaceState(null, '', location.pathname + '#today');
    return o;
  };
  /* Called before the first screen. True: the account has taken over and calls `go` itself. */
  G.begin = function (go) {
    if (!J.cloudOn()) return false; var back = G.read(); if (!back) return false;
    var splash = document.getElementById('splash'); if (splash) splash.remove();
    var wait = h('main', { class: 'login' }, h('div', { class: 'login-mid' }, h('div', { class: 'login-card' }, h('h1', null, 'Opening your account'), U.loading()))); document.body.appendChild(wait);
    function on() { wait.remove(); go(); }
    J.need(['cloud']).then(function () { J.cloudAuth.returned(back, on, wait); }, function () { on(); U.toast('The sign-in could not be completed without a connection. Please try again.', 6000); }); return true;
  };
  /* Called after the first screen. */
  G.wake = function () {
    if (!J.cloudOn()) return; var a = A.active(), open = false; try { open = !!localStorage.getItem('ctrl-jrf-auth:new'); } catch (e) {}
    if (!(a && a.cloud) && !open) return; if (a && a.cloud) J.cloudSet('opening');
    var load = function () { J.need(['cloud']).then(function () { if (a && a.cloud) J.cloudAuth.start(); else J.cloudAuth.resume(); }, function () { J.cloudSet('waiting', 'network'); window.addEventListener('online', load, { once: true }); }); };
    if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 1500 }); else setTimeout(load, 300);
  };

  /* ---------- the screens, drawn by the bundle ---------- */
  SCREENS.forEach(function (name) {
    J.V[name] = function (root, param) {
      if (!J.cloudOn()) { root.classList.add('narrow'); root.appendChild(U.empty('Accounts are not connected on this copy', 'Your record is kept in this browser. To use it on another device, download a backup here and restore it there.', h('a', { class: 'btn primary', href: '#account' }, 'Open the account page'))); return; }
      U.later(root, /student/.test(name) ? ['owner'] : ['cloud'], function (b) { J.VC[name](b, param); });
    };
  });
})(window.JRF);
