/* Every pair of text and ground in every palette must be readable (WCAG AA); lines and controls need 3 to 1. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../../src/style/base.css', import.meta.url), 'utf8');
const tokens = (sel) => { const i = css.indexOf(sel + ' {'), b = css.slice(i, css.indexOf('}', i)); return Object.fromEntries([...b.matchAll(/--([a-z0-9-]+): (#[0-9A-Fa-f]{6});/g)].map((m) => [m[1], m[2]])); };
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const TEXT = ['ink/paper', 'ink/card', 'ink/act-l', 'ink/exam-l', 'ink/warn-l', 'ink/ok-l', 'ink/red-l', 'soft/paper', 'soft/card', 'soft/act-l', 'soft/ok-l', 'soft/red-l', 'act/paper', 'act/card', 'act-d/act-l', 'act-d/card', 'btn-t/btn', 'btn-t/btn-d', 'herb-t/herb', 'red/card', 'red/paper', 'red/red-l', 'ok/card', 'ok/paper', 'ok/ok-l', 'warn/card', 'warn/paper', 'warn/warn-l', 'exam/card', 'exam/paper', 'card/ok', 'card/mark', 'card/red', 'card/ink'];
const LINE = ['hot/paper', 'hot/card', 'edge/card', 'edge/paper', 'act/act-l', 'c1/card', 'c2/card', 'c3/card', 'c4/card'];
for (const [name, sel] of [['harbour', ':root'], ['night', ":root[data-theme='dark']"], ['meadow', ":root[data-theme='meadow']"], ['archive', ":root[data-theme='archive']"], ['high contrast', ":root[data-theme='contrast']"]]) test(`palette ${name}: text and lines stand out`, () => {
  const t = tokens(sel), bad = []; assert.ok(Object.keys(t).length > 28, 'colours of the palette found'); for (const [list, min] of [[TEXT, 4.5], [LINE, 3]]) for (const p of list) { const [a, b] = p.split('/'), r = ratio(t[a], t[b]); if (!(r >= min)) bad.push(`${p} ${r.toFixed(2)}`); } assert.deepEqual(bad, []);
});
test('night is the same whether chosen or taken from the device', () => assert.deepEqual(tokens(':root:not([data-theme])'), tokens(":root[data-theme='dark']")));
