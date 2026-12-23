/* A question: its text in all forms, its options, and the instant feedback of practice */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Rich, Btn, IBtn, Icon, Dialog, t, cls, toast } from './kit.jsx';
import { U, answer, saveUser } from '../lib/store.js';
import { shuffle, uid } from '../lib/util.js';
import { SRC } from '../content/gen.js';
import { qLang, chapter, book } from '../lib/content.js';
import { Pic } from './pic.jsx';

export const LETTERS = (l) => (l === 'hi' ? ['क', 'ख', 'ग', 'घ', 'ङ'] : ['A', 'B', 'C', 'D', 'E']);
const FIX = { ar: 1, st: 1, mt: 1 };
const T = (k) => t(k);
/* Order of the options. Types with a fixed convention, and questions with "all of these", keep their order. */
export function optionOrder(q, r) { const o = options(q).map((_, i) => i); return FIX[q.y] || q.fix ? o : shuffle(o, r); }
export function options(q) { return q.o && q.o.length ? q.o : q.y === 'ar' ? [1, 2, 3, 4].map((i) => T('ar' + i)) : []; }

export function QBody({ q, n }) {
  const l = qLang(q.id);
  return <div class="qb" lang={l}>
    {q.cs ? <div class="case"><b>{t(q.y === 'src' ? 'srcRead' : 'caseRead')}</b>{String(q.cs).split('\n').map((p, i) => <p key={i}><Rich s={p} /></p>)}{q.by ? <small>{q.by}</small> : null}</div> : null}
    {q.img ? <Pic id={q.img} plain /> : null}
    <p class="qt">{n ? <span class="qn">{n}.</span> : null}<span><Rich s={q.y === 'ar' && !q.q ? t('arAsk') : q.q} /></span></p>
    {q.y === 'ar' ? <dl class="ar"><dt>{t('arA')}</dt><dd><Rich s={q.as} /></dd><dt>{t('arR')}</dt><dd><Rich s={q.rs} /></dd></dl> : null}
    {q.stm ? <ol class={cls('stm', q.stmA && 'al')}>{q.stm.map((x, i) => <li key={i}><Rich s={x} /></li>)}</ol> : null}
    {q.la ? <div class="lists"><table><thead><tr><th>{t('list1')}</th><th>{t('list2')}</th></tr></thead><tbody>{q.la.map((x, i) => <tr key={i}><td><b>{LETTERS(l)[i]}.</b> <Rich s={x} /></td><td><b>{i + 1}.</b> <Rich s={q.lb[i]} /></td></tr>)}</tbody></table></div> : null}
    {q.stm && q.ask ? <p class="qt">{q.ask}</p> : null}
  </div>;
}

export function Options({ q, order, picked, reveal, on, name, off }) {
  const l = qLang(q.id), o = options(q), L = LETTERS(l);
  return <div class="opts" role="radiogroup" aria-label={t('optionsLabel')} lang={l}>{order.map((k, i) => { const sel = picked === k, ok = reveal && k === q.a, bad = reveal && sel && k !== q.a;
    return <button key={k} type="button" role="radio" aria-checked={sel} disabled={off} class={cls('opt', sel && 'sel', ok && 'ok', bad && 'bad')} onClick={() => on(k)} data-k={k} name={name}><span class="lt">{L[i]}</span><span class="ot"><Rich s={o[k]} /></span>{ok ? <span class="mk"><Icon n="check" s={18} />{t('correct')}</span> : bad ? <span class="mk"><Icon n="cross" s={18} />{t('yourAnswer')}</span> : null}</button>; })}</div>;
}

export function sourceLine(q) {
  const l = qLang(q.id), c = chapter(q.ch || q.id.split(':')[0]), b = c && book(c.book); if (!b) return '';
  const src = (SRC[c.id] || {})[l]; return q.pg ? t('fromPage', { b: b.t[l] || b.t[l === 'hi' ? 'en' : 'hi'], p: q.pg, e: src ? src.ed : '' }) : b.t[l] || '';
}
export const DIFF = ['', 'easy', 'moderate', 'hard'];
export function Explain({ q, order, picked }) {
  const l = qLang(q.id), L = LETTERS(l);
  return <div class="exp" lang={l}><p class="ans"><b>{t('rightAnswer')}</b> {L[order.indexOf(q.a)]}. <Rich s={options(q)[q.a]} /></p><p><Rich s={q.ex} /></p>
    {q.why && picked != null && picked !== q.a && q.why[picked] ? <p class="why"><b>{t('whyNot')}</b> <Rich s={q.why[picked]} /></p> : null}
    <p class="from">{sourceLine(q)}<span class={cls('st', q.st === 'approved' && 'ok')}>{t('st_' + (q.st || 'checked'))}</span></p></div>;
}

