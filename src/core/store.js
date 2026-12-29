/* State, persistence, scheduling and the study log. The record is kept in this browser. It leaves the browser only when
   the reader exports it or connects it with an account (src/cloud), and even then this copy stays the working one. */
(function (J) {
  'use strict';
  var STORE = J.BRAND.storage, BASEKEY = STORE.key, REG = STORE.registry;
  var DAY = 86400000;

  /* ---------- accounts (one progress store per person on this device) ---------- */
  var storageOK = (function () { try { localStorage.setItem('jrf-t', '1'); localStorage.removeItem('jrf-t'); return true; } catch (e) { return false; } })();
  function readReg() { try { var r = JSON.parse(localStorage.getItem(REG) || 'null'); if (r && r.list && r.list.length) return r; } catch (e) {} return null; }
  function writeReg(r) { try { localStorage.setItem(REG, JSON.stringify(r)); } catch (e) {} }
  function keyFor(id) { return id === 'main' ? BASEKEY : BASEKEY + ':' + id; }
  /* An entry can hold a second record beside its own, for going through the platform as a student. Which of the two is
     open is noted for each entry. */
  var SIDE = ':workspace:student', CHOICE = 'jrf-workspace:';
  function sideOf(id) { try { return localStorage.getItem(CHOICE + id) === 'student' ? 'student' : 'personal'; } catch (e) { return 'personal'; } }
  function openKey(id) { return keyFor(id) + (sideOf(id) === 'student' ? SIDE : ''); }

  /* Progress saved under an earlier platform name is copied to the current key, checked, and only then removed.
     Where both exist, the copy with the later activity is kept. */
  function migrate() {
    if (!storageOK) return 0;
    var moved = 0;
    STORE.legacy.forEach(function (old) {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k === old || k.indexOf(old + ':') === 0) keys.push(k); }
      keys.forEach(function (k) {
        try {
          var to = BASEKEY + k.slice(old.length), raw = localStorage.getItem(k), a = JSON.parse(raw), cur = localStorage.getItem(to), b = cur ? JSON.parse(cur) : null;
          if (!a || a.v !== 1) return;
          if (!b || (a.savedAt || 0) > (b.savedAt || 0)) {
            try { localStorage.setItem(to, raw); }
            catch (full) {                              // no room for two copies: move instead, and put it back if that fails
              localStorage.removeItem(k);
              try { localStorage.setItem(to, raw); } catch (e) { localStorage.setItem(k, raw); return; }
            }
            if (localStorage.getItem(to) !== raw) { if (!localStorage.getItem(k)) localStorage.setItem(k, raw); return; }
          }
          localStorage.removeItem(k);
          moved++;
        } catch (e) { /* an unreadable record is left exactly where it is */ }
      });
    });
    return moved;
  }
  J.migrated = migrate();
  var reg = readReg(), OWNER = reg ? reg.active : 'main', SPACE = sideOf(OWNER), KEY = openKey(OWNER);

  function todayStr(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, dd = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
  }
  function parseDay(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dayNum(s) { return Math.round(parseDay(s || todayStr()).getTime() / DAY); }
  function addDays(s, n) { var d = parseDay(s); d.setDate(d.getDate() + n); return todayStr(d); }
  function diffDays(a, b) { return Math.round((parseDay(b) - parseDay(a)) / DAY); }
  J.date = { today: todayStr, parse: parseDay, num: dayNum, add: addDays, diff: diffDays };

  function fresh() {
    var t = todayStr();
    return {
      v: 1,
      created: t,
      profile: { name: '', start: t, days: 120, goalQ: 40, goalMin: 150, purpose: '', target: '', examDate: '', hours: 0 },
      prefs: {
        skin: 'auto', font: 'inter', size: 17, lh: 1.65, ls: 0, motion: 'auto',
        read: 'serif', width: 'medium', level: 'essential', confidence: true,
        focus: false, sound: false, voice: 'english', cardMode: false,
        tFocus: 25, tBreak: 5, keys: true, newCards: 25, calTime: '07:00', calMins: 120, calRemind: 15
      },
      topics: {}, q: {}, cards: {}, log: {}, xp: 0,
      streak: { cur: 0, best: 0, last: '' }, freeze: 2,
      badges: {}, pyq: [], dump: [], mocks: [], quests: { day: '', list: [] },
      notes: {}, plan: null, planTicks: {}, recent: [], navOpen: {}, now: null, seen: { dyn: {} }, vid: { it: {}, goal: 3, cnt: {} }, combo: 0, bestCombo: 0, chrono: 0, mapHits: 0,
      /* learning record */
      att: [],            // attempts, newest last: [question id, day number, correct 0/1, option chosen, seconds, confidence 0-3, answer changes, mode, unit, dimension, topic, stage]
      err: {},            // error notebook: id -> { t: cause, by: 'inferred' | 'reader', note, res: day closed, n: times missed, last, p: option chosen, u: unit, tp: topic }
      marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} },
      hl: {}, bm: {}, read: {}, act: {},
      diag: null, lib: {}, lab: {}, books2: {}, cmaps: [], boards: [], mnem: [], teach: {}, debates: {}, reports: [], desk: [], exam: null, retest: {},
      /* visual studio */
      mem: {},            // item -> [attempts, unaided, with help, failed, last day, stability, separate days recalled unaided since the last failure, first of those days, kinds of question, seconds, last result, last unaided day]
      vis: { lv: {}, f: '', cues: true }, vault: [], mmaps: {}
    };
  }

  var S, known = null;           // the text of the record as this window last read or wrote it
  function normalize(o) {
    var f = fresh();
    for (var k in f) if (!(k in o)) o[k] = f[k];
    for (var p in f.prefs) if (!(p in o.prefs)) o.prefs[p] = f.prefs[p];
    for (var q in f.profile) if (!(q in o.profile)) o.profile[q] = f.profile[q];
    if (!o.seen || !o.seen.dyn) o.seen = { dyn: {} };
    if (!o.vid) o.vid = { it: {}, goal: 3, cnt: {} }; delete o.sync;          // the mark of the row in the account, which an earlier version took over with the record
    for (var mk in f.marks) if (!o.marks[mk]) o.marks[mk] = {};
    if (!o.hasBooks) { for (var c in o.cards) if (c.indexOf('f|') === 0) { o.hasBooks = 1; break; } for (var b in o.q) if (!o.hasBooks && b.indexOf('b|') === 0) { o.hasBooks = 1; break; } }
    return o;
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { S = normalize(JSON.parse(raw)); keep(raw, line(S, raw)); return; }
    } catch (e) { /* storage blocked: run in memory */ }
    S = fresh(); if (reg && SPACE === 'student') S.profile.name = (reg.list.filter(function (a) { return a.id === reg.active; })[0] || {}).name || '';
  }
  /* ---------- several windows of one browser ----------
     The record can be open in several windows. When another one has written since this one last read, the changes of both
     are joined before this one writes, so that a window left open for days cannot put an old record over a new one.
     What only one window changed is taken from it. Counts are added up, lists keep the entries of both, two versions of a
     note stand one after the other, and otherwise the window that is writing now decides.

     Browsers pass on what one window stores with a delay of some milliseconds. When two windows store at the same moment,
     neither knows of the other, and the version that arrives last replaces the first. So every version carries a mark, `by`:
     when it was saved, its own number, and the numbers of the versions before it. A window whose version is missing there
     joins both sides from the last version they had in common, and stores its part again. */
  var past = [], own = false;                                 // versions this window has read or written, the newest first; own: the newest is ours, and nobody has built on it yet
  /* The numbers of a version and of those before it. One without a valid mark, from an earlier version of the platform, is known by its time and length */
  function line(o, raw) { return o.by && o.by.at === o.savedAt && Array.isArray(o.by.log) && o.by.log.length ? o.by.log : ['u' + (+o.savedAt || 0).toString(36) + '-' + raw.length.toString(36)]; }
  function keep(raw, log) { known = raw; past.unshift({ raw: raw, log: log }); var i, n = 0; for (i = 0; i < past.length && i < 16 && (i < 3 || n < 6e6); i++) n += past[i].raw.length; past.length = i; }
  /* The version that both sides had in common, when `log` shows that the last version of this window was replaced unseen */
  function common(log) { var i; if (own && log.indexOf(past[0].log[0]) < 0) for (i = 1; i < past.length; i++) if (log.indexOf(past[i].log[0]) >= 0) return past[i]; return null; }
  var WHOLE = { plan: 1, exam: 1, sess: 1, now: 1, streak: 1, diag: 1, dayMin: 1, teachDraft: 1, pf: 1 };
  function plain(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function same(a, b) { return a === b || JSON.stringify(a) === JSON.stringify(b); }
  /* Where the record counts: the two increases are added, also when they happen to be equal */
  var PLACES = { q: [0, 1], cards: [2, 3], mem: [0, 1, 2, 3] };
  function counts(p) { var f = p[0], n = p.length; return n === 1 ? /^(xp|chrono|mapHits)$/.test(f) : f === 'log' ? n > 2 : f === 'vid' ? p[1] === 'cnt' : f === 'lab' ? n === 3 : f === 'err' ? p[2] === 'n' : f === 'topics' && p[2] === 'revs'; }
  function sum(x, y, z) { return Math.max(0, Math.round((y + z - (+x || 0)) * 100) / 100); }
  function figures(a) { return a.length && a.every(function (x) { return typeof x === 'number' || x === null; }); }
  function union(b, a, c) {
    var t = function (l) { var o = {}; l.forEach(function (x) { o[JSON.stringify(x)] = 1; }); return o; }, B = t(b), A = t(a), O = t(c);
    return a.filter(function (x) { x = JSON.stringify(x); return !B[x] || O[x]; }).concat(c.filter(function (x) { x = JSON.stringify(x); return !B[x] && !A[x]; }));
  }
  /* Two texts that grew from the same one. Changes in different lines are both kept, and so are two additions at the
     same place; null means that the same lines were changed in different ways. */
  J.joinText = function (b, m, t, later) {
    if (m === t) return m;
    if (b === undefined || b === null) { if (t.indexOf(m) >= 0) return t; if (m.indexOf(t) >= 0) return m; return null; }
    if (m === b) return t; if (t === b) return m;
    var B = b.split('\n');
    function change(txt) { var X = txt.split('\n'), s = 0, e = 0; while (s < B.length && s < X.length && B[s] === X[s]) s++; while (e < B.length - s && e < X.length - s && B[B.length - 1 - e] === X[X.length - 1 - e]) e++; return { s: s, e: B.length - e, put: X.slice(s, X.length - e) }; }
    var p = change(m), q = change(t), one, two;
    if (p.s === q.s && p.e === q.e && p.s === p.e) { one = later === 't' ? p : q; two = one === p ? q : p; return B.slice(0, p.s).concat(one.put, two.put, B.slice(p.e)).join('\n'); }
    if (p.s <= q.s) { one = p; two = q; } else { one = q; two = p; }
    if (one.e > two.s || (one.s === two.s)) return null;
    return B.slice(0, one.s).concat(one.put, B.slice(one.e, two.s), two.put, B.slice(two.e)).join('\n');
  };
  /* b: what both began with, a: this window, changed in place, c: the other window. Answer: how much was taken over */
  function both(b, a, c, path) {
    var keys = {}, n = 0; [b, a, c].forEach(function (o) { Object.keys(o).forEach(function (k) { keys[k] = 1; }); });
    Object.keys(keys).forEach(function (k) {
      var x = b[k], y = a[k], z = c[k], p = path.concat(k), t;
      if (!path.length && k === 'by') return;
      if (!path.length && (k === 'savedAt' || k === 'activeAt')) { a[k] = Math.max(+y || 0, +z || 0); return; }
      if (same(x, z)) return;                                                                    // the other window has not touched it
      if (same(x, y)) { n++; if (z === undefined) delete a[k]; else if (plain(y) && plain(z)) both(plain(x) ? x : {}, y, z, p); else a[k] = z; return; }
      if (!path.length && k === 'ws' && y && z) { if ((z.n || 0) > (y.n || 0)) a.ws = z; return; }
      if (!path.length && WHOLE[k]) return;
      if (plain(y) && plain(z)) { n += both(plain(x) ? x : {}, y, z, p); return; }
      if (typeof y === 'number' && typeof z === 'number' && counts(p)) { n++; a[k] = sum(x, y, z); return; }
      if (Array.isArray(y) && Array.isArray(z)) {
        x = Array.isArray(x) ? x : [];
        if (figures(y) && figures(z)) { t = path[0] === 'log' ? y.map(function (v, i) { return i; }) : PLACES[path[0]] || []; n++; t.forEach(function (i) { if (i < y.length) y[i] = sum(x[i], +y[i] || 0, +z[i] || 0); }); return; }
        if (!same(y, z)) { n++; a[k] = union(x, y, z); } return;
      }
      if (y === z || typeof y !== 'string' || typeof z !== 'string' || (path[0] !== 'notes' && path[1] !== 'note' && Math.max(y.length, z.length) < 60)) return;
      t = J.joinText(typeof x === 'string' ? x : undefined, y, z, 'm'); n++; a[k] = t !== null ? t : y.indexOf(z) >= 0 ? y : z.indexOf(y) >= 0 ? z : y + '\n\n' + z;
    });
    return n;
  }
  /* Takes over what another window has written. Answer: whether the record in this window has changed by it */
  function refresh() { var r = take(); if (r.lost) put(); return r.n > 0; }
  function take() {
    var raw, b, c, n, old, none = { n: 0 }; if (closed || !storageOK) return none; try { raw = localStorage.getItem(KEY); } catch (e) { return none; }
    if (raw === known) return none;
    if (!raw) { if (!listed()) closed = true; return none; }                                       // removed in another window: it is not brought back
    try { c = normalize(JSON.parse(raw)); old = common(line(c, raw)); b = known ? normalize(JSON.parse(old ? old.raw : known)) : fresh(); } catch (e) { return none; }
    own = false; keep(raw, line(c, raw)); n = both(b, S, c, []); if (n) J.emit('joined', n); return { n: n, lost: !!old };
  }
  function listed() { return !reg || (readReg() || { list: [] }).list.some(function (a) { return a.id === reg.active; }); }
  /* Another window has changed the entry `key`; value: what it holds now. Called also while this window is not seen */
  J.heard = function (key, value) {
    var log; if (closed) return; if (key === KEY && value === null) dropped = Date.now();
    if (dropped && Date.now() - dropped < 5000 && !listed()) { closed = true; wipe(reg.active); return; }        // removed there, while this window was storing it
    if (key !== KEY || !own || !value) return; try { value = localStorage.getItem(KEY); if (!value || value === known) return; log = line(JSON.parse(value), value); } catch (e) { return; }
    if (common(log)) refresh(); else if (log.indexOf(past[0].log[0]) >= 0) own = false;
  };
  var saveTimer = null, kept = true, closed = false, dropped = 0;
  function put() {
    if (closed) return; take(); if (closed) return;
    S.by = { at: S.savedAt, log: [Math.random().toString(36).slice(2, 8)].concat(past.length ? past[0].log : []).slice(0, 60) };
    try { var t = JSON.stringify(S); localStorage.setItem(KEY, t); keep(t, S.by.log); own = kept = true; } catch (e) { kept = false; }
    J.emit('saved');
  }
  function save(now) {
    S.savedAt = Date.now();
    try { if (sessionStorage.getItem('jrf-in')) sessionStorage.setItem('jrf-in-at', String(S.savedAt)); } catch (e) {}
    clearTimeout(saveTimer);
    if (now) put(); else saveTimer = setTimeout(put, 250);
  }
  /* Whether the last attempt to write the record into this browser succeeded */
  J.kept = function () { return kept; };
  load();
  J.bootActiveAt = S.activeAt || 0;

  function sess(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function pinHash(id, pin) { return J.hash('pin|' + id + '|' + pin).toString(36); }
  function wipe(id) { [keyFor(id), keyFor(id) + '~copies', keyFor(id) + SIDE, keyFor(id) + SIDE + '~copies', CHOICE + id, 'ctrl-jrf-auth:' + id].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); }
  /* Another window may have changed the list of records. Which one is open is a matter of each window. */
  function relist() { var r = readReg(); if (r) { if (reg) reg.list = r.list; else reg = r; } }
  function findAcc(id) { return reg ? reg.list.filter(function (a) { return a.id === id; })[0] : null; }
  var COLORS = ['#2F62A8', '#4E6413', '#0B1E3A', '#742F35', '#1C6E72', '#6A4A9C', '#7A5B00'];
  J.accounts = {
    ok: storageOK,
    list: function () { return reg ? reg.list.slice() : []; },
    active: function () { return reg ? findAcc(reg.active) : null; },
    /* '' = go straight in; 'create' = first account; 'pick' = choose / unlock */
    needsLogin: function () {
      if (!storageOK) return '';
      if (!reg) return 'create';
      var a = findAcc(reg.active);
      if (!a || a.out) return 'pick';
      if (sess('jrf-in') === a.id) {
        var at = +(sess('jrf-in-at') || 0);
        if (!a.pin || Date.now() - at < 30 * 60000) { sess('jrf-in-at', String(Date.now())); return ''; }
        sess('jrf-in', null); return 'pick';
      }
      if (!a.pin && reg.remember !== false) { sess('jrf-in', a.id); sess('jrf-in-at', String(Date.now())); return ''; }
      return 'pick';
    },
    relist: relist,
    create: function (name, pin) {
      relist();
      name = String(name || '').trim().slice(0, 40) || 'Me';
      var first = !reg, id = first ? 'main' : 'a' + Date.now().toString(36);
      if (first) reg = { active: 'main', remember: true, list: [] };
      var acc = { id: id, name: name, pin: pin ? pinHash(id, pin) : '', created: todayStr(), color: COLORS[reg.list.length % COLORS.length] };
      reg.list.push(acc);
      if (first) { S.profile.name = name; save(true); reg.active = id; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now())); return { reload: false, acc: acc }; }
      var f = fresh(); f.profile.name = name;
      try { localStorage.setItem(keyFor(id), JSON.stringify(f)); } catch (e) {}
      reg.active = id; reg.remember = true; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now()));
      return { reload: true, acc: acc };
    },
    checkPin: function (id, pin) { var a = findAcc(id); return !!a && (!a.pin || a.pin === pinHash(id, pin)); },
    login: function (id, pin) {
      var a = findAcc(id); if (!a || a.out || !J.accounts.checkPin(id, pin)) return false;
      return J.accounts.open(id);
    },
    /* opens an account whose owner has already been recognised, by the PIN or by a sign-in */
    open: function (id) {
      var same = reg.active === id && KEY === openKey(id);
      if (!same) save(true);
      reg.active = id; reg.remember = true; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now()));
      return { reload: !same };
    },
    logout: function () { save(true); if (reg) { reg.remember = false; writeReg(reg); } sess('jrf-in', null); },
    rename: function (id, name) { relist(); var a = findAcc(id); if (!a) return; a.name = String(name).trim().slice(0, 40) || a.name; writeReg(reg); if (id === reg.active) { S.profile.name = a.name; save(); } },
    setPin: function (id, pin) { relist(); var a = findAcc(id); if (!a) return; a.pin = pin ? pinHash(id, pin) : ''; writeReg(reg); },
    remove: function (id) {
      relist(); if (!reg || id === reg.active) return false;
      reg.list = reg.list.filter(function (a) { return a.id !== id; }); writeReg(reg);
      wipe(id); return true;
    },
    /* The connection with an account in the cloud is noted in the entry: cloud (its id), mail, role, out (signed out) */
    note: function (id, fields) { relist(); var a = findAcc(id); if (!a) return null; for (var k in fields) { if (fields[k] === null) delete a[k]; else a[k] = fields[k]; } writeReg(reg); return a; },
    connected: function (uid) { return reg ? reg.list.filter(function (a) { return a.cloud === uid; })[0] || null : null; },
    /* removes the open account from this browser; nothing is written afterwards, so the page has to be loaded again */
    forget: function (id) {
      relist(); closed = closed || !!reg && reg.active === id; if (!reg) return; reg.list = reg.list.filter(function (a) { return a.id !== id; }); wipe(id);
      if (!reg.list.length) { try { localStorage.removeItem(REG); } catch (e) {} } else { if (reg.active === id) reg.active = ''; reg.remember = false; writeReg(reg); } sess('jrf-in', null);
    },
    peek: function (id) { try { var o = JSON.parse(localStorage.getItem(keyFor(id)) || 'null'); return o ? { xp: o.xp || 0, streak: (o.streak || {}).cur || 0, learned: Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length } : null; } catch (e) { return null; } },
    cloudPrefix: function () { return !reg || reg.active === 'main' ? 'jrf_' : 'jrf-' + reg.active + '_'; },
    /* merge accounts known elsewhere (cloud copy) into this device's list */
    merge: function (list) {
      if (!reg || !list || !list.length) return 0;
      var n = 0;
      list.forEach(function (a) { if (a && a.id && !findAcc(a.id)) { reg.list.push({ id: a.id, name: a.name, pin: a.pin || '', created: a.created, color: a.color }); n++; } });
      if (n) writeReg(reg); return n;
    },
    color: function (a) { return (a && a.color) || COLORS[0]; }
  };
  J.S = function () { return S; };
  J.save = save;
  J.refresh = refresh;
  J.recordKey = KEY;
  J.workspace = function () { return SPACE; };
  /* The record of this entry that is not open, or null */
  J.otherRecord = function () { try { var o = JSON.parse(localStorage.getItem(keyFor(reg ? reg.active : 'main') + (SPACE === 'student' ? '' : SIDE)) || 'null'); return o && o.v === 1 ? normalize(o) : null; } catch (e) { return null; } };
  /* Chooses the other record of this entry. It is opened by loading the page again. */
  J.switchWorkspace = function (name) {
    if (name !== 'personal' && name !== 'student') throw new Error('Unknown workspace.'); if (name === SPACE) return false;
    save(true); try { localStorage.setItem(CHOICE + (reg ? reg.active : 'main'), name); } catch (e) { return false; } return true;
  };
  J.normalize = normalize;
  /* `ws` ties the record to the account it is synchronised with, and `by` to the other windows; both belong to this browser and are not exported */
  function replace(o, why) { refresh(); var ws = S.ws; S = o; if (ws) { S.ws = ws; S.ws.all = why; } else delete S.ws; save(true); J.emit('replaced', why); }
  J.resetAll = function () { replace(fresh(), 'reset'); };
  J.exportData = function () { var o = {}; for (var k in S) if (k !== 'ws' && k !== 'by') o[k] = S[k]; return JSON.stringify(o); };
  /* Three automatic copies: one a week, and one before anything that replaces or joins the record. The oldest makes room
     for a new one, but the fullest always stays, so that a series of poor copies cannot push out the last good one. */
  var COPIES = KEY + '~copies';
  J.copies = function () { try { return JSON.parse(localStorage.getItem(COPIES) || '[]'); } catch (e) { return []; } };
  function weigh(o) { var n = 0, q = 0; for (var t in o.topics || {}) if (o.topics[t].st >= 2) n++; for (var d in o.log || {}) q += o.log[d].q || 0; return { learned: n, q: q }; }
  function spare(l) { var best = 0, i; for (i = 1; i < l.length; i++) if ((l[i].q || 0) * 10 + (l[i].learned || 0) * 50 > (l[best].q || 0) * 10 + (l[best].learned || 0) * 50) best = i; return best === l.length - 1 ? l.length - 2 : l.length - 1; }
  /* txt: another record to be kept, such as the version in the account; without it the present one */
  J.keepCopy = function (why, txt) {
    var l = J.copies(), w; try { w = txt ? weigh(JSON.parse(txt)) : { learned: learnedCount(), q: totalQ() }; } catch (e) { return false; }
    l.unshift({ at: Date.now(), why: why || 'weekly copy', learned: w.learned, q: w.q, data: txt || J.exportData() }); while (l.length > 3) l.splice(spare(l), 1);
    while (l.length) { try { localStorage.setItem(COPIES, JSON.stringify(l)); S.copyAt = todayStr(); return true; } catch (full) { if (l.length < 2) break; l.splice(spare(l), 1); } }
    return false;
  };
  J.restoreCopy = function (i) { var c = J.copies()[i]; if (!c) return false; var data = c.data; J.keepCopy('before returning to an earlier copy'); J.importData(data); return true; };
  /* The sync of 25 December could replace a full record by a poorer one. Where it has been at work and a copy holds more
     than the present record, that copy is offered. Answer: { at, learned, q, i } or null */
  J.lostCopy = function () {
    var l = J.copies(), q = totalQ(), n = learnedCount(), best = null, OLD = 'before cloud sync restore'; if (!l.some(function (c) { return c.why === OLD; })) return null;
    l.forEach(function (c, i) { if ((c.why !== OLD && c.why !== 'weekly copy') || c.no || ((c.q || 0) <= q && (c.learned || 0) <= n)) return; if (!best || (c.q || 0) > best.q) best = { at: c.at, learned: c.learned || 0, q: c.q || 0, i: i }; });
    return best;
  };
  /* The reader does not want it back */
  J.leaveCopy = function (at) { var l = J.copies(); l.forEach(function (c) { if (c.at === at) c.no = 1; }); try { localStorage.setItem(COPIES, JSON.stringify(l)); } catch (e) {} };
  J.weeklyCopy = function () { if ((!S.copyAt || diffDays(S.copyAt, todayStr()) >= 7) && (learnedCount() || totalQ())) { J.keepCopy('weekly copy'); save(); } };
  J.importData = function (txt) {
    var o = JSON.parse(txt);
    if (!o || o.v !== 1 || !o.profile) throw new Error('This file is not a ' + J.BRAND.name + ' backup.');
    replace(normalize(o), 'import');
  };

  /* ---------- daily log ---------- */
  function L(day) {
    day = day || todayStr();
    var l = S.log[day];
    if (!l) l = S.log[day] = { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} };
    return l;
  }
  J.dayLog = L;

  /* ---------- streak ---------- */
  function touchStreak() {
    var t = todayStr(), st = S.streak;
    if (st.last === t) return;
    if (!st.last) st.cur = 1;
    else {
      var gap = diffDays(st.last, t);
      if (gap === 1) st.cur += 1;
      else if (gap === 2 && S.freeze > 0) { S.freeze -= 1; st.cur += 1; }
      else st.cur = 1;
    }
    st.last = t;
    if (st.cur > st.best) st.best = st.cur;
    if (st.cur > 0 && st.cur % 7 === 0) S.freeze = Math.min(3, S.freeze + 1);
  }

  /* An internal activity score kept from earlier versions; it is recorded but never shown as a rank. */
  J.addXP = function (n) {
    S.xp += n; L().xp += n; S.activeAt = Date.now(); touchStreak();
    checkBadges(); save();
  };

  /* ---------- scheduling ----------
     Stability s is the number of days after which recall is estimated to have fallen to 90 per cent, so the estimated
     recall after t days is 0.9 ^ (t / s). A correct answer lengthens s, more so when the reader was certain and when the
     item was close to being forgotten; an error shortens it, and an error made with certainty shortens it most, since it
     points to a misconception. Intervals never run past the examination date. */
  var CONF = [0.8, 0.15, 0.6, 1];               // not stated, guessing, unsure, certain
  function daysToExam() { var d = S.profile.examDate; return d ? diffDays(todayStr(), d) : 0; }
  J.daysToExam = daysToExam;
  J.recallNow = function (s, last) { return s > 0 && last ? Math.pow(0.9, Math.max(0, dayNum() - last) / s) : 0; };
  function nextStability(s, last, ok, conf, lapses) {
    var R = s && last ? J.recallNow(s, last) : 0;
    if (!ok) return Math.max(0.5, (s || 1) * (conf === 3 ? 0.1 : 0.25));
    if (!s) return conf === 3 ? 4 : conf === 2 ? 2 : conf === 1 ? 1 : 3;
    return Math.min(365, s * (1 + 1.5 / (1 + 0.5 * lapses) * CONF[conf || 0] * (1 + 2 * (1 - R))));
  }
  function interval(s) {
    var n = Math.max(1, Math.round(s)), left = daysToExam();
    if (left > 1) n = Math.min(n, Math.max(1, Math.ceil(left / 2)));
    return n;
  }
  J.nextStability = nextStability; J.interval = interval;

  /* ---------- questions ---------- */
  // S.q[id] = [attempts, correct, last day number, box, due day number, stability, lapses, last confidence]
  var BOX = [0, 1, 3, 7, 16, 35], ATT_MAX = 6000;
  J.qRecord = function (id) {
    var r = S.q[id]; if (!r) return null;
    if (r.length < 7) { r[5] = r[3] ? BOX[r[3]] : 0.5; r[6] = r[0] - r[1]; r[7] = 0; }
    return r;
  };
  /* x (optional): { pick, sec, conf, chg, mode, topic, dim, lvl } */
  J.recordAnswer = function (id, ok, unit, kind, x) {
    x = x || {};
    var r = J.qRecord(id) || [0, 0, 0, 0, 0, 0, 0, 0], dn = dayNum(), conf = x.conf || 0, before = { n: r[0], ok: r[1] };
    var dim = x.dim == null ? J.learner.dimOf(id, kind, unit) : x.dim, topic = x.topic || (id.slice(0, 2) === 'h|' ? id.split('|')[1] : '');
    r[5] = Math.round(nextStability(r[0] ? r[5] : 0, r[2], ok, conf, r[6]) * 100) / 100;
    r[0]++; if (ok) r[1]++; else r[6]++;
    r[2] = dn;
    r[3] = ok ? Math.min(5, r[3] + 1) : 0;
    r[7] = conf;
    // An unaided first success is not queued; anything guessed, uncertain or previously missed is.
    r[4] = !ok ? dn + 1 : (r[6] || (conf && conf < 3) || r[0] > 1) ? dn + interval(r[5]) : 0;
    S.q[id] = r;
    S.att.push([id, dn, ok ? 1 : 0, x.pick == null ? -1 : x.pick, Math.round(x.sec || 0), conf, x.chg || 0, x.mode || 'p', unit || '', dim, topic, x.lvl || J.learner.stageOf(id, kind)]);
    if (S.att.length > ATT_MAX) S.att.splice(0, S.att.length - ATT_MAX);
    var l = L(); l.q++; if (ok) l.c++;
    if (unit) { var u = l.u[unit] || (l.u[unit] = [0, 0]); u[0]++; if (ok) u[1]++; }
    if (kind) { var k = l.types[kind] || (l.types[kind] = [0, 0]); k[0]++; if (ok) k[1]++; }
    if (ok) { S.combo++; if (S.combo > S.bestCombo) S.bestCombo = S.combo; } else S.combo = 0;
    if (ok && kind === 'ch') S.chrono++;
    if (x.sec) J.activity(x.mode === 'm' ? 'mock' : 'practice', Math.min(x.sec, 300) / 60, unit);
    J.addXP(ok ? 10 : 2, 'answer');
    J.emit('answer', { id: id, ok: ok, unit: unit, kind: kind, conf: conf, sec: x.sec || 0, pick: x.pick, dim: dim, topic: topic, before: before });
  };
  /* Study minutes by kind of work: read, notes, practice, revise, mock, research, focus */
  J.activity = function (kind, minutes, unit) {
    if (!(minutes > 0)) return;
    var l = L(), a = l.act || (l.act = {}), p = l.pap || (l.pap = [0, 0]);
    a[kind] = Math.round(((a[kind] || 0) + Math.min(minutes, 30)) * 100) / 100;
    if (unit) p[unit.charAt(0) === 'P' ? 0 : 1] = Math.round((p[unit.charAt(0) === 'P' ? 0 : 1] + Math.min(minutes, 30)) * 100) / 100;
  };
  J.mistakesDue = function () {
    var dn = dayNum(), out = [];
    for (var id in S.q) { var r = S.q[id]; if (r[4] && r[4] <= dn) out.push(id); }
    return out;
  };
  J.mistakesAll = function () { var out = []; for (var id in S.q) if (S.q[id][0] > S.q[id][1]) out.push(id); return out; };

  /* ---------- topics ---------- */
  var TREV = [1, 3, 7, 14, 30, 60];
  J.TREV = TREV;
  function T(id) { return S.topics[id] || (S.topics[id] = { st: 0, stage: 0, next: '', learnedAt: '', revs: 0 }); }
  J.topicState = function (id) { return S.topics[id] || { st: 0, stage: 0, next: '', revs: 0 }; };
  J.markLearned = function (id) {
    var t = T(id);
    if (t.st >= 2) return;
    t.st = 2; t.learnedAt = todayStr(); t.stage = 0; t.next = addDays(todayStr(), TREV[0]);
    L().learned.push(id);
    J.addXP(60, 'topic');
    save();
    return J.need(['topics', 'bank']).then(function () { J.unlockCards(id); save(); });
  };
  J.markStarted = function (id) { var t = T(id); if (t.st === 0) { t.st = 1; save(); } };
  J.reviseTopic = function (id, rating) { // rating: 0 hard, 1 ok, 2 easy
    var t = T(id);
    if (rating === 0) t.stage = Math.max(0, t.stage - 1);
    else t.stage = Math.min(TREV.length - 1, t.stage + (rating === 2 ? 2 : 1));
    t.next = addDays(todayStr(), interval(TREV[t.stage]));
    t.revs++;
    (t.h = t.h || []).push([dayNum(), rating]); if (t.h.length > 20) t.h.shift();
    if (t.revs >= 3 && t.stage >= 3) t.st = 3; // mastered
    L().revised++;
    J.addXP(30, 'revise');
    save();
  };
  J.topicsDue = function () {
    var t = todayStr(), out = [];
    J.topics.forEach(function (tp) { var s = S.topics[tp.id]; if (s && s.st >= 2 && s.next && s.next <= t) out.push(tp.id); });
    return out;
  };

  /* ---------- flashcards ---------- */
  // S.cards[id] = [box, due day number, repetitions, lapses, stability, last day number]
  var CBOX = [0, 1, 3, 7, 15, 30, 60];
  J.unlockCards = function (topicId) {
    var dn = dayNum();
    J.cardsForTopic(topicId).forEach(function (c) { if (!S.cards[c.id]) S.cards[c.id] = [0, dn, 0, 0]; });
  };
  J.unlockUnitCards = function (unit) {
    var dn = dayNum(), n = 0;
    J.cardsForUnit(unit).forEach(function (c) { if (!S.cards[c.id]) { S.cards[c.id] = [0, dn, 0, 0]; n++; } });
    save(); return n;
  };
  J.rateCard = function (id, r) { // r: 0 forgotten, 1 difficult, 2 remembered, 3 immediate
    var c = S.cards[id] || [0, 0, 0, 0], dn = dayNum();
    if (c.length < 5) { c[4] = c[2] ? CBOX[c[0]] || 0.5 : 0; c[5] = c[2] ? c[1] - (CBOX[c[0]] || 0) : 0; }
    c[4] = Math.round(nextStability(c[2] ? c[4] : 0, c[5], r > 0, r === 3 ? 3 : r === 2 ? 0 : r === 1 ? 2 : 0, c[3]) * 100) / 100;
    if (r === 0) { c[0] = 0; c[3]++; c[1] = dn; }
    else { c[0] = Math.min(CBOX.length - 1, c[0] + (r === 3 ? 2 : r === 2 ? 1 : 0)); c[1] = dn + interval(c[4]); }
    c[2]++; c[5] = dn;
    S.cards[id] = c;
    L().cards++;
    J.activity('revise', 0.15);
    J.addXP(r === 0 ? 1 : 3, 'card');
  };
  /* The interval each answer would give, shown on the rating buttons before one is chosen */
  J.nextGap = function (id, r) {
    if (!r) return 'again today';
    var c = S.cards[id] || [0, 0, 0, 0], st = c.length > 4 ? c[4] : CBOX[c[0]] || 0, last = c.length > 5 ? c[5] : c[1] - (CBOX[c[0]] || 0);
    var d = interval(nextStability(c[2] ? st : 0, last, true, r === 3 ? 3 : r === 2 ? 0 : 2, c[3]));
    return d === 1 ? 'in 1 day' : 'in ' + d + ' days';
  };
  J.cardsDue = function () {
    var dn = dayNum(), out = [];
    for (var id in S.cards) if (S.cards[id][1] <= dn) out.push(id);
    return out;
  };

  /* ---------- minutes ---------- */
  J.addMinutes = function (m) { L().min += m; J.addXP(Math.round(m), 'focus'); };
  /* Minutes for a day: the larger of the timer record and the activity record, so neither is counted twice. */
  J.minutesOn = function (day) { var l = S.log[day]; if (!l) return 0; var a = 0; for (var k in l.act || {}) a += l.act[k]; return Math.round(Math.max(l.min || 0, a)); };

  /* ---------- milestones ----------
     Earlier versions called these badges; dates already earned are kept under the same keys. */
  /* Whether any question of a previous paper has been answered or saved, so that its text will be needed */
  J.usesPapers = function () { var k; for (k in S.q) if (k.charCodeAt(0) === 118 && k.charAt(1) === '|') return true; function has(l) { return (l || []).some(function (x) { return String(x).slice(0, 2) === 'v|'; }); } return has((S.exam || {}).ids) || has((S.sess || {}).ids) || S.mocks.some(function (m) { return m.paper; }) || ['fav', 'rev', 'later', 'note', 'amb'].some(function (k) { return has(Object.keys((S.marks || {})[k] || {})); }); };
  function full(m) { return !m.kind || m.kind === 'full'; }
  var BADGES = [
    { id: 'first', g: 'Study', t: 'First topic studied', d: 'One topic marked as studied', test: function () { return learnedCount() >= 1; } },
    { id: 't10', g: 'Study', t: 'Ten topics studied', d: 'Ten topics marked as studied', test: function () { return learnedCount() >= 10; } },
    { id: 't40', g: 'Study', t: 'Forty topics studied', d: 'Close to half of the full syllabus', test: function () { return learnedCount() >= 40; } },
    { id: 'tall', g: 'Study', t: 'Syllabus completed', d: 'Every topic in both papers studied', test: function () { return J.coreTopics().every(function (t) { return (S.topics[t.id] || {}).st >= 2; }); } },
    { id: 'q100', g: 'Practice', t: '100 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 100; } },
    { id: 'q1000', g: 'Practice', t: '1,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 1000; } },
    { id: 'q5000', g: 'Practice', t: '5,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 5000; } },
    { id: 'q10000', g: 'Practice', t: '10,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 10000; } },
    { id: 's7', g: 'Continuity', t: 'Seven days in succession', d: 'Some study recorded on seven consecutive days', test: function () { return S.streak.best >= 7; } },
    { id: 's30', g: 'Continuity', t: 'Thirty days in succession', d: 'Some study recorded on thirty consecutive days', test: function () { return S.streak.best >= 30; } },
    { id: 's100', g: 'Continuity', t: 'One hundred days in succession', d: 'Some study recorded on one hundred consecutive days', test: function () { return S.streak.best >= 100; } },
    { id: 'c10', g: 'Accuracy', t: 'Ten consecutive correct answers', d: 'In any mode', test: function () { return S.bestCombo >= 10; } },
    { id: 'c25', g: 'Accuracy', t: 'Twenty-five consecutive correct answers', d: 'In any mode', test: function () { return S.bestCombo >= 25; } },
    { id: 'ch50', g: 'Accuracy', t: 'Fifty chronology questions correct', d: 'Ordering of events, rulers and works', test: function () { return S.chrono >= 50; } },
    { id: 'map50', g: 'Accuracy', t: 'Fifty places located', d: 'In the atlas exercises', test: function () { return S.mapHits >= 50; } },
    { id: 'mock1', g: 'Assessment', t: 'First full mock completed', d: 'A full examination paper submitted', test: function () { return S.mocks.some(full); } },
    { id: 'mock70', g: 'Assessment', t: 'Seventy per cent in a mock', d: 'In any full mock examination', test: function () { return S.mocks.some(function (m) { return full(m) && m.total && m.score / m.total >= 0.7; }); } },
    { id: 'dyn20', g: 'Study', t: 'Twenty dynasties consulted', d: 'In the dynasty and ruler register', test: function () { return Object.keys(S.seen.dyn).length >= 20; } }
  ];
  J.BADGES = BADGES;
  function learnedCount() { var n = 0; for (var k in S.topics) if (S.topics[k].st >= 2) n++; return n; }
  function totalQ() { var n = 0; for (var d in S.log) n += S.log[d].q; return n; }
  J.learnedCount = learnedCount; J.totalQ = totalQ;
  function checkBadges(quiet) {
    BADGES.forEach(function (b) {
      if (!S.badges[b.id] && b.test()) { S.badges[b.id] = todayStr(); if (quiet !== true) J.emit('badge', b); }
    });
  }
  J.checkBadges = checkBadges;
})(window.JRF);
