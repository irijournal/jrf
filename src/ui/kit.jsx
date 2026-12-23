/* The parts every page is made of */
import { useEffect, useRef, useState, useCallback } from 'preact/hooks';
import { createPortal } from 'preact/compat';
import { Icon } from './icons.jsx';
import { t, lang, pick } from '../lib/i18n.js';
import { cls, pct } from '../lib/util.js';
import { onChange } from '../lib/store.js';

export const useStore = () => { const [, set] = useState(0); useEffect(() => onChange(() => set((n) => n + 1)), []); };
/* same: while this value stays the same, the old content remains visible until the new one has arrived */
export function useLoad(f, deps, same) { const [v, set] = useState({ wait: true }), was = useRef(); useEffect(() => { let on = true; if (same == null || was.current !== same) set({ wait: true }); was.current = same; Promise.resolve().then(f).then((d) => on && set({ d }), (e) => { console.error(e); on && set({ err: e }); }); return () => { on = false; }; }, deps); return v; }

/* Page title. The head line of the letters runs on to the edge and fills with progress. */
export function Head({ children, p, note, back, lang: l }) {
  return <header class="top">{back}<h1 class="hd" lang={l} style={p == null ? null : { '--p': p }}><span>{children}</span></h1>{note ? <p class="lead">{note}</p> : null}</header>;
}
export const H2 = ({ children, more, id, lang: l }) => <div class="h2"><h2 id={id} lang={l}>{children}</h2>{more}</div>;
export function Crumb({ items }) { return <nav class="crumb" aria-label={t('youAreHere')}><ol>{items.map((x, i) => <li key={i}>{x[1] != null ? <a href={'#' + x[1]}>{x[0]}</a> : <span class="here" aria-current="page">{x[0]}</span>}</li>)}</ol></nav>; }
export const Go = ({ to, children, c, icon, ...r }) => <a href={'#' + to} class={cls('btn', c)} {...r}>{icon ? <Icon n={icon} s={18} /> : null}{children}</a>;
export const Btn = ({ children, c, icon, ...r }) => <button type="button" class={cls('btn', c)} {...r}>{icon ? <Icon n={icon} s={18} /> : null}{children}</button>;
export const IBtn = ({ icon, label, c, s, ...r }) => <button type="button" class={cls('ib', c)} aria-label={label} title={label} {...r}><Icon n={icon} s={s || 20} /></button>;
export function Line({ f, label, big }) { const v = Math.round((f || 0) * 100); return <span class={cls('ln', big && 'big')} role="img" aria-label={(label ? label + ': ' : '') + v + '%'}><i style={{ width: v + '%' }} /></span>; }
export const Empty = ({ icon, h, children, act }) => <div class="empty"><Icon n={icon || 'info'} s={30} /><h2>{h}</h2><p>{children}</p>{act ? <div class="row c">{act}</div> : null}</div>;
export const Note = ({ kind, children, icon }) => <div class={cls('note', kind)}><Icon n={icon || (kind === 'warn' ? 'flag' : 'info')} s={20} /><div>{children}</div></div>;
export const Wait = () => <div class="wait" role="status"><span class="bar" />{t('loading')}</div>;
export const Tabs = ({ items, v, on, label }) => <div class="tabs" role="tablist" aria-label={label}>{items.map((x) => <button key={x[0]} type="button" role="tab" aria-selected={x[0] === v} class={x[0] === v ? 'on' : ''} onClick={() => on(x[0])}>{x[1]}</button>)}</div>;
export function Field({ label, hint, err, children, id }) { return <div class={cls('fld', err && 'bad')}><label for={id}>{label}</label>{children}{hint ? <small id={id + '-h'}>{hint}</small> : null}{err ? <small class="err" role="alert">{err}</small> : null}</div>; }
export const Choice = ({ name, items, v, on, multi, label }) => <fieldset class="choice"><legend>{label}</legend><div class="chs">{items.map((x) => { const sel = multi ? v.includes(x[0]) : v === x[0]; return <label key={String(x[0])} class={sel ? 'on' : ''}><input type={multi ? 'checkbox' : 'radio'} name={name} checked={sel} onChange={() => on(multi ? (sel ? v.filter((y) => y !== x[0]) : v.concat(x[0])) : x[0])} /><span>{x[1]}</span></label>; })}</div></fieldset>;

/* Text with marks: **bold**, _emphasis_, [[id]] or [[id|shown]] for a term with an explanation,
   ^{..} raised, ~{..} lowered, {{a//b}} fraction */
