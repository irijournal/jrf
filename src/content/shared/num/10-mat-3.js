/* Numbers for the exercises on pairs of linear equations. The words come from the chapter files of each language. */
import { gcd, P, N, B, F } from '../../../lib/drill.js';
const lin = (a, b, c) => `${P([a, 'x'], [b, 'y'])} = ${N(c)}`;
/* level 1: one unknown disappears at once; level 2: one equation has to be multiplied; level 3: both */
export function pair(r, lv) {
  let x, y, a, b, c, d;
  do {
    x = r.nz(-6, 7); y = r.nz(-6, 7); a = r.nz(-5, 6); b = r.nz(-5, 6);
    if (lv === 1) { d = b * r.sign(); c = r.nz(-5, 6); } else if (lv === 2) { d = r.pick([1, -1]); c = r.nz(-5, 6); b = d * r.pick([2, 3, 4, -2, -3]); } else { c = r.nz(-5, 6); d = r.nz(-5, 6); }
  } while (a * d - b * c === 0 || (lv === 3 && (b % d === 0 || d % b === 0 || a % c === 0 || c % a === 0)) || gcd(a, b) > 1 || gcd(c, d) > 1);
  const e = a * x + b * y, f = c * x + d * y, g = Math.abs(b * d) / gcd(b, d), m = g / Math.abs(b), n = g / Math.abs(d), minus = Math.sign(b) === Math.sign(d), k = m * a + (minus ? -1 : 1) * n * c, z = m * e + (minus ? -1 : 1) * n * f;
  return { x, y, a, b, c, d, e, f, m, n, minus, one: lin(a, b, e), two: lin(c, d, f), one2: lin(m * a, m * b, m * e), two2: lin(n * c, n * d, n * f), left: `${P([k, 'x'])} = ${N(z)}`, back: `${P([b, 'y'])} = ${N(e)} − ${a === 1 ? B(x) : `${B(a)} × ${B(x)}`} = ${N(b * y)}` };
}
/* how many solutions: 0 exactly one, 1 none, 2 infinitely many */
export function kind(r) {
  const k = r.int(0, 2); let a, b, c, p, q, s;
  do {
    a = r.nz(-6, 7); b = r.nz(-6, 7); c = r.nz(-9, 9); const t = r.pick([2, 3, -2, -1]);
    if (k) { p = a * t; q = b * t; s = k === 2 ? c * t : c * t + r.nz(-4, 4); } else { p = r.nz(-6, 7); q = r.nz(-6, 7); s = r.nz(-9, 9); }
  } while ((k === 0 && a * q === b * p) || (k === 1 && s === 0) || gcd(a, b) > 1 || a === p);
  return { k, one: `${P([a, 'x'], [b, 'y'], [c, ''])} = 0`, two: `${P([p, 'x'], [q, 'y'], [s, ''])} = 0`, ra: F(a, p), rb: F(b, q), rc: F(c, s) };
}
/* the value of k for which there is no solution: ax + by = c and kx + qy = s */
export function noSol(r) {
  let a, b, c, t, s;
  do { a = r.nz(-5, 7); b = r.nz(-5, 7); t = r.pick([2, 3, 4]); c = r.int(1, 9); s = r.int(1, 15); } while (s === c * t || gcd(a, b) > 1 || Math.abs(a) === 1);
  return { one: lin(a, b, c), two: `kx ${b < 0 ? '−' : '+'} ${Math.abs(b * t)}y = ${s}`, k: a * t, t, a, b, q: b * t };
}
/* stories. level 1: two prices; level 2: ages or a number with two digits */
export function story(r, lv) {
  if (lv === 1) {
    let a, b, c, d; const p = r.int(12, 25), q = r.int(3, 11);
    do { a = r.int(2, 6); b = r.int(2, 6); c = r.int(2, 6); d = r.int(2, 6); } while (a * d === b * c);
    return { k: 'shop', a, b, c, d, p, q, s: a * p + b * q, t: c * p + d * q, left: `${P([a * d - c * b, 'x'])} = ${N((a * p + b * q) * d - (c * p + d * q) * b)}` };
  }
  if (r.f() < 0.5) { const young = r.int(6, 14), times = r.int(3, 5), past = r.int(2, 6); return { k: 'age', past, times, son: young + past, dad: young * times + past, sum: young * (times + 1) + 2 * past, young, all: young * (times + 1) }; }
  let u, v; do { u = r.int(1, 8); v = r.int(2, 9); } while (v <= u);
  return { k: 'two', sum: u + v, gain: 9 * (v - u), u, v, n: 10 * u + v, d: v - u };
}
