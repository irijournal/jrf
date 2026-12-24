/* Helpers for drawings: parts that can be highlighted, tubes with an outline, arrows */
import { cls } from '../../ui/kit.jsx';
export { cls };
const has = (part, id) => part && [].concat(part).includes(id);
/* w and h: size of the drawing; part: name or names of the highlighted parts; children gets G and draws with it */
export function Sheet({ w, h, part, name, wd, children }) {
  const G = ({ id, children: c }) => <g class={cls('prt', has(part, id) && 'on')} data-part={id}>{c}</g>;
  return <svg viewBox={`0 0 ${w} ${h}`} class={cls('dw', wd && 'wd', part && [].concat(part).length > 0 && 'pick')} role="img" aria-label={name || ''}>{children(G)}</svg>;
}
/* a tube: outline and filling along the same path. c: tint 1 to 8 */
export const Tube = ({ d, w = 14, c = 1, r, o = 3.4 }) => <><path d={d} class={cls('tube q0', r && 'rd')} style={{ strokeWidth: w + o }} /><path d={d} class={cls('tube', 'q' + c, r && 'rd')} style={{ strokeWidth: w }} /></>;
export const Flow = ({ d, on }) => <path d={d} class={cls('flow', on && 'on')} />;
/* arrow head at x, y; a: direction in degrees, 0 to the right */
export const Head = ({ x, y, a = 0, s = 8 }) => <path class="aw" d={`M${-s} ${-s * 0.62}L0 0L${-s} ${s * 0.62}`} transform={`translate(${x} ${y}) rotate(${a})`} />;
export const Say = ({ x, y, a = 'middle', s, children, to }) => <>{to ? <path class="ld" d={`M${x} ${y - 5}L${to[0]} ${to[1]}`} /> : null}<text x={x} y={y} text-anchor={a} class={s ? 'sm' : null}>{children}</text></>;
