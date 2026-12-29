// Everything an account needs, on this computer: the database with the real migrations, the authentication server of
// Supabase, a gateway in front of both, a stand-in for Google's sign-in, a post box and the website. See README.md.
//
// The gateway does what the hosted one does for the calls of this platform: it checks the token, takes on the role of
// the caller and runs the function in the database. The notices of changes and the file storage are small stand-ins; the
// storage obeys the real rules of the database.
import http from 'node:http';
import net from 'node:net';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '../..'), HOME = process.env.JRF_STAND;
if (!HOME) { console.error('Set JRF_STAND to the folder that holds the authentication server and node_modules/pg. See tests/cloud/README.md.'); process.exit(2); }
const pg = createRequire(join(HOME, 'npm/x.js'))('pg');
const P = { db: 54329, api: 54330, auth: 54331, google: 54332, post: 54325, site: 54340 };
const API = `http://127.0.0.1:${P.api}`, GOOGLE = `http://127.0.0.1:${P.google}`, SITE = `http://127.0.0.1:${P.site}/`, KEY = 'sb_publishable_local_test';
const SECRET = crypto.randomBytes(32).toString('hex');            // made anew for every run
const json = (res, status, body, more = {}) => { const s = body === undefined ? '' : JSON.stringify(body); res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', ...more }); res.end(s); };
const body = (req) => new Promise((ok) => { const p = []; req.on('data', (c) => p.push(c)); req.on('end', () => ok(Buffer.concat(p))); });
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');

/* ---------- the post box: takes every message of the authentication server ---------- */
const mails = [];
function plain(raw) {
  const cut = raw.indexOf('\r\n\r\n'), head = raw.slice(0, cut), text = raw.slice(cut + 4);
  const decode = (s) => s.replace(/=\r\n/g, '').replace(/((?:=[0-9A-F]{2})+)/g, (m) => Buffer.from(m.replace(/=/g, ''), 'hex').toString('utf8'));
  return { head, text: /quoted-printable/i.test(raw) ? decode(text) : text };
}
const post = net.createServer((s) => {
  let buf = '', data = false, to = []; const say = (x) => s.write(x + '\r\n'); say('220 post box');
  s.on('error', () => {});
  s.on('data', (d) => {
    buf += d.toString('utf8');
    for (;;) {
      if (data) { const e = buf.indexOf('\r\n.\r\n'); if (e < 0) return; const m = plain(buf.slice(0, e).replace(/\r\n\.\./g, '\r\n.')); mails.push({ to, at: Date.now(), subject: (/^Subject: (.*)$/mi.exec(m.head) || [])[1] || '', text: m.text, links: [...m.text.matchAll(/href="([^"]+)"/g)].map((x) => x[1].replace(/&amp;/g, '&')) }); buf = buf.slice(e + 5); data = false; to = []; say('250 stored'); continue; }
      const e = buf.indexOf('\r\n'); if (e < 0) return; const line = buf.slice(0, e), c = line.slice(0, 4).toUpperCase(); buf = buf.slice(e + 2);
      if (c === 'DATA') { data = true; say('354 go on'); } else if (c === 'QUIT') { say('221 bye'); s.end(); } else { if (c === 'RCPT') to.push(/<([^>]+)>/.exec(line)[1].toLowerCase()); say('250 ok'); }
    }
  });
});
/* The newest link sent to an address after a moment in time */
async function mail(to, since = 0) {
  for (let i = 0; i < 100; i++) { const m = mails.filter((x) => x.to.includes(to.toLowerCase()) && x.at >= since).pop(); if (m) return m.links.find((l) => /verify/.test(l)); await new Promise((r) => setTimeout(r, 50)); }
  throw new Error('No message for ' + to);
}

/* ---------- a stand-in for Google ---------- */
const rsa = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }), codes = new Map(), people = [];
const google = http.createServer(async (req, res) => {
  const u = new URL(req.url, GOOGLE);
  if (u.pathname === '/.well-known/openid-configuration') return json(res, 200, { issuer: GOOGLE, authorization_endpoint: GOOGLE + '/authorize', token_endpoint: GOOGLE + '/token', jwks_uri: GOOGLE + '/certs', userinfo_endpoint: GOOGLE + '/userinfo', response_types_supported: ['code'], subject_types_supported: ['public'], id_token_signing_alg_values_supported: ['RS256'] });
  if (u.pathname === '/certs') return json(res, 200, { keys: [{ ...rsa.publicKey.export({ format: 'jwk' }), kid: 'local', use: 'sig', alg: 'RS256' }] });
  if (u.pathname === '/authorize') {
    const back = new URL(u.searchParams.get('redirect_uri')); back.searchParams.set('state', u.searchParams.get('state') || '');
    if (u.searchParams.has('who')) { const who = +u.searchParams.get('who'); if (who < 0) back.searchParams.set('error', 'access_denied'); else { const code = crypto.randomUUID(); codes.set(code, people[who]); back.searchParams.set('code', code); } res.writeHead(302, { location: back.href }); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<h1>Choose an account</h1>' + people.map((p, i) => `<p><a id="g${i}" href="${u.pathname + u.search}&who=${i}">${p.email}</a></p>`).join('') + `<p><a id="cancel" href="${u.pathname + u.search}&who=-1">Cancel</a></p>`);
  }
  if (u.pathname === '/token') {
    const q = new URLSearchParams((await body(req)).toString()), who = codes.get(q.get('code')); codes.delete(q.get('code')); if (!who) return json(res, 400, { error: 'invalid_grant' }); const now = Math.floor(Date.now() / 1000);
    const h = b64({ alg: 'RS256', kid: 'local', typ: 'JWT' }), c = b64({ iss: GOOGLE, aud: 'local-client', sub: who.sub, email: who.email, email_verified: true, name: who.name, iat: now, exp: now + 3600 });
    return json(res, 200, { access_token: crypto.randomUUID(), token_type: 'Bearer', expires_in: 3600, id_token: `${h}.${c}.${crypto.sign('RSA-SHA256', Buffer.from(h + '.' + c), rsa.privateKey).toString('base64url')}` });
  }
  json(res, 404, {});
});

/* ---------- the gateway ---------- */
const pool = new pg.Pool({ host: '127.0.0.1', port: P.db, user: 'authenticator', database: 'postgres', max: 8 }), admin = new pg.Pool({ host: '127.0.0.1', port: P.db, user: 'postgres', database: 'postgres', max: 2 });
pool.on('error', () => {}); admin.on('error', () => {});
const control = { down: false, lose: '', lag: 0, slow: '', calls: [], log: false };
let FUNCTIONS = {};
function claims(req) {
  const t = (req.headers.authorization || '').replace(/^Bearer /i, ''); if (!t || t === KEY) return { role: 'anon' };
  const [h, c, s] = t.split('.'), good = crypto.createHmac('sha256', SECRET).update(h + '.' + c).digest('base64url'); if (s !== good) return null;
  const o = JSON.parse(Buffer.from(c, 'base64url').toString()); return o.exp * 1000 < Date.now() ? 'expired' : o;
}
/* Runs one order in the database exactly as the caller may */
async function as(who, work) {
  const c = await pool.connect();
  try {
    await c.query('begin'); await c.query(`select set_config('role', $1, true), set_config('request.jwt.claims', $2, true), set_config('statement_timeout', $3, true)`, [who.role, JSON.stringify(who), who.role === 'anon' ? '3s' : '8s']);
    const r = await work(c); await c.query('commit'); return r;
  } catch (e) { await c.query('rollback').catch(() => {}); throw e; } finally { c.release(); }
}
function refused(res, e, who) {
  const status = e.code === '42501' ? (who.role === 'anon' ? 401 : 403) : e.code === '57014' ? 500 : e.code === '23505' ? 409 : 400;
  json(res, status, { code: e.code || 'XX000', details: e.detail || null, hint: e.hint || null, message: e.message });
}
async function rpc(name, req, res) {
  const who = claims(req); if (!who) return json(res, 401, { code: 'PGRST301', message: 'JWSError JWSInvalidSignature', details: null, hint: null }); if (who === 'expired') return json(res, 401, { code: 'PGRST303', message: 'JWT expired', details: null, hint: null });
  const f = FUNCTIONS[name], text = (await body(req)).toString() || '{}', args = JSON.parse(text), names = Object.keys(args);
  control.calls.push({ name, bytes: text.length, uid: who.sub || null });
  if (!f || names.some((n) => !f.args[n]) || Object.keys(f.args).some((n) => !names.includes(n) && !f.optional.includes(n))) return json(res, 404, { code: 'PGRST202', message: `Could not find the function public.${name}(${names.join(', ')}) in the schema cache`, details: null, hint: null });
  const q = `public."${name}"(${names.map((n) => `"${n}" => a."${n}"`).join(', ')})`, from = names.length ? ` from jsonb_to_record($1::jsonb) as a(${names.map((n) => `"${n}" ${f.args[n]}`).join(', ')})` : '', t0 = Date.now();
  try {
    const r = await as(who, (c) => c.query(f.none ? `select ${q}${from}` : `select to_jsonb(${q})::text as r${from}`, names.length ? [text] : []));
    if (control.log) console.log(name, Date.now() - t0 + ' ms');
    if (f.none) { res.writeHead(204); res.end(); } else { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); res.end(r.rows[0].r ?? 'null'); }
    tell();
  } catch (e) { if (control.log) console.log(name, e.code, e.message); refused(res, e, who); }
}
/* The table service, as far as the platform and the tests use it: columns, filters with eq, and the answer that is wanted.
   Without the header `prefer` the number of changed rows is answered, which the tests of the rules look at. */
async function rest(table, req, res, u) {
  const who = claims(req); if (!who || who === 'expired') return json(res, 401, { message: 'JWT expired', code: 'PGRST303' }); if (!/^[a-z_]+$/.test(table)) return json(res, 404, {});
  const q = u.searchParams, cols = (q.get('select') || '*').split(',').filter((c) => c === '*' || /^[a-z_]+$/.test(c)), prefer = req.headers.prefer || '', one = /pgrst\.object/.test(req.headers.accept || ''), a = [];
  const where = (from) => { const l = [...q].filter(([k, v]) => /^[a-z_]+$/.test(k) && v.startsWith('eq.')).map(([k, v]) => { a.push(v.slice(3)); return `t.${k}::text = $${a.length + from}`; }); return l.length ? ' where ' + l.join(' and ') : ''; };
  const rows = (r, status) => { const l = r.rows.map((x) => x.r); if (one && l.length !== 1) return json(res, 406, { code: 'PGRST116', message: 'JSON object requested, multiple (or no) rows returned', details: `The result contains ${l.length} rows`, hint: null }); return json(res, status, one ? l[0] : l); };
  const want = /return=representation/.test(prefer), back = want ? ` returning to_jsonb((select x from (select ${cols.map((c) => 't.' + c).join(', ')}) x)) as r` : '';
  try {
    const text = /POST|PATCH/.test(req.method) ? (await body(req)).toString() : ''; let r, status = 200; control.calls.push({ name: req.method + ' ' + table, bytes: text.length, uid: who.sub || null });
    if (req.method === 'GET') { const w = where(0); r = await as(who, (c) => c.query(`select to_jsonb(x) as r from (select ${cols.join(', ')} from public.${table} t${w} limit 1000) x`, a)); }
    else if (req.method === 'DELETE') { const w = where(0); r = await as(who, (c) => c.query(`delete from public.${table} t${w}${back}`, a)); }
    else if (text) {
      const k = Object.keys(JSON.parse(text)).filter((x) => /^[a-z_]+$/.test(x));
      if (req.method === 'POST') { status = 201; r = await as(who, (c) => c.query(`insert into public.${table} as t (${k.join(', ')}) select ${k.join(', ')} from jsonb_populate_record(null::public.${table}, $1::jsonb)${back}`, [text])); }
      else { const w = where(1); r = await as(who, (c) => c.query(`update public.${table} t set ${k.map((x) => `${x} = v.${x}`).join(', ')} from (select * from jsonb_populate_record(null::public.${table}, $1::jsonb)) v${w}${back}`, [text, ...a])); }
    } else return json(res, 405, {});
    if (control.lose && control.lose === req.method) { control.lose = ''; return req.socket.destroy(); }          // carried out, and the answer is lost on the way
    if (want || req.method === 'GET') return rows(r, status); if (prefer) { res.writeHead(status === 201 ? 201 : 204); return res.end(); } json(res, status, status === 201 ? {} : { count: r.rowCount });
  } catch (e) { refused(res, e, who); }
}
async function storage(path, req, res) {
  const who = claims(req); if (!who || who === 'expired') return json(res, 400, { statusCode: '403', error: 'Unauthorized', message: 'jwt expired' }); let m;
  try {
    if ((m = /^object\/list\/(\w+)$/.exec(path)) && req.method === 'POST') { const o = JSON.parse((await body(req)).toString()), pre = String(o.prefix || '').replace(/\/?$/, '/'); const r = await as(who, (c) => c.query(`select id, name, created_at, metadata from storage.objects where bucket_id = $1 and starts_with(name, $2) order by name limit $3`, [m[1], pre, o.limit || 100])); return json(res, 200, r.rows.map((x) => ({ ...x, name: x.name.slice(pre.length) }))); }
    if ((m = /^object\/(?:authenticated\/)?(\w+)\/(.+)$/.exec(path)) && req.method === 'GET') { const r = await as(who, (c) => c.query('select body from storage.objects where bucket_id = $1 and name = $2', [m[1], decodeURIComponent(m[2])])); if (!r.rows.length) return json(res, 400, { statusCode: '404', error: 'not_found', message: 'Object not found' }); res.writeHead(200, { 'content-type': 'application/json' }); return res.end(r.rows[0].body); }
    if ((m = /^object\/(\w+)$/.exec(path)) && req.method === 'DELETE') { const o = JSON.parse((await body(req)).toString()); const r = await as(who, (c) => c.query('delete from storage.objects where bucket_id = $1 and name = any($2) returning name', [m[1], o.prefixes])); return json(res, 200, r.rows); }
    if ((m = /^object\/(\w+)\/(.+)$/.exec(path)) && req.method === 'POST') {
      let data = await body(req); const type = req.headers['content-type'] || '', b = /boundary=(.+)$/.exec(type);
      if (b) { const parts = data.toString('latin1').split('--' + b[1]).filter((x) => /filename=|name=""/.test(x.slice(0, 300))); const p = parts[parts.length - 1]; data = Buffer.from(p.slice(p.indexOf('\r\n\r\n') + 4, -2), 'latin1'); }
      await as(who, (c) => c.query('insert into storage.objects (bucket_id, name, body, metadata) values ($1, $2, $3, $4)', [m[1], decodeURIComponent(m[2]), data, { size: data.length }])); return json(res, 200, { Key: m[1] + '/' + m[2], Id: crypto.randomUUID() });
    }
    json(res, 404, {});
  } catch (e) { json(res, 400, e.code === '23505' ? { statusCode: '409', error: 'Duplicate', message: 'The resource already exists' } : { statusCode: '403', error: 'Unauthorized', message: e.message }); }
}
const gateway = http.createServer(async (req, res) => {
  if (control.down) { req.socket.destroy(); return; }
  if (control.lag) await new Promise((r) => setTimeout(r, control.lag));
  res.setHeader('access-control-allow-origin', '*'); res.setHeader('access-control-expose-headers', '*');
  if (req.method === 'OPTIONS') { res.writeHead(204, { 'access-control-allow-headers': req.headers['access-control-request-headers'] || '*', 'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE', 'access-control-max-age': '600' }); return res.end(); }
  const u = new URL(req.url, API); let m;
  try {
    if (u.pathname.startsWith('/auth/v1/')) {
      const h = { ...req.headers, host: '127.0.0.1:' + P.auth }; delete h.connection;
      const out = http.request({ host: '127.0.0.1', port: P.auth, method: req.method, path: u.pathname.slice(8) + u.search, headers: h }, (r) => { const g = { ...r.headers }; for (const k in g) if (k.startsWith('access-control-') || k === 'connection' || k === 'transfer-encoding') delete g[k]; res.writeHead(r.statusCode, g); r.pipe(res); });
      out.on('error', () => json(res, 502, { message: 'The authentication server does not answer' })); req.pipe(out); return;
    }
    if (!req.headers.apikey || req.headers.apikey !== KEY) return json(res, 401, { message: 'No API key found in request' });
    if ((m = /^\/rest\/v1\/rpc\/(\w+)$/.exec(u.pathname)) && req.method === 'POST') return await rpc(m[1], req, res);
    if ((m = /^\/rest\/v1\/(\w+)$/.exec(u.pathname))) return await rest(m[1], req, res, u);
    if ((m = /^\/storage\/v1\/(.+)$/.exec(u.pathname))) return await storage(m[1], req, res);
    json(res, 404, {});
  } catch (e) { console.error('gateway', req.url, e); if (!res.headersSent) json(res, 500, { message: e.message }); }
});

/* ---------- notices of changes: the few messages of the channel protocol that the platform uses ---------- */
const lines = new Set();
gateway.on('upgrade', (req, sock) => {
  if (control.down) { sock.destroy(); return; }
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64') + '\r\n\r\n');
  const line = { sock, uid: null, topic: '', join: null, last: '' }; let buf = Buffer.alloc(0); lines.add(line);
  const close = () => { lines.delete(line); sock.destroy(); }; sock.on('close', close); sock.on('error', close);
  line.send = (a) => { if (sock.destroyed) return; const d = Buffer.from(JSON.stringify(a)), n = d.length, h = n < 126 ? Buffer.from([0x81, n]) : n < 65536 ? Buffer.from([0x81, 126, n >> 8, n & 255]) : null; if (h) sock.write(Buffer.concat([h, d])); };
  sock.on('data', async (d) => {
    buf = Buffer.concat([buf, d]);
    for (;;) {
      if (buf.length < 2) return; let n = buf[1] & 127, at = 2; if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); at = 4; } else if (n === 127) return close(); if (buf.length < at + 4 + n) return;
      const op = buf[0] & 15, mask = buf.subarray(at, at + 4), data = Buffer.from(buf.subarray(at + 4, at + 4 + n)); for (let i = 0; i < n; i++) data[i] ^= mask[i & 3]; buf = buf.subarray(at + 4 + n);
      if (op === 8) return close(); if (op !== 1) continue; const [join, ref, topic, event, payload] = JSON.parse(data.toString());
      if (event === 'phx_join') {
        const want = payload.config?.postgres_changes || [], tok = claims({ headers: { authorization: 'Bearer ' + (payload.access_token || '') } }), uid = /user_id=eq\.([0-9a-f-]+)/.exec(want[0]?.filter || '')?.[1];
        line.join = join; line.topic = topic; line.uid = tok && tok.sub && tok.sub === uid ? uid : null; line.last = await state(line.uid).then((r) => r && r.changed_at);
        line.send([join, ref, topic, 'phx_reply', { status: 'ok', response: { postgres_changes: want.map((w, i) => ({ id: i + 1, ...w })) } }]); line.send([join, null, topic, 'system', { channel: topic, extension: 'postgres_changes', message: 'Subscribed to PostgreSQL', status: 'ok' }]);
      } else line.send([join, ref, topic, 'phx_reply', { status: 'ok', response: {} }]);
    }
  });
});
const state = (uid) => uid ? admin.query('select to_jsonb(s) as r from public.sync_metadata s where user_id = $1', [uid]).then((r) => r.rows[0]?.r, () => null) : Promise.resolve(null);
async function tell() {
  for (const l of lines) if (l.uid) { const r = await state(l.uid); if (!r || r.changed_at === l.last) continue; l.last = r.changed_at; l.send([l.join, null, l.topic, 'postgres_changes', { ids: [1], data: { schema: 'public', table: 'sync_metadata', type: 'UPDATE', commit_timestamp: r.changed_at, columns: Object.keys(r).map((name) => ({ name, type: 'text' })), record: r, old_record: {}, errors: null } }]); }
}

