/* Parts shared by the laboratories: sliders, tasks that tick themselves, a plane with axes, points that can be dragged */
import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon, Rich, t, cls } from '../../ui/kit.jsx';
import { N } from '../../lib/drill.js';
export { N, Rich, t, cls };
export const C = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];
export const Slide = ({ n, v, on, a, b, s = 1, u, show }) => <label class="sl"><span><i><Rich s={n} /></i> <b>{show != null ? show : N(v, 3)}{u ? ' ' + u : ''}</b></span><input type="range" min={a} max={b} step={s} value={v} onInput={(e) => on(+e.currentTarget.value)} /></label>;
export const Pickers = ({ v, on, items, label }) => <div class="row wrap lgb" role="group" aria-label={label}>{items.map(([k, n]) => <button key={k} type="button" class={cls('chip', v === k && 'on')} aria-pressed={v === k} onClick={() => on(k)}><Rich s={n} /></button>)}</div>;
/* now: {id: true when the student has reached it} */
export function Tasks({ m, now, done }) {
  const [ok, set] = useState({}), list = m.tasks || [];
  useEffect(() => { const n = list.filter((x) => now[x[0]] && !ok[x[0]]); if (!n.length) return; const k = { ...ok }; n.forEach((x) => { k[x[0]] = 1; }); set(k); if (list.every((x) => k[x[0]])) done(); });
  return list.length ? <div class="tasks"><h2 class="h3">{t('labTasks')}</h2><ol>{list.map((x) => <li key={x[0]} class={ok[x[0]] ? 'ok' : ''}><Icon n={ok[x[0]] ? 'check' : 'aim'} s={18} /><span><Rich s={x[1]} />{ok[x[0]] ? <span class="sr"> {t('doneShort')}</span> : null}</span></li>)}</ol></div> : null;
}
/* Laboratory without tasks: finished after a few changes */
export function useTouched(done, n = 3) { const c = useRef(0); return () => { if (++c.current === n) done(); }; }
export const Lab = ({ view, children, wide }) => <div class={cls('lab', wide && 'wide')}><div class="labv">{view}</div><div class="labc">{children}</div></div>;

/* Plane with a grid. u: pixels for one unit, children(X, Y) draws into it */
export function Plane({ x0 = -10, x1 = 10, y0 = -8, y1 = 8, u = 32, uy, name, children, every = 2, step = 1, ax = ['x', 'y'], cls: k }) {
  const v = uy || u, W = (x1 - x0) * u, H = (y1 - y0) * v, X = (x) => (x - x0) * u, Y = (y) => (y1 - y) * v, a = []; for (let i = Math.ceil(x0 / step) * step; i <= x1; i += step) a.push(i); const b = []; for (let i = Math.ceil(y0 / step) * step; i <= y1; i += step) b.push(i);
  const oy = Math.max(0, Math.min(H, Y(0))), ox = Math.max(0, Math.min(W, X(0))), low = oy > H - 20, side = ox < 24;
  return <svg viewBox={`0 0 ${W} ${H}`} class={cls('chart plane', k)} role="img" aria-label={name}>{a.map((i) => <line key={'a' + i} class="gd" x1={X(i)} x2={X(i)} y1="0" y2={H} />)}{b.map((i) => <line key={'b' + i} class="gd" x1="0" x2={W} y1={Y(i)} y2={Y(i)} />)}<line class="axl" x1="0" x2={W} y1={oy} y2={oy} /><line class="axl" x1={ox} x2={ox} y1="0" y2={H} />
    {a.filter((i) => i && i % every === 0 && X(i) > 12 && X(i) < W - 12).map((i) => <text key={'t' + i} class="ax" x={X(i)} y={oy} dy={low ? '-.45em' : '1.2em'} text-anchor="middle">{N(i)}</text>)}{b.filter((i) => i && i % every === 0 && Y(i) > 10 && Y(i) < H - 6).map((i) => <text key={'u' + i} class="ax" x={ox} dx={side ? '.4em' : '-.4em'} y={Y(i)} dy=".34em" text-anchor={side ? 'start' : 'end'}>{N(i)}</text>)}<text class="ax v" x={W} dx="-.3em" y={oy} dy="-.5em" text-anchor="end">{ax[0]}</text><text class="ax v" x={ox} dx=".55em" y="0" dy=".95em">{ax[1]}</text>{children(X, Y, W, H)}</svg>;
}
/* A point the student moves with finger, mouse or arrow keys. to(x, y) receives the place in units of the drawing (before scaling by inv) */
export function Grip({ x, y, name, on, inv, k = 1, r = 9, c }) {
  const ref = useRef(), at = (e) => { const s = ref.current.ownerSVGElement, p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(s.getScreenCTM().inverse()); return inv(q.x, q.y); };
  const down = (e) => { if (e.button) return; e.preventDefault(); ref.current.focus({ preventScroll: true }); const id = e.pointerId, mv = (v) => { if (v.pointerId === id) { v.preventDefault(); on(...at(v)); } }, up = (v) => { if (v.pointerId !== id) return; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); }; window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); };
  const key = (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const [a, b] = inv(x, y), [p, q] = inv(x + 1, y + 1), sx = Math.sign(p - a) || 1, sy = Math.sign(q - b) || 1; on(a + d[0] * k * sx, b + d[1] * k * sy); };
  return <g ref={ref} class="grip" tabIndex={0} role="slider" aria-label={name} aria-valuenow={0} aria-valuetext={name} onPointerDown={down} onKeyDown={key}><circle cx={x} cy={y} r="22" class="hit" /><circle cx={x} cy={y} r={r} style={c ? { fill: c } : null} /></g>;
}
/* A curve y = f(x) as a path inside the plane, cut where it leaves the picture */
export function trace(f, X, Y, x0, x1, H, n = 240) { let d = '', on = false; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = f(x), py = Y(y); if (!Number.isFinite(py) || py < -H || py > 2 * H) { on = false; continue; } d += (on ? 'L' : 'M') + X(x).toFixed(1) + ' ' + py.toFixed(1); on = true; } return d; }
/* Real zeroes of a polynomial c[0] + c[1]x + c[2]x² + ... between -R and R, each once */
export function zeroes(c, R = 60) {
  while (c.length > 1 && Math.abs(c[c.length - 1]) < 1e-12) c = c.slice(0, -1); const n = c.length - 1, f = (x) => c.reduceRight((s, k) => s * x + k, 0); if (n < 1) return []; if (n === 1) return [-c[0] / c[1]];
  const e = [-R, ...zeroes(c.slice(1).map((k, i) => k * (i + 1)), R), R], out = [], add = (x) => { if (!out.some((y) => Math.abs(x - y) < 1e-6)) out.push(x); };
  e.forEach((x) => { if (Math.abs(f(x)) < 1e-9) add(x); }); for (let i = 0; i < e.length - 1; i++) { let a = e[i], b = e[i + 1]; if (Math.abs(f(a)) < 1e-9 || Math.abs(f(b)) < 1e-9 || f(a) * f(b) > 0) continue; for (let k = 0; k < 90; k++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } add((a + b) / 2); } return out.sort((a, b) => a - b);
}
