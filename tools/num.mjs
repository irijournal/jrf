/* Helpers for the exercises with numbers (numbers.mjs and numbers-<class>.mjs) */
import { N } from '../src/lib/drill.js';
/* the right answer and the first three candidates that differ from it and from each other */
export const W = (right, ...c) => { const o = [String(right)]; for (const x of c.map(String)) if (o.length < 4 && !o.includes(x) && !/NaN|undefined|Infinity/.test(x)) o.push(x); return o; };
/* numbers near the right one, with a unit */
export const near = (v, s = 1, en = '', hi = en, d = 2) => { const l = [v, v + s, v - s, v + 2 * s, v + 3 * s].filter((x, i) => !i || x > 0 || v <= 0), f = (u) => W(...l.map((x) => N(x, d) + u)); return { en: f(en), hi: f(hi) }; };
export const TR = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
/* the same unit behind every option, in both languages */
export const u = (en, hi) => (v) => ({ en: v.map((x) => x + en), hi: v.map((x) => x + hi) });
export const cm = u(' cm', ' सेमी'), m = u(' m', ' मीटर');
