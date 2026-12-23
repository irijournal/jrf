export const DAY = 86400000;
export const cls = (...a) => a.filter(Boolean).join(' ');
export const pad2 = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
export const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY);
export const uid = (p = '') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const uniq = (l) => l.filter((x, i) => l.indexOf(x) === i);
export const by = (f) => (a, b) => { const x = f(a), y = f(b); return x < y ? -1 : x > y ? 1 : 0; };
export function clock(sec) { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60; return (h ? h + ':' + pad2(m) : pad2(m)) + ':' + pad2(s); }
export function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export function rng(seed) { let a = (typeof seed === 'string' ? hash(seed) : seed) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const anyRng = () => rng(Math.floor(Math.random() * 4294967296));
export function shuffle(list, r = anyRng()) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function download(name, data, type = 'application/json') {
  const blob = data instanceof Blob ? data : new Blob([type.startsWith('text/csv') ? '\ufeff' + data : data], { type });
  if (window.claude && window.claude.use) { return Promise.resolve(window.claude.use('downloads')).then((d) => d.save({ filename: name, data: blob })); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return Promise.resolve();
}
/* CSV with quotes, commas and line breaks inside fields */
export function readCsv(text) {
  const out = []; let row = [], f = '', q = false; text = text.replace(/^\ufeff/, '');
  for (let i = 0; i < text.length; i++) { const c = text[i]; if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; if (row.some((x) => x.trim())) out.push(row); row = []; } else f += c; }
  row.push(f); if (row.some((x) => x.trim())) out.push(row); return out;
}
export const writeCsv = (rows) => rows.map((r) => r.map((v) => { v = v == null ? '' : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\n');
