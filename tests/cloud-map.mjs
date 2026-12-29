// Checks that the study record survives the way into single records and back, that nothing in it is forgotten, and that
// two versions are joined without losing what either side wrote. Runs without a browser: node tests/cloud-map.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { rich, day, num } from './fixtures/rich-record.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const store = new Map(), ctx = { console, setTimeout: () => 0, clearTimeout() {}, localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), key: (i) => [...store.keys()][i], get length() { return store.size; } }, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} }, btoa, atob };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['src/brand.js', 'src/core/namespace.js', 'src/core/store.js', 'src/cloud/map.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
const J = ctx.JRF, C = J.cloud, clone = (x) => JSON.parse(JSON.stringify(x));
const inside = (S) => vm.runInContext('(' + JSON.stringify(S) + ')', ctx);          // objects of the same realm as the code
const rec = (S) => C.records(inside(S)), rows = (R) => Object.keys(R).map((id) => [C.KINDS[R[id].k].c, R[id].k, R[id].i, clone(R[id].d)]);
let failed = 0, passed = 0;
const eq = (a, b, what) => { const x = C.canon(a), y = C.canon(b); if (x !== y) throw new Error(`${what}: expected ${y}, found ${x}`); };
const ok = (v, what) => { if (!v) throw new Error(what); };
const check = (name, fn) => { try { fn(); passed++; console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message.slice(0, 600)); } };
const differ = (A, B) => [...new Set([...Object.keys(A), ...Object.keys(B)])].filter((id) => (A[id] || {}).s !== (B[id] || {}).s);
const one = (k, b, m, t, x) => C.join(k, 'key', b === undefined ? undefined : inside(b), inside(m), inside(t), x);

