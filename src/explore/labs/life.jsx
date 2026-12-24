/* Laboratories of Biology */
import { useState } from 'preact/hooks';
import { Lab, Pickers, Tasks, Rich, cls } from './base.jsx';
import { Btn } from '../../ui/kit.jsx';

/* What does a leaf need to make starch? The student sets the conditions, waits, removes the green colour and tests with iodine.
   w: light [sun, dark], air [air, KOH], step [4 texts], btn [3 names, again], res {full, dark, koh, both}, green, white, pick [2 labels] */
const BIG = 'M470 338C396 300 372 206 412 132C432 94 462 66 486 40C516 70 552 104 564 152C584 236 548 306 470 338Z';
const PALE = 'M470 338C430 318 424 262 440 214C452 176 476 130 486 40C492 120 514 160 520 208C528 262 508 316 470 338Z';
export function Leaf({ m, w, done }) {
  const [light, setL] = useState(true), [koh, setK] = useState(false), [s, set] = useState(0), [got, setG] = useState({}), starch = light && !koh;
  const next = () => { if (s === 3) { set(0); return; } set(s + 1); if (s === 2) setG({ ...got, ...(starch ? { full: true } : light ? { koh: true } : !koh ? { dark: true } : {}) }); };
  const green = s < 2 ? 'o3' : s === 2 ? 'o0' : starch ? 'ink1' : 'o2', pale = s < 3 ? 'o0' : 'o2', lf = (x, y, r, k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r})`}><path class="o3 edge" d="M0 0C14 -20 44 -24 66 -4C46 16 16 16 0 0Z" /><path class="o0" d="M6 -1C18 -9 38 -11 54 -4C38 5 20 6 6 -1Z" /></g>;
  return <Lab view={<svg viewBox="0 0 640 390" class="dw wd" role="img" aria-label={m.t}><rect x="0" y="0" width="640" height="390" class={light ? 'o0' : 'o8'} />
    {light ? <g><circle cx="52" cy="52" r="24" class="o2 edge" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} class="aw" d="M34 0L46 0" transform={`translate(52 52) rotate(${i * 45 + 22})`} />)}</g> : <path class="o0 edge" d="M60 28A26 26 0 1 0 78 70A22 22 0 0 1 60 28Z" />}
    <path class="nf edge" d="M84 352L84 188C84 60 306 60 306 188L306 352Z" /><path class="edge" d="M60 354L330 354" style={{ strokeWidth: 4 }} />
    <path class="aw" d="M176 292C172 240 180 200 178 150" style={{ stroke: 'var(--c3)', strokeWidth: 5 }} />{[[178, 152, -62], [178, 196, -18], [176, 206, 196], [176, 248, 162], [177, 246, 14]].map((x, i) => lf(...x, i))}
    <path class="o1 edge" d="M142 292L212 292L202 350L152 350Z" />{koh ? <g><path class="o4 edge" d="M226 332C236 350 280 350 290 332Z" /><text x="258" y="324" text-anchor="middle">KOH</text></g> : null}
    <path class={cls(green, 'edge')} d={BIG} style={{ transition: 'fill .5s' }} /><path class={cls(pale)} d={PALE} style={{ transition: 'fill .5s' }} /><path class="aw" d="M470 376L470 338C474 250 482 140 486 48" />
    {s < 2 ? <><path class="ld" d="M400 180L372 150M494 250L596 262" /><text class="sm" x="366" y="144" text-anchor="middle">{w.green}</text><text class="sm" x="598" y="282" text-anchor="middle">{w.white}</text></> : null}</svg>}>
    <fieldset class="bare" disabled={s > 0}><Pickers label={w.pick[0]} v={light} on={setL} items={[[true, w.light[0]], [false, w.light[1]]]} /><Pickers label={w.pick[1]} v={koh} on={setK} items={[[false, w.air[0]], [true, w.air[1]]]} /></fieldset>
    <p aria-live="polite"><Rich s={w.step[s]} /></p>{s === 3 ? <p class="out" role="status"><Rich s={starch ? w.res.full : !light && koh ? w.res.both : light ? w.res.koh : w.res.dark} /></p> : null}
    <Btn onClick={next}>{w.btn[s]}</Btn><Tasks m={m} now={got} done={done} /></Lab>;
}
