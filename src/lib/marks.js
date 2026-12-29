/* Marks inside texts. The page draws them (ui/kit.jsx); search, voice and content check read them as plain text.
   **bold**  _emphasis_  [[id]] or [[id|shown]]  $maths$  {{above//below}}  ^{raised}  ~{lowered}  √{root}
   Inside $...$ small letters are variables in italics, capitals and the names below stay upright.
   mat{1 & 2, 3 & 4}  a matrix, det{1 & 2, 3 & 4}  a determinant (only inside $...$, rows with commas, entries with &)
   #6CO2 + 12H2O -->{light//chlorophyll} C6H12O6 + 6O2 + 6H2O#  chemistry: small figures lowered by themselves, --> with words above and below, <=> both ways */
export const UP = /^(?:sin|cos|tan|cot|sec|cosec|log|ln|lim|max|min|cm|mm|km|kg|mg|mol|ml|kj|ms|hcf|lcm|and|or|if|to|of|in|is|the)$/i;
/* the end of a group of braces that opens at i */
export function shut(s, i) { let d = 0; for (; i < s.length; i++) { if (s[i] === '{') d++; else if (s[i] === '}' && !--d) return i; } return -1; }
/* splits the inside of a fraction at the // that belongs to it */
export function halves(s) { let d = 0; for (let i = 0; i < s.length - 1; i++) { if (s[i] === '{') d++; else if (s[i] === '}') d--; else if (!d && s[i] === '/' && s[i + 1] === '/') return [s.slice(0, i), s.slice(i + 2)]; } return [s, '']; }
/* rows and entries of mat{...} and det{...}: [kind, rows, place behind it] or null */
export function grid(s, i) { const w = s.slice(i, i + 4); if ((w !== 'mat{' && w !== 'det{') || /\p{L}/u.test(s[i - 1] || '')) return null; const e = shut(s, i + 3); return e < 0 ? null : [w[0] === 'd', s.slice(i + 4, e).split(',').map((r) => r.split('&').map((x) => x.trim())), e + 1]; }
/* chemistry in the marks of a formula */
export const chem = (s) => s.replace(/([A-Za-z)\]])(\d+)/g, '$1~{$2}');
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', n: 'ⁿ', '+': '⁺', '−': '⁻' }, group = (x) => (/[ +−×/]/.test(x) ? `(${x})` : x);
export function plain(s) {
  s = String(s == null ? '' : s); let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === '[' && n === '[') { const e = s.indexOf(']]', i); if (e > 0) { const x = s.slice(i + 2, e).split('|'); out += plain(x[1] || x[0]); i = e + 1; continue; } }
    if (c === 'm' || c === 'd') { const g = grid(s, i); if (g) { const x = g[1].map((r) => r.map(plain).join(', ')).join('; '); out += g[0] ? `|${x}|` : `[${x}]`; i = g[2] - 1; continue; } }
    if (c === '{' && n === '{') { const e = shut(s, i); if (e > 0) { const [a, b] = halves(s.slice(i + 2, e - 1)); out += group(plain(a)) + '/' + group(plain(b)); i = e; continue; } }
    if ('^~√'.includes(c) && n === '{') { const e = shut(s, i + 1); if (e > 0) { const x = plain(s.slice(i + 2, e)); out += c === '√' ? '√' + group(x) : c === '^' ? ([...x].every((y) => SUP[y]) ? [...x].map((y) => SUP[y]).join('') : '^' + group(x)) : x; i = e; continue; } }
    if (s.startsWith('-->', i) || s.startsWith('<=>', i)) { const two = c === '<'; i += 2; let l = ''; if (s[i + 1] === '{') { const e = shut(s, i + 1); if (e > 0) { const [a, b] = halves(s.slice(i + 2, e)); l = [a, b].filter(Boolean).map(plain).join(', '); i = e; } } out += (two ? '⇌' : '⟶') + (l ? ` (${l})` : ''); continue; }
    if (c === '*' && n === '*') { i++; continue; } if (c === '#' && s.indexOf('#', i + 1) > 0) { const e = s.indexOf('#', i + 1); out += plain(s.slice(i + 1, e)); i = e; continue; } if (c === '$' || (c === '_' && !(/[\p{L}\p{N}]/u.test(s[i - 1] || '') && /[\p{L}\p{N}]/u.test(n || '')))) continue; out += c;
  }
  return out;
}
