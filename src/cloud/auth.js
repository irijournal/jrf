/* The account of the reader: signing in and out, the session of this device, and the connection between the engine
   (src/cloud/engine.js) and the running app. Passwords go straight to the account service and are never stored here.

   Every record in this browser belongs to an entry of the list `jrf-accounts-v1`. An entry that is connected carries the
   id of its account (`cloud`), and its session lies under `ctrl-jrf-auth:<entry>`. A session that has not yet been given
   to an entry lies under `ctrl-jrf-auth:new`.

   There are two forms (src/brand.js). In the complete one the functions of the database open the session, and engine.js
   synchronises single entries. In the simple one (PLAIN) there is only a table with one row for each record, and
   mirror.js joins the row with the record of this browser. Everything that needs a function of the database is left out
   there: names of devices, backups in the account, approval of accounts and the administration of students. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, A = J.accounts, C = J.cloud, CFG = J.cloudConfig, X = J.cloudAuth = { info: null, engine: null }, NEW = 'ctrl-jrf-auth:new', FLOW = 'ctrl-jrf-auth-flow', INVITE = 'ctrl-jrf-invite', DEVICE = 'ctrl-jrf-device';
  var PLAIN = !!CFG.table, sb = null, sbKey = '', own = false, live = false, channel = null, post = null, typed = null, typedAt = 0, drawn = 0, used = 0, looked = 0, retry = null, starting = null, resting = false, urgent = false;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function keyOf(id) { return 'ctrl-jrf-auth:' + id; }
  function here() { return location.origin + location.pathname; }
  function fault(code) { var e = new Error(code); e.code = code; return e; }

  /* ---------- what is said when something fails ---------- */
  var SAY = {
    network: 'There is no connection to the account service. Your work is kept in this browser.', busy: 'The account service did not answer in time. Please try again in a moment.',
    invalid_credentials: 'The address or the password is not right.', email_not_confirmed: 'This address has not been confirmed yet. Open the link in the message that was sent to it.', 'email-unconfirmed': 'This address has not been confirmed yet. Open the link in the message that was sent to it.',
    user_already_exists: 'There is already an account with this address. Sign in, or set a new password.', email_exists: 'There is already an account with this address. Sign in, or set a new password.', weak_password: 'Choose a longer password. At least eight characters are needed, and common words are refused.', same_password: 'This is already your password. Choose another one.',
    over_email_send_rate_limit: 'Several messages were sent within a short time. Wait an hour before asking for another one, or continue with Google.', over_request_rate_limit: 'There were too many attempts. Wait a few minutes and try again.', email_address_not_authorized: 'The platform cannot send messages to this address yet. Continue with Google, or write to the owner of the platform.', email_address_invalid: 'This address cannot be used. Check its spelling.', validation_failed: 'Check the address and the password.',
    signup_disabled: 'New accounts are not being opened at present.', otp_expired: 'This link has expired or has already been used. Ask for a new one.', flow_state_not_found: 'The sign-in was started in another browser or has expired. Please start it again here.', bad_code_verifier: 'The sign-in was started in another browser. Please start it again here.', access_denied: 'The sign-in was cancelled.', provider_disabled: 'Google sign-in has not been set up for this platform yet.', session_not_found: 'Your session has ended. Please sign in again.',
    'signed-out': 'Your session has ended. Sign in again to go on synchronising.', 'device-revoked': 'This device was signed out from another device. Sign in again to use the account here.', 'account-pending': 'Your registration has not been approved yet.', 'account-paused': 'The owner has paused this account. Nothing in it has been deleted.', 'account-leaving': 'This account is about to be deleted, so nothing new is stored in it.',
    'not-owner': 'Only the owner of the platform can do this.', 'name-missing': 'Enter a name.', 'owner-stays': 'The account of the owner cannot be deleted from here.', 'too-many-backups': 'There are already fifty backups made by hand. Delete one of them first.', 'snapshot-unknown': 'This backup no longer exists.', 'conflict-unknown': 'These two versions have already been settled on another device.', 'version-unknown': 'This version is no longer kept.', 'email-invalid': 'This is not a valid address.', 'already-registered': 'There is already an account with this address.', 'student-unknown': 'This account no longer exists.', 'no-space': 'This browser has no room left to store the record.', 'too-large': 'One entry is too large to be stored.', full: 'This browser has no room left to store the record.'
  };
  if (PLAIN) {
    SAY.over_email_send_rate_limit = 'The account service has reached its limit for messages. Wait an hour before asking for another one.';
    SAY.email_address_not_authorized = 'The platform cannot send messages to this address yet. The maintainer has to set up a sender for messages first.';
    SAY['account-empty'] = 'The account holds no record any more. It was removed there, perhaps from another device. The record in this browser is complete.';
    SAY['no-table'] = 'The table of the records was not found in the account service. The maintainer has to set it up.';
    SAY.refused = 'The account service does not allow this device to reach the record. Sign out and sign in again.';
  }
  X.say = function (e) { var c = (e && (e.code || e.why)) || ''; return SAY[c] || (/provider is not enabled/i.test(e && e.message || '') ? SAY.provider_disabled : 'The account service answered with an error' + (c ? ' (' + String(c).slice(0, 60) + ')' : '') + '. Please try again.'); };
  /* Turns the errors of the service into one form: { code } */
  function read(e, status) {
    if (e && e.code && SAY[e.code] && !e.status) return e; var m = String(e && e.message || e || ''); status = status || (e && e.status) || 0;
    if (/^[a-z]+(-[a-z]+)+$/.test(m)) return fault(m); if (e && e.name === 'AuthRetryableFetchError' || /Failed to fetch|NetworkError|Load failed|fetch failed|timed? ?out/i.test(m) || (e && !status && /TypeError|AbortError/.test(String(e.name) + m))) return fault('network');
    if (/^(42P01|PGRST205)$/.test(e && e.code || '')) return fault('no-table'); if ((e && e.code) === '42501') return fault('refused');
    if (/provider is not enabled/i.test(m)) return fault('provider_disabled'); if (status === 429) return fault((e && e.code) || 'over_request_rate_limit'); if (status >= 500) return fault('busy'); if (status === 401 || /JWT|jwt expired/i.test(m) && status === 403) return fault('signed-out');
    if (/refresh_token|session_not_found|session_expired|user_not_found/.test(e && e.code || '')) return fault('signed-out'); var o = fault((e && e.code) || 'unknown'); o.message = m; return o;
  }
  function done(r) { if (r && r.error) throw read(r.error); return r && r.data; }

  /* ---------- the service ---------- */
  function client(key, link) {
    return J.createClient(CFG.url, CFG.key, {
      auth: { storageKey: key, storage: window.localStorage, persistSession: !link, autoRefreshToken: !link, detectSessionInUrl: false, flowType: link ? 'implicit' : 'pkce' },
      global: { fetch: function (u, o) { o = Object.assign({}, o); if (document.visibilityState === 'hidden' && typeof o.body === 'string' && o.body.length < 60000) o.keepalive = true; return fetch(u, o); } }
    });
  }
  /* Links in messages may be opened in another browser than the one that asked for them */
  function byLink() { return client(NEW + '-link', true); }
  function use(key) { if (sb) { try { sb.auth.stopAutoRefresh(); sb.removeAllChannels(); } catch (e) {} } channel = null; live = false; sb = client(key); sbKey = key; return sb; }
  function deviceId() { var d = ls(DEVICE); if (!d) { d = C.newId(); ls(DEVICE, d); } return d; }
  X.deviceId = deviceId;
  function platform() { var a = navigator.userAgent || ''; return /iPhone/.test(a) ? 'iPhone' : /iPad|Macintosh.*Mobile/.test(a) || (/Macintosh/.test(a) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(a) ? (/Mobile/.test(a) ? 'Android phone' : 'Android tablet') : /Windows/.test(a) ? 'Windows' : /CrOS/.test(a) ? 'Chromebook' : /Mac/.test(a) ? 'Mac' : /Linux/.test(a) ? 'Linux' : 'Unknown system'; }
  function browser() { var a = navigator.userAgent || ''; return /Edg/.test(a) ? 'Edge' : /OPR|Opera/.test(a) ? 'Opera' : /SamsungBrowser/.test(a) ? 'Samsung Internet' : /Firefox|FxiOS/.test(a) ? 'Firefox' : /CriOS|Chrome|Chromium/.test(a) ? 'Chrome' : /Safari/.test(a) ? 'Safari' : 'Browser'; }
  function raw(name, args) { return sb.rpc(name, args).then(function (r) { if (r.error) throw read(r.error, r.status); return r.data; }, function (e) { throw read(e); }); }
  var again = null;
  /* A session that has just expired is renewed once, and the call is made again */
  function renewed(call) {
    if (!sb) return Promise.reject(fault('signed-out'));
    return call().catch(function (e) {
      if (e.code !== 'signed-out') throw e;
      again = again || sb.auth.refreshSession().then(function (r) { again = null; if (r.error || !r.data.session) throw read(r.error || fault('signed-out')); }, function (x) { again = null; throw read(x); });
      return again.then(call);
    });
  }
  /* A call to the account */
  function rpc(name, args) { args = Object.assign({ p_device: deviceId() }, args); return renewed(function () { return raw(name, args); }); }
  X.rpc = rpc;
  X.platform = function () { if (PLAIN) return Promise.resolve({ registration: 'open' }); if (!sb) use(NEW); return raw('platform_info', {}); };

  /* ---------- the simple form: one row for each record ---------- */
  /* An answer that does not come within a minute counts as a lost connection */
  function ask(make) {
    return renewed(function () {
      var late, over = new Promise(function (ok, no) { late = setTimeout(function () { no(fault('network')); }, 60000); });
      return Promise.race([make(), over]).then(function (r) { clearTimeout(late); if (r.error) throw read(r.error, r.status); return r.data; }, function (e) { clearTimeout(late); throw read(e); });
    });
  }
  /* The row of the open record. A version is only written while the row has the number that was read. */
  function table() {
    var uid = X.info.user, W = J.workspace();
    function row(q) { return q.eq('user_id', uid).eq('workspace', W); }
    function one(what) { return ask(function () { return row(sb.from(CFG.table).select(what)).maybeSingle(); }).then(function (d) { return d ? { rev: +d.revision, data: d.payload } : null; }); }
    function fields(data, rev) { return { payload: data, schema_version: 1, revision: rev, updated_at: new Date().toISOString() }; }
    return {
      head: function () { return one('revision'); }, read: function () { return one('revision,payload'); },
      insert: function (data) { return ask(function () { return sb.from(CFG.table).insert(Object.assign({ user_id: uid, workspace: W }, fields(data, 1))); }).then(function () { return true; }, function (e) { if (e.code === '23505') return false; throw e; }); },
      update: function (data, rev) { return ask(function () { return row(sb.from(CFG.table).update(fields(data, rev + 1))).eq('revision', rev).select('revision'); }).then(function (l) { return !!(l && l.length); }); }
    };
  }

  /* ---------- the engine and the running app ---------- */
  /* One window of this browser synchronises, the one that was used last. It asks the others to let go, and takes over after
     a while when no answer comes, because a window in the background may be asleep. */
  function lock(g, lost) {
    if (!navigator.locks) return Promise.resolve(function () {});
    return new Promise(function (ok) {
      var name = 'ctrl-jrf-ws-' + g, mine = false, over = false, late;
      function hold() { if (mine) return; mine = true; clearTimeout(late); return new Promise(function (free) { ok(function () { over = true; free(); }); }); }
      function gone() { if (mine && !over) { over = true; lost(); } }
      if (post) post.postMessage({ mine: g }); navigator.locks.request(name, hold).then(null, gone);
      late = setTimeout(function () { if (!mine) navigator.locks.request(name, { steal: true }, hold).then(null, gone); }, 4000);
    });
  }
  function rest() { if (resting || !X.engine) return; resting = true; X.engine.rest(); }
  function wake() { if (resting && document.visibilityState !== 'hidden') X.start(); }
  function screen() { return (location.hash || '#today').slice(1).split('-')[0]; }
  /* The screen is not touched while the reader writes, answers a dialog, or works through a paper or a set. A cursor that
     has stood in a field for a while without a letter does not hold anything back. */
  function busy() { var s = J.session; if (urgent) return false; return !!document.querySelector('.scrim') || !!(typed && document.contains(typed) && document.activeElement === typed && Date.now() - typedAt < 10000) || !!(s && s.ids && !s.done && screen() === 'quiz'); }
  document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('textarea, input') && !/^(checkbox|radio|range|button)$/.test(e.target.type)) { typed = e.target; typedAt = Date.now(); } }, true);
  document.addEventListener('focusout', function () { typed = null; }, true);
  ['pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.target.closest && e.target.closest('main')) used = Date.now(); }, true); });
  J.on('route', function () { drawn = Date.now(); });
  /* Fields that show a text of the record receive its new version, so that the next letter does not bring back the old one */
  function refill(list) {
    var swap = {}, by = {};
    function pairs(a, b) { if (typeof a === 'string') { if (a && typeof b === 'string' && a !== b) swap[a] = b; } else if (a && b && typeof a === 'object' && typeof b === 'object') for (var k in a) pairs(a[k], b[k]); }
    list.forEach(function (x) { by[x.id] = x; pairs(x.old, x.now); });
    [].forEach.call(document.querySelectorAll('main textarea, main input'), function (el) {
      if (/^(checkbox|radio|range|button|file|password)$/.test(el.type)) return; var x = by[el.getAttribute('data-rec')], p = el.getAttribute('data-part'), v = x ? (p ? (x.now || {})[p] : x.now) || '' : Object.prototype.hasOwnProperty.call(swap, el.value) ? swap[el.value] : null;
      if (typeof v !== 'string' || v === el.value) return; var a = el.selectionStart, z = el.selectionEnd; el.value = v; if (document.activeElement === el) { try { el.setSelectionRange(a, z); } catch (e) {} }
    });
  }
  function applied(list) {
    var prefs = list.some(function (x) { return x.k === 'prefs'; }), name = list.some(function (x) { return x.k === 'profile'; }), a = A.active(), S = J.S(); J.emit('synced', list);
    if (prefs) U.applyPrefs(); if (name && a && S.profile.name && S.profile.name !== a.name) A.note(a.id, { name: S.profile.name }); refill(list); U.refreshChips();
    if (used <= drawn || /^#?(|today|workspace|analytics|mastery|insights|badges)$/.test(location.hash)) U.route();
  }
  function changed(E) { var s = E.state; if (s === 'new') s = 'fresh'; if (s === 'off') return; if (s === 'stopped') { ended(E.why); return; } J.cloudSet(s, E.why, { at: E.at || J.cloudState.at, conflicts: E.conflicts }); }
  /* A copy of the record as it was before two versions were joined, or of the version in the account that is given up */
  function aside(why, txt) { J.keepCopy(why, txt); }
  /* The account does not accept this device any more, or the session is over. A session that has only run out leaves the
     record open here; a device that was signed out from another one is locked until somebody signs in again. */
  function ended(why) {
    if (why === 'parted' || why === 'moved') return; if (why === 'resting') { resting = true; J.cloudSet('resting'); return; } if (why === 'device-unknown') { reopen(0); return; }
    if (why === 'device-revoked') { shut(); return; }
    var a = A.active(); if (!PLAIN && why === 'signed-out' && a && a.cloud) raw('device_revoked', { p_user: a.cloud, p_device: deviceId() }).then(function (yes) { if (yes) shut(); }, function () {});
    J.cloudSet(why === 'signed-out' ? 'signed-out' : 'stopped', why); if (why !== 'account-leaving' && why !== 'gone') U.toast(X.say({ code: why }), 8000);
  }
  function shut() { var a = A.active(); if (!a) return; A.note(a.id, { out: 1 }); ls(keyOf(a.id), null); A.logout(); location.reload(); }
  function engine() {
    if (X.engine) X.engine.stop('moved');
    var o = { device: deviceId(), record: J.S, again: J.refresh, store: function () { own = true; J.save(true); own = false; return J.kept(); }, base: X.base = X.base || C.baseStore(), now: Date.now, busy: busy, lock: lock, applied: applied, changed: changed };
    if (PLAIN) { o.table = table(); o.keep = aside; X.engine = C.mirror(o); } else { o.rpc = rpc; X.engine = C.engine(o); } return X.engine;
  }
  function look() { if (resting) { wake(); return; } looked = Date.now(); if (X.engine && X.engine.linked() && !/^(signed-out|stopped|fresh|off)$/.test(J.cloudState.state)) X.engine.look(); else if (J.cloudState.state === 'waiting') reopen(0); }
  function reopen(ms) { clearTimeout(retry); retry = setTimeout(function () { X.start(); }, ms); }
  J.on('saved', function () { if (own || !X.engine) return; if (!resting) X.engine.saved(); else if (document.hasFocus()) wake(); });
  J.on('joined', function () { if (X.engine && !resting) X.engine.saved(); });
  window.addEventListener('online', look); window.addEventListener('focus', function () { if (resting) wake(); else if (Date.now() - looked > 15000) look(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { if (X.engine) X.engine.leave(); } else if (resting || Date.now() - looked > 5000) look(); });
  document.addEventListener('pointerdown', wake, true);
  setInterval(function () { if (!resting && document.visibilityState === 'visible' && Date.now() - looked > (live ? 600000 : PLAIN ? 45000 : 120000)) look(); }, PLAIN ? 15000 : 30000);
  try { post = new BroadcastChannel('ctrl-jrf-account'); post.onmessage = function (m) { if (m.data === 'signed-out') location.reload(); else if (m.data && m.data.mine && m.data.mine === (J.S().ws || {}).g) rest(); }; } catch (e) {}
  /* The account tells the other devices at once when something has changed */
  function listen(uid) {
    if (PLAIN || channel || !sb.channel) return;
    channel = sb.channel('account-' + uid).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'sync_metadata', filter: 'user_id=eq.' + uid }, function (m) { if (!m.new || m.new.changed_by !== deviceId()) look(); }).subscribe(function (s) { live = s === 'SUBSCRIBED'; });
  }

  /* ---------- starting with a connected record ---------- */
  function open(invite) {
    if (PLAIN) return sb.auth.getSession().then(function (r) {
      var u = r.data && r.data.session && r.data.session.user; if (!u) throw r.error ? read(r.error) : fault('signed-out');
      X.info = { user: u.id, email: u.email || '', name: String((u.user_metadata || {}).display_name || '').trim(), role: 'reader', status: 'active' }; return X.info;
    });
    return rpc('open_session', { p_name: browser() + ' on ' + platform(), p_platform: platform(), p_invite: invite || null }).then(function (i) { X.info = i; return i; });
  }
  X.start = function () {
    var a = A.active(); if (starting) return starting; if (!a || !a.cloud) return Promise.resolve(null);
    if (document.visibilityState === 'hidden') { resting = true; J.cloudSet('resting'); return Promise.resolve(null); }       // opened in the background: it begins when it is looked at
    if (sbKey !== keyOf(a.id)) use(keyOf(a.id));
    resting = false; J.cloudSet(X.info ? 'working' : 'opening');
    starting = sb.auth.getSession().then(function (r) {
      if (!r.data || !r.data.session) throw r.error ? read(r.error) : fault('signed-out'); return open();
    }).then(function (i) {
      if (i.status !== 'active') { J.cloudSet('stopped', 'account-' + i.status); return null; }
      A.note(a.id, { mail: i.email, role: i.role, out: null }); if (a.name !== i.name && i.name && !J.S().ws) A.note(a.id, { name: i.name });
      listen(i.user); looked = Date.now(); return engine().start(i.user, i);
    }).then(function (how) {
      starting = null; if (how === 'resting') return how; if (how === 'new') begin(); else if (how) { X.base.tidy(Date.now(), (J.S().ws || {}).g); weekly(); } return how;
    }, function (e) {
      starting = null; e = read(e); if (X.engine && X.engine.state === 'stopped') X.engine = null; if (e.code === 'signed-out' || e.code === 'device-revoked') ended(e.code); else { J.cloudSet('waiting', e.code); reopen(60000); } return null;
    });
    return starting;
  };
  /* The first connection of this record. An unused one takes over the account without questions. */
  function begin() {
    J.cloudSet(PLAIN ? 'working' : 'fresh'); var E = X.engine; if (PLAIN) return first(E);
    return E.compare().then(function (x) { X.look = x; if (x.blank) return X.connect().then(function () { if (x.used) U.toast('Your record has been loaded from the account'); }); if (screen() === 'workspace') { if (location.hash === '#workspace-move') U.route(); else U.go('workspace-move'); } else U.toast(h('span', null, 'The record in this browser is not in your account yet. ', h('a', { href: '#workspace-move', style: { color: 'inherit', pointerEvents: 'auto' } }, 'Look at it')), 9000); }).catch(function (e) { e = read(e); J.cloudSet('waiting', e.code); reopen(60000); });
  }
  /* In the simple form the reader has already decided at the sign-in that this record belongs to the account. Joining adds
     and never deletes, so it begins at once. */
  function first(E) {
    return E.compare().then(function (x) {
      X.look = x; return X.connect().then(function () {
        U.toast(x.blank ? (x.used ? 'Your record has been loaded from the account' : 'This browser is connected with your account') : x.empty ? 'Your record is now stored in your account' : 'The record of this browser and the one in your account have been joined', 7000);
      });
    }).catch(function (e) { e = read(e); if (e.code === 'resting') return; J.cloudSet('waiting', e.code); reopen(60000); });
  }
  /* The row of the account was removed. The record of this browser is stored there anew. */
  X.anew = function () { return (X.engine ? X.engine.part() : Promise.resolve()).then(function () { return X.start(); }); };
  /* An order of the reader for which nothing may stay open: what is waiting is taken over although a dialog is open */
  function settle() { urgent = true; return X.now().then(function (E) { urgent = false; if (E.state !== 'synced') throw fault(E.why || E.state); return E; }, function (e) { urgent = false; throw e; }); }
  /* Whether the second record of this entry is stored in the account as it stands here */
  function other() {
    var o = J.otherRecord(), R, W = J.workspace() === 'student' ? 'personal' : 'student'; if (!PLAIN || !o) return Promise.resolve(true); R = C.records(o); if (!X.used(o)) return Promise.resolve(true);
    return ask(function () { return sb.from(CFG.table).select('payload').eq('user_id', X.info.user).eq('workspace', W).maybeSingle(); }).then(function (d) { var T = d ? C.records(J.normalize(d.payload)) : {}; return Object.keys(R).every(function (id) { return (T[id] && T[id].s === R[id].s) || /^(view|prefs|studio)\|/.test(id); }); });
  }
  /* Takes everything out of the account. This browser keeps its record and is no longer connected. */
  X.clear = function () {
    var a = A.active();
    return settle().then(function () { X.engine.stop('moved'); return ask(function () { return sb.from(CFG.table).delete().eq('user_id', X.info.user); }); }).then(function () { return X.engine.part(); }).then(function () { return sb.auth.signOut({ scope: 'local' }).catch(function () {}); }).then(function () {
      ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); if (post) post.postMessage('signed-out'); history.replaceState(null, '', location.pathname + '#account'); location.reload();
    });
  };
  /* Ends the sessions of all other devices. They keep their copies. */
  X.others = function () { return sb.auth.signOut({ scope: 'others' }).then(done, function (e) { throw read(e); }); };
  /* Sends and receives everything now. A window that rests takes over first. */
  X.now = function () { return (resting || !X.engine ? X.start() : Promise.resolve()).then(function () { if (!X.engine) throw fault(J.cloudState.why || 'network'); return X.engine.now(); }); };
  X.connect = function (step) {
    var E = X.engine; if (!PLAIN || X.used(J.S())) J.keepCopy('before it was connected with the account'); J.cloudSet('working');
    return E.connect(step).then(function (r) { var a = A.active(), n = J.S().profile.name; if (n && a && a.name !== n) A.note(a.id, { name: n }); X.moved = r; J.cloudSet(E.state, E.why, { at: E.at }); weekly(); return r; }, function (e) { e = read(e); J.cloudSet(E.linked() ? E.state : 'fresh', e.code); throw e; });
  };
  /* Once a week the owner's whole record is also stored as a file in the account */
  function weekly() {
    var i = X.info, S = J.S(), w = 'ctrl-jrf-weekly:' + (i && i.user); if (!i || i.role !== 'owner' || !(S.ws && S.ws.ok) || !sb.storage || Date.now() - (+ls(w) || 0) < 7 * 86400000) return;
    var box = sb.storage.from('backups'), name = i.user + '/' + J.date.today() + '.json';
    box.upload(name, new Blob([J.exportData()], { type: 'application/json' }), { upsert: false, contentType: 'application/json' }).then(function (r) {
      if (r.error && !/exists|Duplicate/i.test(r.error.message || '')) return; ls(w, String(Date.now()));
      return box.list(i.user, { limit: 100 }).then(function (l) { var old = (l.data || []).map(function (f) { return f.name; }).sort().slice(0, -8); if (old.length) return box.remove(old.map(function (n) { return i.user + '/' + n; })); });
    }).catch(function () {});
  }
  X.files = function () { return sb && sb.storage && X.info ? sb.storage.from('backups').list(X.info.user, { limit: 20 }).then(function (r) { return r.error ? [] : (r.data || []).filter(function (f) { return /\.json$/.test(f.name); }).sort(function (a, b) { return a.name < b.name ? 1 : -1; }); }, function () { return []; }) : Promise.resolve([]); };
  X.file = function (name) { return sb.storage.from('backups').download(X.info.user + '/' + name).then(done).then(function (b) { return b.text(); }); };

  /* ---------- signing in ---------- */
  X.invite = function (v) { if (v === undefined) return ls(INVITE) || ''; v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); ls(INVITE, v ? v.replace(/(.{4})(?=.)/g, '$1-') : null); return ls(INVITE) || ''; };
  X.used = function (S) { return Object.keys(C.records(S)).some(function (id) { return !/^(prefs|profile|studio|view|other|totals|plan|milestones|set)\|/.test(id); }); };
  /* Gives the open session to an entry of this browser and loads the page with it */
  function give(id, info, to) {
    var s = ls(NEW); try { sb.auth.stopAutoRefresh(); } catch (e) {} ls(keyOf(id), s); [NEW, NEW + '-code-verifier', NEW + '-user', INVITE, FLOW].forEach(function (k) { ls(k, null); });
    A.note(id, { cloud: info.user, mail: info.email, role: info.role, out: null }); if (A.active() && A.active().id !== id || !A.active() || A.needsLogin()) A.open(id); J.save(true);
    history.replaceState(null, '', location.pathname + '#' + (to || 'workspace')); location.reload(); return { state: 'go' };
  }
  /* After any kind of sign-in. Answer: { state: 'go' } the page loads again, 'choose' the reader decides about the record in this browser, 'pending', 'paused' */
  X.enter = function () {
    return open(X.invite()).then(function (i) {
      if (i.status === 'pending' || i.status === 'paused') return { state: i.status, info: i }; ls(INVITE, null);
      var have = A.connected(i.user), a = A.active(), name = i.name || String(i.email || '').split('@')[0];
      if (have) return give(have.id, i, 'workspace');
      if (a && a.cloud) return give(A.create(name, '').acc.id, i);
      if (X.used(J.S())) return !PLAIN ? { state: 'choose', info: i } : table().head().then(function (r) { return r ? { state: 'choose', info: i } : X.keep(i); });       // nothing to decide while the account is empty
      if (!a) a = A.create(name, '').acc; return give(a.id, i);
    });
  };
  X.keep = function (info) { var a = A.active() || A.create(info.name || J.S().profile.name || 'Me', '').acc; return give(a.id, info, PLAIN ? 'workspace' : 'workspace-move'); };
  X.separate = function (info) { if (!A.active()) A.create(J.S().profile.name || 'Earlier record', ''); return give(A.create(info.name || String(info.email || '').split('@')[0], '').acc.id, info); };
  X.signIn = function (mail, pass) { use(NEW); return sb.auth.signInWithPassword({ email: mail.trim(), password: pass }).then(done, function (e) { throw read(e); }).then(X.enter); };
  X.google = function () { use(NEW); ls(FLOW, JSON.stringify({ kind: 'google', at: Date.now() })); return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: here(), queryParams: { prompt: 'select_account' } } }).then(done, function (e) { throw read(e); }); };
  /* Answer: 'sent' a message is on its way, 'known' the address has an account, or the answer of X.enter */
  X.register = function (name, mail, pass) {
    return byLink().auth.signUp({ email: mail.trim(), password: pass, options: { data: { display_name: name.trim() }, emailRedirectTo: here() } }).then(done, function (e) { throw read(e); }).then(function (d) {
      if (d.session) { use(NEW); return sb.auth.setSession({ access_token: d.session.access_token, refresh_token: d.session.refresh_token }).then(done).then(X.enter); }
      return { state: d.user && d.user.identities && !d.user.identities.length ? 'known' : 'sent' };
    });
  };
  X.resend = function (mail) { return byLink().auth.resend({ type: 'signup', email: mail.trim(), options: { emailRedirectTo: here() } }).then(done, function (e) { throw read(e); }); };
  X.forgot = function (mail) { return byLink().auth.resetPasswordForEmail(mail.trim(), { redirectTo: here() }).then(done, function (e) { throw read(e); }); };
  X.password = function (pass) { return sb.auth.updateUser({ password: pass }).then(done, function (e) { throw read(e); }); };
  X.methods = function () { return sb.auth.getUserIdentities().then(done).then(function (d) { return (d.identities || []).map(function (i) { return i.provider; }); }, function () { return []; }); };
  X.reload = function () { return open().then(function (i) { J.emit('cloud', J.cloudState); return i; }); };
  /* A session that waits for the owner's approval */
  X.waiting = function () { if (!ls(NEW)) return Promise.resolve(null); if (!sb || X.engine) use(NEW); return sb.auth.getSession().then(function (r) { if (!r.data || !r.data.session) { if (!r.error) ls(NEW, null); return null; } return X.enter(); }); };
  X.giveUp = function () { var c = sb; if (c && ls(NEW) && !PLAIN) raw('close_session', { p_device: deviceId() }).catch(function () {}); [NEW, NEW + '-code-verifier', NEW + '-user', FLOW].forEach(function (k) { ls(k, null); }); return c ? c.auth.signOut({ scope: 'local' }).catch(function () {}) : Promise.resolve(); };

  /* The version of 25 December 2026 kept one session for the whole browser. It is taken over, so that nobody has to sign in
     again. With several records in this browser the reader says first which one belongs to the account. The old place is
     emptied in any case: a page of that version that is still open can then no longer replace the record in the account. */
  X.adopt = function () {
    var K = J.gate.OLD, s = ls(K), a = A.active(), u = null; [K, K + '-code-verifier', K + '-user'].forEach(function (k) { ls(k, null); }); if (!s) return;
    try { u = JSON.parse(s).user; } catch (e) {} if (!u || !u.id || (a && a.cloud) || ls(NEW)) return;
    if (a && A.list().length === 1) { ls(keyOf(a.id), s); A.note(a.id, { cloud: u.id, mail: u.email || '', out: null }); J.cloudSet('opening'); } else ls(NEW, s);
  };

  /* A session that was left waiting, looked at after the page has been drawn */
  X.resume = function () { return X.waiting().then(function (r) { if (r && r.state === 'choose') U.toast(h('span', null, 'Your account is open. ', h('a', { href: '#sign-in', style: { color: 'inherit', pointerEvents: 'auto' } }, 'Decide about the record in this browser')), 9000); }, function () {}); };
  /* The record of this browser stays what it is, and the account opens beside it */
  X.apart = function () {
    var a = A.active(), i = X.info, s = ls(keyOf(a.id)); if (X.engine) X.engine.stop('moved'); try { sb.auth.stopAutoRefresh(); } catch (e) {}
    ls(NEW, s); ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); return give(A.create(i.name || String(i.email || '').split('@')[0], '').acc.id, i);
  };
  /* The account returns to the state before this browser was connected, and the browser to its own record of that time */
  X.undoMove = function (batch) {
    var a = A.active(), n = -1; J.copies().forEach(function (c, i) { if (n < 0 && /^before it was connected/.test(c.why)) n = i; });
    return X.now().then(function () { return rpc('undo_move', { p_batch: batch }); }).then(function () { return X.engine.part(); }).then(function () {
      if (n >= 0) J.restoreCopy(n); return rpc('close_session').catch(function () {}).then(function () { return sb.auth.signOut({ scope: 'local' }); }).catch(function () {});
    }).then(function () { ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); history.replaceState(null, '', location.pathname + '#account'); location.reload(); });
  };

  /* The page was opened from Google or from a link in a message */
  X.returned = function (back, on, box) {
    use(NEW); var job;
    if (back.error !== undefined) job = Promise.reject(fault(back.code || (/denied|cancel/i.test(back.error) ? 'access_denied' : 'otp_expired')));
    else if (back.code) job = sb.auth.exchangeCodeForSession(back.code).then(done);
    else if (back.access) job = sb.auth.setSession({ access_token: back.access, refresh_token: back.refresh }).then(done);
    else job = sb.auth.verifyOtp({ token_hash: back.hash, type: back.type }).then(done);
    return job.then(function () { if (back.type === 'recovery') { J.VC.newPassword(box, function () { X.after(box, on); }); return; } return X.after(box, on); }, function (e) { J.VC.alone(box, on, read(e)); });
  };
  X.after = function (box, on) { return X.enter().then(function (r) { if (r.state !== 'go') J.VC.alone(box, on, null, r); }, function (e) { J.VC.alone(box, on, read(e)); }); };

  /* ---------- signing out ---------- */
  X.canRemove = function () { var w = J.S().ws; return !!(w && w.ok && !w.move && X.engine && X.engine.state === 'synced' && !X.engine.waiting() && !Object.keys(X.engine.refused).length); };
  X.signOut = function (remove) {
    var a = A.active(), g = (J.S().ws || {}).g, on = X.engine && !/^(signed-out|stopped)$/.test(J.cloudState.state);
    return (!on ? Promise.resolve() : remove ? settle().catch(function (e) { if (e.code === 'network') throw e; }) : X.now()).then(function () { return !remove || other(); }).then(function (safe) {
      if (!safe) throw fault('other-open'); if (remove && !X.canRemove()) throw fault('not-stored'); if (X.engine) X.engine.stop('moved');
      return on ? (PLAIN ? Promise.resolve() : rpc('close_session').catch(function () {})).then(function () { return sb.auth.signOut({ scope: 'local' }); }).catch(function () {}) : null;
    }).then(function () {
      if (remove) { return (g ? X.base.drop(g) : Promise.resolve()).then(function () { A.forget(a.id); }); } ls(keyOf(a.id), null); A.note(a.id, { out: 1 }); A.logout();
    }).then(function () { if (post) post.postMessage('signed-out'); history.replaceState(null, '', location.pathname + '#today'); location.reload(); });
  };
  SAY['other-open'] = 'The second record has changes that are not in the account yet. Open it once under Workspace, and then sign out.';
  SAY['not-stored'] = 'Something in this browser has not reached the account yet, so the copy here was not removed.';
  /* Runs an order in the account between two complete synchronisations, so that nothing of this device is left out */
  X.between = function (fn) { return X.now().then(function (E) { if (E.state !== 'synced') throw fault(E.why || E.state); return fn(); }).then(function (r) { return X.engine.now().then(function () { return r; }); }); };
})(window.JRF);
