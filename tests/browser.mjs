// Runs the platform in Chromium and checks the things a reader would lose sleep over: earlier progress is carried over,
// a paper can be started, left and resumed, imports and backups work, every screen opens, and the site works offline.
//   node tests/browser.mjs            all checks
//   node tests/browser.mjs mock|pyq…  only the checks whose name matches
import { createRequire } from 'node:module';
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rich } from './fixtures/rich-record.mjs';
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || '/opt/node22/lib/node_modules/x.js')('playwright');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), only = process.argv[2] ? new RegExp(process.argv[2]) : null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let p = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html'); if (!existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(readFileSync(p)); });
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const url = `http://127.0.0.1:${server.address().port}/`, browser = await chromium.launch();
const earlier = JSON.parse(readFileSync(join(root, 'tests/fixtures/earlier-record.json'), 'utf8'));
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, desk = { viewport: { width: 1280, height: 860 } };
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: expected ${JSON.stringify(b)}, found ${JSON.stringify(a)}`); };
const ok = (v, what) => { if (!v) throw new Error(what); };

/* opens a page; `store` fills the browser storage once, before the first script runs */
async function open(o) {
  o = Object.assign({ view: desk, path: '', hash: 'today', store: null, sw: 'block' }, o);
  const ctx = await browser.newContext({ ...o.view, serviceWorkers: o.sw, acceptDownloads: true });
  if (o.store) await ctx.addInitScript((s) => { if (!localStorage.getItem('test-filled')) { for (const k in s) localStorage.setItem(k, s[k]); localStorage.setItem('test-filled', '1'); } }, o.store);
  const page = await ctx.newPage(); page.faults = [];
  page.on('pageerror', (e) => page.faults.push(e.message)); await page.route((u) => /^http/.test(u.protocol) && !['127.0.0.1', 'localhost'].includes(u.hostname), (r) => r.abort());
  await page.goto((o.file ? pathToFileURL(join(root, o.file)).href : url + o.path) + '#' + o.hash); await page.waitForSelector(o.wait || 'main h1, .login-card', { state: 'attached' }); return page;
}
const go = async (p, h) => { await p.evaluate(async (h) => { window.JRF.UI.go(h); await new Promise((r) => setTimeout(r, 30)); const n = h.split('-')[0], r = JRF.ROUTES[JRF.ALIAS[n] || n]; await JRF.need(r ? r.need : []); }, h); await p.waitForFunction(() => { const m = document.querySelector('main'); return m && !m.querySelector('.loading') && m.innerText.trim().length > 20; }); await p.waitForTimeout(80); };
const clean = (p) => eq(p.faults, [], 'errors in the page');
const signed = { 'jrf-accounts-v1': JSON.stringify({ active: 'main', remember: true, list: [{ id: 'main', name: 'Reader One', pin: '', created: '2026-12-01', color: '#2F62A8' }] }) };

const checks = {
  async 'two windows of one browser keep the work of both'() {
    const a = await open({ store: { ...signed, 'ctrl-jrf-v1': JSON.stringify(rich({ days: 4, perDay: 5 })) } }), b = await a.context().newPage(); b.faults = []; b.on('pageerror', (e) => b.faults.push(e.message)); await b.goto(url + '#today'); await b.waitForSelector('main h1'); const start = await a.evaluate(() => { const S = JRF.S(); return { xp: S.xp, att: S.att.length, note: S.notes['h1-src'] }; }), stored = () => a.evaluate(() => JSON.parse(localStorage.getItem('ctrl-jrf-v1')));
    await b.evaluate(() => { const S = JRF.S(); S.notes['h9-gan'] = 'From the second window'; S.notes['h1-src'] += '\nSecond window'; S.xp += 10; S.att.push(['h|h9-gan|1', 20700, 1, 0, 9, 0, 0, 'p', 'H9', 0, '', 1]); S.marks.fav['h|h9-gan|1'] = '2026-12-29'; delete S.notes['h2-ind']; JRF.dayLog('2026-11-02').q += 3; JRF.save(true); });
    await a.evaluate(() => { const S = JRF.S(); S.notes['h8-urb'] = 'From the first window'; S.xp += 5; S.att.push(['h|h8-urb|1', 20700, 0, 0, 9, 0, 0, 'p', 'H8', 0, '', 1]); JRF.dayLog('2026-11-02').q += 2; S.prefs.size = 19; JRF.save(true); });
    let r = await stored(); eq([r.notes['h9-gan'], r.notes['h8-urb'], r.notes['h2-ind'], r.xp, r.att.length, r.prefs.size, r.marks.fav['h|h9-gan|1'], r.log['2026-11-02'].q], ['From the second window', 'From the first window', undefined, start.xp + 15, start.att + 2, 19, '2026-12-29', 10], 'the record after both windows have saved');
    await b.evaluate(() => { JRF.S().notes['h1-src'] = 'Rewritten in the second'; JRF.save(true); }); await a.evaluate(() => { JRF.S().notes['h1-src'] = 'Rewritten in the first'; JRF.save(true); });
    /* the browser passes on what a window stores with a short delay; when both store at the same moment, the one that was replaced stores its part again */
    for (let i = 0; i < 40; i++) { r = await stored(); if (/in the first/.test(r.notes['h1-src']) && /in the second|Second window/.test(r.notes['h1-src'])) break; await a.waitForTimeout(50); } ok(/in the first/.test(r.notes['h1-src']) && /in the second|Second window/.test(r.notes['h1-src']), 'two versions of a note: ' + r.notes['h1-src']);
    await a.waitForTimeout(300); await b.evaluate(() => { window.dispatchEvent(new Event('focus')); }); const sorted = (o) => Object.entries(o).sort(); eq(sorted(await b.evaluate(() => JRF.S().notes)), sorted(r.notes), 'the other window after returning to it'); await b.evaluate(() => JRF.save(true)); eq(sorted((await stored()).notes), sorted(r.notes), 'and after it has saved again');
    await b.evaluate(() => { JRF.accounts.forget('main'); }); await a.evaluate(() => { JRF.S().xp += 1; JRF.save(true); }).catch(() => {}); await b.waitForTimeout(300); eq(await b.evaluate(() => localStorage.getItem('ctrl-jrf-v1')), null, 'a record removed in one window stays removed'); await a.context().close();
  },
  async 'earlier progress is carried over to the new name'() {
    const p = await open({ store: earlier }), old = JSON.parse(earlier['jrf-sadhana-v1']);
    const now = await p.evaluate(() => { const S = JRF.S(); return { q: S.q, topics: Object.keys(S.topics), cards: Object.keys(S.cards).length, notes: S.notes, mocks: S.mocks.length, skin: S.prefs.skin, name: S.profile.name, xp: S.xp, badges: Object.keys(S.badges), left: localStorage.getItem('jrf-sadhana-v1'), here: !!localStorage.getItem('ctrl-jrf-v1') }; });
    eq(Object.keys(now.q).sort(), Object.keys(old.q).sort(), 'answered questions'); for (const id in old.q) eq(now.q[id].slice(0, 5), old.q[id].slice(0, 5), 'record of ' + id);
    eq(now.topics.sort(), Object.keys(old.topics).sort(), 'studied topics'); eq(now.cards, Object.keys(old.cards).length, 'flashcards'); eq(now.notes, old.notes, 'notes'); eq(now.mocks, 1, 'mock papers'); eq(now.skin, 'sepia', 'theme'); eq(now.name, 'Reader One', 'name'); eq(now.xp, old.xp, 'points'); ok(Object.keys(old.badges).every((b) => now.badges.includes(b)), 'milestones'); eq(now.left, null, 'earlier key'); ok(now.here, 'new key is missing');
    for (const h of ['today', 'analytics', 'mock', 'revise', 'badges', 'errors', 'learn-h1-src', 'account']) await go(p, h); clean(p);
  },
  async 'a backup made by the earlier version can be restored'() {
    const p = await open({ store: signed }); const r = await p.evaluate((t) => { JRF.importData(t); return { n: Object.keys(JRF.S().q).length, m: JRF.S().mocks.length }; }, earlier['jrf-sadhana-v1']);
    eq(r, { n: Object.keys(JSON.parse(earlier['jrf-sadhana-v1']).q).length, m: 1 }, 'restored record'); clean(p);
  },
  async 'a new backup restores the same record'() {
    const p = await open({ store: earlier, hash: 'account' }), d = p.waitForEvent('download'); await p.click('text=Download a backup'); const file = await (await d).path(), text = readFileSync(file, 'utf8');
    const q = await open({ store: signed }); const same = await q.evaluate((t) => { JRF.importData(t); const a = JSON.parse(t), b = JRF.S(); return ['q', 'topics', 'cards', 'notes', 'mocks', 'log'].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])); }, text); eq(same, [], 'fields that differ after restoring'); clean(p); clean(q);
  },
  async 'a new reader can begin'() {
    const p = await open({ wait: '.login-card' }); await p.fill('#begin input', 'Reader Two'); await p.click('#begin button[type=submit]'); await p.waitForSelector('main h1', { state: 'attached' }); eq(await p.evaluate(() => JRF.accounts.active().name), 'Reader Two', 'account'); clean(p);
  },
  async 'a mock paper can be started, left, resumed and submitted'() {
    const p = await open({ store: earlier, hash: 'mock' }); await p.click('text=Paper 1 mock, General >> xpath=ancestor::section >> button'); await p.waitForSelector('.exam-grid');
    for (let i = 0; i < 12; i++) { await p.keyboard.press(String(1 + (i % 4))); await p.keyboard.press('ArrowRight'); } await p.waitForTimeout(400);
    await p.reload(); await p.waitForSelector('main h1', { state: 'attached' }); await go(p, 'mock'); await p.click('text=Continue the paper'); await p.waitForSelector('.exam-grid');
    eq(await p.evaluate(() => Object.keys(JRF.session.ans).filter((k) => JRF.session.ans[k] != null).length), 12, 'answers kept'); await p.click('.exam-side >> text=Submit the paper'); await p.click('.modal >> text=Submit the paper >> nth=1'); await p.waitForTimeout(400);
    const m = await p.evaluate(() => JRF.S().mocks.slice(-1)[0]); eq([m.total, m.tried], [50, 12], 'marks'); eq(m.score, await p.evaluate(() => { const S = JRF.S(); return S.att.slice(-12).filter((a) => a[2]).length; }), 'score'); clean(p);
  },
  async 'previous papers can be imported and practised'() {
    const p = await open({ store: earlier, hash: 'pyq' });
    await p.fill('#pyq-input', '# Sample Paper A\n1. The capital of the Rashtrakutas was:\n(1) Badami\n(2) Manyakheta\n(3) Kalyani\n(4) Vengi\nAnswer: 2\n2. Who wrote Rajatarangini?\n(1) Bana\n(2) Kalhana\n(3) Bilhana\n(4) Harisena\nAnswer: 2\n# Sample Paper B\n1. Rajatarangini was written by whom?\n(1) Kalhana\n(2) Bana\n(3) Jonaraja\n(4) Srivara\nAnswer: 1\n');
    await p.click('button:has-text("Import the questions")'); await p.waitForSelector('h2:has-text("What recurs")'); eq(await p.evaluate(() => JRF.S().pyq.map((x) => [x.y, x.a])), [['Sample Paper A', 1], ['Sample Paper A', 1], ['Sample Paper B', 0]], 'imported questions'); await p.click('text=Practise 3 questions'); await p.waitForSelector('.opt'); await p.keyboard.press('1'); await p.keyboard.press('c'); await p.waitForSelector('.explain'); clean(p);
  },
  async 'a past paper can be sat, left, resumed and submitted'() {
    const p = await open({ store: earlier, hash: 'papers' }), id = await p.evaluate(() => JRF.PAPERS.find((m) => m.ex === 'net' && m.p === 2).id); await go(p, 'paper-' + id); await p.click('text=Sit the examination'); await p.waitForSelector('.exam-grid');
    const [n, keyed] = await p.evaluate(() => [JRF.session.ids.length, JRF.session.ids.filter((q) => JRF.G.get(q).a != null).length]); ok(n >= 90 && keyed >= 90, 'the paper has only ' + n + ' questions, ' + keyed + ' with an answer');    // a question without a key is not marked
    for (let i = 0; i < 8; i++) { await p.locator('.opt').nth(await p.evaluate((i) => { const a = JRF.G.get(JRF.session.ids[i]).a; return i % 4 === 3 ? (a + 1) % 4 : a; }, i)).click(); await p.click('text=Save and next'); }
    await go(p, 'today'); await p.reload(); await p.waitForSelector('main h1', { state: 'attached' }); await go(p, 'papers'); await p.click('text=Continue the paper'); await p.waitForSelector('.exam-grid'); eq(await p.evaluate(() => JRF.session.ans.filter((a) => a != null).length), 8, 'answers kept');
    await p.click('.exam-side >> text=Submit the paper'); await p.click('.modal >> text=Submit the paper >> nth=1'); await p.waitForTimeout(400);
    const m = await p.evaluate(() => JRF.S().mocks.slice(-1)[0]); eq([m.paper, m.score, m.marks, m.max], [id, 6, 12, 2 * keyed], 'marks'); eq(await p.evaluate(() => Object.keys(JRF.S().err).filter((k) => k.indexOf('v|') === 0).length), 2, 'errors kept');
    await p.reload(); await p.waitForSelector('main h1', { state: 'attached' }); await go(p, 'errors'); await go(p, 'reports'); await go(p, 'paper-' + id); ok(/12 of/.test(await p.evaluate(() => document.querySelector('main table').innerText)), 'the attempt is not listed'); clean(p);
  },
  async 'the single page holds every past paper'() {
    const p = await open({ store: earlier, file: 'dist/index.html', hash: 'papers' }), bad = await p.evaluate(async () => { const out = []; for (const m of JRF.PAPERS) { await JRF.papers.load(m.id); for (const id of JRF.papers.ids(m.id)) { const q = JRF.G.get(id); if (!q || q.o.length !== 4 || (q.a != null && !JRF.why(q))) out.push(id); } } return out; }); eq(bad, [], 'questions that cannot be shown'); clean(p);
  },
  async 'studying a topic schedules its revision'() {
    const p = await open({ store: earlier }); const r = await p.evaluate(async () => { await JRF.markLearned('h2-mau'); const S = JRF.S(), t = S.topics['h2-mau']; const first = t.next, D = JRF.date; const gaps = []; for (let i = 0; i < 5; i++) { const a = D.num(t.next); JRF.reviseTopic('h2-mau', 2); gaps.push(S.topics['h2-mau'].next); } return { gap: D.diff(D.today(), first), cards: Object.keys(S.cards).filter((c) => c.indexOf('c|h2-mau|') === 0).length, last: D.diff(D.today(), gaps[4]) }; });
    eq(r.gap, 1, 'first review'); ok(r.cards > 5, 'cards were not added'); ok(r.last >= 30, 'later reviews are not further apart: ' + r.last); clean(p);
  },
  async 'a wrong answer enters the error notebook and an exact answer explains itself'() {
    const p = await open({ store: earlier, hash: 'practice' }); const n = await p.evaluate(() => Object.keys(JRF.S().err).length);
    await p.evaluate(() => { const id = JRF.G.bank().map((x) => x[0]).find((id) => { const q = JRF.G.get(id); return q && q.k === 'mcq' && id.indexOf('h|') === 0 && JRF.why(q).ex; }); JRF.startQuiz({ ids: [id], title: 'One question' }); }); await p.waitForSelector('.opt');
    const right = await p.evaluate(() => JRF.G.get(JRF.session.ids[0]).a); await p.keyboard.press(String(((right + 1) % 4) + 1)); await p.keyboard.press('c'); await p.waitForSelector('.explain'); eq(await p.evaluate(() => Object.keys(JRF.S().err).length), n + 1, 'entries'); clean(p);
  },
  async 'booklets carry the name, the edition and page numbers when printed'() {
    const p = await open({ store: earlier, hash: 'exports-topic-h4-ds1' }); await p.emulateMedia({ media: 'print' }); const t = await p.evaluate(() => document.body.innerText), pdf = await p.pdf({ format: 'A4' }); ok(/ctrl \+ JRF/.test(t) && t.includes(await p.evaluate(() => JRF.BRAND.edition)), 'the heading of the booklet is missing'); ok(pdf.length > 20000, 'the PDF is empty'); eq(await p.evaluate(() => getComputedStyle(document.querySelector('.rail')).display), 'none', 'navigation in print'); clean(p);
  },
  async 'where printing is not allowed, the booklet is saved as a page that prints itself'() {
    const p = await open({ file: 'dist/index.html', store: earlier, hash: 'today' }); await p.evaluate(() => { window.saved = []; window.claude = { use: (n) => Promise.resolve(n === 'downloads' ? { save: (f) => { window.saved.push(f); return Promise.resolve(); } } : null) }; }); await go(p, 'exports-topic-h4-ds1'); await p.click('text=Print or save as PDF'); await p.waitForFunction(() => window.saved.length);
    const f = await p.evaluate(() => window.saved[0]); ok(/\.html$/.test(f.filename) && /Tarain/.test(f.data) && /print\(\)/.test(f.data) && !/<button/.test(f.data), 'the saved page is incomplete'); clean(p);
  },
  async 'the phone layout has working navigation and no sideways scrolling'() {
    const p = await open({ store: earlier, view: phone }); for (const l of ['Study', 'Practice', 'Library', 'Stats', 'Home']) { await p.tap(`.bottom-nav >> text=${l}`); await p.waitForTimeout(250); ok(await p.evaluate((w) => document.documentElement.scrollWidth <= w + 1, phone.viewport.width), 'sideways scrolling on ' + l); }
    await p.tap('.menu-btn'); await p.waitForSelector('.rail-drawer'); await p.tap('.rail-drawer >> text=Settings'); await p.waitForSelector('text=Appearance'); clean(p);
  },
  async 'the single file works without a server'() {
    const p = await open({ file: 'dist/index.html', store: signed }); for (const h of ['practice', 'lab', 'maps', 'library', 'mastery', 'exports', 'about']) await go(p, h); clean(p);
  },
  async 'the site works offline after sections have been saved'() {
    const p = await open({ store: signed, sw: 'allow' }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 8000 }); await p.evaluate(() => JRF.offline.save(JRF.offline.app())); await p.context().setOffline(true); await p.reload(); await p.waitForSelector('main h1', { state: 'attached' });
    for (const h of ['practice', 'maps', 'library', 'learn-h1-src']) await go(p, h); ok(!/did not load/.test(await p.evaluate(() => document.querySelector('main').innerText)), 'a saved section did not open'); clean(p);
  }
};

/* every screen, shared between a few pages */
const routes = `today study syllabus unit-H4 unit-P2 learn-h4-ds1 learn-w1-fr learn-p1-res plan revise cards videos diagrams glossary diagnostic practice pyq mock errors collections lab research library source-thapar-early studio studio-matrix studio-concepts studio-sources studio-source-edict13 debate-feudalism histo histo-ranke maps timeline dynasties dyn-gupta graph books analytics mastery insights reports exports exports-notes-H1 exports-errors exports-bibliography badges tweaks account calendar help exam search about methodology editorial privacy terms corrections changelog contact resources digest desk welcome lab-chronology lab-elimination lab-evidence lab-comparison lab-teach lab-conceptmap lab-board lab-classroom lab-design lab-variables lab-passage lab-steps lab-venn lab-argument lab-data lab-process lab-binary more paper1 mistakes home nosuchroute`.split(' ');
for (const [name, view] of [['desktop', desk], ['phone', phone]]) checks[`every screen opens on a ${name}`] = async () => {
  const todo = routes.slice(), bad = [];
  await Promise.all([0, 1, 2].map(async () => { const p = await open({ store: earlier, view }); for (let r; (r = todo.shift());) { p.faults = []; await go(p, r); const f = await p.evaluate((wide) => { const t = document.body.innerText, o = []; if (/could not be displayed|did not load/.test(t)) o.push('fault'); if (/[\u2013\u2014\u2192]/.test(t)) o.push('prohibited punctuation'); if (/undefined|NaN|\[object /.test(t)) o.push('raw value'); if (/sadhana/i.test(t)) o.push('earlier name'); if (document.documentElement.scrollWidth > wide + 1) o.push('sideways scrolling'); if (document.querySelectorAll('main h1').length !== 1) o.push('heading'); [...document.querySelectorAll('main button, main a[href], main input, main select, main textarea')].forEach((e) => { const n = (e.getAttribute('aria-label') || e.textContent || e.title || e.placeholder || (e.labels && e.labels[0] && e.labels[0].textContent) || (e.closest('label') || {}).textContent || (e.querySelector && e.querySelector('title') || {}).textContent || '').trim(); if (!n && e.type !== 'hidden' && e.getClientRects().length) o.push('control without a name: ' + e.outerHTML.slice(0, 80)); }); return [...new Set(o)]; }, view.viewport.width); [...new Set(p.faults.concat(f))].forEach((x) => bad.push(r + ': ' + x)); } }));
  eq(bad, [], 'screens with findings');
};

/* each screen as the first one opened, which shows whether its list of bundles is complete */
checks['every screen opens on its own'] = async () => {
  const todo = routes.slice(), bad = [], ctx = await browser.newContext({ ...desk, serviceWorkers: 'block' }); await ctx.addInitScript((s) => { if (!localStorage.getItem('test-filled')) { for (const k in s) localStorage.setItem(k, s[k]); localStorage.setItem('test-filled', '1'); } }, earlier); await ctx.route((u) => /^http/.test(u.protocol) && u.hostname !== '127.0.0.1', (r) => r.abort());
  await Promise.all([0, 1, 2, 3].map(async () => { for (let r; (r = todo.shift());) { const p = await ctx.newPage(), f = []; p.on('pageerror', (e) => f.push(e.message)); await p.goto(url + '#' + r); await p.waitForSelector('main h1', { state: 'attached', timeout: 8000 }).catch(() => f.push('nothing was shown')); await p.waitForTimeout(150); const t = await p.evaluate(() => document.body.innerText); if (/could not be displayed|did not load/.test(t)) f.push((t.match(/technical message was: (.*)/) || ['', 'did not load'])[1]); f.forEach((x) => bad.push(r + ': ' + x)); await p.close(); } })); await ctx.close();
  eq(bad, [], 'screens with findings');
};

const names = Object.keys(checks).filter((n) => !only || only.test(n)), t0 = Date.now(); let failed = 0, next = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (next < names.length) { const n = names[next++], t = Date.now(); try { await checks[n](); console.log(`pass  ${n} (${((Date.now() - t) / 1000).toFixed(1)} s)`); } catch (e) { failed++; console.log(`FAIL  ${n}\n      ${String(e.message).split('\n').slice(0, 6).join('\n      ').slice(0, 1500)}`); } } }));
console.log(`${names.length - failed} of ${names.length} checks passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`); await browser.close(); server.close(); process.exit(failed ? 1 : 0);
