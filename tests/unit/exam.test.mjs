/* The examination engine without a page: choosing, timing, marking, handing in once. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = join(fileURLToPath(new URL('../..', import.meta.url))), box = {};
globalThis.localStorage = { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } };
globalThis.document = { documentElement: { lang: 'hi', dataset: {} }, createElement: () => ({ getContext: () => ({ measureText: () => ({ width: 0 }) }) }), addEventListener() {}, removeEventListener() {} }; globalThis.window = globalThis; globalThis.addEventListener = () => {}; globalThis.location = { hash: '' };
const out = join(mkdtempSync(join(tmpdir(), 'exam-')), 'm.mjs');
await build({ stdin: { contents: "export * as exam from './src/lib/exam.js'; export * as store from './src/lib/store.js'; export * as content from './src/lib/content.js'; export * as util from './src/lib/util.js'; export { fromRow } from './src/views/admin.jsx';", resolveDir: ROOT, loader: 'js' }, bundle: true, format: 'esm', platform: 'browser', outfile: out, jsx: 'automatic', jsxImportSource: 'preact', logLevel: 'error', external: ['pdfjs-dist*'], define: { 'process.env.NODE_ENV': '"production"' } });
const { exam, store, content, util, fromRow } = await import(pathToFileURL(out).href); store.openUser('guest'); store.U.cls = 10;
const bank = (n) => Array.from({ length: n }, (_, i) => ({ id: `10-his-1:hi:${String(i + 1).padStart(3, '0')}`, ch: '10-his-1', y: i % 9 === 0 ? 'ar' : i % 7 === 0 ? 'st' : 'std', tp: 't' + (1 + (i % 5)), d: 1 + (i % 3), q: 'Q' + i, o: ['a', 'b', 'c', 'd'], a: i % 4, ex: 'because', ...(i >= 30 && i < 33 ? { cg: 'case', cs: 'text', y: 'cs' } : {}) }));

test('a test holds the wanted number of different questions, mixed over topics and difficulty', () => {
  for (let seed = 1; seed < 200; seed++) { const q = exam.choose(bank(60), 25, seed); assert.equal(q.length, 25); assert.equal(new Set(q.map((x) => x.id)).size, 25); const t = {}; q.forEach((x) => { t[x.tp] = (t[x.tp] || 0) + 1; }); assert.equal(Object.keys(t).length, 5); assert.ok(q.filter((x) => ['ar', 'st', 'mt'].includes(x.y)).length <= 10); const c = q.map((x, i) => (x.cg ? i : -1)).filter((i) => i >= 0); if (c.length > 1) assert.equal(c[c.length - 1] - c[0], c.length - 1, 'questions on one passage stand together'); }
});
test('questions that were not asked before come first', () => {
  const all = bank(60); all.slice(0, 30).forEach((q) => { store.U.q[q.id] = [1, 1, util.dayNum(), 1]; }); const q = exam.choose(all, 25, 5), old = q.filter((x) => all.indexOf(x) < 30).length; assert.ok(old <= 8, `${old} known questions`); store.U.q = {};
});
const attempt = (n, extra = {}) => { const now = Date.now(); return { id: 'a' + Math.random(), from: 'ch-10-his-1', kind: 'ch', title: 'T', cls: 10, subs: ['his'], chs: ['10-his-1'], lang: 'hi', pos: 5, neg: 1, min: 25, t0: now, endsAt: now + 25 * 60000, left: 1500, qs: bank(n).map((q) => ({ q, o: [0, 1, 2, 3] })), ans: {}, mk: {}, vis: { 0: 1 }, sec: Array(n).fill(0), cur: 0, tab: exam.tabId(), since: now, ...extra }; };
test('marks follow the marking scheme for every mixture of answers', () => {
  for (let k = 0; k < 300; k++) { const a = attempt(25), want = { ok: 0, bad: 0, skip: 0 }; a.qs.forEach(({ q }, i) => { const r = Math.random(); if (r < 0.3) want.skip++; else if (r < 0.65) { a.ans[i] = q.a; want.ok++; } else { a.ans[i] = (q.a + 1 + Math.floor(Math.random() * 3)) % 4; want.bad++; } }); const g = exam.grade(a); assert.deepEqual([g.ok, g.bad, g.skip, g.score, g.max], [want.ok, want.bad, want.skip, want.ok * 5 - want.bad, 125]); assert.equal(g.qs.length, 25); }
  const half = attempt(4, { pos: 1, neg: 0.25 }); half.ans = { 0: half.qs[0].q.a, 1: (half.qs[1].q.a + 1) % 4, 2: (half.qs[2].q.a + 1) % 4 }; assert.equal(exam.grade(half).score, 0.5);
});
test('the clock cannot be turned back', () => {
  const a = attempt(5), real = Date.now; store.saveLive(a); Date.now = () => real() + 10 * 60000; exam.keep(a); assert.ok(Math.abs(exam.remaining(a) - 900) < 2); Date.now = () => real() - 60 * 60000; assert.ok(exam.remaining(a) <= 900, 'more time after setting the clock back'); Date.now = real; store.saveLive(null);
});
test('an attempt is handed in once, and time that ran out hands it in', () => {
  store.U.att.length = 0; const a = attempt(10); a.ans[0] = a.qs[0].q.a; store.saveLive(a); const r1 = exam.submit(a), r2 = exam.submit(a); assert.equal(r1.id, r2.id); assert.equal(store.U.att.length, 1); assert.equal(store.live(), null);
  const b = attempt(10, { endsAt: Date.now() - 1000 }); b.ans[3] = b.qs[3].q.a; store.saveLive(b); const r = exam.settle(); assert.equal(r.auto, 1); assert.equal(r.ok, 1); assert.equal(exam.settle(), null); assert.equal(store.U.att.length, 2);
  assert.equal(Object.keys(store.U.mis).length, 10, 'open and wrong questions enter the mistake notebook');
});
test('statuses of the palette', () => { const a = attempt(5); a.vis = { 0: 1, 1: 1, 2: 1, 3: 1 }; a.ans = { 1: 2, 3: 0 }; a.mk = { 2: 1, 3: 1 }; assert.deepEqual([0, 1, 2, 3, 4].map((i) => exam.status(a, i)), ['n', 'a', 'm', 'am', 'v']); assert.deepEqual(exam.tally(a), { a: 1, n: 1, m: 1, am: 1, v: 1 }); });
test('every published chapter gives a test in its own class and language only', async () => {
  for (const l of ['hi', 'en']) for (const c of [9, 10, 11, 12]) { const chs = content.readyChapters(c, null, l).map((x) => x.id), p = await content.pool(c, chs, l); assert.ok(p.every((q) => q.id.startsWith(c + '-') && q.id.split(':')[1] === content.langOf(q.id.split(':')[0], l))); const wrong = await content.pool(c === 9 ? 10 : 9, chs, l); assert.equal(wrong.length, 0, 'questions reached another class'); }
});
test('rows of a question file are checked before they are taken', () => {
  const h = ['class', 'chapter', 'language', 'type', 'question', 'option1', 'option2', 'option3', 'option4', 'answer', 'explanation'], good = ['10', '10-his-1', 'hi', 'std', 'प्रश्न?', 'क', 'ख', 'ग', 'घ', '3', 'व्याख्या']; const g = fromRow(h, good, '10-his-1', 'hi'); assert.equal(g.er.length, 0); assert.equal(g.q.a, 2); assert.equal(g.q.st, 'draft');
  for (const [i, v] of [[0, '9'], [1, '10-his-2'], [2, 'en'], [3, 'xyz'], [4, ''], [5, 'ख'], [9, '5'], [10, '']]) { const x = good.slice(); x[i] = v; assert.ok(fromRow(h, x, '10-his-1', 'hi').er.length, `${h[i]} = "${v}" was accepted`); }
});
test('CSV: quotes, commas and line breaks survive', () => { const rows = [['a', 'b'], ['1, 2', 'he said "yes"'], ['line\nbreak', 'हिंदी']]; assert.deepEqual(util.readCsv(util.writeCsv(rows)), rows); });
