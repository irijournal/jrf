/* Frame around every page: main sections, class, language, account */
import { useEffect, useState } from 'preact/hooks';
import { BRAND } from '../brand.js';
import { Icon, IBtn, Btn, Dialog, Toasts, t, lang, pick, cls, useStore, Choice } from './kit.jsx';
import { setLang } from '../lib/i18n.js';
import { U, account, saveUser, saveDevice, signOut, live, storageFull } from '../lib/store.js';
import { CLASSES, STREAMS, curClass } from '../lib/content.js';
import { clock } from '../lib/util.js';
import { go } from '../lib/router.js';

export function LangSwitch({ small }) {
  return <div class={cls('langs', small && 'sm')} role="group" aria-label={t('langLabel')}>
    <button type="button" lang="hi" aria-pressed={lang() === 'hi'} onClick={() => setLang('hi')}>हिंदी</button>
    <button type="button" lang="en" aria-pressed={lang() === 'en'} onClick={() => setLang('en')}>English</button>
  </div>;
}
export const nav = () => { const c = curClass(); return [
  ['home', 'home', t('navHome')], [c ? 'c' + c : 'home', 'books', t('navSubjects'), 'subjects', t('navSubjectsS')], ['explore', 'explore', t('navExplore')], ['practice', 'pencil', t('navPractice')], ['tests', 'test', t('navTests'), 'tests', t('navTestsS')], ['progress', 'chart', t('navProgress'), 'progress', t('navProgressS')]
]; };
const section = (r) => ({ class: 'subjects', subject: 'subjects', chapter: 'subjects', read: 'subjects', watch: 'subjects', revise: 'subjects', practise: 'subjects', test: 'subjects', mistakes: 'practice', daily: 'practice', attempts: 'progress', result: 'progress', start: 'tests', exam: 'tests', planner: 'progress' }[r.page] || (r.page === 'explore' ? (r.chapter ? 'subjects' : 'explore') : r.page));

/* Choosing another class is always a decision of the student */
export function ClassDialog({ on }) {
  const now = curClass(), [c, setC] = useState(now), [s, setS] = useState((U.stream || {})[now] || 'hum');
  const save = () => { const a = account(); U.cls = c; if (c > 10) U.stream = { ...(U.stream || {}), [c]: s }; if (a) { if (a.cls !== c) a.subs = null; a.cls = c; a.stream = c > 10 ? s : ''; saveDevice(); } saveUser(); on(); go('c' + c); };
  return <Dialog title={t('classChange')} on={on} foot={<><Btn c="line" onClick={on}>{t('cancel')}</Btn><Btn disabled={!c} onClick={save}>{t('classOpen', { c })}</Btn></>}>
    <p class="soft">{t('classChangeWhy')}</p>
    <Choice name="cls" label={t('class')} v={c} on={setC} items={CLASSES.map((x) => [x, t('classN', { n: x })])} />
    {c > 10 ? <Choice name="stream" label={t('stream')} v={s} on={setS} items={Object.keys(STREAMS).map((k) => [k, pick(STREAMS[k].t)])} /> : null}
  </Dialog>;
}
function ExamBand() {
  const [, tick] = useState(0); useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(id); }, []);
  const a = live(); if (!a || a.done) return null; const left = (a.endsAt - Date.now()) / 1000;
  return <div class="band" role="status"><Icon n="clock" s={18} /><span>{left > 0 ? t('examRunning', { t: clock(left) }) : t('examOver')}</span><a href="#exam">{left > 0 ? t('examBack') : t('examSee')}</a></div>;
}
export function Shell({ route, children }) {
  useStore(); const [menu, setMenu] = useState(false), [pickC, setPick] = useState(false), sec = section(route), a = account(), c = curClass();
  useEffect(() => setMenu(false), [route.path]);
  const items = nav();
  const link = (i, bottom) => { const key = i[3] || i[0], on = key === sec; return <a key={key} href={'#' + i[0]} class={on ? 'on' : ''} aria-current={on ? 'page' : null}><Icon n={i[1]} s={bottom ? 22 : 21} /><span>{bottom && i[4] ? i[4] : i[2]}</span></a>; };
  const side = <><a class="brand" href="#home" lang={lang()}>{pick(BRAND.name)}</a>
    {c ? <button type="button" class="cls" onClick={() => setPick(true)}><b>{t('classN', { n: c })}</b>{c > 10 ? <span>{pick(STREAMS[(U.stream || {})[c] || (a && a.stream) || 'hum'].t)}</span> : null}<small>{t('change')}</small></button> : null}
    <nav class="main" aria-label={t('navMain')}>{items.map((i) => link(i))}</nav>
    <nav class="more" aria-label={t('navMore')}>
      <a href="#saved"><Icon n="bookmark" s={18} /><span>{t('saved')}</span></a><a href="#planner"><Icon n="cal" s={18} /><span>{t('planner')}</span></a><a href="#prefs"><Icon n="gear" s={18} /><span>{t('prefs')}</span></a><a href="#help"><Icon n="help" s={18} /><span>{t('help')}</span></a>
    </nav></>;
  return <div class="app">
    <a class="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>{t('skip')}</a>
    <aside class={cls('side', menu && 'open')}>{side}</aside>{menu ? <div class="shade" onClick={() => setMenu(false)} /> : null}
    <div class="body">
      <div class="bar"><IBtn icon="menu" label={t('menu')} c="burger" aria-expanded={menu} onClick={() => setMenu(!menu)} /><a class="brand" href="#home">{pick(BRAND.name)}</a><span class="grow" />
        <a class="ib" href="#search" aria-label={t('search')} title={t('search')}><Icon n="search" /></a><LangSwitch />
        {a ? <a class="who" href="#prefs" title={a.name} aria-label={a.name}><Icon n="user" s={18} /><span>{a.name}</span></a> : <a class="who" href="#signin" aria-label={t('signIn')}><Icon n="user" s={18} /><span>{t('signIn')}</span></a>}
      </div>
      {route.page !== 'exam' ? <ExamBand /> : null}
      {storageFull() ? <div class="band red" role="alert"><Icon n="flag" s={18} /><span>{t('storageFull')}</span></div> : null}
      <main id="main" tabIndex={-1}>{children}</main>
      <footer class="foot"><p>{t('footNote')}</p><nav aria-label={t('footNav')}><a href="#about">{t('about')}</a><a href="#contact">{t('contact')}</a><a href="#privacy">{t('privacy')}</a><a href="#terms">{t('terms')}</a><a href="#admin">{t('admin')}</a>{a ? <button type="button" class="lnk" onClick={() => { signOut(); go('home'); }}>{t('signOut')}</button> : null}</nav></footer>
    </div>
    <nav class="bottom" aria-label={t('navMain')}>{items.map((i) => link(i, true))}</nav>
    {pickC ? <ClassDialog on={() => setPick(false)} /> : null}<Toasts />
  </div>;
}
