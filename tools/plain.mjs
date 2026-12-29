/* Chapters written as plain text: src/content/plain/<hi|en>/*.txt, several chapters in one file. This tool turns them into
   chapter files in src/content/made/. One line is one thing; the first signs say what it is:
   === 10-geo-1 | 40          new chapter, minutes            > one line about the chapter      >> introduction
   ## Heading | short name    new section, also a topic       text without sign: a paragraph    - list    1) numbered list
   = formula | what it is     ! Title: text   a box           * short version of the section    %% row | row   table (first row: heads)
   @ term | meaning | example ~ year | event                  & Title | question | step ; step | answer   worked example
   ? question | right | wrong | wrong | wrong | explanation   (?2 and ?3: harder)
   ?a2 assertion | reason | 0 to 3 | explanation              ?s2 question | statement ; statement ; statement | right | wrong | wrong | wrong | explanation
   ?c passage                 ?: question of this passage | right | wrong | wrong | wrong | explanation
   Question numbers are section × 100 + place in the section, so new questions belong at the end of a section.
   A chapter may also hold questions only, without any section. Then every line makes questions by itself:
   ? as above (numbers 1 to 99)   @ term | meaning (1001 and more)   ~ year | event (2001 and more, at least four)
   % Which river … {}? | left = right ; left = right | further wrong answers ; …      one question for each pair (3001 and more)
   New lines belong at the end of their kind, so that the numbers keep their meaning. Exercises with numbers come from tools/numbers.mjs (4001 and more). */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BOOKS } from '../src/content/syllabus.js';
