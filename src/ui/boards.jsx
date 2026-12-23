/* Exercises in which something is moved: ordering, matching, sorting, labelling, filling gaps.
   Every tile can be dragged with mouse or finger, tapped and placed with a second tap, or moved with the keyboard. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Btn, IBtn, Icon, Rich, t, cls } from './kit.jsx';
import { shuffle } from '../lib/util.js';
import { plain } from '../lib/marks.js';

/* One pointer drag at a time: a copy of the tile follows the pointer, the place under it is marked */
export function useDrag(drop) {
  const st = useRef(null), f = useRef(drop); f.current = drop;
  return (e, id) => {
    if (e.button) return; const el = e.currentTarget.closest('[data-tile]') || e.currentTarget, r = el.getBoundingClientRect(), s = { id, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, el, on: false, over: null };
    st.current = s; const pid = e.pointerId;
    const move = (v) => { if (v.pointerId !== pid) return; if (!s.on) { if (Math.hypot(v.clientX - s.x, v.clientY - s.y) < 6) return; s.on = true; s.g = el.cloneNode(true); s.g.className += ' ghost'; s.g.style.width = r.width + 'px'; document.body.appendChild(s.g); el.classList.add('gone'); }
      v.preventDefault(); s.g.style.transform = `translate(${v.clientX - s.dx}px,${v.clientY - s.dy}px)`; const u = document.elementFromPoint(v.clientX, v.clientY), o = u && u.closest('[data-drop]'); if (o !== s.over) { s.over && s.over.classList.remove('over'); o && o.classList.add('over'); s.over = o; }
      if (v.clientY < 70) window.scrollBy(0, -12); else if (v.clientY > window.innerHeight - 80) window.scrollBy(0, 12); };
    const up = (v) => { if (v.pointerId !== pid) return; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); if (s.on) { s.g.remove(); el.classList.remove('gone'); s.over && s.over.classList.remove('over'); const kill = (c) => { c.stopPropagation(); c.preventDefault(); }; window.addEventListener('click', kill, { capture: true, once: true }); setTimeout(() => window.removeEventListener('click', kill, { capture: true }), 50); if (v.type === 'pointerup' && s.over) f.current(s.id, s.over.dataset.drop); } st.current = null; };
    window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  };
}
function Verdict({ ok, n, all, tries, onAgain, onNew, children }) {
  return <div class={cls('fb', ok ? 'ok' : 'bad')} role="status"><p class="v"><Icon n={ok ? 'check' : 'info'} s={22} /><b>{ok ? t(tries > 1 ? 'boardRight2' : 'boardRight') : t('boardPart', { a: n, b: all })}</b></p>{children}<div class="row">{!ok ? <Btn onClick={onAgain}>{t('boardFix')}</Btn> : null}{ok && onNew ? <Btn c="line" icon="redo" onClick={onNew}>{t('boardNew')}</Btn> : null}</div></div>;
}

