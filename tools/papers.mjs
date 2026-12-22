// Previous papers. Each file in src/papers holds one question paper; the build checks it, writes it to build/papers for
// the website, embeds it in the single-file copies and lists all of them in a catalogue that travels with the feature.
//   { id, ex: 'net'|'cuet'|..., p: 1|2, subj, y, s: session, d: date, sh: shift, set, min, mk, neg, ev, key, src, miss, pas, q }
//   q: [ number, stem, [four options], index of the answer or null, { k, u, tp, t, g, p, ex, kx, n } ]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { root } from './manifest.mjs';

const dir = join(root, 'src/papers'), UC = { H1: 'A', H2: 'B', H3: 'C', H4: 'D', H5: 'E', H6: 'F', H7: 'G', H8: 'H', H9: 'I', H10: 'J', P1: 'a', P2: 'b', P3: 'c', P4: 'd', P5: 'e', P6: 'f', P7: 'g', P8: 'h', P9: 'i', P10: 'j', W1: 'w' };
const KC = { mcq: 'm', mt: 't', ch: 'c', st: 's', s2: '2', ar: 'a', math: 'x', di: 'd', cp: 'p' };
export function readPapers() {
  const list = (existsSync(dir) ? readdirSync(dir) : []).filter((f) => f.endsWith('.json')).sort().map((f) => { const d = JSON.parse(readFileSync(join(dir, f), 'utf8')), text = JSON.stringify(d); return { id: d.id, file: f, d, text, v: createHash('sha256').update(text).digest('hex').slice(0, 8) }; });
  const ids = new Set(list.map((p) => p.id));
  const meta = ({ d, v }) => { const m = { v }; for (const k of ['id', 'ex', 'p', 'subj', 'y', 's', 'd', 'sh', 'set', 'min', 'mk', 'neg', 'ev', 'key', 'src', 'miss', 'pair']) if (d[k] != null && d[k] !== '' && !(k === 'pair' && !ids.has(d.pair)) && !(Array.isArray(d[k]) && !d[k].length)) m[k] = d[k];
    m.no = d.q.map((q) => q[0]); m.u = d.q.map((q) => UC[q[4].u] || '-').join(''); m.k = d.q.map((q) => KC[q[4].k] || 'm').join(''); if (d.p === 2) m.tp = d.q.map((q) => q[4].tp || '').join(','); return m; };
  const counts = { papers: list.length, questions: list.reduce((n, p) => n + p.d.q.length, 0), history: list.filter((p) => p.d.p === 2 && p.d.ex === 'net').length, general: list.filter((p) => p.d.p === 1).length, entrance: list.filter((p) => p.d.ex !== 'net').length };
  return {
    list, counts,
    catalogue: () => 'JRF.PAPERS = [\n' + list.map((p) => JSON.stringify(meta(p))).join(',\n') + '\n];',
    blocks: () => list.map((p) => `<script type="application/json" id="paper:${p.id}">${p.text.replace(/</g, '\\u003c')}</script>\n`).join(''),
    problems(J) {
      const out = [], topics = new Set(J.topics.map((t) => t.id));
      for (const { file, d } of list) {
        const bad = (n, t) => out.push(`${file}${n ? ' question ' + n : ''}: ${t}`), seen = new Set(), nums = new Set();
        if (file !== d.id + '.json') bad(0, 'the file name does not match the identifier'); if (!/^[a-z0-9-]+$/.test(d.id)) bad(0, 'the identifier may hold only small letters, digits and hyphens');
        if (!d.y || !d.min || !d.src || !['o', 's', 'e', 'n', 'm'].includes(d.key)) bad(0, 'year, time, source or kind of key is missing');
        for (const [n, stem, o, a, x] of d.q) {
          if (nums.has(n)) bad(n, 'the number occurs twice'); nums.add(n);
          if (!stem || stem.length < 4) bad(n, 'no question text');
          if (!Array.isArray(o) || o.length !== 4) bad(n, 'not exactly four options'); else { if (o.some((z) => !z)) bad(n, 'an option is empty'); if (new Set(o.map((z) => z.trim().toLowerCase())).size !== 4) bad(n, 'two options are the same'); }
          if (a != null && !(a >= 0 && a < 4)) bad(n, 'the answer does not point to an option'); if (!x.u || !J.unit(x.u)) bad(n, 'no valid unit'); if (x.tp && !topics.has(x.tp)) bad(n, 'unknown topic ' + x.tp);
          if (x.t && (x.t.length !== 4 || x.t[2].length < 3 || x.t[3].length < 3 || x.t[2].some((z) => !z) || x.t[3].some((z) => !z))) bad(n, 'a matching list is incomplete'); if (x.p != null && !d.pas[x.p]) bad(n, 'its passage is missing');
          const key = (stem + JSON.stringify([x.t, x.g, x.p]) + o.join('|')).toLowerCase(); if (seen.has(key)) bad(n, 'repeats another question of the paper'); seen.add(key);
        }
      }
      return out;
    }
  };
}
