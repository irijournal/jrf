/* Comparison: m.cols [names], m.rows [[aspect, ...]], m.sort {ask, items: [{t, b, w}]} */
import { useState } from 'preact/hooks';
import { Rich, Tabs, t, cls } from '../ui/kit.jsx';
import { Sort } from '../ui/boards.jsx';
export function Compare({ m, l, done, plain }) {
  const [mode, setM] = useState('see'), [hide, setH] = useState([]), [cover, setC] = useState(false), [open, setO] = useState({}), cols = m.cols.map((c, i) => [c, i]).filter((x) => !hide.includes(x[1]));
  return <div class="cmpr" lang={l}>{!plain && m.sort ? <Tabs label={m.t} v={mode} on={setM} items={[['see', t('cmpSee')], ['sort', t('cmpSort')]]} /> : null}
    {mode === 'sort' ? <Sort l={l} bins={m.cols} items={m.sort.items} ask={m.sort.ask} onDone={done} /> : <>
      {!plain ? <div class="row wrap">{m.cols.map((c, i) => <button key={c} type="button" class={cls('chip', !hide.includes(i) && 'on')} aria-pressed={!hide.includes(i)} onClick={() => setH(hide.includes(i) ? hide.filter((x) => x !== i) : m.cols.length - hide.length > 1 ? hide.concat(i) : hide)}><Rich s={c} /></button>)}<label class="tick"><input type="checkbox" checked={cover} onChange={(e) => { setC(e.currentTarget.checked); setO({}); }} /><span>{t('cmpCover')}</span></label></div> : null}
      <div class="tw"><table class="tb cmp"><thead><tr><td />{cols.map(([c, i]) => <th key={i} scope="col"><Rich s={c} /></th>)}</tr></thead><tbody>{m.rows.map((r, ri) => <tr key={ri}><th scope="row"><Rich s={r[0]} /></th>{cols.map(([c, i]) => <td key={i} data-h={c}>{cover && !open[ri + '-' + i] ? <button type="button" class="cov" onClick={() => { const o = { ...open, [ri + '-' + i]: 1 }; setO(o); if (Object.keys(o).length >= m.rows.length * m.cols.length * 0.6 && done) done(); }}>{t('cmpShow')}</button> : <Rich s={r[i + 1]} />}</td>)}</tr>)}</tbody></table></div>{m.end ? <p><Rich s={m.end} /></p> : null}</>}</div>;
}