/* items: [{id, t, d (shown after checking), k (sort key)}] in the right order */
export function Order({ items, size = 6, onDone, ask, l }) {
  const [round, setRound] = useState(0), set = useMemo(() => { const p = items.length > size ? shuffle(items).slice(0, size) : items.slice(); const right = items.filter((x) => p.includes(x)); let s = shuffle(right); if (s.length > 1 && s.every((x, i) => x === right[i])) s = s.slice(1).concat(s[0]); return { right, s }; }, [round, items.map((x) => x.id).join()]);
  const [seq, setS] = useState(set.s), [seen, setSeen] = useState(null), [tries, setT] = useState(0), live = useRef();
  useEffect(() => { setS(set.s); setSeen(null); setT(0); }, [set]);
  const mv = (id, to) => { const i = seq.findIndex((x) => x.id === id); if (i < 0 || to < 0 || to >= seq.length || to === i) return; const n = seq.slice(), [x] = n.splice(i, 1); n.splice(to, 0, x); setS(n); if (live.current) live.current.textContent = t('movedTo', { t: x.t, n: to + 1 }); };
  const drag = useDrag((id, d) => mv(id, +d));
  const eq = (a, b) => a.id === b.id || (a.k != null && a.k === b.k), good = (x, i) => eq(x, set.right[i]);
  const check = () => { const n = seq.filter(good).length, ok = n === seq.length; setSeen({ ok, n }); setT(tries + 1); if (ok && onDone) onDone(tries === 0); };
  return <div class="board" lang={l}><p class="ask1">{ask || t('orderAsk')}</p><ol class="ordl">{seq.map((x, i) => <li key={x.id} data-tile data-drop={i} class={cls('tile', seen && (good(x, i) ? 'ok' : 'bad'))}><button type="button" class="grab" aria-label={t('dragHandle', { t: x.t })} onPointerDown={(e) => !(seen && seen.ok) && drag(e, x.id)} onKeyDown={(e) => { if (e.key === 'ArrowUp') { e.preventDefault(); mv(x.id, i - 1); } if (e.key === 'ArrowDown') { e.preventDefault(); mv(x.id, i + 1); } }}><Icon n="drag" /></button><span class="nn">{i + 1}</span><span class="tt"><Rich s={x.t} />{seen && (seen.ok || good(x, i)) && x.d ? <small><Rich s={x.d} /></small> : null}</span><IBtn icon="up" s={18} label={t('moveUp')} disabled={!i || (seen && seen.ok)} onClick={() => { setSeen(null); mv(x.id, i - 1); }} /><IBtn icon="down" s={18} label={t('moveDown')} disabled={i === seq.length - 1 || (seen && seen.ok)} onClick={() => { setSeen(null); mv(x.id, i + 1); }} /></li>)}</ol><span class="sr" aria-live="polite" ref={live} />
    {seen ? <Verdict ok={seen.ok} n={seen.n} all={seq.length} tries={tries} onAgain={() => setSeen(null)} onNew={items.length > size ? () => setRound(round + 1) : null} /> : <Btn onClick={check}>{t('check')}</Btn>}</div>;
}

