// Checks that several windows of one browser can work on the same record and nothing of it is lost: what each window counts is
// added up, what each one writes stays, what one removes is gone. Runs without a browser: node tests/windows.mjs
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { rich } from './fixtures/rich-record.mjs';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), files = ['src/brand.js', 'src/core/namespace.js', 'src/core/store.js'].map((f) => new vm.Script(readFileSync(join(root, f), 'utf8'), { filename: f }));
let failed = 0, passed = 0, clock = Date.parse('2026-12-20T06:00:00Z'); const KEY = 'ctrl-jrf-v1', DAY = '2026-12-20', clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
/* one window; all windows of a browser share its storage, and each has its own session */
const store = (m) => ({ getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); }, removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i], get length() { return m.size; } });
function open(disk, storage = store(disk)) {
  const own = new Map();
  const ctx = { console, setTimeout: () => 0, clearTimeout() {}, localStorage: storage, sessionStorage: store(own), now: () => (clock += 1000) }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext('Date.now = now;', ctx); files.forEach((s) => s.runInContext(ctx));
  const J = ctx.JRF, w = { J, joined: 0, S: () => J.S(), look: () => J.refresh(), do: (fn) => { fn(J.S(), J); J.save(true); return w; } }; J.on('joined', (n) => { w.joined += n; }); return w;
}
const browser = (start) => new Map([[KEY, JSON.stringify({ ...rich({ days: 4, perDay: 5 }), ...start })]]), stored = (disk) => JSON.parse(disk.get(KEY));
const sort = (x) => (Array.isArray(x) ? x.map(sort) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sort(x[k])])) : x);
function eq(a, b, what) { const s = (x) => JSON.stringify(sort(clone(x))); if (s(a) !== s(b)) throw new Error(`${what}: expected ${String(s(b)).slice(0, 400)}, found ${String(s(a)).slice(0, 400)}`); }
function check(name, fn) { try { fn(); passed++; console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + String(e && e.stack).slice(0, 700)); } }

