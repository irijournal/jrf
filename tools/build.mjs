// Builds every published file from src/. Run `node tools/build.mjs` after any change.
//   src/content/qmask.js   which generated questions survive the check for repeats
//   index.html, build/     the published site: a small core, the stylesheet and bundles fetched on demand
//   sw.js                  offline copy of the shell and of every section already opened
//   dist/index.html        the whole platform in one file, for use without a connection
//   dist/artifact.html     the same for claude.ai, without the document wrapper
//   videos/index.html      the lecture list as a page that needs no JavaScript
//   manifest.webmanifest, favicon.svg, robots.txt, sitemap.xml, README.md
// The build stops if tools/lint.mjs finds prohibited punctuation, an earlier brand name or a broken question.
// --draft reports the faults without stopping; --quick leaves the check out, for a look at the screen while writing.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { root, bundles, css as cssFiles, INDEX, CATALOGUE, ONLINE, inOrder, missing, unused } from './manifest.mjs';
import { brand, load } from './content.mjs';
import { writeMask } from './qmask.mjs';
import { lint, pending } from './lint.mjs';
import { videosPage } from './videos.mjs';
import { readme } from './readme.mjs';
import { readPapers } from './papers.mjs';

const B = brand(), quick = process.argv.includes('--quick'), draft = quick || process.argv.includes('--draft');
const read = (p) => readFileSync(join(root, p), 'utf8'), write = (p, s) => writeFileSync(join(root, p), s);
const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(0) + ' KB', hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const today = new Date().toISOString().slice(0, 10);

const m = writeMask();
console.log(`questions: ${m.kept} kept of ${m.raw} generated, ${m.raw - m.kept} repeats removed`);
if (missing().length) console.log('not written yet: ' + missing().join(', '));
if (unused().length) console.log('not in any bundle: ' + unused().join(', '));

const PAPERS = readPapers();
const J = load(), problems = quick ? [] : [...lint(J), ...PAPERS.problems(J)], waiting = quick ? [] : pending(J);
if (waiting.length) console.log(`${waiting.length} question(s) still wait for a written explanation`);
if (problems.length) {
  console.log(`${problems.length} problem(s) found by the content check:`); problems.slice(0, draft ? 12 : 60).forEach((p) => console.log('  ' + p));
  if (!draft) { console.error('Build stopped. Correct the content, or use --draft for a local preview.'); process.exit(1); }
}

/* ---------- scripts ---------- */
const index = 'window.JRF.TOPIC_INDEX = 1;\n' + J.topics.map((t) => 'JRF.T(' + JSON.stringify({ id: t.id, u: t.u, t: t.t, h: t.h, np: (t.p || []).length, nq: (t.q || []).length, sc: (J.NOTES[t.id] || {}).sc }) + ');').join('\n') + `\nJRF.HNAMES = ${JSON.stringify(Object.fromEntries(J.historians.filter((x) => J.LIB.some((r) => (r.relatedHistorians || []).includes(x.id))).map((x) => [x.id, x.n])))};\nJRF.COUNTS = ${JSON.stringify(counts())};\n`;
function counts() {
  const by = {}; J.G.keptBank().forEach((x) => { by[x.src] = (by[x.src] || 0) + 1; });
  return { bank: m.kept, by, topics: J.coreTopics().length, historians: J.historians.length, dynasties: J.dyn.length, events: J.events.length, places: J.places.length, sources: (J.LIB || []).length, noted: Object.keys(J.X).length, essays: Object.keys(J.NOTES).length };
}
const src = (p) => p === INDEX ? index + `\nJRF.PAPER_COUNT = ${JSON.stringify(PAPERS.counts)};` : p === CATALOGUE ? PAPERS.catalogue() : read(p);
/* Comments and indentation are dropped; nothing else is changed, so errors still point to readable code */
const slim = (s) => s.replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '').replace(/^[ \t]+/gm, '').replace(/^\/\/.*$/gm, '').replace(/[ \t]+\/\/ .*$/gm, '').replace(/\n{2,}/g, '\n');
const has = (p) => p === INDEX || p === CATALOGUE || existsSync(join(root, p));
const bundleSrc = Object.fromEntries(Object.entries(bundles).map(([n, b]) => [n, b.files.filter(has).map((p) => p.startsWith('vendor/') ? src(p) : slim(src(p))).join('\n')]));
const cssAll = cssFiles.map(read).join('\n'), cssSlim = cssAll.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n{2,}/g, '\n');
const build = hash(Object.values(bundleSrc).join('') + cssSlim);
const needs = Object.fromEntries(Object.entries(bundles).filter(([n]) => n !== 'core').map(([n, b]) => [n, b.needs]));
const boot = (base) => `window.JRF = window.JRF || {}; JRF.BUNDLE = ${JSON.stringify({ base, build, needs })}; JRF.loaded = {${base ? '' : Object.keys(needs).filter((n) => !ONLINE.includes(n)).map((n) => `'${n}':1`).join(',')}};`;