/* pairs: [[left, right]] */
export function Match({ pairs, size = 6, onDone, ask, l, heads }) {
  const [round, setRound] = useState(0), set = useMemo(() => { const p = shuffle(pairs.map((x, i) => ({ id: 'p' + i, a: x[0], b: x[1], w: x[2] }))).slice(0, size); return { p, b: shuffle(p) }; }, [round, pairs.map((x) => x[0]).join()]);
  const [at, setAt] = useState({}), [sel, setSel] = useState(null), [seen, setSeen] = useState(null), [tries, setT] = useState(0);
  useEffect(() => { setAt({}); setSel(null); setSeen(null); setT(0); }, [set]);
  const put = (tile, slot) => { const n = { ...at }; Object.keys(n).forEach((k) => { if (n[k] === tile) delete n[k]; }); if (slot !== 'pool') n[slot] = tile; setAt(n); setSel(null); setSeen(null); };
  const drag = useDrag(put), used = Object.values(at), full = used.length === set.p.length, tx = (id) => set.p.find((x) => x.id === id).b, right = (s) => at[s] && (at[s] === s || tx(at[s]) === tx(s));
  const check = () => { const n = set.p.filter((x) => right(x.id)).length, ok = n === set.p.length; setSeen({ ok, n }); setT(tries + 1); if (ok && onDone) onDone(tries === 0); };
  const tile = (id) => <button key={id} type="button" data-tile class={cls('tile tb1', sel === id && 'sel')} aria-pressed={sel === id} disabled={seen && seen.ok} onPointerDown={(e) => drag(e, id)} onClick={(e) => { e.stopPropagation(); setSel(sel === id ? null : id); }}><Rich s={tx(id)} /></button>;
  return <div class="board" lang={l}><p class="ask1">{ask || t('matchAsk')}</p>{heads ? <p class="heads"><b>{heads[0]}</b><b>{heads[1]}</b></p> : null}
    <div class="mt2">{set.p.map((x) => <div key={x.id} class="mr"><span class="ml"><Rich s={x.a} /></span><div class={cls('slot', at[x.id] && 'has', sel && 'wait', seen && (right(x.id) ? 'ok' : 'bad'))} data-drop={x.id} role="button" tabIndex={0} aria-label={plain(x.a) + ': ' + (at[x.id] ? plain(tx(at[x.id])) : t('slotEmpty'))} onClick={() => sel && put(sel, x.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && sel && (e.preventDefault(), put(sel, x.id))}>{at[x.id] ? tile(at[x.id]) : <span class="hint">{t('putHere')}</span>}</div>{seen && x.w && right(x.id) ? <small class="wy"><Rich s={x.w} /></small> : null}</div>)}</div>
    <div class="pool" data-drop="pool" aria-label={t('tilesLabel')}>{set.b.filter((x) => !used.includes(x.id)).map((x) => tile(x.id))}{full && !seen ? <span class="soft">{t('allPlaced')}</span> : null}</div>
    {seen ? <Verdict ok={seen.ok} n={seen.n} all={set.p.length} tries={tries} onAgain={() => { const n = { ...at }; set.p.forEach((x) => { if (!right(x.id)) delete n[x.id]; }); setAt(n); setSeen(null); }} onNew={pairs.length > size ? () => setRound(round + 1) : null} /> : <Btn disabled={!full} onClick={check}>{t('check')}</Btn>}</div>;
}

/* bins: [name], items: [{t, b, w}] */
export function Sort({ bins, items, size = 8, onDone, ask, l }) {
  const [round, setRound] = useState(0), set = useMemo(() => shuffle(items.map((x, i) => ({ ...x, id: 'i' + i }))).slice(0, size), [round, items.map((x) => x.t).join()]), [at, setAt] = useState({}), [sel, setSel] = useState(null), [seen, setSeen] = useState(null), [tries, setT] = useState(0);
  useEffect(() => { setAt({}); setSel(null); setSeen(null); setT(0); }, [set]);
  const put = (id, b) => { const n = { ...at }; if (b === 'pool') delete n[id]; else n[id] = +b; setAt(n); setSel(null); setSeen(null); }, drag = useDrag(put), full = Object.keys(at).length === set.length;
  const check = () => { const n = set.filter((x) => at[x.id] === x.b).length, ok = n === set.length; setSeen({ ok, n }); setT(tries + 1); if (ok && onDone) onDone(tries === 0); };
  const tile = (x) => <button key={x.id} type="button" data-tile class={cls('tile tb1', sel === x.id && 'sel', seen && (at[x.id] === x.b ? 'ok' : 'bad'))} aria-pressed={sel === x.id} disabled={seen && seen.ok} onPointerDown={(e) => drag(e, x.id)} onClick={(e) => { e.stopPropagation(); setSel(sel === x.id ? null : x.id); }}><Rich s={x.t} />{seen && x.w && at[x.id] === x.b ? <small><Rich s={x.w} /></small> : null}</button>;
  return <div class="board" lang={l}><p class="ask1">{ask || t('sortAsk')}</p><div class="pool" data-drop="pool">{set.filter((x) => at[x.id] == null).map(tile)}{full && !seen ? <span class="soft">{t('allPlaced')}</span> : null}</div>
    <div class="bins" style={{ '--n': bins.length }}>{bins.map((b, i) => <div key={i} class={cls('bin', sel && 'wait')} data-drop={i} role="button" tabIndex={0} aria-label={b} onClick={() => sel && put(sel, i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget && sel && (e.preventDefault(), put(sel, i))}><h3>{b}</h3>{set.filter((x) => at[x.id] === i).map(tile)}</div>)}</div>
    {seen ? <Verdict ok={seen.ok} n={seen.n} all={set.length} tries={tries} onAgain={() => { const n = { ...at }; set.forEach((x) => { if (at[x.id] !== x.b) delete n[x.id]; }); setAt(n); setSeen(null); }} onNew={items.length > size ? () => setRound(round + 1) : null} /> : <Btn disabled={!full} onClick={check}>{t('check')}</Btn>}</div>;
}

/* Gaps are written as {answer} or {answer|also accepted}; the words can be chosen from a list or typed */
const norm = (s) => String(s).toLowerCase().normalize('NFC').replace(/[\u093c.,।'"’\-\s]/g, '').replace(/ँ/g, 'ं');
export function Blanks({ items, bank, onDone, ask, l }) {
  const parts = useMemo(() => items.map((s) => s.split(/(\{.+?\})/).map((x) => (x[0] === '{' ? { a: x.slice(1, -1).split('|') } : x))), [items]), gaps = parts.flat().filter((x) => x.a), words = useMemo(() => shuffle(gaps.map((g) => g.a[0]).concat(bank || [])), [items]);
  const [v, set] = useState({}), [typed, setTy] = useState(false), [seen, setSeen] = useState(null), [tries, setT] = useState(0), [cur, setCur] = useState(0); let k = -1;
  const good = (i) => gaps[i].a.some((a) => norm(a) === norm(v[i] || '')), used = Object.values(v);
  const check = () => { const n = gaps.filter((_, i) => good(i)).length, ok = n === gaps.length; setSeen({ ok, n }); setT(tries + 1); if (ok && onDone) onDone(tries === 0); };
  return <div class="board" lang={l}><p class="ask1">{ask || t('blankAsk')}</p><label class="tick"><input type="checkbox" checked={typed} onChange={(e) => { setTy(e.currentTarget.checked); set({}); setSeen(null); }} /><span>{t('blankType')}</span></label>
    <ol class="gaps">{parts.map((p, i) => <li key={i}>{p.map((x) => { if (!x.a) return <Rich s={x} />; k++; const g = k; return typed ? <input key={g} class={cls('gap', seen && (good(g) ? 'ok' : 'bad'))} size={Math.max(8, x.a[0].length + 1)} value={v[g] || ''} aria-label={t('gapN', { n: g + 1 })} autocomplete="off" onInput={(e) => { set({ ...v, [g]: e.currentTarget.value }); setSeen(null); }} /> : <button key={g} type="button" class={cls('gap', cur === g && 'cur', v[g] && 'has', seen && (good(g) ? 'ok' : 'bad'))} aria-label={t('gapN', { n: g + 1 }) + ': ' + (v[g] || t('slotEmpty'))} onClick={() => { if (v[g]) { const n = { ...v }; delete n[g]; set(n); setSeen(null); } setCur(g); }}>{v[g] || '\u00a0'}</button>; })}</li>)}</ol>
    {!typed ? <div class="pool">{words.map((w, i) => { const left = words.filter((x) => x === w).length - used.filter((x) => x === w).length, nth = words.slice(0, i).filter((x) => x === w).length; return <button key={i} type="button" class="tile tb1" disabled={nth >= left} onClick={() => { const n = { ...v, [cur]: w }; set(n); setSeen(null); const e = gaps.findIndex((_, j) => !n[j]); if (e >= 0) setCur(e); }}>{w}</button>; })}</div> : null}
    {seen ? <Verdict ok={seen.ok} n={seen.n} all={gaps.length} tries={tries} onAgain={() => { const n = { ...v }; gaps.forEach((_, i) => { if (!good(i)) delete n[i]; }); set(n); setSeen(null); }}>{!seen.ok && tries > 1 ? <details><summary>{t('showAnswers')}</summary><p>{gaps.map((g) => g.a[0]).join(', ')}</p></details> : null}</Verdict> : <Btn disabled={used.filter(Boolean).length < gaps.length} onClick={check}>{t('check')}</Btn>}</div>;
}
