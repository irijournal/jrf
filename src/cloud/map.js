/* The study record as single records, and the rules by which two versions of a record are joined.

   In the browser the whole record of a reader is one object, S (src/core/store.js). In the account it is a set of
   records, each with a collection, a kind and a key that stays the same on every device. This file translates in both
   directions and contains no network or screen code, so the tests can run it on its own.

   A record is written { k: kind, i: key, d: data }. Its text form (C.canon) has sorted keys, so that two equal
   records always have the same text, whatever order a browser or the database keeps the fields in. */
(function (J) {
  'use strict';
  var C = J.cloud = J.cloud || {}, KINDS = C.KINDS = {}, ORDER = C.ORDER = [];
  C.COLLECTIONS = [['notes', 'Notes'], ['study_progress', 'Study progress'], ['saved_questions', 'Saved questions'], ['test_attempts', 'Test history'], ['bookmarks', 'Bookmarks'], ['user_preferences', 'Preferences']];

  /* ---------- text form ---------- */
  function canon(x) {
    if (x === null || x === undefined) return 'null';
    if (typeof x !== 'object') return JSON.stringify(x);
    var out, n = 0, i;
    if (Array.isArray(x)) { out = '['; for (i = 0; i < x.length; i++) out += (i ? ',' : '') + canon(x[i]); return out + ']'; }
    var keys = Object.keys(x).sort(); out = '{';
    for (i = 0; i < keys.length; i++) if (x[keys[i]] !== undefined && typeof x[keys[i]] !== 'function') out += (n++ ? ',' : '') + JSON.stringify(keys[i]) + ':' + canon(x[keys[i]]);
    return out + '}';
  }
  /* A database text cannot hold a zero character, or half of a character pair, which a cut through an emoji leaves behind */
  function tidy(s) { return s.replace(/\\(?:u(0000|d[89a-f][0-9a-f]{2})|[^])/gi, function (m, code) { return !code ? m : code === '0000' ? '' : '\ufffd'; }); }
  function text(x) { var s = canon(x); return /\\u(0000|d[89a-f])/i.test(s) ? tidy(s) : s; }
  C.canon = canon; C.text = text;
  /* PostgreSQL refuses two things that a browser accepts: the character number nought, and one half of a character that
     consists of two, which remains when a text is cut in the middle of an emoji. Both are taken out of the record.
     Answer: how many texts were changed. */
  var BAD = /\\u(0000|d[89a-f][0-9a-f]{2})/i, HALF = /[\ud800-\udbff](?![\udc00-\udfff])|(^|[^\ud800-\udbff])[\udc00-\udfff]|\u0000/;
  function sound(s) { var out = '', i, c, d; for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); if (!c || (c >= 0xdc00 && c <= 0xdfff)) continue; if (c >= 0xd800 && c <= 0xdbff) { d = s.charCodeAt(i + 1); if (!(d >= 0xdc00 && d <= 0xdfff)) continue; out += s[i] + s[++i]; } else out += s[i]; } return out; }
  C.clean = function (o) {
    if (!BAD.test(JSON.stringify(o))) return 0; var n = 0;
    (function walk(x) { for (var k in x) { var v = x[k], t; if (typeof v === 'string') { if (HALF.test(v)) { x[k] = sound(v); n++; } } else if (v && typeof v === 'object') walk(v); if (HALF.test(k) && !Array.isArray(x)) { t = sound(k); if (!(t in x)) x[t] = x[k]; delete x[k]; n++; } } })(o);
    return n;
  };
  function eq(a, b) { return canon(a) === canon(b); }
  function copy(x) { return x === undefined || x === null ? x : JSON.parse(JSON.stringify(x)); }
  function plain(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function empty(x) { return x === undefined || x === null || x === '' || (Array.isArray(x) ? !x.length : plain(x) && !Object.keys(x).length); }
  /* 53 bits, enough to keep the entries of one reader apart */
  function hash(s) {
    var a = 0xdeadbeef, b = 0x41c6ce57;
    for (var i = 0; i < s.length; i++) { var ch = s.charCodeAt(i); a = Math.imul(a ^ ch, 2654435761); b = Math.imul(b ^ ch, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }
  C.hash = hash;
  C.newId = function () {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); (window.crypto || { getRandomValues: function (a) { for (var i = 0; i < a.length; i++) a[i] = Math.random() * 256; } }).getRandomValues(b);
    b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    return Array.prototype.map.call(b, function (x, i) { return (i === 4 || i === 6 || i === 8 || i === 10 ? '-' : '') + (x + 256).toString(16).slice(1); }).join('');
  };
  /* A record that holds only these kinds has not been used for study yet */
  C.BLANK = { prefs: 1, profile: 1, studio: 1, view: 1, other: 1, totals: 1, plan: 1, milestones: 1, set: 1 };

  /* ---------- joining values ----------
     b is the version both sides started from, m the one on this device, t the one in the account; b is undefined when
     the two have never met. x.later says which side was changed last: 'm' or 't'. */
  function pick(m, t, x) { return x.later === 't' ? t : m; }
  function num(b, m, t) { return Math.max(0, Math.round(((+t || 0) + (+m || 0) - (+b || 0)) * 100) / 100); }
  function most(m, t) { return Math.max(+m || 0, +t || 0); }
  /* Lists as bags: what either side added stays, what either side removed goes. Without a common version nothing is removed. */
  function bag(b, m, t) {
    var count = {}, used = {}, out = [], add = function (list, i) { (list || []).forEach(function (v) { var s = canon(v), c = count[s] || (count[s] = [0, 0, 0]); c[i]++; }); };
    add(b, 0); add(m, 1); add(t, 2);
    function take(list) { (list || []).forEach(function (v) { var s = canon(v), c = count[s], want = b ? Math.max(0, c[1] + c[2] - c[0]) : Math.max(c[1], c[2]); if ((used[s] || 0) < want) { used[s] = (used[s] || 0) + 1; out.push(copy(v)); } }); }
    take(t); take(m); return out;
  }
  /* A daily log: numbers are counts, lists of words are sets, pairs of numbers are counted place by place */
  function tally(b, m, t, x) {
    if (typeof m === 'number' || typeof t === 'number') return b === undefined && !x.sum ? most(m, t) : num(b, m, t);
    if (Array.isArray(m) || Array.isArray(t)) {
      m = m || []; t = t || [];
      if (typeof (m[0] === undefined ? t[0] : m[0]) !== 'number') return bag(b, m, t).filter(function (v, i, l) { return l.indexOf(v) === i; });
      var out = []; for (var i = 0; i < Math.max(m.length, t.length); i++) out.push(b === undefined && !x.sum ? most(m[i], t[i]) : num(b && b[i], m[i], t[i])); return out;
    }
    if (plain(m) || plain(t)) { var o = {}; Object.keys(Object.assign({}, m, t)).forEach(function (k) { var v = tally(b ? b[k] === undefined ? zero(m && m[k] !== undefined ? m[k] : t[k]) : b[k] : undefined, m ? m[k] : undefined, t ? t[k] : undefined, x); if (v !== undefined) o[k] = v; }); return o; }
    return m === undefined ? t : m;
  }
  function zero(v) { return typeof v === 'number' ? 0 : Array.isArray(v) ? [] : plain(v) ? {} : undefined; }
  var joinText = J.joinText;       // the store joins the texts of two windows by the same rule
  /* Two texts that cannot be joined line by line stand one after the other, the later one first. For accounts that have
     no place to keep a second version beside the first (x.both). */
  function pair(m, t, x) { if (t.indexOf(m) >= 0) return t; if (m.indexOf(t) >= 0) return m; var a = pick(m, t, x), z = a === m ? t : m; return a + (/\n/.test(a + z) || a.length + z.length > 120 ? '\n\n' : ' / ') + z; }
  C.joinText = joinText; C.bag = bag;
  /* Objects field by field, lists of the same length place by place. When x.texts is set, two different versions of one
     text or list raise x.clash, and the whole other version is then kept beside the joined one; everywhere else the
     later change decides. */
  function deep(b, m, t, x) {
    if (eq(m, t)) return m;
    if (b !== undefined) { if (eq(b, m)) return t; if (eq(b, t)) return m; }
    if (m === undefined || m === null) return t; if (t === undefined || t === null) return m;
    if (plain(m) && plain(t)) {
      var o = {}; Object.keys(Object.assign({}, t, m)).forEach(function (k) { var v = deep(plain(b) ? b[k] : undefined, m[k], t[k], x); if (v !== undefined) o[k] = v; }); return o;
    }
    if (Array.isArray(m) && Array.isArray(t)) {
      if (x.lists) return bag(Array.isArray(b) ? b : undefined, m, t);
      if (m.length === t.length && (!Array.isArray(b) || b.length === m.length)) return m.map(function (v, i) { return deep(Array.isArray(b) ? b[i] : undefined, v, t[i], x); });
      if (x.texts) x.clash = true; return pick(m, t, x);
    }
    if (typeof m === 'string' && typeof t === 'string' && x.texts) { var j = joinText(typeof b === 'string' ? b : undefined, m, t, x.later); if (j !== null) return j; if (Math.max(m.length, t.length) > 3 && !/^\d{4}-\d{2}-\d{2}$/.test(m)) { if (x.both) return pair(m, t, x); x.clash = true; } }
    return pick(m, t, x);
  }
  C.deep = deep;
  function fields(opt) { return function (b, m, t, x) { return deep(b, m, t, Object.assign(x, opt)); }; }
  var settings = fields({}), entries = fields({ texts: true, lists: true }), wholeLists = fields({ texts: true });
  function newer(b, m, t, x) { return pick(m, t, x); }
  function later(at) { return function (b, m, t, x) { var p = at(m), q = at(t); return p === q ? pick(m, t, x) : p > q ? m : t; }; }
  function setOf(b, m, t) { return bag(b, m, t).filter(function (v, i, l) { return l.indexOf(v) === i; }); }

  /* answers: [attempts, correct, last day, box, due day, stability, lapses, last confidence] */
  function answer(b, m, t, x) {
    var o = copy((m[2] || 0) === (t[2] || 0) ? ((m[0] || 0) > (t[0] || 0) ? m : t) : (m[2] || 0) > (t[2] || 0) ? m : t), seen = x.tally && x.tally[x.key];
    if (b) { o[0] = num(b[0], m[0], t[0]); o[1] = Math.min(o[0], num(b[1], m[1], t[1])); }
    else { o[0] = Math.max(m[0], t[0], seen ? seen[0] : 0); o[1] = Math.min(o[0], Math.max(m[1], t[1], seen ? seen[1] : 0)); }
    if (o.length > 6) o[6] = Math.max(0, o[0] - o[1]);
    return o;
  }
  /* places that count up are added, the others come from the side studied last */
  function counted(places, last) {
    return function (b, m, t, x) {
      var p = m[last] || 0, q = t[last] || 0, o = copy(p === q ? ((m[places[0]] || 0) > (t[places[0]] || 0) ? m : t) : p > q ? m : t);
      places.forEach(function (i) { o[i] = b ? num(b[i], m[i], t[i]) : most(m[i], t[i]); }); return o;
    };
  }
  function topic(b, m, t, x) {
    var h = bag(b && b.h, m.h, t.h).sort(function (p, q) { return p[0] - q[0]; }).slice(-20), end = function (o) { return o.h && o.h.length ? o.h[o.h.length - 1][0] : 0; }, a = end(m), c = end(t), lead = a !== c ? (a > c ? m : t) : (m.next || '') === (t.next || '') ? pick(m, t, x) : (m.next || '') > (t.next || '') ? m : t;
    var o = Object.assign({}, t, m, { stage: lead.stage, next: lead.next, revs: b ? num(b.revs, m.revs, t.revs) : Math.max(m.revs || 0, t.revs || 0, h.length) });
    o.st = b && b.st === m.st ? t.st : b && b.st === t.st ? m.st : Math.max(m.st || 0, t.st || 0);
    o.learnedAt = [m.learnedAt, t.learnedAt].filter(Boolean).sort()[0] || ''; if (h.length) o.h = h; return o;
  }
  function totals(b, m, t, x) {
    var o = deep(b, m, t, x), s = [m.streak || {}, t.streak || {}], lead = (s[0].last || '') === (s[1].last || '') ? ((s[0].cur || 0) >= (s[1].cur || 0) ? s[0] : s[1]) : (s[0].last || '') > (s[1].last || '') ? s[0] : s[1];
    ['xp', 'chrono', 'mapHits'].forEach(function (k) { o[k] = b ? num(b[k], m[k], t[k]) : most(m[k], t[k]); });
    o.bestCombo = most(m.bestCombo, t.bestCombo); o.combo = pick(m, t, x).combo || 0; o.freeze = Math.min(3, pick(m, t, x).freeze || 0);
    o.streak = { cur: lead.cur || 0, best: Math.max(s[0].best || 0, s[1].best || 0, lead.cur || 0), last: lead.last || '' };
    o.created = [m.created, t.created].filter(Boolean).sort()[0] || ''; return o;
  }
  function note(b, m, t, x) { var j = joinText(typeof b === 'string' ? b : undefined, String(m), String(t), x.later); if (j !== null) return j; if (x.both) return pair(String(m), String(t), x); x.clash = true; return pick(m, t, x); }
  function mistake(b, m, t, x) { var o = deep(b, m, t, Object.assign(x, { texts: true })), lead = (m.last || 0) >= (t.last || 0) ? m : t; o.n = b ? num(b.n, m.n, t.n) : most(m.n, t.n); ['last', 'p', 'c'].forEach(function (k) { if (lead[k] !== undefined) o[k] = lead[k]; }); if (m.by !== t.by) { var own = m.by === 'reader' ? m : t; o.t = own.t; o.by = own.by; } return o; }

  /* ---------- the kinds of record ----------
     kind(name, collection, { get(S, put), set(S, key, data), merge(base, mine, theirs, x), ... })
       lazy  a change of this kind alone does not start a transfer at once
       grow  the device keeps only the newest entries, so a missing one does not mean a deletion
       same(base, mine) may complete the version on this device from the common one before the two are compared
       sums  holds counts: two devices that have counted the same amount have counted it twice */
  function kind(k, c, o) { o.k = k; o.c = c; KINDS[k] = o; ORDER.push(k); }
  function at(S, path) { return path.reduce(function (o, p) { return o[p] || (o[p] = {}); }, S); }
  /* a map in the record, such as S.topics */
  function mapped(k, c, path, merge, more) {
    path = path.split('.');
    kind(k, c, Object.assign({ merge: merge,
      get: function (S, put) { var o = at(S, path); for (var i in o) if (!empty(o[i]) && !(more && more.skip && more.skip(o[i], i))) put(i, o[i]); },
      set: function (S, i, d) { var o = at(S, path); if (d === null) delete o[i]; else if (plain(o[i]) && plain(d)) refill(o[i], d); else o[i] = d; } }, more));
  }
  function refill(o, d) { for (var k in o) if (!(k in d)) delete o[k]; for (var n in d) o[n] = d[n]; }
  /* a list whose entries receive a lasting name, made from their first content */
  function listed(k, c, field, day, merge, more) {
    more = more || {}; var idKey = more.id || '_i';
    kind(k, c, Object.assign({ merge: merge, list: field, idKey: idKey,
      get: function (S, put) {
        var used = {}; (S[field] || []).forEach(function (o) {
          if (!plain(o)) return; if (!o[idKey] || used[o[idKey]]) { var base = hash(k + text(more.seed ? more.seed(o) : bare(o, idKey))), id = base, n = 1; while (used[id]) id = base + '-' + (++n); o[idKey] = id; J.cloud.named = true; }
          used[o[idKey]] = 1; put(o[idKey], more.id ? o : bare(o, idKey));
        });
      },
      set: function (S, i, d) {
        var l = S[field] || (S[field] = []), n = l.findIndex(function (o) { return o[idKey] === i; });
        if (d === null) { if (n >= 0) l.splice(n, 1); return; }
        if (n >= 0) { refill(l[n], d); l[n][idKey] = i; return; }
        d = copy(d); d[idKey] = i; l.push(d); if (day) sortBy(l, day, idKey);
      } }, more));
  }
  function bare(o, idKey) { var c = {}; for (var k in o) if (k !== idKey) c[k] = o[k]; return c; }
  function sortBy(l, day, idKey) { var pos = l.map(function (o, i) { return [String(o[day] || ''), i, o]; }).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]; }); pos.forEach(function (p, i) { l[i] = p[2]; }); }
  /* one single record made of several fields */
  function single(k, c, get, set, merge, more) { kind(k, c, Object.assign({ merge: merge, one: true, get: function (S, put) { var d = get(S); if (!empty(d)) put('all', d); }, set: function (S, i, d) { set(S, d); } }, more)); }

  /* preferences: a field that is missing in the record returns to its first value */
  var first = null; function initial() { return copy(first || (first = J.normalize({ v: 1, profile: {}, prefs: {}, marks: {} }))); }
  function into(field) { return function (S, d) { S[field] = S[field] || {}; refill(S[field], Object.assign(initial()[field], d || {})); }; }
  single('prefs', 'user_preferences', function (S) { return S.prefs; }, into('prefs'), settings);
  single('profile', 'user_preferences', function (S) { return S.profile; }, into('profile'), settings);
  single('studio', 'user_preferences', function (S) { return S.vis; }, function (S, d) { S.vis = S.vis || {}; refill(S.vis, d || initial().vis); if (!S.vis.lv) S.vis.lv = {}; }, function (b, m, t, x) { var o = settings(b, m, t, x); if (m.cols && t.cols) o.cols = setOf(b && b.cols, m.cols, t.cols); return o; }, { lazy: true });
  var VIEW = C.VIEW = ['repTo', 'repTab', 'histoHide', 'histoTab', 'histoReg', 'histoQ', 'histoSch', 'tlC', 'tlMode2', 'tlF', 'tlR', 'tlPos', 'diagUnit', 'diagHide', 'dynMode', 'dynEra', 'dynView', 'graphAt', 'gTab', 'learnMode', 'sylPaper', 'vidPaper',
    'mapLayers', 'mapPol', 'mapTrk', 'mapRivers', 'mapLabels', 'labCh', 'labMath', 'studioTab', 'mxF', 'colTab', 'cardPos', 'libF', 'recent', 'now', 'pf', 'dayMin', 'onboarded', 'told', 'seenKeys'];
  single('view', 'user_preferences', function (S) { var o = {}; VIEW.forEach(function (k) { if (S[k] !== undefined && S[k] !== null) o[k] = S[k]; }); return o; }, function (S, d) { var f = initial(); VIEW.forEach(function (k) { if (d && d[k] !== undefined) S[k] = d[k]; else if (f[k] !== undefined) S[k] = f[k]; else delete S[k]; }); }, settings, { lazy: true });

  /* study progress */
  mapped('topic', 'study_progress', 'topics', topic, { sums: true, skip: function (t) { return !t.st && !t.revs; } });
  mapped('answer', 'study_progress', 'q', answer, { sums: true });
  mapped('card', 'study_progress', 'cards', counted([2, 3], 5), { sums: true });
  mapped('memory', 'study_progress', 'mem', counted([0, 1, 2, 3], 4), { sums: true });
  mapped('day', 'study_progress', 'log', tally, { sums: true, skip: function (l) { return !l.q && !l.xp && !l.min && !l.revised && !l.cards && empty(l.learned) && empty(l.act); } });
  mapped('reading', 'study_progress', 'read', function (b, m, t, x) { return Object.assign({}, t, m, { p: most(m.p, t.p), at: (m.at || '') > (t.at || '') ? m.at : t.at }); }, { skip: function (r) { return !r.p; } });
  mapped('lecture', 'study_progress', 'vid.it', function (b, m, t, x) { return deep(b, m, t, x); });
  single('lectures', 'study_progress', function (S) { return S.vid && (S.vid.goal !== 3 || !empty(S.vid.cnt)) ? { goal: S.vid.goal, cnt: S.vid.cnt || {} } : null; }, function (S, d) { S.vid = S.vid || { it: {} }; S.vid.goal = d ? d.goal : 3; S.vid.cnt = d ? d.cnt || {} : {}; }, function (b, m, t, x) { return { goal: deep(b && b.goal, m.goal, t.goal, x), cnt: tally(b ? b.cnt || {} : undefined, m.cnt || {}, t.cnt || {}, x) }; }, { sums: true });
  mapped('exercise', 'study_progress', 'lab', function (b, m, t, x) { return { n: b ? num(b.n, m.n, t.n) : most(m.n, t.n), s: b ? num(b.s, m.s, t.s) : most(m.s, t.s), t: b ? num(b.t, m.t, t.t) : most(m.t, t.t), at: (m.at || '') > (t.at || '') ? m.at : t.at }; }, { sums: true });
  mapped('retest', 'study_progress', 'retest', function (b, m, t, x) { var lead = (m.at || '') >= (t.at || '') ? m : t; return Object.assign({}, lead, { h: bag(b && b.h, m.h, t.h).sort(function (p, q) { return p[0] - q[0]; }) }); });
  mapped('tick', 'study_progress', 'planTicks', settings);
  single('plan', 'study_progress', function (S) { return S.plan; }, function (S, d) { S.plan = d; }, newer);
  single('milestones', 'study_progress', function (S) { return S.badges; }, function (S, d) { S.badges = d || {}; }, function (b, m, t) { var o = {}; Object.keys(Object.assign({}, m, t)).forEach(function (k) { o[k] = [m[k], t[k]].filter(Boolean).sort()[0]; }); return o; });
  single('totals', 'study_progress', function (S) { return { xp: S.xp || 0, bestCombo: S.bestCombo || 0, combo: S.combo || 0, chrono: S.chrono || 0, mapHits: S.mapHits || 0, freeze: S.freeze || 0, streak: S.streak, created: S.created, dynasties: (S.seen || {}).dyn || {}, did: S.did || {} }; },
    function (S, d) { if (!d) return; ['xp', 'bestCombo', 'combo', 'chrono', 'mapHits', 'freeze', 'streak', 'created'].forEach(function (k) { if (d[k] !== undefined) S[k] = d[k]; }); S.seen = S.seen || {}; S.seen.dyn = d.dynasties || {}; if (!empty(d.did)) S.did = d.did; else delete S.did; }, totals, { lazy: true, sums: true });
  single('diagnostic', 'study_progress', function (S) { return S.diag; }, function (S, d) { S.diag = d; }, later(function (d) { return d.at || ''; }));

  /* notes */
  mapped('note', 'notes', 'notes', note);
  mapped('question-note', 'notes', 'marks.note', note);
  listed('quick', 'notes', 'dump', 'day', entries, { seed: function (o) { return [o.t, o.day]; } });
  listed('mnemonic', 'notes', 'mnem', 'at', entries);
  mapped('lesson', 'notes', 'teach', function (b, m, t) { function on(x) { return x.at || x.d || ''; } return bag(b, m, t).sort(function (p, q) { return on(p) < on(q) ? -1 : on(p) > on(q) ? 1 : 0; }).slice(-5); });
  single('lesson-draft', 'notes', function (S) { return S.teachDraft && S.teachDraft[1] ? S.teachDraft : null; }, function (S, d) { S.teachDraft = d; }, function (b, m, t, x) { if (m[0] !== t[0]) { x.clash = true; return pick(m, t, x); } return [m[0], note(b && b[0] === m[0] ? b[1] : undefined, m[1], t[1], x)]; });
  mapped('debate', 'notes', 'debates', entries);
  mapped('own-card', 'notes', 'own', entries);
  mapped('mindmap', 'notes', 'mmaps', entries);
  listed('conceptmap', 'notes', 'cmaps', '', wholeLists);
  kind('drawing', 'notes', { get: function (S, put) { (S.boards || []).forEach(function (o, i) { if (o && !empty(o.s)) put(String(i), o); }); }, set: function (S, i, d) { S.boards = S.boards || []; if (d === null) { if (S.boards[i]) S.boards[i].s = []; } else if (S.boards[i]) refill(S.boards[i], d); else S.boards[i] = d; },
    merge: function (b, m, t, x) { if (!b) { x.clash = true; return pick(m, t, x); } return Object.assign({}, t, m, { s: bag(b.s, m.s, t.s) }); } });
  mapped('highlight', 'notes', 'hl', fields({ lists: true }));
  listed('draft', 'notes', 'desk', '', wholeLists, { id: 'id' });
  listed('report', 'notes', 'reports', 'at', wholeLists, { id: 'id' });

  /* bookmarks */
  mapped('page', 'bookmarks', 'bm', settings);
  mapped('source', 'bookmarks', 'lib', settings);
  kind('vault', 'bookmarks', { merge: entries, get: function (S, put) { (S.vault || []).forEach(function (o) { put(o.k + ':' + o.r, o); }); }, set: function (S, i, d) { var l = S.vault || (S.vault = []), n = l.findIndex(function (o) { return o.k + ':' + o.r === i; }); if (d === null) { if (n >= 0) l.splice(n, 1); } else if (n >= 0) refill(l[n], d); else { l.push(copy(d)); sortBy(l, 'at'); } } });

  /* saved questions */
  var MARKS = ['fav', 'rev', 'amb', 'later'];
  kind('mark', 'saved_questions', { merge: settings, get: function (S, put) { var o = {}; MARKS.forEach(function (f) { var l = (S.marks || {})[f] || {}; for (var i in l) if (l[i]) (o[i] = o[i] || {})[f] = l[i]; }); for (var i in o) put(i, o[i]); }, set: function (S, i, d) { S.marks = S.marks || {}; MARKS.forEach(function (f) { var l = S.marks[f] || (S.marks[f] = {}); if (d && d[f]) l[i] = d[f]; else delete l[i]; }); } });
  mapped('collection', 'saved_questions', 'marks.col', setOf);
  mapped('error', 'saved_questions', 'err', mistake, { sums: true });
  var GONE = function () { return { gone: 1, y: '', yr: 0, q: '', o: [], a: null, u: '' }; };
  kind('imported', 'saved_questions', { merge: wholeLists, get: function (S, put) { (S.pyq || []).forEach(function (p, i) { if (p && !p.gone) put(String(i), p); }); }, set: function (S, i, d) { var l = S.pyq || (S.pyq = []); while (l.length <= +i) l.push(GONE()); l[+i] = d === null ? GONE() : d; } });

  /* tests */
  listed('mock', 'test_attempts', 'mocks', 'day', settings, { seed: function (o) { return [o.day, o.kind, o.paper, o.score, o.total, o.tried, o.marks, o.min, o.sec, o.units]; }, same: function (b, m) { return b && b.d && !m.d ? Object.assign({}, m, { d: b.d }) : m; } });
  kind('answers', 'test_attempts', { grow: true, same: function (b, m) { return b ? bag(undefined, m, b) : m; }, merge: function (b, m, t) { return bag(undefined, m, t); },
    get: function (S, put) { var o = {}; (S.att || []).forEach(function (a) { (o[a[1]] = o[a[1]] || []).push(a); }); for (var d in o) put(d, o[d]); },
    set: function (S, i, d) { var day = +i, l = S.att || [], a = l.filter(function (r) { return r[1] < day; }), z = l.filter(function (r) { return r[1] > day; }); S.att = a.concat(copy(d || []), z).slice(-6000); } });
  single('paper', 'test_attempts', function (S) { return S.exam; }, function (S, d) { S.exam = d; }, newer, { lazy: true });
  single('set', 'test_attempts', function (S) { return S.sess; }, function (S, d) { S.sess = d; }, newer, { lazy: true });

  /* What belongs to one browser and is never sent, and fields of earlier versions that are no longer read */
  C.LOCAL = ['v', 'savedAt', 'activeAt', 'copyAt', 'lastBackup', 'hasBooks', 'navOpen', 'quests', 'act', 'books2', 'ws', 'by', 'sync'];
  var KNOWN = C.KNOWN = ['prefs', 'profile', 'vis', 'topics', 'q', 'cards', 'mem', 'log', 'read', 'vid', 'lab', 'retest', 'planTicks', 'plan', 'badges', 'xp', 'bestCombo', 'combo', 'chrono', 'mapHits', 'freeze', 'streak', 'created', 'seen', 'did', 'diag', 'notes', 'marks', 'dump', 'mnem', 'teach',
    'teachDraft', 'debates', 'own', 'mmaps', 'cmaps', 'boards', 'hl', 'desk', 'reports', 'bm', 'lib', 'vault', 'err', 'pyq', 'mocks', 'att', 'exam', 'sess'].concat(VIEW);
  /* A field that a later version adds before this file knows it still travels, whole */
  kind('other', 'user_preferences', { merge: settings, get: function (S, put) { for (var k in S) if (KNOWN.indexOf(k) < 0 && C.LOCAL.indexOf(k) < 0 && !empty(S[k])) put(k, S[k]); }, set: function (S, i, d) { if (d === null) delete S[i]; else S[i] = d; } });

  /* ---------- both directions ---------- */
  /* { 'topic|h1-src': { k, i, d, s } } for the whole record. `memo` keeps the texts of the last reading, so that only what
     has changed since is sorted and written again. */
  C.records = function (S, memo) {
    var out = {}; C.named = false;
    ORDER.forEach(function (k) { KINDS[k].get(S, function (i, d) {
      i = String(i); if (!i || i.length > 300) return; var id = k + '|' + i, raw, old, s; if (memo) { raw = JSON.stringify(d); old = memo[id]; if (old && old[0] === raw) s = old[1]; else memo[id] = [raw, s = text(d)]; }
      out[id] = { k: k, i: i, d: d, s: s === undefined ? text(d) : s };
    }); });
    return out;
  };
  /* The common version of an entry that did not exist when both sides last agreed: whatever was counted since then was
     counted from nothing, on each side for itself. */
  C.nothing = function (k) { var K = KINDS[k]; return !K || !K.sums ? undefined : /^(answer|card|memory)$/.test(k) ? [] : {}; };
  C.split = function (id) { var n = id.indexOf('|'); return { k: id.slice(0, n), i: id.slice(n + 1) }; };
  C.apply = function (S, k, i, d) { if (KINDS[k]) KINDS[k].set(S, i, d === undefined ? null : d); };
  /* a record made from nothing but the entries of the account: [[collection, kind, key, data]] */
  C.build = function (rows) { var S = J.normalize({ v: 1, profile: {}, prefs: {}, marks: {} }); rows.forEach(function (r) { C.apply(S, r[1], r[2], r[3]); }); return S; };

  /* Joins two versions. Answer: { d: data, s: its text, other: a version to keep beside it, from: 'm' | 't' } */
  C.join = function (k, i, b, m, t, x) {
    var K = KINDS[k], o; x = Object.assign({ later: 'm', key: i }, x, { clash: false });
    if (!K) return { d: t, s: text(t) };
    if (m === null || m === undefined || t === null || t === undefined) {                    // deleted on one side
      if (empty(m) && empty(t)) return { d: null, s: 'null' };
      var gone = empty(m) ? 'm' : 't', left = gone === 'm' ? t : m;
      if (b !== undefined && eq(b, left) && !K.grow) return { d: null, s: 'null' };           // untouched on the other side: it stays deleted
      return { d: left, s: text(left) };                                                      // changed there: the change is kept
    }
    o = K.merge(b === null ? undefined : b, m, t, x);
    var out = { d: o, s: text(o) }; if (x.clash) { var from = eq(o, m) ? 't' : 'm'; out.other = copy(from === 'm' ? m : t); out.from = from; }
    return out;
  };

  /* Imported questions are numbered by position, and answers refer to that number. When two devices have used the same
     number for different questions, the ones on this device move to free numbers together with everything that names them. */
  C.renumber = function (S, moves) {
    var n = Object.keys(moves).length; if (!n) return 0;
    var name = function (s) { var m = /^(.*[|:])?y\|(\d+)$/.exec(s); return m && moves[m[2]] !== undefined ? (m[1] || '') + 'y|' + moves[m[2]] : s; };
    var old = S.pyq; S.pyq = null;
    (function walk(o) { if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) { if (typeof o[i] === 'string') o[i] = name(o[i]); else if (o[i] && typeof o[i] === 'object') walk(o[i]); } return; } var put = []; Object.keys(o).forEach(function (k) { var v = o[k], to = name(k); if (typeof v === 'string') v = name(v); else if (v && typeof v === 'object') walk(v); if (to !== k) { delete o[k]; put.push([to, v]); } else o[k] = v; }); put.forEach(function (p) { o[p[0]] = p[1]; }); })(S);
    S.pyq = old; var was = old.slice(); Object.keys(moves).forEach(function (i) { S.pyq[+i] = GONE(); }); Object.keys(moves).forEach(function (i) { while (S.pyq.length <= moves[i]) S.pyq.push(GONE()); S.pyq[moves[i]] = was[+i]; });
    return n;
  };

  /* Imported questions are numbered by their place. A question that the account holds under another number takes that
     number; one whose number is taken by a different question gets a free one. Those named in `fixed` keep theirs. */
  C.moves = function (R, T, fixed) {
    var out = {}, by = {}, top = 0, id; function no(id) { return +id.slice(9); } function im(id) { return id.slice(0, 9) === 'imported|'; }
    for (id in T) if (im(id)) { if (by[T[id].s] === undefined) by[T[id].s] = no(id); top = Math.max(top, no(id) + 1); } for (id in R) if (im(id)) top = Math.max(top, no(id) + 1);
    for (id in R) if (im(id) && !(fixed && fixed[id] !== undefined) && !(T[id] && T[id].s === R[id].s)) { if (by[R[id].s] !== undefined) out[no(id)] = by[R[id].s]; else if (T[id]) out[no(id)] = top++; }
    return out;
  };
  /* Adds to S every entry of the record T that S does not have. Entries that exist in both stay as they are in S.
     Answer: how many entries were added. */
  C.addMissing = function (S, T) {
    T = JSON.parse(JSON.stringify(T)); delete T.ws; var R = C.records(S), t = C.records(T), m = C.moves(t, R), n = 0;
    if (Object.keys(m).length) { C.renumber(T, m); t = C.records(T); }
    Object.keys(t).forEach(function (id) { var x = t[id]; if (R[id] || x.k === 'prefs' || x.k === 'profile' || x.k === 'view' || x.k === 'studio') return; C.apply(S, x.k, x.i, x.d); n++; });
    return n;
  };

  /* Joins the record T into S. Nothing that S holds is lost, and of counts the greater one stays, so doing it twice changes
     nothing more. Answer: how many entries were added or changed. */
  C.merge = function (S, T) {
    T = JSON.parse(JSON.stringify(T)); delete T.ws; var R = C.records(S), t = C.records(T), m = C.moves(t, R), n = 0, r, mine = (S.savedAt || 0) >= (T.savedAt || 0) ? 'm' : 't';
    if (Object.keys(m).length) { C.renumber(T, m); t = C.records(T); }
    r = C.joinAll(R, t, { later: function (id) { return C.BLANK[C.split(id).k] ? 'm' : mine; }, both: true }).out;
    Object.keys(r).forEach(function (id) { if (R[id] && R[id].s === r[id].s) return; C.apply(S, r[id].k, r[id].i, copy(r[id].d)); n++; });
    return n;
  };

  /* What the logs of answers can say about two records that have never met: how often each question was answered in
     both together, and on which days the two devices were used apart from one another. */
  C.compareLogs = function (mine, theirs) {
    var count = {}, apart = {};
    Object.keys(Object.assign({}, mine, theirs)).forEach(function (id) {
      if (id.slice(0, 8) !== 'answers|') return; var m = mine[id] ? mine[id].d : null, t = theirs[id] ? theirs[id].d : null, both = bag(undefined, m || [], t || []);
      both.forEach(function (a) { var c = count[a[0]] || (count[a[0]] = [0, 0]); c[0]++; if (a[2]) c[1]++; });
      if (m && t && both.length === m.length + t.length) apart[id.slice(8)] = true;
    });
    return { count: count, apart: apart };
  };

  /* Days studied on two devices may form a longer run together than on either of them */
  function runs(out) {
    var tot = out['totals|all'], n = 0, best = 0, last = ''; if (!tot || !tot.d || !J.date) return;
    Object.keys(out).filter(function (id) { return id.slice(0, 4) === 'day|' && out[id].d && /^\d{4}-\d{2}-\d{2}$/.test(out[id].i || id.slice(4)); }).map(function (id) { return id.slice(4); }).sort().forEach(function (d) { n = last && J.date.diff(last, d) === 1 ? n + 1 : 1; last = d; best = Math.max(best, n); });
    var s = tot.d.streak || { cur: 0, best: 0, last: '' }; if (best <= s.best && !(last >= s.last && n > s.cur)) return;
    tot.d = Object.assign({}, tot.d, { streak: { cur: last >= s.last ? Math.max(n, last === s.last ? s.cur : 0) : s.cur, best: Math.max(best, s.best), last: last > s.last ? last : s.last } }); tot.s = text(tot.d);
  }

  /* Joins a whole record with another one that it has never been compared with. Answer: { out: { id: joined }, sum: counts by collection, clashes } */
  C.joinAll = function (mine, theirs, x) {
    var logs = C.compareLogs(mine, theirs), out = {}, sum = {}, clashes = [];
    C.COLLECTIONS.forEach(function (c) { sum[c[0]] = { mine: 0, theirs: 0, same: 0, joined: 0, both: 0, total: 0 }; });
    Object.keys(Object.assign({}, theirs, mine)).forEach(function (id) {
      var p = C.split(id), K = KINDS[p.k]; if (!K) return; var m = mine[id], t = theirs[id], s = sum[K.c], r, dn = p.k === 'day' && J.date ? logs.apart[String(J.date.num(p.i))] : false; s.total++;
      if (!t) { s.mine++; r = { d: m.d, s: m.s }; } else if (!m) { s.theirs++; r = { d: t.d, s: t.s }; } else if (m.s === t.s && !dn) { s.same++; r = { d: t.d, s: t.s }; }
      else {
        r = C.join(p.k, p.i, undefined, m.d, t.d, { later: x && x.later ? x.later(id) : 'm', tally: logs.count, sum: !!dn, both: !!(x && x.both) });
        if (r.other !== undefined) { s.both++; clashes.push(id); } else s.joined++;
      }
      r.k = p.k; r.i = p.i; out[id] = r;
    });
    runs(out); return { out: out, sum: sum, clashes: clashes };
  };
})(window.JRF);
