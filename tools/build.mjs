/* Build: reads the chapter files of both languages, writes the index that the platform needs, and bundles
   docs/ (website, chapters loaded one by one) and dist/syllabus.html (one file that opens without a server). */
import { build } from 'esbuild';
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, copyFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'); const C = join(ROOT, 'src/content');
import { plain as bare } from '../src/lib/marks.js';
import { make } from './plain.mjs';
const plain = (s) => bare(s).replace(/\s+/g, ' ').trim();
const words = (b) => (typeof b === 'string' ? b : b.list ? b.list.join(' ') : b.tab ? b.tab.flat().join(' ') : b.box ? [b.box.t].concat(b.box.p).join(' ') : b.more ? [b.more.t].concat(b.more.p).map(words).join(' ') : b.work ? [b.work.t, b.work.q].join(' ') : b.eq || b.rx ? [].concat(b.eq || b.rx).join(' ') : b.h || '');
export async function chapters() {
  const r = make(); if (r.bad.length) { console.error(r.bad.join('\n')); process.exit(1); }
  const out = []; for (const dir of ['', 'made']) for (const l of ['hi', 'en']) for (const f of readdirSync(join(C, dir, l)).filter((x) => x.endsWith('.js')).sort()) { const p = join(C, dir, l, f); out.push({ l, f, p, dir, d: (await import(pathToFileURL(p).href + '?t=' + statSync(p).mtimeMs)).default }); } return out;
}
export async function index() {
  const list = await chapters(), META = {}, LOAD = {}, SRC = {}, S = { hi: [], en: [] };
  for (const { l, f, d, dir } of list) {
    const at = 'c' + d.id; (META[d.id] = META[d.id] || {})[l] = { q: d.q.length, qi: d.q.map((q) => q.id), s: d.read.map((s) => s.id), m: d.explore.map((m) => [m.id, m.kind, m.t, m.d]), c: (d.cards || []).length, w: (d.watch || []).length, tp: d.topics || {}, min: d.min, line: d.line, st: d.st };
    (LOAD[d.id] = LOAD[d.id] || {})[l] = `() => import('./${dir ? dir + '/' : ''}${l}/${f}')`; (SRC[d.id] = SRC[d.id] || {})[l] = d.src ? { ed: d.src.ed } : null;
    d.read.forEach((s) => { const x = plain(s.p.map(words).join(' ')); S[l].push(['section', d.id, `${at}-read-${s.id}`, s.h, x.slice(0, 130) + (x.length > 130 ? ' …' : ''), x.slice(0, 2600)]); });
    (d.terms || []).forEach((x) => S[l].push(['term', d.id, `${at}-revise-terms`, x[0], plain(x[1])])); (d.dates || []).forEach((x) => S[l].push(['date', d.id, `${at}-revise-dates`, x[0], plain(x[1])]));
    d.explore.forEach((m) => S[l].push(['module', d.id, `${at}-explore-${m.id}`, plain(m.t), plain(m.d)]));
  }
  const maps = existsSync(join(C, 'shared')) ? readdirSync(join(C, 'shared')).filter((x) => x.endsWith('.js')) : [], obj = (o) => '{' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ':' + (typeof v === 'string' ? v : obj(v))).join(',') + '}';
  writeFileSync(join(C, 'gen.js'), `/* Written by tools/build.mjs */\nexport const META = ${JSON.stringify(META)};\nexport const LOAD = ${obj(LOAD)};\nexport const SRC = ${JSON.stringify(SRC)};\nexport const MAPS = {${maps.map((m) => `${JSON.stringify(m.slice(0, -3))}: () => import('./shared/${m}')`).join(',')}};\nexport const SEARCH = { hi: () => import('./gen-search-hi.js'), en: () => import('./gen-search-en.js') };\nexport const ADMIN = () => import('../views/admin.jsx');\n`);
  for (const l of ['hi', 'en']) writeFileSync(join(C, `gen-search-${l}.js`), 'export default ' + JSON.stringify(S[l]) + ';\n'); return list;
}
const common = { bundle: true, minify: true, target: 'es2020', jsx: 'automatic', jsxImportSource: 'preact', legalComments: 'none', charset: 'utf8', logLevel: 'warning', absWorkingDir: ROOT, define: { 'process.env.NODE_ENV': '"production"' }, external: ['fs', 'path', 'url', 'module'] };
const size = (p) => { const b = readFileSync(p); return [b.length, gzipSync(b).length].map((n) => Math.round(n / 1024) + ' KB').join(', gzipped '); };

