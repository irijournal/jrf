// Follows readers through their accounts with real browsers, the real migrations and the real authentication server:
// registration, moving a record, two devices, work without a connection, lost passwords, backups, students.
//   JRF_STAND=/path node tests/cloud/journeys.mjs            all journeys
//   JRF_STAND=/path node tests/cloud/journeys.mjs 'phone'    only those whose name matches
//   SHOTS=/path keeps pictures of the screens, SKIN=dark takes them in that theme, KEEP=1 uses the database as it is
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { AsyncLocalStorage } from 'node:async_hooks';
import { start } from './stand.mjs';
import { rich } from '../fixtures/rich-record.mjs';
import { simple } from './simple.mjs';
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || '/opt/node22/lib/node_modules/x.js')('playwright');
const only = process.argv[2] ? new RegExp(process.argv[2]) : null, SHOTS = process.env.SHOTS || '', PASS = 'a long password';
const S = await start({ keep: !!process.env.KEEP }), browser = await chromium.launch(); if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}: expected ${JSON.stringify(b)}, found ${JSON.stringify(a)}`); };
const ok = (v, what) => { if (!v) throw new Error(what); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const registry = (name) => JSON.stringify({ active: 'main', remember: true, list: [{ id: 'main', name, pin: '', created: '2026-12-01', color: '#2F62A8' }] });
const holding = (name, record) => ({ 'jrf-accounts-v1': registry(name), 'ctrl-jrf-v1': JSON.stringify(record) });

/* ---------- people and their devices ---------- */
const lane = new AsyncLocalStorage();              // the browsers opened by one journey
async function device({ phone, store, hash = '', sw = 'block', name = '', table = '' } = {}) {
  const opened = lane.getStore();
  const ctx = await browser.newContext({ ...(phone ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 860 } }), serviceWorkers: sw, acceptDownloads: true, deviceScaleFactor: 1 }); ctx.setDefaultTimeout(12000); opened.push(ctx);
  await ctx.addInitScript(([url, key, table]) => { window.JRF_CLOUD = { url, key, table }; }, [S.api, S.key, table]);
  if (store) await ctx.addInitScript((s) => { if (location.port === '54340' && !localStorage.getItem('test-filled')) { for (const k in s) localStorage.setItem(k, s[k]); localStorage.setItem('test-filled', '1'); } }, store);
  const p = await ctx.newPage(); p.faults = []; p.on('pageerror', (e) => p.faults.push((name ? name + ': ' : '') + e.message)); p.on('console', (m) => { if (process.env.TALK) console.log('   ', name, m.text()); });
  await p.goto(S.site + hash); return p;
}
/* An open account whose address is confirmed. Registration through the screens has its own journey. */
async function person(name, mail) {
  const send = (path, data, t = S.key) => fetch(S.api + path, { method: 'POST', headers: { apikey: S.key, authorization: 'Bearer ' + t, 'content-type': 'application/json' }, body: JSON.stringify(data) }).then(async (r) => { const o = await r.json(); ok(r.ok, `the account of ${name} was not made: ${r.status} ${JSON.stringify(o)}`); return o; });
  await send('/auth/v1/signup', { email: mail, password: PASS, data: { display_name: name } }); await S.db('update auth.users set email_confirmed_at = now() where email = $1', [mail]);
  const t = (await send('/auth/v1/token?grant_type=password', { email: mail, password: PASS })), u = t.user.id; await send('/rest/v1/rpc/open_session', { p_device: crypto.randomUUID(), p_name: 'Set-up' }, t.access_token);
  await S.db('select app.admit($1, null)', [u]); await S.db('delete from public.devices where user_id = $1', [u]); await S.db('delete from auth.sessions where user_id = $1', [u]); return mail;
}
const mode = (m) => S.db('update public.platform_settings set registration = $1', [m]);
const state = (p) => p.evaluate(() => JRF.cloudState.state + (JRF.cloudState.why ? ' ' + JRF.cloudState.why : ''));
async function until(p, want = 'synced', what = '') { try { await p.waitForFunction((w) => window.JRF && JRF.cloudState && document.querySelector('main') && w.split(' ').includes(JRF.cloudState.state), want, { timeout: 12000 }); } catch { throw new Error(`${what || 'the device'} did not become "${want}", it is "${await state(p).catch(() => 'not loaded')}"`); } }
async function sign(p, mail, pass = PASS) {
  await p.waitForSelector('.sign-card, .land, .shell, .acc-grid'); const at = await p.evaluate(() => ['.sign-card', '.land', '.shell', '.acc-grid'].find((s) => document.querySelector(s))); if (at === '.land') await p.click('.land-top button'); else if (at === '.shell') await p.evaluate(() => JRF.UI.go('sign-in')); else if (at === '.acc-grid') await p.click('text=Sign in to an account');
  await p.waitForSelector('.sign-card input[type=password]'); await p.fill('.sign-card input[type=email]', mail); await p.fill('.sign-card input[type=password]', pass); await p.click('.sign-card button[type=submit]');
}
/* The button of a question in front of the page */
const agree = (p, t) => p.locator('.modal button', { hasText: new RegExp('^' + t + '$') }).click();
const loaded = async (p, act) => { const l = p.waitForEvent('load'); await act(); await l; await p.waitForSelector('main h1, .login'); };
async function enter(mail, o = {}) { const p = await device(o); await p.waitForSelector('.land, .shell, .login-card'); await sign(p, mail); await until(p, o.want || 'synced', o.name || 'the device'); return p; }
async function go(p, h) { await p.evaluate((h) => JRF.UI.go(h), h); await p.waitForFunction((h) => location.hash === '#' + h && !document.querySelector('main .loading') && document.querySelector('main h1, main h2'), h, { timeout: 12000 }); await p.waitForTimeout(60); await sound(p); }
const record = (p) => p.evaluate(() => { const o = JSON.parse(JRF.exportData()); return o; });
/* Two records are the same when they consist of the same entries */
const entries = (p) => p.evaluate(() => { const r = JRF.cloud.records(JRF.S()), o = {}; Object.keys(r).sort().forEach((k) => { if (!/^(view|other)\|/.test(k)) o[k] = r[k].s; }); return o; });
async function same(a, b, what) { const x = await entries(a), y = await entries(b), bad = [...new Set([...Object.keys(x), ...Object.keys(y)])].filter((k) => x[k] !== y[k]); if (bad.length) throw new Error(`${what}: ${bad.length} entries differ, for example ${bad.slice(0, 3).map((k) => { let i = 0; const l = String(x[k]), m = String(y[k]); while (i < l.length && l[i] === m[i]) i++; i = Math.max(0, i - 40); return `${k} at ${i}: ${l.slice(i, i + 130)} / ${m.slice(i, i + 130)}`; }).join('; ')}`); return Object.keys(x).length; }
async function settle(...ps) { for (let i = 0; i < 2; i++) for (const p of ps) { await p.evaluate(() => JRF.cloudAuth.engine.now()); await until(p); } }
const clean = (...ps) => ps.forEach((p) => eq(p.faults, [], 'errors in the page'));
/* What no screen may show: raw values, prohibited punctuation, a page wider than the device */
async function sound(p) { const f = await p.evaluate((w) => { const t = document.body.innerText, o = []; if (/undefined|NaN|\[object /.test(t)) o.push('raw value'); if (/[\u2013\u2014\u2192]/.test(t)) o.push('prohibited punctuation'); if (/could not be displayed|did not load/.test(t)) o.push('fault'); if (document.documentElement.scrollWidth > w + 1) o.push('sideways scrolling, ' + document.documentElement.scrollWidth); return o.map((x) => location.hash + ' ' + x); }, p.viewportSize().width); eq(f, [], 'a screen with findings'); }
const skin = (p, v) => p.evaluate((v) => { const r = document.documentElement, was = r.getAttribute('data-skin') || ''; if (v) r.setAttribute('data-skin', v); else r.removeAttribute('data-skin'); return was; }, v);
const shot = async (p, name, full = true) => { await sound(p); if (!SHOTS) return; const was = process.env.SKIN ? await skin(p, process.env.SKIN) : null; if (was !== null) await p.waitForTimeout(250); await p.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full }); if (was !== null) await skin(p, was); };
const says = (p, t, ms = 8000) => p.waitForSelector(`text=${t}`, { timeout: ms }).catch(() => { throw new Error('Not on the screen: ' + t); });
const token = (p) => p.evaluate(() => { const k = Object.keys(localStorage).find((x) => /^ctrl-jrf-auth:/.test(x) && !/verifier|user/.test(x)); return JSON.parse(localStorage.getItem(k)).access_token; });
const call = (t, path, method = 'GET', data) => fetch(S.api + path, { method, headers: { apikey: S.key, authorization: 'Bearer ' + (t || S.key), 'content-type': 'application/json' }, body: data ? JSON.stringify(data) : undefined }).then(async (r) => ({ status: r.status, body: await r.json().catch(() => null) }));
const uid = (mail) => S.db('select id from auth.users where email = $1', [mail]).then((r) => r[0].id);
/* `n` saved questions, from the number `from` on */
const saved = (from, n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`h|h1-src|${from + i}`, '2026-12-01']));

/* ---------- the journeys ---------- */
const journeys = {
  async 'registration by email, confirmed on another device, approved by the owner'() {
    await mode('approval'); const p = await device({ name: 'laptop' }), phone = await device({ phone: true, name: 'phone' }); await p.waitForSelector('.land'); await shot(p, 'landing', false);
    await p.click('#begin >> text=Create account'); await says(p, 'Invitation code'); await shot(p, 'register'); const f = p.locator('.sign-card');
    await p.click('.sign-card button[type=submit]'); await says(p, 'Enter your name.'); await f.locator('[autocomplete=name]').fill('Meera Rao'); await f.locator('input[type=email]').fill('meera@example.org'); await f.locator('input[type=password]').fill('short'); await p.click('.sign-card button[type=submit]'); await says(p, 'Choose a password with at least eight characters.');
    await f.locator('input[type=password]').fill(PASS); const t = Date.now(); await p.click('.sign-card button[type=submit]'); await says(p, 'Confirm your address'); await shot(p, 'sent');
    await p.click('.sign-card >> text=Sign in'); await sign(p, 'meera@example.org'); await says(p, 'This address has not been confirmed yet.');
    await phone.goto(await S.mail('meera@example.org', t)); await says(phone, 'Waiting for approval', 15000); ok(!/access_token|code=/.test(phone.url()), 'the key of the session stays in the address'); await shot(phone, 'pending-phone');
    await sign(p, 'meera@example.org'); await says(p, 'Waiting for approval'); eq((await S.db(`select app.make_owner('meera@example.org') as r`))[0].r, 'The account meera@example.org is now the owner.', 'owner');
    await p.click('text=Look again'); await until(p); await go(p, 'workspace'); await says(p, 'Owner dashboard'); await p.waitForTimeout(500); await shot(p, 'dashboard-owner');
    await phone.click('text=Look again'); await until(phone); await go(phone, 'workspace'); await says(phone, 'Owner dashboard'); await p.waitForTimeout(500); await shot(phone, 'dashboard-phone'); clean(p, phone);
    const again = await device(); await again.click('#begin >> text=Create account'); await again.locator('.sign-card [autocomplete=name]').fill('Meera Rao'); await again.fill('.sign-card input[type=email]', 'meera@example.org'); await again.fill('.sign-card input[type=password]', PASS); await again.click('.sign-card button[type=submit]'); await says(again, 'This address already has an account');
  },

  async 'the records of two browsers are joined, tested and equal afterwards'() {
    const mail = await person('Asha Nair', 'asha@example.org');
    const one = rich({ days: 16, perDay: 12, variant: '' }), two = rich({ days: 14, perDay: 12, variant: 'b' }); one.marks.fav = saved(0, 100); two.marks.fav = saved(60, 70); one.notes['h1-src'] = 'Written on the laptop'; two.notes['h1-src'] = 'Written on the phone'; one.notes['h1-hrp'] = 'Only on the laptop'; two.notes['h2-ash'] = 'Only on the phone';
    const lap = await device({ store: holding('Asha', one), name: 'laptop' }); await lap.waitForSelector('.shell'); const before = await record(lap); await go(lap, 'account'); await shot(lap, 'account-local'); await sign(lap, mail); await says(lap, 'A record is already here'); await shot(lap, 'choose'); await lap.click('text=Bring it into my account'); await says(lap, 'What was found', 15000); await shot(lap, 'move-1');
    eq(await S.db('select count(*)::int as n from public.records where user_id = $1', [await uid(mail)]), [{ n: 0 }], 'nothing is stored before the reader agrees');
    await lap.click('text=Join and store'); await says(lap, 'The record is in your account', 20000); await shot(lap, 'move-2'); eq((await record(lap)).marks.fav, before.marks.fav, 'saved questions on the laptop'); eq((await record(lap)).q, before.q, 'answers on the laptop'); eq((await record(lap)).notes, before.notes, 'notes on the laptop');
    ok(await lap.evaluate(() => JRF.copies().some((c) => /before it was connected/.test(c.why))), 'no copy was set aside in the browser');
    const ph = await device({ store: holding('Asha', two), phone: true, name: 'phone' }); await ph.waitForSelector('.shell'); await sign(ph, mail); await says(ph, 'A record is already here'); await ph.click('text=Bring it into my account'); await says(ph, 'What was found', 15000); await shot(ph, 'move-phone');
    await ph.click('text=Join and store'); await says(ph, 'The record is in your account', 20000); await settle(lap, ph, lap); const n = await same(lap, ph, 'laptop and phone'); const r = await record(ph);
    eq(Object.keys(r.marks.fav).length, 130, 'saved questions of both together, repeated ones counted once'); eq([r.notes['h1-hrp'], r.notes['h2-ash']], ['Only on the laptop', 'Only on the phone'], 'notes of both'); ok(await ph.evaluate(() => JRF.cloudState.conflicts) >= 1, 'the two versions of one note were not noticed');
    await go(ph, 'workspace-versions'); await says(ph, 'Two versions of one entry'); await p2(ph, 'versions-phone'); await go(lap, 'workspace-versions'); await lap.waitForSelector('.ws-two'); await shot(lap, 'versions');
    const card = lap.locator('.ws-two', { hasText: 'Written on the laptop' }).first(); await card.locator('text=Keep both, one after the other').click(); await says(lap, 'Settled'); await settle(lap, ph); const both = (await record(ph)).notes['h1-src']; ok(/Written on the laptop/.test(both) && /Written on the phone/.test(both), 'both versions are not in the note: ' + both);
    ok(n > 300, 'too few entries were compared: ' + n); clean(lap, ph);
  },

  async 'changes travel from laptop to phone and back without loading the page again'() {
    const mail = await person('Ravi Kumar', 'ravi@example.org'), lap = await enter(mail, { name: 'laptop' }), ph = await enter(mail, { phone: true, name: 'phone' });
    await go(lap, 'learn-h1-src'); await go(ph, 'learn-h1-src'); const note = '[data-rec="note|h1-src"]', open = (p) => p.evaluate((s) => { const el = document.querySelector(s); const d = el.closest('details'); if (d) d.open = true; }, note); await open(lap); await open(ph);
    await lap.fill(note, 'Sources are literary and archaeological.'); await ph.waitForFunction((s) => document.querySelector(s) && document.querySelector(s).value === 'Sources are literary and archaeological.', note, { timeout: 15000 }).catch(() => { throw new Error('the note of the laptop did not appear on the phone'); });
    await open(ph); await ph.fill(note, 'Sources are literary and archaeological. Coins are a third kind.'); await lap.waitForFunction((s) => document.querySelector(s) && /third kind/.test(document.querySelector(s).value), note, { timeout: 15000 }).catch(() => { throw new Error('the note of the phone did not appear on the laptop'); });
    await go(lap, 'tweaks'); await lap.locator('.seg >> text=/^Meadow$/').click(); await ph.waitForFunction(() => document.documentElement.getAttribute('data-skin') === 'meadow' && JRF.S().prefs.skin === 'meadow', null, { timeout: 15000 }).catch(() => { throw new Error('the theme did not reach the phone'); }); await shot(ph, 'theme-phone', false);
    await ph.evaluate(() => { const S = JRF.S(); S.marks.fav['h|h1-src|3'] = JRF.date.today(); JRF.save(); }); await lap.waitForFunction(() => JRF.S().marks.fav['h|h1-src|3'], null, { timeout: 15000 }); await settle(lap, ph); await same(lap, ph, 'laptop and phone');
    const third = await enter(mail, { name: 'tablet' }); eq((await record(third)).prefs.skin, 'meadow', 'a new device takes over the preferences'); eq((await record(third)).notes['h1-src'], 'Sources are literary and archaeological. Coins are a third kind.', 'and the notes'); clean(lap, ph, third);
  },

  async 'Google leads to the same workspace as the password'() {
    await mode('open'); const mail = await person('Leela Menon', 'leela@example.org'), lap = await enter(mail, { name: 'laptop' }); await lap.evaluate(() => { JRF.S().notes['h1-src'] = 'Kept under one identity'; JRF.save(true); }); await settle(lap);
    S.people.length = 0; S.people.push({ sub: '1001', email: mail, name: 'Leela Menon' }, { sub: '1002', email: 'nikhil@example.org', name: 'Nikhil Das' });
    const ph = await device({ phone: true, name: 'phone' }); await ph.click('.land-top button'); await ph.click('text=Continue with Google'); await ph.waitForSelector('#g0'); await ph.click('#g0'); await until(ph); eq((await record(ph)).notes['h1-src'], 'Kept under one identity', 'the note'); eq((await S.db('select count(*)::int as n from auth.users where email = $1', [mail]))[0].n, 1, 'one identity');
    await go(ph, 'workspace-profile'); await says(ph, 'At present:'); ok(/address and password/.test(await ph.textContent('main')) && /Google/.test(await ph.textContent('main')), 'both ways are listed'); await shot(ph, 'profile-phone');
    const nik = await device({ name: 'new reader' }); await nik.click('.land-top button'); await nik.click('text=Continue with Google'); await nik.click('#g1'); await until(nik); eq(await nik.evaluate(() => JRF.accounts.active().name), 'Nikhil Das', 'the name comes from Google'); await go(nik, 'workspace'); await says(nik, 'Your workspace'); await nik.waitForTimeout(400); await shot(nik, 'dashboard-student');
    const no = await device(); await no.click('.land-top button'); await no.click('text=Continue with Google'); await no.click('#cancel'); await says(no, 'The sign-in was cancelled.', 12000); await shot(no, 'cancelled'); clean(lap, ph, nik, no);
  },

  async 'a forgotten password is replaced through a link'() {
    const mail = await person('Omar Sheikh', 'omar@example.org'), p = await device({ name: 'laptop' }); await p.click('.land-top button'); await sign(p, mail, 'not the password'); await says(p, 'The address or the password is not right.');
    await p.click('text=Forgot password?'); await says(p, 'A link is sent to your address.'); const t = Date.now(); await p.click('text=Send the link'); await says(p, 'a message with a link is on its way'); await shot(p, 'forgot');
    const ph = await device({ phone: true, name: 'phone' }); await ph.goto(await S.mail(mail, t)); await says(ph, 'Choose a new password', 12000); await shot(ph, 'new-password'); await ph.fill('input[type=password]', 'another long password'); await ph.click('text=Save the password'); await until(ph);
    await p.click('text=Return to the sign-in'); await sign(p, mail, PASS); await says(p, 'The address or the password is not right.'); await sign(p, mail, 'another long password'); await until(p); clean(p, ph);
    const old = await device(); await old.goto(await S.mail(mail, t)); await says(old, 'This link has expired or has already been used.', 12000);
  },

  async 'accounts are closed to one another, whatever a page asks for'() {
    const a = await person('Tara Singh', 'tara@example.org'), b = await person('Imran Ali', 'imran@example.org'), pa = await enter(a), pb = await enter(b); await pa.evaluate(() => { JRF.S().notes['h1-src'] = 'Private words of Tara'; JRF.save(true); }); await settle(pa); await pa.evaluate(() => JRF.cloudAuth.rpc('create_snapshot', { p_label: 'Mine' }));
    const ta = await token(pa), tb = await token(pb), ua = await uid(a), ub = await uid(b); eq((await call(ta, '/rest/v1/notes')).body.length, 1, 'Tara reads the own note');
    for (const t of ['records', 'notes', 'study_progress', 'bookmarks', 'saved_questions', 'test_attempts', 'user_preferences', 'backup_snapshots', 'record_versions', 'sync_conflicts', 'devices', 'sync_metadata', 'profiles', 'user_roles', 'student_enrollments', 'invitations', 'audit_log', 'migration_batches', 'migration_records', 'platform_settings']) {
      const r = await call(tb, '/rest/v1/' + t), text = JSON.stringify(r.body); ok(!text.includes(ua) && !text.includes('Private words'), `Imran reads data of Tara in ${t}`); const v = await call('', '/rest/v1/' + t); ok(v.status === 401 || (Array.isArray(v.body) && !v.body.length), `a visitor reads ${t}: ${v.status}`);
      for (const m of ['POST', 'PATCH', 'DELETE']) { const w = await call(tb, '/rest/v1/' + t, m, { user_id: ua }); ok(w.status >= 400 && w.status < 500, `${m} on ${t} is answered with ${w.status}`); }
    }
    const dev = await pb.evaluate(() => JRF.cloudAuth.deviceId()), snap = (await S.db('select id from public.backup_snapshots where user_id = $1', [ua]))[0].id;
    for (const [f, o] of [['compare_snapshot', { p_id: snap }], ['snapshot_records', { p_id: snap, p_offset: 0, p_limit: 10 }], ['restore_snapshot', { p_id: snap, p_collections: null, p_mode: 'exact' }], ['delete_snapshot', { p_id: snap }], ['owner_students', {}], ['owner_student', { p_user: ua }], ['owner_export', { p_user: ua, p_offset: 0, p_limit: 10 }], ['owner_set_status', { p_user: ub, p_state: 'active' }], ['owner_save_settings', { p_settings: { registration: 'open' } }], ['owner_activity', { p_before: null, p_limit: 5 }], ['make_owner', { p_email: b }]]) { const r = await call(tb, '/rest/v1/rpc/' + f, 'POST', f === 'make_owner' ? o : { p_device: dev, ...o }); ok(r.status >= 400 && !JSON.stringify(r.body).includes('Private words'), `${f} is open to a student: ${r.status} ${JSON.stringify(r.body).slice(0, 80)}`); }
    eq((await call(tb + 'x', '/rest/v1/notes')).status, 401, 'an altered token'); await go(pb, 'workspace-students'); await says(pb, 'This page belongs to the owner of the platform'); eq((await S.db('select role from public.user_roles where user_id = $1', [ub]))[0].role, 'student', 'the role'); clean(pa, pb);
  },

  async 'a backup is compared, restored by area and completely, tested and undone'() {
    const mail = await person('Kiran Bose', 'kiran@example.org'), one = rich({ days: 10, perDay: 10 }), p = await device({ store: holding('Kiran', one), name: 'laptop' }); await p.waitForSelector('.shell'); await sign(p, mail); await p.click('text=Bring it into my account'); await says(p, 'What was found', 15000); await p.click('text=Join and store'); await says(p, 'The record is in your account', 20000);
    await go(p, 'workspace-backup'); await p.fill('main form input', 'Before the accident'); await p.click('text=Make a backup'); await says(p, 'The backup is stored in your account'); await p.waitForSelector('.shelf >> text=Before the accident'); await shot(p, 'backups'); const good = await entries(p);
    await p.evaluate(() => { const S = JRF.S(); S.notes = { 'h1-src': 'Overwritten' }; S.marks.fav = {}; S.topics['h1-src'].st = 0; S.notes['h9-new'] = 'Written afterwards'; JRF.save(true); }); await settle(p);
    await p.click('.shelf >> text=Before the accident'); await says(p, 'Compared with the present state'); await p.waitForTimeout(100); await shot(p, 'backup-one');
    await p.click('text=Test this backup'); await says(p, 'The backup can be restored:');
    for (const x of await p.locator('.ws-picks label').all()) if (!/Notes/.test(await x.textContent())) await x.click(); await p.locator('main button.primary', { hasText: /^Restore$/ }).click(); await agree(p, 'Restore'); await says(p, 'restored. The state before is kept as a backup.'); await shot(p, 'backup-restored'); let r = await record(p);
    eq(r.notes['h1-src'], one.notes['h1-src'], 'the note is back'); eq(r.notes['h9-new'], undefined, 'and the later one is gone'); eq(Object.keys(r.marks.fav).length, 0, 'the saved questions were not chosen'); await p.click('text=Undo the restore'); await says(p, 'The restore was undone.'); r = await record(p); eq([r.notes['h1-src'], r.notes['h9-new']], ['Overwritten', 'Written afterwards'], 'the state before the restore');
    await p.locator('main button.primary', { hasText: /^Restore$/ }).click(); await agree(p, 'Restore'); await says(p, 'restored. The state before is kept as a backup.'); const now = await entries(p), bad = Object.keys(good).filter((k) => now[k] !== good[k]).concat(Object.keys(now).filter((k) => !(k in good))); eq(bad, [], 'after the complete restore every entry is as it was');
    const d = p.waitForEvent('download'); await p.click('text=Download this backup'); const file = JSON.parse(readFileSync(await (await d).path(), 'utf8')); eq([file.v, Object.keys(file.q).length, file.notes['h1-src']], [1, Object.keys(one.q).length, one.notes['h1-src']], 'the file of the backup'); clean(p);
  },

  async 'work without a connection is sent later, and two versions of a note are both kept'() {
    const mail = await person('Zoya Khan', 'zoya@example.org'), lap = await enter(mail, { name: 'laptop' }), ph = await enter(mail, { phone: true, name: 'phone' }); await lap.evaluate(() => { JRF.S().notes['h1-src'] = 'First version'; JRF.S().notes['h4-del'] = 'Stays'; JRF.save(true); }); await settle(lap, ph);
    await lap.context().setOffline(true); await ph.context().setOffline(true); await lap.evaluate(() => { const S = JRF.S(); S.notes['h1-src'] = 'First version, continued on the laptop'; S.notes['h2-ind'] = 'New, without a connection'; JRF.save(true); }); await ph.evaluate(() => { const S = JRF.S(); S.notes['h1-src'] = 'First version, continued on the phone'; S.marks.fav['h|h2-ind|1'] = '2026-12-29'; JRF.save(true); });
    await until(lap, 'waiting', 'the laptop'); await go(lap, 'workspace'); await says(lap, 'No connection; changes are kept here and sent later'); await shot(lap, 'offline', false); eq((await record(lap)).notes['h2-ind'], 'New, without a connection', 'the work is kept');
    await lap.reload().catch(() => {}); await lap.context().setOffline(false); await lap.goto(S.site); await until(lap); await ph.context().setOffline(false); await until(ph); await settle(lap, ph, lap); await same(lap, ph, 'both devices'); const r = await record(ph); eq([r.notes['h2-ind'], r.notes['h4-del'], r.marks.fav['h|h2-ind|1']], ['New, without a connection', 'Stays', '2026-12-29'], 'the work of both devices');
    await go(lap, 'workspace-versions'); await lap.waitForSelector('.ws-two'); const t = await lap.textContent('.ws-two'); ok(/continued on the laptop/.test(t) && /continued on the phone/.test(t), 'both versions are shown'); await lap.click('.ws-two >> text=Use this version'); await says(lap, 'Settled'); await settle(lap, ph); await same(lap, ph, 'after the choice'); eq(await lap.evaluate(() => JRF.cloudState.conflicts), 0, 'nothing is open');
    await go(lap, 'workspace-versions'); await says(lap, 'Earlier and deleted notes'); await lap.locator('.shelf button', { hasText: 'earlier version' }).first().click(); await lap.waitForSelector('.ws-one'); await shot(lap, 'versions-history'); clean(lap, ph);
  },

  async 'two windows of one browser share the account, and one of them synchronises'() {
    const mail = await person('Uma Pillai', 'uma@example.org'), a = await enter(mail, { name: 'first window' }), b = await a.context().newPage(); b.faults = []; b.on('pageerror', (e) => b.faults.push('second window: ' + e.message)); await b.goto(S.site); await until(b); await until(a, 'resting', 'the first window');
    await b.evaluate(() => { const S = JRF.S(); S.xp += 10; S.notes['h1-src'] = 'Second window'; JRF.dayLog().q += 1; JRF.save(true); }); await a.waitForFunction(() => JRF.S().notes['h1-src'] === 'Second window', null, { timeout: 8000 }).catch(() => { throw new Error('the first window did not take over the note'); });
    const use = (p) => p.evaluate(() => { window.dispatchEvent(new Event('focus')); }); await use(a); await a.evaluate(() => { const S = JRF.S(); S.xp += 5; S.notes['h2-ind'] = 'First window'; JRF.dayLog().q += 1; JRF.save(true); }); await until(a); await until(b, 'resting', 'the second window'); await a.evaluate(() => JRF.cloudAuth.engine.now()); await until(a);
    const u = await uid(mail), at = async () => (await S.db(`select (select data #>> '{}' from public.records where user_id = $1 and kind = 'totals' limit 1) as t, (select count(*)::int from public.notes where user_id = $1) as n, (select (data ->> 'q')::int from public.records where user_id = $1 and kind = 'day' limit 1) as q`, [u]))[0]; let r = await at(); eq([r.n, r.q], [2, 2], 'notes and questions of the day in the account');
    /* without a connection, and one window is closed */
    await a.context().setOffline(true); await a.evaluate(() => { const S = JRF.S(); S.notes['h4-del'] = 'Written offline in the first'; JRF.dayLog().q += 1; JRF.save(true); }); await b.evaluate(() => { const S = JRF.S(); S.notes['h9-gan'] = 'Written offline in the second'; JRF.dayLog().q += 1; JRF.save(true); }); await a.close(); await b.context().setOffline(false); await use(b); await until(b); await b.evaluate(() => JRF.cloudAuth.engine.now()); await until(b); r = await at(); eq([r.n, r.q], [4, 4], 'after both windows had worked without a connection');
    const c = await enter(mail, { name: 'another device' }); await same(b, c, 'the second window and another device'); clean(b, c);
  },

  async 'the site opens without a connection, and a service that is down or slow stops nobody'() {
    const mail = await person('Farida Khan', 'farida@example.org'), p = await enter(mail, { sw: 'allow', name: 'laptop' }), ctx = p.context(); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 8000 }); await p.reload(); await until(p); await go(p, 'workspace'); await go(p, 'today');
    const opens = async (what, limit) => { const t = Date.now(); await p.reload(); await p.waitForSelector('.shell main h1'); const ms = Date.now() - t; ok(ms < limit, `${what}: the first screen took ${ms} ms`); };
    const write = (id, t) => p.evaluate(([id, t]) => { JRF.S().notes[id] = t; JRF.save(true); }, [id, t]), there = async (id) => (await S.db(`select data #>> '{}' as t from public.notes where user_id = $1 and key = $2`, [await uid(mail), id]))[0];
    await ctx.setOffline(true); await opens('without a connection', 4000); await until(p, 'waiting', 'without a connection the device'); eq((await record(p)).profile.name, 'Farida Khan', 'the record without a connection'); await write('h1-src', 'Written without a connection'); await go(p, 'workspace'); await says(p, 'No connection; changes are kept here'); await shot(p, 'offline'); await p.reload(); await p.waitForSelector('.shell main h1'); eq((await record(p)).notes['h1-src'], 'Written without a connection', 'after loading the page again');
    await ctx.setOffline(false); await p.evaluate(() => window.dispatchEvent(new Event('online'))); await until(p); eq(await there('h1-src'), { t: 'Written without a connection' }, 'sent when the connection was back');
    /* the service refuses every connection, then answers after three seconds */
    const at = S.api + '/**'; await ctx.route(at, (r) => r.abort()); await opens('service down', 4000); await until(p, 'waiting', 'without the service the device'); await write('h2-ind', 'Written while the service was down'); await go(p, 'plan'); await ctx.unroute(at); await go(p, 'workspace'); await p.click('text=Synchronise now'); await until(p); eq(await there('h2-ind'), { t: 'Written while the service was down' }, 'sent when the service was back');
    await ctx.route(at, async (r) => { await wait(1200); await r.continue().catch(() => {}); }); await opens('slow service', 4000); ok(/opening|working/.test(await state(p)), 'the first screen waits for the service: ' + await state(p)); await write('h4-del', 'Written while the service was slow'); await p.waitForFunction(() => JRF.cloudState.state === 'synced', null, { timeout: 20000 }); await ctx.unroute(at); await settle(p); eq(await there('h4-del'), { t: 'Written while the service was slow' }, 'sent through a slow line'); clean(p);
  },

  async 'a browser that was never used for study gives way to the account without a question'() {
    const mail = await person('Ila Sen', 'ila@example.org'), a = await enter(mail, { name: 'laptop' }); await a.evaluate(() => { const S = JRF.S(); S.notes['h1-src'] = 'From the account'; S.prefs.skin = 'meadow'; S.prefs.size = 19; JRF.save(true); }); await settle(a);
    const b = await device({ store: holding('Guest', { v: 1, profile: { name: 'Guest' }, prefs: { size: 15 }, onboarded: 1 }), name: 'other browser' }); await b.waitForSelector('.shell'); await sign(b, mail); await until(b); ok(!(await b.$('.sign-card')), 'a question was asked'); const r = await record(b); eq([r.notes['h1-src'], r.prefs.skin, r.prefs.size, r.profile.name], ['From the account', 'meadow', 19, 'Ila Sen'], 'the account decides'); await settle(a, b); await same(a, b, 'both browsers'); clean(a, b);
  },

  async 'a long record is joined, sent, tested and read by another device in reasonable time'() {
    const mail = await person('Zoya Mir', 'zoya@example.org'), big = rich({ days: 150, perDay: 40 }), a = await device({ store: holding('Zoya', big), name: 'laptop' }); await a.waitForSelector('.shell'); const n = big.att.length, kb = Math.round(JSON.stringify(big).length / 1024);
    await sign(a, mail); await says(a, 'A record is already here'); await a.click('text=Bring it into my account'); let t = Date.now(); await says(a, 'What was found', 20000); const look = Date.now() - t; t = Date.now(); await a.click('text=Join and store'); await says(a, 'The record is in your account', 30000); const move = Date.now() - t;
    t = Date.now(); const b = await enter(mail, { name: 'phone', phone: true }); const read = Date.now() - t; await settle(a, b); await same(a, b, 'both devices'); eq((await record(b)).att.length, (await record(a)).att.length, 'answers'); await go(b, 'progress').catch(() => {});
    t = Date.now(); await a.evaluate(() => { JRF.S().notes['h1-src'] = 'One small change'; JRF.save(true); return JRF.cloudAuth.engine.now(); }); const small = Date.now() - t, longest = await a.evaluate(() => { const t = performance.now(); JRF.cloudAuth.engine.waiting(); return Math.round(performance.now() - t); });
    console.log(`      ${n} answers, ${kb} KB: looked through in ${look} ms, joined, sent and tested in ${move} ms, read by another device in ${read} ms, a small change ${small} ms, comparing ${longest} ms`); ok(look < 6000 && move < 15000 && read < 12000 && small < 2500 && longest < 400, 'too slow'); clean(a, b);
  },

  async 'a device signed out from another one is locked at once'() {
    const mail = await person('Dev Patel', 'dev@example.org'), lap = await enter(mail, { name: 'laptop' }), ph = await enter(mail, { phone: true, name: 'phone' }); await ph.evaluate(() => { JRF.S().notes['h1-src'] = 'On the phone'; JRF.save(true); }); await settle(ph, lap); await go(lap, 'workspace-devices'); await says(lap, '2 active devices'); await shot(lap, 'devices');
    await lap.click('text=Rename >> nth=0'); await lap.fill('.modal input', 'Desk at home'); await lap.click('.modal button[type=submit]'); await lap.waitForSelector('.shelf >> text=Desk at home'); const row = lap.locator('.shelf li', { hasNotText: 'This device' }).first(); await row.locator('text=Sign out').click(); await agree(lap, 'Sign out the device'); await says(lap, 'The device is signed out'); const t = await token(ph).catch(() => null); if (t) eq((await call(t, '/rest/v1/notes')).body, [], 'the old session reads nothing');
    await ph.evaluate(() => window.dispatchEvent(new Event('online'))).catch(() => {}); await says(ph, 'Choose your record', 12000); await shot(ph, 'locked-phone'); await ph.click('.acc-tile >> nth=0'); await says(ph, 'is locked until you sign in again'); await sign(ph, mail); await until(ph); eq((await record(ph)).notes['h1-src'], 'On the phone', 'the record is open again'); clean(lap, ph);
  },

  async 'students: invitation, progress, pause, backup and export by the owner'() {
    await mode('invitation'); const boss = await person('Owner', 'owner@example.org'); await fetch(S.api + '/rest/v1/rpc/platform_info', { method: 'POST', headers: { apikey: S.key, 'content-type': 'application/json' }, body: '{}' }); await S.db(`select app.make_owner('owner@example.org')`).catch(() => {}); const o = await enter(boss, { name: 'owner' }); await S.db(`select app.make_owner('owner@example.org')`); await o.reload(); await until(o);
    await go(o, 'workspace-students'); await says(o, 'Invite a student'); await shot(o, 'students-empty'); await o.fill('main input[type=email]', 'sana@example.org'); await o.locator('main form input[type=text]').first().fill('Sana Qureshi'); await o.locator('main form input[type=text]').nth(1).fill('Batch 2027'); await o.click('text=Make the invitation'); await says(o, 'The code is shown only now.'); const url = await o.textContent('.ws-link'); await shot(o, 'invitation');
    const wrong = await device({ hash: '#register' }); await says(wrong, 'New accounts are opened by invitation.'); const st = await device({ hash: url.slice(url.indexOf('#')), name: 'student' }); await says(st, 'New accounts are opened by invitation.'); eq(await st.inputValue('.sign-card input[placeholder]'), url.split('#join-')[1], 'the code is filled in'); await st.locator('.sign-card [autocomplete=name]').fill('Sana Qureshi'); await st.fill('.sign-card input[type=email]', 'sana@example.org'); await st.fill('.sign-card input[type=password]', PASS); const t = Date.now(); await st.click('.sign-card button[type=submit]'); await says(st, 'Confirm your address'); await st.goto(await S.mail('sana@example.org', t)); await until(st);
    await st.evaluate((r) => { const S = JRF.S(); S.topics = r.topics; S.q = r.q; S.att = r.att; S.log = r.log; S.mocks = r.mocks; S.notes = { 'h1-src': 'Secret thoughts of Sana' }; JRF.save(true); }, (() => { const r = rich({ days: 12, perDay: 9 }), log = {}, today = new Date(); Object.keys(r.log).forEach((k, i, l) => { const d = new Date(today); d.setDate(d.getDate() - (l.length - 1 - i)); log[d.toISOString().slice(0, 10)] = r.log[k]; }); r.log = log; return r; })()); await settle(st);
    await go(o, 'workspace-students'); await o.waitForSelector('text=Sana Qureshi'); await o.waitForTimeout(150); await shot(o, 'students'); ok(/108/.test(await o.textContent('main table')), 'the number of answered questions: ' + await o.textContent('main table')); await o.click('main table a >> text=Sana Qureshi'); await says(o, 'Questions answered, last 30 days', 12000); await o.waitForTimeout(200); await shot(o, 'student'); ok(!(await o.textContent('main')).includes('Secret thoughts'), 'the owner reads a note');
    const d = o.waitForEvent('download'); await o.click('text=Download the records'); const raw = readFileSync(await (await d).path(), 'utf8'), file = JSON.parse(raw); ok(!raw.includes('Secret thoughts') && Object.keys(file.q).length > 20, 'the file holds the record without notes');
    await o.click('text=Make a backup'); await says(o, 'The backup is stored'); await o.waitForSelector('.shelf >> text=Made by the owner'); await st.evaluate(() => { JRF.S().marks.fav = {}; JRF.S().topics = {}; JRF.save(true); }); await settle(st); await o.click('text=Compare and restore >> nth=0'); await o.waitForSelector('text=Compared with the present state'); await o.locator('main button.primary', { hasText: /^Restore$/ }).click(); await agree(o, 'Restore'); await says(o, 'restored. The state before is kept as a backup.'); await st.waitForFunction(() => Object.keys(JRF.S().topics).length === 4, null, { timeout: 12000 }).catch(() => { throw new Error('the restored topics did not reach the student'); });
    await o.click('text=Pause the account'); await agree(o, 'Pause the account'); await says(o, 'The account is paused'); await st.evaluate(() => { JRF.S().notes['h2-ind'] = 'While paused'; JRF.save(true); }); await st.evaluate(() => JRF.cloudAuth.engine.now()).catch(() => {}); await until(st, 'stopped', 'the paused student'); await go(st, 'workspace'); await says(st, 'This account is paused'); await shot(st, 'paused');
    await o.click('text=Open the account'); await says(o, 'The account is open'); await st.click('text=Try again'); await until(st); await settle(st); eq((await S.db(`select data #>> '{}' as t from public.notes where user_id = $1 and key = 'h2-ind'`, [await uid('sana@example.org')]))[0]?.t, 'While paused', 'what was written in the meantime'); await go(o, 'workspace-activity-all'); await says(o, 'Whole platform'); await shot(o, 'activity-all'); clean(o, st, wrong);
  },

  async 'signing out keeps the copy locked or removes it'() {
    const mail = await person('Farah Aziz', 'farah@example.org'), p = await enter(mail, { name: 'laptop' }); await p.evaluate(() => { JRF.S().notes['h1-src'] = 'Mine'; JRF.save(true); }); await settle(p); await go(p, 'workspace-profile'); await p.click('text=Sign out of this device'); await shot(p, 'signing-out', false); await p.click('text=Sign out and keep the copy'); await says(p, 'Choose your record', 12000); eq(await p.evaluate(() => JRF.accounts.login('main', '')), false, 'the copy cannot be opened without signing in');
    await p.click('.acc-tile >> nth=0'); await sign(p, mail); await until(p); await go(p, 'workspace-profile'); await p.click('text=Sign out of this device'); await p.click('text=Sign out and remove the copy'); await p.waitForSelector('.land', { timeout: 12000 }); eq(await p.evaluate(() => Object.keys(localStorage).filter((k) => /^ctrl-jrf-(v1|auth)|^jrf-accounts/.test(k) && !/~copies/.test(k))), [], 'nothing of the record is left'); await p.click('.land-top button'); await sign(p, mail); await until(p); eq((await record(p)).notes['h1-src'], 'Mine', 'the account still has it'); clean(p);
  },

  async 'moving a record can be undone, and a record of somebody else stays separate'() {
    const mail = await person('Vikram Seth', 'vikram@example.org'), first = await enter(mail, { name: 'first' }); await first.evaluate(() => { JRF.S().notes['h9-gan'] = 'In the account before'; JRF.save(true); }); await settle(first);
    const one = rich({ days: 8, perDay: 6 }), p = await device({ store: holding('Vikram', one), name: 'laptop' }); await p.waitForSelector('.shell'); const before = await record(p); await sign(p, mail); await p.click('text=Bring it into my account'); await says(p, 'What was found', 15000); await p.click('text=Join and store'); await says(p, 'The record is in your account', 20000); await go(p, 'workspace-move'); await p.click('.shelf >> text=Undo'); await loaded(p, () => agree(p, 'Undo the move')); eq(await p.evaluate(() => [location.hash, JRF.accounts.active().cloud || '']), ['#account', ''], 'the browser is not connected any more'); const after = await record(p); eq([after.q, after.notes, after.topics], [before.q, before.notes, before.topics], 'the browser has its own record again');
    await first.evaluate(() => JRF.cloudAuth.engine.now()); await until(first); eq((await record(first)).notes, { 'h9-gan': 'In the account before' }, 'and the account its own'); await sign(p, mail); await says(p, 'A record is already here'); await p.click('text=Keep it separate'); await until(p); eq((await record(p)).notes, { 'h9-gan': 'In the account before' }, 'the account opens beside it'); eq(await p.evaluate(() => JRF.accounts.list().length), 2, 'two records in this browser'); eq(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('ctrl-jrf-v1')).notes).length), Object.keys(before.notes).length, 'the first one is untouched'); clean(first, p);
  },

  async 'an account can be deleted by its reader, and the request taken back'() {
    const mail = await person('Gita Joshi', 'gita@example.org'), p = await enter(mail, { name: 'laptop' }); await p.evaluate(() => { JRF.S().notes['h1-src'] = 'Mine'; JRF.save(true); }); await settle(p); await go(p, 'workspace-profile'); await p.click('text=Delete the account'); await agree(p, 'Request the deletion'); await says(p, 'This account will be deleted', 12000); await shot(p, 'leaving'); await p.click('text=Keep the account'); await until(p); await settle(p); clean(p);
    await go(p, 'workspace-profile'); await p.click('text=Delete the account'); await agree(p, 'Request the deletion'); await says(p, 'This account will be deleted'); const u = await uid(mail); await S.db(`update public.profiles set leave_at = now() - interval '1 minute' where user_id = $1`, [u]); await S.db('select app.nightly()'); eq((await S.db('select count(*)::int as n from auth.users where id = $1', [u]))[0].n, 0, 'the account is gone'); eq((await S.db('select count(*)::int as n from public.records where user_id = $1', [u]))[0].n, 0, 'with its records');
    await p.reload(); await until(p, 'signed-out stopped', 'the page'); eq((await record(p)).notes['h1-src'], 'Mine', 'the copy in the browser is still readable'); clean(p);
  },

  async 'emptying a record, restoring a file and lost browser data do not lose anything'() {
    const mail = await person('Noor Jahan', 'noor@example.org'), one = rich({ days: 8, perDay: 8 }), p = await device({ store: holding('Noor', one), name: 'laptop' }); await p.waitForSelector('.shell'); await sign(p, mail); await p.click('text=Bring it into my account'); await says(p, 'What was found', 15000); await p.click('text=Join and store'); await says(p, 'The record is in your account', 20000); const full = await entries(p);
    const d = p.waitForEvent('download'); await go(p, 'account'); await shot(p, 'account-connected'); await p.click('text=Download a backup'); const file = await (await d).path(); await go(p, 'tweaks'); await shot(p, 'settings'); await p.click('text=Empty the record'); await agree(p, 'Empty the record'); await p.waitForFunction(() => !Object.keys(JRF.S().q).length); await settle(p); eq((await S.db(`select count(*)::int as n from public.records where user_id = $1 and deleted_at is null and collection = 'notes'`, [await uid(mail)]))[0].n, 0, 'the account is empty as well');
    await go(p, 'account'); await p.setInputFiles('input[type=file]', file); await says(p, 'Only add what is missing'); await shot(p, 'file', false); await agree(p, 'Only add what is missing'); await says(p, 'added from the file'); await settle(p); const back = await entries(p), bad = Object.keys(full).filter((k) => back[k] !== full[k] && !/^(prefs|profile|studio|day|totals|plan)\|/.test(k)); eq(bad.slice(0, 5), [], 'the file brings everything back');
    await p.evaluate(() => { const S = JRF.S(); S.q = {}; S.att = []; S.notes = {}; S.topics = {}; S.marks.fav = {}; S.err = {}; S.cards = {}; JRF.save(true); }); await until(p, 'ask', 'after a sudden loss the device'); await go(p, 'workspace'); await says(p, 'missing from this browser'); await shot(p, 'ask'); await p.click('text=Bring them back'); await until(p); eq(Object.keys((await record(p)).q).length, Object.keys(one.q).length, 'the answers are back'); clean(p);
  },

  async 'an expired session is renewed without a word, and the weekly file of the owner is stored'() {
    const mail = await person('Rhea Dutt', 'rhea@example.org'), p = await enter(mail, { name: 'laptop' }); await S.db(`select app.make_owner($1)`, [mail]); await p.reload(); await until(p); await go(p, 'workspace-backup'); await says(p, 'Weekly files'); await p.waitForFunction(() => /\d{4}/.test([...document.querySelectorAll('.card')].find((c) => /Weekly files/.test(c.textContent)).querySelector('.shelf')?.textContent || ''), null, { timeout: 8000 }).catch(async () => { await go(p, 'workspace'); await go(p, 'workspace-backup'); }); await shot(p, 'weekly'); const d = p.waitForEvent('download'); await p.locator('.card', { hasText: 'Weekly files' }).locator('text=Download').click(); eq(JSON.parse(readFileSync(await (await d).path(), 'utf8')).v, 1, 'the weekly file can be read');
    await p.evaluate(() => { const k = Object.keys(localStorage).find((x) => /^ctrl-jrf-auth:main$/.test(x)), s = JSON.parse(localStorage.getItem(k)), t = s.access_token.split('.'); s.access_token = 'x' + s.access_token.slice(1); s.expires_at = Math.floor(Date.now() / 1000) - 10; localStorage.setItem(k, JSON.stringify(s)); }); await p.evaluate(() => { JRF.S().notes['h1-src'] = 'After the renewal'; JRF.save(true); }); await settle(p); eq((await S.db(`select data #>> '{}' as t from public.notes where user_id = $1`, [await uid(mail)]))[0].t, 'After the renewal', 'the change is stored'); clean(p);
  }
};
/* The simple form of the accounts, in which the database holds one row for each record */
Object.assign(journeys, simple({ S, PASS, eq, ok, wait, registry, holding, device, sign, until, agree, loaded, go, record, same, settle, clean, shot, says, state, call, token, uid }));
async function p2(p, name) { await p.waitForSelector('.ws-two'); await shot(p, name); }

