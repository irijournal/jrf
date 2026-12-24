/* Counting atoms in formulas, and the equations of the exercises on balancing: [left], [right], smallest numbers */
import { gcd } from './drill.js';
export function atoms(f) {
  let i = 0; const read = () => { const o = {}; while (i < f.length && f[i] !== ')') { let g; if (f[i] === '(') { i++; g = read(); i++; } else { const m = /^[A-Z][a-z]?/.exec(f.slice(i)); g = { [m[0]]: 1 }; i += m[0].length; } const n = /^\d+/.exec(f.slice(i)); if (n) i += n[0].length; for (const k in g) o[k] = (o[k] || 0) + g[k] * (n ? +n[0] : 1); } return o; }; return read();
}
export const count = (list, n) => { const o = {}; list.forEach((f, i) => { const a = atoms(f); for (const k in a) o[k] = (o[k] || 0) + a[k] * n[i]; }); return o; };
/* one state of an equation: atoms on both sides, balanced or not, smallest numbers or not */
export function look(l, r, n) { const a = count(l, n), b = count(r, n.slice(l.length)), el = Object.keys(a); return { a, b, el, ok: el.every((k) => a[k] === b[k]), low: n.reduce((x, y) => gcd(x, y)) === 1 }; }
export const line = (l, r, n, gap = -1) => { const one = (f, i) => (i === gap ? '□' : n[i] === 1 ? '' : n[i]) + f; return l.map(one).join(' + ') + ' --> ' + r.map((f, i) => one(f, i + l.length)).join(' + '); };
export const EQ = [
  [[['Mg', 'O2'], ['MgO'], [2, 1, 2]], [['H2', 'O2'], ['H2O'], [2, 1, 2]], [['Zn', 'HCl'], ['ZnCl2', 'H2'], [1, 2, 1, 1]], [['Na', 'H2O'], ['NaOH', 'H2'], [2, 2, 2, 1]], [['H2', 'Cl2'], ['HCl'], [1, 1, 2]], [['CO', 'O2'], ['CO2'], [2, 1, 2]], [['AgCl'], ['Ag', 'Cl2'], [2, 2, 1]]],
  [[['CH4', 'O2'], ['CO2', 'H2O'], [1, 2, 1, 2]], [['Fe', 'H2O'], ['Fe3O4', 'H2'], [3, 4, 1, 4]], [['Pb(NO3)2'], ['PbO', 'NO2', 'O2'], [2, 2, 4, 1]], [['Al', 'O2'], ['Al2O3'], [4, 3, 2]], [['N2', 'H2'], ['NH3'], [1, 3, 2]], [['BaCl2', 'Al2(SO4)3'], ['BaSO4', 'AlCl3'], [3, 1, 3, 2]], [['Ca(OH)2', 'HNO3'], ['Ca(NO3)2', 'H2O'], [1, 2, 1, 2]]],
  [[['C6H12O6', 'O2'], ['CO2', 'H2O'], [1, 6, 6, 6]], [['C2H5OH', 'O2'], ['CO2', 'H2O'], [1, 3, 2, 3]], [['Fe2O3', 'Al'], ['Fe', 'Al2O3'], [1, 2, 2, 1]], [['MnO2', 'HCl'], ['MnCl2', 'H2O', 'Cl2'], [1, 4, 1, 2, 1]], [['Fe', 'O2'], ['Fe2O3'], [4, 3, 2]], [['H2S', 'O2'], ['SO2', 'H2O'], [2, 3, 2, 2]]]];
