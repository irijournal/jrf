/* A question with new numbers every time, judged at once, with the solution for exactly these numbers */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Btn, Icon, Rich, t, cls, toast } from '../../ui/kit.jsx';
import { LETTERS } from '../../ui/ask.jsx';
import { rnd, judge } from '../../lib/drill.js';
import { FIGS } from './figs.jsx';
const seed = () => Math.floor(Math.random() * 4294967296);
export function Drill({ make, lv: top = 1, need = 5, onDone, ask, l }) {
  const [lv, setL] = useState(1), [s, setS] = useState(seed), k = useMemo(() => make(rnd(s), lv), [s, lv]), [v, set] = useState([]), [res, setR] = useState(null), [open, setO] = useState(false), [st, setSt] = useState({ right: 0, row: 0, all: 0 }), tried = useRef(false), last = useRef(0), box = useRef(), F = k.fig && FIGS[k.fig.k];
  useEffect(() => { set([]); setR(null); setO(false); tried.current = false; }, [k]);
  const next = (level) => { if (level && level !== lv) { setL(level); setSt({ ...st, row: 0 }); } setS(seed()); setTimeout(() => { const e = box.current && box.current.querySelector('input'); if (e && window.innerWidth > 760) e.focus({ preventScroll: true }); }, 60); };
  const score = (ok) => { if (tried.current) return; tried.current = true; const n = { right: st.right + (ok ? 1 : 0), row: ok ? st.row + 1 : 0, all: st.all + 1 }; setSt(n); if (ok && n.right === need && onDone) onDone(true); if (ok && n.row >= 3 && lv < top) toast(t('drillUp')); };
  const check = () => { const j = judge(k, k.f.map((_, i) => v[i])); if (!j) { setR({ no: true }); return; } const ok = j.every(Boolean); setR({ ok, j }); score(ok); };
  const choose = (i) => { if (res) return; const ok = i === k.a; setR({ ok, p: i }); score(ok); };
  const put = (c) => { const i = last.current, e = box.current.querySelectorAll('input')[i]; const a = e ? e.selectionStart : (v[i] || '').length, x = (v[i] || '').slice(0, a) + c + (v[i] || '').slice(a), n = v.slice(); n[i] = x; set(n); setR(null); setTimeout(() => { if (e) { e.focus(); e.setSelectionRange(a + 1, a + 1); } }, 0); };
  const fin = res && (res.ok || res.p != null) || open, up = st.row >= 3 && lv < top;
  return <div class="board drill" lang={l} ref={box}><p class="ask1"><Rich s={ask || t('drillAsk')} /></p>
    <div class="row wrap dhead">{top > 1 ? <div class="row" role="group" aria-label={t('level')}><span class="soft">{t('level')}</span>{Array.from({ length: top }, (_, i) => i + 1).map((i) => <button key={i} type="button" class={cls('chip', lv === i && 'on')} aria-pressed={lv === i} onClick={() => next(i)}>{i}</button>)}</div> : null}<span class="grow" /><span class="soft" aria-live="polite">{t('drillCount', { a: st.right, b: st.all, n: need })}</span></div>
    <div class="dq"><div class="qt"><p><Rich s={k.q} /></p></div>{F ? <div class="dfig"><F {...k.fig} l={l} /></div> : null}
      {k.o ? <div class="opts" role="radiogroup" aria-label={t('optionsLabel')}>{k.o.map((o, i) => <button key={i} type="button" role="radio" aria-checked={!!res && res.p === i} disabled={!!res} class={cls('opt', res && i === k.a && 'ok', res && res.p === i && i !== k.a && 'bad')} onClick={() => choose(i)}><span class="lt">{LETTERS(l)[i]}</span><span class="ot"><Rich s={o} /></span></button>)}</div>
        : <form onSubmit={(e) => { e.preventDefault(); if (fin) next(up ? lv + 1 : 0); else check(); }}><div class="dfs">{k.f.map((f, i) => <label key={i} class={cls(res && res.j && (res.j[i] ? 'ok' : 'bad'))}><span><Rich s={f[0]} /></span><input type="text" inputmode="text" autocomplete="off" value={v[i] || ''} disabled={fin && res && res.ok} onFocus={() => { last.current = i; }} onInput={(e) => { const n = v.slice(); n[i] = e.currentTarget.value; set(n); if (res) setR(null); }} />{f[2] ? <i>{f[2]}</i> : null}</label>)}</div>
          {!(res && res.ok) ? <div class="keys" aria-label={t('drillKeys')}>{['−', '/', '.', '√'].map((c) => <button key={c} type="button" onClick={() => put(c)}>{c}</button>)}<small class="soft">{t('drillHow')}</small></div> : null}<button type="submit" class="sr" tabIndex={-1} aria-hidden="true">{t('check')}</button></form>}</div>
    {res && !res.no ? <div class={cls('fb', res.ok ? 'ok' : 'bad')} role="status"><p class="v"><Icon n={res.ok ? 'check' : 'cross'} s={22} /><b>{res.ok ? t('right') : k.o ? t('wrong') : t('drillWrong')}</b></p></div> : res ? <p class="err" role="alert">{t('drillNumber')}</p> : null}
    {fin ? <section class="work open"><h3>{t('solution')}</h3><ol>{k.s.map((x, i) => <li key={i}><Rich s={x} /></li>)}</ol></section> : null}
    <div class="row wrap">{!fin && !k.o ? <Btn onClick={check}>{t('check')}</Btn> : null}{!fin && res ? <Btn c="line" onClick={() => { score(false); setO(true); }}>{t('showSol')}</Btn> : null}{fin ? <Btn onClick={() => next(up ? lv + 1 : 0)}>{up ? t('drillLevel', { n: lv + 1 }) : t('drillNew')}</Btn> : <button type="button" class="lnk" onClick={() => next(0)}>{t('drillSkip')}</button>}</div></div>;
}
