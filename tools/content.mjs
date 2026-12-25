// Loads content and generators into a sandbox so that the build, the checks and the tests can inspect the same data
// the application uses.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { root, bundles, INDEX } from './manifest.mjs';

export function brand() { const ctx = {}; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(readFileSync(join(root, 'src/brand.js'), 'utf8'), ctx); return ctx.JRF.BRAND; }
export const CONTENT = [...new Set(['src/brand.js', 'src/core/namespace.js', 'src/content/units.js', ...bundles.topics.files, ...bundles.bank.files, ...bundles.diagrams.files, ...bundles.atlas.files, ...bundles.research.files, ...bundles.lab.files, ...bundles.lectures.files, ...bundles.pages.files, ...['visual', 'chronicle', 'shelf', 'process', 'mapping', 'minds', 'memory', 'vault'].filter((n) => bundles[n]).flatMap((k) => bundles[k].files), ...Object.keys(bundles).filter((k) => k.startsWith('notes-')).flatMap((k) => bundles[k].files)])]
  .filter((p) => p !== INDEX && !p.startsWith('src/features/') && !p.startsWith('src/ui/'));
export function load({ mask = true, base = root } = {}) {
  const ctx = { console: { log() {}, warn() {}, error: console.error }, btoa, atob, setTimeout, clearTimeout };
  ctx.window = ctx; vm.createContext(ctx);
  for (const p of CONTENT) { const q = join(base, p); if (!existsSync(q) || (!mask && p.endsWith('qmask.js'))) continue; vm.runInContext(readFileSync(q, 'utf8'), ctx, { filename: p }); }
  return ctx.JRF;
}
