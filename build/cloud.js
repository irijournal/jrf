
(function (J) {
'use strict';
var C = J.cloud = J.cloud || {}, KINDS = C.KINDS = {}, ORDER = C.ORDER = [];
C.COLLECTIONS = [['notes', 'Notes'], ['study_progress', 'Study progress'], ['saved_questions', 'Saved questions'], ['test_attempts', 'Test history'], ['bookmarks', 'Bookmarks'], ['user_preferences', 'Preferences']];
function canon(x) {
if (x === null || x === undefined) return 'null';
if (typeof x !== 'object') return JSON.stringify(x);
var out, n = 0, i;
if (Array.isArray(x)) { out = '['; for (i = 0; i < x.length; i++) out += (i ? ',' : '') + canon(x[i]); return out + ']'; }
var keys = Object.keys(x).sort(); out = '{';
for (i = 0; i < keys.length; i++) if (x[keys[i]] !== undefined && typeof x[keys[i]] !== 'function') out += (n++ ? ',' : '') + JSON.stringify(keys[i]) + ':' + canon(x[keys[i]]);
return out + '}';
}
function tidy(s) { return s.replace(/\\(?:u(0000|d[89a-f][0-9a-f]{2})|[^])/gi, function (m, code) { return !code ? m : code === '0000' ? '' : '\ufffd'; }); }
function text(x) { var s = canon(x); return /\\u(0000|d[89a-f])/i.test(s) ? tidy(s) : s; }
C.canon = canon; C.text = text;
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
C.BLANK = { prefs: 1, profile: 1, studio: 1, view: 1, other: 1, totals: 1, plan: 1, milestones: 1, set: 1 };
function pick(m, t, x) { return x.later === 't' ? t : m; }
function num(b, m, t) { return Math.max(0, Math.round(((+t || 0) + (+m || 0) - (+b || 0)) * 100) / 100); }
function most(m, t) { return Math.max(+m || 0, +t || 0); }
function bag(b, m, t) {
var count = {}, used = {}, out = [], add = function (list, i) { (list || []).forEach(function (v) { var s = canon(v), c = count[s] || (count[s] = [0, 0, 0]); c[i]++; }); };
add(b, 0); add(m, 1); add(t, 2);
function take(list) { (list || []).forEach(function (v) { var s = canon(v), c = count[s], want = b ? Math.max(0, c[1] + c[2] - c[0]) : Math.max(c[1], c[2]); if ((used[s] || 0) < want) { used[s] = (used[s] || 0) + 1; out.push(copy(v)); } }); }
take(t); take(m); return out;
}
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
var joinText = J.joinText;
function pair(m, t, x) { if (t.indexOf(m) >= 0) return t; if (m.indexOf(t) >= 0) return m; var a = pick(m, t, x), z = a === m ? t : m; return a + (/\n/.test(a + z) || a.length + z.length > 120 ? '\n\n' : ' / ') + z; }
C.joinText = joinText; C.bag = bag;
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
function answer(b, m, t, x) {
var o = copy((m[2] || 0) === (t[2] || 0) ? ((m[0] || 0) > (t[0] || 0) ? m : t) : (m[2] || 0) > (t[2] || 0) ? m : t), seen = x.tally && x.tally[x.key];
if (b) { o[0] = num(b[0], m[0], t[0]); o[1] = Math.min(o[0], num(b[1], m[1], t[1])); }
else { o[0] = Math.max(m[0], t[0], seen ? seen[0] : 0); o[1] = Math.min(o[0], Math.max(m[1], t[1], seen ? seen[1] : 0)); }
if (o.length > 6) o[6] = Math.max(0, o[0] - o[1]);
return o;
}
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
function kind(k, c, o) { o.k = k; o.c = c; KINDS[k] = o; ORDER.push(k); }
function at(S, path) { return path.reduce(function (o, p) { return o[p] || (o[p] = {}); }, S); }
function mapped(k, c, path, merge, more) {
path = path.split('.');
kind(k, c, Object.assign({ merge: merge,
get: function (S, put) { var o = at(S, path); for (var i in o) if (!empty(o[i]) && !(more && more.skip && more.skip(o[i], i))) put(i, o[i]); },
set: function (S, i, d) { var o = at(S, path); if (d === null) delete o[i]; else if (plain(o[i]) && plain(d)) refill(o[i], d); else o[i] = d; } }, more));
}
function refill(o, d) { for (var k in o) if (!(k in d)) delete o[k]; for (var n in d) o[n] = d[n]; }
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
function single(k, c, get, set, merge, more) { kind(k, c, Object.assign({ merge: merge, one: true, get: function (S, put) { var d = get(S); if (!empty(d)) put('all', d); }, set: function (S, i, d) { set(S, d); } }, more)); }
var first = null; function initial() { return copy(first || (first = J.normalize({ v: 1, profile: {}, prefs: {}, marks: {} }))); }
function into(field) { return function (S, d) { S[field] = S[field] || {}; refill(S[field], Object.assign(initial()[field], d || {})); }; }
single('prefs', 'user_preferences', function (S) { return S.prefs; }, into('prefs'), settings);
single('profile', 'user_preferences', function (S) { return S.profile; }, into('profile'), settings);
single('studio', 'user_preferences', function (S) { return S.vis; }, function (S, d) { S.vis = S.vis || {}; refill(S.vis, d || initial().vis); if (!S.vis.lv) S.vis.lv = {}; }, function (b, m, t, x) { var o = settings(b, m, t, x); if (m.cols && t.cols) o.cols = setOf(b && b.cols, m.cols, t.cols); return o; }, { lazy: true });
var VIEW = C.VIEW = ['repTo', 'repTab', 'histoHide', 'histoTab', 'histoReg', 'histoQ', 'histoSch', 'tlC', 'tlMode2', 'tlF', 'tlR', 'tlPos', 'diagUnit', 'diagHide', 'dynMode', 'dynEra', 'dynView', 'graphAt', 'gTab', 'learnMode', 'sylPaper', 'vidPaper',
'mapLayers', 'mapPol', 'mapTrk', 'mapRivers', 'mapLabels', 'labCh', 'labMath', 'studioTab', 'mxF', 'colTab', 'cardPos', 'libF', 'recent', 'now', 'pf', 'dayMin', 'onboarded', 'told', 'seenKeys'];
single('view', 'user_preferences', function (S) { var o = {}; VIEW.forEach(function (k) { if (S[k] !== undefined && S[k] !== null) o[k] = S[k]; }); return o; }, function (S, d) { var f = initial(); VIEW.forEach(function (k) { if (d && d[k] !== undefined) S[k] = d[k]; else if (f[k] !== undefined) S[k] = f[k]; else delete S[k]; }); }, settings, { lazy: true });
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
mapped('page', 'bookmarks', 'bm', settings);
mapped('source', 'bookmarks', 'lib', settings);
kind('vault', 'bookmarks', { merge: entries, get: function (S, put) { (S.vault || []).forEach(function (o) { put(o.k + ':' + o.r, o); }); }, set: function (S, i, d) { var l = S.vault || (S.vault = []), n = l.findIndex(function (o) { return o.k + ':' + o.r === i; }); if (d === null) { if (n >= 0) l.splice(n, 1); } else if (n >= 0) refill(l[n], d); else { l.push(copy(d)); sortBy(l, 'at'); } } });
var MARKS = ['fav', 'rev', 'amb', 'later'];
kind('mark', 'saved_questions', { merge: settings, get: function (S, put) { var o = {}; MARKS.forEach(function (f) { var l = (S.marks || {})[f] || {}; for (var i in l) if (l[i]) (o[i] = o[i] || {})[f] = l[i]; }); for (var i in o) put(i, o[i]); }, set: function (S, i, d) { S.marks = S.marks || {}; MARKS.forEach(function (f) { var l = S.marks[f] || (S.marks[f] = {}); if (d && d[f]) l[i] = d[f]; else delete l[i]; }); } });
mapped('collection', 'saved_questions', 'marks.col', setOf);
mapped('error', 'saved_questions', 'err', mistake, { sums: true });
var GONE = function () { return { gone: 1, y: '', yr: 0, q: '', o: [], a: null, u: '' }; };
kind('imported', 'saved_questions', { merge: wholeLists, get: function (S, put) { (S.pyq || []).forEach(function (p, i) { if (p && !p.gone) put(String(i), p); }); }, set: function (S, i, d) { var l = S.pyq || (S.pyq = []); while (l.length <= +i) l.push(GONE()); l[+i] = d === null ? GONE() : d; } });
listed('mock', 'test_attempts', 'mocks', 'day', settings, { seed: function (o) { return [o.day, o.kind, o.paper, o.score, o.total, o.tried, o.marks, o.min, o.sec, o.units]; }, same: function (b, m) { return b && b.d && !m.d ? Object.assign({}, m, { d: b.d }) : m; } });
kind('answers', 'test_attempts', { grow: true, same: function (b, m) { return b ? bag(undefined, m, b) : m; }, merge: function (b, m, t) { return bag(undefined, m, t); },
get: function (S, put) { var o = {}; (S.att || []).forEach(function (a) { (o[a[1]] = o[a[1]] || []).push(a); }); for (var d in o) put(d, o[d]); },
set: function (S, i, d) { var day = +i, l = S.att || [], a = l.filter(function (r) { return r[1] < day; }), z = l.filter(function (r) { return r[1] > day; }); S.att = a.concat(copy(d || []), z).slice(-6000); } });
single('paper', 'test_attempts', function (S) { return S.exam; }, function (S, d) { S.exam = d; }, newer, { lazy: true });
single('set', 'test_attempts', function (S) { return S.sess; }, function (S, d) { S.sess = d; }, newer, { lazy: true });
C.LOCAL = ['v', 'savedAt', 'activeAt', 'copyAt', 'lastBackup', 'hasBooks', 'navOpen', 'quests', 'act', 'books2', 'ws', 'by', 'sync'];
var KNOWN = C.KNOWN = ['prefs', 'profile', 'vis', 'topics', 'q', 'cards', 'mem', 'log', 'read', 'vid', 'lab', 'retest', 'planTicks', 'plan', 'badges', 'xp', 'bestCombo', 'combo', 'chrono', 'mapHits', 'freeze', 'streak', 'created', 'seen', 'did', 'diag', 'notes', 'marks', 'dump', 'mnem', 'teach',
'teachDraft', 'debates', 'own', 'mmaps', 'cmaps', 'boards', 'hl', 'desk', 'reports', 'bm', 'lib', 'vault', 'err', 'pyq', 'mocks', 'att', 'exam', 'sess'].concat(VIEW);
kind('other', 'user_preferences', { merge: settings, get: function (S, put) { for (var k in S) if (KNOWN.indexOf(k) < 0 && C.LOCAL.indexOf(k) < 0 && !empty(S[k])) put(k, S[k]); }, set: function (S, i, d) { if (d === null) delete S[i]; else S[i] = d; } });
C.records = function (S, memo) {
var out = {}; C.named = false;
ORDER.forEach(function (k) { KINDS[k].get(S, function (i, d) {
i = String(i); if (!i || i.length > 300) return; var id = k + '|' + i, raw, old, s; if (memo) { raw = JSON.stringify(d); old = memo[id]; if (old && old[0] === raw) s = old[1]; else memo[id] = [raw, s = text(d)]; }
out[id] = { k: k, i: i, d: d, s: s === undefined ? text(d) : s };
}); });
return out;
};
C.nothing = function (k) { var K = KINDS[k]; return !K || !K.sums ? undefined : /^(answer|card|memory)$/.test(k) ? [] : {}; };
C.split = function (id) { var n = id.indexOf('|'); return { k: id.slice(0, n), i: id.slice(n + 1) }; };
C.apply = function (S, k, i, d) { if (KINDS[k]) KINDS[k].set(S, i, d === undefined ? null : d); };
C.build = function (rows) { var S = J.normalize({ v: 1, profile: {}, prefs: {}, marks: {} }); rows.forEach(function (r) { C.apply(S, r[1], r[2], r[3]); }); return S; };
C.join = function (k, i, b, m, t, x) {
var K = KINDS[k], o; x = Object.assign({ later: 'm', key: i }, x, { clash: false });
if (!K) return { d: t, s: text(t) };
if (m === null || m === undefined || t === null || t === undefined) {
if (empty(m) && empty(t)) return { d: null, s: 'null' };
var gone = empty(m) ? 'm' : 't', left = gone === 'm' ? t : m;
if (b !== undefined && eq(b, left) && !K.grow) return { d: null, s: 'null' };
return { d: left, s: text(left) };
}
o = K.merge(b === null ? undefined : b, m, t, x);
var out = { d: o, s: text(o) }; if (x.clash) { var from = eq(o, m) ? 't' : 'm'; out.other = copy(from === 'm' ? m : t); out.from = from; }
return out;
};
C.renumber = function (S, moves) {
var n = Object.keys(moves).length; if (!n) return 0;
var name = function (s) { var m = /^(.*[|:])?y\|(\d+)$/.exec(s); return m && moves[m[2]] !== undefined ? (m[1] || '') + 'y|' + moves[m[2]] : s; };
var old = S.pyq; S.pyq = null;
(function walk(o) { if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) { if (typeof o[i] === 'string') o[i] = name(o[i]); else if (o[i] && typeof o[i] === 'object') walk(o[i]); } return; } var put = []; Object.keys(o).forEach(function (k) { var v = o[k], to = name(k); if (typeof v === 'string') v = name(v); else if (v && typeof v === 'object') walk(v); if (to !== k) { delete o[k]; put.push([to, v]); } else o[k] = v; }); put.forEach(function (p) { o[p[0]] = p[1]; }); })(S);
S.pyq = old; var was = old.slice(); Object.keys(moves).forEach(function (i) { S.pyq[+i] = GONE(); }); Object.keys(moves).forEach(function (i) { while (S.pyq.length <= moves[i]) S.pyq.push(GONE()); S.pyq[moves[i]] = was[+i]; });
return n;
};
C.moves = function (R, T, fixed) {
var out = {}, by = {}, top = 0, id; function no(id) { return +id.slice(9); } function im(id) { return id.slice(0, 9) === 'imported|'; }
for (id in T) if (im(id)) { if (by[T[id].s] === undefined) by[T[id].s] = no(id); top = Math.max(top, no(id) + 1); } for (id in R) if (im(id)) top = Math.max(top, no(id) + 1);
for (id in R) if (im(id) && !(fixed && fixed[id] !== undefined) && !(T[id] && T[id].s === R[id].s)) { if (by[R[id].s] !== undefined) out[no(id)] = by[R[id].s]; else if (T[id]) out[no(id)] = top++; }
return out;
};
C.addMissing = function (S, T) {
T = JSON.parse(JSON.stringify(T)); delete T.ws; var R = C.records(S), t = C.records(T), m = C.moves(t, R), n = 0;
if (Object.keys(m).length) { C.renumber(T, m); t = C.records(T); }
Object.keys(t).forEach(function (id) { var x = t[id]; if (R[id] || x.k === 'prefs' || x.k === 'profile' || x.k === 'view' || x.k === 'studio') return; C.apply(S, x.k, x.i, x.d); n++; });
return n;
};
C.merge = function (S, T) {
T = JSON.parse(JSON.stringify(T)); delete T.ws; var R = C.records(S), t = C.records(T), m = C.moves(t, R), n = 0, r, mine = (S.savedAt || 0) >= (T.savedAt || 0) ? 'm' : 't';
if (Object.keys(m).length) { C.renumber(T, m); t = C.records(T); }
r = C.joinAll(R, t, { later: function (id) { return C.BLANK[C.split(id).k] ? 'm' : mine; }, both: true }).out;
Object.keys(r).forEach(function (id) { if (R[id] && R[id].s === r[id].s) return; C.apply(S, r[id].k, r[id].i, copy(r[id].d)); n++; });
return n;
};
C.compareLogs = function (mine, theirs) {
var count = {}, apart = {};
Object.keys(Object.assign({}, mine, theirs)).forEach(function (id) {
if (id.slice(0, 8) !== 'answers|') return; var m = mine[id] ? mine[id].d : null, t = theirs[id] ? theirs[id].d : null, both = bag(undefined, m || [], t || []);
both.forEach(function (a) { var c = count[a[0]] || (count[a[0]] = [0, 0]); c[0]++; if (a[2]) c[1]++; });
if (m && t && both.length === m.length + t.length) apart[id.slice(8)] = true;
});
return { count: count, apart: apart };
};
function runs(out) {
var tot = out['totals|all'], n = 0, best = 0, last = ''; if (!tot || !tot.d || !J.date) return;
Object.keys(out).filter(function (id) { return id.slice(0, 4) === 'day|' && out[id].d && /^\d{4}-\d{2}-\d{2}$/.test(out[id].i || id.slice(4)); }).map(function (id) { return id.slice(4); }).sort().forEach(function (d) { n = last && J.date.diff(last, d) === 1 ? n + 1 : 1; last = d; best = Math.max(best, n); });
var s = tot.d.streak || { cur: 0, best: 0, last: '' }; if (best <= s.best && !(last >= s.last && n > s.cur)) return;
tot.d = Object.assign({}, tot.d, { streak: { cur: last >= s.last ? Math.max(n, last === s.last ? s.cur : 0) : s.cur, best: Math.max(best, s.best), last: last > s.last ? last : s.last } }); tot.s = text(tot.d);
}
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


