/* Brand configuration. This is the only file that defines the name, the mark, the palette and the public links.
   The app loads it before every other script, and tools/build.mjs reads it to write index.html, the manifest,
   the icons, the lectures page and the README. To rename the platform, edit this file and run the build. */
(function (root) {
  'use strict';
  var J = (root.JRF = root.JRF || {});

  /* The mark for small places such as a browser tab or a home screen: a plain plus sign and nothing else.
     Everywhere else the name is written out in letters. */
  function mark(o) {
    o = o || {};
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"' + (o.size ? ' width="' + o.size + '" height="' + o.size + '"' : '') + (o.attrs ? ' ' + o.attrs : '') + '>' +
      '<rect width="64" height="64"' + (o.bleed ? '' : ' rx="14"') + ' fill="#3770BF"/><path fill="#FFFFFF" d="M28 14h8v14h14v8H36v14h-8V36H14v-8h14z"/></svg>';
  }

  J.BRAND = {
    name: 'ctrl + JRF',
    words: ['ctrl', '+', 'JRF'],            // drawn as: swash lettering, a plain plus sign, heavy grotesque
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
    edition: '2027.6',
    theme: { light: '#F3F6FF', bar: '#3770BF', dark: '#081426' },
    storage: {
      key: 'ctrl-jrf-v1',
      legacy: ['jrf-sadhana-v1'],           // read once so that earlier progress is carried over; never written to again
      registry: 'jrf-accounts-v1'
    },
    /* The project that holds the accounts (docs/CLOUD-SETUP.md). Both values are meant to be public: the publishable key
       only opens the sign-in and what the database allows each reader to reach. The secret and service-role keys must never
       be written into this repository. Without the two, records stay in the browser and no sign-in is offered.
       With `table` the accounts work in the simple form: the database holds one row for each record (src/cloud/mirror.js).
       Without it the complete form is used, which needs the functions of supabase/migrations in a project of their own. */
    cloud: { url: 'https://aympkmbzjvcxridqigln.supabase.co', key: 'sb_publishable_uzf_JwfZX4-hVwewu4TAlA_hfNOagUv', table: 'jrf_cloud_backups' },
    mark: mark
  };
})(typeof window !== 'undefined' ? window : globalThis);
