/* Private cloud sync for GitHub Pages, with the older Artifact sync retained as a fallback. */
/* Build verification marker: main-app cloud sync v1; syntax check and race-safe build enabled. */
(function (J) {
  'use strict';
  var client = null, user = null, timer = null, poll = null, busy = false, lastRemoteAt = 0, ready = false;
  var URL = 'https://aympkmbzjvcxridqigln.supabase.co';
  var KEY = 'sb_publishable_uzf_JwfZX4-hVwewu4TAlA_hfNOagUv';
  function status(t) { J.syncStatus = t; J.emit('sync', t); }
  function localPayload() {
    var s = JSON.parse(J.exportData());
    delete s.accounts; delete s.accountRegistry; delete s.pin; delete s.pinHash;
    return s;
  }
  function preserve() { J.keepCopy('before cloud sync restore'); }
  function getRow() {
    if (!client || !user) return Promise.resolve(null);
    return client.from('jrf_cloud_backups').select('*').eq('user_id', user.id).eq('workspace', J.workspace()).maybeSingle().then(function (r) {
      if (r.error) throw r.error;
      return r.data;
    });
  }
  function writeRow(payload, row) {
    return client.from('jrf_cloud_backups').upsert({
      user_id: user.id, workspace: J.workspace(), payload: payload, schema_version: 1,
      revision: row ? (row.revision || 1) + 1 : 1, updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,workspace' }).select().single().then(function (r) {
      if (r.error) throw r.error;
      lastRemoteAt = Date.parse(r.data.updated_at) || Date.now();
      status('Synced to cloud · ' + J.workspace());
      return r.data;
    });
  }
  function syncNow() {
    if (!client || !user || busy) return Promise.resolve(false);
    busy = true;
    status('Checking cloud copy…');
    return getRow().then(function (row) {
      var local = localPayload(), localAt = Number(local.savedAt || 0);
      if (!row) return writeRow(local, null).then(function () { return true; });
      var remoteAt = Date.parse(row.updated_at) || 0;
      var remote = row.payload || {};
      var remoteSaved = Number(remote.savedAt || remote.activeAt || remoteAt || 0);
      if (remoteSaved > localAt) {
        preserve();
        J.importData(JSON.stringify(remote));
        lastRemoteAt = remoteAt;
        status('Newer cloud copy restored · ' + J.workspace());
        J.UI.applyPrefs(); J.UI.route();
        return true;
      }
      if (remoteAt > lastRemoteAt && remoteSaved === localAt) {
        lastRemoteAt = remoteAt;
        status('Cloud copy is up to date · ' + J.workspace());
        return true;
      }
      return writeRow(local, row).then(function () { return true; });
    }).catch(function (e) {
      status('Saved on this device · cloud sync needs attention (' + (e.message || 'connection') + ')');
      return false;
    }).then(function (ok) { busy = false; return ok; }, function (e) { busy = false; throw e; });
  }
  function schedule() {
    if (!ready || !user) return;
    clearTimeout(timer);
    timer = setTimeout(syncNow, 1600);
  }
  function setSession(session) {
    user = session && session.user || null;
    ready = !!user;
    if (!user) { status('Not connected · saved on this device'); clearInterval(poll); return; }
    status('Signed in · checking cloud copy');
    syncNow();
    clearInterval(poll);
    poll = setInterval(syncNow, 30000);
  }
  J.cloud = {
    available: function () { return !!(window.supabase && window.supabase.createClient); },
    signIn: function (email, password) {
      if (!client) return Promise.reject(new Error('Cloud service is not loaded.'));
      return client.auth.signInWithPassword({ email: email, password: password }).then(function (r) {
        if (r.error) throw r.error;
        setSession(r.data.session); return r.data;
      });
    },
    signUp: function (email, password) {
      if (!client) return Promise.reject(new Error('Cloud service is not loaded.'));
      return client.auth.signUp({ email: email, password: password }).then(function (r) {
        if (r.error) throw r.error;
        if (r.data.session) setSession(r.data.session);
        return r.data;
      });
    },
    signOut: function () {
      if (!client) return Promise.resolve();
      return client.auth.signOut().then(function (r) {
        if (r.error) throw r.error;
        setSession(null);
      });
    },
    syncNow: syncNow,
    user: function () { return user; },
    status: function () { return J.syncStatus || 'Not connected'; }
  };
  J.syncInit = function () {
    if (window.supabase && window.supabase.createClient) {
      client = window.supabase.createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      client.auth.getSession().then(function (r) { if (r.error) throw r.error; setSession(r.data.session); }).catch(function (e) { status('Cloud sign-in unavailable: ' + e.message); });
      client.auth.onAuthStateChange(function (event, session) {
        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') setTimeout(function () { setSession(session); }, 0);
      });
      J.on('saved', schedule);
      J.on('workspace', function () { if (user) { lastRemoteAt = 0; syncNow(); } });
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && ready) { clearTimeout(timer); syncNow(); } });
      return;
    }
    /* Legacy private sync for the claude.ai Artifact host. */
    if (!window.claude || typeof window.claude.use !== 'function') { status('Not connected · saved on this device'); return; }
    var db = null, uid = null, lastSent = {}, legacyReady = false;
    function base() { return 'data/users/' + uid; }
    function pre() { return J.accounts ? J.accounts.cloudPrefix() : 'jrf_'; }
    function push() {
      if (!db || !uid || busy) return;
      busy = true;
      var S = J.S(), txt = JSON.stringify(S), n = Math.ceil(txt.length / 180000), jobs = [];
      for (var i = 0; i < n; i++) {
        var part = txt.slice(i * 180000, (i + 1) * 180000);
        if (lastSent[i] === part) continue;
        (function (i, part) { jobs.push(db.doc(base() + '/' + pre() + i).set({ i: i, s: part }).then(function () { lastSent[i] = part; })); })(i, part);
      }
      Promise.all(jobs).then(function () { return db.doc(base() + '/' + pre() + 'meta').set({ n: n, savedAt: S.savedAt || Date.now(), activeAt: S.activeAt || 0, v: 1 }); })
        .then(function () { status('Saved to your claude.ai account'); }, function () { status('Saved on this device; account copy will be retried'); })
        .then(function () { busy = false; });
    }
    function later() { if (legacyReady) { clearTimeout(timer); timer = setTimeout(push, 15000); } }
    Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (r) {
      db = r[0]; return r[1] && r[1].id();
    }).then(function (id) {
      if (!id) return;
      uid = id;
      return db.doc(base() + '/' + pre() + 'meta').get().then(function (m) {
        if (m.exists) { var meta = m.data(); if ((meta.activeAt || 0) > (J.bootActiveAt || 0) && (J.S().activeAt || 0) <= (J.bootActiveAt || 0)) {
          var reads = []; for (var i = 0; i < meta.n; i++) reads.push(db.doc(base() + '/' + pre() + i).get());
          return Promise.all(reads).then(function (snaps) { var txt = snaps.map(function (s) { return s.exists ? (s.data() || {}).s || '' : ''; }).join(''); if (txt) { J.keepCopy('before loading the Artifact account copy'); J.importData(txt); } });
        } }
      }).then(function () { legacyReady = true; status('Synced to your claude.ai account'); later(); });
    }).catch(function () { status('Saved on this device'); });
    J.on('saved', later);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && legacyReady) push(); });
  };
})(window.JRF);
