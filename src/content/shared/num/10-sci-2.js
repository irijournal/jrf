/* Numbers for the exercises on pH. The words come from the chapter files of each language. */
export function steps(r, lv) { let a, b; do { a = r.int(1, 13); b = r.int(1, 13); } while (Math.abs(a - b) < 1 || Math.abs(a - b) > (lv === 1 ? 1 : 3)); if (a > b) [a, b] = [b, a]; return { a, b, d: b - a, n: 10 ** (b - a) }; }
/* acid + base: valencies decide the numbers. Gives formula parts and the balanced line */
const AC = [['HCl', 'Cl', 1], ['HNO3', 'NO3', 1], ['H2SO4', 'SO4', 2]], BA = [['NaOH', 'Na', 1], ['KOH', 'K', 1], ['Ca(OH)2', 'Ca', 2], ['Mg(OH)2', 'Mg', 2]];
export function salt(r) {
  const [A, an, p] = r.pick(AC), [B, ca, q] = r.pick(BA), g = p === q ? 1 : 2, na = p === q ? 1 : q === 2 ? 2 : 1, nb = p === q ? 1 : p === 2 ? 2 : 1, wa = na * p, x = p === q ? [1, 1] : p === 2 ? [2, 1] : [1, 2], grp = (s, k) => (k === 1 ? s : /\d/.test(s) || /^[A-Z][A-Z]/.test(s) ? `(${s})${k}` : s + k), f = (c, k) => (k === 1 ? c : c + k) , S = f(ca, x[0]) + grp(an, x[1]), c = (n) => (n === 1 ? '' : n);
  return { A, B, S, g, na, nb, wa, eq: `${c(na)}${A} + ${c(nb)}${B} --> ${S} + ${c(wa)}H2O` };
}
