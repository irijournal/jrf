/* Outlines for the historical maps, made from Natural Earth (public domain).
   node tools/maps.mjs <folder with the Natural Earth geojson files> <path of the mapshaper package>
   Files needed: ne_10m_admin_1_states_provinces, ne_10m_rivers_lake_centerlines (github.com/nvkelso/natural-earth-vector).
   Present provinces are joined to the states of the nineteenth century, so the old borders are approximate. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const [dir, ms] = process.argv.slice(2), shaper = createRequire(join(ms, 'x.js'))('mapshaper'), OUT = join(dirname(fileURLToPath(import.meta.url)), '../src/content/shared');
const S = (s) => new Set(s.split(' '));
/* ---------- which province belongs to which piece ---------- */
const IT = { pie: S('VB CN TO AT VC NO AL BI AO'), lig: S('IM SP GE SV'), sar: S('CI SS NU OT OR VS CA OG'), lom: S('VA CO SO BG BS CR MN MI LC MB LO PV'), ven: S('BL VE PD RO VI VR TV UD PN'), aut: S('BZ TN GO TS'), par: S('PR PC'), mod: S('MO RE MS'), rom: S('BO FE RA FC RN'), mar: S('PU AN MC FM AP'), umb: S('TR PG'), laz: S('LT RM VT RI FR'), tus: S('GR LI PI LU SI AR FI PT PO'), sic: S('TP ME PA AG CL RG SR CT EN') };
const RO_HUN = S('SM AR BH TM CS CJ BN SJ HD CV BV SB MS HR AB MM'), DE = { BY: 'bav', BW: 'bad', SN: 'sax', TH: 'thu', SH: 'sho', NI: 'han', HB: 'han', HH: 'ham', HE: 'hes', RP: 'rhp', SL: 'prw', NW: 'prw', BB: 'pre', BE: 'pre', ST: 'pre', MV: 'mec' };
const PL = { ZP: 'pre', PM: 'pre', KP: 'pre', WP: 'pre', LB: 'pre', DS: 'pre', OP: 'pre', SL: 'pre', WN: 'pre', PK: 'gal', MA: 'gal', MZ: 'pol', LD: 'pol', LU: 'pol', SK: 'pol', PD: 'pol' };
const GR_NORTH = S('GR-A GR-B GR-C GR-D GR-E GR-F GR-G GR-H GR-K GR-M GR-69 GR-I');
const REST = { PRT: 'prt', ESP: 'esp', AND: 'esp', GIB: 'esp', NLD: 'nld', BEL: 'bel', LUX: 'nld', CHE: 'che', LIE: 'che', DNK: 'dnk', NOR: 'swe', SWE: 'swe', FIN: 'fin', ALD: 'fin', AUT: 'aut', CZE: 'aut', SVN: 'aut', HUN: 'hun', SVK: 'hun', HRV: 'hun', BIH: 'bih', MNE: 'mne', ALB: 'alb', MKD: 'mkd', KOS: 'kos', BGR: 'bgr', TUR: 'tur', CYP: 'tur', CYN: 'tur', EST: 'rus', LVA: 'rus', LTU: 'rus', BLR: 'rus', MDA: 'rus', RUS: 'rus', MCO: 'nic', SMR: 'smr', VAT: 'laz', MLT: 'mlt', IRL: 'ire', IMN: 'eng' };
function unit(p) {
  const a = p.adm0_a3, c = String(p.iso_3166_2 || '').split('-').pop();
  if (a === 'GBR') return { Scotland: 'sco', Wales: 'wal', 'Northern Ireland': 'ire', England: 'eng' }[p.geonunit] || null;
  if (a === 'FRA') return { 73: 'sav', 74: 'sav', '06': 'nic', 67: 'als', 68: 'als', 57: 'als', GP: null, GF: null, MQ: null, YT: null, RE: null }[c] === undefined ? 'fra' : { 73: 'sav', 74: 'sav', '06': 'nic', 67: 'als', 68: 'als', 57: 'als' }[c] || null;
  if (a === 'ITA') { for (const k in IT) if (IT[k].has(c)) return k; return 'nap'; }
  if (a === 'DEU') return DE[c]; if (a === 'POL') return PL[c];
  if (a === 'ROU') return RO_HUN.has(c) ? 'hun' : 'rou';
  if (a === 'SRB') return /^0[1-7]$/.test(c) ? 'hun' : 'srb';
  if (a === 'UKR') return c === '21' ? 'hun' : ['46', '26', '61', '77'].includes(c) ? 'gal' : 'rus';
  if (a === 'RUS' && c === 'KGD') return 'pre';
  if (a === 'GRC') { const y = p.latitude, x = p.longitude; return y > 39.1 || y < 35.8 || x > 25.6 ? 'grn' : 'grs'; }
  return REST[a] || (p.longitude > -12 && p.longitude < 50 && p.latitude > 28 && p.latitude < 72 ? 'zz' : null);
}
const poly = (id, pts) => ({ type: 'Feature', properties: { u: id }, geometry: { type: 'Polygon', coordinates: [pts.concat([pts[0]])] } });
const CUT = { hss: poly('hss', [[7.9, 49.2], [9.6, 49.2], [9.6, 50.0], [8.9, 50.08], [8.45, 50.03], [8.2, 50.04], [7.9, 50.04]]), pal: poly('pal', [[6.9, 48.8], [7.3, 49.55], [7.7, 49.74], [7.86, 49.97], [8.5, 50.05], [8.8, 48.8]]), pom: poly('pom', [[12.4, 55], [12.55, 54.3], [12.75, 54.1], [13.0, 53.85], [13.35, 53.65], [13.75, 53.35], [14.8, 53.1], [14.8, 55]]) };
const run = (cmd, input) => shaper.applyCommands(cmd, input);