check('a window that was left open does not put an old record over a new one', () => {
  const disk = browser(), old = open(disk), now = open(disk); now.do((S) => { S.notes['h9-gan'] = 'New'; S.xp += 100; S.topics['h9-gan'] = { st: 2, stage: 0, next: DAY, learnedAt: DAY, revs: 0, h: [] }; delete S.notes['h2-ind']; });
  const want = clone(now.S()); old.do(() => {}); const s = stored(disk); for (const o of [s, want]) { delete o.savedAt; delete o.by; } eq(s, want, 'the record after the old window has saved without a change'); eq(old.S().notes['h9-gan'], 'New', 'the old window knows the note');
});
check('equal and different counts of two windows are added up', () => {
  const disk = browser({ xp: 10, q: { a: [2, 1, 5, 1, 9, 2, 0, 1] }, cards: { c: [1, 9, 3, 1, 2, 5] }, log: { [DAY]: { q: 4, c: 2, xp: 8, min: 3, learned: ['x'], revised: 0, cards: 0, u: { H1: [4, 2] }, types: {}, act: { quiz: 3 } } } }), a = open(disk), b = open(disk);
  for (const w of [a, b]) w.do((S) => { const l = S.log[DAY]; S.xp += 5; l.q += 1; l.min += 1.5; l.u.H1[0] += 1; l.act.quiz += 2; l.act.cards = (l.act.cards || 0) + 1; S.q.a[0] += 1; S.q.a[1] += 1; S.q.a[2] = 6; S.cards.c[2] += 1; });
  b.do((S) => { S.log[DAY].learned.push('y'); }); a.do((S) => { S.log[DAY].learned.push('z'); S.log[DAY].q += 2; }); const s = stored(disk), l = s.log[DAY]; eq([s.xp, l.q, l.min, l.u.H1, l.act, s.q.a.slice(0, 3), s.cards.c[2]], [20, 8, 6, [6, 2], { quiz: 7, cards: 2 }, [4, 3, 6], 5], 'counts'); eq(l.learned.slice().sort(), ['x', 'y', 'z'], 'topics of the day');
});
check('lists keep the entries of both windows, and what one removes is gone', () => {
  const disk = browser({ dump: [{ t: 'one', day: DAY }, { t: 'two', day: DAY }], marks: { fav: { p: DAY, q: DAY }, rev: {}, amb: {}, later: {}, note: {}, col: { Set: ['p', 'q'] } } }), a = open(disk), b = open(disk);
  a.do((S) => { S.dump.push({ t: 'from a', day: DAY }); delete S.marks.fav.p; S.marks.col.Set.push('r'); }); b.do((S) => { S.dump.push({ t: 'from b', day: DAY }); S.dump.shift(); S.marks.fav.s = DAY; S.marks.col.Set = S.marks.col.Set.filter((x) => x !== 'q'); });
  const s = stored(disk); eq(s.dump.map((x) => x.t).sort(), ['from a', 'from b', 'two'], 'quick notes'); eq(Object.keys(s.marks.fav).sort(), ['q', 's'], 'saved questions'); eq(s.marks.col.Set, ['p', 'r'], 'a collection'); a.look(); eq(a.S().dump, s.dump, 'the first window after a look');
});
check('two versions of a note both stay readable', () => {
  const disk = browser({ notes: { n: 'Harappa\nMohenjodaro\nDholavira' } }), a = open(disk), b = open(disk); a.do((S) => { S.notes.n = S.notes.n.replace('Harappa', 'Harappa on the Ravi'); }); b.do((S) => { S.notes.n = S.notes.n.replace('Dholavira', 'Dholavira in Kachchh'); }); eq(stored(disk).notes.n, 'Harappa on the Ravi\nMohenjodaro\nDholavira in Kachchh', 'different lines');
  a.look(); a.do((S) => { S.notes.n = 'Written in the first'; }); b.do((S) => { S.notes.n = 'Written in the second'; }); eq(/first/.test(stored(disk).notes.n) && /second/.test(stored(disk).notes.n), true, 'the same lines');
});
check('replacing or deleting the record is not undone by the other window', () => {
  const disk = browser(), a = open(disk), b = open(disk); b.do((S) => { S.xp += 50; S.notes.late = 'x'; }); a.do((S, J) => { J.resetAll(); }); eq([stored(disk).xp, Object.keys(stored(disk).notes).length, stored(disk).att.length], [0, 0, 0], 'after deleting'); b.do((S) => { S.notes.after = 'new'; }); eq([stored(disk).xp, stored(disk).notes, stored(disk).att.length], [0, { after: 'new' }, 0], 'after the other window has saved');
});
check('a record removed in one window is not written again by the other', () => {
  const disk = browser(), a = open(disk); a.J.accounts.create('Reader One'); const b = open(disk); b.S(); a.J.accounts.forget('main'); eq(disk.has(KEY), false, 'removed'); b.do((S) => { S.xp += 1; }); eq(disk.has(KEY), false, 'still removed');
});
check('four windows and two thousand steps: every count and every line is there', () => {
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return Math.floor((seed / 0x7fffffff) * n); }, disk = browser({ xp: 0, log: {}, q: {}, notes: { n: 'Start' }, marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} }, att: [], dump: [] }), W = [0, 1, 2, 3].map(() => open(disk)); let xp = 0, n = 0; const fav = new Set(), lines = new Set(['Start']), q = {}, dump = new Set();
  for (let i = 0; i < 2000; i++) {
    const k = rnd(4), w = W[k], id = 'q' + rnd(12);
    switch (rnd(8)) {
      case 0: w.do((S) => { S.xp += 2; S.log[DAY] = S.log[DAY] || { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }; S.log[DAY].q += 1; }); xp += 2; n++; break;
      case 1: w.do((S) => { const o = S.q[id] = S.q[id] || [0, 0, 0, 1, 0, 1, 0, 0]; o[0] += 1; o[2] = i; }); q[id] = (q[id] || 0) + 1; break;
      case 2: w.do((S) => { S.marks.fav['f' + i] = DAY; }); fav.add('f' + i); break;
      case 3: { const x = [...fav][rnd(fav.size || 1)]; w.look(); if (x) { w.do((S) => { delete S.marks.fav[x]; }); fav.delete(x); } break; }
      case 4: if (i % 9 === 0) { w.look(); w.do((S) => { S.notes.n += '\nline ' + i; }); lines.add('line ' + i); } break;
      case 5: w.do((S) => { S.dump.push({ t: 'd' + i, day: DAY }); }); dump.add('d' + i); break;
      case 6: w.look(); break;
      case 7: if (rnd(6) === 0) W[k] = open(disk); break;                      // the window is closed and opened again
    }
  }
  W.forEach((w) => w.do(() => {})); W.forEach((w) => w.look()); const s = stored(disk); eq([s.xp, s.log[DAY].q], [xp, n], 'points and questions'); eq(Object.fromEntries(Object.entries(s.q).map(([k, v]) => [k, v[0]])), q, 'attempts'); eq(Object.keys(s.marks.fav).sort(), [...fav].sort(), 'saved questions'); eq(s.notes.n.split('\n').sort(), [...lines].sort(), 'lines of the note'); eq(s.dump.map((x) => x.t).sort(), [...dump].sort(), 'quick notes'); W.forEach((w) => eq(w.S().q, s.q, 'every window reads the same'));
});
/* A browser in which every window has a process of its own. What a window stores is seen by itself at once, by the disk and the other
   windows some moments later, in the order in which it arrives. While something of its own is still on the way, a window goes on
   seeing that instead of what comes in. */
