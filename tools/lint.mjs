// The publishing check. It reads the source files and the data the application will show and reports anything that must
// not be published: prohibited punctuation, an earlier brand name, or a question that is not sound. The build stops on
// any finding. Run it alone with `node tools/lint.mjs`.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root } from './manifest.mjs';
import { load } from './content.mjs';
import { studioProblems } from './studio.mjs';

/* En dash and its relatives. The em dash is excluded too, because the house style recasts such sentences. */
export const PROHIBITED = [['\u2013', 'en dash'], ['\u2014', 'em dash'], ['\u2012', 'figure dash'], ['\u2015', 'horizontal bar'], ['\u2192', 'arrow used as punctuation']];
const OLD = new RegExp('jrf' + '[\\s_-]*' + 'sad' + 'hana|' + 'sad' + 'hana', 'i');
const TEXT = /\.(js|mjs|html|css|md|json|webmanifest|svg|txt|xml)$/;
const SKIP = /^(build|dist|node_modules|vendor|tests\/fixtures|\.git)(\/|$)|qmask\.js$|\.woff2$/;   // the fixture is a record written by the earlier version

export function sourceProblems(only) {
  const out = [];
  const walk = (d) => readdirSync(join(root, d), { withFileTypes: true }).forEach((e) => {
    const p = d ? `${d}/${e.name}` : e.name; if (SKIP.test(p) || e.name.startsWith('.git')) return;
    if (e.isDirectory()) return walk(p);
    if (!TEXT.test(p) || (only && !only.test(p))) return;
    readFileSync(join(root, p), 'utf8').split('\n').forEach((line, i) => {
      for (const [ch, name] of PROHIBITED) if (line.includes(ch)) out.push(`${p}:${i + 1} ${name}: ${clip(line, line.indexOf(ch))}`);
      if (OLD.test(line) && !(p === 'src/brand.js' && /legacy:/.test(line)) && !/^tests\//.test(p)) out.push(`${p}:${i + 1} earlier brand name: ${clip(line, line.search(OLD))}`);
    });
  });
  walk(''); return out;
}
const clip = (s, i) => s.slice(Math.max(0, i - 40), i + 40).trim();

export function dataProblems(J) {
  const out = [], G = J.G, seen = new Map();
  const bad = (s) => PROHIBITED.find(([ch]) => String(s).includes(ch));
  G.keptBank().forEach(({ id }) => {
    const q = G.get(id); if (!q) { out.push(`${id}: cannot be built`); return; }
    const text = [q.q, ...(q.o || []), q.ex, q.src, ...(q.table ? [...q.table.l, ...q.table.r, ...q.table.h] : [])].join(' ');
    const b = bad(text); if (b) out.push(`${id}: ${b[1]} in the question shown to the reader`);
    if (!Array.isArray(q.o) || q.o.length !== 4) out.push(`${id}: ${q.o ? q.o.length : 0} options instead of four`);
    else {
      if (new Set(q.o.map((x) => x.trim().toLowerCase())).size !== q.o.length) out.push(`${id}: two options are the same`);
      if (!(q.a >= 0 && q.a < q.o.length)) out.push(`${id}: the answer does not point to an option`);
    }
    if (!q.u || !J.unit(q.u)) out.push(`${id}: no valid unit`);
    const key = (q.q + JSON.stringify([q.table, q.grid, q.pass]) + q.o.slice().sort().join('|')).toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) out.push(`${id}: repeats ${seen.get(key)}`); else seen.set(key, id);
    if (out.length > 4000) return;
  });
  return out;
}
/* Questions that still wait for a written explanation. They are published with their answer and labelled as such. */
export function pending(J) { const G = J.G; return G.keptBank().map((x) => x.id).filter((id) => { const w = J.why(G.get(id)); return !w || !w.ex; }); }
/* Editorial additions must refer to things that exist */
export function referenceProblems(J) {
  const out = [], G = J.G, lib = new Set((J.LIB || []).map((x) => x.id));
  for (const id of Object.keys(J.X)) { const q = G.get(id); if (!q) { out.push(`explanation for an unknown question: ${id}`); continue; } const x = J.X[id]; (x.src || []).forEach((r) => { if (!lib.has(String(r).split('@')[0])) out.push(`${id}: unknown source ${r}`); }); if (x.w && (x.w.length !== 4 || x.w.some((w, i) => (i === q.a) !== !w))) out.push(`${id}: reasons do not match the three wrong options`); }
  for (const id of Object.keys(J.NOTES)) { if (!J.topic(id)) out.push(`note for an unknown topic: ${id}`); (J.NOTES[id].refs || []).forEach((r) => { if (!lib.has(String(r).split('@')[0])) out.push(`note ${id}: unknown source ${r}`); }); }
  return out;
}
export function lint(J) { return [...sourceProblems(), ...dataProblems(J), ...referenceProblems(J), ...studioProblems(J)]; }

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
  const p = only ? sourceProblems(only) : lint(load());
  p.slice(0, 200).forEach((x) => console.log(x)); console.log(p.length ? `${p.length} problem(s)` : 'Content check passed: no prohibited punctuation, no earlier brand name, every question sound, every link of the studio leads somewhere.');
  process.exit(p.length ? 1 : 0);
}