export function Rich({ s, terms, onTerm }) {
  const out = []; let last = 0, m, k = 0; s = String(s == null ? '' : s);
  const re = /\*\*(.+?)\*\*|\[\[(.+?)(?:\|(.+?))?\]\]|\{\{(.+?)\/\/(.+?)\}\}|\^\{(.+?)\}|~\{(.+?)\}|(?<![\p{L}\p{N}])_(.+?)_(?![\p{L}\p{N}])/gu;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<b key={k++}><Rich s={m[1]} terms={terms} onTerm={onTerm} /></b>);
    else if (m[2]) { const id = m[2], shown = m[3] || m[2], d = terms && terms[id]; out.push(d ? <button key={k++} type="button" class="term" onClick={(e) => onTerm && onTerm(id, e.currentTarget)}>{shown}</button> : <b key={k++}>{shown}</b>); }
    else if (m[4]) out.push(<span key={k++} class="fr"><i><Rich s={m[4]} /></i><i><Rich s={m[5]} /></i></span>);
    else if (m[6]) out.push(<sup key={k++}>{m[6]}</sup>); else if (m[7]) out.push(<sub key={k++}>{m[7]}</sub>); else out.push(<em key={k++}>{m[8]}</em>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last)); return <>{out}</>;
}

export function Dialog({ title, children, on, foot, wide }) {
  const ref = useRef();
  useEffect(() => { const before = document.activeElement, d = ref.current; const f = d.querySelector('[autofocus],input,textarea,select,button:not(.x)') || d; f.focus({ preventScroll: true }); document.body.classList.add('still');
    const key = (e) => { if (e.key === 'Escape') { e.stopPropagation(); on(); } if (e.key === 'Tab') { const l = [...d.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex="0"]')].filter((x) => x.offsetParent); if (!l.length) return; if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); l[0].focus(); } } };
    document.addEventListener('keydown', key, true); return () => { document.removeEventListener('keydown', key, true); document.body.classList.remove('still'); if (before && before.focus) before.focus({ preventScroll: true }); }; }, []);
  return createPortal(<div class="veil" onClick={(e) => e.target === e.currentTarget && on()}><div class={cls('dlg', wide && 'wide')} role="dialog" aria-modal="true" aria-label={title} ref={ref} tabIndex={-1} lang={lang()}><div class="dh"><h2>{title}</h2><IBtn icon="cross" label={t('close')} c="x" onClick={on} /></div><div class="db">{children}</div>{foot ? <div class="df">{foot}</div> : null}</div></div>, document.body);
}
/* A question that needs a decision, used in place of the browser's own dialogs */
export function useAsk() {
  const [q, set] = useState(null);
  const ask = useCallback((title, text, yes, act, danger) => set({ title, text, yes, act, danger }), []);
  const box = q ? <Dialog title={q.title} on={() => set(null)} foot={<><Btn c="line" onClick={() => set(null)}>{t('cancel')}</Btn><Btn c={q.danger ? 'red' : ''} onClick={() => { const a = q.act; set(null); a(); }}>{q.yes}</Btn></>}><p>{q.text}</p></Dialog> : null;
  return [ask, box];
}
let say = null; export const toast = (m) => say && say(m);
export function Toasts() { const [m, set] = useState(null); useEffect(() => { say = (x) => set({ x, k: Date.now() }); return () => { say = null; }; }, []); useEffect(() => { if (!m) return undefined; const id = setTimeout(() => set(null), 3800); return () => clearTimeout(id); }, [m]); return <div class="toasts" role="status" aria-live="polite">{m ? <div key={m.k} class="toast">{m.x}</div> : null}</div>; }

export const Ring = ({ f, s = 64, label }) => { const r = s / 2 - 5, c = 2 * Math.PI * r; return <svg class="ring" width={s} height={s} viewBox={`0 0 ${s} ${s}`} role="img" aria-label={(label ? label + ' ' : '') + Math.round(f * 100) + '%'}><circle cx={s / 2} cy={s / 2} r={r} /><circle class="f" cx={s / 2} cy={s / 2} r={r} stroke-dasharray={`${c * f} ${c}`} transform={`rotate(-90 ${s / 2} ${s / 2})`} /><text x="50%" y="50%" dy=".36em" text-anchor="middle">{Math.round(f * 100)}%</text></svg>; };
export { Icon, t, lang, pick, cls, pct };
