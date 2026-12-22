// Compares the source library with the Open Library catalogue. Usage: node tools/bib.mjs [--write]
// A record is confirmed when a catalogue entry has the same author surname, the same main title and an edition dated in
// the stated year (one year of tolerance, because title pages and catalogues often differ by a year).
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import vm from 'node:vm';
import { root } from './manifest.mjs';
const file = root + '/src/content/library.js', src = readFileSync(file, 'utf8');
const ctx = { window: {} }; ctx.window.JRF = {}; vm.createContext(ctx); vm.runInContext(src, ctx); const LIB = ctx.window.JRF.LIB;
const get = (u) => new Promise((res) => execFile('curl', ['-s', '-m', '25', u], { maxBuffer: 2e7 }, (e, o) => { try { res(JSON.parse(o)); } catch { res(null); } }));
const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u2019|'/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const main = (s) => norm(s.split(/[:(]/)[0]).replace(/^(the|a|an) /, '').replace(/( c)? \d{4}.*$/, '').trim();
async function one(r) {
  if (!r.publicationYear || r.sourceType === 4) return [r.id, null, 'skipped'];
  const people = r.author.replace(/,? (translated|edited) by /g, '|').replace(/ and |, /g, '|').split('|').map((x) => norm(x).split(' ').pop()).filter((x) => x.length > 2), t = main(r.title);
  const qs = [`title=${encodeURIComponent(t)}&author=${encodeURIComponent(people[0] || '')}`, `q=${encodeURIComponent(t + ' ' + (people[1] || people[0] || ''))}`];
  let best = null;
  for (const q of qs) {
    const d = await get(`https://openlibrary.org/search.json?${q}&limit=8&fields=key,title,subtitle,author_name,first_publish_year,publish_year,edition_count`); if (!d || !d.docs) continue;
    for (const x of d.docs) { const tt = main(x.title), au = norm((x.author_name || []).join(' ')); if (!(tt.startsWith(t.slice(0, 24)) || t.startsWith(tt.slice(0, 24)) && tt.length > 8)) continue; if (!people.some((p) => au.includes(p))) continue; const ys = [...(x.publish_year || []), x.first_publish_year].filter(Boolean), near = ys.some((y) => Math.abs(y - r.publicationYear) <= 1), c = { k: x.key.replace('/works/', ''), first: x.first_publish_year, near, title: x.title, au: (x.author_name || []).slice(0, 2).join('; ') }; if (!best || (near && !best.near)) best = c; if (near) break; }
    if (best && best.near) break;
  }
  return [r.id, best, best ? (best.near ? 'ok' : 'year ' + r.publicationYear + ' but catalogue first ' + best.first) : 'not found'];
}
const out = [], todo = LIB.slice(); await Promise.all(Array.from({ length: 6 }, async () => { while (todo.length) out.push(await one(todo.shift())); }));
const ok = out.filter((x) => x[2] === 'ok').sort((a, b) => (a[0] < b[0] ? -1 : 1)); out.filter((x) => x[2] !== 'ok' && x[2] !== 'skipped').forEach((x) => console.log(x[0].padEnd(20), x[2], x[1] ? `| ${x[1].title} | ${x[1].au}` : ''));
console.log(ok.length, 'confirmed of', LIB.length);
if (process.argv.includes('--write')) writeFileSync(file, src.replace(/var OK = \{[^}]*\}/, 'var OK = {/*VERIFIED*/' + ok.map((x) => `'${x[0]}':'${x[1].k}'`).join(',') + '}'));
