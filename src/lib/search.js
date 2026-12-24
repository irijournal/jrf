/* Search in one language. Spelling variants of Devanagari are folded: nukta, chandrabindu, nasal conjuncts, joiners. */
import { SEARCH } from '../content/gen.js';
import { allChapters, chapter, SUBJECTS, ready, load } from './content.js';
import { O } from './store.js';
import { chPath } from './router.js';
const VARGA = { 'ङ': 'कखगघ', 'ञ': 'चछजझ', 'ण': 'टठडढ', 'न': 'तथदध', 'म': 'पफबभ' };
export function fold(s) {
  s = String(s || '').normalize('NFD').replace(/[\u093c\u200c\u200d]/g, '').replace(/ँ/g, 'ं').replace(/[ङञणनम]\u094d(?=([क-ह]))/g, (m, n) => (VARGA[m[0]] && VARGA[m[0]].includes(n) ? 'ं' : m));
  return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ये(?=$|[\s,।.])/g, 'ए').replace(/यी(?=$|[\s,।.])/g, 'ई').replace(/[*[\]|_^~{}$#√"'“”‘’(),।.;:?!-]/g, ' ').replace(/\s+/g, ' ').trim();
}
const cache = {};
async function index(l) { if (!cache[l]) cache[l] = (await SEARCH[l]()).default.map((r) => ({ k: r[0], cid: r[1], to: r[2], t: r[3], x: r[4], f: fold(r[3]), g: fold(r[5] || r[4]) })); return cache[l]; }
export async function find(q, cls, l) {
  const w = fold(q).split(' ').filter(Boolean); if (!w.length) return []; const out = [];
  const score = (f, g) => { let s = 0; for (const x of w) { const i = f.indexOf(x); if (i >= 0) s += i === 0 || f[i - 1] === ' ' ? 12 : 6; else if (g && g.includes(x)) s += (' ' + g).includes(' ' + x) ? 3 : 1; else return 0; } return s; };
  allChapters().filter((c) => !c.off && (!cls || c.cls === cls) && c.t[l]).forEach((c) => { const s = score(fold(c.t[l]), fold(SUBJECTS[c.sub].t[l])); if (s) out.push({ k: 'chapter', cid: c.id, to: chPath(c.id), t: c.t[l], x: '', s: s + 6 }); });
  (await index(l)).forEach((r) => { const c = chapter(r.cid); if (!c || c.off || (cls && c.cls !== cls) || !ready(r.cid, l)) return; const s = score(r.f, r.g); if (s) out.push({ ...r, s }); });
  for (const cid of Object.keys(O.ch[l] || {})) { const c = chapter(cid); if (!c || (cls && c.cls !== cls) || !ready(cid, l) || !O.ch[l][cid].read) continue; const d = await load(cid, l); d.read.forEach((x) => { const s = score(fold(x.h), fold(x.p.filter((y) => typeof y === 'string').join(' '))); if (s && !out.some((y) => y.to === chPath(cid, 'read', x.id))) out.push({ k: 'section', cid, to: chPath(cid, 'read', x.id), t: x.h, x: '', s }); }); }
  return out.sort((a, b) => b.s - a.s).slice(0, 80);
}
