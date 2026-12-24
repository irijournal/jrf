/* Exercises on carbon compounds: general formulas and combustion. The words come from the chapter files of each language. */
const f = (c, h) => `C${c > 1 ? c : ''}H${h}`;
/* family 0 alkane, 1 alkene, 2 alkyne: the formula for n carbon atoms */
export function member(r) {
  const k = r.int(0, 2), n = r.int(k ? 2 : 1, 9), h = 2 * n + 2 - 2 * k, right = f(n, h), l = [right];
  [f(n, 2 * n + 2), f(n, 2 * n), f(n, 2 * n - 2), f(n, 2 * n + 1), f(n, 2 * n + 4)].forEach((x) => { if (l.length < 4 && !l.includes(x) && !/H0$/.test(x)) l.push(x); });
  const o = r.mix(l); return { k, n, h, right, o, a: o.indexOf(right) };
}
/* which family does a formula belong to? */
export function family(r) { const k = r.int(0, 2), n = r.int(2, 9), h = 2 * n + 2 - 2 * k; return { k, n, h, x: f(n, h) }; }
/* complete combustion: a CxHy + b O2 -> c CO2 + d H2O with whole numbers */
export function burn(r, lv) {
  const k = lv === 1 ? 0 : r.int(1, 2), n = r.int(k ? 2 : 1, 5), h = 2 * n + 2 - 2 * k, two = (2 * n + h / 2) % 2 ? 2 : 1, x = f(n, h), b = (two * (2 * n + h / 2)) / 2;
  return { n, h, x, a: two, b, c: two * n, d: (two * h) / 2, eq: `${two > 1 ? two : ''}${x} + ${b}O2 --> ${two * n > 1 ? two * n : ''}CO2 + ${(two * h) / 2}H2O`, o: 2 * two * n + (two * h) / 2 };
}
