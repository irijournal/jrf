/* Joins the syllabus, the chapter files of each language and the edits made by an administrator.
   Every function that hands out questions asks for a class first, so no question can reach another class. */
import { CLASSES, SUBJECTS, GROUPS, STREAMS, BOOKS } from '../content/syllabus.js';
import { META, LOAD } from '../content/gen.js';
import { O, D, U, account } from './store.js';
import { lang } from './i18n.js';

export { CLASSES, SUBJECTS, GROUPS, STREAMS };
let index = null, seen = -1;
function build() {
  if (index && seen === (O.rev || 0)) return index;
  const chs = {}, books = {}, order = {}, hide = O.syl.hide || {}, names = O.syl.name || {};
  const put = (b, cls, sub, cid, no, t, added) => { const r = { id: cid, cls, sub, book: b, no, t: { ...t, ...(names[cid] || {}) }, added, off: !!hide[cid] || !!hide[b] || !!hide[cls + '-' + sub] }; chs[cid] = r; (order[cls + '-' + sub] = order[cls + '-' + sub] || []).push(cid); };
  BOOKS.concat((O.syl.add || []).filter((x) => x.type === 'book')).forEach((b) => { books[b.id] = { ...b, t: { ...b.t, ...(names[b.id] || {}) }, off: !!hide[b.id] }; (b.ch || []).forEach((t, i) => { const no = (b.from || 1) + i; put(b.id, b.cls, b.sub, b.cls + '-' + b.sub + '-' + (b.pre || '') + no, no, t); }); });
  (O.syl.add || []).filter((x) => x.type === 'chapter').forEach((c) => { const b = books[c.book]; if (b) put(b.id, b.cls, b.sub, c.id, c.no, c.t, true); });
  seen = O.rev || 0; return (index = { chs, books, order });
}
export const chapter = (cid) => build().chs[cid] || null;
export const book = (id) => build().books[id] || null;
export const allBooks = () => Object.values(build().books);
export const allChapters = () => Object.values(build().chs);
export const chapters = (cls, sub, all) => (build().order[cls + '-' + sub] || []).map(chapter).filter((c) => all || !c.off);
export function subjects(cls, all) {
  const { order } = build(); const hide = O.syl.hide || {}; const g = Object.keys(GROUPS);
  return Object.keys(order).filter((k) => k.startsWith(cls + '-') && (all || !hide[k])).map((k) => k.slice(String(cls).length + 1)).filter((s) => SUBJECTS[s]).map((s) => ({ id: s, ...SUBJECTS[s] })).sort((a, b) => g.indexOf(a.g) - g.indexOf(b.g));
}
/* The subjects of the student: the chosen ones, or those of the stream, or all subjects of the class */
export function mySubjects(cls) {
  const a = account(), all = subjects(cls), pick = (a && a.cls === cls && a.subs) || null, st = (a && a.cls === cls && a.stream) || (U.stream || {})[cls];
  if (pick && pick.length) return all.filter((s) => pick.includes(s.id));
  if (cls > 10 && st && STREAMS[st]) { const own = (O.syl.streams || {})[st] || STREAMS[st].subs; return all.filter((s) => own.includes(s.id)); }
  return all;
}
export const titleOf = (c, l = lang()) => (c ? c.t[l] || '' : '');
/* The title in the chosen language, or in the other edition when the first is not confirmed */
export const anyTitle = (c, l = lang()) => (c ? c.t[l] || c.t[l === 'hi' ? 'en' : 'hi'] || c.id : '');
export const oneLang = (c) => { const b = c && book(c.book); return b ? b.one || null : null; };
/* The language of a chapter: a language book has one text for both editions of the page */
export const langOf = (cid, l = lang()) => oneLang(chapter(cid)) || l;