const a1 = JSON.parse(readFileSync(join(dir, 'ne_10m_admin_1_states_provinces.geojson'))); const feats = [];
for (const f of a1.features) { const p = f.properties, u = f.geometry && unit(p); if (!u) continue; feats.push({ type: 'Feature', properties: { u }, geometry: f.geometry }); }
const box = '-12.5,33.5,46,66', proj = '+proj=lcc +lat_1=40 +lat_2=60 +lat_0=50 +lon_0=13 +datum=WGS84';
const input = { 'a.json': JSON.stringify({ type: 'FeatureCollection', features: feats }), 'hss.json': JSON.stringify(CUT.hss), 'pal.json': JSON.stringify(CUT.pal), 'pom.json': JSON.stringify(CUT.pom), 'riv.json': readFileSync(join(dir, 'ne_10m_rivers_lake_centerlines.geojson')) };
/* split three present states along old borders, then join, project, thin and clip */
const cutUp = (from, cut, inside, outside) => run(`-i a.json ${cut}.json combine-files snap -target a -filter 'u==="${from}"' + name=h -clip source=${cut} + name=h1 -each 'u="${inside}"' -target h -erase source=${cut} -each 'u="${outside}"' -o h.json target=h -o h1.json target=h1`, { 'a.json': input['a.json'], [cut + '.json']: input[cut + '.json'] });
const [r1, r2, r3] = [await cutUp('hes', 'hss', 'hss', 'hes'), await cutUp('rhp', 'pal', 'pal', 'prw'), await cutUp('mec', 'pom', 'pre', 'mec')];
const parts = [r1, r2, r3].flatMap((r) => ['h.json', 'h1.json'].flatMap((k) => JSON.parse(r[k]).features));
const whole = { type: 'FeatureCollection', features: feats.filter((f) => !['hes', 'rhp', 'mec'].includes(f.properties.u)).concat(parts) };
const r = await run(`-i w.json snap snap-interval=0.002 -clip bbox=${box} -dissolve2 u  -proj '${proj}' -simplify visvalingam weighted interval=3200 keep-shapes -filter-islands min-area=260000000 remove-empty -o e.json format=geojson precision=1`, { 'w.json': JSON.stringify(whole) });
const rv = await run(`-i riv.json -filter '["Rhine","Danube","Elbe","Po","Oder","Vistula","Rhein","Donau"].indexOf(name)>-1' -clip bbox=${box} -dissolve fields=name -proj '${proj}' -simplify visvalingam weighted interval=4000 -o r.json format=geojson precision=1`, { 'riv.json': input['riv.json'] });
const E = JSON.parse(r['e.json']), R = JSON.parse(rv['r.json']);
/* ---------- projected metres to the drawing ---------- */
const proj1 = async (pts) => { const g = { type: 'FeatureCollection', features: Object.entries(pts).map(([k, v]) => ({ type: 'Feature', properties: { k }, geometry: { type: 'Point', coordinates: v } })) }; const o = await run(`-i p.json -proj '${proj}' -o o.json format=geojson precision=1`, { 'p.json': JSON.stringify(g) }); return Object.fromEntries(JSON.parse(o['o.json']).features.map((f) => [f.properties.k, f.geometry.coordinates])); };
const corner = await proj1({ w: [-10.8, 46], e: [39.5, 46], n: [13, 61.2], s: [13, 35.2] }), x0 = corner.w[0], x1 = corner.e[0], y1 = corner.n[1], y0 = corner.s[1], W = 1000, k = W / (x1 - x0), H = Math.round((y1 - y0) * k), X = (x) => Math.round((x - x0) * k * 10) / 10, Y = (y) => Math.round((y1 - y) * k * 10) / 10;
const ring = (c) => { let s = '', px, py; c.forEach((q, i) => { const x = X(q[0]), y = Y(q[1]); if (i && x === px && y === py) return; s += (i ? (s.endsWith('L') ? '' : 'L') : 'M') + x + ' ' + y; px = x; py = y; }); return s; };
const inside = (c) => c.some((q) => { const x = X(q[0]), y = Y(q[1]); return x > -60 && x < W + 60 && y > -60 && y < H + 60; });
const reg = {}, back = [];
E.features.forEach((f) => { const ps = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).filter((p) => inside(p[0])), d = ps.map((p) => p.map((c) => ring(c.slice(0, -1)) + 'Z').join('')).join(''); if (!d) return; if (f.properties.u === 'zz') { back.push(d); return; } reg[f.properties.u] = { d }; });
const LABEL = { eng: [-1.5, 52.6], sco: [-4.3, 56.9], wal: [-3.8, 52.3], ire: [-7.9, 53.2], fra: [2.3, 46.8], als: [7.35, 48.55], sav: [6.45, 45.85], nic: [7.05, 44.05], esp: [-3.8, 40.2], prt: [-8.2, 39.7], nld: [5.6, 52.3], bel: [4.6, 50.6], che: [8.1, 46.75], dnk: [9.2, 56.1], swe: [14.6, 59.2], fin: [25.5, 61], prw: [7.4, 51.35], pre: [16.2, 52.7], pal: [7.8, 49.35], han: [9.3, 52.75], sho: [9.7, 54.2], ham: [10, 53.55], mec: [12.2, 53.75], hes: [9.2, 50.75], hss: [8.7, 49.8], thu: [11, 50.9], sax: [13.3, 51.05], bav: [11.6, 48.9], bad: [9.1, 48.5], aut: [14.9, 48.4], hun: [20.3, 47], gal: [23.6, 49.6], lom: [9.8, 45.6], ven: [12.1, 45.75], pie: [7.9, 44.9], lig: [8.9, 44.45], sar: [9.05, 40.1], par: [9.9, 44.7], mod: [10.8, 44.45], rom: [11.7, 44.5], mar: [13.2, 43.3], umb: [12.5, 42.95], laz: [12.6, 41.9], tus: [11.2, 43.4], nap: [15.6, 40.9], sic: [14.1, 37.6], smr: [12.45, 43.94], pol: [21.2, 51.9], rus: [30.5, 53.5], rou: [26.3, 44.9], srb: [21, 43.9], mne: [19.2, 42.8], bih: [17.8, 44.2], alb: [20, 41.1], mkd: [21.7, 41.6], kos: [20.9, 42.6], bgr: [25.2, 42.7], grs: [22.3, 38.2], grn: [22, 39.9], tur: [32, 39.2], mlt: [14.4, 35.9] };
const SMALL = S('als sav nic wal pal ham mec hes hss thu sax bad lom ven pie lig par mod rom mar umb laz tus smr mne alb mkd kos grn sho bel nld che');
const lp = await proj1(LABEL); for (const id in reg) if (lp[id]) { reg[id].c = [X(lp[id][0]), Y(lp[id][1])]; if (SMALL.has(id)) reg[id].s = 1; }
const PLACES = { paris: [2.35, 48.86], london: [-0.12, 51.5], vienna: [16.37, 48.21], berlin: [13.4, 52.52], frankfurt: [8.68, 50.11], versailles: [2.13, 48.8, 'l'], brussels: [4.35, 50.85], turin: [7.68, 45.07, 'l'], rome: [12.5, 41.9, 'l'], genoa: [8.93, 44.41], marseille: [5.37, 43.3], bern: [7.45, 46.95], zweibruecken: [7.36, 49.25], constantinople: [28.98, 41.01], athens: [23.73, 37.98], chios: [26.05, 38.37], warsaw: [21.01, 52.23], budapest: [19.04, 47.5], prague: [14.42, 50.08], hamburg: [9.99, 53.55], nuremberg: [11.08, 49.45], leipzig: [12.37, 51.34], palermo: [13.36, 38.12], naples: [14.25, 40.85, 'l'], milan: [9.19, 45.46], venice: [12.33, 45.44], sarajevo: [18.41, 43.86], petersburg: [30.32, 59.94], silesia: [16.6, 50.75], dublin: [-6.26, 53.35], edinburgh: [-3.19, 55.95], waterloo: [4.4, 50.68], sedan: [4.94, 49.7], koeniggraetz: [15.83, 50.21], hanau: [8.92, 50.13] };
const pp = await proj1(Object.fromEntries(Object.entries(PLACES).map(([a, b]) => [a, b.slice(0, 2)]))), pl = {}; for (const id in pp) pl[id] = [X(pp[id][0]), Y(pp[id][1])].concat(PLACES[id][2] ? [PLACES[id][2]] : []);
const RID = { Rhine: 'r-rhine', Rhein: 'r-rhine', Danube: 'r-danube', Donau: 'r-danube', Elbe: 'r-elbe', Po: 'r-po', Oder: 'r-oder', Vistula: 'r-vistula' }, riv = R.features.map((f) => ({ id: RID[f.properties.name], d: (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates).map(ring).join('') }));
writeFileSync(join(OUT, 'europe.js'), '/* Written by tools/maps.mjs from Natural Earth, public domain */\nexport default ' + JSON.stringify({ w: W, h: H, fs: 15, reg, pl, riv, back }) + ';\n');
console.log(Object.keys(reg).length, 'regions', Object.keys(pl).length, 'places', 'height', H, 'missing label', Object.keys(reg).filter((x) => !reg[x].c).join(), 'missing region', Object.keys(LABEL).filter((x) => !reg[x]).join(), Math.round(readFileSync(join(OUT, 'europe.js')).length / 1024) + ' KB');
