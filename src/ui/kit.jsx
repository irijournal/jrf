/* The parts every page is made of */
import { useEffect, useRef, useState, useCallback } from 'preact/hooks';
import { createPortal } from 'preact/compat';
import { Icon } from './icons.jsx';
import { t, lang, pick } from '../lib/i18n.js';
import { cls, pct } from '../lib/util.js';
import { UP, shut, halves, chem, grid } from '../lib/marks.js';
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

/* Text with marks, described in lib/marks.js. A term with an explanation becomes a button. */
const Bar = () => <svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12.500 2 11 5 19 9 .7H10" vector-effect="non-scaling-stroke" /></svg>;
function draw(s, m, o) {
  const out = []; let b = '', i = 0, k = 0; const add = (x) => { if (b) { if (m === 1) b.split(/(\p{L}+)/u).forEach((w) => { if (w) out.push(/^[a-zα-ω]{1,3}$/.test(w) && !UP.test(w) ? <var key={k++}>{w}</var> : w); }); else out.push(b); b = ''; } if (x) out.push(x); };
  while (i < s.length) {
    const c = s[i], n = s[i + 1]; let e;
    if ((c === '-' || c === '<') && (s.startsWith('-->', i) || s.startsWith('<=>', i))) { const two = c === '<'; i += 3; let a = '', z = ''; if (s[i] === '{' && (e = shut(s, i)) > 0) { [a, z] = halves(s.slice(i + 1, e)); i = e + 1; } add(<span key={k++} class={two ? 'rx two' : 'rx'}><i>{draw(a, m, o)}</i><u aria-hidden="true" /><span class="sr">{t('gives')}</span><i>{draw(z, m, o)}</i></span>); continue; }
    if (c === '#' && (e = s.indexOf('#', i + 1)) > 0) { add(<span key={k++} class="mx ch">{draw(chem(s.slice(i + 1, e)), 2, o)}</span>); i = e + 1; continue; }
    if (c === '*' && n === '*' && (e = s.indexOf('**', i + 2)) > i + 2) { add(<b key={k++}>{draw(s.slice(i + 2, e), m, o)}</b>); i = e + 2; continue; }
    if (c === '$' && !m && (e = s.indexOf('$', i + 1)) > 0) { add(<span key={k++} class="mx">{draw(s.slice(i + 1, e), 1, o)}</span>); i = e + 1; continue; }
    if (c === '[' && n === '[' && (e = s.indexOf(']]', i)) > 0) { const [id, sh] = s.slice(i + 2, e).split('|'), d = o.terms && o.terms[id]; add(d ? <button key={k++} type="button" class="term" onClick={(v) => o.onTerm && o.onTerm(id, v.currentTarget)}>{draw(sh || id, m, {})}</button> : <b key={k++}>{draw(sh || id, m, {})}</b>); i = e + 2; continue; }
    if (c === '{' && n === '{' && (e = shut(s, i)) > 0) { const [x, y] = halves(s.slice(i + 2, e - 1)); add(<span key={k++} class="fr"><i>{draw(x, m, o)}</i><i>{draw(y, m, o)}</i></span>); i = e + 1; continue; }
    if (m === 1 && (c === 'm' || c === 'd') && (e = grid(s, i))) { const w = e[1][0].length; add(<span key={k++} class={e[0] ? 'mat det' : 'mat'} style={{ gridTemplateColumns: `repeat(${w}, auto)` }}>{e[1].flat().map((x, j) => <i key={j}>{draw(x, m, o)}{(j + 1) % w ? ' ' : ''}</i>)}</span>); i = e[2]; continue; }
    if ((c === '^' || c === '~' || c === '√') && n === '{' && (e = shut(s, i + 1)) > 0) { const x = draw(s.slice(i + 2, e), m, o); add(c === '^' ? <sup key={k++}>{x}</sup> : c === '~' ? <sub key={k++}>{x}</sub> : <span key={k++} class="rt2"><Bar /><span>{x}</span></span>); i = e + 1; continue; }
    if (c === '_' && !m && !/[\p{L}\p{N}]/u.test(s[i - 1] || '')) { const z = /^_(.+?)_(?![\p{L}\p{N}])/u.exec(s.slice(i)); if (z) { add(<em key={k++}>{draw(z[1], m, o)}</em>); i += z[0].length; continue; } }
    b += c; i++;
  }
  add(); return out;
}
export const Rich = ({ s, terms, onTerm }) => <>{draw(String(s == null ? '' : s), 0, { terms, onTerm })}</>;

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
