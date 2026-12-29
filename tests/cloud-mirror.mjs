// Checks the simple form of the accounts, in which the database holds one row for each record (src/cloud/mirror.js): two
// and three devices, work without a connection, lost answers, interrupted saving, and a device that still runs the version
// of 25 December, which replaced records instead of joining them. Runs without a browser and without a database:
//   node tests/cloud-mirror.mjs [part of a name]
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { rich, day, num } from './fixtures/rich-record.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), files = ['src/brand.js', 'src/core/namespace.js', 'src/core/store.js', 'src/cloud/map.js', 'src/cloud/mirror.js'].map((f) => new vm.Script(readFileSync(join(root, f), 'utf8'), { filename: f }));
const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x))), only = process.argv[2] || '', KEY = 'ctrl-jrf-v1';
let clock = Date.parse('2026-12-20T06:00:00Z'), failed = 0, passed = 0; const pass = (min) => { clock += min * 60000; };

/* The row in the database. A request that finds another number changes nothing, as in the real table. */
function world() {
  const A = { row: null, calls: [], bytes: 0 }, cut = () => Object.assign(new Error('network'), { code: 'network' });
  A.table = (name, net) => {
    const line = (what, fn) => async (...a) => { await null; if (net.down) throw cut(); A.calls.push(name + ' ' + what); const r = fn(...a); if (net.lose && net.lose(what)) throw cut(); return r; };
    return {
      head: line('head', () => (A.row ? { rev: A.row.rev } : null)), read: line('read', () => (A.row ? { rev: A.row.rev, data: JSON.parse(A.row.text) } : null)),
      insert: line('insert', (d) => { if (A.row) return false; A.row = { rev: 1, text: JSON.stringify(d) }; return true; }),
      update: line('update', (d, rev) => { if (!A.row || A.row.rev !== rev) return false; A.row = { rev: rev + 1, text: JSON.stringify(d) }; A.bytes += A.row.text.length; return true; })
    };
  };
  A.data = () => JSON.parse(A.row.text); return A;
}
/* One browser with its own storage. `open` loads the page, `reload` loads it again from what was stored. */
function device(A, name, start) {
  const disk = new Map(), bases = new Map(), net = {}, D = { name, net, disk, bases, busy: false, fails: {}, applied: [], kept: [] };
  if (start) disk.set(KEY, JSON.stringify({ v: 1, ...start, savedAt: start.savedAt || clock }));
  D.open = async (uid = 'u1') => {
    const ctx = { console, setTimeout: () => 0, clearTimeout() {}, localStorage: { getItem: (k) => (disk.has(k) ? disk.get(k) : null), setItem: (k, v) => { if (D.fails.disk) throw new Error('full'); disk.set(k, String(v)); }, removeItem: (k) => disk.delete(k), key: (i) => [...disk.keys()][i], get length() { return disk.size; } }, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} }, now: () => clock };
    ctx.window = ctx; vm.createContext(ctx); vm.runInContext('Date.now = now;', ctx); files.forEach((s) => s.runInContext(ctx)); const J = (D.J = ctx.JRF), C = (D.C = J.cloud);
    const inside = (D.inside = (x) => vm.runInContext('(' + JSON.stringify(x) + ')', ctx)), T = A.table(name, net), wrap = (f) => (...a) => f(...a).then((r) => inside(r), (e) => { throw inside({ code: e.code, message: e.message }); });
    D.E = C.mirror({ device: name, record: () => J.S(), again: () => J.refresh(), store: () => { J.save(true); return J.kept(); }, now: () => clock, busy: () => D.busy, applied: (l) => D.applied.push(...l.map((x) => x.id)), keep: (why, txt) => { D.kept.push(why); J.keepCopy(why, txt); }, table: { head: wrap(T.head), read: wrap(T.read), insert: wrap(T.insert), update: wrap(T.update) },
      base: { load: async (g) => (bases.has(g) ? inside(clone(bases.get(g))) : null), save: async (g, meta, rows) => { if (D.fails.base) throw new Error('base'); const b = bases.get(g) || { rows: {} }; for (const id in rows) if (rows[id]) b.rows[id] = clone(rows[id]); else delete b.rows[id]; b.meta = clone(meta); bases.set(g, b); }, drop: async (g) => { bases.delete(g); } } });
    D.how = await D.E.start(uid); return D;
  };
  D.reload = () => D.open(); D.S = () => D.J.S(); D.do = (fn) => { pass(1); fn(D.J.S()); D.J.save(true); D.E.saved(); }; D.sync = () => D.E.now(); D.recs = () => D.C.records(D.J.S());
  D.join = async () => { const look = await D.E.compare(), r = await D.E.connect(); return { look, r }; };
  /* starts and connects, as the app does when the reader has signed in */
  D.enter = async () => { await D.open(); if (D.how === 'new') return D.join(); };
  return D;
}
/* The sync of the version of 25 December, as it was on the website: the record saved last replaces the other one */
function former(A, name, start) {
  const T = A.table(name, {}), D = { name, S: clone(start || { v: 1, profile: {}, prefs: {}, marks: {}, topics: {}, q: {}, log: {}, notes: {}, att: [], xp: 0 }) }; D.S.savedAt = clock;
  D.do = (fn) => { pass(1); fn(D.S); D.S.savedAt = clock; };
  D.sync = async () => {
    pass(0.1); const r = await T.read(), local = clone(D.S); if (!r) { await T.insert(local); return 'wrote'; }
    if ((r.data.savedAt || 0) > (local.savedAt || 0)) { D.S = r.data; D.S.savedAt = clock; return 'took'; } A.row = { rev: r.rev + 1, text: JSON.stringify(local) }; return 'wrote';
  };
  return D;
}
function sort(x) { return Array.isArray(x) ? x.map(sort) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sort(x[k])])) : x; }
function eq(a, b, what) { const s = (x) => JSON.stringify(sort(clone(x))); if (s(a) !== s(b)) throw new Error(`${what}: expected ${s(b)}, found ${s(a)}`); }
const ok = (v, what) => { if (!v) throw new Error(what); };
async function check(name, fn) { if (only && !name.includes(only)) return; try { await fn(); passed++; console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String((e && e.stack) || JSON.stringify(e)).slice(0, 900)); } }
/* everything on all devices and in the account is the same, and one more round changes nothing */
async function same(A, ...ds) {
  for (let i = 0; i < 3; i++) for (const d of ds) { const e = await d.sync(); ok(e.state === 'synced', `${d.name} is ${e.state} ${e.why}`); }
  const rev = A.row.rev; for (let i = 0; i < 2; i++) for (const d of ds) await d.sync(); ok(A.row.rev === rev, 'the devices keep writing although nothing changes');
  const d0 = ds[0], T = d0.C.records(d0.J.normalize(d0.inside((({ sync, ...x }) => x)(A.data()))));
  for (const d of ds) { const R = d.recs(), diff = [...new Set([...Object.keys(R), ...Object.keys(T)])].filter((id) => (R[id] || {}).s !== (T[id] || {}).s && !/^(view|answers|mock)\|/.test(id)); if (diff.length) throw new Error(`${d.name} differs from the account in ${diff.length}: ${diff.slice(0, 4).map((id) => `${id}: ${(R[id] || {}).s} | ${(T[id] || {}).s}`).join(' ; ').slice(0, 700)}`); }
}
/* two devices with one account and the same record */
async function pair(start = rich()) { const A = world(), a = device(A, 'laptop', start), b = device(A, 'mobile'); await a.enter(); await b.enter(); await same(A, a, b); return { A, a, b }; }
const total = (S) => Object.values(S.log).reduce((n, l) => n + l.q, 0);

