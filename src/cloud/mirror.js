/* The same record on several devices with the help of one row in the account.

   This is the simple form of the accounts. The database holds one row for each record: the whole record as it was sent
   last, and the number of that version. A device cannot send single changes, as the engine of the complete form does
   (engine.js). Instead it works like this:
   1. When the row still has the number this device knows, its own changes can be written at once.
   2. When the number is another one, the row is read and joined with the record of this browser, entry by entry, by the
      rules of src/cloud/map.js. The base, the last version both sides agreed on, shows who has changed or deleted what.
   3. A version is written only if the row still has the number that was read. Otherwise the turn begins again.

   Rules that protect the reader's work:
   - The record is written into this browser first and the base afterwards. Both carry the name of the same version (ws.b).
     When the names differ, the two sides are joined without a base, and then nothing is deleted anywhere.
   - The same is done when the row carries no valid mark, because the version of 25 December wrote it, which replaced
     records instead of joining them, and when a large part of the entries has vanished on one side without an order.
   - A version is noted before it is sent. When the answer is lost, the same one is sent once more, and the log in the row
     shows whether it had arrived. So nothing is counted twice.
   - A record that the reader has replaced or emptied on purpose leaves a mark of its own (cut). Only then do the other
     devices accept that much is missing.

   The row holds a complete record in the form of a backup file, with one more field:
     sync { rev: number of the version, no: its name, log: the names before it, dev: the device, cut: { no, at, why } }
   This file contains no screen and no network code of its own; both are handed over in `o`, as for the engine:
     table { head() -> { rev } | null, read() -> { rev, data } | null, insert(data), update(data, rev) -> whether it was written }
     keep(why, text) puts a copy aside in this browser, and the rest is the same as in engine.js. */
