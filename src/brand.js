/* Brand configuration. This is the only file that defines the name, the marks, the palette and the public links.
   The app loads it before every other script, and tools/build.mjs reads it to write index.html, the manifest,
   the icons, the lectures page and the README. To rename the platform, edit this file and run the build. */
(function (root) {
  'use strict';
  var J = (root.JRF = root.JRF || {});

  /* Emblem: a control key carrying a plus sign. The upright stroke is a pillar with its capital and base;
     the horizontal stroke is a palm-leaf folio with the two string holes of an Indian manuscript. */
  function emblem(o) {
    o = o || {};
    var key = o.key || '#3770BF', edge = o.edge || '#24529A', pillar = o.pillar || '#FFFFFF', leaf = o.leaf || '#CEF26D';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"' + (o.size ? ' width="' + o.size + '" height="' + o.size + '"' : '') + (o.attrs ? ' ' + o.attrs : '') + '>' +
      (o.bleed ? '<rect width="64" height="64" fill="' + key + '"/>' : '<rect x="2" y="5" width="60" height="57" rx="15" fill="' + edge + '"/><rect x="2" y="2" width="60" height="55" rx="15" fill="' + key + '"/>') +
      '<g transform="translate(0 ' + (o.bleed ? 2.5 : 0) + ')"><path fill="' + pillar + '" d="M22 9h20v5h-3.5v31H42v5H22v-5h3.5V14H22z"/>' +
      '<rect x="8" y="23" width="48" height="13" rx="2.5" fill="' + leaf + '"/>' +
      '<circle cx="17.5" cy="29.5" r="2.3" fill="' + key + '"/><circle cx="46.5" cy="29.5" r="2.3" fill="' + key + '"/></g></svg>';
  }

  J.BRAND = {
    name: 'ctrl + JRF',
    words: ['ctrl', '+', 'JRF'],            // drawn as: swash lettering, emblem, heavy grotesque
    slug: 'ctrl-jrf',                       // file names, calendar ids, cache names
    descriptor: 'History Examination & Research Platform',
    subject: 'UGC NET History, subject code 06',
    invitation: 'A more rigorous way to prepare for History.',
    summary: 'Structured syllabus study, historiographical debates, source-based practice and adaptive revision for UGC NET History (code 06) and Paper 1.',
    affiliation: 'ctrl + JRF is an independent educational platform for UGC NET History preparation. It is not affiliated with or endorsed by the National Testing Agency or the University Grants Commission.',
    maintainer: 'an independent project maintained in the open through its public repository',
    links: {
      site: 'https://irijournal.github.io/jrf/',
      app: 'https://claude.ai/artifact/GUjnQpvVgo2QwgUvMNEW5N',
      repo: 'https://github.com/irijournal/jrf',
      issues: 'https://github.com/irijournal/jrf/issues',
      nta: 'https://ugcnet.nta.nic.in/'
    },
    edition: '2027.1',
    theme: { light: '#F3F6FF', bar: '#3770BF', dark: '#081426' },
    storage: {
      key: 'ctrl-jrf-v1',
      legacy: ['jrf-sadhana-v1'],           // read once so that earlier progress is carried over; never written to again
      registry: 'jrf-accounts-v1'
    },
    emblem: emblem
  };
})(typeof window !== 'undefined' ? window : globalThis);