function lagging(start, count, rnd) {
  const disk = browser(start), W = [];
  for (let i = 0; i < count; i++) {
    const x = { cache: new Map(disk), out: [], in: [], wait: {} }, put = (k, v) => { if (v === null) x.cache.delete(k); else x.cache.set(k, v); x.wait[k] = (x.wait[k] || 0) + 1; x.out.push([k, v]); };
    x.w = open(disk, { ...store(x.cache), setItem: (k, v) => put(k, String(v)), removeItem: (k) => { if (x.cache.has(k)) put(k, null); }, key: (n) => [...x.cache.keys()][n] }); W.push(x);
  }
  const set = (m, k, v) => { if (v === null) m.delete(k); else m.set(k, v); };
  const sent = (x) => { const [k, v] = x.out.shift(); set(disk, k, v); for (const y of W) y.in.push([k, v, y === x]); };
  const told = (x) => { const [k, v, self] = x.in.shift(); if (self) { x.wait[k]--; return; } if (!x.wait[k]) set(x.cache, k, v); x.w.J.heard(k, v); if (rnd(2)) x.w.look(); };
  const step = () => { const l = [...W.filter((x) => x.out.length).map((x) => () => sent(x)), ...W.filter((x) => x.in.length).map((x) => () => told(x))]; if (l.length) l[rnd(l.length)](); return l.length; };
  /* Some steps. After a series of a few actions, everything arrives: people act in one window at a time, and the delay is short. */
  let left = 1 + rnd(8); const calm = () => { while (step()); }, some = (n) => { for (let k = rnd(n); k > 0; k--) step(); if (!--left) { calm(); left = 1 + rnd(8); } };
  return { disk, W: W.map((x) => x.w), step, some, calm };
}
const random = (seed) => (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return Math.floor((seed / 0x7fffffff) * n); };
check('two windows that store at the same moment lose nothing and count nothing twice', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const rnd = random(seed), B = lagging({ xp: 0, log: {}, q: {}, dump: [], notes: { n: 'Start' }, marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} } }, 2, rnd); let xp = 0, n = 0; const q = {}, fav = new Set(), dump = new Set(), lines = new Set();
    for (let i = 0; i < 260; i++) {
      const w = B.W[rnd(2)], id = 'q' + rnd(9);
      switch (rnd(6)) {
        case 0: w.do((S) => { S.xp += 2; S.log[DAY] = S.log[DAY] || { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} }; S.log[DAY].q += 1; }); xp += 2; n++; break;
        case 1: w.do((S) => { const o = S.q[id] = S.q[id] || [0, 0, 0, 1, 0, 1, 0, 0]; o[0] += 1; o[2] = i; }); q[id] = (q[id] || 0) + 1; break;
        case 2: w.do((S) => { S.marks.fav['f' + i] = DAY; }); fav.add('f' + i); break;
        case 3: { const x = Object.keys(w.S().marks.fav)[0]; if (x) { w.do((S) => { delete S.marks.fav[x]; }); fav.delete(x); } break; }
        case 4: if (i % 5 === 0) { w.do((S) => { S.notes.n += '\nline ' + i; }); lines.add('line ' + i); } break;
        case 5: w.do((S) => { S.dump.push({ t: 'd' + i, day: DAY }); }); dump.add('d' + i); break;
      }
      B.some(5);
    }
    B.calm(); B.W.forEach((w) => { w.do(() => {}); B.calm(); }); B.W.forEach((w) => w.look()); const s = stored(B.disk), at = 'run ' + seed + ': ';
    eq([s.xp, s.log[DAY].q], [xp, n], at + 'points and questions'); eq(Object.fromEntries(Object.entries(s.q).map(([k, v]) => [k, v[0]])), q, at + 'attempts'); eq(Object.keys(s.marks.fav).sort(), [...fav].sort(), at + 'saved questions'); eq(s.dump.map((x) => x.t).sort(), [...dump].sort(), at + 'quick notes');
    eq([...lines].filter((l) => !s.notes.n.split('\n').includes(l)), [], at + 'lines of the note'); eq([B.W[0].S().xp, B.W[1].S().xp, B.W[0].S().notes.n === B.W[1].S().notes.n], [xp, xp, true], at + 'both windows show the same');
  }
});
check('with three windows open, nothing is lost when any two of them store at the same moment', () => {
  for (let seed = 1; seed <= 8; seed++) {
    const rnd = random(seed * 7), B = lagging({ dump: [], marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} } }, 3, rnd), fav = new Set(), dump = new Set();
    let two = [0, 1]; for (let i = 0; i < 200; i++) { if (i % 6 === 0) { B.calm(); const out = rnd(3); two = [0, 1, 2].filter((x) => x !== out); } const w = B.W[two[rnd(2)]]; if (rnd(2)) { w.do((S) => { S.marks.fav['f' + i] = DAY; }); fav.add('f' + i); } else { w.do((S) => { S.dump.push({ t: 'd' + i, day: DAY }); }); dump.add('d' + i); } B.some(7); }
    B.calm(); B.W.forEach((w) => { w.do(() => {}); B.calm(); }); const s = stored(B.disk); eq([...fav].filter((x) => !s.marks.fav[x]), [], 'run ' + seed + ': saved questions'); eq([...dump].filter((t) => !s.dump.some((x) => x.t === t)), [], 'run ' + seed + ': quick notes');
  }
});
check('a record removed in one window while the other one stores it stays removed', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const rnd = random(seed), B = lagging({}, 2, rnd), [a, b] = B.W; a.J.accounts.create('Reader One'); B.calm(); b.J.accounts.relist(); b.do((S) => { S.xp += 1; }); B.calm();
    a.J.accounts.forget('main'); for (let k = rnd(4); k > 0; k--) B.step(); b.do((S) => { S.xp += 1; }); for (let k = rnd(4); k > 0; k--) B.step(); b.do((S) => { S.xp += 1; }); B.calm(); eq([...B.disk.keys()].filter((k) => k.startsWith(KEY)), [], 'run ' + seed);
  }
});
check('a window of an earlier version, which copies the mark without understanding it, is joined as before', () => {
  const disk = browser({ xp: 10 }), now = open(disk); now.do((S) => { S.xp += 1; }); const o = stored(disk); o.xp += 5; o.savedAt += 60000; o.notes.old = 'x'; disk.set(KEY, JSON.stringify(o)); now.J.heard(KEY, disk.get(KEY)); now.do((S) => { S.xp += 1; }); eq([stored(disk).xp, stored(disk).notes.old], [17, 'x'], 'counts and note');
});
console.log(failed ? `${failed} of ${failed + passed} failed` : `all ${passed} passed`); process.exit(failed ? 1 : 0);
