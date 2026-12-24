/* Equations with one missing number. The words come from the chapter files of each language. */
import { EQ, line, look } from '../../../lib/chem.js';
export function gap(r, lv) {
  const [l, p, n] = r.pick(EQ[lv - 1]), many = n.map((v, i) => i).filter((i) => n[i] > 1), i = r.pick(many), s = look(l, p, n);
  return { t: line(l, p, n, i), full: line(l, p, n), v: n[i], f: l.concat(p)[i], el: s.el.map((k) => [k, s.a[k]]) };
}
