/* Keeps the record in this browser and the record in the account the same.

   The app always works on the copy in this browser, with or without a connection. The engine remembers the last state
   that both sides agreed on, the base. Comparing the present record with the base shows what was changed here; the
   account reports what was changed elsewhere. A record changed on one side only is taken over. A record changed on both
   sides is joined by the rules of its kind (src/cloud/map.js), and where a text cannot be joined, both versions are kept.

   Rules that protect the reader's work:
   1. The record is written into this browser first and the base afterwards. A base newer than the record would make
      missing entries look like deletions, so in that case the two sides are joined without a base and nothing is deleted.
   2. The account accepts a change only when it was made to the version it still holds (sync_push). Otherwise it answers
      with its own version, the two are joined here and sent again.
   3. Every parcel of changes has a number and is noted before it is sent. When the answer is lost, the same parcel is sent
      once more, and the account answers what it answered before, without counting anything twice.
   4. When most of the record has vanished without an order from the reader, nothing is sent until the reader has answered.

   This file contains no screen and no network code of its own; both are handed over in `o`, so the tests run it alone:
     record() the present record     store() writes it, answers whether it was stored     rpc(name, args) a promise
     base { load, save, drop }       device, now(), busy(), again() reads what another window has written
     lock(g, lost) for one window at a time; answers a function that lets go      applied(list), changed(engine) */
