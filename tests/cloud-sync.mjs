// Checks the engine that keeps the record in a browser and the record in the account the same: two and three devices,
// work without a connection, lost answers, interrupted saving, a restored account. Runs without a browser and without a
// database: node tests/cloud-sync.mjs [part of a name]
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { rich, day } from './fixtures/rich-record.mjs';
import { account } from './fixtures/account.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), files = ['src/brand.js', 'src/core/namespace.js', 'src/core/store.js', 'src/cloud/map.js', 'src/cloud/engine.js'].map((f) => [f, new vm.Script(readFileSync(join(root, f), 'utf8'), { filename: f })]);
const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x))), only = process.argv[2] || '';
let clock = Date.parse('2026-12-20T06:00:00Z'), failed = 0, passed = 0; const pass = (min) => { clock += min * 60000; };

/* One browser with its own storage. `open` loads the page, `reload` loads it again from what was stored. */
function device(A, name, start) {
  const disk = new Map(), bases = new Map(), net = {}, D = { name, net, disk, bases, busy: false, fails: {}, applied: [] };
  if (start) disk.set('ctrl-jrf-v1', JSON.stringify({ v: 1, ...start, savedAt: clock }));
  D.open = async (uid = 'u1') => {
    const ctx = { console, setTimeout: () => 0, clearTimeout() {}, localStorage: { getItem: (k) => (disk.has(k) ? disk.get(k) : null), setItem: (k, v) => { if (D.fails.disk) throw new Error('full'); disk.set(k, String(v)); }, removeItem: (k) => disk.delete(k), key: (i) => [...disk.keys()][i], get length() { return disk.size; } }, now: () => clock };
    ctx.window = ctx; vm.createContext(ctx); vm.runInContext('Date.now = now;', ctx); files.forEach(([, s]) => s.runInContext(ctx)); const J = (D.J = ctx.JRF), C = (D.C = J.cloud); if (!A.canon) A.canon = C.canon;
    const inside = (D.inside = (x) => vm.runInContext('(' + JSON.stringify(x) + ')', ctx));
    const line = A.line(name, net);
    D.E = C.engine({ device: name, record: () => J.S(), store: () => { J.save(true); return J.kept(); }, now: () => clock, busy: () => D.busy, applied: (l) => D.applied.push(...l.map((x) => x.id)), rpc: (n, a) => line(n, a).then(inside, (e) => { throw inside({ code: e.code }); }),
      base: { load: async (g) => (bases.has(g) ? inside(bases.get(g)) : null), save: async (g, meta, rows, whole) => { if (D.fails.base) throw new Error('base'); const b = whole ? { rows: {} } : bases.get(g) || { rows: {} }; for (const id in rows) if (rows[id]) b.rows[id] = clone(rows[id]); else delete b.rows[id]; b.meta = clone(meta); bases.set(g, clone(b)); }, drop: async (g) => bases.delete(g) } });
    D.how = await D.E.start(uid, { now: new Date(clock).toISOString() }); return D;
  };
  D.reload = () => D.open(); D.S = () => D.J.S(); D.do = (fn) => { pass(1); fn(D.J.S()); D.J.save(true); }; D.sync = () => D.E.now(); D.recs = () => D.C.records(D.J.S());
  D.join = async () => { const look = await D.E.compare(); const r = await D.E.connect(); return { look, r }; };
  return D;
}
const lead = { device: () => {} };
function eq(a, b, what) { const s = (x) => JSON.stringify(sort(clone(x))); if (s(a) !== s(b)) throw new Error(`${what}: expected ${s(b)}, found ${s(a)}`); }
function sort(x) { return Array.isArray(x) ? x.map(sort) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sort(x[k])])) : x; }
const ok = (v, what) => { if (!v) throw new Error(what); };
async function check(name, fn) { if (only && !name.includes(only)) return; try { await fn(); passed++; console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e && e.stack || JSON.stringify(e)).slice(0, 900)); } }
const world = () => { const A = account((x) => A.canon(x)); A.clock = () => clock; return A; };
/* everything on both devices and in the account is the same, and one more round changes nothing */
async function same(A, ...ds) {
  for (let i = 0; i < 3; i++) for (const d of ds) { const e = await d.sync(); ok(e.state === 'synced', `${d.name} is ${e.state} ${e.why}`); }
  const rev = A.rev, first = ds[0].recs(); for (const d of ds) await d.sync(); ok(A.rev === rev, 'the devices keep writing although nothing changes');
  const live = new Map(A.live().map((r) => [r.k + '|' + r.i, r.s]));
  for (const d of ds) { const R = d.recs(); const diff = [...new Set([...Object.keys(R), ...live.keys()])].filter((id) => (R[id] || {}).s !== live.get(id) && !(d.C.KINDS[id.split('|')[0]].same && R[id])); if (diff.length) throw new Error(`${d.name} differs from the account in ${diff.length}: ${diff.slice(0, 4).map((id) => id + ' ' + String((R[id] || {}).s).slice(0, 120) + ' / ' + String(live.get(id)).slice(0, 120)).join('\n     ')}`); }
  return first;
}
/* two devices with one account and the same record */
async function pair(start = rich()) { const A = world(), a = device(A, 'laptop', start), b = device(A, 'mobile'); await a.open(); await a.join(); await b.open(); await b.join(); await same(A, a, b); return { A, a, b }; }