(function (J) {
'use strict';
var C = J.cloud = J.cloud || {};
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
tidy: function (now, keep) { return work('readonly', function (R, M, out) { var q = M.getAll(); q.onsuccess = function () { out.old = q.result.filter(function (x) { return x.g !== keep && now - (x.m.at || 0) > 30 * 86400000; }).map(function (x) { return x.g; }); }; }).then(function (r) { return work('readwrite', function (R, M) { r.old.forEach(function (g) { R.delete(range(g)); M.delete(g); }); }); }).catch(function () {}); }
};
};
})(window.JRF);


(function (J) {
'use strict';
var C = J.cloud = J.cloud || {}, PAGE = 1000, BATCH = 300, BYTES = 500000, ROUNDS = 6, LAZY = 60000;
var END = { 'signed-out': 1, 'device-revoked': 1, 'email-unconfirmed': 1, 'account-pending': 1, 'account-paused': 1, 'account-leaving': 1 };
var BLANK = C.BLANK;
function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function size(o) { var n = 0; for (var k in o) if (has(o, k)) n++; return n; }
function kindOf(id) { return id.slice(0, id.indexOf('|')); }
C.engine = function (o) {
var E = { state: 'off', why: '', uid: '', at: 0, conflicts: 0, refused: {}, open: 0, gone: 0 };
var B = {}, rows = {}, whole = false, inbox = {}, pending = {}, touched = {}, seen = null, flight = null, memo = {}, since = 0, safe = 0, epoch = null, skew = 0, n = 0;
var stopped = true, running = null, again = false, needPull = true, joining = false, timer = null, due = 0, wait = 0, lazyAt = 0, flush = false, allowed = false, copied = false, gives = false, release = null, dead = false;
function set(state, why) { E.state = state; E.why = why || ''; if (o.changed) o.changed(E); }
function ws() { return o.record().ws || {}; }
function strict() { return !!ws().all; }
function base(id, v, s, l) { B[id] = { v: v, s: s, l: l }; rows[id] = 1; }
function change(id, R) {
var m = R[id], b = B[id], K = C.KINDS[kindOf(id)], d, s; if (!K) return null;
if (!m) return !b || b.s === 'null' || (K.grow && !strict()) ? null : { d: null, s: 'null' };
if (!b) return m; if (b.s === m.s || b.l === m.s) return null;
if (K.same && b.s !== 'null' && !strict()) { d = K.same(JSON.parse(b.s), m.d); s = C.text(d); if (s === b.s) { b.l = m.s; rows[id] = 1; return null; } return { d: d, s: s }; }
return m;
}
function scan() {
var S = o.record(), R = (C.clean(S), C.records(S, memo)), t = o.now(), now = {}, id;
for (id in R) { now[id] = R[id].s; if (seen ? seen[id] !== R[id].s : !touched[id]) touched[id] = seen ? t : S.savedAt || t; }
for (id in seen || B) if (!R[id] && (seen || !touched[id])) touched[id] = seen ? t : S.savedAt || t;
for (id in touched) if (!change(id, R)) delete touched[id];
seen = now; return R;
}
function later(id, t) { return gives ? 't' : (touched[id] || o.record().savedAt || 0) + skew >= (t.ms || 0) ? 'm' : 't'; }
function meta() { return { u: E.uid, n: n, since: safe, epoch: epoch, touched: touched, pending: pending, flight: flight, at: o.now() }; }
function commit() {
var S = o.record(), out = {}, all = whole, id; if (dead) return Promise.reject({ code: 'resting' }); if (!S.ws) return Promise.resolve(false);
S.ws.n = ++n; if (!o.store()) { E.full = true; return Promise.resolve(false); }
E.full = false; for (id in all ? B : rows) out[id] = B[id] ? [B[id].v, B[id].s, B[id].l] : null; rows = {}; whole = false;
return o.base.save(S.ws.g, meta(), out, all).then(function () { return true; }, function () {
if (all) whole = true; else for (var i in out) rows[i] = 1; return true;
});
}
function receive(k, i, v, d, ms, dev) { var id = k + '|' + i, b = B[id]; if (b && b.v === v && !has(inbox, id)) return; inbox[id] = { k: k, i: i, v: v, d: d, s: C.text(d), ms: ms, dev: dev }; }
function forgetBase() { B = {}; rows = {}; whole = true; inbox = {}; since = safe = 0; joining = true; }
function pull() {
return o.rpc('sync_pull', { p_since: since, p_limit: PAGE }).then(function (r) {
if ((epoch !== null && r.epoch !== epoch) || r.rev < since) { epoch = r.epoch; if (since) { forgetBase(); return pull(); } }
epoch = r.epoch; E.conflicts = r.conflicts; r.rows.forEach(function (x) { receive(x[1], x[2], x[3], x[5], x[6], x[7]); });
since = r.rev; if (r.more) return pull(); needPull = false;
});
}
function put(S, list, id, was, d) { var p = C.split(id); C.apply(S, p.k, p.i, d); list.push({ id: id, k: p.k, i: p.i, old: was, now: d }); }
function reread(list) {
var R = C.records(o.record(), memo); seen = {}; for (var id in R) seen[id] = R[id].s;
list.forEach(function (x) { var b = B[x.id], s = R[x.id] ? R[x.id].s : 'null'; if (x.taken) { delete touched[x.id]; if (b && b.s !== s) { b.l = s; rows[x.id] = 1; } } });
}
function settle() {
var S = o.record(), R = scan(), out = [];
Object.keys(inbox).forEach(function (id) {
var t = inbox[id], b = B[id], was = R[id] ? R[id].d : null, c, r; delete inbox[id]; if (b && b.v === t.v) return;
if (!C.KINDS[t.k]) { base(id, t.v, t.s); return; }
c = change(id, R);
if (!c) { if (!b || b.s !== t.s) { if (R[id] ? R[id].s !== t.s : t.d !== null) { put(S, out, id, was, t.d); out[out.length - 1].taken = 1; } } base(id, t.v, t.s, b && b.s === t.s ? b.l : undefined); return; }
if (c.s === t.s && !(C.KINDS[t.k].sums && t.dev !== o.device && !strict())) { base(id, t.v, t.s, R[id] && R[id].s !== t.s ? R[id].s : undefined); return; }
if (b && b.s === t.s) { base(id, t.v, t.s); return; }
r = C.join(t.k, t.i, b ? JSON.parse(b.s) : C.nothing(t.k), c.d, t.d, { later: later(id, t) });
if (r.other !== undefined) pending[id] = { d: r.other, v: r.from === 'm' ? o.device : t.dev || null };
if (r.s !== c.s) { put(S, out, id, was, r.d); if (r.s === t.s) out[out.length - 1].taken = 1; }
base(id, t.v, t.s);
});
if (out.length) reread(out); return out;
}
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
if (a[1] === 'ok' && a[4] && a[4] !== o.device && x.b && C.KINDS[p.k].sums) receive(p.k, p.i, a[2], JSON.parse(x.s), o.now() + skew, a[4]);
else if (a[1] === 'ok') {
if (a[3] > since && !mine[a[3]] && !x.x && a[2] === x.b + 1) { mine[a[3]] = 1; own++; }
if (x.x && pending[x.id] && C.text(pending[x.id]) === C.text(x.x)) delete pending[x.id]; delete E.refused[x.id];
if (a[2]) base(x.id, a[2], x.s, x.l); else { delete B[x.id]; rows[x.id] = 1; }
} else if (a[1] === 'refused') E.refused[x.id] = { s: x.s, why: a[2] };
else if (a[2]) receive(p.k, p.i, a[2], a[4], a[5], a[6]); else needPull = again = true;
});
E.conflicts = r.conflicts;
if (epoch !== null && r.epoch !== epoch) { needPull = again = true; return; }
if (own && own === r.rev - since) { if (safe === since && !size(inbox)) safe = r.rev; since = r.rev; }
else if (r.rev > since) needPull = again = true;
});
}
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
E.kick = function (ms) { var at = o.now() + (ms || 0); if (stopped || (timer && due <= at)) return; clearTimeout(timer); due = at; timer = setTimeout(function () { timer = null; cycle(); }, ms || 0); };
E.saved = function () { if (E.state === 'waiting') return; E.kick(o.delay === undefined ? 4000 : o.delay); };
E.leave = function () { if (stopped || E.state === 'ask') return; flush = true; cycle(); };
E.look = function () { needPull = true; if (!stopped) { wait = 0; E.kick(0); } };
E.now = function () { needPull = true; flush = true; wait = 0; var p = cycle(); return p.then(function (x) { return !stopped && (again || needPull) && E.state !== 'waiting' ? cycle() : x; }); };
E.stop = function (why) { stopped = true; clearTimeout(timer); timer = null; if (release) { release(); release = null; } set('stopped', why); };
E.rest = function () { if (stopped) return Promise.resolve(); stopped = true; clearTimeout(timer); timer = null; return (running || Promise.resolve()).then(function () { E.stop('resting'); }); };
function lost() { dead = true; release = null; if (!stopped) E.stop('resting'); }
E.waiting = function () { var R = scan(), c = 0, id, all = {}; for (id in R) all[id] = 1; for (id in B) all[id] = 1; for (id in all) if (change(id, R) || pending[id]) c++; return c; };
E.answer = function (meant) {
var S, list = [], R, id, p; E.gone = 0;
if (meant) { allowed = true; copied = false; return E.now(); }
S = o.record(); R = scan(); for (id in B) if (B[id].s !== 'null' && !R[id] && C.KINDS[kindOf(id)]) { p = JSON.parse(B[id].s); put(S, list, id, null, p); list[list.length - 1].taken = 1; }
reread(list); return commit().then(function () { if (o.applied) o.applied(list); return E.now(); });
};
E.start = function (uid, account) {
var S = o.record(), w = S.ws; E.uid = uid; stopped = false; needPull = true; if (account && account.now) skew = Date.parse(account.now) - o.now(); if (account) E.conflicts = account.conflicts || 0;
if (!w || w.u !== uid || w.one) { set('new'); stopped = true; return Promise.resolve('new'); }
return (o.lock ? o.lock(w.g, lost) : Promise.resolve(null)).then(function (free) {
var g = w.g; release = free; if (stopped) { if (free) free(); release = null; return 'resting'; } if (o.again) o.again(); w = o.record().ws;
if (!w || w.g !== g) { if (free) free(); release = null; if (!w) { set('new'); stopped = true; return 'new'; } return E.start(uid, account); }
return o.base.load(g).catch(function () { return null; }).then(begin);
});
function begin(x) {
var id, ok = x && x.meta && x.meta.u === uid && (w.n || 0) >= (x.meta.n || 0); if (stopped) return 'resting'; n = w.n || 0;
if (ok) { for (id in x.rows) B[id] = { v: x.rows[id][0], s: x.rows[id][1], l: x.rows[id][2] }; since = safe = x.meta.since || 0; epoch = x.meta.epoch; touched = x.meta.touched || {}; pending = x.meta.pending || {}; flight = x.meta.flight || null; n = Math.max(n, x.meta.n || 0); }
else { forgetBase(); if (x && x.meta) n = Math.max(n, x.meta.n || 0); }
return cycle().then(function () { return w.move && E.state === 'synced' ? E.verify().then(function () { return 'open'; }, function () { return 'open'; }) : 'open'; });
}
};
E.compare = function () {
B = {}; inbox = {}; since = safe = 0; epoch = null; pending = {}; touched = {}; seen = null; flight = null;
return pull().then(function () {
var S = J.normalize(JSON.parse(JSON.stringify(o.record()))), R = C.records(S), m = C.moves(R, inbox), id, blank = true, r, theirs = 0; if (size(m)) { C.renumber(S, m); R = C.records(S); }
for (id in R) if (!BLANK[R[id].k]) blank = false; for (id in inbox) if (!BLANK[inbox[id].k]) theirs++;
gives = blank; r = C.joinAll(R, inbox, { later: function (id) { return later(id, inbox[id] || {}); } });
gives = false; return { blank: blank, mine: size(R), theirs: size(inbox), used: theirs, sum: r.sum, clashes: r.clashes };
});
};
E.connect = function (step) {
var tell = step || function () {}, batch = null, S = o.record(), R = C.records(S), list = Object.keys(R).map(function (id) { return [C.KINDS[R[id].k].c, R[id].k, R[id].i, JSON.parse(R[id].s)]; });
var used = Object.keys(R).some(function (id) { return !BLANK[R[id].k]; });
tell('copy');
return (used ? o.rpc('begin_move', {}).then(function (r) {
batch = r.batch; var parts = [], bytes = 0; list.forEach(function (x) { var p = parts[parts.length - 1], l = JSON.stringify(x[3]).length; if (!p || p.length >= BATCH || bytes + l > BYTES) { parts.push(p = []); bytes = 0; } p.push(x); bytes += l; });
return parts.reduce(function (w, p) { return w.then(function () { return o.rpc('put_move', { p_batch: batch, p_rows: p }); }); }, Promise.resolve());
}) : Promise.resolve()).then(function () { tell('join'); B = {}; inbox = {}; since = safe = 0; epoch = null; return pull(); }).then(function () {
var S = o.record(), m = C.moves(C.records(S), inbox), out; if (size(m)) C.renumber(S, m);
S.ws = { u: E.uid, g: C.newId(), n: 0 }; if (batch) S.ws.move = batch; else S.ws.ok = 1; n = 0; whole = true; seen = null; gives = !used; out = joinWhole(); gives = false; safe = since;
return commit().then(function (kept) { if (!kept) { delete S.ws; throw { code: 'no-space' }; } if (o.applied) o.applied(out); });
}).then(function () { return o.lock ? o.lock(o.record().ws.g, lost).then(function (f) { release = f; }) : null; }).then(function () {
tell('send'); stopped = false; needPull = false; return E.now();
}).then(function () {
if (E.state !== 'synced' && E.state !== 'held') throw { code: E.why || E.state }; tell('test'); return batch ? E.verify() : { state: 'verified', counts: {} };
});
};
function read(id, at, out) { return o.rpc('snapshot_records', { p_id: id, p_offset: at, p_limit: PAGE }).then(function (r) { out = out.concat(r.rows); return r.more ? read(id, at + r.rows.length, out) : out; }); }
E.readSnapshot = function (id) { return read(id, 0, []); };
E.verify = function (second) {
var batch = ws().move; if (!batch) return Promise.resolve({ state: 'verified', counts: {} });
return o.rpc('create_snapshot', { p_label: 'First complete copy', p_kind: 'manual' }).then(E.readSnapshot).then(function (list) {
var got = {}, T = C.records(C.build(list)), bad = 0, id;
list.forEach(function (r) { var id = r[1] + '|' + r[2], s = C.text(r[3]), K = C.KINDS[r[1]]; got[id] = 1; if (!B[id] || B[id].s !== s) bad++; else if (K && !K.grow && (!T[id] || T[id].s !== s)) bad++; });
for (id in B) if (B[id].s !== 'null' && !got[id]) bad++;
if (bad && !second) return E.now().then(function () { return E.verify(true); });
return o.rpc('finish_move', { p_batch: batch, p_result: { test: !bad, records: list.length } }).then(function (r) {
if (r.state === 'verified') { var w = ws(); delete w.move; w.ok = 1; return commit().then(function () { return r; }); } return r;
});
});
};
E.part = function () { var S = o.record(), g = S.ws && S.ws.g; E.stop('parted'); delete S.ws; o.store(); return g ? o.base.drop(g) : Promise.resolve(); };
E.linked = function () { return !!o.record().ws; };
E.knows = function () { return { base: size(B), inbox: size(inbox), since: since, pending: size(pending), epoch: epoch }; };
return E;
};
})(window.JRF);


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
function strict() { return !!ws().all; }
function base() { return B && B.no === ws().b ? B : null; }
function blank(R) { for (var id in R) if (!C.BLANK[kindOf(id)]) return false; return true; }
function open(data) { data = copy(data); delete data.sync; delete data.ws; return C.records(J.normalize(data)); }
function store() { var w = ws(); w.n = (w.n || 0) + 1; E.full = !o.store(); return !E.full; }
function note(rows) {
var meta = { u: E.uid, base: B ? { rev: B.rev, no: B.no, log: B.log, cut: B.cut } : null, flight: flight ? { rev: flight.rev, no: flight.no, log: flight.log, cut: flight.cut } : null, at: o.now() };
return o.base.save(ws().g, meta, rows, false).catch(function () {});
}
function load(x) {
var m = x && x.meta, r = (x && x.rows) || {}; B = flight = null; if (!m || m.u !== E.uid) return;
if (m.flight && r.flight) flight = Object.assign({}, m.flight, { txt: r.flight[1] });
if (m.base && r.base) B = Object.assign({}, m.base, { rec: texts(open(JSON.parse(r.base[1]))) });
if (flight && flight.no === ws().b) { B = Object.assign({}, flight, { rev: flight.rev + 1, rec: texts(open(JSON.parse(flight.txt))) }); flight = null; }
}
function edge(R) { var n = 0, first = Infinity; for (var id in R) if (id.slice(0, 8) === 'answers|') { n += (R[id].d || JSON.parse(R[id].s)).length; first = Math.min(first, +id.slice(8)); } return n >= FULL ? first : -1; }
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
function lost(b, R) { var n = 0, gone = 0; for (var id in b) if (b[id] !== 'null' && !(C.KINDS[kindOf(id)] || {}).grow) { n++; if (!R[id]) gone++; } return gone > 20 && gone > n * 0.3; }
function join(r) {
var P = r.data || {}, S = o.record(), w = S.ws, mark = P.sync && P.sync.rev === r.rev && P.sync.no ? P.sync : null, b = null, T, R, x, m, out = [], res = {}, id, clash = 0, later, order = !!w.all, now = {};
if (flight) { if (mark && mark.log.indexOf(flight.no) >= 0) { B = Object.assign({}, flight, { rec: texts(open(JSON.parse(flight.txt))) }); w.b = B.no; } flight = null; }
T = open(P); R = C.records(S, memo); if (base()) b = B.rec;
if (b && !mark) b = null; if (b && !(mark.cut && (!B.cut || B.cut.no !== mark.cut.no)) && lost(b, T)) b = null; if (b && !order && lost(b, R)) b = null;
later = (!b && blank(R)) || (S.savedAt || 0) < (P.savedAt || 0) ? 't' : 'm';
if (!b && order) { if (o.keep && size(T)) o.keep('from the account, before the record was replaced', JSON.stringify(P)); }
else {
m = C.moves(R, T, b); if (size(m)) { C.renumber(S, m); R = C.records(S, memo); }
if (b) {
var all = {}, stop = edge(R); for (id in b) all[id] = 1; for (id in R) all[id] = 1; for (id in T) all[id] = 1;
for (id in all) {
var K = C.KINDS[kindOf(id)], p = C.split(id), ms = R[id] ? R[id].s : 'null', ts = T[id] ? T[id].s : 'null', bs = b[id] === undefined ? 'null' : b[id], here = ms !== bs, there = ts !== bs; if (!K) continue;
if (K.same && bs !== 'null' && !order) { if (here && R[id] && C.text(K.same(JSON.parse(bs), R[id].d)) === bs) here = false; if (there && T[id] && C.text(K.same(JSON.parse(bs), T[id].d)) === bs) there = false; }
if (K.grow) { if (here && !R[id] && !order) here = false; if (there && !T[id] && !(mark.cut && (!B.cut || B.cut.no !== mark.cut.no))) there = false; if (+p.i <= stop) continue; }
if (!there) continue; if (!here) { res[id] = { d: T[id] ? T[id].d : null, s: ts }; continue; }
if (ms === ts && !(K.sums && mark.dev !== o.device && !order)) continue;
x = C.join(p.k, p.i, bs === 'null' ? C.nothing(p.k) : JSON.parse(bs), R[id] ? R[id].d : null, T[id] ? T[id].d : null, { later: later, both: true }); if (x.other !== undefined) clash++; res[id] = x;
}
} else {
x = C.joinAll(R, T, { later: function () { return later; }, both: true }); clash = x.clashes.length; stop = edge(R);
for (id in x.out) if (!(id.slice(0, 8) === 'answers|' && +id.slice(8) <= stop)) res[id] = x.out[id];
}
if (clash && o.keep) o.keep('before two versions were joined');
for (id in res) { if ((R[id] ? R[id].s : 'null') === res[id].s) continue; out.push({ id: id, k: C.split(id).k, i: C.split(id).i, old: R[id] ? JSON.parse(R[id].s) : null, now: copy(res[id].d) }); }
out.forEach(function (y) { C.apply(S, y.k, y.i, copy(y.now)); });
}
B = { rev: r.rev, no: mark ? mark.no : 'r' + r.rev, log: mark ? mark.log : [], cut: (mark && mark.cut) || (B && B.cut) || null, rec: texts(T) };
w.b = B.no; w.ok = 1; known = true;
if (!store()) return { list: out, wait: Promise.resolve() };
return { list: out, wait: note({ base: [r.rev, JSON.stringify(P)], flight: null }) };
}
function write() {
var S = o.record(), R = (C.clean(S), C.records(S, memo)), f = { no: C.newId().replace(/-/g, '').slice(0, 12), rev: B ? B.rev : 0 }, p = {}, k;
f.log = [f.no].concat(B ? B.log : []).slice(0, LOG); f.cut = strict() ? { no: f.no, at: o.now(), why: String(S.ws.all) } : (B && B.cut) || null;
if (!store()) return Promise.resolve(true);
for (k in S) if (C.LOCAL.indexOf(k) < 0 || k === 'v' || k === 'savedAt' || k === 'activeAt') p[k] = S[k];
p.sync = { rev: f.rev + 1, no: f.no, log: f.log, dev: o.device, cut: f.cut }; f.txt = JSON.stringify(p); f.rec = texts(R); f.of = S; flight = f; weight = f.txt.length;
return note({ flight: [f.rev, f.txt] }).then(fly);
}
function fly() {
var f = flight, data = JSON.parse(f.txt); if (dead) return Promise.reject({ code: 'resting' }); E.calls++;
return (f.rev ? o.table.update(data, f.rev) : o.table.insert(data)).then(function (ok) {
if (!ok) { f.over = true; known = false; return false; }
var S = o.record(), w = S.ws; if (!w) return true; B = { rev: f.rev + 1, no: f.no, log: f.log, cut: f.cut, rec: f.rec || texts(open(data)) }; flight = null; known = true; wrote = o.now(); touched = false;
w.b = f.no; w.ok = 1; if (w.all && f.cut && f.cut.no === f.no && f.of === S) delete w.all; if (!store()) return true;
return note({ base: [B.rev, f.txt], flight: null }).then(function () { return true; });
});
}
function turn(round) {
var held = false; if (stopped) return Promise.resolve();
return (flight && !flight.over ? fly() : Promise.resolve(true)).then(function () {
if (row || stopped) return row; var b = base(), d; if (flight) { ask = false; E.calls++; return o.table.read(); }
if (b && known && !ask) { d = differs(C.records(o.record(), memo), b.rec); E.open = d; return d > 1 || (d && (flush || o.now() - wrote > LAZY)) ? 'write' : 'same'; }
ask = false; E.calls++;
return o.table.head().then(function (h) { if (!h) return null; if (b && h.rev === b.rev) { known = true; return 'again'; } E.calls++; return o.table.read(); });
}).then(function (r) {
if (stopped || r === 'same') return; if (r === 'again') return turn(round); if (r === 'write') return write().then(function (ok) { if (!ok) return next(round); });
if (!r) { if (ws().ok) { E.stop('account-empty'); return; } B = null; flight = null; return write().then(function (ok) { if (!ok) return next(round); }); }
if (!joining && o.busy && o.busy()) { row = r; held = true; return; }
row = null; var j = join(r); return j.wait.then(function () {
if (j.list.length && o.applied) o.applied(j.list); if (E.full) return;
var R = C.records(o.record(), memo); if (strict() && !differs(R, B.rec)) delete o.record().ws.all;
if (differs(R, B.rec) < 2) { echoes = 0; return; }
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
E.kick = function (ms) { var at = o.now() + (ms || 0); if (stopped || (timer && due <= at)) return; clearTimeout(timer); due = at; timer = setTimeout(function () { timer = null; cycle(); }, ms || 0); };
E.saved = function () { touched = true; if (E.state === 'waiting') return; E.kick(o.delay !== undefined ? o.delay : Math.max(5000, wrote + Math.min(300000, Math.max(15000, weight / 5)) - o.now())); };
E.leave = function () { if (stopped || row) return; flush = true; cycle(); };
E.look = function () { ask = true; if (!stopped) { wait = 0; E.kick(0); } };
E.now = function () { ask = true; flush = true; wait = 0; return cycle().then(function (x) { return !stopped && ask && E.state !== 'waiting' ? cycle() : x; }); };
E.stop = function (why) { stopped = true; clearTimeout(timer); timer = null; if (release) { release(); release = null; } set('stopped', why); };
E.rest = function () { if (stopped) return Promise.resolve(); stopped = true; clearTimeout(timer); timer = null; return (running || Promise.resolve()).then(function () { E.stop('resting'); }); };
function taken() { dead = true; release = null; if (!stopped) E.stop('resting'); }
E.waiting = function () { var R = C.records(o.record(), memo), b = base(), n = 0, id; if (!b) return size(R); for (id in R) if (R[id].s !== b.rec[id]) { var one = {}, t = {}; one[id] = R[id]; if (b.rec[id] !== undefined) t[id] = b.rec[id]; if (differs(one, t)) n++; } for (id in b.rec) if (!R[id] && !(C.KINDS[kindOf(id)] || {}).grow) n++; return n; };
E.linked = function () { return !!o.record().ws; };
E.answer = function () { return E.now(); };
function begin(g) {
return (o.lock ? o.lock(g, taken) : Promise.resolve(null)).then(function (free) {
release = free; if (stopped) { if (free) free(); release = null; return 'resting'; } if (o.again) o.again(); var w = o.record().ws;
if (!w || w.g !== g) { if (free) free(); release = null; if (!w) { set('new'); stopped = true; return 'new'; } return E.start(E.uid); }
return o.base.load(g).catch(function () { return null; }).then(function (x) { if (stopped) return 'resting'; load(x); return cycle().then(function () { return 'open'; }); });
});
}
E.start = function (uid) {
var w = o.record().ws; E.uid = uid; if (!w || w.u !== uid || !w.one) { set('new'); return Promise.resolve('new'); } stopped = false; ask = true; return begin(w.g);
};
E.compare = function () {
return o.table.read().then(function (r) {
var R = C.records(J.normalize(copy(o.record()))), T = r ? open(r.data) : {}, id, none = blank(R), n = 0, j; for (id in T) if (!C.BLANK[T[id].k]) n++;
j = C.joinAll(R, T, { later: function () { return none ? 't' : 'm'; }, both: true }); return { blank: none, mine: size(R), theirs: size(T), used: n, sum: j.sum, clashes: j.clashes, empty: !r };
});
};
E.connect = function (step) {
var tell = step || function () {}, S = o.record(), was = texts(C.records(S));
tell('copy'); S.ws = { u: E.uid, g: C.newId(), n: 1, one: 1 }; stopped = false; ask = joining = true; tell('join');
return begin(S.ws.g).then(function (how) {
joining = false; if (how === 'resting') throw { code: 'resting' }; if (E.state !== 'synced' && E.state !== 'held') throw { code: E.why || E.state }; tell('test'); return o.table.read();
}).then(function (r) {
var T = r ? open(r.data) : {}, c = {}, bad = 0; C.COLLECTIONS.forEach(function (x) { c[x[0]] = { read: 0, present: 0, identical: 0 }; });
for (var id in was) { var p = C.split(id), a = c[C.KINDS[p.k].c]; a.read++; if (T[id]) { a.present++; if (T[id].s === was[id]) a.identical++; } else if (!/^(imported|answers)$/.test(p.k)) bad++; }
return { state: bad ? 'merged' : 'verified', counts: c };
}).catch(function (e) { joining = false; throw e; });
};
E.part = function () { var S = o.record(), g = S.ws && S.ws.g; E.stop('parted'); delete S.ws; o.store(); return g ? o.base.drop(g) : Promise.resolve(); };
E.knows = function () { return { rev: B && B.rev, no: B && B.no, b: ws().b, flight: flight && flight.no, base: !!base(), log: B && B.log, cut: B && B.cut }; };
return E;
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, A = J.accounts, C = J.cloud, CFG = J.cloudConfig, X = J.cloudAuth = { info: null, engine: null }, NEW = 'ctrl-jrf-auth:new', FLOW = 'ctrl-jrf-auth-flow', INVITE = 'ctrl-jrf-invite', DEVICE = 'ctrl-jrf-device';
var PLAIN = !!CFG.table, sb = null, sbKey = '', own = false, live = false, channel = null, post = null, typed = null, typedAt = 0, drawn = 0, used = 0, looked = 0, retry = null, starting = null, resting = false, urgent = false;
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
function keyOf(id) { return 'ctrl-jrf-auth:' + id; }
function here() { return location.origin + location.pathname; }
function fault(code) { var e = new Error(code); e.code = code; return e; }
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
function read(e, status) {
if (e && e.code && SAY[e.code] && !e.status) return e; var m = String(e && e.message || e || ''); status = status || (e && e.status) || 0;
if (/^[a-z]+(-[a-z]+)+$/.test(m)) return fault(m); if (e && e.name === 'AuthRetryableFetchError' || /Failed to fetch|NetworkError|Load failed|fetch failed|timed? ?out/i.test(m) || (e && !status && /TypeError|AbortError/.test(String(e.name) + m))) return fault('network');
if (/^(42P01|PGRST205)$/.test(e && e.code || '')) return fault('no-table'); if ((e && e.code) === '42501') return fault('refused');
if (/provider is not enabled/i.test(m)) return fault('provider_disabled'); if (status === 429) return fault((e && e.code) || 'over_request_rate_limit'); if (status >= 500) return fault('busy'); if (status === 401 || /JWT|jwt expired/i.test(m) && status === 403) return fault('signed-out');
if (/refresh_token|session_not_found|session_expired|user_not_found/.test(e && e.code || '')) return fault('signed-out'); var o = fault((e && e.code) || 'unknown'); o.message = m; return o;
}
function done(r) { if (r && r.error) throw read(r.error); return r && r.data; }
function client(key, link) {
return J.createClient(CFG.url, CFG.key, {
auth: { storageKey: key, storage: window.localStorage, persistSession: !link, autoRefreshToken: !link, detectSessionInUrl: false, flowType: link ? 'implicit' : 'pkce' },
global: { fetch: function (u, o) { o = Object.assign({}, o); if (document.visibilityState === 'hidden' && typeof o.body === 'string' && o.body.length < 60000) o.keepalive = true; return fetch(u, o); } }
});
}
function byLink() { return client(NEW + '-link', true); }
function use(key) { if (sb) { try { sb.auth.stopAutoRefresh(); sb.removeAllChannels(); } catch (e) {} } channel = null; live = false; sb = client(key); sbKey = key; return sb; }
function deviceId() { var d = ls(DEVICE); if (!d) { d = C.newId(); ls(DEVICE, d); } return d; }
X.deviceId = deviceId;
function platform() { var a = navigator.userAgent || ''; return /iPhone/.test(a) ? 'iPhone' : /iPad|Macintosh.*Mobile/.test(a) || (/Macintosh/.test(a) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(a) ? (/Mobile/.test(a) ? 'Android phone' : 'Android tablet') : /Windows/.test(a) ? 'Windows' : /CrOS/.test(a) ? 'Chromebook' : /Mac/.test(a) ? 'Mac' : /Linux/.test(a) ? 'Linux' : 'Unknown system'; }
function browser() { var a = navigator.userAgent || ''; return /Edg/.test(a) ? 'Edge' : /OPR|Opera/.test(a) ? 'Opera' : /SamsungBrowser/.test(a) ? 'Samsung Internet' : /Firefox|FxiOS/.test(a) ? 'Firefox' : /CriOS|Chrome|Chromium/.test(a) ? 'Chrome' : /Safari/.test(a) ? 'Safari' : 'Browser'; }
function raw(name, args) { return sb.rpc(name, args).then(function (r) { if (r.error) throw read(r.error, r.status); return r.data; }, function (e) { throw read(e); }); }
var again = null;
function renewed(call) {
if (!sb) return Promise.reject(fault('signed-out'));
return call().catch(function (e) {
if (e.code !== 'signed-out') throw e;
again = again || sb.auth.refreshSession().then(function (r) { again = null; if (r.error || !r.data.session) throw read(r.error || fault('signed-out')); }, function (x) { again = null; throw read(x); });
return again.then(call);
});
}
function rpc(name, args) { args = Object.assign({ p_device: deviceId() }, args); return renewed(function () { return raw(name, args); }); }
X.rpc = rpc;
X.platform = function () { if (PLAIN) return Promise.resolve({ registration: 'open' }); if (!sb) use(NEW); return raw('platform_info', {}); };
function ask(make) {
return renewed(function () {
var late, over = new Promise(function (ok, no) { late = setTimeout(function () { no(fault('network')); }, 60000); });
return Promise.race([make(), over]).then(function (r) { clearTimeout(late); if (r.error) throw read(r.error, r.status); return r.data; }, function (e) { clearTimeout(late); throw read(e); });
});
}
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
function busy() { var s = J.session; if (urgent) return false; return !!document.querySelector('.scrim') || !!(typed && document.contains(typed) && document.activeElement === typed && Date.now() - typedAt < 10000) || !!(s && s.ids && !s.done && screen() === 'quiz'); }
document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('textarea, input') && !/^(checkbox|radio|range|button)$/.test(e.target.type)) { typed = e.target; typedAt = Date.now(); } }, true);
document.addEventListener('focusout', function () { typed = null; }, true);
['pointerdown', 'keydown'].forEach(function (t) { document.addEventListener(t, function (e) { if (e.target.closest && e.target.closest('main')) used = Date.now(); }, true); });
J.on('route', function () { drawn = Date.now(); });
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
function aside(why, txt) { J.keepCopy(why, txt); }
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
function listen(uid) {
if (PLAIN || channel || !sb.channel) return;
channel = sb.channel('account-' + uid).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'sync_metadata', filter: 'user_id=eq.' + uid }, function (m) { if (!m.new || m.new.changed_by !== deviceId()) look(); }).subscribe(function (s) { live = s === 'SUBSCRIBED'; });
}
function open(invite) {
if (PLAIN) return sb.auth.getSession().then(function (r) {
var u = r.data && r.data.session && r.data.session.user; if (!u) throw r.error ? read(r.error) : fault('signed-out');
X.info = { user: u.id, email: u.email || '', name: String((u.user_metadata || {}).display_name || '').trim(), role: 'reader', status: 'active' }; return X.info;
});
return rpc('open_session', { p_name: browser() + ' on ' + platform(), p_platform: platform(), p_invite: invite || null }).then(function (i) { X.info = i; return i; });
}
X.start = function () {
var a = A.active(); if (starting) return starting; if (!a || !a.cloud) return Promise.resolve(null);
if (document.visibilityState === 'hidden') { resting = true; J.cloudSet('resting'); return Promise.resolve(null); }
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
function begin() {
J.cloudSet(PLAIN ? 'working' : 'fresh'); var E = X.engine; if (PLAIN) return first(E);
return E.compare().then(function (x) { X.look = x; if (x.blank) return X.connect().then(function () { if (x.used) U.toast('Your record has been loaded from the account'); }); if (screen() === 'workspace') { if (location.hash === '#workspace-move') U.route(); else U.go('workspace-move'); } else U.toast(h('span', null, 'The record in this browser is not in your account yet. ', h('a', { href: '#workspace-move', style: { color: 'inherit', pointerEvents: 'auto' } }, 'Look at it')), 9000); }).catch(function (e) { e = read(e); J.cloudSet('waiting', e.code); reopen(60000); });
}
function first(E) {
return E.compare().then(function (x) {
X.look = x; return X.connect().then(function () {
U.toast(x.blank ? (x.used ? 'Your record has been loaded from the account' : 'This browser is connected with your account') : x.empty ? 'Your record is now stored in your account' : 'The record of this browser and the one in your account have been joined', 7000);
});
}).catch(function (e) { e = read(e); if (e.code === 'resting') return; J.cloudSet('waiting', e.code); reopen(60000); });
}
X.anew = function () { return (X.engine ? X.engine.part() : Promise.resolve()).then(function () { return X.start(); }); };
function settle() { urgent = true; return X.now().then(function (E) { urgent = false; if (E.state !== 'synced') throw fault(E.why || E.state); return E; }, function (e) { urgent = false; throw e; }); }
function other() {
var o = J.otherRecord(), R, W = J.workspace() === 'student' ? 'personal' : 'student'; if (!PLAIN || !o) return Promise.resolve(true); R = C.records(o); if (!X.used(o)) return Promise.resolve(true);
return ask(function () { return sb.from(CFG.table).select('payload').eq('user_id', X.info.user).eq('workspace', W).maybeSingle(); }).then(function (d) { var T = d ? C.records(J.normalize(d.payload)) : {}; return Object.keys(R).every(function (id) { return (T[id] && T[id].s === R[id].s) || /^(view|prefs|studio)\|/.test(id); }); });
}
X.clear = function () {
var a = A.active();
return settle().then(function () { X.engine.stop('moved'); return ask(function () { return sb.from(CFG.table).delete().eq('user_id', X.info.user); }); }).then(function () { return X.engine.part(); }).then(function () { return sb.auth.signOut({ scope: 'local' }).catch(function () {}); }).then(function () {
ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); if (post) post.postMessage('signed-out'); history.replaceState(null, '', location.pathname + '#account'); location.reload();
});
};
X.others = function () { return sb.auth.signOut({ scope: 'others' }).then(done, function (e) { throw read(e); }); };
X.now = function () { return (resting || !X.engine ? X.start() : Promise.resolve()).then(function () { if (!X.engine) throw fault(J.cloudState.why || 'network'); return X.engine.now(); }); };
X.connect = function (step) {
var E = X.engine; if (!PLAIN || X.used(J.S())) J.keepCopy('before it was connected with the account'); J.cloudSet('working');
return E.connect(step).then(function (r) { var a = A.active(), n = J.S().profile.name; if (n && a && a.name !== n) A.note(a.id, { name: n }); X.moved = r; J.cloudSet(E.state, E.why, { at: E.at }); weekly(); return r; }, function (e) { e = read(e); J.cloudSet(E.linked() ? E.state : 'fresh', e.code); throw e; });
};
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
X.invite = function (v) { if (v === undefined) return ls(INVITE) || ''; v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); ls(INVITE, v ? v.replace(/(.{4})(?=.)/g, '$1-') : null); return ls(INVITE) || ''; };
X.used = function (S) { return Object.keys(C.records(S)).some(function (id) { return !/^(prefs|profile|studio|view|other|totals|plan|milestones|set)\|/.test(id); }); };
function give(id, info, to) {
var s = ls(NEW); try { sb.auth.stopAutoRefresh(); } catch (e) {} ls(keyOf(id), s); [NEW, NEW + '-code-verifier', NEW + '-user', INVITE, FLOW].forEach(function (k) { ls(k, null); });
A.note(id, { cloud: info.user, mail: info.email, role: info.role, out: null }); if (A.active() && A.active().id !== id || !A.active() || A.needsLogin()) A.open(id); J.save(true);
history.replaceState(null, '', location.pathname + '#' + (to || 'workspace')); location.reload(); return { state: 'go' };
}
X.enter = function () {
return open(X.invite()).then(function (i) {
if (i.status === 'pending' || i.status === 'paused') return { state: i.status, info: i }; ls(INVITE, null);
var have = A.connected(i.user), a = A.active(), name = i.name || String(i.email || '').split('@')[0];
if (have) return give(have.id, i, 'workspace');
if (a && a.cloud) return give(A.create(name, '').acc.id, i);
if (X.used(J.S())) return !PLAIN ? { state: 'choose', info: i } : table().head().then(function (r) { return r ? { state: 'choose', info: i } : X.keep(i); });
if (!a) a = A.create(name, '').acc; return give(a.id, i);
});
};
X.keep = function (info) { var a = A.active() || A.create(info.name || J.S().profile.name || 'Me', '').acc; return give(a.id, info, PLAIN ? 'workspace' : 'workspace-move'); };
X.separate = function (info) { if (!A.active()) A.create(J.S().profile.name || 'Earlier record', ''); return give(A.create(info.name || String(info.email || '').split('@')[0], '').acc.id, info); };
X.signIn = function (mail, pass) { use(NEW); return sb.auth.signInWithPassword({ email: mail.trim(), password: pass }).then(done, function (e) { throw read(e); }).then(X.enter); };
X.google = function () { use(NEW); ls(FLOW, JSON.stringify({ kind: 'google', at: Date.now() })); return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: here(), queryParams: { prompt: 'select_account' } } }).then(done, function (e) { throw read(e); }); };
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
X.waiting = function () { if (!ls(NEW)) return Promise.resolve(null); if (!sb || X.engine) use(NEW); return sb.auth.getSession().then(function (r) { if (!r.data || !r.data.session) { if (!r.error) ls(NEW, null); return null; } return X.enter(); }); };
X.giveUp = function () { var c = sb; if (c && ls(NEW) && !PLAIN) raw('close_session', { p_device: deviceId() }).catch(function () {}); [NEW, NEW + '-code-verifier', NEW + '-user', FLOW].forEach(function (k) { ls(k, null); }); return c ? c.auth.signOut({ scope: 'local' }).catch(function () {}) : Promise.resolve(); };
X.adopt = function () {
var K = J.gate.OLD, s = ls(K), a = A.active(), u = null; [K, K + '-code-verifier', K + '-user'].forEach(function (k) { ls(k, null); }); if (!s) return;
try { u = JSON.parse(s).user; } catch (e) {} if (!u || !u.id || (a && a.cloud) || ls(NEW)) return;
if (a && A.list().length === 1) { ls(keyOf(a.id), s); A.note(a.id, { cloud: u.id, mail: u.email || '', out: null }); J.cloudSet('opening'); } else ls(NEW, s);
};
X.resume = function () { return X.waiting().then(function (r) { if (r && r.state === 'choose') U.toast(h('span', null, 'Your account is open. ', h('a', { href: '#sign-in', style: { color: 'inherit', pointerEvents: 'auto' } }, 'Decide about the record in this browser')), 9000); }, function () {}); };
X.apart = function () {
var a = A.active(), i = X.info, s = ls(keyOf(a.id)); if (X.engine) X.engine.stop('moved'); try { sb.auth.stopAutoRefresh(); } catch (e) {}
ls(NEW, s); ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); return give(A.create(i.name || String(i.email || '').split('@')[0], '').acc.id, i);
};
X.undoMove = function (batch) {
var a = A.active(), n = -1; J.copies().forEach(function (c, i) { if (n < 0 && /^before it was connected/.test(c.why)) n = i; });
return X.now().then(function () { return rpc('undo_move', { p_batch: batch }); }).then(function () { return X.engine.part(); }).then(function () {
if (n >= 0) J.restoreCopy(n); return rpc('close_session').catch(function () {}).then(function () { return sb.auth.signOut({ scope: 'local' }); }).catch(function () {});
}).then(function () { ls(keyOf(a.id), null); A.note(a.id, { cloud: null, mail: null, role: null, out: null }); history.replaceState(null, '', location.pathname + '#account'); location.reload(); });
};
X.returned = function (back, on, box) {
use(NEW); var job;
if (back.error !== undefined) job = Promise.reject(fault(back.code || (/denied|cancel/i.test(back.error) ? 'access_denied' : 'otp_expired')));
else if (back.code) job = sb.auth.exchangeCodeForSession(back.code).then(done);
else if (back.access) job = sb.auth.setSession({ access_token: back.access, refresh_token: back.refresh }).then(done);
else job = sb.auth.verifyOtp({ token_hash: back.hash, type: back.type }).then(done);
return job.then(function () { if (back.type === 'recovery') { J.VC.newPassword(box, function () { X.after(box, on); }); return; } return X.after(box, on); }, function (e) { J.VC.alone(box, on, read(e)); });
};
X.after = function (box, on) { return X.enter().then(function (r) { if (r.state !== 'go') J.VC.alone(box, on, null, r); }, function (e) { J.VC.alone(box, on, read(e)); }); };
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
X.between = function (fn) { return X.now().then(function (E) { if (E.state !== 'synced') throw fault(E.why || E.state); return fn(); }).then(function (r) { return X.engine.now().then(function () { return r; }); }); };
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, A = J.accounts, C = J.cloud, X = J.cloudAuth, V = (J.VC = {}), AREA = (V.AREA = {}), KEYS = (V.KEYS = C.COLLECTIONS.map(function (c) { AREA[c[0]] = c[1]; return c[0]; })), PLAIN = J.cloudPlain(), count = 0;
function two(n) { return ('0' + n).slice(-2); }
function day(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
function when(t) {
if (!t) return ''; var d = new Date(t), n = J.date.num() - J.date.num(day(d));
return (n === 0 ? 'today' : n === 1 ? 'yesterday' : U.date(d, { y: 1 })) + ' at ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
}
function on(t) { return t ? U.date(new Date(t), { y: 1 }) : ''; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function say(e, out) { var t = X.say(e); if (out) out.textContent = t; else U.toast(t, 7000); }
function run(b, fn, out) {
if (b.disabled) return Promise.resolve(); b.disabled = true; b.setAttribute('aria-busy', 'true'); if (out) out.textContent = '';
function free() { b.disabled = false; b.removeAttribute('aria-busy'); }
return Promise.resolve().then(fn).then(function (r) { free(); return r; }, function (e) { free(); say(e, out); });
}
function button(label, fn, cls) { var b = h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: function () { run(b, fn); } }, label); return b; }
function load(box, get, draw) {
function again() { load(box, get, draw); } if (!box.firstChild) box.appendChild(U.loading());
Promise.resolve().then(get).then(function (r) { if (!document.contains(box)) return; box.innerHTML = ''; draw(r, again); }, function (e) {
if (!document.contains(box)) return; box.innerHTML = ''; box.appendChild(U.notice('warn', X.say(e), h('button', { class: 'btn small', type: 'button', style: { justifySelf: 'start' }, onclick: function () { box.innerHTML = ''; again(); } }, 'Try again')));
});
return box;
}
function filled(head, rows) { var use = head.map(function (_, i) { return !i || i === head.length - 1 || rows.some(function (r) { return r[i]; }); }), only = function (r) { return r.filter(function (_, i) { return use[i]; }); }; return [only(head), rows.map(only)]; }
function counts(c) { return KEYS.filter(function (k) { return (c || {})[k]; }).map(function (k) { return AREA[k] + ' ' + U.num(c[k]); }).join(', ') || 'Empty'; }
function size(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
function field(label, input, hint) { input.id = input.id || 'fd-' + (++count); return h('div', { class: 'field' }, h('label', { for: input.id }, label, hint ? h('span', { class: 'hint' }, ' ' + hint) : null), input.wrap || input); }
function text(type, auto, more) { return h('input', Object.assign({ class: 'input', type: type, autocomplete: auto }, more)); }
function mailField(v, auto) { return text('email', auto || 'username', { inputmode: 'email', autocapitalize: 'off', spellcheck: 'false', required: true, value: v || '' }); }
function passField(auto) {
var i = text('password', auto, { required: true }), b = h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'Show the password', 'aria-pressed': 'false', onclick: function () { var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.innerHTML = ''; b.appendChild(U.icon(show ? 'eyeoff' : 'eye', 20)); i.focus(); } }, U.icon('eye', 20));
i.wrap = h('div', { class: 'pass' }, i, b); return i;
}
function form(o) {
var err = h('p', { class: 'small bad-text', role: 'alert' }), b = h('button', { class: 'btn primary ' + (o.big === false ? '' : 'big'), type: 'submit', style: o.big === false ? { justifySelf: 'start' } : null }, o.verb);
return h('form', { class: 'stack', novalidate: true, onsubmit: function (e) {
e.preventDefault(); if (b.disabled) return; err.textContent = ''; var bad = o.check && o.check(); if (bad) { err.textContent = bad[1]; bad[0].focus(); return; }
b.disabled = true; b.textContent = o.doing || o.verb; function free() { b.disabled = false; b.textContent = o.verb; }
Promise.resolve().then(o.run).then(function (r) { if (r !== 'leaving') free(); }, function (x) { free(); err.textContent = X.say(x); });
} }, o.rows, err, b);
}
function link(label, fn) { return h('button', { type: 'button', class: 'linkish', onclick: fn }, label); }
function wrong(m) { return !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim()); }
function figures(S) {
var l = Object.keys(S.topics || {}).filter(function (k) { return S.topics[k].st >= 2; }).length, q = 0, n = Object.keys(S.notes || {}).filter(function (k) { return S.notes[k]; }).length + (S.dump || []).length; for (var d in S.log || {}) q += S.log[d].q || 0;
return U.list([l ? U.n(l, 'topic') + ' studied' : '', q ? U.n(q, 'question') + ' answered' : '', n ? U.n(n, 'note') : '', (S.mocks || []).length ? U.n(S.mocks.length, 'paper') + ' taken' : ''].filter(Boolean)) || 'a few entries';
}
V.kit = { when: when, on: on, cap: cap, say: say, run: run, button: button, load: load, counts: counts, size: size, field: field, text: text, form: form, link: link, wrong: wrong };
var watched = [], shown = '', moving = null, failed = '';
function watch(el, fn) { watched.push([el, fn]); fn(); return el; }
function group() { var s = J.cloudState; return /^(opening|fresh|signed-out|stopped)$/.test(s.state) ? s.state + s.why : X.info ? 'open' : 'waiting'; }
function mine() { return /^#workspace(-|$)/.test(location.hash); }
J.on('cloud', function () { watched = watched.filter(function (w) { return document.contains(w[0]); }); if (mine() && !moving && shown !== group()) { U.route(); return; } watched.forEach(function (w) { w[1](); }); });
var GOOGLE = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
function google(before) { var out = h('p', { class: 'small bad-text', role: 'alert' }), b = h('button', { type: 'button', class: 'btn big', onclick: function () { b.disabled = true; out.textContent = ''; Promise.resolve().then(before).then(X.google).catch(function (e) { b.disabled = false; say(e, out); }); } }, h('span', { html: GOOGLE, style: { display: 'inline-flex' } }), 'Continue with Google'); return [b, out]; }
function head(line) { return [h('h1', { class: 'sign-name' }, U.brand()), h('p', { class: 'muted' }, line)]; }
var CARD = {
'sign-in': function (o, go, after) {
var m = mailField(o.mail), p = passField('current-password');
return [head('Your academic workspace, everywhere.'), o.note ? U.notice('warn', o.note) : null, h('h2', null, 'Continue with Email'),
form({ rows: [field('Email address', m), field('Password', p)], verb: 'Sign in', doing: 'Signing in', check: function () { return wrong(m) ? [m, 'Enter the address of your account.'] : !p.value ? [p, 'Enter your password.'] : null; }, run: function () { return X.signIn(m.value, p.value).then(after); } }),
PLAIN ? null : [h('div', { class: 'or' }, 'or'), google()], h('div', { class: 'row between' }, link('Forgot password?', function () { o.mail = m.value; go('reset'); }), link('Create account', function () { o.mail = m.value; go('register'); })), o.back ? h('button', { type: 'button', class: 'btn ghost', onclick: o.back }, 'Back') : null];
},
register: function (o, go, after) {
var n = text('text', 'name', { maxlength: '80' }), m = mailField(o.mail, 'email'), p = passField('new-password'), c = text('text', 'off', { value: X.invite(), placeholder: 'XXXX-XXXX-XXXX', autocapitalize: 'characters', spellcheck: 'false' }), way = 'approval', rule = h('p', { class: 'small muted' }), code = field('Invitation code', c, 'if you have received one');
function ways(w) { way = w; code.hidden = w === 'open'; rule.textContent = w === 'invitation' ? 'New accounts are opened by invitation. Enter the code you have received, or use the address to which it was sent.' : w === 'open' ? '' : 'The owner of the platform approves new accounts. With an invitation the account opens at once.'; }
if (PLAIN) { ways('open'); c.value = ''; } else { ways(way); X.platform().then(function (i) { ways(i.registration); }, function () {}); }
return [head('Your academic workspace, everywhere.'), h('h2', null, 'Create account'),
form({ rows: [field('Name', n), field('Email address', m), field('Password', p, 'at least eight characters'), code, rule], verb: 'Create account', doing: 'Creating the account',
check: function () { return !n.value.trim() ? [n, 'Enter your name.'] : wrong(m) ? [m, 'Enter an address that you can open. A message is sent to it.'] : p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; },
run: function () { X.invite(c.value); return X.register(n.value, m.value, p.value).then(function (r) { if (r.state === 'sent' || r.state === 'known') { o.mail = m.value.trim(); go(r.state); return; } return after(r); }); } }),
PLAIN ? null : [h('div', { class: 'or' }, 'or'), google(function () { X.invite(c.value); })],
h('p', { class: 'small muted' }, 'The account stores your name, your address and your study record: topics, answers, notes, saved questions, test results and settings. ' + (PLAIN ? 'Other readers cannot open it. Whoever administers the database could technically read it. You can download the record, or remove it from the account, at any time.' : 'The owner of the platform can see your progress and test results, but not the text of your notes. You can download or delete everything at any time.')),
h('div', { class: 'row between' }, h('span', { class: 'small muted' }, 'Already registered?'), link('Sign in', function () { o.mail = m.value; go('sign-in'); }))];
},
sent: function (o, go) {
return [h('h1', null, 'Confirm your address'), h('p', null, 'A message has been sent to ', h('b', null, o.mail), '. Open the link in it, on this device or on another one. The account opens after that.'), h('p', { class: 'small muted' }, 'It can take a few minutes. If nothing arrives, look among the unwanted messages before asking for another one.'),
h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn primary', onclick: function () { go('sign-in'); } }, 'Sign in'), button('Send the message again', function () { return X.resend(o.mail).then(function () { U.toast('Another message is on its way'); }); }))];
},
known: function (o, go) {
return [h('h1', null, 'This address already has an account'), h('p', null, 'There is an account with ', h('b', null, o.mail), PLAIN ? '. Sign in with it, or choose a new password if you have forgotten the old one.' : '. If it was opened with Google, continue with Google. Both ways lead to the same workspace.'),
h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn primary', onclick: function () { go('sign-in'); } }, 'Sign in'), h('button', { type: 'button', class: 'btn', onclick: function () { go('reset'); } }, 'Set a new password'))];
},
reset: function (o, go) {
var m = mailField(o.mail, 'email'), box = h('div', { class: 'stack' });
box.appendChild(form({ rows: [field('Email address', m)], verb: 'Send the link', doing: 'Sending', check: function () { return wrong(m) ? [m, 'Enter the address of your account.'] : null; }, run: function () { return X.forgot(m.value).then(function () { o.mail = m.value.trim(); box.innerHTML = ''; box.appendChild(U.notice('good', 'If there is an account with ' + o.mail + ', a message with a link is on its way. The link opens a page on which you choose the new password.')); }); } }));
return [h('h1', null, 'Set a new password'), h('p', { class: 'muted' }, 'A link is sent to your address. Your record is not affected.'), box, h('div', null, link('Return to the sign-in', function () { o.mail = m.value; go('sign-in'); }))];
},
pending: function (o, go, after, r) {
var c = text('text', 'off', { placeholder: 'XXXX-XXXX-XXXX', autocapitalize: 'characters', spellcheck: 'false' }), bad = r && r.info && r.info.invitation === 'invalid'; if (bad) X.invite('');
return [h('h1', null, 'Waiting for approval'), h('p', null, 'Your address is confirmed. The owner of the platform now has to approve the account. You can go on studying in this browser until then, and bring that record into the account afterwards.'), bad ? U.notice('warn', 'The invitation code is not valid. It may have expired, been used already, or belong to another address.') : null,
form({ rows: [field('Invitation code', c, 'opens the account at once')], verb: 'Use the code', doing: 'Checking', big: false, check: function () { return !c.value.trim() ? [c, 'Enter the code you have received.'] : null; }, run: function () { X.invite(c.value); return X.enter().then(after); } }),
h('div', { class: 'row' }, button('Look again', function () { return X.enter().then(function (x) { if (x.state === 'pending') U.toast('The account has not been approved yet'); return after(x); }); }), h('button', { type: 'button', class: 'btn ghost', onclick: function () { X.giveUp(); go('sign-in'); } }, 'Use another account'))];
},
paused: function (o, go) { return [h('h1', null, 'This account is paused'), h('p', null, 'The owner of the platform has paused the account. Nothing in it has been deleted. Write to the owner if you think this is a mistake.'), h('div', null, h('button', { type: 'button', class: 'btn', onclick: function () { X.giveUp(); go('sign-in'); } }, 'Use another account'))]; },
choose: function (o, go, after, r) {
var S = J.S(), a = A.active(), who = (a && a.name) || S.profile.name || '';
return [h('h1', null, 'A record is already here'), h('p', null, (who ? 'The record of ' + who + ' in this browser' : 'The record in this browser') + ' holds ' + figures(S) + '. What should happen to it?'),
h('div', { class: 'choice2' }, h('button', { type: 'button', class: 'btn primary big', onclick: function () { X.keep(r.info); } }, 'Bring it into my account'), h('p', { class: 'small muted' }, PLAIN ? 'It is joined with the record in your account. Nothing is deleted, neither here nor there, and a copy of the present state is kept in this browser.' : 'You first see a summary of both records. Nothing in this browser is deleted.'),
h('button', { type: 'button', class: 'btn big', onclick: function () { X.separate(r.info); } }, 'Keep it separate'), h('p', { class: 'small muted' }, 'It stays in this browser under its own name, and the account opens beside it. Choose this when the record belongs to somebody else.')),
h('div', null, link('Cancel and sign out', function () { X.giveUp(); go('sign-in'); }))];
}
};
function topline(card) { if (!card.closest('.shell') && !card.querySelector('.sign-name')) card.insertBefore(h('div', { class: 'sign-top' }, U.brand()), card.firstChild); }
V.enter = function (box, mode, o, r) {
o = o || {}; box.innerHTML = '';
function go(m, r2) { if (o.go && CARD[m] && /^(sign-in|register|reset)$/.test(m)) { V.mail = o.mail; o.go(m); } else V.enter(box, m, o, r2); }
function after(x) { if (!x || x.state === 'go') return 'leaving'; V.enter(box, x.state, o, x); return 'leaving'; }
var card = h('div', { class: 'login-card sign-card' }); U.add(card, CARD[mode](o, go, after, r)); box.appendChild(card); topline(card);
var f = card.querySelector('input'); if (f && !('ontouchstart' in window)) { if (f.value) f = card.querySelector('input[type=password]') || f; setTimeout(function () { if (document.contains(f) && !card.contains(document.activeElement)) f.focus(); }, 0); }
};
['sign-in', 'register', 'reset'].forEach(function (mode) {
V[mode] = function (root) {
var a = A.active(), box = h('div', { class: 'login-mid' }); root.classList.add('narrow');
if (a && a.cloud && J.cloudState.state !== 'signed-out' && mode !== 'reset') { root.appendChild(U.empty('You are signed in', 'This browser is connected with the account of ' + (a.mail || a.name) + '.', h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the workspace'), h('a', { class: 'btn', href: '#account' }, 'Use another account')))); return; }
var o = { mail: V.mail || (a && a.mail) || '', go: function (m) { U.go(m); } }; root.appendChild(box); V.mail = '';
if (mode !== 'sign-in' || (a && a.cloud)) { V.enter(box, mode, o); return; }
box.appendChild(U.loading()); X.waiting().then(function (r) { if (!document.contains(box)) return; if (r && r.state === 'go') return; V.enter(box, r ? r.state : mode, o, r); }, function () { if (document.contains(box)) V.enter(box, mode, o); });
};
});
V.alone = function (box, on, e, r) {
box.innerHTML = ''; var mid = h('div', { class: 'login-mid' }); box.appendChild(mid); function leave() { on(); }
var o = { back: leave }; if (r) { V.enter(mid, r.state, o, r); mid.appendChild(h('button', { type: 'button', class: 'btn ghost', onclick: leave }, 'Continue without the account')); return; } o.note = X.say(e); V.enter(mid, 'sign-in', o);
};
V.newPassword = function (box, next) {
box.innerHTML = ''; var p = passField('new-password'), mid = h('div', { class: 'login-mid' }, h('div', { class: 'login-card sign-card' }, h('h1', null, 'Choose a new password'), form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', doing: 'Saving', check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { U.toast('The new password is saved'); next(); return 'leaving'; }); } }))); box.appendChild(mid); topline(mid.firstChild); p.focus();
};
function sync() {
var el = h('section', { class: 'ws-sync', 'aria-label': 'Cloud sync' });
return watch(el, function () {
var s = J.cloudState, E = X.engine, n = s.state === 'waiting' && E && E.linked() ? E.waiting() : 0; el.innerHTML = '';
U.add(el, [J.cloudDot(), h('div', { class: 'ws-sync-t', role: 'status' }, h('b', null, 'Last cloud sync: ' + (s.at ? when(s.at) : 'not yet')), h('span', { class: 'small muted' }, J.cloudWords() + (n ? '. ' + cap(U.n(n, 'entry waits', 'entries wait')) : '') + '.')),
(E ? E.linked() : s.state === 'waiting') ? h('button', { class: 'btn small', type: 'button', disabled: /working|opening/.test(s.state) ? true : null, onclick: function () { X.now().then(function (E) { U.toast(E.state === 'synced' ? 'Everything is stored in the account' : J.cloudWords()); }, function (e) { U.toast(X.say(e)); }); } }, 'Synchronise now') : null]);
});
}
var WHY = { 'too-large': 'is too large', full: 'does not fit, because the account has reached its limit', 'bad-record': 'could not be read by the account' };
function open() {
var el = h('div', { class: 'stack ws-open' });
return watch(el, function () {
var s = J.cloudState, E = X.engine, i = X.info || {}, bad = E ? Object.keys(E.refused) : []; el.innerHTML = '';
if (s.state === 'fresh') el.appendChild(U.notice('warn', 'The record in this browser is not in your account yet.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-move' }, 'Look at it and decide')));
if (s.state === 'ask') el.appendChild(U.notice('bad', h('div', { class: 'stack' }, h('b', null, cap(U.n(E.gone, 'entry is', 'entries are')) + ' missing from this browser'), h('p', null, 'The account still holds them, and nothing is changed there until you answer. Entries disappear like this when data of the browser were cleared.')), h('div', { class: 'row' }, button('Bring them back', function () { return E.answer(false); }, 'primary'), button('I deleted them on purpose', function () { return E.answer(true); }))));
if (s.state === 'full') el.appendChild(U.notice('bad', 'This browser has no room left for the record. Free some space, for example by removing your own books or an account you no longer use here. Your account is not affected.'));
if (s.conflicts) el.appendChild(U.notice('warn', cap(U.n(s.conflicts, 'entry has', 'entries have')) + ' two versions, written on different devices. Both are kept until you decide.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-versions' }, 'Compare the versions')));
if (bad.length) el.appendChild(U.notice('warn', h('div', null, h('p', null, cap(U.n(bad.length, 'entry', 'entries')) + ' could not be stored in the account and ' + (bad.length === 1 ? 'exists' : 'exist') + ' only here:'), h('ul', null, bad.slice(0, 5).map(function (id) { var p = C.split(id); return h('li', null, V.title(p.k, p.i) + ' ' + (WHY[E.refused[id].why] || '') + '.'); })))));
if (i.waiting) el.appendChild(U.notice('', cap(U.n(i.waiting, 'registration waits', 'registrations wait')) + ' for your approval.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-students' }, 'Open the students')));
});
}
function closed(root, why, i) {
if (why === 'account-empty') {
U.add(root, [h('h1', null, 'Your account holds no record'), h('p', null, 'It was removed there, perhaps from another device. The record in this browser is complete: ' + figures(J.S()) + '.'),
h('div', { class: 'row' }, button('Store this record in the account', function () { return X.anew(); }, 'primary'), h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn ghost', type: 'button', onclick: leave }, 'Sign out'))]); return;
}
var own = i && i.leave_own; root.appendChild(h('h1', null, why === 'account-leaving' ? 'This account will be deleted' : why === 'account-paused' ? 'This account is paused' : 'The account is not open'));
root.appendChild(h('p', null, why === 'account-leaving' ? (own ? 'You asked for the deletion. It is carried out on ' : 'The owner of the platform has closed this account. It is deleted on ') + on(i.leave_at) + ', with everything stored in it. Until then the record can be read and downloaded, but nothing new is stored.' : X.say({ code: why })));
root.appendChild(h('p', { class: 'muted' }, 'The record in this browser is still here and can be used without the account.'));
root.appendChild(h('div', { class: 'row' }, why === 'account-leaving' && own ? button('Keep the account', function () { return X.rpc('cancel_deletion').then(function () { return X.start(); }); }, 'primary') : null, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), button('Try again', function () { return X.start(); }), h('button', { class: 'btn ghost', type: 'button', onclick: leave }, 'Sign out')));
}
function file() { J.download(J.BRAND.slug + '-backup-' + J.date.today() + '.json', J.exportData(), 'application/json'); }
function ready(root, draw) {
var a = A.active(), s = J.cloudState, i = X.info; shown = group();
if (!a || !a.cloud) { root.classList.add('narrow'); root.appendChild(U.empty('This record is not connected with an account', 'With an account the same record opens on every device' + (PLAIN ? '' : ' and is backed up') + '. What is stored in this browser stays as it is until you decide.', h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#sign-in' }, 'Sign in'), h('a', { class: 'btn', href: '#register' }, 'Create account')))); return; }
if (s.state === 'signed-out') { root.classList.add('narrow'); var box = h('div', { class: 'login-mid' }); root.appendChild(box); V.enter(box, 'sign-in', { mail: a.mail, note: X.say({ code: s.why || 'signed-out' }) }); return; }
if (s.state === 'stopped') { root.classList.add('narrow'); closed(root, s.why, i); return; }
if (s.state === 'off') { root.appendChild(U.loading()); X.start(); return; }
if (s.state === 'opening') { root.appendChild(U.loading()); return; }
if (!i) { root.appendChild(U.pageHead('Your workspace')); root.appendChild(sync()); root.appendChild(U.notice('warn', 'The account cannot be reached at present. The record in this browser is complete and can be used as usual; what you change is sent as soon as the connection returns.')); return; }
draw(i);
}
V.ready = ready; V.sync = sync; V.notices = open;
function back(label) { return h('p', null, h('a', { href: '#workspace' }, label || 'Return to the dashboard')); }
V.workspace = function (root) {
if (PLAIN) { simple(root); return; }
ready(root, function (i) {
var owner = i.role === 'owner', S = J.S(), grid = h('div', { class: 'ws-grid' }), skins = { auto: 'follows the device', light: 'Harbor', dark: 'Night', meadow: 'Meadow', sepia: 'Archive', contrast: 'High contrast' };
root.appendChild(U.pageHead(owner ? 'Owner dashboard' : 'Your workspace', owner ? 'Your own study record, the accounts of your students, and the protection of both.' : 'The same record on every device you sign in to: topics, answers, notes, saved questions, tests and settings.'));
root.appendChild(sync()); root.appendChild(open());
function card(ic, title, line, href, now, get) { var f = h('span', { class: 'ws-fig' }, now || '…'); grid.appendChild(h('a', { class: 'ws-card', href: '#' + href }, h('span', { class: 'ws-ic' }, U.icon(ic, 26)), h('span', { class: 'ws-t' }, h('b', null, title), h('span', { class: 'muted' }, line), f))); if (get) get().then(function (t) { f.textContent = t; }, function () { f.textContent = 'Not available without a connection'; }); }
card('vault', 'Cloud Backup', 'Back up, compare and restore', 'workspace-backup', i.snapshot_at ? 'Last backup ' + when(i.snapshot_at) : 'No backup yet', function () { return X.rpc('list_snapshots').then(function (l) { return l.length ? 'Last backup ' + when(l[0].at) + ', ' + U.num(l.length) + ' kept' : 'No backup yet'; }); });
if (owner) card('portrait', 'Students', 'Accounts and records', 'workspace-students', '', function () { return X.rpc('owner_overview').then(function (o) { var a = o.accounts || {}; return U.n(a.active || 0, 'active account') + (a.pending ? ', ' + a.pending + ' waiting' : '') + (o.invitations ? ', ' + U.n(o.invitations, 'open invitation') : ''); }).then(cap); });
card('book', 'My Workspace', 'Personal JRF study', 'today', cap(U.n(J.learnedCount(), 'topic')) + ' studied, ' + U.n(J.totalQ(), 'answer'));
card('repeat', 'Device Sync', 'Sync status and devices', 'workspace-devices', '', function () { return X.rpc('list_devices').then(function (l) { return cap(U.n(l.filter(live).length, 'device')) + ' signed in'; }); });
card('sliders', 'Preferences', 'One-time customisation', 'tweaks', 'Theme ' + (skins[S.prefs.skin] || S.prefs.skin) + ', text ' + S.prefs.size + ' px');
card('clock', 'Activity History', 'Changes and restoration', 'workspace-activity', '', function () { return X.rpc('list_activity', { p_limit: 1 }).then(function (l) { return l.length ? said(l[0]) + ', ' + when(l[0].at) : 'Nothing recorded yet'; }); });
root.appendChild(grid);
root.appendChild(h('p', { class: 'muted' }, 'Signed in as ', h('b', null, i.email), i.student_no ? ', student number ' + i.student_no : '', i.cohort ? ', ' + i.cohort : '', '. ', h('a', { href: '#workspace-profile' }, 'Name, password, signing out and deletion'), '.'));
});
};
function simple(root) {
ready(root, function (i) {
var S = J.S(), n = Object.keys(S.notes || {}).filter(function (k) { return S.notes[k]; }).length + (S.dump || []).length, lost = J.lostNotice();
root.classList.add('narrow'); root.appendChild(U.pageHead('Your workspace', 'The same record on every device you sign in to: topics, answers, notes, saved questions, tests and settings.'));
root.appendChild(sync()); root.appendChild(open()); if (lost) root.appendChild(lost);
root.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(J.totalQ()), 'questions answered'), U.stat(J.learnedCount(), 'topics studied'), U.stat(n, n === 1 ? 'note' : 'notes')));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Continue on another device'), h('ol', null, h('li', null, 'Open ', h('b', null, J.BRAND.links.site.replace(/^https?:\/\/|\/$/g, '')), ' on the other device.'), h('li', null, 'Choose Sign in, and enter ', h('b', null, i.email), ' with your password.'), h('li', null, 'Your record opens there. From then on a change made on one device appears on the other within a few minutes, or at once with the button Synchronise now.')),
h('p', { class: 'small muted' }, 'Work without a connection is kept in the browser and sent later. When the same note was changed on two devices, both texts stay in it.')));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Safety and settings'), h('p', { class: 'muted' }, ['The account holds the newest state of the record. Earlier copies are kept in each browser and listed under ', h('a', { href: '#tweaks' }, 'Settings'), '. For a copy that depends on nobody, download the record as a file now and then.']),
h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('a', { class: 'btn ghost', href: '#workspace-profile' }, 'Password, signing out and removal'))));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'A second record'), h('p', { class: 'muted' }, 'Beside your own record the account can hold another one, for example to go through the platform as a student would. Each has its own progress, notes and settings.'),
U.seg([['personal', 'My own record'], ['student', 'The second record']], J.workspace(), function (v) { if (J.switchWorkspace(v)) location.reload(); }, 'Record in use')));
});
}
var STEPS = [['copy', 'The record of this browser is set aside in the account'], ['join', 'Both records are joined'], ['send', 'The result is stored in the account'], ['test', 'A backup is made, read back and compared']];
function progress(root) {
var ol = h('ol', { class: 'ws-steps', role: 'status' }); root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Moving the record'), ol, h('p', { class: 'muted' }, 'Please keep this page open.')));
watch(ol, function () { if (!moving) return; var at = STEPS.findIndex(function (s) { return s[0] === moving.at; }); ol.innerHTML = ''; STEPS.forEach(function (s, i) { ol.appendChild(h('li', { class: i < at ? 'done' : i === at ? 'here' : '' }, h('span', { class: 'mk', 'aria-hidden': 'true' }, i < at ? U.icon('check', 18) : null), s[1], h('span', { class: 'visually-hidden' }, i < at ? ', done' : i === at ? ', in progress' : ''))); }); });
}
function begin() {
moving = { at: 'copy' }; failed = ''; U.route();
X.connect(function (s) { if (!moving) return; moving.at = s; watched.forEach(function (w) { if (document.contains(w[0])) w[1](); }); }).then(function () { moving = null; U.route(); }, function (e) { moving = null; failed = X.say(e); U.route(); });
}
function tested(r) {
var c = r.counts || {}, rows = KEYS.filter(function (k) { return c[k]; }).map(function (k) { return [AREA[k], c[k].read, c[k].present, c[k].identical]; });
return h('section', { class: 'card' }, h('h2', null, r.state === 'verified' ? 'The record is in your account' : 'The record is stored, the test is not finished'),
h('p', null, r.state === 'verified' ? 'Every entry of this browser was found again in the account, and a backup made from it could be read back completely. Nothing in this browser was deleted.' : 'The account has received the record, but the comparison found differences. The record in this browser stays as it is, and the comparison is repeated the next time the platform is opened.'),
rows.length ? U.table(['Area', 'Entries of this browser', 'Found in the account', 'Unchanged'], rows) : null, h('p', { class: 'small muted' }, 'Entries that are found but not unchanged were joined with what the account already held.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the dashboard'), J.cloudState.conflicts ? h('a', { class: 'btn', href: '#workspace-versions' }, 'Compare two versions') : null));
}
V['workspace-move'] = function (root) {
ready(root, function () {
root.appendChild(U.pageHead('Bring this record into the account', 'The record of this browser and the record in the account are joined. Nothing in this browser is deleted.'));
if (moving) { progress(root); return; } if (failed) root.appendChild(U.notice('bad', failed + ' Nothing was lost. The move can be started again.'));
if (J.cloudState.state !== 'fresh') { if (X.moved) root.appendChild(tested(X.moved)); else root.appendChild(U.notice('good', 'This browser is connected with the account.')); moves(root); return; }
var box = h('div', { class: 'stack loose' }); root.appendChild(box);
load(box, function () { return X.look ? X.look : X.engine.compare(); }, function (x) {
X.look = x; var rows = KEYS.filter(function (k) { return x.sum[k].total; }).map(function (k) { var s = x.sum[k]; return [AREA[k], s.mine, s.theirs, s.same, s.joined, s.both, s.total]; });
box.appendChild(h('section', { class: 'card' }, h('h2', null, 'What was found'), h('p', null, 'This browser holds ' + figures(J.S()) + '. The account holds ' + (x.used ? U.n(x.used, 'entry', 'entries') + ' of its own' : 'nothing of its own yet') + '. Nothing has been changed so far.'),
U.table.apply(null, filled(['Area', 'Only in this browser', 'Only in the account', 'The same in both', 'To be joined', 'Two versions', 'Together'], rows)), h('p', { class: 'small muted' }, 'Figures count single entries, such as one note, one answered question or one day of study. Where the same text was written differently in both places, both versions are kept and you decide later.')));
box.appendChild(h('section', { class: 'card' }, h('h2', null, 'What happens'), h('ol', null, STEPS.map(function (s) { return h('li', null, s[1] + '.'); })), h('p', { class: 'muted' }, 'The move counts as complete only after the last step. It can be undone afterwards.'),
h('div', { class: 'row' }, h('button', { class: 'btn primary big', type: 'button', onclick: begin }, 'Join and store'), h('button', { class: 'btn', type: 'button', onclick: file }, 'Save a copy as a file first')),
h('p', { class: 'small muted' }, 'Does this record belong to somebody else? ', link('Keep it separate', function () { X.apart(); }), '. It then stays in this browser under its own name, and your account opens beside it.')));
});
});
};
function moves(root) {
var box = h('section', { class: 'card' }), STATE = { reading: 'not finished', merged: 'stored, not yet tested', verified: 'complete and tested', undone: 'undone' }; root.appendChild(box);
load(box, function () { return X.rpc('list_moves'); }, function (l) {
box.appendChild(h('h2', null, 'Records moved into the account')); if (!l.length) { box.appendChild(h('p', { class: 'muted' }, 'No record had to be moved. This browser took over the record of the account.')); return; }
var first = l.filter(function (m) { return m.state !== 'undone'; })[0];
box.appendChild(h('ul', { class: 'shelf' }, l.map(function (m) {
var n = 0; for (var k in m.counts || {}) n += m.counts[k].read || 0;
return h('li', null, h('div', null, h('span', { class: 'bk' }, cap(when(m.at)) + (m.device ? ', ' + m.device : '')), h('span', { class: 'by' }, cap(STATE[m.state] || m.state) + (n ? ', ' + U.n(n, 'entry', 'entries') : ''))),
m === first && m.this ? h('span', { class: 'side' }, h('button', { class: 'btn small', type: 'button', onclick: function () { U.confirm('Undo this move?', 'The account returns to the state it had before this browser was connected, and this browser returns to its own record of that time and is signed out. The present state of both is kept as a backup.', 'Undo the move', function () { U.toast('Undoing the move'); X.undoMove(m.id).catch(function (e) { say(e); }); }, true); } }, 'Undo')) : null);
})));
});
}
var KIND = (V.KIND = { daily: 'Daily backup', manual: 'Backup made by hand', 'before-restore': 'State before a restore', 'before-import': 'State before the record was replaced', 'before-move': 'State before a browser was connected' });
function named(s) { return s.label || KIND[s.kind] || 'Backup'; }
function toFile(rows) { return JSON.stringify(C.build(rows)); }
V.panel = function (root, s, api) {
var box = h('div', { class: 'stack loose' }), out = h('div', { class: 'stack', 'aria-live': 'polite' }); root.appendChild(out); root.appendChild(box);
load(box, function () { return api.compare(s.id); }, function (c, again) {
var rows = KEYS.filter(function (k) { return c[k]; }), diff = rows.filter(function (k) { return c[k].changed || c[k].lost || c[k].newer; }), pick = {}, mode = 'exact', b; diff.forEach(function (k) { pick[k] = 1; });
box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Compared with the present state'), rows.length ? U.table(['Area', 'Unchanged', 'Different now', 'Missing now', 'Added since'], rows.map(function (k) { return [AREA[k], c[k].same, c[k].changed, c[k].lost, c[k].newer]; })) : h('p', { class: 'muted' }, 'This backup is empty.')));
if (!diff.length) { box.appendChild(h('p', { class: 'muted' }, 'The backup and the present state are the same, so there is nothing to restore.')); return; }
function how(v, t, d) { return h('label', { class: 'checkline' }, h('input', { type: 'radio', name: 'how-' + s.id, checked: mode === v ? true : null, onchange: function () { mode = v; } }), h('span', null, h('b', null, t), h('span', { class: 'small muted', style: { display: 'block' } }, d))); }
box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Restore'),
h('fieldset', { class: 'plain stack' }, h('legend', null, h('b', null, 'Which areas')), h('div', { class: 'ws-picks' }, diff.map(function (k) { return h('label', { class: 'checkline' }, h('input', { type: 'checkbox', checked: true, onchange: function (e) { if (e.target.checked) pick[k] = 1; else delete pick[k]; b.disabled = !Object.keys(pick).length; } }), AREA[k]); }))),
h('fieldset', { class: 'plain stack' }, h('legend', null, h('b', null, 'In what way')), how('exact', 'Return exactly to this backup', 'Entries that were changed receive their earlier content, and entries added since then are removed.'), how('missing', 'Only bring back what is missing', 'Deleted entries return. Everything that exists now stays as it is.')),
b = h('button', { class: 'btn primary', type: 'button', style: { justifySelf: 'start' }, onclick: function () {
var areas = Object.keys(pick); U.confirm('Restore this backup?', (areas.length === KEYS.length || areas.length === diff.length ? 'All areas that differ' : U.list(areas.map(function (k) { return AREA[k].toLowerCase(); })).replace(/^./, function (x) { return x.toUpperCase(); })) + ' will be restored from ' + when(s.at) + '. The present state is kept as a backup first, so this can be undone.', 'Restore', function () {
run(b, function () { return api.restore(s.id, areas, mode); }).then(function (r) { if (!r) return; out.innerHTML = ''; out.appendChild(U.notice('good', cap(U.n(r.changed, 'entry was', 'entries were')) + ' restored. The state before is kept as a backup.', r.changed && r.before ? h('button', { class: 'btn small', type: 'button', style: { justifySelf: 'start' }, onclick: function (e) { run(e.target, function () { return api.restore(r.before, areas, 'exact'); }).then(function (x) { if (!x) return; out.innerHTML = ''; out.appendChild(U.notice('good', 'The restore was undone.')); again(); }); } }, 'Undo the restore') : null)); again(); });
});
} }, 'Restore')));
});
};
var api = { compare: function (id) { return X.rpc('compare_snapshot', { p_id: id }); }, restore: function (id, areas, mode) { return X.between(function () { return X.rpc('restore_snapshot', { p_id: id, p_collections: areas, p_mode: mode }); }); } };
function test(id) {
return X.engine.readSnapshot(id).then(function (rows) { var T = C.records(C.build(rows)), bad = 0; rows.forEach(function (r) { var K = C.KINDS[r[1]], x = T[r[1] + '|' + r[2]]; if (K && !K.grow && (!x || x.s !== C.text(r[3]))) bad++; }); return { n: rows.length, bad: bad }; });
}
V['workspace-backup'] = function (root, id) {
ready(root, function (i) {
if (id) { one(root, id); return; }
root.appendChild(U.pageHead('Cloud backup', 'A backup is made on every day on which something changes, and before every restore. Each one can be compared with the present state and restored completely or by area.')); root.appendChild(sync());
var label = text('text', 'off', { maxlength: '100', placeholder: 'For example, before the mock test' }), list = h('div');
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Back up now'), form({ rows: [field('Name of the backup', label, 'optional')], verb: 'Make a backup', doing: 'Making the backup', big: false, run: function () { return X.between(function () { return X.rpc('create_snapshot', { p_label: label.value.trim() }); }).then(function () { label.value = ''; U.toast('The backup is stored in your account'); draw(); }); } })));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Backups in the account'), list)); function draw() { load(list, function () { return X.rpc('list_snapshots'); }, show); }
function show(l) {
if (!l.length) { list.appendChild(h('p', { class: 'muted' }, 'The first backup is made with the first change.')); return; } var all = l.length <= 12, ul = h('ul', { class: 'shelf' }); list.appendChild(ul);
function fill() { ul.innerHTML = ''; l.slice(0, all ? l.length : 10).forEach(function (s) { ul.appendChild(h('li', null, h('a', { href: '#workspace-backup-' + s.id }, h('span', { class: 'bk' }, named(s)), h('span', { class: 'by' }, cap(when(s.at)) + (s.device ? ', ' + s.device : '') + (s.by_owner ? ', made by the owner of the platform' : '') + '. ' + counts(s.counts) + '.')), h('span', { class: 'side muted small' }, size(s.bytes)))); }); }
fill(); if (!all) { var m = h('button', { class: 'btn small', type: 'button', onclick: function () { all = true; fill(); m.remove(); } }, 'Show all ' + l.length); list.appendChild(m); }
}
draw(); if (i.role === 'owner') files(root);
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'A file of your own'), h('p', { class: 'muted' }, 'The file holds the whole record and can be restored without the account, on this website or in a copy of it. The second one adds what the account knows apart from the record: devices, backups and activity.'),
h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), button('Download everything', function () { return X.now().then(function () { return X.rpc('export_account'); }).then(function (x) { x.record = JSON.parse(J.exportData()); J.download(J.BRAND.slug + '-account-' + J.date.today() + '.json', JSON.stringify(x), 'application/json'); }); }), h('a', { class: 'btn ghost', href: '#account' }, 'Restore from a file'))));
root.appendChild(h('p', null, h('a', { href: '#workspace-versions' }, 'Earlier and deleted versions of single notes'))); root.appendChild(back());
});
};
function files(root) {
var box = h('section', { class: 'card' }), ul = h('div'); root.appendChild(box); U.add(box, [h('h2', null, 'Weekly files'), h('p', { class: 'muted' }, 'Once a week your whole record is also stored as a file, apart from the database. The last eight are kept.'), ul]);
load(ul, X.files, function (l) { ul.appendChild(l.length ? h('ul', { class: 'shelf' }, l.map(function (f) { return h('li', null, h('div', null, h('span', { class: 'bk' }, U.date(f.name.slice(0, 10), { y: 1 }))), h('span', { class: 'side' }, button('Download', function () { return X.file(f.name).then(function (t) { J.download(J.BRAND.slug + '-weekly-' + f.name, t, 'application/json'); }); }, 'small'))); })) : h('p', { class: 'muted small' }, 'No weekly file has been stored yet.')); });
}
function one(root, id) {
var box = h('div', { class: 'stack loose' }); root.appendChild(box);
load(box, function () { return X.rpc('list_snapshots'); }, function (l) {
var s = l.filter(function (x) { return x.id === id; })[0]; if (!s) { box.appendChild(U.empty('This backup no longer exists', 'It may have been deleted on another device.', h('a', { class: 'btn', href: '#workspace-backup' }, 'See all backups'))); return; }
U.crumbs([['Workspace', 'workspace'], ['Cloud backup', 'workspace-backup'], [named(s)]]);
box.appendChild(U.pageHead(named(s), cap(when(s.at)) + (s.device ? ', ' + s.device : '') + '. ' + counts(s.counts) + ', ' + size(s.bytes) + '.')); V.panel(box, s, api);
box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Test and download'), h('p', { class: 'muted' }, 'The test reads the backup from the account and rebuilds a complete record from it. The present record is not touched.'), h('div', { class: 'row' },
button('Test this backup', function () { return test(id).then(function (r) { U.toast(r.bad ? cap(U.n(r.bad, 'entry', 'entries')) + ' of ' + U.num(r.n) + ' could not be rebuilt' : 'The backup can be restored: ' + U.n(r.n, 'entry was', 'entries were') + ' read and rebuilt', 7000); }); }),
button('Download this backup', function () { return X.engine.readSnapshot(id).then(function (rows) { J.download(J.BRAND.slug + '-backup-' + day(new Date(s.at)) + '.json', toFile(rows), 'application/json'); }); }),
s.kind === 'manual' ? h('button', { class: 'btn ghost', type: 'button', onclick: function () { U.confirm('Delete this backup?', 'Your present record is not affected. The backup cannot be brought back.', 'Delete the backup', function () { X.rpc('delete_snapshot', { p_id: id }).then(function () { U.toast('The backup is deleted'); U.go('workspace-backup'); }, say); }, true); } }, 'Delete this backup') : null)));
box.appendChild(h('p', null, h('a', { href: '#workspace-backup' }, 'All backups')));
});
}
var NOUN = (V.NOUN = { note: 'Note on a topic', 'question-note': 'Note on a question', quick: 'Quick note', mnemonic: 'Mnemonic', lesson: 'Explanations in your own words', 'lesson-draft': 'Draft of an explanation', debate: 'Notes on a debate', 'own-card': 'Card of your own', mindmap: 'Mind map', conceptmap: 'Concept map', drawing: 'Drawing', highlight: 'Highlights', draft: 'Draft of a question', report: 'Correction report', mark: 'Marked question', collection: 'Collection of questions', error: 'Entry of the error notebook', imported: 'Imported question', page: 'Bookmarks in a topic', source: 'Book in the library', vault: 'Entry of the revision vault', topic: 'Topic', answer: 'Answered question', card: 'Flashcard', day: 'Day of study', mock: 'Test result', prefs: 'Settings', profile: 'Study profile', plan: 'Study plan', paper: 'Running paper', set: 'Open question set' });
V.title = function (k, i) { var t = J.topic && J.topic(String(i)); return (NOUN[k] || 'Entry') + (t ? ': ' + t.t : k === 'collection' ? ': ' + i : ''); };
function strings(d, out) { if (typeof d === 'string') { if (d.length > 2 && !/^\d{4}-\d\d-\d\d/.test(d)) out.push(d); } else if (d && typeof d === 'object') for (var k in d) if (!/^(k|r|id|at|day|kind|col|_i|u|y)$/.test(k)) strings(d[k], out); return out; }
function words(k, d) {
if (d === null || d === undefined) return 'Deleted'; if (typeof d === 'string') return d; var J2 = function (l) { return l.filter(Boolean).join('\n\n'); };
switch (k) {
case 'quick': return d.t || ''; case 'mnemonic': return J2([d.t, d.x]); case 'lesson': return J2(d.map(function (x) { return x.t; })); case 'lesson-draft': return d[1] || ''; case 'debate': return J2([d.side, d.a, d.b]); case 'own-card': return J2([d.f, d.b]);
case 'drawing': return U.n((d.s || []).length, 'stroke'); case 'collection': return U.n(d.length, 'question'); case 'mark': return U.list([d.fav && 'favourite', d.rev && 'for revision', d.amb && 'ambiguous', d.later && 'for later'].filter(Boolean)); case 'error': return J2([d.note, d.res && 'Settled']) || 'Cause: ' + (d.t || 'not chosen'); case 'imported': return J2([d.q].concat(d.o || []));
default: return strings(d, []).join('\n').slice(0, 4000) || 'No text';
}
}
function shownText(t, other) { var has = {}; String(other || '').split('\n').forEach(function (l) { has[l.trim()] = 1; }); return h('div', { class: 'ws-text' }, t.split('\n').map(function (l) { return h('p', null, l.trim() && !has[l.trim()] ? h('mark', null, l) : l || '\u00a0'); })); }
V['workspace-versions'] = function (root) {
ready(root, function () {
root.appendChild(U.pageHead('Versions', 'Nothing is overwritten silently. When one text was changed on two devices at the same time, both versions stand here until you decide.'));
var a = h('section', { class: 'card' }), b = h('section', { class: 'card' }); root.appendChild(a); root.appendChild(b); root.appendChild(back());
load(a, function () { return X.rpc('list_conflicts'); }, function (l, again) {
J.cloudSet(J.cloudState.state, J.cloudState.why, { conflicts: l.length }); a.appendChild(h('h2', null, 'Two versions of one entry')); if (!l.length) { a.appendChild(h('p', { class: 'muted' }, 'There is nothing to decide.')); return; }
l.forEach(function (c) {
var now = words(c.k, c.now), other = words(c.k, c.other), plain = typeof c.now === 'string' && typeof c.other === 'string';
function settle(choice, data) { return function () { return X.between(function () { return X.rpc('resolve_conflict', { p_id: c.id, p_choice: choice, p_data: data === undefined ? null : data }); }).then(function () { U.toast('Settled'); again(); }); }; }
a.appendChild(h('article', { class: 'ws-two' }, h('h3', null, V.title(c.k, c.i)), h('div', { class: 'grid2' },
h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'In use now' + (c.now_device ? ', written on ' + c.now_device : '') + (c.now_at ? ', ' + when(c.now_at) : '')), shownText(now, other), button('Keep this version', settle('kept'))),
h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'The other version' + (c.other_device ? ', written on ' + c.other_device : '')), shownText(other, now), button('Use this version', settle('other')))),
plain ? button('Keep both, one after the other', settle('both', c.now + '\n\n' + c.other)) : null));
});
});
load(b, function () { return X.rpc('list_versions'); }, function (l) {
U.add(b, [h('h2', null, 'Earlier and deleted notes'), h('p', { class: 'muted' }, 'Earlier versions of notes and saved questions are kept for ninety days, deleted ones as well.')]); if (!l.length) { b.appendChild(h('p', { class: 'muted small' }, 'No earlier version has been kept yet.')); return; }
b.appendChild(h('ul', { class: 'shelf' }, l.map(function (v) {
var open = h('div', { class: 'stack' }), t = words(v.k, v.data).replace(/\s+/g, ' ');
return h('li', { class: 'ws-ver' }, h('div', null, h('span', { class: 'bk' }, V.title(v.k, v.i), v.deleted ? h('span', { class: 'pill warn', style: { marginLeft: '8px' } }, 'Deleted') : null), h('span', { class: 'by' }, t.length > 140 ? t.slice(0, 140).replace(/\s\S*$/, '') + ' …' : t)),
h('span', { class: 'side' }, h('button', { class: 'btn small', type: 'button', 'aria-expanded': 'false', onclick: function (e) { var x = e.target, on = x.getAttribute('aria-expanded') === 'true'; x.setAttribute('aria-expanded', String(!on)); open.innerHTML = ''; if (!on) history(open, v); } }, U.n(v.versions, 'earlier version'))), open);
})));
});
});
};
function history(box, v) {
load(box, function () { return X.rpc('record_history', { p_collection: v.c, p_kind: v.k, p_key: v.i }); }, function (l) {
var cur = l.filter(function (x) { return x.now; })[0] || {}, now = words(v.k, cur.data);
l.forEach(function (x) { box.appendChild(h('div', { class: 'ws-one' }, h('p', { class: 'small muted' }, (x.now ? 'Now' : cap(when(x.at))) + (x.device ? ', ' + x.device : '')), shownText(words(v.k, x.data), x.now ? null : now), x.now || x.data === null ? null : button('Return to this version', function () { return X.between(function () { return X.rpc('restore_record', { p_collection: v.c, p_kind: v.k, p_key: v.i, p_rev: x.rev }); }).then(function () { U.toast('The earlier version is in use again'); U.route(); }); }, 'small'))); });
});
}
function live(d) { return !d.signed_out_at && !d.revoked_at; }
V['workspace-devices'] = function (root) {
ready(root, function () {
root.appendChild(U.pageHead('Device sync', 'Every device signed in to your account holds the same record. A change is sent a few seconds after it was made, and work without a connection is sent later.')); root.appendChild(sync());
var box = h('section', { class: 'card' }); root.appendChild(box); root.appendChild(back());
load(box, function () { return X.rpc('list_devices'); }, function (l, again) {
var on = l.filter(live), off = l.filter(function (d) { return !live(d); }), rest = on.filter(function (d) { return !d.this; });
function name(d) { var i = text('text', 'off', { value: d.name, maxlength: '80' }), m = U.modal([h('h2', null, 'Name of the device'), form({ rows: [field('Name', i)], verb: 'Save the name', big: false, check: function () { return !i.value.trim() ? [i, 'Enter a name.'] : null; }, run: function () { return X.rpc('rename_device', { p_target: d.id, p_name: i.value }).then(function () { m.close(); again(); }); } })]); }
function row(d) {
return h('li', null, h('div', null, h('span', { class: 'bk' }, d.name || 'Unnamed device', d.this ? h('span', { class: 'pill accent', style: { marginLeft: '8px' } }, 'This device') : null), h('span', { class: 'by' }, live(d) ? (d.sync_at ? 'Last sync ' + when(d.sync_at) : 'Not synchronised yet') + '. Signed in since ' + when(d.since) + '.' : (d.revoked_at ? 'Signed out from another device ' + when(d.revoked_at) : 'Signed out ' + when(d.signed_out_at)) + '.')),
live(d) ? h('span', { class: 'side row' }, h('button', { class: 'btn small ghost', type: 'button', onclick: function () { name(d); } }, 'Rename'), d.this ? h('button', { class: 'btn small', type: 'button', onclick: leave }, 'Sign out') : h('button', { class: 'btn small', type: 'button', onclick: function () { U.confirm('Sign out this device?', (d.name || 'The device') + ' can no longer open the account and stops synchronising at once. The copy of the record on it is locked, but only removed when it is deleted there. If the device was lost, also change your password.', 'Sign out the device', function () { X.rpc('revoke_device', { p_target: d.id }).then(function () { U.toast('The device is signed out'); again(); }, say); }, true); } }, 'Sign out')) : null);
}
box.appendChild(h('h2', null, U.n(on.length, 'active device').replace(/^./, function (x) { return x.toUpperCase(); }))); box.appendChild(h('ul', { class: 'shelf' }, on.map(row)));
if (rest.length > 1) box.appendChild(h('button', { class: 'btn bad', type: 'button', style: { justifySelf: 'start' }, onclick: function () { U.confirm('Sign out all other devices?', cap(U.n(rest.length, 'device')) + ' will be signed out. Only this one stays connected.', 'Sign out the others', function () { X.rpc('revoke_other_devices').then(function () { U.toast('All other devices are signed out'); again(); }, say); }, true); } }, 'Sign out all other devices'));
if (off.length) box.appendChild(U.fold('Signed-out devices', h('ul', { class: 'shelf' }, off.map(row)), false, String(off.length)));
});
});
};
function said(a) {
var d = a.detail || {}, what = (NOUN[d.kind] || 'entry').toLowerCase(), n;
switch (a.action) {
case 'owner-appointed': return 'The account became the owner of the platform';
case 'owner-removed': return 'The account is no longer the owner of the platform';
case 'invitation-accepted': return 'An invitation was accepted';
case 'account-created': return 'The account was created';
case 'device-added': return 'A new device signed in' + (d.device ? ': ' + d.device : '');
case 'device-signed-out': return 'A device was signed out' + (d.device ? ': ' + d.device : '');
case 'deletion-requested': return 'The deletion of the account was requested for ' + on(d.on);
case 'deletion-cancelled': return 'The request to delete the account was taken back';
case 'backup-restored': n = (d.areas || []).length; return 'The backup of ' + when(d.from) + ' was restored' + (n && n < KEYS.length ? ' (' + U.list(d.areas.map(function (k) { return (AREA[k] || k).toLowerCase(); })) + ')' : '') + ', ' + U.n(d.changed, 'entry', 'entries') + ' changed';
case 'versions-settled': return 'Two versions were settled: ' + what;
case 'version-restored': return 'An earlier version came back into use: ' + what;
case 'backup-made': return 'A backup was made' + (d.label ? ': ' + d.label : '');
case 'backup-deleted': return 'A backup was deleted';
case 'browser-data-moved': return 'The record of a browser was moved into the account' + (d.state === 'verified' ? ' and tested' : '');
case 'move-undone': return 'The move of a browser record was undone';
case 'invitation-made': return 'An invitation was made' + (d.email ? ' for ' + d.email : '') + (d.cohort ? ', ' + d.cohort : '');
case 'invitation-withdrawn': return 'An invitation was withdrawn';
case 'account-active': return 'The account was opened by the owner';
case 'account-paused': return 'The account was paused by the owner';
case 'account-leaving': return 'The account was closed by the owner';
case 'enrolment-changed': return 'The enrolment was changed' + (d.cohort ? ': ' + d.cohort : '');
case 'records-exported': return 'The records were downloaded by the owner, without notes';
case 'platform-settings-changed': return 'The rules of the platform were changed';
case 'account-deleted': return 'The account was deleted';
default: return cap(String(a.action || 'change').replace(/-/g, ' '));
}
}
V.said = said;
V.feed = function (box, get, line) {
var ul = h('ul', { class: 'shelf' }), more = h('div'); box.appendChild(ul); box.appendChild(more);
function next(before) { load(more, function () { return get(before); }, function (l) { if (!l.length && !before) { more.appendChild(h('p', { class: 'muted' }, 'Nothing has been recorded yet.')); return; } l.forEach(function (a) { ul.appendChild(h('li', null, h('div', null, h('span', { class: 'bk' }, said(a)), h('span', { class: 'by' }, line(a))), h('span', { class: 'side small muted' }, cap(when(a.at))))); }); if (l.length === 50) more.appendChild(h('button', { class: 'btn small', type: 'button', onclick: function () { more.innerHTML = ''; next(l[l.length - 1].id); } }, 'Show earlier entries')); }); }
next(null);
};
V['workspace-activity'] = function (root, param) {
ready(root, function (i) {
var all = i.role === 'owner' && param === 'all'; root.appendChild(U.pageHead('Activity history', 'Sign-ins, backups, restorations and decisions of the owner. Single answers and notes are not listed here.'));
if (i.role === 'owner') root.appendChild(U.tabs([['', 'My account'], ['all', 'Whole platform']], all ? 'all' : '', function (k) { return '#workspace-activity' + (k ? '-' + k : ''); }));
var box = h('section', { class: 'card' }); root.appendChild(box); root.appendChild(back());
if (all) V.feed(box, function (b) { return X.rpc('owner_activity', { p_before: b }); }, function (a) { return (a.subject ? 'Account of ' + a.subject : 'Platform') + (a.actor && a.actor !== a.subject ? ', by ' + a.actor : ''); });
else V.feed(box, function (b) { return X.rpc('list_activity', { p_before: b }); }, function (a) { return a.by_owner ? 'By the owner of the platform' : 'By you or automatically'; });
});
};
function leave() {
var ws = J.S().ws || {}, can = X.engine && X.engine.linked() && ws.ok && !ws.move, m = U.modal([h('h2', null, 'Sign out of this device'), h('p', { class: 'muted' }, 'Your account keeps everything. Decide what happens to the copy in this browser.'), h('div', { class: 'choice2' },
button('Sign out and keep the copy', function () { return X.signOut(false); }, 'primary big'), h('p', { class: 'small muted' }, 'It can be opened again after signing in. Choose this on your own device.'),
can ? button('Sign out and remove the copy', function () { return X.signOut(true); }, 'big') : null, h('p', { class: 'small muted' }, can ? 'Choose this on a device that others use. The copy is removed only after everything in it has been stored in the account.' : 'The copy can be removed as soon as everything in it is stored in the account. At present something is still open.')),
h('div', null, h('button', { class: 'btn ghost', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))], { label: 'Sign out of this device' });
}
V.leave = leave;
function own(root, i) {
var p = passField('new-password'); root.appendChild(U.pageHead('Your account', i.email));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Password'), form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', big: false, check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { p.value = ''; U.toast('The new password is saved'); }); } }), h('p', { class: 'small muted' }, ['The name of the record is changed on the page ', h('a', { href: '#account' }, 'Account'), '.'])));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Signing out'), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: leave }, 'Sign out of this device'),
h('button', { class: 'btn ghost', type: 'button', onclick: function (e) { var b = e.target; U.confirm('Sign out all other devices?', 'They lose the connection with your account within an hour. The copies of the record on them stay. If a device was lost, also choose a new password.', 'Sign out the others', function () { run(b, function () { return X.others().then(function () { U.toast('All other devices are signed out'); }); }); }, true); } }, 'Sign out all other devices'))));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Removing the record from the account'), h('p', { class: 'muted' }, 'Everything stored in the account is deleted there at once, the second record included. This browser keeps its record and is no longer connected. Your address stays with the account service until the maintainer deletes it there.'),
h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn bad', type: 'button', onclick: function (e) { var b = e.target; U.confirm('Remove the record from the account?', 'It is deleted in the account and cannot be brought back from there. The copies in your browsers stay.', 'Remove it', function () { run(b, function () { return X.clear(); }); }, true); } }, 'Remove it from the account'))));
root.appendChild(back());
}
V['workspace-profile'] = function (root) {
root.classList.add('narrow');
ready(root, function (i) {
if (PLAIN) { own(root, i); return; }
root.appendChild(U.pageHead('Your account', i.email + (i.role === 'owner' ? ', owner of the platform' : '')));
var n = text('text', 'name', { value: i.name || '', maxlength: '80' }), p = passField('new-password'), ways = h('p', { class: 'muted' }, '…');
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Name'), form({ rows: [field('Name', n)], verb: 'Save the name', big: false, check: function () { return !n.value.trim() ? [n, 'Enter a name.'] : null; }, run: function () { return X.rpc('update_profile', { p_name: n.value }).then(function () { var a = A.active(); i.name = n.value.trim(); if (a) A.rename(a.id, i.name); U.refreshChips(); U.toast('Name saved'); }); } })));
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Ways to sign in'), ways, form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', big: false, check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { p.value = ''; U.toast('The new password is saved'); }); } }), h('p', { class: 'small muted' }, 'Google and a password lead to the same workspace when both use this address.')));
X.methods().then(function (l) { ways.textContent = l.length ? 'At present: ' + U.list(l.map(function (x) { return x === 'email' ? 'address and password' : cap(x); })) + '.' : 'Not available without a connection.'; });
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Signing out'), h('p', { class: 'muted' }, 'Other devices are managed under ', h('a', { href: '#workspace-devices' }, 'Device sync'), '.'), h('button', { class: 'btn', type: 'button', style: { justifySelf: 'start' }, onclick: leave }, 'Sign out of this device')));
if (i.role !== 'owner') root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Deleting the account'), h('p', { class: 'muted' }, 'The account and everything stored in it are deleted after ' + U.n(i.leave_days || 0, 'day') + '. Until then the request can be taken back. Download your record first if you want to keep it.'), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn bad', type: 'button', onclick: function () { U.confirm('Delete the account?', 'Nothing new is stored from now on, and after ' + U.n(i.leave_days || 0, 'day') + ' the account is deleted with all records and backups.', 'Request the deletion', function () { X.rpc('request_deletion').then(function (x) { X.info = x; X.engine.stop('account-leaving'); U.route(); }, say); }, true); } }, 'Delete the account'))));
root.appendChild(back());
});
};
})(window.JRF);
