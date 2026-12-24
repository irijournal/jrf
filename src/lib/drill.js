/* Questions with new numbers every time. A chapter file gives make(r, level) and gets back what to ask:
   {q, f: [[label, value, unit]], free, o, a, s: [steps], tol, fig}. f: numbers to type in, free: in any order; o and a: options and the right one. */
import { rng } from './util.js';
export function rnd(seed) {
  const f = rng(seed), int = (a, b) => a + Math.floor(f() * (b - a + 1)), r = { f, int, pick: (l) => l[int(0, l.length - 1)], nz: (a, b) => { let v = 0; while (!v) v = int(a, b); return v; }, sign: () => (f() < 0.5 ? -1 : 1), mix: (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; } };
  return r;
}
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
export const lcm = (a, b) => (a / gcd(a, b)) * b;
/* prime factors of a number, smallest first; the same list as powers: 2³ × 3 × 5 */
export const primes = (n) => { const o = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { o.push(p); n /= p; } if (n > 1) o.push(n); return o; };
export const powers = (l) => { const o = []; l.forEach((p) => { const x = o.find((y) => y[0] === p); if (x) x[1]++; else o.push([p, 1]); }); return o.map(([p, k]) => p + (k < 2 ? '' : k === 2 ? '²' : k === 3 ? '³' : `^{${k}}`)).join(' × ') || '1'; };
/* a number as it is written in a text: a true minus sign, at most d places */
export const N = (v, d = 2) => { const q = Math.round((v + Number.EPSILON) * 10 ** d) / 10 ** d; return (Object.is(q, -0) ? '0' : String(q)).replace('-', '−'); };
/* a fraction in lowest terms, with the marks of lib/marks.js */
export const F = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? N(a) : (a < 0 ? '−' : '') + `{{${Math.abs(a)}//${b}}}`; };
/* ax² + bx + c and the like: terms [[number, 'x²'], ...] with the right signs, without 1 and 0 */
export const P = (...l) => { let s = ''; for (const [k, x] of l) { if (!k) continue; const v = Math.abs(k), t = (v === 1 && x ? '' : N(v)) + (x || ''); s += s ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t; } return s || '0'; };
/* + 3 or − 3 behind something; (−3) where a negative number is put into a formula */
export const S = (k) => (k < 0 ? '− ' : '+ ') + N(Math.abs(k)); export const B = (k) => (k < 0 ? `(${N(k)})` : N(k));
/* what a student types: 3, -3, 1.5, 3/2, −3/2, 2√3, √3/2, Hindi digits, a unit behind the number */
export function read(s) {
  s = String(s == null ? '' : s).replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966)).replace(/[−–—]/g, '-').replace(/,/g, '').replace(/\s+/g, '').replace(/[a-zA-Z%°\u0900-\u097f².³]+$/u, '');
  const one = (x) => { const m = /^([+-]?)(\d*\.?\d*)(?:√\(?(\d+\.?\d*)\)?)?$/.exec(x); if (!m || (!m[2] && !m[3])) return NaN; return (m[1] === '-' ? -1 : 1) * (m[2] ? +m[2] : 1) * (m[3] ? Math.sqrt(+m[3]) : 1); };
  const p = s.split('/'); if (p.length > 2 || !s) return NaN; const a = one(p[0]), b = p.length === 2 ? one(p[1]) : 1; return b ? a / b : NaN;
}
export const same = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 1e-6 + Math.abs(b) * 0.005 : tol);
/* typed: list of texts; gives a list of booleans, or null where a text is no number */
export function judge(k, typed) {
  const v = typed.map(read), f = k.f.map((x) => x[1]); if (v.some(Number.isNaN)) return null;
  if (!k.free) return f.map((x, i) => same(v[i], x, k.tol)); const left = f.slice(); return v.map((x) => { const i = left.findIndex((y) => same(x, y, k.tol)); if (i < 0) return false; left.splice(i, 1); return true; });
}
/* √n = k√m with the smallest m: surd(72) = [6, 2] */
export const surd = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; };
export const root = (n) => { const [k, m] = surd(n); return m === 1 ? N(k) : (k > 1 ? k : '') + `√{${m}}`; };
/* roots of ax² + bx + c = 0 (whole numbers): {D, n, x: [values], t: [texts], both: '3 ± √{2}' when they are not rational} */
export function roots(a, b, c) {
  const D = b * b - 4 * a * c; if (D < 0) return { D, n: 0, x: [], t: [] }; const q = Math.sqrt(D), x = [(-b - q) / (2 * a), (-b + q) / (2 * a)].sort((u, v) => u - v), [k, m] = surd(D || 1);
  if (!D) return { D, n: 1, x: [x[0]], t: [F(-b, 2 * a)] }; if (m === 1) return { D, n: 2, x, t: [F(-b - k, 2 * a), F(-b + k, 2 * a)].sort((u, v) => read(u.replace(/[{}]/g, '').replace('//', '/')) - read(v.replace(/[{}]/g, '').replace('//', '/'))) };
  let P0 = -b, d = 2 * a, g = gcd(gcd(b, k), d) || 1; if (d < 0) { P0 = -P0; d = -d; } P0 /= g; d /= g; const w = (k / g > 1 ? k / g : '') + `√{${m}}`, one = (sg) => { const top = P0 ? `${N(P0)} ${sg} ${w}` : (sg === '−' ? '−' : sg === '±' ? '± ' : '') + w; return d === 1 ? top : `{{${top}//${d}}}`; };
  return { D, n: 2, x, t: [one('−'), one('+')], both: one('±') };
}
