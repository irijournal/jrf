// Draws the PNG icons and the sharing card from the emblem in src/brand.js. Run it after the emblem or the name changes:
//   node tools/icons.mjs
// It needs Playwright with Chromium, which the ordinary build does not.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './manifest.mjs';
import { brand } from './content.mjs';
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || '/opt/node22/lib/node_modules/x.js')('playwright');
const B = brand(), out = join(root, 'icons'); mkdirSync(out, { recursive: true });
const font = (n) => `url(data:font/woff2;base64,${readFileSync(join(root, 'src/fonts', n + '.woff2')).toString('base64')})`;
const b = await chromium.launch(), page = await b.newPage();
async function draw(name, w, h, html, clear) { await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${html}`); await page.evaluate(() => document.fonts.ready); writeFileSync(join(out, name), await page.screenshot({ omitBackground: !!clear })); }
for (const n of [32, 192, 512]) await draw(`icon-${n}.png`, n, n, B.emblem({ size: n }), true);
await draw('icon-180.png', 180, 180, B.emblem({ size: 180, bleed: true }));
await draw('maskable-512.png', 512, 512, `<div style="width:512px;height:512px;background:#3770BF;display:grid;place-items:center">${B.emblem({ size: 400, bleed: true })}</div>`);
await draw('card.png', 1200, 630, `<style>@font-face{font-family:H;src:${font('inter-tight')};font-weight:100 900}@font-face{font-family:S;src:${font('sansita-swashed')};font-weight:300 900}@font-face{font-family:I;src:${font('inter')};font-weight:100 900}</style>
<div style="width:1200px;height:630px;background:#F3F6FF;color:#0B1E3A;display:grid;grid-template-rows:auto 1fr auto">
<div style="display:flex;align-items:center;gap:22px;padding:56px 64px 0"><span style="font:700 92px/1 S">${B.words[0]}</span>${B.emblem({ size: 96 })}<span style="font:900 92px/1 H;letter-spacing:-.04em">${B.words[2]}</span></div>
<div style="padding:34px 64px 0;font:900 74px/1.02 H;letter-spacing:-.035em;color:#3770BF;max-width:1000px">${B.invitation.replace(/\.$/, '')}.</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);height:128px;font:700 30px/1 I"><div style="background:#fff;padding:30px 0 0 64px">Study</div><div style="background:#CEF26D;padding:30px 0 0 30px">Practice</div><div style="background:#3770BF;color:#fff;padding:30px 0 0 30px">Research</div><div style="background:#8DC2FF;padding:30px 0 0 30px">Analytics</div></div></div>`);
await b.close(); console.log('icons written to icons/');