(function (J) {
  'use strict';
  var C = J.cloud = J.cloud || {}, PAGE = 1000, BATCH = 300, BYTES = 500000, ROUNDS = 6, LAZY = 60000;
  /* Answers of the account after which nothing more is tried until the reader has acted */
  var END = { 'signed-out': 1, 'device-revoked': 1, 'email-unconfirmed': 1, 'account-pending': 1, 'account-paused': 1, 'account-leaving': 1 };
  /* A record that holds only these has not been used for study yet */
  var BLANK = { prefs: 1, profile: 1, studio: 1, view: 1, other: 1, totals: 1, plan: 1, milestones: 1, set: 1 };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function size(o) { var n = 0; for (var k in o) if (has(o, k)) n++; return n; }
  function kindOf(id) { return id.slice(0, id.indexOf('|')); }
  C.newId = function () {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); (window.crypto || { getRandomValues: function (a) { for (var i = 0; i < a.length; i++) a[i] = Math.random() * 256; } }).getRandomValues(b);
    b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    return Array.prototype.map.call(b, function (x, i) { return (i === 4 || i === 6 || i === 8 || i === 10 ? '-' : '') + (x + 256).toString(16).slice(1); }).join('');
  };

  C.engine = function (o) {
    var E = { state: 'off', why: '', uid: '', at: 0, conflicts: 0, refused: {}, open: 0, gone: 0 };
    var B = {}, rows = {}, whole = false, inbox = {}, pending = {}, touched = {}, seen = null, flight = null, memo = {}, since = 0, safe = 0, epoch = null, skew = 0, n = 0;
    var stopped = true, running = null, again = false, needPull = true, joining = false, timer = null, due = 0, wait = 0, lazyAt = 0, flush = false, allowed = false, copied = false, gives = false, release = null, dead = false;

    function set(state, why) { E.state = state; E.why = why || ''; if (o.changed) o.changed(E); }
    function ws() { return o.record().ws || {}; }
    /* The reader has replaced the whole record on purpose; what is missing in it is then meant to be missing */
    function strict() { return !!ws().all; }
    function base(id, v, s, l) { B[id] = { v: v, s: s, l: l }; rows[id] = 1; }

    /* ---------- what was changed here ---------- */
    /* Answer: null, or the content to be sent for this record */
    function change(id, R) {
      var m = R[id], b = B[id], K = C.KINDS[kindOf(id)], d, s; if (!K) return null;                    // written by a later version of the app
      if (!m) return !b || b.s === 'null' || (K.grow && !strict()) ? null : { d: null, s: 'null' };
      if (!b) return m; if (b.s === m.s || b.l === m.s) return null;
      if (K.same && b.s !== 'null' && !strict()) { d = K.same(JSON.parse(b.s), m.d); s = C.text(d); if (s === b.s) { b.l = m.s; rows[id] = 1; return null; } return { d: d, s: s }; }
      return m;
    }
    /* The present record as single records. The time of each change is noted; two versions are compared by it later. */
    function scan() {
      var S = o.record(), R = C.records(S, memo), t = o.now(), now = {}, id;
      for (id in R) { now[id] = R[id].s; if (seen ? seen[id] !== R[id].s : !touched[id]) touched[id] = seen ? t : S.savedAt || t; }
      for (id in seen || B) if (!R[id] && (seen || !touched[id])) touched[id] = seen ? t : S.savedAt || t;
      for (id in touched) if (!change(id, R)) delete touched[id];
      seen = now; return R;
    }
    function later(id, t) { return gives ? 't' : (touched[id] || o.record().savedAt || 0) + skew >= (t.ms || 0) ? 'm' : 't'; }

    /* ---------- storing: the record first, the base afterwards ---------- */
    function meta() { return { u: E.uid, n: n, since: safe, epoch: epoch, touched: touched, pending: pending, flight: flight, at: o.now() }; }
    function commit() {
      var S = o.record(), out = {}, all = whole, id; if (dead) return Promise.reject({ code: 'resting' }); if (!S.ws) return Promise.resolve(false);
      S.ws.n = ++n; if (!o.store()) { E.full = true; return Promise.resolve(false); }
      E.full = false; for (id in all ? B : rows) out[id] = B[id] ? [B[id].v, B[id].s, B[id].l] : null; rows = {}; whole = false;
      return o.base.save(S.ws.g, meta(), out, all).then(function () { return true; }, function () {
        if (all) whole = true; else for (var i in out) rows[i] = 1; return true;                        // the base stays in memory; the next start joins without it
      });
    }

    /* ---------- receiving ---------- */
    function receive(k, i, v, d, ms, dev) { var id = k + '|' + i, b = B[id]; if (b && b.v === v && !has(inbox, id)) return; inbox[id] = { k: k, i: i, v: v, d: d, s: C.text(d), ms: ms, dev: dev }; }
    function forgetBase() { B = {}; rows = {}; whole = true; inbox = {}; since = safe = 0; joining = true; }
    function pull() {
      return o.rpc('sync_pull', { p_since: since, p_limit: PAGE }).then(function (r) {
        if ((epoch !== null && r.epoch !== epoch) || r.rev < since) { epoch = r.epoch; if (since) { forgetBase(); return pull(); } }     // the account was returned to an older state
        epoch = r.epoch; E.conflicts = r.conflicts; r.rows.forEach(function (x) { receive(x[1], x[2], x[3], x[5], x[6], x[7]); });
        since = r.rev; if (r.more) return pull(); needPull = false;
      });
    }
    function put(S, list, id, was, d) { var p = C.split(id); C.apply(S, p.k, p.i, d); list.push({ id: id, k: p.k, i: p.i, old: was, now: d }); }
    /* The record as it reads after changes were written into it. A form that this browser stores differently (lists that
       it shortens, for example) is noted beside the base, so that it is not sent back as a change. */
    function reread(list) {
      var R = C.records(o.record(), memo); seen = {}; for (var id in R) seen[id] = R[id].s;
      list.forEach(function (x) { var b = B[x.id], s = R[x.id] ? R[x.id].s : 'null'; if (x.taken) { delete touched[x.id]; if (b && b.s !== s) { b.l = s; rows[x.id] = 1; } } });
    }
    /* Joins what arrived, record by record, with the help of the base */
    function settle() {
      var S = o.record(), R = scan(), out = [];
      Object.keys(inbox).forEach(function (id) {
        var t = inbox[id], b = B[id], was = R[id] ? R[id].d : null, c, r; delete inbox[id]; if (b && b.v === t.v) return;
        if (!C.KINDS[t.k]) { base(id, t.v, t.s); return; }
        c = change(id, R);
        if (!c) { if (!b || b.s !== t.s) { if (R[id] ? R[id].s !== t.s : t.d !== null) { put(S, out, id, was, t.d); out[out.length - 1].taken = 1; } } base(id, t.v, t.s, b && b.s === t.s ? b.l : undefined); return; }
        if (c.s === t.s && !(b && C.KINDS[t.k].sums && t.dev !== o.device && !strict())) { base(id, t.v, t.s, R[id] && R[id].s !== t.s ? R[id].s : undefined); return; }
        if (b && b.s === t.s) { base(id, t.v, t.s); return; }
        r = C.join(t.k, t.i, b ? JSON.parse(b.s) : undefined, c.d, t.d, { later: later(id, t) });
        if (r.other !== undefined) pending[id] = { d: r.other, v: r.from === 'm' ? o.device : t.dev || null };
        if (r.s !== c.s) { put(S, out, id, was, r.d); if (r.s === t.s) out[out.length - 1].taken = 1; }
        base(id, t.v, t.s);
      });
      if (out.length) reread(out); return out;
    }
    /* Joins the whole record with the whole account when there is no base: everything of both sides stays */
    function joinWhole() {
      var S = o.record(), R = scan(), T = {}, out = [], id, t, x, r;
      for (id in inbox) if (C.KINDS[inbox[id].k]) T[id] = inbox[id];
      r = C.joinAll(R, T, { later: function (id) { return later(id, inbox[id] || {}); } });
      for (id in inbox) { t = inbox[id]; base(id, t.v, t.s); }
      for (id in r.out) {
        x = r.out[id]; if (x.other !== undefined) pending[id] = { d: x.other, v: x.from === 'm' ? o.device : (T[id] || {}).dev || null };
        if (!R[id] || R[id].s !== x.s) { put(S, out, id, R[id] ? R[id].d : null, x.d); if (T[id] && T[id].s === x.s) out[out.length - 1].taken = 1; }
      }
      inbox = {}; joining = false; if (out.length) reread(out); return out;
    }

    /* ---------- sending ---------- */
    function outbox(R) {
      var out = [], id, c, all = {}, lazy = true; for (id in R) all[id] = 1; for (id in B) all[id] = 1;
      for (id in all) {
        if (has(inbox, id)) continue; c = change(id, R); if (!c && !pending[id]) continue;
        c = c || R[id] || { d: null, s: 'null' }; if (E.refused[id] && E.refused[id].s === c.s) continue;
        if (!C.KINDS[kindOf(id)].lazy || pending[id]) lazy = false; out.push({ id: id, s: c.s, l: R[id] ? R[id].s : 'null', x: pending[id] });
      }
      E.open = out.length; if (lazy && out.length && !flush && o.now() - lazyAt < LAZY) { E.kick(LAZY - (o.now() - lazyAt)); return []; }
      return out;
    }
    function push(round) {
      var R = scan(), list = outbox(R), gone = list.filter(function (x) { return x.s === 'null'; }).length, live = 0, id, before;
      if (!list.length) return Promise.resolve();
      for (id in B) if (B[id].s !== 'null') live++;
      if (gone > 20 && gone > live * .3 && !strict() && !allowed) { E.gone = gone; set('ask'); return Promise.resolve(); }
      before = (strict() || allowed) && !copied ? o.rpc('create_snapshot', { p_label: ws().all === 'reset' ? 'Before the record was deleted' : 'Before the record was replaced', p_kind: 'before-import' }).then(function () { copied = true; }) : Promise.resolve();
      return before.then(function () { return commit(); }).then(function (kept) {
        if (!kept) return; if (list.some(function (x) { return !C.KINDS[kindOf(x.id)].lazy; }) || flush) lazyAt = o.now();
        var parts = [], bytes = 0; list.forEach(function (x) { var p = parts[parts.length - 1]; if (!p || p.length >= BATCH || bytes + x.s.length > BYTES) { parts.push(p = []); bytes = 0; } p.push(x); bytes += x.s.length; });
        return parts.reduce(function (w, p) { return w.then(function () { return send(p); }); }, Promise.resolve()).then(function () {
          if (strict() && !size(inbox)) { delete o.record().ws.all; copied = false; } allowed = false; E.gone = 0; lazyAt = o.now();
          return commit();
        });
      });
    }
    function send(list) {
      if (dead) return Promise.reject({ code: 'resting' });
      flight = { no: C.newId(), list: list.map(function (x) { return { id: x.id, b: B[x.id] ? B[x.id].v : 0, s: x.s, l: x.l !== x.s ? x.l : undefined, x: x.x }; }) };
      return o.base.save(ws().g, meta(), {}, false).catch(function () {}).then(fly);
    }
    function fly() {
      var list = flight.list;
      return o.rpc('sync_push', { p_push: flight.no, p_changes: list.map(function (x) { var p = C.split(x.id), e = { c: C.KINDS[p.k].c, k: p.k, i: p.i, b: x.b, d: JSON.parse(x.s) }; if (x.x) e.x = x.x; return e; }) }).then(function (r) {
        var mine = {}, own = 0; flight = null;
        r.results.forEach(function (a) {
          var x = list[a[0]], p = C.split(x.id);
          if (a[1] === 'ok' && a[4] && a[4] !== o.device && x.b && C.KINDS[p.k].sums) receive(p.k, p.i, a[2], JSON.parse(x.s), o.now() + skew, a[4]);      // another device has counted the same, and both count
          else if (a[1] === 'ok') {
            if (a[3] > since && !mine[a[3]] && !x.x && a[2] === x.b + 1) { mine[a[3]] = 1; own++; }
            if (x.x && pending[x.id] && C.text(pending[x.id]) === C.text(x.x)) delete pending[x.id]; delete E.refused[x.id];
            if (a[2]) base(x.id, a[2], x.s, x.l); else { delete B[x.id]; rows[x.id] = 1; }
          } else if (a[1] === 'refused') E.refused[x.id] = { s: x.s, why: a[2] };
          else if (a[2]) receive(p.k, p.i, a[2], a[4], a[5], a[6]); else needPull = again = true;          // the answer to a repeated parcel names conflicts without their content
        });
        E.conflicts = r.conflicts;
        if (epoch !== null && r.epoch !== epoch) { needPull = again = true; return; }
        if (own && own === r.rev - since) { if (safe === since && !size(inbox)) safe = r.rev; since = r.rev; }      // nobody else wrote in between
        else if (r.rev > since) needPull = again = true;
      });
    }

    /* ---------- one turn: receive, join, send ---------- */
    function turn(round) {
      var list = [], held = size(inbox) && !joining && o.busy && o.busy();
      if (size(inbox) || joining) { if (!held) list = joining ? joinWhole() : settle(); }
      return (list.length ? commit() : Promise.resolve()).then(function () {
        if (list.length && o.applied) o.applied(list);
        return push();
      }).then(function () {
        if (size(inbox) && !held && round < ROUNDS) return turn(round + 1);
        if (!size(inbox) && safe !== since) { safe = since; return commit(); }
        if (size(rows) || whole) return commit();
      });
    }
    function cycle() {
      if (stopped) return Promise.resolve(E); if (running) { again = true; return running; }
      if (E.state !== 'ask') set('working');
      running = (flight ? fly() : Promise.resolve()).then(function () { return needPull ? pull() : null; }).then(function () { return stopped ? null : turn(1); }).then(function () {
        running = null; wait = 0; E.at = o.now() + skew; if (stopped) return E;
        if (again) { again = false; return cycle(); } flush = false;
        if (E.gone) set('ask'); else set(E.full ? 'full' : size(inbox) ? 'held' : 'synced'); if (size(inbox)) E.kick(2000); return E;
      }, function (e) {
        running = null; again = false; if (stopped) return E; var c = e && e.code || 'network';
        if (END[c] || c === 'device-unknown') { E.stop(c); return E; }
        needPull = true; scan(); if (o.record().ws) commit(); wait = Math.min(300000, wait ? wait * 3 : 5000); set('waiting', c); E.kick(wait); return E;
      });
      return running;
    }

    /* ---------- for the rest of the app ---------- */
    E.kick = function (ms) { var at = o.now() + (ms || 0); if (stopped || (timer && due <= at)) return; clearTimeout(timer); due = at; timer = setTimeout(function () { timer = null; cycle(); }, ms || 0); };
    /* The record was saved in this browser */
    E.saved = function () { if (E.state === 'waiting') return; E.kick(o.delay === undefined ? 4000 : o.delay); };
    /* The page is being left: send what is open now */
    E.leave = function () { if (stopped || E.state === 'ask') return; flush = true; cycle(); };
    /* Something changed in the account, or may have */
    E.look = function () { needPull = true; if (!stopped) { wait = 0; E.kick(0); } };
    /* Sends and receives everything now; resolves when both sides are the same or the attempt has failed */
    E.now = function () { needPull = true; flush = true; wait = 0; var p = cycle(); return p.then(function (x) { return !stopped && (again || needPull) && E.state !== 'waiting' ? cycle() : x; }); };
    E.stop = function (why) { stopped = true; clearTimeout(timer); timer = null; if (release) { release(); release = null; } set('stopped', why); };
    /* Another window takes over. What is under way is finished first. */
    E.rest = function () { if (stopped) return Promise.resolve(); stopped = true; clearTimeout(timer); timer = null; return (running || Promise.resolve()).then(function () { E.stop('resting'); }); };
    function lost() { dead = true; release = null; if (!stopped) E.stop('resting'); }
    /* How many records are still to be sent */
    E.waiting = function () { var R = scan(), c = 0, id, all = {}; for (id in R) all[id] = 1; for (id in B) all[id] = 1; for (id in all) if (change(id, R) || pending[id]) c++; return c; };
    /* The answer to the question whether so much was meant to be deleted */
    E.answer = function (meant) {
      var S, list = [], R, id, p; E.gone = 0;
      if (meant) { allowed = true; copied = false; return E.now(); }
      S = o.record(); R = scan(); for (id in B) if (B[id].s !== 'null' && !R[id] && C.KINDS[kindOf(id)]) { p = JSON.parse(B[id].s); put(S, list, id, null, p); list[list.length - 1].taken = 1; }
      reread(list); return commit().then(function () { if (o.applied) o.applied(list); return E.now(); });
    };

    /* Starts for an account. Answer: 'new' when this browser's record has never been connected with it. */
    E.start = function (uid, account) {
      var S = o.record(), w = S.ws; E.uid = uid; stopped = false; needPull = true; if (account && account.now) skew = Date.parse(account.now) - o.now(); if (account) E.conflicts = account.conflicts || 0;
      if (!w || w.u !== uid) { set('new'); stopped = true; return Promise.resolve('new'); }
      return (o.lock ? o.lock(w.g, lost) : Promise.resolve(null)).then(function (free) {
        var g = w.g; release = free; if (stopped) { if (free) free(); release = null; return 'resting'; } if (o.again) o.again(); w = o.record().ws;
        if (!w || w.g !== g) { if (free) free(); release = null; if (!w) { set('new'); stopped = true; return 'new'; } return E.start(uid, account); }      // connected anew while this window waited
        return o.base.load(g).catch(function () { return null; }).then(begin);
      });
      function begin(x) {
        var id, ok = x && x.meta && x.meta.u === uid && (w.n || 0) >= (x.meta.n || 0); if (stopped) return 'resting'; n = w.n || 0;
        if (ok) { for (id in x.rows) B[id] = { v: x.rows[id][0], s: x.rows[id][1], l: x.rows[id][2] }; since = safe = x.meta.since || 0; epoch = x.meta.epoch; touched = x.meta.touched || {}; pending = x.meta.pending || {}; flight = x.meta.flight || null; n = Math.max(n, x.meta.n || 0); }
        else { forgetBase(); if (x && x.meta) n = Math.max(n, x.meta.n || 0); }
        return cycle().then(function () { return w.move && E.state === 'synced' ? E.verify().then(function () { return 'open'; }, function () { return 'open'; }) : 'open'; });
      }
    };

    /* ---------- the first connection ---------- */
    /* Reads both records without changing either. Answer: { blank, mine, theirs, sum, clashes } */
    E.compare = function () {
      B = {}; inbox = {}; since = safe = 0; epoch = null; pending = {}; touched = {}; seen = null; flight = null;
      return pull().then(function () {
        var S = J.normalize(JSON.parse(JSON.stringify(o.record()))), R = C.records(S), m = C.moves(R, inbox), id, blank = true, r, theirs = 0; if (size(m)) { C.renumber(S, m); R = C.records(S); }
        for (id in R) if (!BLANK[R[id].k]) blank = false; for (id in inbox) if (!BLANK[inbox[id].k]) theirs++;
        gives = blank; r = C.joinAll(R, inbox, { later: function (id) { return later(id, inbox[id] || {}); } });
        gives = false; return { blank: blank, mine: size(R), theirs: size(inbox), used: theirs, sum: r.sum, clashes: r.clashes };
      });
    };
    /* Joins both records, sends the result and tests that it can be read back. `step` hears about the progress. */
    E.connect = function (step) {
      var tell = step || function () {}, batch = null, S = o.record(), R = C.records(S), list = Object.keys(R).map(function (id) { return [C.KINDS[R[id].k].c, R[id].k, R[id].i, JSON.parse(R[id].s)]; });
      var used = Object.keys(R).some(function (id) { return !BLANK[R[id].k]; });
      tell('copy');
      return (used ? o.rpc('begin_move', {}).then(function (r) {
        batch = r.batch; var parts = [], bytes = 0; list.forEach(function (x) { var p = parts[parts.length - 1], l = JSON.stringify(x[3]).length; if (!p || p.length >= BATCH || bytes + l > BYTES) { parts.push(p = []); bytes = 0; } p.push(x); bytes += l; });
        return parts.reduce(function (w, p) { return w.then(function () { return o.rpc('put_move', { p_batch: batch, p_rows: p }); }); }, Promise.resolve());
      }) : Promise.resolve()).then(function () { tell('join'); B = {}; inbox = {}; since = safe = 0; epoch = null; return pull(); }).then(function () {
        var S = o.record(), m = C.moves(C.records(S), inbox), out; if (size(m)) C.renumber(S, m);
        S.ws = { u: E.uid, g: C.newId(), n: 0 }; if (batch) S.ws.move = batch; else S.ws.ok = 1; n = 0; whole = true; seen = null; gives = !used; out = joinWhole(); gives = false; safe = since;   // an unused record gives way to the account
        return commit().then(function (kept) { if (!kept) { delete S.ws; throw { code: 'no-space' }; } if (o.applied) o.applied(out); });
      }).then(function () { return o.lock ? o.lock(o.record().ws.g, lost).then(function (f) { release = f; }) : null; }).then(function () {
        tell('send'); stopped = false; needPull = false; return E.now();
      }).then(function () {
        if (E.state !== 'synced' && E.state !== 'held') throw { code: E.why || E.state }; tell('test'); return batch ? E.verify() : { state: 'verified', counts: {} };
      });
    };
    function read(id, at, out) { return o.rpc('snapshot_records', { p_id: id, p_offset: at, p_limit: PAGE }).then(function (r) { out = out.concat(r.rows); return r.more ? read(id, at + r.rows.length, out) : out; }); }
    E.readSnapshot = function (id) { return read(id, 0, []); };
    /* Makes a backup in the account, reads it back and rebuilds a record from it. Only then does the move count as complete. */
    E.verify = function (second) {
      var batch = ws().move; if (!batch) return Promise.resolve({ state: 'verified', counts: {} });
      return o.rpc('create_snapshot', { p_label: 'First complete copy', p_kind: 'manual' }).then(E.readSnapshot).then(function (list) {
        var got = {}, T = C.records(C.build(list)), bad = 0, id;
        list.forEach(function (r) { var id = r[1] + '|' + r[2], s = C.text(r[3]), K = C.KINDS[r[1]]; got[id] = 1; if (!B[id] || B[id].s !== s) bad++; else if (K && !K.grow && (!T[id] || T[id].s !== s)) bad++; });
        for (id in B) if (B[id].s !== 'null' && !got[id]) bad++;
        if (bad && !second) return E.now().then(function () { return E.verify(true); });                  // another device wrote in the meantime
        return o.rpc('finish_move', { p_batch: batch, p_result: { test: !bad, records: list.length } }).then(function (r) {
          if (r.state === 'verified') { var w = ws(); delete w.move; w.ok = 1; return commit().then(function () { return r; }); } return r;
        });
      });
    };
    /* Takes this browser's record out of the account's synchronisation; the account keeps what it has */
    E.part = function () { var S = o.record(), g = S.ws && S.ws.g; E.stop('parted'); delete S.ws; o.store(); return g ? o.base.drop(g) : Promise.resolve(); };
    E.linked = function () { return !!o.record().ws; };
    E.knows = function () { return { base: size(B), inbox: size(inbox), since: since, pending: size(pending), epoch: epoch }; };
    return E;
  };

  /* ---------- the base in this browser ----------
     One entry per record and one per base. Without this storage the engine still works, but joins without a base at every start. */
  C.baseStore = function () {
    var DB = 'ctrl-jrf-cloud', opened = null;
    function open() {
      if (!opened) opened = new Promise(function (ok, no) {
        if (!window.indexedDB) return no(new Error('no storage')); var q = indexedDB.open(DB, 1);
        q.onupgradeneeded = function () { q.result.createObjectStore('rows', { keyPath: ['g', 'id'] }); q.result.createObjectStore('meta', { keyPath: 'g' }); };
        q.onsuccess = function () { q.result.onversionchange = function () { q.result.close(); opened = null; }; ok(q.result); }; q.onerror = function () { no(q.error); }; q.onblocked = function () { no(new Error('blocked')); };
      }).catch(function (e) { opened = null; throw e; });
      return opened;
    }
    function range(g) { return IDBKeyRange.bound([g], [g, []]); }
    function work(mode, fn) { return open().then(function (db) { return new Promise(function (ok, no) { var t = db.transaction(['rows', 'meta'], mode), out = {}; t.oncomplete = function () { ok(out); }; t.onerror = t.onabort = function () { no(t.error || new Error('storage')); }; fn(t.objectStore('rows'), t.objectStore('meta'), out); }); }); }
    return {
      load: function (g) {
        return work('readonly', function (R, M, out) { var a = M.get(g), b = R.getAll(range(g)); a.onsuccess = function () { out.meta = a.result && a.result.m; }; b.onsuccess = function () { out.rows = {}; b.result.forEach(function (x) { out.rows[x.id] = [x.v, x.s, x.l]; }); }; });
      },
      save: function (g, meta, rows, whole) {
        return work('readwrite', function (R, M) { if (whole) R.delete(range(g)); for (var id in rows) { var r = rows[id]; if (r) R.put({ g: g, id: id, v: r[0], s: r[1], l: r[2] }); else if (!whole) R.delete([g, id]); } M.put({ g: g, m: JSON.parse(JSON.stringify(meta)) }); });
      },
      drop: function (g) { return work('readwrite', function (R, M) { R.delete(range(g)); M.delete(g); }).catch(function () {}); },
      /* bases that no window has used for thirty days */
      tidy: function (now, keep) { return work('readonly', function (R, M, out) { var q = M.getAll(); q.onsuccess = function () { out.old = q.result.filter(function (x) { return x.g !== keep && now - (x.m.at || 0) > 30 * 86400000; }).map(function (x) { return x.g; }); }; }).then(function (r) { return work('readwrite', function (R, M) { r.old.forEach(function (g) { R.delete(range(g)); M.delete(g); }); }); }).catch(function () {}); }
    };
  };
})(window.JRF);
