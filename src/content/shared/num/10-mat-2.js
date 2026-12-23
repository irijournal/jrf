/* Numbers for the exercises on polynomials. The words come from the chapter files of each language. */
import { P, F, gcd } from '../../../lib/drill.js';
/* level 1: (x - n)(x - q); level 2: (mx - n)(x - q); level 3: ax^2 + bx or m^2x^2 - n^2 */
export function quad(r, lv) {
  if (lv === 3) {
    const m = r.int(2, 5); let n; do n = r.int(1, 7); while (gcd(m, n) !== 1);
    if (r.f() < 0.5) { const b = r.sign() * n, k = r.int(1, 3); return { kind: 'bx', t: P([m * k, 'x²'], [b * k, 'x']), fac: `${P([k, 'x'])}(${P([m, 'x'], [b, ''])})`, last: P([m, 'x'], [b, '']), z: [0, -b / m], zt: ['0', F(-b, m)] }; }
    return { kind: 'sq', t: P([m * m, 'x²'], [-n * n, '']), fac: `(${P([m, 'x'], [-n, ''])})(${P([m, 'x'], [n, ''])})`, sq: [P([m, 'x']), n], z: [n / m, -n / m], zt: [F(n, m), F(-n, m)] };
  }
  let m = 1, n, q; if (lv === 2) { m = r.pick([2, 3, 4]); do n = r.nz(-7, 7); while (gcd(m, n) !== 1); q = r.nz(-5, 5); } else { n = r.nz(-7, 7); do q = r.nz(-7, 7); while (q === n || q === -n); }
  const u = -m * q, v = -n, a = m, b = u + v, c = n * q; if (!b) return quad(r, lv);
  return { kind: 'mid', a, b, c, u, v, ac: a * c, t: P([a, 'x²'], [b, 'x'], [c, '']), split: P([a, 'x²'], [u, 'x'], [v, 'x'], [c, '']), fac: `(${P([m, 'x'], [-n, ''])})(${P([1, 'x'], [-q, ''])})`, z: [n / m, q], zt: [F(n, m), F(q, 1)] };
}
/* any quadratic: sum and product from the coefficients */
export function coef(r, lv) { const a = lv === 1 ? 1 : r.pick(lv === 2 ? [2, 3, 4, 5] : [-2, -3, -4, 6]), b = r.nz(-9, 9), c = r.nz(-9, 9); return { a, b, c, t: P([a, 'x²'], [b, 'x'], [c, '']), sum: -b / a, prod: c / a, st: F(-b, a), pt: F(c, a) }; }
/* sum and product given, quadratic wanted; wrong options have the wrong signs */
export function build(r, lv) {
  const k = lv === 1 ? 1 : r.pick([2, 3, 4]); let s, p; do { s = r.nz(-7, 7); p = r.nz(-8, 8); } while (s === p || s === -p || (k > 1 && gcd(s, k) !== 1));
  const mk = (x, y) => P([k, 'x²'], [x, 'x'], [y * k, '']), right = mk(-s, p), all = [right, mk(s, p), mk(-s, -p), P([k, 'x²'], [p * k, 'x'], [-s, ''])], o = r.mix(all); return { k, s: F(s, k), p: F(p, 1), sn: s, pn: p, o, a: o.indexOf(right), right, one: `x² − (${F(s, k)})x + (${F(p, 1)})` };
}
/* a curve and the number of its meetings with the x-axis. Gives coefficients from the constant upwards */
export function curve(r) {
  const mul = (a, b) => { const o = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { o[i + j] += x * y; })); return o; }, n = r.int(0, 3); let c;
  if (n === 0) c = [r.int(1, 2), 0, r.pick([0.4, 0.6])].map((x) => x); else if (n === 1) { const p = r.int(-3, 3); c = r.f() < 0.5 ? [p * p * 0.5, -p, 0.5] : [-p, 1]; } else if (n === 2) { const p = r.int(-4, -1), q = r.int(1, 4); c = mul([-p, 1], [-q, 1]).map((x) => x * 0.35); } else { const p = r.int(-4, -2), q = r.int(-1, 1), s = r.int(2, 4); c = mul(mul([-p, 1], [-q, 1]), [-s, 1]).map((x) => x * 0.16); }
  if (r.f() < 0.4) c = c.map((x) => -x); return { n, c };
}