export async function site() {
  const out = join(ROOT, 'docs'), app = join(out, 'app'), html = readFileSync(join(ROOT, 'src/index.html'), 'utf8'); rmSync(app, { recursive: true, force: true }); rmSync(join(out, 'img'), { recursive: true, force: true }); mkdirSync(app, { recursive: true }); mkdirSync(join(out, 'img'), { recursive: true }); mkdirSync(join(out, 'data'), { recursive: true });
  const r = await build({ ...common, entryPoints: { app: 'src/main.jsx' }, outdir: app, format: 'esm', splitting: true, entryNames: '[name]-[hash]', chunkNames: 'c-[hash]', metafile: true });
  const css = await build({ ...common, entryPoints: { style: 'src/style/main.css' }, outdir: app, loader: { '.woff2': 'file' }, entryNames: '[name]-[hash]', assetNames: '[name]-[hash]', metafile: true });
  const js = Object.keys(r.metafile.outputs).find((x) => /app-[A-Z0-9]+\.js$/.test(x)).split('/').pop(), st = Object.keys(css.metafile.outputs).find((x) => x.endsWith('.css')).split('/').pop(), fonts = Object.keys(css.metafile.outputs).filter((x) => /(anek-devanagari|noto-sans|inter)/.test(x)).map((x) => x.split('/').pop()), first = r.metafile.outputs['docs/app/' + js].imports.filter((x) => x.kind === 'import-statement').map((x) => x.path.split('/').pop());
  for (const f of readdirSync(join(ROOT, 'src/img'))) copyFileSync(join(ROOT, 'src/img', f), join(out, 'img', f));
  writeFileSync(join(out, 'index.html'), html.replace('<!--head-->', fonts.map((f) => `<link rel="preload" href="app/${f}" as="font" type="font/woff2" crossorigin>`).concat(first.map((f) => `<link rel="modulepreload" href="app/${f}">`), `<link rel="stylesheet" href="app/${st}">`).join('\n')).replace('<!--body-->', `<script type="module" src="app/${js}"></script>`));
  if (!existsSync(join(out, '.nojekyll'))) writeFileSync(join(out, '.nojekyll'), ''); return { js: join(app, js), st: join(app, st) };
}
export async function single() {
  mkdirSync(join(ROOT, 'dist'), { recursive: true }); const html = readFileSync(join(ROOT, 'src/index.html'), 'utf8');
  const r = await build({ ...common, entryPoints: ['src/main.jsx'], write: false, format: 'iife', outfile: 'x.js' }), css = await build({ ...common, entryPoints: ['src/style/main.css'], write: false, outfile: 'x.css', loader: { '.woff2': 'dataurl' } });
  const { PICS } = await import(pathToFileURL(join(C, 'pics.js')).href), img = {}; for (const id in PICS) { const f = PICS[id].f; img[id] = `data:image/${{ jpg: 'jpeg', png: 'png', webp: 'webp', svg: 'svg+xml' }[f.split('.').pop()]};base64,` + readFileSync(join(ROOT, 'src/img', f)).toString('base64'); }
  const safe = (s) => s.replace(/<\/(script|style)/gi, '<\\/$1'), p = join(ROOT, 'dist/syllabus.html');
  writeFileSync(p, html.replace('<!--head-->', () => '<style>' + safe(css.outputFiles[0].text) + '</style>').replace('<!--body-->', () => `<script>globalThis.__SINGLE=true;globalThis.__IMG=${JSON.stringify(img)}</script>\n<script>${safe(r.outputFiles[0].text)}</script>`)); return p;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const t0 = Date.now(), list = await index(), quick = process.argv.includes('--quick');
  if (!quick) { const { check } = await import('./check.mjs'); const bad = await check(list); if (bad.length) { console.error(bad.slice(0, 60).join('\n')); console.error(`${bad.length} problems, nothing built`); process.exit(1); } }
  const [s, one] = await Promise.all([site(), quick ? null : single()]); console.log(`${list.length} chapter files; app ${size(s.js)}; style ${size(s.st)}${one ? '; single file ' + size(one) : ''}; ${Date.now() - t0} ms`);
}