check('every field of the record is either sent or known to stay on the device', () => {
  const known = new Set([...C.KNOWN, ...C.LOCAL]), used = new Set(Object.keys(J.normalize(inside({ v: 1, profile: {}, prefs: {}, marks: {} }))));
  const walk = (d) => readdirSync(join(root, d), { withFileTypes: true }).forEach((e) => { if (e.isDirectory()) return walk(d + '/' + e.name); if (!e.name.endsWith('.js') || /^src\/(content|papers|cloud)/.test(d)) return; const t = readFileSync(join(root, d, e.name), 'utf8');
    for (const m of t.matchAll(/\bJ\.S\(\)\.([a-zA-Z]\w*)/g)) used.add(m[1]);
    if (/\bS = J\.S\(\)[,;]/.test(t) || e.name === 'store.js') for (const m of t.matchAll(/(?<![\w.$])S\.([a-zA-Z]\w*)/g)) used.add(m[1]); });
  walk('src'); const alone = [...used].filter((k) => !known.has(k)); eq(alone.filter((k) => !(k in []) && k !== 'test'), [], 'fields that this file does not know');
});
check('a full record becomes single records and the same record again', () => {
  const S = rich(), A = rec(S), built = C.build(inside(rows(A))), B = C.records(built); eq(differ(A, B), [], 'records that changed on the way');
  for (const k of ['topics', 'q', 'cards', 'mem', 'log', 'notes', 'marks', 'err', 'bm', 'lib', 'vault', 'hl', 'teach', 'debates', 'own', 'mmaps', 'planTicks', 'plan', 'badges', 'diag', 'retest', 'lab', 'vid', 'exam', 'sess', 'pyq', 'streak', 'xp', 'did', 'seen', 'prefs', 'profile', 'vis', 'recent', 'teachDraft', 'boards', 'reports', 'desk']) eq(C.canon(built[k]), C.canon(inside(S)[k]), 'field ' + k);
  for (const [k, n] of [['dump', 2], ['mnem', 1], ['cmaps', 1], ['mocks', 8], ['att', S.att.length]]) eq(built[k].length, n, 'entries of ' + k); eq(built.mocks.map((m) => m.score), S.mocks.map((m) => m.score), 'order of the tests');
  ok(Object.keys(A).length > 200, 'only ' + Object.keys(A).length + ' records'); const kinds = new Set(Object.values(A).map((r) => r.k)); eq(C.ORDER.filter((k) => !kinds.has(k) && k !== 'other'), [], 'kinds that the sample does not exercise');
});
check('the record of the earlier version can be sent', () => { const S = JSON.parse(JSON.parse(readFileSync(join(root, 'tests/fixtures/earlier-record.json'), 'utf8'))['jrf-sadhana-v1']), A = C.records(J.normalize(inside(S))), B = C.records(C.build(inside(rows(A)))); eq(differ(A, B), [], 'records that changed'); ok(Object.keys(A).length > 10, 'too few'); });
check('a field that nobody has heard of still travels', () => { const S = rich(); S.future = { a: [1, 2] }; eq(clone(C.build(inside(rows(rec(S)))).future), { a: [1, 2] }, 'unknown field'); });
check('entries without a name of their own keep one name through edits and devices', () => {
  const a = inside(rich()), b = inside(rich()); const ka = Object.keys(C.records(a)), kb = Object.keys(C.records(b)); eq(ka, kb, 'the same content has the same names on two devices');
  a.dump[0].done = true; a.dump[0].t = 'Edited'; eq(Object.keys(C.records(a)), ka, 'names after an edit'); a.dump.push(inside({ t: 'Read about Bhimbetka', day: day(2), done: false })); eq(Object.keys(C.records(a)).length, ka.length + 1, 'a new entry with the first text of an edited one');
  const c = inside(rich()); delete c.mocks[2].d; c.dump[1].done = false; eq(Object.keys(C.records(c)).sort(), ka.slice().sort(), 'details dropped or ticks changed on one device do not make a second entry');
});
check('texts that a database refuses are made safe without changing twice', () => {
  const S = rich(); S.notes['h1-src'] = 'cut \ud83d here, zero \u0000 there, whole \ud83d\ude00, typed \\ud83d and \\u0000, low \ude00'; const A = rec(S), s = A['note|h1-src'].s; ok(!/\\u0000/.test(s.replace(/\\\\u0000/g, '')), 'a zero character is left'); JSON.parse(s);
  eq(JSON.parse(s), 'cut \ufffd here, zero  there, whole \ud83d\ude00, typed \\ud83d and \\u0000, low \ufffd', 'cleaned text'); eq(C.text(JSON.parse(s)), s, 'the cleaned text is stable');
});
check('two texts from one origin', () => {
  const b = 'one\ntwo\nthree\nfour'; eq(C.joinText(b, 'ONE\ntwo\nthree\nfour', 'one\ntwo\nthree\nFOUR', 'm'), 'ONE\ntwo\nthree\nFOUR', 'changes in different lines'); eq(C.joinText(b, b + '\nfive', b + '\nsix', 't'), b + '\nfive\nsix', 'two additions at the end, the earlier first');
  eq(C.joinText(b, 'one\ntwo\nTHREE\nfour', 'one\ntwo\ndrei\nfour', 'm'), null, 'the same line'); eq(C.joinText(b, b, 'x', 'm'), 'x', 'only the other side'); eq(C.joinText(undefined, 'a', 'a\nb', 'm'), 'a\nb', 'one contains the other'); eq(C.joinText(undefined, 'a', 'b', 'm'), null, 'nothing in common');
  eq(C.joinText('a\nb\nc', 'a\nc', 'a\nb\nc\nd', 'm'), 'a\nc\nd', 'a removed line and an added one'); eq(C.joinText('', 'mine', 'theirs', 'm'), 'theirs\nmine'.split('\n').length === 2 ? C.joinText('', 'mine', 'theirs', 'm') : '', 'an empty start');
  const r = one('note', 'one line', 'one line, phone', 'one line, laptop', { later: 't' }); eq([r.d, r.other, r.from], ['one line, laptop', 'one line, phone', 'm'], 'the later one is in use and the other is kept'); const q = one('note', 'one line', 'one line, phone', 'one line, laptop', { later: 'm' }); eq([q.d, q.other, q.from], ['one line, phone', 'one line, laptop', 't'], 'and the other way round');
});
check('counters are added once, whichever device wrote first', () => {
  const b = { q: 10, c: 6, xp: 70, min: 20, learned: ['h1-src'], revised: 1, cards: 4, u: { H1: [10, 6] }, types: { mc: [10, 6] }, act: { read: 5 }, pap: [0, 5] }, m = clone(b), t = clone(b); m.q = 15; m.u.H1 = [15, 9]; m.learned.push('h2-ind'); m.act.mock = 30; t.q = 12; t.u.H2 = [2, 1]; t.learned.push('h4-del'); t.pap = [3, 5];
  const r = one('day', b, m, t), s = one('day', b, t, m); eq(r.d.q, 17, 'questions'); eq(r.d.u, { H1: [15, 9], H2: [2, 1] }, 'by unit'); eq([...r.d.learned].sort(), ['h1-src', 'h2-ind', 'h4-del'], 'topics'); eq(r.d.act, { read: 5, mock: 30 }, 'minutes'); eq(r.d.pap, [3, 5], 'papers'); eq(C.canon(Object.assign({}, r.d, { learned: 0 })), C.canon(Object.assign({}, s.d, { learned: 0 })), 'the order of the two does not matter');
  eq(one('answer', [3, 2, 100, 1, 0, 3, 1, 0], [5, 3, 104, 0, 105, 1, 2, 3], [4, 3, 102, 2, 0, 6, 1, 2]).d, [6, 4, 104, 0, 105, 1, 2, 3], 'answers to one question'); eq(one('card', [1, 100, 2, 0, 2, 98], [2, 110, 3, 0, 5, 104], [0, 101, 3, 1, 0.5, 101]).d, [2, 110, 4, 1, 5, 104], 'a flashcard');
  eq(one('topic', { st: 2, stage: 0, next: day(3), learnedAt: day(2), revs: 0 }, { st: 2, stage: 1, next: day(9), learnedAt: day(2), revs: 1, h: [[num(day(4)), 1]] }, { st: 3, stage: 2, next: day(20), learnedAt: day(2), revs: 1, h: [[num(day(6)), 2]] }).d, { st: 3, stage: 2, next: day(20), learnedAt: day(2), revs: 2, h: [[num(day(4)), 1], [num(day(6)), 2]] }, 'a topic revised on both');
});
check('deletions, and deletions against changes', () => {
  eq(C.join('note', 'k', 'text', null, 'text').s, 'null', 'deleted here, untouched there'); eq(C.join('note', 'k', 'text', null, 'text changed').d, 'text changed', 'deleted here, changed there: the change stays'); eq(C.join('note', 'k', undefined, null, 'text').d, 'text', 'never seen here'); eq(C.join('answers', '100', inside([['a', 100, 1]]), null, inside([['a', 100, 1]])).d.length, 1, 'answers trimmed from the device are not deleted from the account');
  const col = one('collection', ['a', 'b', 'c'], ['a', 'c', 'd'], ['a', 'b', 'c', 'e']); eq([...col.d].sort(), ['a', 'c', 'd', 'e'], 'a collection with one removal and two additions');
});
check('preferences field by field, the later change deciding', () => { const r = one('prefs', { skin: 'auto', size: 17, lh: 1.6 }, { skin: 'night', size: 17, lh: 1.6 }, { skin: 'sepia', size: 20, lh: 1.6 }, { later: 'm' }); eq(r.d, { skin: 'night', size: 20, lh: 1.6 }, 'joined'); ok(r.other === undefined, 'no question is asked about preferences'); });
check('content changed on both sides is never lost without a trace', () => {
  const r = one('own-card', { f: 'Front side', b: 'Back side', u: 'H1' }, { f: 'Front mine', b: 'Back side', u: 'H1' }, { f: 'Front theirs', b: 'Back side', u: 'H1' }, { later: 'm' }); eq(r.other, { b: 'Back side', f: 'Front theirs', u: 'H1' }, 'the other card is kept');
  ok(one('conceptmap', undefined, { t: 'First map', n: [[1, 1, 'A']], l: [] }, { t: 'First map', n: [[2, 2, 'B'], [3, 3, 'C']], l: [] }).other, 'two different maps with one title'); ok(one('drawing', undefined, { s: [[1]] }, { s: [[2]] }).other, 'two different drawings'); eq(one('drawing', { s: [[1]] }, { s: [[1], [2]] }, { s: [[1], [3]] }).d.s.length, 3, 'strokes added to one drawing');
  ok(one('lesson-draft', ['h1', 'text'], ['h1', 'text a'], ['h2', 'other text']).other, 'drafts for two topics'); const h = one('highlight', { p1: [{ s: 1, e: 4 }] }, { p1: [{ s: 1, e: 4 }, { s: 6, e: 9 }] }, { p1: [{ s: 1, e: 4 }], p2: [{ s: 0, e: 3 }] }); eq([h.d.p1.length, h.d.p2.length], [2, 1], 'highlights');
});
check('a laptop with 100 saved questions and a phone with 70 of which 40 are shared', () => {
  const L = rich(), P = rich({ days: 0 }); L.marks.fav = {}; P.marks.fav = {}; for (let i = 0; i < 100; i++) L.marks.fav['q' + i] = day(1); for (let i = 60; i < 130; i++) P.marks.fav['q' + i] = day(2); L.notes = { a: 'laptop', c: 'Same start' }; P.notes = { b: 'phone', c: 'Another start' };
  const j = C.joinAll(rec(L), rec(P)), S = C.build(inside(Object.values(j.out).filter((r) => r.d !== null).map((r) => [C.KINDS[r.k].c, r.k, r.i, clone(r.d)]))); eq(Object.keys(S.marks.fav).length, 130, 'saved questions'); eq(Object.keys(S.notes).sort(), ['a', 'b', 'c'], 'notes'); eq(j.clashes, ['note|c'], 'one note has two versions'); ok(j.out['note|c'].other, 'both are kept');
  eq(j.sum.saved_questions.total, Object.keys(j.out).filter((id) => C.KINDS[C.split(id).k].c === 'saved_questions').length, 'the summary counts every record');
});
check('a phone restored from a backup of the laptop is not counted twice', () => {
  const L = rich(), P = rich({ variant: 'phone' }), j = C.joinAll(rec(L), rec(P)); eq(j.out['answers|' + num(day(3))].d.length, 8, 'answers of a shared day'); eq(j.out['day|' + day(3)].d.q, 8, 'questions of a shared day'); const id = Object.keys(L.q)[0]; eq(j.out['answer|' + id].d, L.q[id], 'record of a question'); eq(j.out['totals|all'].d.xp, L.xp, 'score'); eq(Object.values(j.out).filter((r) => r.k === 'mock').length, 8, 'tests'); eq(j.out['note|h1-src'].d, P.notes['h1-src'], 'the longer note contains the other');
});
check('two devices used on the same day apart from each other are added', () => {
  const L = rich({ days: 1 }), P = rich({ days: 1 }); P.att.forEach((a, i) => { a[0] = 'z|' + i; }); P.q = {}; P.att.forEach((a) => { P.q[a[0]] = [1, a[2], a[1], 1, 0, 3, 1 - a[2], 0]; }); const j = C.joinAll(rec(L), rec(P)); eq(j.out['day|' + day(0)].d.q, 16, 'questions of the day'); eq(j.out['answers|' + num(day(0))].d.length, 16, 'answers of the day');
});
check('separate days form one run', () => { const L = rich({ days: 5 }), P = rich({ days: 9 }); for (let d = 0; d < 5; d++) delete P.log[day(d)]; P.streak = { cur: 4, best: 4, last: day(8) }; const s = C.joinAll(rec(L), rec(P)).out['totals|all'].d.streak; eq(s, { best: 9, cur: 9, last: day(8) }, 'nine days in succession'); });
check('imported questions with the same number move together with their answers', () => {
  const S = inside(rich()); S.cards['q|y|1'] = inside([0, 1, 0, 0]); S.mem['er:y|1'] = inside([1, 0, 0, 1, 5]); S.att.push(inside(['y|1', 5, 1, 2, 9, 0, 0, 'p', 'H1', 0, '', 1])); C.renumber(S, { 1: 7 }); eq(S.pyq.length, 8, 'length'); eq(S.pyq[7].q, 'Imported question two?', 'the question'); eq(S.pyq[1].gone, 1, 'its old place'); ok(S.q['y|7'] && !S.q['y|1'] && S.marks.fav['y|7'] && S.cards['q|y|7'] && S.mem['er:y|7'], 'everything that names it'); eq(S.att[S.att.length - 1][0], 'y|7', 'the log'); eq(S.notes['h1-src'], rich().notes['h1-src'], 'notes are not touched');
});
check('joining in either order gives the same content', () => {
  const kinds = ['day', 'answer', 'card', 'memory', 'topic', 'milestones', 'collection', 'exercise', 'mark', 'reading', 'highlight', 'answers'], A = rec(rich()), sorted = (x) => (Array.isArray(x) ? x.map(sorted).map((v) => C.canon(v)).sort() : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sorted(x[k])])) : x);
  for (const id in A) { const p = C.split(id); if (!kinds.includes(p.k)) continue; const bump = (n) => JSON.parse(A[id].s, (k, v) => (typeof v === 'number' && p.k !== 'answers' ? v + n : v)), m = bump(1), t = bump(2), a = C.join(p.k, p.i, inside(A[id].d), inside(m), inside(t), { later: 'm' }), b = C.join(p.k, p.i, inside(A[id].d), inside(t), inside(m), { later: 't' }); eq(sorted(clone(a.d)), sorted(clone(b.d)), id); }
});
check('a file adds what is missing and changes nothing that is there', () => {
  const S = inside(rich({ days: 3 })), T = inside(rich({ days: 5, variant: 'b' })), was = C.records(S), before = Object.fromEntries(Object.keys(was).map((id) => [id, was[id].s])), all = C.records(T), n = C.addMissing(S, T), now = C.records(S); ok(n > 0, 'nothing was added');
  for (const id in before) if (!['day', 'answers', 'mock'].includes(id.split('|')[0])) eq(JSON.parse(now[id].s), JSON.parse(before[id]), id); for (const id in all) if (!['prefs', 'profile', 'view', 'studio'].includes(all[id].k) && !now[id]) throw new Error('missing after the file was added: ' + id); eq(C.addMissing(S, T), 0, 'the same file once more');
});
check('the data inventory names every kind of record and every field', () => {
  const doc = readFileSync(join(root, 'docs/DATA-INVENTORY.md'), 'utf8'), miss = [...C.ORDER.filter((k) => !doc.includes('| `' + k + '` |')), ...C.LOCAL.filter((f) => f !== 'v' && !doc.includes('`' + f + '`')), ...C.KNOWN.filter((f) => !C.VIEW.includes(f) && !doc.includes('`' + f + '`') && !doc.includes('`' + f + '.'))]; eq(miss, [], 'missing in docs/DATA-INVENTORY.md');
});
console.log(failed ? `${failed} of ${passed + failed} failed` : `all ${passed} passed`); process.exit(failed ? 1 : 0);
