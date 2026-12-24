/* Numbers for the exercises on arithmetic progressions. The words come from the chapter files of each language. */
import { N } from '../../../lib/drill.js';
export const list = (a, d, k = 4) => Array.from({ length: k }, (_, i) => N(a + i * d)).join(', ');
/* level 1: first term and common difference are given, 2: the list, 3: two terms */
export function term(r, lv) {
  const a = r.int(-12, 25), d = r.nz(-7, 9), n = r.int(11, 40); if (lv < 3) return { a, d, n, v: a + (n - 1) * d, l: list(a, d) };
  const p = r.pick([5, 7, 8, 9]), q = p + r.int(3, 8); return { a, d, p, q, gap: q - p, vp: a + (p - 1) * d, vq: a + (q - 1) * d };
}
/* which term is z? */
export function count(r) { const a = r.int(-9, 60), d = r.nz(-8, 9), n = r.int(9, 45); return { a, d, n, z: a + (n - 1) * d, l: list(a, d, 3) }; }
/* level 1: n terms of a list, 2: the last term is given, 3: all multiples of k between two numbers */
export function sum(r, lv) {
  if (lv === 3) { const k = r.int(4, 12), lo = 10 * r.int(3, 12), hi = lo + 10 * r.int(8, 25), a = (Math.floor(lo / k) + 1) * k, z = (Math.ceil(hi / k) - 1) * k, n = (z - a) / k + 1; return { k, lo, hi, a, d: k, z, n, S: (n * (a + z)) / 2 }; }
  const a = r.int(1, 20), d = r.int(2, 8), n = r.int(10, 30), z = a + (n - 1) * d; return { a, d, n, z, S: (n * (a + z)) / 2, l: list(a, d, 3) };
}
/* level 1: the last day and all days together, 2: how many rows for a given number of seats */
export function story(r, lv) { const a = r.int(6, 20), d = lv === 2 ? 2 * r.int(1, 3) : r.int(2, 5), n = r.int(8, 18), z = a + (n - 1) * d; return { a, d, n, z, S: (n * (a + z)) / 2, half: d / 2, b: a - d / 2 }; }
