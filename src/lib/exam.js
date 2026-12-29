/* The examination engine: choosing questions, keeping an attempt safe, marking it, reading the result.
   The view only shows what this file holds. Every action is written at once, so a refresh loses nothing. */
import { U, live, saveLive, saveUser, answer, log } from './store.js';
import { pool, chapter, marking, defaults, meta, readyChapters, SUBJECTS, anyTitle, mySubjects, ready, langOf } from './content.js';
import { rng, shuffle, uid, pct, hash } from './util.js';
import { optionOrder } from '../ui/ask.jsx';
import { O } from './store.js';
import { t, pick, lang } from './i18n.js';

/* ---------- what can be sat ---------- */
export function spec(id, l = lang()) {
  const d = defaults(), m = /^(ch|sub|full|ex|custom)-?(.*)$/.exec(id || ''); if (!m) return null; const [, kind, arg] = m;
  const base = (cls, chs, title, n) => { const have = chs.reduce((s, c) => s + ((meta(c, l) || {}).q || 0), 0), num = Math.min(n || d.n, have); return { id, kind, cls, chs, title, n: num, have, min: d.min, ...marking(cls), subs: [...new Set(chs.map((c) => chapter(c).sub))], minutes: d.minutes }; };
  if (kind === 'ch') { const c = chapter(arg); return c && ready(arg, l) ? base(c.cls, [arg], t('testChapter', { c: anyTitle(c, l) })) : null; }
  if (kind === 'sub') { const [cls, sub] = arg.split('-'), chs = readyChapters(+cls, sub, l).map((c) => c.id); return chs.length ? base(+cls, chs, t('testSubject', { s: pick(SUBJECTS[sub].t) })) : null; }
  if (kind === 'full') { const chs = mySubjects(+arg).flatMap((s) => readyChapters(+arg, s.id, l)).map((c) => c.id); return chs.length ? { ...base(+arg, chs, t('testFull', { n: arg }), Math.max(d.n, 50)), min: 50, minutes: [50] } : null; }
  if (kind === 'ex') { const e = O.exams.find((x) => x.id === arg); if (!e || !e.pub) return null; const chs = e.chs.filter((c) => ready(c, e.lang)); return { ...base(e.cls, chs, e.title, e.n), id, n: e.ids && e.ids.length ? e.ids.length : Math.min(e.n, chs.reduce((s, c) => s + meta(c, e.lang).q, 0)), min: e.min, pos: e.pos, neg: e.neg, ids: e.ids, lang: e.lang, note: e.note, minutes: [e.min] }; }
  const u = U.custom; return u && u.chs && u.chs.length ? { ...base(u.cls, u.chs.filter((c) => ready(c, l)), t('testCustom'), u.n), min: u.min, minutes: [u.min], diff: u.diff } : null;
}

/* Questions that were not asked before come first, then those answered wrongly, then the oldest.
   Chapters, topics and difficulties are mixed evenly, and questions on one passage stay together. */
