/* A picture with its caption, author, date and licence */
import { PICS } from '../content/pics.js';
import { pick, t, Rich } from './kit.jsx';
import { useEffect, useState } from 'preact/hooks';
import { getFile } from '../lib/files.js';
import { O } from '../lib/store.js';

export const picUrl = (id) => (PICS[id] ? (globalThis.__IMG && globalThis.__IMG[id]) || 'img/' + PICS[id].f : '');
export const picInfo = (id) => PICS[id] || (O.pics || {})[id] || null;
export function useUrl(id) { const [u, set] = useState(picUrl(id)); useEffect(() => { if (picUrl(id)) { set(picUrl(id)); return undefined; } let url = null; getFile('pic:' + id).then((b) => { if (b) { url = URL.createObjectURL(b); set(url); } }); return () => url && URL.revokeObjectURL(url); }, [id]); return u; }
export function Pic({ id, cap, plain }) {
  const p = picInfo(id), u = useUrl(id); if (!p) return null;
  return <figure class="pic"><img src={u} alt={pick(p.alt)} width={p.w} height={p.h} loading="lazy" />{plain ? null : <figcaption>{cap ? <span><Rich s={cap} /></span> : <span>{pick(p.t)}</span>}<small>{credit(p)}</small></figcaption>}</figure>;
}
export function credit(p) { return <>{[pick(p.by), pick(p.when)].filter(Boolean).join(', ')}{p.src ? <>. <a href={p.src} target="_blank" rel="noopener">{t('picSource')}</a></> : null} ({p.lic === 'PD' ? t('publicDomain') : p.lic})</>; }
