// Which source files make up each bundle, and which bundles each one needs first.
// `core` is loaded with the page; the others are fetched when a screen asks for them (src/core/loader.js).
import { existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const c = (...n) => n.map((x) => `src/content/${x}.js`), f = (...n) => n.map((x) => `src/features/${x}.js`);
const H = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8', 'h9', 'h10'];

export const INDEX = '@topic-index';            // written by the build from the topic files
export const CATALOGUE = '@paper-catalogue';     // written by the build from src/papers
export const bundles = {
  core: { files: ['src/brand.js', 'src/core/namespace.js', 'src/core/loader.js', ...c('units'), INDEX, 'src/core/store.js', 'src/core/learner.js', 'src/core/sync.js', 'src/core/plan.js', 'src/core/routes.js', 'src/ui/kit.js', 'src/ui/shell.js', 'src/core/windows.js', 'src/core/gate.js', ...f('account', 'dashboard'), 'src/core/offline.js', 'src/boot.js'], needs: [] },
  topics: { files: [...H.map((x) => `src/content/topics/${x}.js`), 'src/content/topics/p1.js', 'src/content/topics/w1.js', ...c('passages', 'outline')], needs: [] },
  bank: { files: [...c('historians', 'bookfacts', 'extraq', 'dynasties', 'events', 'pairs', 'pairs2', 'places', 'classify', 'qmask'), 'src/bank/generators.js', 'src/bank/historiography.js', 'src/bank/explain.js'], needs: ['topics'] },
  practice: { files: ['src/ui/marks.js', 'src/ui/charts.js', ...f('quiz', 'exam', 'pyq', 'errors')], needs: ['bank'] },
  papers: { files: [CATALOGUE, ...f('papers')], needs: ['practice'] },
  study: { files: ['src/ui/marks.js', 'src/ui/charts.js', ...f('study', 'revise')], needs: [] },
  diagrams: { files: [...c('diagrams'), ...f('diagrams')], needs: ['topics'] },
  atlas: { files: ['src/ui/order.js', ...c('atlas'), ...f('explore', 'atlas')], needs: ['bank'] },
  research: { files: [...c('library', 'debates', 'concepts', 'primary'), ...f('library', 'studio')], needs: ['topics'] },
  scholars: { files: f('historiography', 'graph'), needs: ['bank', 'research'] },
  visual: { files: ['src/ui/order.js', 'src/ui/visual.js', 'src/ui/board.js', 'src/ui/signs.js'], needs: ['bank', 'atlas', 'research'] },
  chronicle: { files: [...c('visual/events-ancient', 'visual/events-medieval', 'visual/events-modern', 'visual/sequences', 'visual/palace'), ...f('v-timeline', 'v-games', 'v-palace')], needs: ['visual'] },
  shelf: { files: [...c('visual/books', 'visual/relations'), ...f('v-books', 'v-historians')], needs: ['visual', 'scholars'] },
  process: { files: [...c('visual/charts', 'visual/charts-modern', 'visual/charts-national', 'visual/charts-world'), ...f('v-charts')], needs: ['visual', 'diagrams'] },
  mapping: { files: [...c('visual/stages', 'visual/stages-2', 'visual/stages-3'), ...f('v-maps')], needs: ['visual'] },
  minds: { files: [...c('visual/minds-1', 'visual/minds-2', 'visual/minds-3', 'visual/minds-4', 'visual/minds-5', 'visual/minds-7', 'visual/minds-8', 'visual/minds-9', 'visual/minds-10', 'visual/minds-w', 'visual/minds-p'), ...f('v-mind')], needs: ['visual', 'practice'] },
  vault: { files: f('v-vault'), needs: ['memory'] },
  memory: { files: [...c('visual/words'), ...f('v-cards', 'v-mnemonics', 'v-errors')], needs: ['chronicle', 'shelf', 'process', 'mapping', 'minds', 'study', 'practice'] },
  search: { files: f('search'), needs: ['bank', 'atlas', 'diagrams', 'research'] },
  lab: { files: ['src/ui/order.js', ...c('lab'), ...f('lab', 'lab-paper1')], needs: ['bank', 'practice', 'research', 'atlas'] },
  analytics: { files: ['src/ui/charts.js', ...f('analytics', 'reports')], needs: [] },
  lectures: { files: [...c('lectures'), ...f('lectures')], needs: [] },
  books: { files: f('books'), needs: ['bank', 'practice', 'study'] },
  pages: { files: ['src/ui/order.js', ...c('changelog'), ...f('guide', 'calendar', 'pages', 'welcome')], needs: [] },
  desk: { files: f('desk'), needs: ['bank', 'practice', 'research'] },
  /* accounts and synchronisation; needed only on the website, so the single-file copies leave them out */
  supabase: { files: ['vendor/supabase.js'], needs: [] },
  cloud: { files: ['src/cloud/map.js', 'src/cloud/base.js', 'src/cloud/engine.js', 'src/cloud/mirror.js', 'src/cloud/auth.js', ...f('cloud')], needs: ['supabase'] },
  owner: { files: f('cloud-owner'), needs: ['cloud', 'analytics'] }
};
export const ONLINE = ['supabase', 'cloud', 'owner'];
/* One bundle of essays and explanations per unit, so that a reader downloads only the units being studied */
for (const u of [...H, 'p1', 'w1']) bundles['notes-' + u] = { files: [`src/content/notes/${u}.js`], needs: ['topics'] };

export const css = ['tokens', 'base', 'components', 'features', 'studio'].map((x) => `src/design/${x}.css`);
/* Order used for the single-file copies: dependencies first, boot last, no file twice. */
export function inOrder(has = (p) => p === INDEX || p === CATALOGUE || existsSync(join(root, p))) {
  const done = new Set(), files = [], add = (name) => { if (done.has(name)) return; done.add(name); bundles[name].needs.forEach(add); bundles[name].files.forEach((p) => { if (has(p) && !files.includes(p) && p !== 'src/boot.js') files.push(p); }); };
  Object.keys(bundles).filter((n) => !ONLINE.includes(n)).forEach(add); files.push('src/boot.js');
  return files;
}
export function missing() { return [...new Set(Object.values(bundles).flatMap((b) => b.files))].filter((p) => p !== INDEX && p !== CATALOGUE && !existsSync(join(root, p))); }
export function unused() {
  const used = new Set(Object.values(bundles).flatMap((b) => b.files)), out = [];
  const walk = (d) => readdirSync(join(root, d), { withFileTypes: true }).forEach((e) => { const p = `${d}/${e.name}`; if (e.isDirectory()) walk(p); else if (p.endsWith('.js') && !used.has(p)) out.push(p); });
  walk('src'); return out;
}