rmSync(join(root, 'build'), { recursive: true, force: true }); mkdirSync(join(root, 'build')); mkdirSync(join(root, 'dist'), { recursive: true }); mkdirSync(join(root, 'videos'), { recursive: true });
for (const [n, s] of Object.entries(bundleSrc)) write(`build/${n}.js`, (n === 'core' ? boot('build/') + '\n' : '') + s);
mkdirSync(join(root, 'build/papers')); PAPERS.list.forEach((p) => write(`build/papers/${p.id}.json`, p.text));
write('build/app.css', cssSlim.replace(/url\(fonts\//g, 'url(../src/fonts/'));

/* ---------- pages ---------- */
const topicsList = J.units.filter((u) => u.paper === 2 && /^H/.test(u.id));
const description = `Preparation for UGC NET History (subject code 06) and Paper 1: notes on every unit, ${m.kept.toLocaleString('en-IN')} practice questions, historiographical debates, a source library, mock examinations and adaptive revision.`;
const jsonld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebApplication', name: B.name, alternateName: B.descriptor, url: B.links.site, applicationCategory: 'EducationalApplication', operatingSystem: 'Any (web browser)', inLanguage: 'en', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, description: B.summary, educationalUse: 'Examination preparation', audience: { '@type': 'EducationalAudience', educationalRole: 'student' } },
  { '@type': 'Course', name: 'UGC NET History (06) and Paper 1', description: 'The ten units of Paper 2 History: ' + topicsList.map((u) => u.name).join('; ') + '. Paper 1 is covered in ten further units.', provider: { '@type': 'Organization', name: B.name, url: B.links.site }, isAccessibleForFree: true, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'P120D' } },
  { '@type': 'FAQPage', mainEntity: [
    ['What is the pattern of the UGC NET History examination?', 'There are two papers in one computer-based sitting of three hours. Paper 1 has 50 questions for 100 marks and Paper 2, History, has 100 questions for 200 marks. Each question carries two marks and there is no negative marking.'],
    ['How many units are there in UGC NET History Paper 2?', 'There are ten units: ' + topicsList.map((u) => u.name).join('; ') + '.'],
    ['Are the practice questions actual previous-year questions?', `The section Previous papers holds ${PAPERS.counts.papers} question papers of past sessions with ${PAPERS.counts.questions} questions, and each states its date and the origin of its key. The rest of the repository consists of editorial and generated practice questions, which are labelled as such.`],
    [`Is ${B.name} connected with the National Testing Agency?`, B.affiliation]
  ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
] };
const favicon = B.mark({ attrs: `role="img" aria-label="${esc(B.name)}"` });
const favURI = 'data:image/svg+xml,' + encodeURIComponent(favicon);
const wordmark = `<span class="w-lead">${esc(B.words[0])}</span><span class="w-plus">${esc(B.words[1])}</span><span class="w-tail">${esc(B.words[2])}</span>`;
const page = (o) => { const v = { name: esc(B.name), descriptor: esc(B.descriptor), invitation: esc(B.invitation), summary: esc(B.summary), affiliation: esc(B.affiliation), site: B.links.site, light: B.theme.light, dark: B.theme.dark, description: esc(description), jsonld: JSON.stringify(jsonld).replace(/</g, '\\u003c'), wordmark, ...o }; return read('src/templates/index.html').replace(/\{\{(\w+)\}\}/g, (t, k) => { if (!(k in v)) throw new Error('Unknown template field ' + k); return v[k]; }); };
write('index.html', page({
  icons: '<link rel="icon" href="favicon.svg" type="image/svg+xml">\n<link rel="icon" href="icons/icon-32.png" sizes="32x32" type="image/png">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n<link rel="manifest" href="manifest.webmanifest">',
  styles: `<link rel="preload" href="src/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="src/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="build/app.css?v=${build}">`,
  videos: 'videos/', scripts: `<script src="build/core.js?v=${build}"></script>`
}));

/* single-file copies: fonts embedded, every bundle included */
const font = (n) => 'url(data:font/woff2;base64,' + readFileSync(join(root, 'src/fonts', n)).toString('base64') + ')';
const cssEmbedded = cssSlim.replace(/url\(fonts\/([\w-]+\.woff2)\)/g, (t, n) => font(n));
const all = boot('') + '\n' + inOrder().map((p) => slim(src(p))).join('\n').replace(/<\/script/gi, '<\\/script');
const single = page({ icons: `<link rel="icon" href="${favURI}">`, styles: `<style>${cssEmbedded}</style>`, videos: B.links.site + 'videos/', scripts: PAPERS.blocks() + `<script>${all}</script>` });
write('dist/index.html', single);
const artifact = `<title>${esc(B.name)} | UGC NET History</title>\n<meta name="claude:search" content="${esc(`${B.name} is a study platform for UGC NET History (code 06) and Paper 1. The reader follows a dated study plan, reads topic notes, answers practice questions and mock papers, reviews flashcards, and explores historians, debates, sources, maps, timelines and dynasties. Blue, white and lime poster look with large lettering. Also known as an exam preparation app, question bank, revision planner or JRF study tracker.`)}">\n<meta name="claude:viewport-fit-sides" content="cover">\n<meta name="theme-color" content="${B.theme.light}">\n<style>${cssEmbedded}</style>\n${PAPERS.blocks()}<script>${all}</script>\n`;
write('dist/artifact.html', artifact);

write('favicon.svg', favicon + '\n');
write('manifest.webmanifest', JSON.stringify({ id: './', name: `${B.name}: ${B.descriptor}`, short_name: B.name, description: B.summary, start_url: './#today', scope: './', display: 'standalone', background_color: B.theme.light, theme_color: B.theme.bar, lang: 'en-IN', categories: ['education', 'books'],
  icons: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }, { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  shortcuts: [['Continue studying', 'today'], ['Revision centre', 'revise'], ['Practice', 'practice'], ['Source library', 'library']].map(([name, h]) => ({ name, url: './#' + h })) }, null, 2) + '\n');
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${B.links.site}sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'videos/'].map((p) => `  <url><loc>${B.links.site}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const core = ['./', 'index.html', `build/core.js?v=${build}`, `build/app.css?v=${build}`, 'favicon.svg', 'manifest.webmanifest', ...readdirSync(join(root, 'src/fonts')).filter((x) => x.endsWith('.woff2')).map((x) => 'src/fonts/' + x)];
write('sw.js', read('src/templates/sw.js').replace(/\{\{build\}\}/g, build).replace(/\{\{slug\}\}/g, B.slug).replace('{{core}}', JSON.stringify(core)));
write('videos/index.html', videosPage(J, B, { favURI, wordmark, css: cssSlim.replace(/url\(fonts\//g, 'url(../src/fonts/') }));
write('README.md', readme(J, B, m));
console.log(`edition ${B.edition}, build ${build}`);
console.log(`core ${kb(bundleSrc.core)}, css ${kb(cssSlim)}, ` + Object.entries(bundleSrc).filter(([n]) => n !== 'core' && !n.startsWith('notes-')).map(([n, s]) => `${n} ${kb(s)}`).join(', '));
console.log(`${PAPERS.counts.papers} question papers with ${PAPERS.counts.questions} questions, ${kb(PAPERS.list.map((p) => p.text).join(''))}`);
console.log(`dist/index.html ${kb(single)}, dist/artifact.html ${kb(artifact)}`);