/* ---------- run ---------- */
/* Three journeys change the rule for new accounts and follow one another; the others run beside them in two lanes. */
const all = Object.keys(journeys).filter((n) => !only || only.test(n)), rule = /registration|students|Google/, rest = all.filter((n) => !rule.test(n)), lanes = [all.filter((n) => rule.test(n)), rest.filter((_, i) => i % 2), rest.filter((_, i) => !(i % 2))]; let bad = 0; const t0 = Date.now();
await Promise.all(lanes.map(async (names) => {
  for (const name of names) {
    const t = Date.now(), opened = [];
    await lane.run(opened, async () => {
      try { await journeys[name](); console.log(`pass  ${name} (${((Date.now() - t) / 1000).toFixed(1)} s)`); }
      catch (e) { bad++; console.log(`FAIL  ${name}\n      ${e.message.split('\n').slice(0, 3).join('\n      ')}`); if (SHOTS) for (const [i, c] of opened.entries()) for (const p of c.pages()) await p.screenshot({ path: `${SHOTS}/failed-${all.indexOf(name) + 1}-${i}.png` }).catch(() => {}); }
    });
    for (const c of opened) await c.close().catch(() => {});
  }
}));
console.log(`${all.length - bad} of ${all.length} journeys passed in ${Math.round((Date.now() - t0) / 1000)} s`); await browser.close(); await S.stop(); process.exit(bad ? 1 : 0);
