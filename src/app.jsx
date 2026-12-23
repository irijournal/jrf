/* Address to page */
import { useEffect, useErrorBoundary, useState } from 'preact/hooks';
import { Shell } from './ui/shell.jsx';
import { Empty, Go, t, useStore, Wait, useLoad } from './ui/kit.jsx';
import { parse } from './lib/router.js';
import { D, U } from './lib/store.js';
import { curClass, chapter, anyTitle, SUBJECTS } from './lib/content.js';
import { settle } from './lib/exam.js';
import { BRAND } from './brand.js';
import { lang, pick } from './lib/i18n.js';
import { Home } from './views/home.jsx';
import { ClassPage, SubjectPage, ChapterPage } from './views/course.jsx';
import { ReadPage, WatchPage, RevisePage } from './views/learn.jsx';
import { ExplorePage, ExploreAll } from './explore/index.jsx';
import { PractisePage, PracticeHome, DailyPage, MistakesPage } from './views/practice.jsx';
import { TestsPage, StartPage, ExamPage, Gate } from './views/tests.jsx';
import { ResultPage, AttemptsPage, ProgressPage } from './views/result.jsx';
import { SignInPage, RegisterPage, SavedPage, PlannerPage, SearchPage, SettingsPage, InfoPage } from './views/account.jsx';
import { ADMIN } from './content/gen.js';

function AdminGate({ route }) { const r = useLoad(() => ADMIN(), []); if (r.wait) return <Wait />; const A = r.d.AdminPage; return <A route={route} />; }
/* A fault on one page must not take the menu and the other pages with it */
function Safe({ children }) { const [e, retry] = useErrorBoundary((x) => console.error(x)); return e ? <Empty h={t('failTitle')} act={<><Go to="home">{t('navHome')}</Go><button type="button" class="btn line" onClick={retry}>{t('tryAgain')}</button></>}>{t('failText')}</Empty> : children; }
const TestOf = ({ route }) => <StartPage route={{ ...route, arg: 'ch-' + route.cid }} />;
const PAGES = { home: Home, class: ClassPage, subject: SubjectPage, chapter: ChapterPage, read: ReadPage, watch: WatchPage, revise: RevisePage, practise: PractisePage, test: TestOf, practice: PracticeHome, daily: DailyPage, mistakes: MistakesPage, tests: TestsPage, start: StartPage, exam: ExamPage, result: ResultPage, attempts: AttemptsPage, progress: ProgressPage, signin: SignInPage, register: RegisterPage, saved: SavedPage, planner: PlannerPage, search: SearchPage, prefs: SettingsPage, about: InfoPage, help: InfoPage, contact: InfoPage, privacy: InfoPage, terms: InfoPage, admin: AdminGate };
const NAMES = { explore: 'navExplore', practice: 'navPractice', tests: 'navTests', progress: 'navProgress', mistakes: 'misTitle', saved: 'saved', planner: 'planner', search: 'search', prefs: 'prefs', signin: 'signIn', register: 'register', about: 'about', help: 'help', contact: 'contact', privacy: 'privacy', terms: 'terms', admin: 'admin', exam: 'navTests', start: 'navTests', result: 'result', attempts: 'attemptsTitle', daily: 'dailyTitle' };

export function App() {
  useStore(); const [route, set] = useState(() => parse(location.hash));
  useEffect(() => { const f = () => { set(parse(location.hash)); window.scrollTo(0, 0); const m = document.getElementById('main'); if (m && document.activeElement && document.activeElement !== document.body) m.focus({ preventScroll: true }); }; window.addEventListener('hashchange', f); if (parse(location.hash).path !== route.path) f(); settle(); return () => window.removeEventListener('hashchange', f); }, []);
  const c = route.cid && chapter(route.cid), name = c ? anyTitle(c) : route.page === 'class' ? t('classN', { n: route.cls }) : route.page === 'subject' && SUBJECTS[route.sub] ? pick(SUBJECTS[route.sub].t) : NAMES[route.page] ? t(NAMES[route.page]) : '';
  useEffect(() => { document.title = (name ? name + ' | ' : '') + pick(BRAND.name); document.documentElement.lang = lang(); const h = document.documentElement; if (D.theme) h.dataset.theme = D.theme; else delete h.dataset.theme; h.dataset.size = D.size || 0; h.dataset.still = D.motion ? '' : '1'; });
  let V = route.page === 'explore' ? (route.chapter ? ExplorePage : ExploreAll) : PAGES[route.page], now = curClass(), body;
  if (!V) body = <Empty h={t('notFound')} act={<Go to="home">{t('navHome')}</Go>}>{t('notFoundText')}</Empty>;
  /* Another class opens only by a decision of the student */
  else if (route.cls && now && route.cls !== now) body = <Gate cls={route.cls} />;
  else { if (route.cls && !now) U.cls = route.cls; body = <V key={route.page + (route.cid || route.sub || '') + (['start', 'result', 'practice', 'admin'].includes(route.page) ? route.arg : '')} route={route} />; }
  body = <Safe key={route.path}>{body}</Safe>;
  return route.page === 'exam' ? <div class="app solo"><main id="main" tabIndex={-1}>{body}</main></div> : <Shell route={route}>{body}</Shell>;
}
