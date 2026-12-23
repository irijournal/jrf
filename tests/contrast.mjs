// Reads src/design/tokens.css and checks every text and background pair used in the interface against WCAG 2.2 AA.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/design/tokens.css'), 'utf8');
const themes = {};
for (const m of css.matchAll(/\/\* theme: (\w+) \*\/([\s\S]*?)\/\* end \*\//g)) themes[m[1]] = Object.fromEntries([...m[2].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((x) => [x[1], x[2]]));
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [text, background, minimum]; 3 applies to large headings, icons and control borders
const pairs = [...['anc', 'med', 'mod', 'wor', 'his', 'res'].flatMap((f) => [['c-' + f, 'surface', 3], ['c-' + f, 'bg', 3]]), ['ink', 'bg', 7], ['ink', 'surface', 7], ['ink', 'surface-2', 7], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['muted', 'surface-2', 4.5], ['accent', 'bg', 4.5], ['accent', 'surface', 4.5], ['accent', 'surface-2', 4.5], ['accent', 'accent-soft', 4.5],
  ['brand-ink', 'brand', 4.5], ['sky-ink', 'sky', 4.5], ['herb-ink', 'herb', 4.5], ['pist-ink', 'pist', 4.5], ['denim-ink', 'denim', 4.5], ['good', 'good-soft', 4.5], ['good', 'surface', 4.5], ['bad', 'bad-soft', 4.5], ['bad', 'surface', 4.5], ['warn', 'warn-soft', 4.5], ['warn', 'surface', 4.5], ['ink', 'good-soft', 7], ['ink', 'bad-soft', 7], ['ink', 'warn-soft', 7], ['brand', 'bg', 3], ['edge', 'surface', 3], ['edge', 'bg', 3]];
let bad = 0;
for (const [name, t] of Object.entries(themes)) for (const [f, b, min] of pairs) {
  if (!t[f] || !t[b]) { console.log(`${name}: token --${t[f] ? b : f} missing`); bad++; continue; }
  const r = ratio(t[f], t[b]); if (r < min) { console.log(`${name}: --${f} on --${b} is ${r.toFixed(2)}, needs ${min}`); bad++; }
}
console.log(`${Object.keys(themes).length} themes, ${pairs.length} pairs each, ${bad} below the minimum`);
process.exit(bad ? 1 : 0);
