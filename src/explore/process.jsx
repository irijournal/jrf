/* A process in stages: m.steps [{t, d, more, svg, img}], m.ask {q, o, a, ex} */
import { useEffect, useRef, useState } from 'preact/hooks';
import { Btn, Icon, Rich, Tabs, t, cls } from '../ui/kit.jsx';
import { Pic } from '../ui/pic.jsx';
import { Ask } from '../ui/ask.jsx';
import { Order } from '../ui/boards.jsx';
import { Draw } from './draw.jsx';
export function Process({ m, l, done, cid }) {
  const [i, set] = useState(0), [mode, setM] = useState('see'), seen = useRef(new Set()), s = m.steps[i], D = m.svg, n = m.steps.length;
  useEffect(() => { seen.current.add(i); if (seen.current.size >= n) done(); }, [i]);
  return <div class="proc" lang={l}>{m.noOrder ? null : <Tabs label={m.t} v={mode} on={setM} items={[['see', t('prSee')], ['order', t('prOrder')]]} />}
    {mode === 'order' ? <Order l={l} items={m.steps.map((x, j) => ({ id: 's' + j, t: x.o || x.t, d: x.s, k: j }))} size={8} onDone={done} ask={t('prAsk')} /> : <>
      <ol class={cls('stg', m.cycle && 'cycle')}>{m.steps.map((x, j) => <li key={j} class={cls(j === i && 'on', j < i && 'was')}><button type="button" aria-current={j === i ? 'step' : null} onClick={() => set(j)}><i>{j + 1}</i><span><Rich s={x.t} /></span></button></li>)}</ol>
      <div class={cls('pbody', (D || s.img) && 'two')}>{D ? <div class="stage"><Draw n={D} w={m.w || {}} l={l} step={i} part={s.hl} /></div> : s.img ? <Pic id={s.img} cap={s.cap} /> : null}<div aria-live="polite"><h2><Rich s={s.t} /></h2>{s.s ? <p class="lead"><Rich s={s.s} /></p> : null}{[].concat(s.d).map((p, j) => <p key={j}><Rich s={p} /></p>)}{s.more ? <details><summary>{t('more')}</summary><p><Rich s={s.more} /></p></details> : null}<div class="pn"><Btn c="line" disabled={!i} onClick={() => set(i - 1)}>{t('prev')}</Btn><span>{t('ofN', { a: i + 1, b: n })}</span><Btn disabled={i === n - 1} onClick={() => set(i + 1)}>{t('next')}<Icon n="right" s={18} /></Btn></div></div></div>
      {m.ask && i === n - 1 ? <div class="inask"><h2 class="h3">{t('checkSelf')}</h2><Ask q={{ y: 'con', ch: cid, ...m.ask, id: `${cid}:${l}:x-${m.id}` }} plain /></div> : null}</>}</div>;
}