(function (J) {
  'use strict';
  var C = J.cloud = J.cloud || {}, LOG = 30, FULL = 6000, ROUNDS = 6, LAZY = 300000;
  var END = { 'signed-out': 1, 'email-unconfirmed': 1 };
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function size(o) { var n = 0; for (var k in o) if (has(o, k)) n++; return n; }
  function kindOf(id) { return id.slice(0, id.indexOf('|')); }
  function copy(x) { return x === undefined || x === null ? null : JSON.parse(JSON.stringify(x)); }
  function texts(R) { var t = {}; for (var id in R) t[id] = R[id].s; return t; }

  C.mirror = function (o) {
    var E = { state: 'off', why: '', uid: '', at: 0, conflicts: 0, refused: {}, open: 0, gone: 0, calls: 0 };
    var B = null, flight = null, row = null, memo = {}, known = false, wrote = o.now(), weight = 0, touched = false;
    var stopped = true, running = null, again = false, ask = true, timer = null, due = 0, wait = 0, flush = false, release = null, dead = false, joining = false, echo = '', echoes = 0;

    function set(state, why) { E.state = state; E.why = why || ''; if (o.changed) o.changed(E); }
    function ws() { return o.record().ws || {}; }
    /* The reader has replaced the whole record on purpose; what is missing in it is then meant to be missing */
    function strict() { return !!ws().all; }
    /* The base, when it belongs to the record as it stands in this browser */
    function base() { return B && B.no === ws().b ? B : null; }
    /* An unused record gives way to the account, whatever it was last saved for */
    function blank(R) { for (var id in R) if (!C.BLANK[kindOf(id)]) return false; return true; }
    function open(data) { data = copy(data); delete data.sync; delete data.ws; return C.records(J.normalize(data)); }

    /* ---------- storing: the record first, the base afterwards ---------- */
    function store() { var w = ws(); w.n = (w.n || 0) + 1; E.full = !o.store(); return !E.full; }
    function note(rows) {
      var meta = { u: E.uid, base: B ? { rev: B.rev, no: B.no, log: B.log, cut: B.cut } : null, flight: flight ? { rev: flight.rev, no: flight.no, log: flight.log, cut: flight.cut } : null, at: o.now() };
      return o.base.save(ws().g, meta, rows, false).catch(function () {});             // without this storage the next start joins without a base
    }
    function load(x) {
      var m = x && x.meta, r = (x && x.rows) || {}; B = flight = null; if (!m || m.u !== E.uid) return;
      if (m.flight && r.flight) flight = Object.assign({}, m.flight, { txt: r.flight[1] });
      if (m.base && r.base) B = Object.assign({}, m.base, { rec: texts(open(JSON.parse(r.base[1]))) });
      if (flight && flight.no === ws().b) { B = Object.assign({}, flight, { rev: flight.rev + 1, rec: texts(open(JSON.parse(flight.txt))) }); flight = null; }     // it had arrived; only the note about it was lost
    }

    /* ---------- comparing ---------- */
    /* Long lists of answers are shortened by every device to the same length. Where that has happened, the days at the end
       of the list prove nothing. */
    function edge(R) { var n = 0, first = Infinity; for (var id in R) if (id.slice(0, 8) === 'answers|') { n += (R[id].d || JSON.parse(R[id].s)).length; first = Math.min(first, +id.slice(8)); } return n >= FULL ? first : -1; }
    /* What this device has and the version t (names and texts) has not: 0 nothing, 1 only what can wait, 2 work */
    function differs(R, t) {
      var out = 0, id, K, m, s, all = {}, cut = null; for (id in R) all[id] = 1; for (id in t) all[id] = 1;
      for (id in all) {
        m = R[id] ? R[id].s : 'null'; s = t[id] === undefined ? 'null' : t[id]; if (m === s) continue; K = C.KINDS[kindOf(id)]; if (!K) continue;
        if (K.same && R[id] && s !== 'null' && !strict() && C.text(K.same(JSON.parse(s), R[id].d)) === s) continue;
        if (K.grow && !strict()) { if (!R[id]) continue; if (cut === null) { var T = {}; for (var i in t) if (kindOf(i) === 'answers') T[i] = { s: t[i] }; cut = Math.max(edge(R), edge(T)); } if (+id.slice(id.indexOf('|') + 1) <= cut) continue; }
        if (!K.lazy) return 2; out = 1;
      }
      return out;
    }
    /* Whether a large part of the entries of the base is missing */
    function lost(b, R) { var n = 0, gone = 0; for (var id in b) if (b[id] !== 'null' && !(C.KINDS[kindOf(id)] || {}).grow) { n++; if (!R[id]) gone++; } return gone > 20 && gone > n * 0.3; }

    /* ---------- joining the row with the record of this browser ---------- */
    function join(r) {
      var P = r.data || {}, S = o.record(), w = S.ws, mark = P.sync && P.sync.rev === r.rev && P.sync.no ? P.sync : null, b = null, T, R, x, m, out = [], res = {}, id, clash = 0, later, order = !!w.all, now = {};
      /* a version of this device whose answer was lost: the log of the row shows that it had arrived */
      if (flight) { if (mark && mark.log.indexOf(flight.no) >= 0) { B = Object.assign({}, flight, { rec: texts(open(JSON.parse(flight.txt))) }); w.b = B.no; } flight = null; }
      T = open(P); R = C.records(S, memo); if (base()) b = B.rec;
      if (b && !mark) b = null; if (b && !(mark.cut && (!B.cut || B.cut.no !== mark.cut.no)) && lost(b, T)) b = null; if (b && !order && lost(b, R)) b = null;
      later = (!b && blank(R)) || (S.savedAt || 0) < (P.savedAt || 0) ? 't' : 'm';
      if (!b && order) { if (o.keep && size(T)) o.keep('from the account, before the record was replaced', JSON.stringify(P)); }        // the reader has decided that this record counts
      else {
        m = C.moves(R, T, b); if (size(m)) { C.renumber(S, m); R = C.records(S, memo); }
        if (b) {
          var all = {}, stop = edge(R); for (id in b) all[id] = 1; for (id in R) all[id] = 1; for (id in T) all[id] = 1;
          for (id in all) {
            var K = C.KINDS[kindOf(id)], p = C.split(id), ms = R[id] ? R[id].s : 'null', ts = T[id] ? T[id].s : 'null', bs = b[id] === undefined ? 'null' : b[id], here = ms !== bs, there = ts !== bs; if (!K) continue;
            if (K.same && bs !== 'null' && !order) { if (here && R[id] && C.text(K.same(JSON.parse(bs), R[id].d)) === bs) here = false; if (there && T[id] && C.text(K.same(JSON.parse(bs), T[id].d)) === bs) there = false; }
            if (K.grow) { if (here && !R[id] && !order) here = false; if (there && !T[id] && !(mark.cut && (!B.cut || B.cut.no !== mark.cut.no))) there = false; if (+p.i <= stop) continue; }       // shortened, not deleted
            if (!there) continue; if (!here) { res[id] = { d: T[id] ? T[id].d : null, s: ts }; continue; }
            if (ms === ts && !(K.sums && mark.dev !== o.device && !order)) continue;
            x = C.join(p.k, p.i, bs === 'null' ? C.nothing(p.k) : JSON.parse(bs), R[id] ? R[id].d : null, T[id] ? T[id].d : null, { later: later, both: true }); if (x.other !== undefined) clash++; res[id] = x;
          }
        } else {
          x = C.joinAll(R, T, { later: function () { return later; }, both: true }); clash = x.clashes.length; stop = edge(R);
          for (id in x.out) if (!(id.slice(0, 8) === 'answers|' && +id.slice(8) <= stop)) res[id] = x.out[id];
        }
        if (clash && o.keep) o.keep('before two versions were joined');        // what could not be united is still in the copy
        for (id in res) { if ((R[id] ? R[id].s : 'null') === res[id].s) continue; out.push({ id: id, k: C.split(id).k, i: C.split(id).i, old: R[id] ? JSON.parse(R[id].s) : null, now: copy(res[id].d) }); }
        out.forEach(function (y) { C.apply(S, y.k, y.i, copy(y.now)); });
      }
      B = { rev: r.rev, no: mark ? mark.no : 'r' + r.rev, log: mark ? mark.log : [], cut: (mark && mark.cut) || (B && B.cut) || null, rec: texts(T) };
      w.b = B.no; w.ok = 1; known = true;
      if (!store()) return { list: out, wait: Promise.resolve() };
      return { list: out, wait: note({ base: [r.rev, JSON.stringify(P)], flight: null }) };
    }

    /* ---------- writing ---------- */
    function write() {
      var S = o.record(), R = (C.clean(S), C.records(S, memo)), f = { no: C.newId().replace(/-/g, '').slice(0, 12), rev: B ? B.rev : 0 }, p = {}, k;
      f.log = [f.no].concat(B ? B.log : []).slice(0, LOG); f.cut = strict() ? { no: f.no, at: o.now(), why: String(S.ws.all) } : (B && B.cut) || null;
      if (!store()) return Promise.resolve(true);                                        // no room in this browser: nothing is sent that is not also here
      for (k in S) if (C.LOCAL.indexOf(k) < 0 || k === 'v' || k === 'savedAt' || k === 'activeAt') p[k] = S[k];
      p.sync = { rev: f.rev + 1, no: f.no, log: f.log, dev: o.device, cut: f.cut }; f.txt = JSON.stringify(p); f.rec = texts(R); f.of = S; flight = f; weight = f.txt.length;
      return note({ flight: [f.rev, f.txt] }).then(fly);
    }
    /* Answer: whether the version is in the account now */
    function fly() {
      var f = flight, data = JSON.parse(f.txt); if (dead) return Promise.reject({ code: 'resting' }); E.calls++;
      return (f.rev ? o.table.update(data, f.rev) : o.table.insert(data)).then(function (ok) {
        if (!ok) { f.over = true; known = false; return false; }                           // another device was first; the row has to be read
        var S = o.record(), w = S.ws; if (!w) return true; B = { rev: f.rev + 1, no: f.no, log: f.log, cut: f.cut, rec: f.rec || texts(open(data)) }; flight = null; known = true; wrote = o.now(); touched = false;
        w.b = f.no; w.ok = 1; if (w.all && f.cut && f.cut.no === f.no && f.of === S) delete w.all; if (!store()) return true;
        return note({ base: [B.rev, f.txt], flight: null }).then(function () { return true; });
      });
    }

    /* ---------- one turn ---------- */
    function turn(round) {
      var held = false; if (stopped) return Promise.resolve();
      return (flight && !flight.over ? fly() : Promise.resolve(true)).then(function () {
        if (row || stopped) return row; var b = base(), d; if (flight) { ask = false; E.calls++; return o.table.read(); }
        if (b && known && !ask) { d = differs(C.records(o.record(), memo), b.rec); E.open = d; return d > 1 || (d && (flush || o.now() - wrote > LAZY)) ? 'write' : 'same'; }
        ask = false; E.calls++;
        return o.table.head().then(function (h) { if (!h) return null; if (b && h.rev === b.rev) { known = true; return 'again'; } E.calls++; return o.table.read(); });
      }).then(function (r) {
        if (stopped || r === 'same') return; if (r === 'again') return turn(round); if (r === 'write') return write().then(function (ok) { if (!ok) return next(round); });
        if (!r) { if (ws().ok) { E.stop('account-empty'); return; } B = null; flight = null; return write().then(function (ok) { if (!ok) return next(round); }); }        // nothing is stored yet, or the row was removed
        if (!joining && o.busy && o.busy()) { row = r; held = true; return; }
        row = null; var j = join(r); return j.wait.then(function () {
          if (j.list.length && o.applied) o.applied(j.list); if (E.full) return;
          var R = C.records(o.record(), memo); if (strict() && !differs(R, B.rec)) delete o.record().ws.all;
          if (differs(R, B.rec) < 2) { echoes = 0; return; }
          /* Two devices that store the same entry in different forms must not answer each other for ever */
          var h = C.hash(JSON.stringify(texts(R))); echoes = h === echo && !touched ? echoes + 1 : 0; echo = h; if (echoes < 3) return next(round);
        });
      }).then(function () { E.held = held; });
    }
    function next(round) { if (round >= ROUNDS) throw { code: 'busy' }; return turn(round + 1); }
    function cycle() {
      if (stopped) return Promise.resolve(E); if (running) { again = true; return running; } set('working');
      running = Promise.resolve().then(function () { if (o.again) o.again(); return turn(1); }).then(function () {
        running = null; wait = 0; if (stopped) return E; E.at = o.now(); if (again) { again = false; return cycle(); } flush = false;
        set(E.full ? 'full' : row ? 'held' : 'synced'); if (row) E.kick(2000); else if (E.open === 1) E.kick(LAZY); return E;
      }, function (e) {
        running = null; again = false; if (stopped) return E; var c = e && e.code || 'network'; if (END[c]) { E.stop(c); return E; } if (c === 'resting') return E;
        ask = true; wait = Math.min(300000, wait ? wait * 3 : 5000); set('waiting', c); E.kick(wait); return E;
      });
      return running;
    }

    /* ---------- for the rest of the app ---------- */
    E.kick = function (ms) { var at = o.now() + (ms || 0); if (stopped || (timer && due <= at)) return; clearTimeout(timer); due = at; timer = setTimeout(function () { timer = null; cycle(); }, ms || 0); };
    /* The record was saved in this browser. A large record is sent less often, because each time the whole of it travels. */
    E.saved = function () { touched = true; if (E.state === 'waiting') return; E.kick(o.delay !== undefined ? o.delay : Math.max(5000, wrote + Math.min(300000, Math.max(15000, weight / 5)) - o.now())); };
    /* The page is being left: send what is open now */
    E.leave = function () { if (stopped || row) return; flush = true; cycle(); };
    /* Something may have changed in the account */
    E.look = function () { ask = true; if (!stopped) { wait = 0; E.kick(0); } };
    /* Sends and receives everything now; resolves when both sides are the same or the attempt has failed */
    E.now = function () { ask = true; flush = true; wait = 0; return cycle().then(function (x) { return !stopped && ask && E.state !== 'waiting' ? cycle() : x; }); };
    E.stop = function (why) { stopped = true; clearTimeout(timer); timer = null; if (release) { release(); release = null; } set('stopped', why); };
    /* Another window takes over. What is under way is finished first. */
    E.rest = function () { if (stopped) return Promise.resolve(); stopped = true; clearTimeout(timer); timer = null; return (running || Promise.resolve()).then(function () { E.stop('resting'); }); };
    function taken() { dead = true; release = null; if (!stopped) E.stop('resting'); }
    /* How many entries of this browser the account does not hold yet */
    E.waiting = function () { var R = C.records(o.record(), memo), b = base(), n = 0, id; if (!b) return size(R); for (id in R) if (R[id].s !== b.rec[id]) { var one = {}, t = {}; one[id] = R[id]; if (b.rec[id] !== undefined) t[id] = b.rec[id]; if (differs(one, t)) n++; } for (id in b.rec) if (!R[id] && !(C.KINDS[kindOf(id)] || {}).grow) n++; return n; };
    E.linked = function () { return !!o.record().ws; };
    E.answer = function () { return E.now(); };

    function begin(g) {
      return (o.lock ? o.lock(g, taken) : Promise.resolve(null)).then(function (free) {
        release = free; if (stopped) { if (free) free(); release = null; return 'resting'; } if (o.again) o.again(); var w = o.record().ws;
        if (!w || w.g !== g) { if (free) free(); release = null; if (!w) { set('new'); stopped = true; return 'new'; } return E.start(E.uid); }       // connected anew by another window in the meantime
        return o.base.load(g).catch(function () { return null; }).then(function (x) { if (stopped) return 'resting'; load(x); return cycle().then(function () { return 'open'; }); });
      });
    }
    /* Starts for an account. Answer: 'new' when this browser's record has never been connected with it. */
    E.start = function (uid) {
      var w = o.record().ws; E.uid = uid; if (!w || w.u !== uid || !w.one) { set('new'); return Promise.resolve('new'); } stopped = false; ask = true; return begin(w.g);
    };

    /* ---------- the first connection ---------- */
    /* Reads both records without changing either. Answer: { blank, mine, theirs, used, sum, clashes, empty } */
    E.compare = function () {
      return o.table.read().then(function (r) {
        var R = C.records(J.normalize(copy(o.record()))), T = r ? open(r.data) : {}, id, none = blank(R), n = 0, j; for (id in T) if (!C.BLANK[T[id].k]) n++;
        j = C.joinAll(R, T, { later: function () { return none ? 't' : 'm'; }, both: true }); return { blank: none, mine: size(R), theirs: size(T), used: n, sum: j.sum, clashes: j.clashes, empty: !r };
      });
    };
    /* Joins both records, sends the result, reads it back and compares. `step` hears about the progress. */
    E.connect = function (step) {
      var tell = step || function () {}, S = o.record(), was = texts(C.records(S));
      tell('copy'); S.ws = { u: E.uid, g: C.newId(), n: 1, one: 1 }; stopped = false; ask = joining = true; tell('join');
      return begin(S.ws.g).then(function (how) {
        joining = false; if (how === 'resting') throw { code: 'resting' }; if (E.state !== 'synced' && E.state !== 'held') throw { code: E.why || E.state }; tell('test'); return o.table.read();
      }).then(function (r) {
        var T = r ? open(r.data) : {}, c = {}, bad = 0; C.COLLECTIONS.forEach(function (x) { c[x[0]] = { read: 0, present: 0, identical: 0 }; });
        for (var id in was) { var p = C.split(id), a = c[C.KINDS[p.k].c]; a.read++; if (T[id]) { a.present++; if (T[id].s === was[id]) a.identical++; } else if (!/^(imported|answers)$/.test(p.k)) bad++; }       // imported questions may have received another number
        return { state: bad ? 'merged' : 'verified', counts: c };
      }).catch(function (e) { joining = false; throw e; });
    };
    /* Takes this browser's record out of the account's synchronisation; the account keeps what it has */
    E.part = function () { var S = o.record(), g = S.ws && S.ws.g; E.stop('parted'); delete S.ws; o.store(); return g ? o.base.drop(g) : Promise.resolve(); };
    E.knows = function () { return { rev: B && B.rev, no: B && B.no, b: ws().b, flight: flight && flight.no, base: !!base(), log: B && B.log, cut: B && B.cut }; };
    return E;
  };
})(window.JRF);
