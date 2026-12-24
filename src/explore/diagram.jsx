/* Labelled picture. m.img or m.svg, m.w, m.h, m.parts [{id, x, y, t, d}] with x and y in per cent */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Btn, Icon, Rich, Tabs, t, cls } from '../ui/kit.jsx';
import { useDrag } from '../ui/boards.jsx';
import { useUrl, picInfo, credit } from '../ui/pic.jsx';
import { Draw } from './draw.jsx';
import { shuffle } from '../lib/util.js';
export function Diagram({ m, l, done, start }) {
  const [mode, setM] = useState(start === 'label' ? 'label' : 'see'), [sel, set] = useState(null), seen = useRef(new Set()), url = useUrl(m.img || ''), info = m.img && picInfo(m.img), p = sel && m.parts.find((x) => x.id === sel), ix = p ? m.parts.indexOf(p) : -1;
  const show = (id) => { set(id); seen.current.add(id); if (seen.current.size >= m.parts.length * 0.8) done(); };
  const pic = m.svg ? <Draw n={m.svg} w={m.w || {}} l={l} part={mode === 'see' ? sel : null} /> : <img src={url} alt={info ? (typeof info.alt === 'string' ? info.alt : info.alt[l]) : m.t} width={info && info.w} height={info && info.h} />;
  return <div class="dia" lang={l}><Tabs label={m.t} v={mode} on={(v) => { setM(v); set(null); }} items={[['see', t('diaSee')], ['label', t('diaLabel')]]} />
    {mode === 'label' ? <Label m={m} pic={pic} done={done} /> : <div class="dgrid"><div class="stage" style={m.max ? { maxWidth: m.max + 'px' } : null}>{pic}{m.parts.map((x, i) => <button key={x.id} type="button" class={cls('hs', sel === x.id && 'on', seen.current.has(x.id) && 'was')} style={{ left: x.x + '%', top: x.y + '%' }} aria-label={x.t} onClick={() => show(x.id)}>{i + 1}</button>)}</div>
      <div class="dinfo" aria-live="polite">{p ? <><h2><Rich s={p.t} /></h2>{[].concat(p.d).map((s, i) => <p key={i}><Rich s={s} /></p>)}</> : <p>{m.d2 || t('diaTouch')}</p>}<div class="row"><Btn c="line" disabled={ix <= 0} onClick={() => show(m.parts[ix - 1].id)}>{t('prev')}</Btn><Btn disabled={ix >= m.parts.length - 1} onClick={() => show(m.parts[ix + 1].id)}>{ix < 0 ? t('stepwise') : t('next')}</Btn></div><ol class="plist">{m.parts.map((x) => <li key={x.id}><button type="button" class={cls('lnk', sel === x.id && 'on')} onClick={() => show(x.id)}><Rich s={x.t} /></button></li>)}</ol></div></div>}
    {info ? <p class="soft small">{credit(info)}</p> : null}</div>;
}
function Label({ m, pic, done }) {
  const [round, setR] = useState(0), parts = useMemo(() => shuffle(m.parts.filter((x) => !x.noLabel)).slice(0, 8), [round, m]), words = useMemo(() => shuffle(parts), [parts]), [at, setAt] = useState({}), [sel, setSel] = useState(null), [seen, setSeen] = useState(null), [tries, setT] = useState(0);
  useEffect(() => { setAt({}); setSel(null); setSeen(null); setT(0); }, [parts]);
  const put = (w, s) => { const n = { ...at }; Object.keys(n).forEach((k) => n[k] === w && delete n[k]); if (s !== 'pool') n[s] = w; setAt(n); setSel(null); setSeen(null); }, drag = useDrag(put), full = Object.keys(at).length === parts.length, name = (id) => m.parts.find((x) => x.id === id).t;
  const check = () => { const n = parts.filter((x) => at[x.id] === x.id).length, ok = n === parts.length; setSeen({ ok, n }); setT(tries + 1); if (ok) done(); };
  const tile = (id) => <button key={id} type="button" data-tile class={cls('tile tb1', sel === id && 'sel')} aria-pressed={sel === id} disabled={seen && seen.ok} onPointerDown={(e) => drag(e, id)} onClick={(e) => { e.stopPropagation(); setSel(sel === id ? null : id); }}>{name(id)}</button>;
  return <div class="board"><p class="ask1">{t('diaAsk')}</p><div class="dgrid"><div class="stage" style={m.max ? { maxWidth: m.max + 'px' } : null}>{pic}{parts.map((x, i) => <div key={x.id} class={cls('lb', at[x.id] && 'has', sel && 'wait', seen && (at[x.id] === x.id ? 'ok' : 'bad'))} style={{ left: x.x + '%', top: x.y + '%' }} data-drop={x.id} role="button" tabIndex={0} aria-label={t('diaSpot', { n: i + 1 }) + (at[x.id] ? ': ' + name(at[x.id]) : '')} onClick={() => sel && put(sel, x.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && sel && (e.preventDefault(), put(sel, x.id))}>{at[x.id] ? tile(at[x.id]) : <span>{i + 1}</span>}</div>)}</div>
    <div class="dinfo"><div class="pool col" data-drop="pool">{words.filter((x) => !Object.values(at).includes(x.id)).map((x) => tile(x.id))}{full && !seen ? <span class="soft">{t('allPlaced')}</span> : null}</div>
      {seen ? <div class={cls('fb', seen.ok ? 'ok' : 'bad')} role="status"><p class="v"><Icon n={seen.ok ? 'check' : 'info'} s={22} /><b>{seen.ok ? t(tries > 1 ? 'boardRight2' : 'boardRight') : t('boardPart', { a: seen.n, b: parts.length })}</b></p>{seen.ok ? <Btn c="line" onClick={() => setR(round + 1)}>{t('again')}</Btn> : <Btn onClick={() => { const n = { ...at }; parts.forEach((x) => { if (at[x.id] !== x.id) delete n[x.id]; }); setAt(n); setSeen(null); }}>{t('boardFix')}</Btn>}</div> : <Btn disabled={!full} onClick={check}>{t('check')}</Btn>}</div></div></div>;
}
