/* Hindi in Mangal. Mangal belongs to Microsoft and may not travel with a website, so the page takes the copy installed on
   the reader's own computer; where there is none, the free Lohit Devanagari stays. The letters of the two differ in size,
   while the whole layout (and the line from which titles hang) expects the upper line at .65 of the type size: Mangal is
   therefore measured once and scaled to that height. The factor is kept on the device, so later visits start with it. */
import { D, saveDevice } from './store.js';

const RANGE = 'U+0900-097F, U+1CD0-1CFF, U+200C-200D, U+25CC, U+A8E0-A8FF', TOP = 0.65;
const rule = (k) => [['100 599', "local('Mangal')"], ['600 900', "local('Mangal Bold'), local('Mangal-Bold')"]].map(([w, src]) => `@font-face { font-family: 'Mangal Here'; font-weight: ${w}; src: ${src}; unicode-range: ${RANGE}; size-adjust: ${k}%; }`).join('\n');
let sheet = null;
const put = (k) => { if (!sheet) { sheet = document.createElement('style'); document.head.append(sheet); } sheet.textContent = k ? rule(k) : ''; };

/* percentage that brings the upper line of "न" to the height the layout expects; 0 when the measure makes no sense */
export const factor = (height, size) => { const h = height / size; return h > 0.3 && h < 1.1 ? Math.round((TOP / h) * 1000) / 10 : 0; };

export function mangal() {
  if (D.mangal) put(D.mangal);
  if (typeof FontFace === 'undefined' || !document.fonts) return;
  const f = new FontFace('Mangal Measure', "local('Mangal')");
  f.load().then(() => { document.fonts.add(f); const c = document.createElement('canvas').getContext('2d'); c.font = "200px 'Mangal Measure'"; return factor(c.measureText('न').actualBoundingBoxAscent, 200); }, () => 0)
    .then((k) => { document.fonts.delete(f); if (k !== (D.mangal || 0)) { D.mangal = k; saveDevice(); put(k); } });
}
