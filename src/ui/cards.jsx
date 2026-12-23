/* Subject and chapter cards, used on several pages */
import { Icon, Line, t, pick, lang } from './kit.jsx';
import { subjectProgress, chapterProgress } from '../lib/progress.js';
import { meta, titleOf, anyTitle, ready, chapter, SUBJECTS, oneLang } from '../lib/content.js';
import { chPath } from '../lib/router.js';

export function SubjectCard({ cls: c, s }) {
  const p = subjectProgress(c, s.id);
  return <a class="card sub" href={`#c${c}-${s.id}`}><Icon n={s.ic} s={26} /><h3>{pick(s.t)}</h3><p>{t('chaptersN', { n: p.all })}</p>{p.ready ? <><Line f={p.f} label={pick(s.t)} /><p class="ft"><b>{Math.round(p.f * 100)}%</b><span>{t('readyN', { n: p.ready })}</span></p></> : <p class="ft soft">{t('soonShort')}</p>}</a>;
}
export function resources(cid, l) { const m = meta(cid, l); if (!m) return []; const r = []; if (m.s.length) r.push('read'); if (m.m.length) r.push('explore'); if (m.w) r.push('watch'); if (m.c) r.push('revise'); if (m.q) r.push('practise'); if (m.q >= 10) r.push('test'); return r; }
export function ChapterRow({ c }) {
  const l = lang(), m = meta(c.id, l), on = ready(c.id, l), other = ready(c.id, l === 'hi' ? 'en' : 'hi'), p = on ? chapterProgress(c.id, l) : null, own = titleOf(c, l), single = oneLang(c);
  const body = <><span class="no">{c.no}</span><span class="tx"><b lang={own ? (single || l) : l === 'hi' ? 'en' : 'hi'}>{anyTitle(c, l)}</b>{!own ? <small class="miss">{t('titleMissing')}</small> : null}{on && m.line ? <span>{m.line}</span> : null}{on ? <span class="res">{resources(c.id, l).map((r) => <i key={r} title={t('m_' + r)}><Icon n={{ read: 'read', explore: 'explore', watch: 'watch', revise: 'cards', practise: 'pencil', test: 'test' }[r]} s={17} /></i>)}<em>{t('questionsN', { n: m.q })}</em></span> : <span class="soft">{other && !single ? t('otherLangReady') : t('soon')}</span>}</span>
    {on ? <span class="pr"><Line f={p.f} label={anyTitle(c, l)} /><b>{Math.round(p.f * 100)}%</b></span> : null}</>;
  return on || other ? <a class="chrow" href={'#' + chPath(c.id)}>{body}</a> : <div class="chrow off" aria-disabled="true">{body}</div>;
}
export const chapterName = (cid) => { const c = chapter(cid); return c ? anyTitle(c) : cid; };
export const chapterFull = (cid) => { const c = chapter(cid); return c ? pick(SUBJECTS[c.sub].t) + ', ' + t('chapterN', { n: c.no }) : cid; };