export function choose(list, n, seed) {
  const r = rng(seed), last = (q) => { const u = U.q[q.id]; return !u ? 0 : u[3] === 0 ? 1 : 2 + u[2] / 1e6; }, used = new Set(U.att.slice(-2).flatMap((a) => a.qs.map((q) => q.id)));
  const weight = (q) => last(q) + (used.has(q.id) ? 3 : 0) + r() * 0.9, sorted = list.map((q) => [weight(q), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), out = [], took = new Set(), count = {}, share = { 1: 0.4, 2: 0.4, 3: 0.2 };
  const key = (q) => q.ch + '|' + (q.tp || ''), chN = {}, max = Math.ceil(n / new Set(list.map(key)).size) + 1, chMax = Math.ceil(n / new Set(list.map((q) => q.ch)).size) + 1, dN = { 1: 0, 2: 0, 3: 0 }, typ = {};
  const add = (q) => { if (took.has(q.id) || out.length >= n) return; took.add(q.id); out.push(q); count[key(q)] = (count[key(q)] || 0) + 1; chN[q.ch] = (chN[q.ch] || 0) + 1; dN[q.d || 1]++; typ[q.y] = (typ[q.y] || 0) + 1; };
  for (const lax of [0, 1, 2]) for (const q of sorted) { if (out.length >= n) break; if (took.has(q.id)) continue; if (lax < 1 && (count[key(q)] || 0) >= max) continue; if (lax < 2 && (chN[q.ch] || 0) >= chMax) continue; if (lax < 1 && dN[q.d || 1] >= Math.ceil(n * share[q.d || 1]) + 1) continue; if (lax < 1 && ['ar', 'st', 'mt'].includes(q.y) && (typ[q.y] || 0) >= Math.ceil(n * 0.16)) continue; const g = q.cg ? sorted.filter((x) => x.cg === q.cg) : [q]; if (out.length + g.length > n && g.length > 1 && lax < 2) continue; g.forEach(add); }
  const mix = shuffle(out, r), done = new Set(), res = []; mix.forEach((q) => { if (done.has(q.id)) return; (q.cg ? out.filter((x) => x.cg === q.cg) : [q]).forEach((x) => { done.add(x.id); res.push(x); }); }); return res;
}

const TAB = Math.random().toString(36).slice(2);
export const tabId = () => TAB;
export async function begin(s, l, minutes) {
  const all = await pool(s.cls, s.chs, l), list = s.diff ? all.filter((q) => (q.d || 1) === s.diff) : all, seed = Math.floor(Math.random() * 4294967296), r = rng(seed ^ 77);
  const qs = s.ids && s.ids.length ? s.ids.map((id) => all.find((q) => q.id === id)).filter(Boolean) : choose(list.length ? list : all, s.n, seed); if (!qs.length) return null;
  const bad = qs.find((q) => chapter(q.ch).cls !== s.cls || q.id.split(':')[1] !== langOf(q.ch, l)); if (bad) throw new Error('question of another class or language: ' + bad.id);
  const min = minutes || s.min, now = Date.now(), a = { id: uid('a'), from: s.id, kind: s.kind, title: s.title, cls: s.cls, subs: s.subs, chs: s.chs, lang: l, pos: s.pos, neg: s.neg, min, t0: now, endsAt: now + min * 60000, left: min * 60, qs: qs.map((q) => ({ q, o: optionOrder(q, r) })), ans: {}, mk: {}, vis: { 0: 1 }, sec: qs.map(() => 0), cur: 0, tab: TAB, since: now };
  saveLive(a); return a;
}
/* Seconds left. A clock that is set back cannot give more time. */
export const remaining = (a) => Math.max(0, Math.min(a.left, (a.endsAt - Date.now()) / 1000));
export function keep(a) { const now = Date.now(), dt = Math.max(0, Math.min(60, (now - a.since) / 1000)); if (!a.done) a.sec[a.cur] = (a.sec[a.cur] || 0) + dt; a.since = now; a.left = remaining(a); a.tab = TAB; saveLive(a); return a; }
export const owned = (a) => { const s = live(); return !!s && s.id === a.id && s.tab === TAB; };
export const status = (a, i) => (a.ans[i] != null ? (a.mk[i] ? 'am' : 'a') : a.mk[i] ? 'm' : a.vis[i] ? 'n' : 'v');
export const tally = (a) => a.qs.reduce((o, _, i) => { o[status(a, i)]++; return o; }, { a: 0, n: 0, m: 0, am: 0, v: 0 });

/* Marking. An attempt can be handed in once: a second call finds it already in the record. */
export function grade(a) {
  let ok = 0, bad = 0; const qs = a.qs.map(({ q, o }, i) => { const p = a.ans[i] != null ? a.ans[i] : -1; if (p === q.a) ok++; else if (p >= 0) bad++; return { id: q.id, ch: q.ch, tp: q.tp || '', d: q.d || 1, y: q.y, a: q.a, p, s: Math.round(a.sec[i] || 0), m: a.mk[i] ? 1 : 0, o, x: q }; });
  const max = a.qs.length * a.pos, score = Math.round((ok * a.pos - bad * a.neg) * 100) / 100;
  return { id: a.id, from: a.from, kind: a.kind, title: a.title, cls: a.cls, subs: a.subs, chs: a.chs, lang: a.lang, at: a.t0, used: Math.round(Math.min(a.min * 60, a.min * 60 - remaining(a))), min: a.min, pos: a.pos, neg: a.neg, qs, ok, bad, skip: a.qs.length - ok - bad, score, max };
}
export function submit(a, auto) {
  const old = U.att.find((x) => x.id === a.id); if (old) { saveLive(null); return old; }
  const s = live(); if (s && s.id !== a.id) return null; keep(a); const r = grade(a); r.auto = auto ? 1 : 0;
  r.qs.forEach((q) => { if (q.p >= 0) answer({ id: q.id }, q.p, q.p === q.a, q.s); else { const m = U.mis[q.id]; U.mis[q.id] = { ...(m || { n: 0, s: 0 }), d: Math.floor(Date.now() / 86400000), p: -1, n: (m ? m.n : 0) + 1 }; } });
  U.att.push(r); U.att.slice(0, -40).forEach((x) => x.qs.forEach((q) => delete q.x)); log('t'); saveUser(); saveLive(null); return r;
}
/* An examination whose time ran out while the page was closed is handed in when the student returns */
export function settle() { const a = live(); if (!a) return null; if (U.att.some((x) => x.id === a.id)) { saveLive(null); return null; } if (remaining(a) <= 0) { a.left = 0; return submit(a, true); } return null; }

/* ---------- reading a result ---------- */
export function split(r, f) { const g = {}; r.qs.forEach((q) => { const k = f(q); if (k == null || k === '') return; const o = (g[k] = g[k] || { k, n: 0, ok: 0, bad: 0, s: 0 }); o.n++; o.s += q.s; if (q.p === q.a) o.ok++; else if (q.p >= 0) o.bad++; }); return Object.values(g).map((o) => ({ ...o, acc: pct(o.ok, o.n) })); }
export const acc = (r) => pct(r.ok, r.ok + r.bad);
export const per = (r) => pct(Math.max(0, r.score), r.max);
export const repeated = (r) => { const past = U.att.filter((x) => x.at < r.at); return r.qs.filter((q) => q.p !== q.a && past.some((x) => x.qs.some((y) => y.id === q.id && y.p !== y.a))); };
export const seedOf = (s) => hash(s);