await check('a second device takes over the record and does not replace it by its empty one', async () => {
  const A = world(), start = rich({ days: 20, perDay: 10 }); start.savedAt = clock - 36e5; const a = device(A, 'laptop', start); await a.enter(); eq(total(A.data()), 200, 'in the account'); ok(A.data().sync.rev === A.row.rev && A.data().v === 1, 'the mark');
  pass(5); const b = device(A, 'mobile'); await b.open(); b.do((S) => { S.prefs.size = 21; }); eq(b.how, 'new', 'never connected'); const { look } = await b.join(); ok(look.blank && look.used > 100, 'an unused record'); eq([total(b.S()), total(a.S()), total(A.data())], [200, 200, 200], 'answers'); eq(b.S().prefs, a.S().prefs, 'settings come from the account'); await same(A, a, b); eq([b.S().notes, b.S().att.length], [a.S().notes, a.S().att.length], 'notes and answers');
});
await check('two used records become one, and the first connection is proved', async () => {
  const S1 = rich({ variant: 'a' }), S2 = rich({ variant: 'b' }); S1.marks.fav = {}; S2.marks.fav = {}; for (let i = 0; i < 100; i++) S1.marks.fav['h|h1-src|' + i] = day(3); for (let i = 60; i < 130; i++) S2.marks.fav['h|h1-src|' + i] = day(3); S1.notes = { 'h1-src': 'Laptop note', 'h2-ind': 'Only on the laptop' }; S2.notes = { 'h1-src': 'Phone note', 'h3-mau': 'Only on the phone' };
  const A = world(), a = device(A, 'laptop', S1), b = device(A, 'mobile', S2); const one = await a.enter(); ok(one.look.empty, 'nothing in the account yet'); eq(one.r.state, 'verified', 'the first move'); const two = await b.enter(); eq(two.r.state, 'verified', 'the second move'); ok(!two.look.blank && two.look.sum.notes.total > 0, 'the summary'); await same(A, a, b);
  eq(Object.keys(a.S().marks.fav).length, 130, 'saved questions'); eq([a.S().notes['h2-ind'], b.S().notes['h3-mau']], ['Only on the laptop', 'Only on the phone'], 'notes of one device'); ok(/Laptop note/.test(a.S().notes['h1-src']) && /Phone note/.test(a.S().notes['h1-src']), 'both versions of one note: ' + a.S().notes['h1-src']); eq(total(a.S()), 96, 'answers of the same days are not counted twice');
});
await check('work moves from the laptop to the phone and back', async () => {
  const { A, a, b } = await pair(); a.do((S) => { S.notes['h5-new'] = 'Written on the laptop'; S.prefs.skin = 'meadow'; }); await a.sync(); await b.sync(); eq([b.S().notes['h5-new'], b.S().prefs.skin], ['Written on the laptop', 'meadow'], 'on the phone'); const fav = Object.keys(b.S().marks.fav)[0];
  b.do((S) => { S.notes['h5-new'] += '\nContinued on the phone'; delete S.marks.fav[fav]; S.dump.splice(0, 1); }); await b.sync(); await a.sync(); eq([a.S().notes['h5-new'], a.S().marks.fav[fav], a.S().dump.length], ['Written on the laptop\nContinued on the phone', undefined, 1], 'continued, and deleted'); await same(A, a, b);
});
await check('without a connection both devices keep working, and everything is there afterwards', async () => {
  const { A, a, b } = await pair(); const note = 'Harappa\nMohenjodaro\nDholavira', fresh = (S, n, D) => { const l = S.log[day(14)] = S.log[day(14)] || D.inside({ q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }); l.q += n; l.xp += 10 * n; S.xp += 10 * n; S.q['h|h9-x|1'] = S.q['h|h9-x|1'] || D.inside([0, 0, 0, 0, 0, 0, 0, 0]); S.q['h|h9-x|1'][0] += n; };
  a.do((S) => { S.notes['h1-src'] = note; }); await same(A, a, b); a.net.down = b.net.down = true; const xp = a.S().xp;
  a.do((S) => { S.notes['h1-src'] = note.replace('Harappa', 'Harappa on the Ravi'); S.notes['h4-del'] = 'The Slave dynasty'; fresh(S, 4, a); }); b.do((S) => { S.notes['h1-src'] = note.replace('Dholavira', 'Dholavira in Kachchh'); S.notes['h4-del'] = 'The Khalji revolution'; fresh(S, 3, b); });
  eq((await a.sync()).state, 'waiting', 'no connection'); await b.sync(); await a.reload(); await b.reload(); a.net.down = b.net.down = false; await same(A, a, b);
  eq(a.S().notes['h1-src'], 'Harappa on the Ravi\nMohenjodaro\nDholavira in Kachchh', 'different lines are joined'); ok(/Slave/.test(a.S().notes['h4-del']) && /Khalji/.test(a.S().notes['h4-del']), 'two versions of one line: ' + a.S().notes['h4-del']); eq([a.S().log[day(14)].q, a.S().xp, a.S().q['h|h9-x|1'][0]], [7, xp + 70, 7], 'a day begun on both devices is added up');
});
await check('two devices that count the same amount have counted it twice', async () => {
  const { A, a, b } = await pair(), xp = a.S().xp, more = (S) => { S.xp += 10; S.log[day(11)].q += 1; }, q = a.S().log[day(11)].q; a.do(more); b.do(more); await same(A, a, b); eq([a.S().xp, b.S().xp, a.S().log[day(11)].q], [xp + 20, xp + 20, q + 2], 'both count');
});
await check('deleting, and deleting against changing', async () => {
  const { A, a, b } = await pair(); a.do((S) => { S.notes.x1 = 'to delete'; S.notes.x2 = 'to delete too'; }); await a.sync(); await b.sync(); a.do((S) => { delete S.notes.x1; delete S.notes.x2; }); b.do((S) => { S.notes.x2 = 'changed meanwhile'; }); await a.sync(); await same(A, a, b); eq([a.S().notes.x1, b.S().notes.x1, a.S().notes.x2], [undefined, undefined, 'changed meanwhile'], 'deleted on both, and the change is kept'); a.do((S) => { S.notes.x1 = 'written again'; }); await same(A, a, b); eq(b.S().notes.x1, 'written again', 'a deleted note written again');
});
await check('an answer lost on the way does not count anything twice', async () => {
  const { A, a, b } = await pair(), xp = a.S().xp, lose = (w) => w === 'update'; a.do((S) => { S.xp += 10; S.notes.lost = 'once'; }); a.net.lose = lose; eq((await a.sync()).state, 'waiting', 'lost'); a.net.lose = null; a.do((S) => { S.xp += 5; }); b.do((S) => { S.xp += 100; }); await b.sync(); await same(A, a, b); eq([a.S().xp, b.S().xp, a.S().notes.lost], [xp + 115, xp + 115, 'once'], 'the other device wrote in between');
  a.do((S) => { S.xp += 1; }); a.net.lose = lose; await a.sync(); a.net.lose = null; await a.reload(); await same(A, a, b); eq(b.S().xp, xp + 116, 'after a reload'); a.do((S) => { S.xp += 1; }); a.net.lose = lose; await a.sync(); a.net.lose = null; b.do((S) => { S.xp += 2; }); await b.sync(); await a.reload(); a.do((S) => { S.xp += 4; }); await same(A, a, b); eq(b.S().xp, xp + 123, 'after a reload and a change elsewhere');
  const W = world(), c = device(W, 'new', rich()); c.net.lose = (w) => w === 'insert'; await c.enter().catch(() => {}); c.net.lose = null; await c.reload(); await same(W, c); eq(W.data().xp, c.S().xp, 'the very first version');
});
await check('saving that is interrupted at any point loses nothing', async () => {
  const { A, a, b } = await pair(); b.do((S) => { S.notes.p1 = 'from the phone'; }); await b.sync(); a.fails.base = true; a.do((S) => { S.notes.l1 = 'from the laptop'; }); await a.sync(); a.fails.base = false; await a.reload(); await same(A, a, b); eq([a.S().notes.p1, b.S().notes.l1], ['from the phone', 'from the laptop'], 'the base was not stored'); const xp = a.S().xp;
  const old = new Map(a.disk); a.do((S) => { S.notes.l2 = 'second'; S.xp += 10; }); b.do((S) => { S.notes.p2 = 'phone second'; }); await b.sync(); await a.sync(); a.disk.clear(); old.forEach((v, k) => a.disk.set(k, v)); await a.reload(); await same(A, a, b); eq([a.S().notes.l2, a.S().notes.p2, b.S().notes.l2, a.S().xp], ['second', 'phone second', 'second', xp + 10], 'an older record beside a newer base is not taken for deletions');
  a.fails.disk = true; a.do((S) => { S.notes.l3 = 'no room'; }); eq((await a.sync()).state, 'full', 'storage is full'); ok(!('l3' in A.data().notes), 'nothing is sent that this browser could not store'); a.fails.disk = false; await same(A, a, b); eq(b.S().notes.l3, 'no room', 'and it follows when there is room');
});
await check('a record that vanishes by a fault is not deleted anywhere', async () => {
  const { A, a, b } = await pair(), n = Object.keys(b.recs()).length; a.do((S) => { for (const k of ['notes', 'topics', 'q', 'cards', 'mem', 'log', 'bm', 'lib', 'hl', 'err']) S[k] = a.inside({}); }); await same(A, a, b); eq([Object.keys(a.recs()).length, Object.keys(b.recs()).length], [n, n], 'lost in the browser, brought back from the account');
  const P = A.data(); P.notes = {}; P.q = {}; P.topics = {}; P.log = {}; P.cards = {}; P.sync.rev = A.row.rev + 1; A.row = { rev: A.row.rev + 1, text: JSON.stringify(P) }; await same(A, a, b); eq(Object.keys(b.recs()).length, n, 'lost in the account, brought back from the browsers');
});
await check('restoring a file and emptying the record reach every device, also one that was away', async () => {
  const { A, a, b } = await pair(), file = a.J.exportData(); ok(!/"(ws|sync)":/.test(file), 'the file names the account'); a.do((S) => { S.notes.later = 'after the file'; }); await same(A, a, b); pass(5); a.J.importData(file); await same(A, a, b); eq(b.S().notes.later, undefined, 'exactly as in the file'); ok(!a.S().ws.all, 'the order is carried out once');
  b.net.down = true; b.do((S) => { S.notes.offline = 'written without a connection'; }); a.J.resetAll(); await a.sync(); for (let i = 0; i < 40; i++) { a.do((S) => { S.notes['n' + i] = 'after the new start'; }); await a.sync(); } b.net.down = false; await same(A, a, b); eq([Object.keys(b.S().topics).length, total(b.S()), Object.keys(b.S().notes).length, b.S().notes.offline], [0, 0, 41, 'written without a connection'], 'emptied, and the new work of both stays');
});
await check('beside a device that still runs the version of 25 December nothing is lost', async () => {
  for (const order of [0, 1, 2]) {
    const A = world(), start = rich({ days: 20, perDay: 10 }), old = former(A, 'old laptop', start), b = device(A, 'mobile'); await old.sync(); eq(A.row.rev, 1, 'written by the old version'); await b.enter(); eq(total(b.S()), 200, 'taken over');
    b.do((S) => { S.notes.phone = 'from the phone'; S.log[day(3)].q += 5; }); if (order !== 1) await b.sync(); old.do((S) => { S.notes.laptop = 'from the old version'; S.log[day(2)].q += 3; }); await old.sync(); if (order === 2) { old.do((S) => { S.xp += 1; }); await old.sync(); }
    await b.sync(); eq([b.S().notes.phone, b.S().notes.laptop, total(b.S())], ['from the phone', 'from the old version', 208], 'on the phone, order ' + order); eq(total(A.data()), 208, 'in the account'); await old.sync(); await b.sync(); await old.sync(); eq([old.S.notes.phone, total(old.S)], ['from the phone', 208], 'on the old device'); const c = A.calls.length; await b.sync(); ok(A.calls.length - c <= 2, 'no quarrel');
  }
});
await check('an account that the version of 25 December has emptied is filled again', async () => {
  const A = world(), empty = former(A, 'phone'); await empty.sync(); eq(total(A.data()), 0, 'empty'); const a = device(A, 'laptop', rich({ days: 20, perDay: 10 })); await a.enter(); eq([total(a.S()), total(A.data())], [200, 200], 'nothing is taken from the laptop'); await empty.sync(); await empty.sync(); eq(total(empty.S), 200, 'and the phone receives it');
});
await check('a copy that holds more than the record can be joined with it, twice without harm', async () => {
  const A = world(), a = device(A, 'laptop', rich({ days: 20, perDay: 10 })); await a.open(); a.J.keepCopy('weekly copy'); a.J.keepCopy('before cloud sync restore'); a.J.S().ws = undefined; const full = a.J.exportData(); a.J.importData(JSON.stringify({ v: 1, profile: {}, prefs: { size: 20 }, marks: {}, notes: { new: 'written since' } })); for (let i = 0; i < 6; i++) a.J.keepCopy('before cloud sync restore'); eq(a.J.copies().map((c) => c.q), [0, 0, 200], 'the fullest copy is never pushed out');
  const l = a.J.lostCopy(); eq([l.q, l.i], [200, 2], 'it is found'); const n = a.C.merge(a.S(), JSON.parse(a.J.copies()[l.i].data)); ok(n > 100, 'joined'); eq([total(a.S()), a.S().notes.new, a.S().notes['h1-src'], a.S().prefs.size], [200, 'written since', JSON.parse(full).notes['h1-src'], 20], 'the present work and settings stay'); a.J.save(true); eq([a.J.lostCopy(), a.C.merge(a.S(), JSON.parse(full))], [null, 0], 'and that is all');
});
await check('while the reader is busy the screen is left alone, and the account is not asked again and again', async () => {
  const { A, a, b } = await pair(); b.do((S) => { S.notes.w = 'phone'; S.notes.v = 'phone too'; }); await b.sync(); a.busy = true; a.do((S) => { S.notes.w = 'laptop is typing'; }); eq((await a.sync()).state, 'held', 'held'); eq([a.S().notes.w, a.S().notes.v], ['laptop is typing', undefined], 'unchanged'); const c = A.calls.length; for (let i = 0; i < 5; i++) await a.sync(); eq(A.calls.length, c, 'requests while waiting'); await a.reload(); eq(a.S().notes.v, undefined, 'still busy'); a.busy = false; await same(A, a, b); eq(a.S().notes.v, 'phone too', 'nothing held is lost'); ok(/phone/.test(a.S().notes.w) && /typing/.test(a.S().notes.w), 'both texts of the note');
});
await check('few and small requests', async () => {
  const { A, a, b } = await pair(); let c = A.calls.length; a.E.look(); await a.sync(); eq(A.calls.slice(c), ['laptop head'], 'a look without news'); c = A.calls.length; a.do((S) => { S.notes.one = 'x'; }); a.E.leave(); await a.E.leave(); await new Promise((r) => setTimeout(r, 20)); eq(A.calls.slice(c), ['laptop update'], 'one change, one request'); c = A.calls.length; a.do((S) => { S.recent = a.inside(['today', 'learn-h2-ind', 'practice']); }); a.E.kick(0); await b.sync(); ok(!A.calls.slice(c).includes('laptop update'), 'pages looked at are not worth a request of their own');
});
await check('a row that was removed is not made again without the reader', async () => { const { A, a, b } = await pair(); A.row = null; const e = await a.sync(); eq([e.state, e.why], ['stopped', 'account-empty'], 'stopped'); eq(A.row, null, 'still removed'); ok(Object.keys(a.S().topics).length, 'the copy stays in the browser'); const c = A.calls.length; await a.sync(); eq(A.calls.length, c, 'no further requests'); await b.E.part(); await b.join(); ok(A.row && total(A.data()) === 96, 'stored again when the reader wants it'); });
await check('imported questions of two devices keep their answers', async () => {
  const q = (t) => ({ y: '2015', yr: 2015, q: t, o: ['a', 'b', 'c', 'd'], a: 1, u: 'H1' }), S1 = rich(), S2 = rich({ variant: 'b' }); S1.pyq = [q('Q one'), q('Q two')]; S2.pyq = [q('Q three'), q('Q one')]; S1.q['y|1'] = [5, 5, 100, 1, 0, 3, 1, 0]; S2.q['y|0'] = [2, 0, 100, 1, 0, 3, 1, 0]; S2.q['y|1'] = [9, 9, 100, 1, 0, 3, 1, 0]; delete S1.q['y|0']; const at = (d, t) => d.S().pyq.findIndex((p) => p.q === t);
  const A = world(), a = device(A, 'laptop', S1), b = device(A, 'mobile', S2); await a.enter(); await b.enter(); await same(A, a, b); eq(a.S().pyq.filter((p) => !p.gone).length, 3, 'three different questions'); eq(['Q two', 'Q three', 'Q one'].map((t) => a.S().q['y|' + at(a, t)][0]), [5, 2, 9], 'answers belong to their question');
  const n = a.S().pyq.length; a.do((S) => { S.pyq.push(a.inside(q('Q laptop'))); S.q['y|' + n] = a.inside([1, 1, 100, 1, 0, 3, 0, 0]); }); b.do((S) => { S.pyq.push(b.inside(q('Q phone'))); S.q['y|' + n] = b.inside([4, 1, 100, 1, 0, 3, 0, 0]); }); await same(A, a, b); eq(['Q laptop', 'Q phone'].map((t) => b.S().q['y|' + at(b, t)][0]), [1, 4], 'also those imported at the same time later on');
});
await check('long lists of answers are shortened without a quarrel', async () => {
  const S = rich({ days: 3 }); S.att = []; for (let i = 0; i < 6000; i++) S.att.push(['h|x|' + i, num(day(0)) + Math.floor(i / 100), 1, 0, 9, 0, 0, 'p', 'H1', 0, '', 1]); const { A, a, b } = await pair(S); const add = (d, t, n) => d.do((R) => { for (let i = 0; i < n; i++) R.att.push(d.inside(['h|' + t + '|' + i, num(day(70)), 1, 0, 9, 0, 0, 'p', 'H1', 0, '', 1])); R.att.splice(0, R.att.length - 6000); }); add(a, 'one', 150); add(b, 'two', 70); await same(A, a, b);
  for (const d of [a, b]) { const t = d.S().att.map((x) => x[0]); ok(t.filter((x) => /one/.test(x)).length === 150 && t.filter((x) => /two/.test(x)).length === 70 && t.length <= 6000, d.name + ' holds the new answers of both'); }
});
await check('without a storage for the base nothing is lost either', async () => { const A = world(), a = device(A, 'laptop', rich()), b = device(A, 'mobile'); a.fails.base = b.fails.base = true; await a.enter(); await b.enter(); a.do((S) => { S.notes.a = 'one'; S.xp += 10; }); b.do((S) => { S.notes.b = 'two'; }); await a.sync(); await a.reload(); await b.reload(); await same(A, a, b); eq([b.S().notes.a, a.S().notes.b], ['one', 'two'], 'both notes'); });
for (const seed0 of [7, 11, 23]) await check(`three devices, six hundred steps, broken connections, reloads, seed ${seed0}: one record in the end, no word and no point lost`, async () => {
  let seed = seed0; const r = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const A = world(), ds = ['laptop', 'mobile', 'tablet'].map((n, i) => device(A, n, i ? null : rich({ days: 4, perDay: 3 }))); for (const d of ds) await d.enter(); let word = 0, points = ds[0].S().xp; const words = [];
  for (let step = 0; step < 600; step++) {
    const d = ds[r(3)], what = r(12);
    if (what < 4) d.do((S) => { const k = 'n' + r(6), w = 'w' + ++word + 'x'; words.push(w); S.notes[k] = S.notes[k] ? (r(2) ? S.notes[k] + '\n' + w : w + '\n' + S.notes[k]) : w; });
    else if (what < 6) d.do((S) => { const g = 1 + r(9); points += g; S.xp += g; }); else if (what === 6) d.do((S) => { S.marks.fav['h|h1-src|' + r(30)] = day(r(9)); });
    else if (what === 7) { const m = r(4); d.net.down = m === 0; d.net.lose = m === 1 ? () => r(2) === 0 : null; } else if (what === 8 && r(3) === 0) await d.reload(); else { d.busy = r(5) === 0; await d.sync(); }
  }
  for (const d of ds) { d.net.down = false; d.net.lose = null; d.busy = false; } await same(A, ...ds); eq(ds.map((d) => d.S().xp), [points, points, points], 'points of all devices'); const all = JSON.stringify(ds[0].S().notes), lost = words.filter((w) => !all.includes(w)); eq(lost, [], 'words that are in no note');
});
console.log(failed ? `${failed} of ${passed + failed} failed` : `all ${passed} passed`); process.exit(failed ? 1 : 0);
