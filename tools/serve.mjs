/* Small static server for docs/: node tools/serve.mjs [port] */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(fileURLToPath(new URL('..', import.meta.url)), 'docs'), T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
export function serve(port = 0) { return new Promise((ok) => { const s = createServer(async (q, r) => { try { let p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, ''); if (p.endsWith('/')) p += 'index.html'; const f = join(ROOT, p); if (!f.startsWith(ROOT)) throw new Error('outside'); await stat(f); r.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(await readFile(f)); } catch (e) { r.writeHead(404); r.end('not found'); } }); s.listen(port, '127.0.0.1', () => ok({ s, url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() })); }); }
if (process.argv[1] === fileURLToPath(import.meta.url)) { const x = await serve(+process.argv[2] || 4173); console.log(x.url); }