export function SaveBtn({ k, label, data }) { const on = !!U.saved[k]; return <IBtn icon="bookmark" c={on ? 'on' : ''} label={on ? t('unsave') : t('save')} aria-pressed={on} onClick={() => { if (on) delete U.saved[k]; else U.saved[k] = { at: Date.now(), t: label, ...(data || {}) }; saveUser(); toast(on ? t('savedOff') : t('savedOn')); }} />; }
export function DoubtBtn({ about, label }) {
  const [open, set] = useState(false), [v, setV] = useState('');
  return <><button type="button" class="lnk" onClick={() => set(true)}>{t('doubtWrite')}</button>{open ? <Dialog title={t('doubtTitle')} on={() => set(false)} foot={<><Btn c="line" onClick={() => set(false)}>{t('cancel')}</Btn><Btn disabled={!v.trim()} onClick={() => { U.doubts = (U.doubts || []).concat({ id: uid('d'), about, label, text: v.trim(), at: Date.now() }); saveUser(); set(false); setV(''); toast(t('doubtSaved')); }}>{t('saveIt')}</Btn></>}><p class="soft">{label}</p><textarea rows="5" value={v} onInput={(e) => setV(e.currentTarget.value)} aria-label={t('doubtTitle')} /><p class="soft">{t('doubtWhere')}</p></Dialog> : null}</>;
}

/* Practice: the answer is judged at once, the explanation follows, and the student may try again */
export function Ask({ q, n, plain, onDone, onNext, last }) {
  const order = useMemo(() => optionOrder(q), [q.id]), [picked, setP] = useState(null), [tries, setT] = useState(0), t0 = useRef(Date.now()), box = useRef();
  useEffect(() => { setP(null); setT(0); t0.current = Date.now(); }, [q.id]);
  const pick = (k) => { if (picked != null) return; const ok = k === q.a, sec = (Date.now() - t0.current) / 1000; setP(k); if (!tries && !plain) { answer(q, k, ok, sec); saveUser(); } if (!tries && onDone) onDone(k, ok, sec); setT(tries + 1); };
  useEffect(() => { if (plain) return undefined; const f = (e) => { if (e.target.closest && e.target.closest('input,textarea,select,.veil')) return; const i = '1234'.indexOf(e.key); if (i >= 0 && i < order.length && picked == null) pick(order[i]); if (e.key === 'Enter' && picked != null && onNext && !(e.target.closest && e.target.closest('button,a'))) onNext(); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); });
  const ok = picked === q.a;
  return <article class="ask" ref={box}>
    {!plain ? <div class="qh"><span>{t('y_' + q.y)}</span><span>{t(DIFF[q.d || 1])}</span><span class="grow" /><SaveBtn k={'q:' + q.id} label={q.q || q.as} /></div> : null}
    <QBody q={q} n={n} /><Options q={q} order={order} picked={picked} reveal={picked != null} on={pick} off={picked != null} />
    {picked != null ? <div class={cls('fb', ok ? 'ok' : 'bad')} role="status"><p class="v"><Icon n={ok ? 'check' : 'cross'} s={22} /><b>{ok ? (tries > 1 ? t('rightSecond') : t('right')) : t('wrong')}</b></p><Explain q={q} order={order} picked={picked} />
      <div class="row">{!ok ? <Btn c="line" icon="redo" onClick={() => { setP(null); t0.current = Date.now(); }}>{t('tryAgain')}</Btn> : null}{onNext ? <Btn onClick={onNext}>{last ? t('finish') : t('nextQ')}</Btn> : null}{!plain ? <DoubtBtn about={'q:' + q.id} label={q.q || q.as} /> : null}</div></div> : null}
  </article>;
}
