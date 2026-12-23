/* Names on a map. The size stays readable at every zoom, larger regions come first, and a name that would cover
   another one waits until the map is enlarged. */
const seen = new WeakMap(); let cv;
export function sizes(g) {
  let r = seen.get(g); if (r) return r; r = {};
  for (const id in g.reg) { let best = 0, box = null; for (const s of g.reg[id].d.split('M').slice(1)) { const n = s.match(/-?\d+(?:\.\d+)?/g).map(Number); let a = 0, x0 = 1e9, x1 = -1e9; for (let i = 0; i < n.length; i += 2) { const j = (i + 2) % n.length; a += n[i] * n[j + 1] - n[j] * n[i + 1]; x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); } a = Math.abs(a / 2); if (a > best) { best = a; box = x1 - x0; } } r[id] = { a: best, w: box || 0 }; }
  seen.set(g, r); return r;
}
const wide = (s, px, b) => { cv = cv || document.createElement('canvas').getContext('2d'); cv.font = `${b} ${px}px Lekh, sans-serif`; return cv.measureText(s).width; };
/* S: screen pixels for one unit of the drawing. Gives {id: {x, y, fs, a, lines}} in units of the drawing. */
export function place(g, S, regs, pls, first) {
  const out = {}, box = [], z = sizes(g), free = (b) => !box.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]), P = 13, Q = 12.5, W = g.w * S;
  pls.forEach((p) => { const [x, y] = g.pl[p.id]; box.push([x * S - 6, y * S - 6, x * S + 6, y * S + 6]); });
  const town = (p) => { const [x, y, side] = g.pl[p.id], w = wide(p.t, Q, 500), X = x * S, Y = y * S, h = Q * 0.72; const tries = [[X + 9, 'start', 0], [X - 9, 'end', 0], [X, 'middle', -13], [X, 'middle', 17]]; if (side === 'l') tries.unshift(tries.splice(1, 1)[0]); for (const [tx, a, dy] of tries) { const l = a === 'start' ? tx : a === 'end' ? tx - w : tx - w / 2, b = [l - 1, Y + dy - h, l + w + 1, Y + dy + h]; if (l > 1 && l + w < W - 1 && free(b)) { box.push(b); out[p.id] = { x: tx / S, y: (Y + dy + 4.4) / S, a, fs: Q / S }; return; } } };
  const land = (r, must) => { const c = g.reg[r.id].c; if (!c) return; const L = r.t.split('\n'), w = Math.max(...L.map((s) => wide(s, P, 600))), h = L.length * P * 1.15, X = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, c[0] * S)), Y = c[1] * S; if (!must && w > z[r.id].w * S * 1.5 + 14) return; for (const dy of [0, 13, -13, 24, -24]) { const b = [X - w / 2 - 1, Y + dy - h / 2, X + w / 2 + 1, Y + dy + h / 2]; if (must || free(b)) { box.push(b); out[r.id] = { x: X / S, y: (Y + dy - h / 2 + P * 0.92) / S, a: 'middle', fs: P / S, lines: L }; return; } } };
  const f = regs.find((r) => r.id === first); if (f) land(f, true); const fp = pls.find((p) => p.id === first); if (fp) town(fp);
  pls.filter((p) => p.big && p !== fp).forEach(town); regs.filter((r) => r !== f).sort((a, b) => z[b.id].a - z[a.id].a).forEach((r) => land(r)); pls.filter((p) => !p.big && p !== fp).forEach(town); return out;
}
