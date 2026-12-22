// The lecture list as a page that needs no JavaScript, written to videos/index.html by tools/build.mjs.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const playlist = (id) => 'https://www.youtube.com/playlist?list=' + id, watch = (id) => 'https://www.youtube.com/watch?v=' + id;
const find = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

export function videosPage(J, B, { wordmark }) {
  const V = J.videos, list = [], url = B.links.site + 'videos/';
  const title = `Lectures for UGC NET History (code 06) and Paper 1, by unit | ${B.name}`;
  const text = 'Free YouTube playlists for every unit of UGC NET History Paper 2 and Paper 1: complete courses, lecture series that follow the standard textbooks, historiography, previous papers and IGNOU courses.';
  const source = (s) => {
    list.push({ name: s.t, url: s.pl ? playlist(s.pl) : watch(s.vids[0][0]) });
    return `<li><div><h3>${esc(s.t)}</h3><p class="small muted">${esc([s.by, s.lang, s.kind].filter(Boolean).join(', '))}${s.count ? ', about ' + s.count + ' videos' : ''}</p>${s.why ? `<p>${esc(s.why)}</p>` : ''}${s.vids ? `<ul>${s.vids.map((v) => `<li><a href="${watch(v[0])}" rel="noopener">${esc(v[1])}</a></li>`).join('')}</ul>` : ''}</div>${s.pl ? `<a class="btn small" href="${playlist(s.pl)}" rel="noopener">Open playlist</a>` : ''}</li>`;
  };
  const section = (s) => `<section id="${esc(s.id)}"><h2>${esc(s.t)}</h2><p class="small muted">${esc(s.units)}</p>${s.why ? `<p>${esc(s.why)}</p>` : ''}<ul class="srcs">${s.src.map(source).join('')}</ul>${V.search[s.id] ? `<p class="small">Search YouTube for ${V.search[s.id].map((q) => `<a href="${find(q)}" rel="noopener">${esc(q)}</a>`).join(', ')}.</p>` : ''}</section>`;
  const p2 = V.p2.map(section).join('\n'), p1 = V.p1.map(section).join('\n');
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Lectures for UGC NET History (code 06) and Paper 1', itemListElement: list.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: x.url })) };
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(text)}">
<meta name="robots" content="index, follow">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="${B.theme.light}">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${B.theme.dark}">
<link rel="canonical" href="${url}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../icons/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(B.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${B.links.site}icons/card.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="stylesheet" href="../build/app.css">
<style>
.lect { max-width: 60rem; margin: 0 auto; padding: 0 20px 40px; }
.lect > header { padding: 18px 0; } .lect h1 { margin: 10px 0; }
.lect .panel { background: var(--brand); color: var(--brand-ink); padding: 22px 24px; display: grid; gap: 10px; justify-items: start; }
.lect .panel p { margin: 0; max-width: 62ch; } .lect .panel .btn { background: var(--herb); color: var(--herb-ink, #0B1E3A); border-color: transparent; }
.lect nav ul { display: flex; flex-wrap: wrap; gap: 6px 18px; list-style: none; padding: 0; margin: 18px 0; }
.lect section { border-top: 1px solid var(--line); padding: 18px 0; } .lect section h2 { margin: 0; } .lect section p { margin: 6px 0; max-width: 70ch; }
.srcs { list-style: none; padding: 0; margin: 10px 0; display: grid; } .srcs > li { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; padding: 12px 0; border-top: 1px solid var(--line); flex-wrap: wrap; } .srcs > li > div { flex: 1 1 20rem; } .srcs h3 { margin: 0; font-size: 1.05rem; }
.lect footer { border-top: 1px solid var(--line); padding-top: 16px; }
</style>
</head>
<body>
<div class="lect">
<header><a class="brand" href="../" aria-label="${esc(B.name)}">${wordmark}</a></header>
<main>
<h1>Lectures for UGC NET History and Paper 1</h1>
<div class="panel"><p>Free lectures on YouTube for every unit of both papers. The playlists were found through web searches in ${esc(V.checked)} and have not been opened one by one, so check that a playlist suits you before you commit to it. Descriptions summarise the title and the listing.</p><a class="btn" href="../#videos">Keep a record of the lectures you watch</a></div>
<nav aria-label="Sections"><ul>${V.p2.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.t)}</a></li>`).join('')}<li><a href="#paper1">Paper 1</a></li></ul></nav>
<h2>Paper 2, History</h2>
${p2}
<h2 id="paper1">Paper 1</h2>
${p1}
</main>
<footer><p class="small muted">${esc(B.affiliation)} The lectures belong to the teachers and channels named above; this page only links to them.</p><p class="small"><a href="../">${esc(B.name)}</a></p></footer>
</div>
</body>
</html>
`;
}
