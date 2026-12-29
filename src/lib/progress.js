/* How far a student has come in a chapter, a subject and a class */
import { U, prog } from './store.js';
import { meta, chapters, ready, mySubjects, langOf } from './content.js';
import { dayNum, pct } from './util.js';
import { lang } from './i18n.js';

/* The learning activities of a chapter. An activity that the chapter does not offer is not counted. */
export function parts(cid, l = lang()) {
  const m = meta(cid, l); if (!m) return [];
  const p = U.prog[cid] || {}, r = p.r || {}, x = p.x || {}, w = p.w || {}, out = [];
  const of = (a, b) => (b ? Math.min(1, a / b) : 0);
  if (m.m.length) out.push({ id: 'explore', a: m.m.filter((i) => x[i[0]]).length, b: m.m.length });
  if (m.s.length) out.push({ id: 'read', a: m.s.filter((i) => r[i]).length, b: m.s.length });
  if (m.w) out.push({ id: 'watch', a: Math.min(m.w, Object.keys(w).length), b: m.w });
  if (m.c) out.push({ id: 'revise', a: Math.min(m.c, seenCards(cid, l)), b: m.c });
  const goal = Math.min(20, m.q); if (goal) out.push({ id: 'practise', a: Math.min(goal, answered(cid).n), b: goal });
  if (m.q >= 10) out.push({ id: 'test', a: U.att.some((t) => t.chs.length === 1 && t.chs[0] === cid) ? 1 : 0, b: 1 });
  out.forEach((o) => { o.f = of(o.a, o.b); }); return out;
}
export function chapterProgress(cid, l) { const p = parts(cid, l); return { f: p.length ? p.reduce((s, x) => s + x.f, 0) / p.length : 0, done: p.filter((x) => x.f >= 1).length, all: p.length, parts: p }; }
export const seenCards = (cid, l) => Object.keys(U.cards).filter((k) => k.startsWith(cid + ':' + langOf(cid, l) + ':')).length;
export function answered(cid) { let n = 0, ok = 0, t = 0; for (const k in U.q) if (k.startsWith(cid + ':')) { n++; t += U.q[k][0]; ok += U.q[k][1]; } return { n, t, ok, acc: pct(ok, t) }; }
/* The last answer to each question says more about today than the average of all attempts */
export function recent(cid) { let n = 0, ok = 0; for (const k in U.q) if (k.startsWith(cid + ':')) { n++; ok += U.q[k][3]; } return { n, acc: pct(ok, n) }; }
export function subjectProgress(cls, sub, l) { const c = chapters(cls, sub).filter((x) => ready(x.id, l)); return { f: c.length ? c.reduce((s, x) => s + chapterProgress(x.id, l).f, 0) / c.length : 0, ready: c.length, all: chapters(cls, sub).length, done: c.filter((x) => chapterProgress(x.id, l).f >= 0.999).length }; }
export function classProgress(cls, l) { const s = mySubjects(cls).map((x) => subjectProgress(cls, x.id, l)); const r = s.reduce((a, x) => a + x.ready, 0); return { f: r ? s.reduce((a, x) => a + x.f * x.ready, 0) / r : 0, ready: r, all: s.reduce((a, x) => a + x.all, 0), done: s.reduce((a, x) => a + x.done, 0) }; }

/* ---------- flashcards: five boxes with growing intervals ---------- */
export const BOX = [0, 1, 3, 7, 16, 35];
export function rate(key, good) { const c = U.cards[key] || { b: 0 }; c.b = good ? Math.min(5, c.b + 1) : 1; c.d = dayNum() + (good ? BOX[c.b] : 0); U.cards[key] = c; }
export const dueCards = (cls) => Object.keys(U.cards).filter((k) => k.startsWith(cls + '-') && U.cards[k].d <= dayNum());
export const openMistakes = (cls, l) => Object.keys(U.mis).filter((k) => !U.mis[k].done && k.startsWith(cls + '-') && (!l || inLang(k, l)));
/* does a card or question belong to the edition that is open */
export const inLang = (k, l) => { const [c, x] = k.split(':'); return x === langOf(c, l); };

/* ---------- what to do next ---------- */
const ORDER = ['read', 'explore', 'revise', 'practise', 'test', 'watch'];
export function weakChapters(cls) { return Object.keys(U.q).map((k) => k.split(':')[0]).filter((c, i, a) => a.indexOf(c) === i && c.startsWith(cls + '-')).map((c) => ({ cid: c, ...recent(c) })).filter((x) => x.n >= 8 && x.acc < 60).sort((a, b) => a.acc - b.acc); }
export function nextStep(cls, l = lang()) {
  const last = U.last && U.last.cid && U.last.cid.startsWith(cls + '-') && ready(U.last.cid, l) ? U.last : null;
  const due = dueCards(cls).filter((k) => inLang(k, l)).length, weak = weakChapters(cls)[0], mis = openMistakes(cls, l).length, out = [];
  if (last) { const p = chapterProgress(last.cid, l), open = ORDER.map((id) => p.parts.find((x) => x.id === id)).find((x) => x && x.f < 1); if (open) out.push({ kind: 'go', cid: last.cid, mode: open.id, f: p.f }); }
  if (due >= 5) out.push({ kind: 'cards', n: due });
  if (weak) out.push({ kind: 'weak', cid: weak.cid, acc: weak.acc });
  if (mis >= 3) out.push({ kind: 'mistakes', n: mis });
  if (!out.length || !last) { const c = mySubjects(cls).flatMap((s) => chapters(cls, s.id)).find((x) => ready(x.id, l) && chapterProgress(x.id, l).f < 1); if (c && !(last && last.cid === c.id)) out.push({ kind: 'start', cid: c.id, mode: 'read' }); }
  return out;
}
export const markPart = (cid, kind, id) => { prog(cid)[kind][id] = dayNum(); };
