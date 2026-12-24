/* Numbers for the exercises on quadratic equations. The words come from the chapter files of each language. */
import { gcd, P, N, B, F, surd, roots } from '../../../lib/drill.js';
const eq = (a, b, c) => `${P([a, 'x²'], [b, 'x'], [c, ''])} = 0`, lin = (p, q) => P([p, 'x'], [q, '']);
/* (px + q)(rx + s) = 0. level 1: p = r = 1, level 2: p > 1, r = 1, level 3: both may be larger */
export function factor(r, lv) {
  let p, q, u, v; do { p = lv === 1 ? 1 : r.int(2, 4); u = lv === 3 ? r.int(1, 3) : 1; q = r.nz(-7, 7); v = r.nz(-7, 7); } while (gcd(p, q) > 1 || gcd(u, v) > 1 || p * v + q * u === 0 || p * v === q * u);
  const a = p * u, b = p * v + q * u, c = q * v, one = p * v, two = q * u;
  return { t: eq(a, b, c), a, b, c, ac: a * c, one, two, split: `${P([a, 'x²'], [one, 'x'], [two, 'x'], [c, ''])} = 0`, fac: `(${lin(p, q)})(${lin(u, v)}) = 0`, f1: `${lin(p, q)} = 0`, f2: `${lin(u, v)} = 0`, x1: -q / p, x2: -v / u, t1: F(-q, p), t2: F(-v, u) };
}
/* kind of roots: 0 two different, 1 equal, 2 none */
export function nature(r) {
  const k = r.int(0, 2); let a, b, c, D; do { a = r.int(1, 5); b = r.nz(-9, 9); c = r.nz(-6, 9); if (k === 1) { const p = r.int(1, 3), q = r.nz(-5, 5); a = p * p; b = 2 * p * q; c = q * q; } D = b * b - 4 * a * c; } while ((k === 0 && D <= 0) || (k === 1 && D !== 0) || (k === 2 && D >= 0));
  return { k, a, b, c, D, t: eq(a, b, c), calc: `${B(b)}² − 4 × ${a} × ${B(c)} = ${b * b} ${c < 0 ? '+' : '−'} ${Math.abs(4 * a * c)} = ${N(D)}` };
}
/* roots that are not rational, to be chosen from four */
export function formula(r) {
  let a, b, c, k, l; do { a = r.int(1, 3); b = r.nz(-8, 8); c = r.nz(-6, 6); k = roots(a, b, c); if (k.D <= 0 || !k.both || gcd(gcd(a, b), c) > 1 || surd(k.D)[1] > 60) continue; const w = roots(a, -b, c).both, e = b * b + 4 * a * c, z = e > 0 && surd(e)[1] > 1 ? roots(a, b, -c).both : roots(a, b + (b > 0 ? 2 : -2), c).both, y = a > 1 ? roots(1, b, a * c).both : roots(2, b, c).both; l = [k.both, w, z, y]; } while (!l || l.some((x) => !x) || new Set(l).size < 4 || l[0] !== k.both);
  const o = r.mix(l); return { t: eq(a, b, c), a, b, c, D: k.D, both: k.both, o, i: o.indexOf(k.both), raw: `{{${N(-b)} ± √{${k.D}}//${2 * a}}}`, calc: `${B(b)}² − 4 × ${a} × ${B(c)} = ${N(k.D)}` };
}
/* ax² + bx + k = 0 has equal roots for k = b²/4a */
export function equalK(r) { const p = r.int(1, 4), q = r.nz(-6, 6), a = p * p, b = 2 * p * q; return { a, b, k: q * q, t: `${P([a, 'x²'], [b, 'x'])} + k = 0`, sq: b * b, four: 4 * a }; }
/* stories: 1 two whole numbers that follow each other, 2 a rectangle, 3 a journey */
export function story(r, lv) {
  if (lv === 1) { const n = r.int(8, 24); return { k: 'next', n, p: n * (n + 1) }; }
  if (lv === 2) { const w = r.int(6, 18), d = r.int(2, 9); return { k: 'field', w, d, A: w * (w + d), len: w + d }; }
  let v, s, t, D; do { s = r.pick([5, 10, 15]); v = s * r.int(2, 8); t = r.int(1, 2); D = (t * v * (v + s)) / s; } while (D > 600 || D % 1 || D < 60); return { k: 'ride', v, s, t, D, ac: (D * s) / t, slow: D / v, fast: D / (v + s) };
}