await check('100 and 70 saved questions with different notes become one record, and the move is proved', async () => {
  const A = world(), S1 = rich({ variant: 'a' }), S2 = rich({ variant: 'b' }); S1.marks.fav = {}; S2.marks.fav = {}; for (let i = 0; i < 100; i++) S1.marks.fav['h|h1-src|' + i] = day(3); for (let i = 60; i < 130; i++) S2.marks.fav['h|h1-src|' + i] = day(3);
  S1.notes = { 'h1-src': 'Laptop note on sources', 'h2-ind': 'Only on the laptop' }; S2.notes = { 'h1-src': 'Phone note on sources', 'h3-mau': 'Only on the phone' };
  const a = device(A, 'laptop', S1), b = device(A, 'mobile', S2), before = clone(S2); await a.open(); eq(a.how, 'new', 'a browser that was never connected'); const one = await a.join(); eq(one.r.state, 'verified', 'the first move'); ok(one.look.theirs === 0 && !one.look.blank, 'an empty account');
  await b.open(); const two = await b.join(); eq(two.r.state, 'verified', 'the second move'); ok(two.look.sum.saved_questions.mine + two.look.sum.saved_questions.theirs + two.look.sum.saved_questions.same + two.look.sum.saved_questions.joined === two.look.sum.saved_questions.total, 'the summary does not add up');
  await same(A, a, b); eq(Object.keys(a.S().marks.fav).length, 130, 'saved questions'); eq(a.S().notes['h2-ind'], 'Only on the laptop', 'laptop'); eq(b.S().notes['h3-mau'], 'Only on the phone', 'phone');
  const texts = [a.S().notes['h1-src'], ...A.conflicts.map((c) => JSON.parse(c.other))].join(' '); ok(/Laptop note/.test(texts) && /Phone note/.test(texts), 'one of the two texts was lost: ' + texts);
  for (const [k, r] of [...A.moves[1].rows]) if (/^notes\|note\|/.test(k)) ok(before.notes[r[2]] === r[3], 'the originals of the phone are kept in the account');
  ok(Object.values(two.r.counts).every((c) => c.read === c.present), 'a record of the phone is missing after the move'); ok(!a.S().ws.move && a.S().ws.ok, 'the move is noted as proved');
});
await check('an empty browser takes over the account', async () => { const { A, a, b } = await pair(); eq(A.moves.length, 1, 'nothing had to be moved from the empty browser'); eq(b.S().notes, a.S().notes, 'notes'); eq(b.S().prefs, a.S().prefs, 'preferences'); eq(b.S().att.length, a.S().att.length, 'answers'); eq(b.S().mocks.map((m) => m.score), a.S().mocks.map((m) => m.score), 'tests'); });
await check('work moves from the laptop to the phone and back', async () => {
  const { A, a, b } = await pair(); a.do((S) => { S.notes['h5-new'] = 'Written on the laptop'; S.prefs.skin = 'meadow'; S.topics['h5-new'] = { st: 2, stage: 0, next: day(9), learnedAt: day(8), revs: 0, h: [] }; }); await a.sync(); await b.sync(); eq(b.S().notes['h5-new'], 'Written on the laptop', 'note'); eq(b.S().prefs.skin, 'meadow', 'theme'); ok(b.applied.includes('note|h5-new'), 'the screen is told what changed');
  b.do((S) => { S.notes['h5-new'] += '\nContinued on the phone'; delete S.marks.fav[Object.keys(S.marks.fav)[0]]; }); await b.sync(); await a.sync(); eq(a.S().notes['h5-new'], 'Written on the laptop\nContinued on the phone', 'continued'); await same(A, a, b);
});
await check('without a connection both devices keep working, and nothing is lost afterwards', async () => {
  const { A, a, b } = await pair(); const note = 'Harappa\nMohenjodaro\nDholavira'; a.do((S) => { S.notes['h1-src'] = note; }); await a.sync(); await b.sync(); a.net.down = b.net.down = true;
  a.do((S) => { S.notes['h1-src'] = note.replace('Harappa', 'Harappa on the Ravi'); S.notes['h4-del'] = 'The Slave dynasty'; S.xp += 40; S.log[day(11)] = S.log[day(11)] || { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }; S.log[day(11)].q += 7; }); const q0 = b.S().log[day(11)] ? b.S().log[day(11)].q : 0;
  b.do((S) => { S.notes['h1-src'] = note.replace('Dholavira', 'Dholavira in Kachchh'); S.notes['h4-del'] = 'The Khalji revolution'; S.xp += 25; S.log[day(11)] = S.log[day(11)] || { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }; S.log[day(11)].q += 3; }); const xp = a.S().xp - 40;
  eq((await a.sync()).state, 'waiting', 'no connection'); await b.sync(); await a.reload(); await b.reload(); a.net.down = b.net.down = false; await same(A, a, b);
  eq(a.S().notes['h1-src'], 'Harappa on the Ravi\nMohenjodaro\nDholavira in Kachchh', 'different lines are joined'); eq(a.S().xp, xp + 65, 'points of both'); eq(a.S().log[day(11)].q, q0 + 10, 'questions of both');
  const both = [a.S().notes['h4-del'], ...A.conflicts.map((c) => JSON.parse(c.other))]; ok(both.some((t) => /Slave/.test(t)) && both.some((t) => /Khalji/.test(t)), 'two versions of one line: ' + both); eq(a.S().notes['h4-del'], 'The Khalji revolution', 'the later one is in use'); eq(a.E.conflicts, 1, 'the reader is told of one text with two versions');
});
await check('deleting, and deleting against changing', async () => {
  const { A, a, b } = await pair(); a.do((S) => { S.notes.x1 = 'to delete'; S.notes.x2 = 'to delete too'; }); await a.sync(); await b.sync(); a.do((S) => { delete S.notes.x1; delete S.notes.x2; }); b.do((S) => { S.notes.x2 = 'changed meanwhile'; }); await a.sync(); await same(A, a, b); eq([a.S().notes.x1, b.S().notes.x1], [undefined, undefined].map((x) => x ?? null).map(() => undefined), 'deleted on both'); eq(a.S().notes.x2, 'changed meanwhile', 'the change is kept');
  a.do((S) => { S.notes.x1 = 'written again'; }); await same(A, a, b); eq(b.S().notes.x1, 'written again', 'a deleted note written again');
});
await check('two devices that count the same amount have counted it twice', async () => {
  const { A, a, b } = await pair(), more = (S) => { const l = S.log[day(11)] = S.log[day(11)] || { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }; l.cards += 1; l.xp += 2; S.xp += 2; }, was = clone(a.S().log[day(11)] || { cards: 0, xp: 0 }), xp = a.S().xp;
  a.net.down = b.net.down = true; a.do(more); b.do(more); a.net.down = b.net.down = false; await same(A, a, b); eq([a.S().log[day(11)].cards, a.S().log[day(11)].xp, a.S().xp], [was.cards + 2, was.xp + 4, xp + 4], 'the second device receives before it sends');
  a.do(more); b.do(more); const pull = A.line; ok(pull, 'a line to the account'); b.E.saved(); await a.sync(); await b.E.leave(); await same(A, a, b); eq([b.S().log[day(11)].cards, b.S().xp], [was.cards + 4, xp + 8], 'the second device sends without having received');
});
await check('an answer lost on the way does not count anything twice', async () => {
  const { A, a, b } = await pair(); const xp = a.S().xp; a.do((S) => { S.xp += 10; S.notes.lost = 'once'; }); a.net.lose = (n) => n === 'sync_push'; eq((await a.sync()).state, 'waiting', 'lost'); a.net.lose = null; a.do((S) => { S.xp += 5; }); b.do((S) => { S.xp += 100; }); await same(A, a, b); eq([a.S().xp, b.S().xp], [xp + 115, xp + 115], 'points'); eq(A.conflicts.length, 0, 'no second versions');
  a.do((S) => { S.xp += 1; }); a.net.lose = (n) => n === 'sync_push'; await a.sync(); a.net.lose = null; await a.reload(); await same(A, a, b); eq(b.S().xp, xp + 116, 'after a reload as well');
});
await check('saving that is interrupted at any point loses nothing', async () => {
  const { A, a, b } = await pair(); b.do((S) => { S.notes.p1 = 'from the phone'; }); await b.sync(); a.fails.base = true; a.do((S) => { S.notes.l1 = 'from the laptop'; }); await a.sync(); a.fails.base = false; await a.reload(); await same(A, a, b); eq([a.S().notes.p1, b.S().notes.l1], ['from the phone', 'from the laptop'], 'the base was not stored');
  const old = new Map(a.disk); a.do((S) => { S.notes.l2 = 'second'; }); b.do((S) => { S.notes.p2 = 'phone second'; }); await b.sync(); await a.sync(); a.disk.clear(); old.forEach((v, k) => a.disk.set(k, v)); await a.reload(); await same(A, a, b); eq([a.S().notes.l2, a.S().notes.p2, b.S().notes.l2], ['second', 'phone second', 'second'], 'an older record beside a newer base is not taken for deletions');
  a.fails.disk = true; a.do((S) => { S.notes.l3 = 'no room'; }); eq((await a.sync()).state, 'full', 'storage is full'); eq(A.text('notes', 'note', 'l3'), undefined, 'nothing is sent that this browser could not store'); a.fails.disk = false; await same(A, a, b); eq(b.S().notes.l3, 'no room', 'and it follows when there is room');
});
await check('an account returned to an older state gets the newer work back', async () => {
  const { A, a, b } = await pair(); const save = { rev: A.rev, recs: new Map([...A.recs].map(([k, v]) => [k, { ...v }])), old: A.old.slice() }; a.do((S) => { S.notes.after = 'written after the backup'; S.notes['h1-src'] = 'changed after the backup'; }); await same(A, a, b); A.rev = save.rev; A.recs = save.recs; A.old = save.old; A.epoch++; await same(A, a, b); eq([A.text('notes', 'note', 'after'), A.text('notes', 'note', 'h1-src')], ['written after the backup', 'changed after the backup'], 'newer work');
});
await check('a record that vanishes by a fault is not deleted in the account', async () => {
  const { A, a, b } = await pair(), n = A.live().length; a.do((S) => { for (const k of ['notes', 'topics', 'q', 'cards', 'mem', 'log', 'bm', 'lib', 'hl', 'err']) S[k] = a.inside({}); }); const e = await a.sync(); eq(e.state, 'ask', 'the reader is asked'); ok(e.gone > 20, 'gone ' + e.gone); eq(A.live().length, n, 'nothing was deleted'); eq((await a.E.answer(false)).state, 'synced', 'brought back'); await same(A, a, b); eq(A.live().length, n, 'still everything'); eq(a.S().notes, b.S().notes, 'notes are back');
  a.do((S) => { S.notes = a.inside({}); S.q = a.inside({}); S.topics = a.inside({}); S.mem = a.inside({}); }); eq((await a.sync()).state, 'ask', 'asked again'); await a.E.answer(true); eq(A.snaps[A.snaps.length - 1].kind, 'before-import', 'a backup before a large deletion'); await same(A, a, b); eq(Object.keys(b.S().notes).length, 0, 'deleted on the other device as well');
});
await check('restoring a file replaces the record, with a backup before it', async () => {
  const { A, a, b } = await pair(); const file = a.J.exportData(); ok(!/"ws":/.test(file), 'the file names the account'); a.do((S) => { S.notes.later = 'after the file'; }); await same(A, a, b); pass(5); a.J.importData(file); await a.sync(); const s = A.snaps[A.snaps.length - 1]; eq(s.kind, 'before-import', 'backup'); ok([...A.at(s.rev).values()].some((r) => r.i === 'later'), 'the backup holds what was replaced'); await same(A, a, b); eq(b.S().notes.later, undefined, 'exactly as in the file'); ok(!a.S().ws.all, 'the order is carried out once');
  a.J.resetAll(); await a.sync(); await same(A, a, b); eq(A.live().filter((r) => ['notes', 'saved_questions', 'test_attempts', 'bookmarks'].includes(r.c)).length, 0, 'emptied'); await a.line; const back = [...A.snaps].reverse().find((x) => x.kind === 'before-import'); await A.line('laptop', {})('restore_snapshot', { p_id: back.id }); await same(A, a, b); eq(b.S().notes, clone(JSON.parse(file).notes), 'and restored from the account');
});
await check('while the reader is writing, the screen is left alone', async () => { const { A, a, b } = await pair(); b.do((S) => { S.notes.w = 'phone'; S.notes.v = 'phone too'; }); await b.sync(); a.busy = true; a.do((S) => { S.notes.w = 'laptop is typing'; S.notes.u = 'sent at once'; }); eq((await a.sync()).state, 'held', 'held'); eq([a.S().notes.w, a.S().notes.v], ['laptop is typing', undefined], 'unchanged'); eq(A.text('notes', 'note', 'u'), 'sent at once', 'sending goes on'); await a.reload(); eq(a.S().notes.v, undefined, 'still busy'); a.busy = false; await same(A, a, b); eq(a.S().notes.v, 'phone too', 'nothing held is lost by a reload'); ok(A.conflicts.length === 1, 'both texts of the same note are kept'); });
await check('a record the account refuses is reported and not sent again and again', async () => { const { A, a } = await pair(); A.max = 20000; a.do((S) => { S.notes.big = 'x'.repeat(30000); S.notes.small = 'fits'; }); const e = await a.sync(); eq(Object.keys(e.refused), ['note|big'], 'refused'); eq(A.text('notes', 'note', 'small'), 'fits', 'the rest is stored'); const c = A.calls.length; await a.sync(); eq(A.calls.slice(c), ['sync_pull'], 'not sent again'); a.do((S) => { S.notes.big = 'shorter'; }); eq(Object.keys((await a.sync()).refused).length, 0, 'accepted after the change'); });
await check('a record written by a later version of the app stays in the account', async () => { const { A, a, b } = await pair(); await A.line('future', {})('sync_push', { p_changes: [{ c: 'notes', k: 'poem', i: '1', b: 0, d: { t: 'x' } }] }); for (let i = 0; i < 2; i++) { await a.sync(); await b.sync(); } await a.reload(); await a.sync(); eq(A.text('notes', 'poem', '1'), { t: 'x' }, 'still there'); });
await check('a device signed out from elsewhere stops and keeps its copy', async () => { const { A, a, b } = await pair(); A.devices.mobile = 'device-revoked'; b.do((S) => { S.notes.z = 'offline copy'; }); const e = await b.sync(); eq([e.state, e.why], ['stopped', 'device-revoked'], 'stopped'); const c = A.calls.length; await b.sync(); eq(A.calls.length, c, 'no further calls'); ok(b.S().notes.z && Object.keys(b.S().topics).length, 'the copy is still in the browser'); await a.sync(); eq(a.S().notes.z, undefined, 'nothing arrived'); });
await check('answers and test details that a browser drops for space stay in the account', async () => { const { A, a, b } = await pair(); const n = A.live().filter((r) => r.k === 'answers').length; a.do((S) => { S.att = S.att.filter((x) => x[1] > S.att[0][1]); S.mocks.slice(0, -2).forEach((m) => { delete m.d; }); }); await a.sync(); eq(A.live().filter((r) => r.k === 'answers').length, n, 'days with answers'); ok(A.live().filter((r) => r.k === 'mock' && JSON.parse(r.s).d).length >= 3, 'details of the tests'); const rev = A.rev; await a.reload(); await a.sync(); eq(A.rev, rev, 'nothing is written because of it'); await b.sync(); });
await check('undoing the move gives the account its earlier state', async () => { const { A, a } = await pair(); const c = device(A, 'tablet', rich({ variant: 'c' })); await c.open(); const before = new Map(A.live().map((r) => [r.id, r.s])); const r = await c.join(); eq(r.r.state, 'verified', 'moved'); await c.E.part(); await A.line('tablet', {})('undo_move', { p_batch: A.moves[A.moves.length - 1].id }); const now = new Map(A.live().map((x) => [x.id, x.s])); eq([...now].sort(), [...before].sort(), 'the account'); await same(A, a); ok(!c.S().ws, 'the browser is not connected any more'); });
await check('imported questions of two devices keep their answers', async () => {
  const q = (t) => ({ y: '2015', yr: 2015, q: t, o: ['a', 'b', 'c', 'd'], a: 1, u: 'H1' }), S1 = rich(), S2 = rich({ variant: 'b' }); S1.pyq = [q('Q one'), q('Q two')]; S2.pyq = [q('Q three'), q('Q one')]; S1.q['y|1'] = [5, 5, 100, 1, 0, 3, 1, 0]; S2.q['y|0'] = [2, 0, 100, 1, 0, 3, 1, 0]; S2.q['y|1'] = [9, 9, 100, 1, 0, 3, 1, 0]; delete S1.q['y|0'];
  const A = world(), a = device(A, 'laptop', S1), b = device(A, 'mobile', S2); await a.open(); await a.join(); await b.open(); await b.join(); await same(A, a, b); const at = (t) => a.S().pyq.findIndex((p) => p.q === t); eq(a.S().pyq.filter((p) => !p.gone).length, 3, 'three different questions'); eq([a.S().q['y|' + at('Q two')][0], a.S().q['y|' + at('Q three')][0], a.S().q['y|' + at('Q one')][0]], [5, 2, 9], 'answers belong to their question');
});
await check('three devices, a thousand steps, broken connections, reloads: one record in the end and no word lost', async () => {
  let seed = 7; const r = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const A = world(), ds = ['laptop', 'mobile', 'tablet'].map((n, i) => device(A, n, i ? null : rich({ days: 4, perDay: 3 }))); for (const d of ds) { await d.open(); await d.join(); } let word = 0, points = ds[0].S().xp; const words = [];
  for (let step = 0; step < 1000; step++) {
    const d = ds[r(3)], what = r(12);
    if (what < 4) d.do((S) => { const k = 'n' + r(6), w = 'w' + ++word + 'x'; words.push(w); S.notes[k] = S.notes[k] ? (r(2) ? S.notes[k] + '\n' + w : w + '\n' + S.notes[k]) : w; });
    else if (what < 6) d.do((S) => { const g = 1 + r(9); points += g; S.xp += g; }); else if (what === 6) d.do((S) => { S.marks.fav['h|h1-src|' + r(30)] = day(r(9)); }); else if (what === 7) d.do((S) => { S.vault.push(d.inside({ k: 'ev', r: String(r(40)), at: day(3) })); const seen = {}; S.vault = S.vault.filter((x) => { const id = x.k + x.r; if (seen[id]) return false; seen[id] = 1; return true; }); });
    else if (what === 8) { const m = r(4); d.net.down = m === 0; d.net.lose = m === 1 ? () => r(2) === 0 : null; } else if (what === 9 && r(3) === 0) { d.fails.base = r(4) === 0; await d.reload(); } else { d.busy = r(5) === 0; await d.sync(); }
  }
  for (const d of ds) { d.net.down = false; d.net.lose = null; d.busy = false; d.fails.base = false; } await same(A, ...ds); eq(ds.map((d) => d.S().xp), [points, points, points], 'points of all devices');
  const everything = JSON.stringify([ds[0].S().notes, A.conflicts, A.old]); const lost = words.filter((w) => !everything.includes(w)); eq(lost, [], 'words that are neither in a note, nor in a second version, nor in an earlier one');
  const present = JSON.stringify([ds[0].S().notes, A.conflicts]); const hidden = words.filter((w) => !present.includes(w)); ok(hidden.length === 0, `${hidden.length} of ${words.length} words are only in earlier versions: ${hidden.slice(0, 5)}`);
});
console.log(failed ? `${failed} of ${passed + failed} failed` : `all ${passed} passed`); process.exit(failed ? 1 : 0);
