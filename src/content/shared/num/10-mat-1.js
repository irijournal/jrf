/* Numbers for the exercises on HCF and LCM. The words come from the chapter files of each language. */
import { gcd, lcm, primes, powers } from '../../../lib/drill.js';
const make = (r, top) => { let n; do { n = 1; for (let i = r.int(2, 4); i; i--) n *= r.pick([2, 2, 2, 3, 3, 5, 7]); } while (n > top || n < 6); return n; };
/* level 1 and 2: two numbers, level 3: three numbers */
export function both(r, lv) {
  let l; do l = Array.from({ length: lv === 3 ? 3 : 2 }, () => make(r, lv === 1 ? 60 : lv === 2 ? 210 : 90)); while (new Set(l).size < l.length || l.reduce(gcd) === 1 || l.includes(l.reduce(gcd)) || l.reduce(lcm) > 5000);
  return { l, f: l.map((n) => powers(primes(n))), h: l.reduce(gcd), k: l.reduce(lcm), hf: powers(primes(l.reduce(gcd))), kf: powers(primes(l.reduce(lcm))) };
}
/* HCF, LCM and one number given, the other wanted */
export function other(r) { const h = r.pick([3, 4, 5, 6, 7, 8, 9, 12, 15]); let x, y; do { x = r.int(2, 11); y = r.int(2, 11); } while (gcd(x, y) !== 1); return { a: h * x, b: h * y, h, k: h * x * y }; }
/* meeting again (LCM) or largest equal parts (HCF) */
export function story(r, lv) { if (lv === 1) { let a, b; do { a = 3 * r.int(3, 8); b = 3 * r.int(3, 10); } while (a === b || b % a === 0 || a % b === 0); return { kind: 'again', a, b, k: lcm(a, b), fa: powers(primes(a)), fb: powers(primes(b)) }; } const h = r.pick([6, 8, 9, 12, 15, 16]); let x, y; do { x = r.int(3, 11); y = r.int(3, 13); } while (gcd(x, y) !== 1 || x === y); return { kind: 'parts', a: h * x, b: h * y, k: h, fa: powers(primes(h * x)), fb: powers(primes(h * y)) }; }
