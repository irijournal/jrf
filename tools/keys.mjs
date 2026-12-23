/* Every text used in the code exists in both languages, and no entry is left over. Run by the check. */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.jsx?$/.test(f) ? [p] : []; });
const DYN = { classLine: [9, 10, 11, 12], how: ['1', '2', '3', '4', '1t', '2t', '3t', '4t'], stepMode_: ['read', 'explore', 'revise', 'practise', 'test', 'watch'], m_: ['explore', 'read', 'watch', 'revise', 'practise', 'test'], k_: ['timeline', 'map', 'concept', 'compare', 'diagram', 'source', 'archive', 'process', 'graph', 'lab'], y_: ['std', 'con', 'fac', 'ar', 'st', 'mt', 'cs', 'src', 'app', 'ana'], st_: ['checked', 'approved', 'draft', 'off'], ps_: ['v', 'n', 'a', 'm', 'am'], ins: [1, 2, 3, 4, 5, 6], ar: [1, 2, 3, 4], x_: ['match', 'order', 'sort', 'blanks', 'drill', 'locate', 'label'], s_: ['chapter', 'section', 'term', 'module', 'date'], g_: ['bar', 'line', 'share'], ad_: ['overview', 'syllabus', 'chapter', 'questions', 'exams', 'students', 'publish'], ce_: ['info', 'reading', 'notes', 'media', 'modules', 'pdf'] };
const N = { about: 6, privacy: 5, terms: 5, help: 9, contact: 2 };
export async function keys(root) {
  const used = new Set(), bad = [], src = walk(join(root, 'src')).filter((f) => !/i18n\/(hi|en)\.js$|content\/(hi|en|shared)\//.test(f.replace(/\\/g, '/'))).map((f) => readFileSync(f, 'utf8')).join('\n');
  for (const m of src.matchAll(/\bt\(\s*'([A-Za-z0-9_]+)'\s*([,)+?])/g)) if (m[2] !== '+') used.add(m[1]); else if (!DYN[m[1]] && !DYN[m[1].replace(/_$/, '')]) bad.push('unknown group ' + m[1]);
  Object.keys(DYN).forEach((k) => DYN[k].forEach((x) => used.add(k + x))); Object.keys(N).forEach((k) => { used.add(k); for (let i = 1; i <= N[k]; i++) { used.add(k + i); used.add(k + i + 't'); } });
  const hi = (await import(join(root, 'src/i18n/hi.js'))).default, en = (await import(join(root, 'src/i18n/en.js'))).default, words = new Set([...src.matchAll(/'([A-Za-z][A-Za-z0-9_]+)'/g)].map((m) => m[1]));
  for (const [n, d] of [['hi', hi], ['en', en]]) { for (const k of used) if (d[k] == null) bad.push(`${n}: missing ${k}`); for (const k of Object.keys(d)) if (!used.has(k) && !words.has(k)) bad.push(`${n}: not used ${k}`); }
  for (const k of new Set([...Object.keys(hi), ...Object.keys(en)])) if ((hi[k] == null) !== (en[k] == null)) bad.push('only in one language: ' + k);
  for (const [n, d] of [['hi', hi], ['en', en]]) for (const k in d) { const v = typeof d[k] === 'function' ? String(d[k]) : d[k]; if (/[\u2012-\u2015\u2192\u00b7]/.test(v)) bad.push(`${n}: forbidden sign in ${k}`); if (n === 'en' && k !== 'help3t' && /[\u0900-\u097f]/.test(v)) bad.push('en: Devanagari in ' + k); }
  return bad;
}
if (process.argv[1] === new URL(import.meta.url).pathname) { const b = await keys(new URL('..', import.meta.url).pathname); console.log(b.join('\n') || 'texts complete'); process.exit(b.length ? 1 : 0); }