/* ---------- the website ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const site = http.createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, SITE).pathname)).replace(/^(\.\.[/\\])+/, '');
  try { const f = await readFile(join(ROOT, p.endsWith('/') ? p + 'index.html' : p)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(f); } catch { res.writeHead(404); res.end('not here'); }
});

/* ---------- start and end ---------- */
let auth = null;
export async function start({ keep = false } = {}) {
  if (!keep) execFileSync(join(HERE, 'database.sh'), ['new'], { stdio: ['ignore', 'ignore', 'inherit'], env: process.env });
  const listen = (s, port) => new Promise((ok, no) => s.once('error', no).listen(port, '127.0.0.1', ok));
  await Promise.all([listen(post, P.post), listen(google, P.google), listen(gateway, P.api), listen(site, P.site)]);
  const T = await admin.query(`select p.proname as name, pg_get_function_identity_arguments(p.oid) as args, p.pronargdefaults as open, p.prorettype = 'void'::regtype as none from pg_proc p where pronamespace = 'public'::regnamespace and prokind = 'f'`);
  FUNCTIONS = Object.fromEntries(T.rows.map((r) => { const l = r.args ? r.args.split(', ').map((x) => { const i = x.indexOf(' '); return [x.slice(0, i), x.slice(i + 1)]; }) : []; return [r.name, { args: Object.fromEntries(l), optional: l.slice(l.length - r.open).map((x) => r.open ? x[0] : ''), none: r.none }]; }));
  const E = { GOTRUE_JWT_SECRET: SECRET, GOTRUE_JWT_EXP: String(control.jwt || 3600), GOTRUE_JWT_AUD: 'authenticated', GOTRUE_JWT_ADMIN_ROLES: 'supabase_admin,service_role', GOTRUE_JWT_DEFAULT_GROUP_NAME: 'authenticated', GOTRUE_DB_DRIVER: 'postgres', DB_NAMESPACE: 'auth', DATABASE_URL: `postgres://supabase_auth_admin@127.0.0.1:${P.db}/postgres`,
    GOTRUE_API_HOST: '127.0.0.1', PORT: String(P.auth), API_EXTERNAL_URL: API + '/auth/v1', GOTRUE_LOG_LEVEL: process.env.AUTH_LOG || 'error', GOTRUE_SITE_URL: SITE, GOTRUE_URI_ALLOW_LIST: SITE + '**', GOTRUE_EXTERNAL_EMAIL_ENABLED: 'true', GOTRUE_EXTERNAL_PHONE_ENABLED: 'false',
    GOTRUE_EXTERNAL_GOOGLE_ENABLED: 'true', GOTRUE_EXTERNAL_GOOGLE_CLIENT_ID: 'local-client', GOTRUE_EXTERNAL_GOOGLE_SECRET: 'local', GOTRUE_EXTERNAL_GOOGLE_REDIRECT_URI: API + '/auth/v1/callback', LOCAL_TEST_GOOGLE_ISSUER: GOOGLE,
    GOTRUE_SMTP_HOST: '127.0.0.1', GOTRUE_SMTP_PORT: String(P.post), GOTRUE_SMTP_ADMIN_EMAIL: 'no-reply@example.org', GOTRUE_SMTP_SENDER_NAME: 'ctrl + JRF', GOTRUE_SMTP_MAX_FREQUENCY: '1s', GOTRUE_MAILER_AUTOCONFIRM: 'false',
    ...Object.fromEntries(['CONFIRMATION', 'RECOVERY', 'INVITE', 'EMAIL_CHANGE'].map((k) => ['GOTRUE_MAILER_URLPATHS_' + k, '/auth/v1/verify'])), GOTRUE_RATE_LIMIT_EMAIL_SENT: '10000', GOTRUE_RATE_LIMIT_VERIFY: '100000', GOTRUE_RATE_LIMIT_TOKEN_REFRESH: '100000', GOTRUE_SECURITY_REFRESH_TOKEN_ROTATION_ENABLED: 'true', GOTRUE_SECURITY_REFRESH_TOKEN_REUSE_INTERVAL: '10', GOTRUE_PASSWORD_MIN_LENGTH: '8', GOTRUE_DISABLE_SIGNUP: 'false' };
  auth = spawn(join(HOME, 'gotrue-bin'), ['serve'], { cwd: HOME, env: { PATH: process.env.PATH, HOME: process.env.HOME, ...E }, stdio: ['ignore', process.env.AUTH_LOG ? 'inherit' : 'ignore', process.env.AUTH_LOG ? 'inherit' : 'ignore'] });
  for (let i = 0; ; i++) { try { const r = await fetch(`http://127.0.0.1:${P.auth}/health`); if (r.ok) break; } catch {} if (i > 100) throw new Error('The authentication server did not start'); await new Promise((r) => setTimeout(r, 100)); }
  return { api: API, site: SITE, key: KEY, mail, mails, people, control, tell, db: (q, a) => admin.query(q, a).then((r) => r.rows), stop };
}
export async function stop() {
  if (auth) auth.kill(); for (const l of lines) l.sock.destroy(); [post, google, gateway, site].forEach((s) => { s.close(); s.closeAllConnections?.(); }); await Promise.all([pool.end(), admin.end()]).catch(() => {});
}