import { rnd } from '../src/lib/drill.js';
import { NUM } from './numbers.mjs';
const C = join(dirname(fileURLToPath(import.meta.url)), '../src/content'), P = join(C, 'plain'), M = join(C, 'made'), pad = (n) => String(n).padStart(3, '0'), cut = (s) => s.split(' | ').map((x) => x.trim());
const W = { en: { match: 'Terms and meanings', matchd: 'Find the partner of every term.', ask: 'Place the right meaning beside each term.', heads: ['Term', 'Meaning'], order: 'In the right order', orderd: 'Which came first?', fig: 'Case written for this platform' }, hi: { match: 'शब्द और अर्थ', matchd: 'हर शब्द का सही अर्थ खोजिए।', ask: 'हर शब्द के सामने सही अर्थ रखिए।', heads: ['शब्द', 'अर्थ'], order: 'सही क्रम', orderd: 'पहले क्या हुआ?', fig: 'इस मंच के लिए लिखी गई घटना' } };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const Q = { en: { all: 'Questions of this chapter', line: 'Questions for practice and for tests.', intro: 'The questions of this chapter are ready. Practise them one by one with an explanation after every answer, or take the timed test. The reading text will be added later.', new9: 'The questions of this chapter are ready. Practise them one by one with an explanation after every answer, or take the timed test. The textbook of 2026-27 is new. The questions follow the subject of the chapter and have not been compared with the book yet. The reading text will be added later.', a: (m) => `${m} What is this called?`, b: (x) => `What is meant by “${x}”?`, a2: (m) => `Who or what is described here? ${m}`, b2: (x) => `Who or what is “${x}” in this lesson?`, d: (e) => `When was this: ${e}?`, p: (x, y) => `Right pair: ${x} and ${y}.` }, hi: { all: 'इस अध्याय के प्रश्न', line: 'अभ्यास और परीक्षा के प्रश्न।', intro: 'इस अध्याय के प्रश्न तैयार हैं। एक-एक करके अभ्यास कीजिए, हर उत्तर के बाद व्याख्या मिलेगी, या समय के साथ परीक्षा दीजिए। पढ़ने का पाठ बाद में जोड़ा जाएगा।', new9: 'इस अध्याय के प्रश्न तैयार हैं। एक-एक करके अभ्यास कीजिए, हर उत्तर के बाद व्याख्या मिलेगी, या समय के साथ परीक्षा दीजिए। 2026-27 की पाठ्यपुस्तक नई है। ये प्रश्न अध्याय के विषय पर हैं और अभी पुस्तक से मिलाए नहीं गए हैं। पढ़ने का पाठ बाद में जोड़ा जाएगा।', a: (m) => `${m} इसे क्या कहते हैं?`, b: (x) => `“${x}” का क्या अर्थ है?`, a2: (m) => `यहाँ किसका वर्णन है? ${m}`, b2: (x) => `इस पाठ में “${x}” कौन या क्या है?`, d: (e) => `यह कब हुआ: ${e}?`, p: (x, y) => `सही जोड़ी: ${x} और ${y}।` } };
const hash = (s) => [...s].reduce((a, x) => (a * 31 + x.codePointAt(0)) >>> 0, 7), stop = (s) => (/[।.?!]$/.test(s) ? s : s + '.');
/* four options: the right one first (the page mixes them), three different others of the same kind */
const four = (right, pool, key) => { const r = rnd(hash(key)), o = [], low = (x) => x.toLowerCase(), left = [...new Set(pool)].filter((x) => low(x) !== low(right)); while (o.length < 3 && left.length) o.push(left.splice(r.int(0, left.length - 1), 1)[0]); if (o.length === 3 && o.every((x) => x.length < right.length)) { const long = left.filter((x) => x.length >= right.length); if (long.length) o[2] = long[r.int(0, long.length - 1)]; } return o.length === 3 ? [right, ...o] : null; };
export function parse(text, l, file) {
  const out = [], bad = []; let c = null, s = null, no = 0, cs = null, para = null;
  const flush = () => { if (para) { s.p.push(para); para = null; } };
  text.split('\n').forEach((raw, i) => {
    const x = raw.trim(), at = (m) => bad.push(`${l}/${file}:${i + 1} ${m}: ${x.slice(0, 70)}`); if (!x || x.startsWith('//')) { if (!x && s) flush(); return; }
    if (x.startsWith('=== ')) { if (s) flush(); const [id, min] = cut(x.slice(4)); const b = BOOKS.find((k) => { const m = new RegExp(`^${k.cls}-${k.sub}-${k.pre || ''}(\\d+)$`).exec(id); return m && k.ch[m[1] - (k.from || 1)]; }); if (!b) at('chapter unknown'); c = { id, lang: l, st: 'checked', plain: 1, min: +min || 40, line: '', intro: '', goals: [], src: { book: b ? b.t[l] || b.t.hi || b.t.en : '', ed: '', year: '', doc: b ? (b.code && (b.code[l] || b.code.en || b.code.hi)) || 'ncert' : 'ncert', pages: '', url: b && b.code && (b.code[l] || b.code.en) ? `https://ncert.nic.in/textbook.php?${b.code[l] || b.code.en}` : 'https://ncert.nic.in/textbook.php' }, topics: {}, pairs: [], n: 0, title: b ? b.ch[/(\d+)$/.exec(id)[1] - (b.from || 1)][l] || '' : '', read: [], terms: [], points: [], cards: [], explore: [], practise: [], watch: [], dates: [], formulas: [], q: [] }; s = null; cs = null; out.push(c); return; }
    if (!c) { at('no chapter yet'); return; }
    if (x.startsWith('>> ')) { c.intro = x.slice(3); return; } if (x.startsWith('> ')) { c.line = x.slice(2); return; }
    if (x.startsWith('## ')) { if (s) flush(); const [h, tp, pg] = cut(x.slice(3)); no = c.read.length + 1; s = { id: 's' + no, h, ...(pg ? { pg } : {}), p: [], q: [], n: 0 }; c.topics['t' + no] = tp || h; c.read.push(s); cs = null; return; }
    if (!s && !/^(\?|@ |~ |% )/.test(x)) { at('no section yet'); return; }
    let m; if (x.startsWith('% ')) { const [q, ps, more] = cut(x.slice(2)), pr = (ps || '').split(' ; ').map((y) => y.split(' = ').map((z) => z.trim())); if (!q.includes('{}') || pr.some((y) => y.length !== 2)) { at('pairs'); return; } c.pairs.push([q, pr, more ? more.split(' ; ') : []]); return; } if (x.startsWith('- ')) { if (!para || !para.list || para.n) { flush(); para = { list: [] }; } para.list.push(x.slice(2)); return; } if ((m = /^\d+\) (.*)/.exec(x))) { if (!para || !para.n) { flush(); para = { list: [], n: 1 }; } para.list.push(m[1]); return; } if (x.startsWith('%% ')) { if (!para || !para.tab) { flush(); para = { tab: [] }; } para.tab.push(cut(x.slice(3))); return; }
    if (s) flush();
    if (x.startsWith('= ')) { const [f, w] = cut(x.slice(2)); s.p.push(/^#.*#$/.test(f) ? { rx: f.slice(1, -1).trim() } : { eq: f }); if (w) c.formulas.push([/^#/.test(f) ? f : `$${f}$`, w]); return; }
    if (x.startsWith('! ')) { const k = x.indexOf(': '); s.p.push({ box: { t: x.slice(2, k), p: [x.slice(k + 2)], k: 'key' } }); return; }
    if (x.startsWith('* ')) { s.q.push(x.slice(2)); return; }
    if (x.startsWith('@ ')) { const [a, b, e] = cut(x.slice(2)); if (!b) { at('term'); return; } c.terms.push([a, b, e || '', (s && s.pg) || '']); return; }
    if (x.startsWith('~ ')) { const [a, b] = cut(x.slice(2)); if (!b) { at('date'); return; } c.dates.push([a, b]); return; }
    if (x.startsWith('& ')) { const [t, q, st, a] = cut(x.slice(2)); if (!st) { at('example'); return; } s.p.push({ work: { t, q, s: st.split(' ; '), ...(a ? { a } : {}) } }); return; }
    if (x.startsWith('?c ')) { cs = { t: x.slice(3), g: c.id + '-' + no + '-' + ((s || c).n + 1) }; return; }
    if ((m = /^\?([acs:]?)([123]?) (.*)/.exec(x))) {
      const v = cut(m[3]), k = m[1], d = +m[2] || (k ? 2 : 1), id = `${c.id}:${l}:${pad(s ? no * 100 + ++s.n : ++c.n)}`, b = { id, y: 'std', tp: 't' + (s ? no : 0), d, ...(s && s.pg ? { pg: s.pg } : {}) };
      if (k === 'a') { if (v.length !== 4) { at('assertion needs 4 parts, has ' + v.length); return; } c.q.push({ ...b, y: 'ar', as: v[0], rs: v[1], a: +v[2], ex: v[3] }); return; }
      if (k === 's') { if (v.length !== 7) { at('statements need 7 parts, has ' + v.length); return; } c.q.push({ ...b, y: 'st', q: v[0], stm: v[1].split(' ; '), ask: l === 'hi' ? 'कौन-से कथन सही हैं?' : 'Which statements are right?', o: v.slice(2, 6), a: 0, ex: v[6] }); return; }
      if (v.length !== 6) { at('question needs 6 parts, has ' + v.length); return; } if (k === ':' && !cs) at('no passage'); c.q.push({ ...b, ...(k === ':' && cs ? { y: 'cs', cs: cs.t, cg: cs.g, by: W[l].fig } : d > 1 ? { y: 'app' } : {}), q: v[0], o: v.slice(1, 5), a: 0, ex: v[5] }); return;
    }
    if (/^[?@~&!=*%#>]/.test(x) && !/^\*\*/.test(x)) { at('sign unknown'); return; } s.p.push(x);
  }); if (s) flush();
  for (const k of out) {
    const lit = /^\d+-(eng|hin)-/.test(k.id), w = lit ? { ...Q[l], a: Q[l].a2, b: Q[l].b2 } : Q[l], T = k.topics, add = (n, q, o, ex, d = 1) => { if (o) k.q.push({ id: `${k.id}:${l}:${n}`, y: 'std', tp: 't0', d, q, o, a: 0, ex }); else bad.push(`${l}/${k.id}: too few different answers for ${q}`); };
    if (!k.read.length) {
      k.line = k.line || w.line; k.intro = k.intro || (k.id.startsWith('9-') ? w.new9 : w.intro); const no = { a: k.terms.map((t) => t[0]), b: k.terms.map((t) => stop(t[1])) };
      k.terms.forEach((t, i) => { const ex = `**${t[0]}**: ${stop(t[1])}`; if (i % 2) add(1001 + i, w.b(t[0]), four(no.b[i], no.b, k.id + i), ex); else add(1001 + i, w.a(no.b[i]), four(t[0], no.a, k.id + i), ex); });
      if (k.dates.length > 3) k.dates.forEach((t, i) => add(2001 + i, w.d(t[1]), four(t[0], k.dates.map((x) => x[0]), k.id + 'd' + i), `${t[0]}: ${stop(t[1])}`));
      let n = 0; k.pairs.forEach(([q, pr, more], j) => pr.forEach(([a, b]) => { n++; add(3000 + n, q.replace('{}', a), four(b, [...pr.map((x) => x[1]), ...more], k.id + 'p' + j + a), w.p(a, b)); }));
      (NUM[k.id] || []).forEach((g, j) => { for (let i = 0, tries = 0, seen = new Set(); i < g.n && tries < 60; tries++) { const x = g.f(rnd(hash(k.id + ':' + j + ':' + tries))), o = x.o[l] || x.o; if (seen.has(x[l]) || new Set(o).size !== 4) continue; seen.add(x[l]); i++; add(4001 + j * 20 + i - 1, x[l], o.map(String), x.ex[l] || x.ex, g.d || 2); } });
    }
    if (k.q.some((q) => q.tp === 't0')) k.topics = { t0: k.title || w.all, ...T }; k.src.book = k.src.book || ''; delete k.pairs; delete k.n; delete k.title;
    /* the first mention of a term in the text is marked */
    const free = new Set(k.terms.map((t) => t[0])); for (const t of [...k.terms].sort((a, b) => b[0].length - a[0].length)) { const re = l === 'en' ? new RegExp(`(^|[^\\[|\\w])(${esc(t[0])})(?![\\w\\]])`, 'i') : new RegExp(`(^|[^\\[|\\u0900-\\u097f])(${esc(t[0])})(?![\\u0900-\\u097f\\]])`); let hit = false; for (const z of k.read) { if (hit) break; for (let i = 0; i < z.p.length && !hit; i++) { const f = (y) => { if (hit || y.includes('$') || !re.test(y)) return y; const parts = y.split(/(\[\[.*?\]\])/); return parts.map((q) => { if (hit || q.startsWith('[[') || !re.test(q)) return q; hit = true; return q.replace(re, (_, a, w) => `${a}[[${t[0]}${w === t[0] ? '' : '|' + w}]]`); }).join(''); }; if (typeof z.p[i] === 'string') z.p[i] = f(z.p[i]); else if (z.p[i].list) z.p[i].list = z.p[i].list.map(f); } } free.delete(t[0]); }
    k.read.forEach((z, i) => { delete z.n; const q = k.q.find((y) => y.tp === 't' + (i + 1) && y.y === 'std'); if (q) z.ask = { q: q.q, o: q.o, a: q.a, ex: q.ex }; }); k.points = k.read.flatMap((z) => z.q); k.goals = k.read.map((z) => z.h);
    k.cards = [...k.terms.map((t, i) => [t[0], t[1], t[2], 'k' + (i + 1)]), ...k.formulas.map((f, i) => [f[1], f[0], '', 'f' + (i + 1)]), ...k.dates.map((t, i) => [t[0], t[1], '', 'd' + (i + 1)])];
    const short = k.terms.filter((t) => t[1].length < 110 && !/\$/.test(t[0] + t[1])).slice(0, 6), v = W[l]; if (short.length > 3) k.practise.push({ id: 'match', kind: 'match', t: v.match, d: v.matchd, ask: v.ask, heads: v.heads, pairs: short.map((t) => [t[0], t[1]]) });
    if (!k.dates.length) delete k.dates; if (!k.formulas.length) delete k.formulas; if (!k.line || !k.intro) bad.push(`${l}/${k.id} line or introduction missing`);
  }
  return { out, bad };
}
/* Only files that changed are written and only files that are no longer made are removed, so that a build and a check can run at the same time. */
export function make() {
  const bad = []; let n = 0;
  for (const l of ['hi', 'en']) {
    const dir = join(M, l), seen = new Set(); mkdirSync(dir, { recursive: true });
    if (existsSync(join(P, l))) for (const f of readdirSync(join(P, l)).filter((x) => x.endsWith('.txt')).sort()) {
      const r = parse(readFileSync(join(P, l, f), 'utf8'), l, f); bad.push(...r.bad);
      for (const d of r.out) {
        if (seen.has(d.id)) bad.push(`${l}/${f}: ${d.id} twice`); if (existsSync(join(C, l, d.id + '.js'))) { bad.push(`${l}/${f}: ${d.id} exists as a full chapter`); continue; }
        seen.add(d.id); const p = join(dir, d.id + '.js'), t = `/* Written by tools/plain.mjs from src/content/plain/${l}/${f} */\nexport default ${JSON.stringify(d)};\n`; if (!existsSync(p) || readFileSync(p, 'utf8') !== t) writeFileSync(p, t); n++;
      }
    }
    for (const f of readdirSync(dir)) if (!seen.has(f.replace(/\.js$/, ''))) rmSync(join(dir, f));
  }
  return { bad, n };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const r = make(); console.log(r.bad.join('\n') || 'plain texts complete', r.n, 'chapter files'); process.exit(r.bad.length ? 1 : 0); }
