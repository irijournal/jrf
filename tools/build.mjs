// Builds, from index.html + src/:
//   src/data/qmask.js  — which generated questions survive the no-repeats check (see G.dedupe in src/js/20-gen.js)
//   dist/index.html    — one self-contained file (open offline, send on WhatsApp)
//   dist/artifact.html — the same app without <html>/<head>/<body> wrappers, for claude.ai Artifacts
//   videos/index.html  — a static, search-friendly page of the curated YouTube playlists
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { writeMask } from './qmask.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);

const m = writeMask(root, scripts);
console.log(`questions: ${m.kept} kept of ${m.raw} generated (repeats removed: ${m.raw - m.kept})`);

const css = readFileSync(join(root, 'src/css/app.css'), 'utf8');
const js = scripts.map((s) => `/* ${s} */\n` + readFileSync(join(root, s), 'utf8').replace(/<\/script/gi, '<\\/script')).join('\n');
const fonts = html.match(/<link rel="preconnect"[^>]*>\s*<link rel="preconnect"[^>]*>\s*<link rel="stylesheet" href="https:\/\/fonts[^>]*>/)[0];
const favicon = 'data:image/svg+xml,' + encodeURIComponent(readFileSync(join(root, 'favicon.svg'), 'utf8').trim());
// SEO head of index.html, minus the dev-only stylesheet; icons inlined so the single file works anywhere
const head = html.slice(html.indexOf('<head>') + 6, html.indexOf('</head>'))
  .replace(/<link rel="stylesheet" href="src\/css\/app.css">\s*/, '')
  .replace(/<link rel="(icon|apple-touch-icon)" href="favicon.svg"[^>]*>/g, (t, rel) => `<link rel="${rel}" href="${favicon}">`)
  .replace(/<link rel="manifest"[^>]*>\s*/, '');
const noscript = html.match(/<noscript>[\s\S]*?<\/noscript>/)[0].replace('href="videos/"', 'href="https://irijournal.github.io/jrf/videos/"');

const full = `<!doctype html>
<html lang="en">
<head>${head.trimEnd()}
<style>
${css}
</style>
</head>
<body>
${noscript}
<script>
${js}
</script>
</body>
</html>
`;
const artifact = `<title>JRF Sadhana: UGC NET History JRF Preparation</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="theme-color" content="#F26A0E">
${fonts}
<style>
${css}
</style>
<script>
${js}
</script>
`;
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/index.html'), full);
writeFileSync(join(root, 'dist/artifact.html'), artifact);

/* ---------- static Video Lectures page ---------- */
const ctx = { JRF: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'src/data/videos.js'), 'utf8'), ctx);
const V = ctx.JRF.videos;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PL = (id) => 'https://www.youtube.com/playlist?list=' + id;
const WV = (id) => 'https://www.youtube.com/watch?v=' + id;
const YS = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const list = [];
const srcHTML = (s) => {
  const url = s.pl ? PL(s.pl) : WV(s.vids[0][0]);
  list.push({ name: s.t, url });
  const vids = s.vids ? `<ul class="vl">${s.vids.map((v) => `<li><a href="${WV(v[0])}" target="_blank" rel="noopener">${esc(v[1])}</a></li>`).join('')}</ul>` : '';
  return `<article class="src"><div class="sh"><div><h3>${esc(s.t)}</h3><p class="meta"><span class="tag">${esc(s.kind)}</span>${esc(s.by)} · ${esc(s.lang)}${s.count ? ' · about ' + s.count + ' videos' : ''}</p></div>${s.pl ? `<a class="btn" href="${PL(s.pl)}" target="_blank" rel="noopener">Open playlist</a>` : ''}</div>${s.why ? `<p>${esc(s.why)}</p>` : ''}${vids}</article>`;
};
const secHTML = (sec) => `<section class="sec" id="${esc(sec.id)}"><div class="secH"><span class="un">${esc(sec.n.length > 3 ? sec.n.slice(0, 3) : sec.n)}</span><div><h2>${esc(sec.t)}</h2><p class="mut">${esc(sec.units)}</p></div></div>${sec.why ? `<p>${esc(sec.why)}</p>` : ''}${sec.src.map(srcHTML).join('')}${V.search[sec.id] ? `<p class="mut" style="margin-top:12px">Quick YouTube searches:</p><p class="chips">${V.search[sec.id].map((q) => `<a href="${YS(q)}" target="_blank" rel="noopener">${esc(q)}</a>`).join('')}</p>` : ''}</section>`;
const p2 = V.p2.map(secHTML).join('');
const p1 = V.p1.map(secHTML).join('');
const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Best YouTube playlists for UGC NET History (code 06) and Paper 1', itemListElement: list.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: x.url })) };
const vpage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Best YouTube Playlists for UGC NET History (Code 06) and Paper 1, Unit-wise | JRF Sadhana</title>
<meta name="description" content="Unit-wise YouTube playlists for UGC NET JRF History: full Paper 2 courses, Upinder Singh, Satish Chandra and Sekhar Bandyopadhyay book series, historiography, PYQs, IGNOU MA History and Kumar Bharat's Paper 1 lectures, with a free tracker.">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#F26A0E">
<link rel="canonical" href="https://irijournal.github.io/jrf/videos/">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:title" content="Best YouTube playlists for UGC NET History, unit-wise">
<meta property="og:description" content="Curated free lectures for every unit of UGC NET History Paper 2 and Paper 1, with a lecture tracker.">
<meta property="og:url" content="https://irijournal.github.io/jrf/videos/">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${fonts}
<style>
:root{--bg:#faf6f2;--card:#fff;--ink:#1e1612;--mut:#6b5c52;--line:#eedfd2;--soft:#fff4ea;--or:#f26a0e;--ord:#c2410c;--bink:#1b0d05}
@media (prefers-color-scheme:dark){:root{--bg:#15110e;--card:#1d1713;--ink:#f6eee7;--mut:#bbaa9d;--line:#3b2d24;--soft:#2a1e16;--ord:#fb923c}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
h1,h2,h3{font-family:Archivo,Inter,sans-serif;letter-spacing:-.02em;line-height:1.15;margin:0}h1{font-size:clamp(30px,6vw,46px);font-weight:800}h2{font-size:22px}h3{font-size:17px}
a{color:var(--ord)}.wrap{max-width:980px;margin:0 auto;padding:0 16px}
.band{background:var(--or);color:var(--bink);padding:22px 0 26px}.band a{color:var(--bink)}.band p{margin:8px 0 0;max-width:62ch}
.brand{display:inline-flex;align-items:center;gap:10px;font:800 18px Archivo,Inter,sans-serif;text-decoration:none;margin-bottom:14px}.brand i{width:32px;height:32px;border-radius:9px;background:var(--bink);color:var(--or);display:grid;place-items:center;font-style:normal;font-size:14px}
.cta{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:12px;background:var(--bink);color:#fff!important;font:700 15px Archivo,Inter,sans-serif;text-decoration:none;margin-top:14px}
nav.toc{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}nav.toc a{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:7px 14px;text-decoration:none;color:var(--ink);font:600 14px Inter}
.sec{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;margin:16px 0;box-shadow:0 6px 20px rgba(120,60,20,.06)}
.secH{display:grid;grid-template-columns:46px 1fr;gap:12px;align-items:center;margin-bottom:6px}.un{width:46px;height:46px;border-radius:12px;background:var(--or);color:#fff;display:grid;place-items:center;font:800 16px Archivo,sans-serif}
.mut{color:var(--mut);font-size:14px;margin:2px 0}.src{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.src p{margin:6px 0}
.sh{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:flex-start}.meta{color:var(--mut);font-size:13.5px;margin:3px 0}
.tag{display:inline-block;font:700 11.5px Inter;background:var(--soft);color:var(--ord);border-radius:6px;padding:1px 7px;margin-right:6px}
.btn{display:inline-flex;align-items:center;min-height:42px;padding:0 14px;border-radius:11px;background:var(--or);color:var(--bink);font:700 14px Archivo,Inter,sans-serif;text-decoration:none;white-space:nowrap}
.vl{margin:6px 0;padding-left:20px}.vl li{margin:4px 0}.chips{display:flex;flex-wrap:wrap;gap:6px}.chips a{border:1px solid var(--line);border-radius:999px;padding:5px 11px;text-decoration:none;color:var(--ink);font-size:13.5px}
h2.part{margin:30px 0 4px}footer{color:var(--mut);font-size:13.5px;padding:24px 0 40px;border-top:1px solid var(--line);margin-top:24px}
a:focus-visible{outline:3px solid var(--ord);outline-offset:2px}
</style>
</head>
<body>
<header class="band"><div class="wrap">
<a class="brand" href="../"><i>JS</i>JRF Sadhana</a>
<h1>Best YouTube playlists for UGC NET History (code 06), unit-wise</h1>
<p>Free lectures for every unit of Paper 2 History and Paper 1, chosen for the NET syllabus: one full course to follow, book-wise series for depth, historiography, PYQs and IGNOU MA History. Checked on YouTube in ${esc(V.checked)}.</p>
<a class="cta" href="../#videos">Track every lecture in the app →</a>
</div></header>
<main class="wrap">
<nav class="toc" aria-label="Sections">${V.p2.map((s) => `<a href="#${esc(s.id)}">${esc(s.t)}</a>`).join('')}<a href="#p1">Paper 1</a></nav>
<h2 class="part">History · Paper 2</h2>
${p2}
<h2 class="part" id="p1">Paper 1 · Kumar Bharat (UGC-NET)</h2>
${p1}
<section class="sec"><h2>How to study from a lecture</h2><ol><li><b>Before:</b> read the topic’s pointers in the app for five minutes.</li><li><b>During:</b> watch at 1.25×–1.5× and pause at every list, year and name.</li><li><b>After:</b> do 15 practice questions of that unit the same day.</li><li><b>One course per unit:</b> finish one playlist; use the others only for weak topics.</li></ol></section>
</main>
<footer><div class="wrap">JRF Sadhana is an independent study tool, not affiliated with NTA, UGC or the channels listed. Lectures belong to their creators and open on YouTube. <a href="../">Open the app</a> · <a href="https://ugcnet.nta.nic.in/" rel="noopener">Official NTA UGC NET site</a></div></footer>
</body>
</html>
`;
mkdirSync(join(root, 'videos'), { recursive: true });
writeFileSync(join(root, 'videos/index.html'), vpage);
console.log(`dist/index.html ${(full.length / 1024).toFixed(0)} KB · dist/artifact.html ${(artifact.length / 1024).toFixed(0)} KB · videos/index.html ${(vpage.length / 1024).toFixed(0)} KB · ${scripts.length} scripts`);
