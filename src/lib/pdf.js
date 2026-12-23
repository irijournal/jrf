/* Text of a PDF, page by page. The library is loaded only when a book is uploaded. */
export async function extract(file, tell) {
  const lib = await import('pdfjs-dist/legacy/build/pdf.mjs'); globalThis.pdfjsWorker = await import('pdfjs-dist/legacy/build/pdf.worker.mjs');
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), useSystemFonts: true, isEvalSupported: false, disableFontFace: true }).promise, out = [];
  for (let i = 1; i <= doc.numPages; i++) { const p = await doc.getPage(i), c = await p.getTextContent(); let y = null, s = ''; c.items.forEach((x) => { if (!('str' in x)) return; const ny = Math.round(x.transform[5]); if (y != null && Math.abs(ny - y) > 3) s += '\n'; else if (s && !s.endsWith(' ') && x.str && !x.str.startsWith(' ')) s += ''; s += x.str; if (x.hasEOL && !s.endsWith('\n')) s += '\n'; y = ny; }); out.push(s.replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim()); if (tell) tell(i, doc.numPages); p.cleanup(); }
  return out;
}