/* ---------- what a chapter offers in one language ---------- */
const PUB = (st) => st !== 'draft' && st !== 'off';
export const isPublic = PUB;
export function meta(cid, l = lang()) {
  l = langOf(cid, l);
  const m = (META[cid] || {})[l], o = (O.ch[l] || {})[cid]; if (!m && !o) return null;
  const extra = Object.values(O.q[l] || {}).filter((q) => q.ch === cid);
  const r = m ? { ...m } : { q: 0, s: [], m: [], c: 0, w: 0, tp: {}, min: 45, line: '', st: 'draft' };
  if (o) { if (o.line != null) r.line = o.line; if (o.min) r.min = o.min; if (o.read) r.s = o.read.map((x) => x.id); if (o.st) r.st = o.st; if (o.watch) r.w = o.watch.length; if (o.hideMods) r.m = r.m.filter((x) => !o.hideMods.includes(x[0])); if (o.cards) r.c = o.cards.length; if (o.topics) r.tp = o.topics; }
  if (extra.length) { const base = new Set((m && m.qi) || []); extra.forEach((q) => { const had = base.has(q.id); if (had && !PUB(q.st)) r.q--; if (!had && PUB(q.st)) r.q++; }); }
  r.pub = PUB(r.st) && (r.s.length > 0 || r.q > 0); return r;
}
export const ready = (cid, l = lang()) => { const m = meta(cid, l), c = chapter(cid); return !!(m && m.pub && c && !c.off); };
export const readyChapters = (cls, sub, l = lang()) => (sub ? chapters(cls, sub) : subjects(cls).flatMap((s) => chapters(cls, s.id))).filter((c) => ready(c.id, l));

const cache = new Map();
export async function load(cid, l = lang(), admin) {
  l = langOf(cid, l);
  const key = cid + '|' + l; let base = cache.get(key);
  if (base === undefined) { const f = (LOAD[cid] || {})[l]; base = f ? (await f()).default : null; cache.set(key, base); }
  const o = (O.ch[l] || {})[cid], mineQ = Object.values(O.q[l] || {}).filter((q) => q.ch === cid);
  if (!base && !o && !mineQ.length) return null;
  const r = { id: cid, lang: l, read: [], q: [], explore: [], cards: [], terms: [], points: [], practise: [], watch: [], topics: {}, ...(base || {}), ...(o || {}) };
  if (mineQ.length) { const m = new Map(r.q.map((q) => [q.id, q])); mineQ.forEach((q) => m.set(q.id, { ...(m.get(q.id) || {}), ...q })); r.q = [...m.values()]; }
  r.q = r.q.map((q) => (q.ch ? q : { ...q, ch: cid }));
  if (!admin) { r.q = r.q.filter((q) => PUB(q.st)); if (o && o.hideMods) r.explore = r.explore.filter((x) => !o.hideMods.includes(x.id)); }
  return r;
}
export function cachedChapter(cid, l) { return cache.get(cid + '|' + langOf(cid, l)) || null; }

/* Questions of the given chapters, always of one class and one language */
export async function pool(cls, cids, l = lang()) {
  const own = cids.filter((c) => { const r = chapter(c); return r && r.cls === Number(cls) && !r.off; });
  const got = await Promise.all(own.map((c) => load(c, l)));
  return got.filter(Boolean).filter((r) => PUB(r.st || 'checked')).flatMap((r) => r.q).filter((q) => chapter(q.ch).cls === Number(cls) && (!q.lang || q.lang === langOf(q.ch, l)));
}
export async function questionById(id, l) { const cid = id.split(':')[0], r = await load(cid, l); return r ? r.q.find((q) => q.id === id) || null : null; }
export const qLang = (id) => id.split(':')[1];

export const defaults = () => ({ n: 25, min: 25, junior: { pos: 1, neg: 0 }, senior: { pos: 5, neg: 1 }, minutes: [20, 25, 30], ...(O.set || {}) });
export const marking = (cls) => (cls > 10 ? defaults().senior : defaults().junior);
export const curClass = () => { const a = account(); return U.cls || (a && a.cls) || 0; };
export const books = (cls, sub) => allBooks().filter((b) => b.cls === cls && b.sub === sub && !b.off);
