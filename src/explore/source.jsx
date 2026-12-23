/* Sources: original documents and pictures, kept apart from what the textbook says about them.
   m.items [{id, t, by, when, orig, img, text: [paragraph], marks: {id: note}, ctx, book, qs: [{q, o, a, ex}]}]
   A marked passage is written as [[id|the words]]. */
import { useRef, useState } from 'preact/hooks';
import { Icon, Rich, t, cls } from '../ui/kit.jsx';
import { Pic, picInfo, useUrl, credit } from '../ui/pic.jsx';
import { Ask } from '../ui/ask.jsx';

export function Source({ m, l, done, cid }) {
  const [i, set] = useState(0), s = m.items[i], [mark, setMark] = useState(null), seen = useRef(new Set()), ans = useRef(new Set());
  const ok = () => { seen.current.add(s.id); if (seen.current.size >= Math.ceil(m.items.length * 0.7) || ans.current.size >= 2) done(); };
  return <div class="srcx" lang={l}>{m.items.length > 1 ? <ul class="slist">{m.items.map((x, j) => <li key={x.id}><button type="button" class={cls('chip', j === i && 'on')} aria-pressed={j === i} onClick={() => { set(j); setMark(null); }}>{x.t}</button></li>)}</ul> : null}
    <div class="sgrid"><article class="paper"><p class="kind"><Icon n="source" s={18} />{t(s.img ? 'srcPicture' : s.kind === 'tr' ? 'srcTranslated' : 'srcOriginal')}</p><h2>{s.t}</h2><p class="soft">{[s.by, s.when].filter(Boolean).join(', ')}</p>{s.img ? <Pic id={s.img} /> : null}{(s.text || []).map((p, j) => <p key={j} class="ext"><Rich s={p} terms={s.marks} onTerm={(id) => { setMark(id); ok(); }} /></p>)}{s.orig ? <p class="soft small">{s.orig}{s.url ? <> <a href={s.url} target="_blank" rel="noopener">{t('sourceLink')}</a></> : null}</p> : null}</article>
      <div class="side2">{mark && s.marks ? <div class="mk1" role="status"><b>{t('srcMarked')}</b><p><Rich s={s.marks[mark]} /></p></div> : s.marks ? <p class="soft">{t('srcTap')}</p> : null}
        <h3>{t('srcContext')}</h3>{[].concat(s.ctx).map((p, j) => <p key={j}><Rich s={p} /></p>)}{s.book ? <div class="bk"><h3>{t('srcBook')}</h3><p><Rich s={s.book} /></p>{s.pg ? <small>{t('pageRef', { p: s.pg })}</small> : null}</div> : null}</div></div>
    {(s.qs || []).map((q, j) => <Ask key={s.id + j} q={{ y: 'src', d: 2, ch: cid, ...q, id: `${cid}:${l}:x-${m.id}-${s.id}-${j}` }} n={j + 1} plain onDone={() => { ans.current.add(s.id + j); ok(); }} />)}</div>;
}

/* A gallery of paintings, portraits and symbols; a picture may have marked places */
export function Archive({ m: m0, l, done }) {
  const m = { ...m0, items: m0.items.filter((y) => picInfo(y.img)) };
  const [i, set] = useState(null), seen = useRef(new Set()), x = i == null ? null : m.items[i], [sp, setSp] = useState(null);
  const open = (j) => { set(j); setSp(null); seen.current.add(j); if (seen.current.size >= Math.ceil(m.items.length * 0.7)) done(); };
  return <div class="arch" lang={l}>{x ? <div class="az"><button type="button" class="lnk" onClick={() => set(null)}><Icon n="left" s={18} />{t('archBack')}</button><div class="dgrid wide"><div class="stage"><Big id={x.img} />{(x.spots || []).map((s, j) => <button key={j} type="button" class={cls('hs', sp === j && 'on')} style={{ left: s.x + '%', top: s.y + '%' }} aria-label={s.t} onClick={() => setSp(j)}>{j + 1}</button>)}</div><div class="dinfo"><h2>{x.t}</h2>{sp != null ? <div class="mk1" role="status"><b>{x.spots[sp].t}</b><p><Rich s={x.spots[sp].d} /></p></div> : x.spots ? <p class="soft">{t('archTap')}</p> : null}{[].concat(x.d).map((p, j) => <p key={j}><Rich s={p} /></p>)}<p class="soft small">{credit(picInfo(x.img))}</p><div class="pn"><button type="button" class="btn line" disabled={!i} onClick={() => open(i - 1)}>{t('prev')}</button><span>{t('ofN', { a: i + 1, b: m.items.length })}</span><button type="button" class="btn" disabled={i === m.items.length - 1} onClick={() => open(i + 1)}>{t('next')}</button></div></div></div></div>
    : <ul class="agrid">{m.items.map((y, j) => <li key={y.img}><button type="button" onClick={() => open(j)}><Thumb id={y.img} /><b>{y.t}</b><small>{y.s}</small></button></li>)}</ul>}</div>;
}
const Big = ({ id }) => { const u = useUrl(id), p = picInfo(id); return <img src={u} alt={typeof p.alt === 'string' ? p.alt : p.alt[document.documentElement.lang] || p.alt.hi} width={p.w} height={p.h} />; };
const Thumb = ({ id }) => { const u = useUrl(id), p = picInfo(id); return <img src={u} alt="" width={p.w} height={p.h} loading="lazy" />; };
