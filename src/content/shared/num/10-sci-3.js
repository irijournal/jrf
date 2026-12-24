/* Exercises on metals: formulas of ionic compounds, displacement. Names of the metals come from the chapter files of each language. */
import { gcd } from '../../../lib/drill.js';
const CAT = [['Na', 1], ['K', 1], ['Mg', 2], ['Ca', 2], ['Al', 3], ['Li', 1]], AN = [['Cl', 1], ['O', 2], ['F', 1], ['S', 2], ['Br', 1]], f = (a, x, b, y) => a + (x > 1 ? x : '') + b + (y > 1 ? y : '');
export function ionic(r) {
  let c, a; do { c = r.pick(CAT); a = r.pick(AN); } while (c[1] === a[1] && r.f() < 0.8); const g = gcd(c[1], a[1]), x = a[1] / g, y = c[1] / g, right = f(c[0], x, a[0], y), l = [right]; [[y, x], [1, 1], [1, 2], [2, 1], [2, 3], [3, 1]].forEach(([p, q]) => { const s = f(c[0], p, a[0], q); if (l.length < 4 && !l.includes(s)) l.push(s); });
  const o = r.mix(l); return { c: c[0], a: a[0], cv: c[1], av: a[1], x, y, right, o, i: o.indexOf(right) };
}
export const SERIES = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'Cu', 'Hg', 'Ag', 'Au'];
export function push(r) { const i = r.int(5, 8), up = SERIES[r.int(3, i - 1)], low = r.mix(SERIES.slice(i + 1)).slice(0, 3), o = r.mix([up, ...low]); return { s: SERIES[i], up, o, i: o.indexOf(up) }; }
