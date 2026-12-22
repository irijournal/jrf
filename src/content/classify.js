/* Which topic each fact table, dynasty, map layer and dated event belongs to. Mastery by topic depends on this file.
   A table that spans several topics is left out on purpose: its questions then count towards the unit only. */
(function (J) {
  'use strict';
  var C = (J.CLASS = {});
  C.pairs = {
    'anc-books': 'h2-gupc', 'med-books': 'h4-src', travellers: 'h4-src', 'hrp-river': 'h1-hrp', 'hrp-feature': 'h1-hrp', 'hrp-excav': 'h1-hrp', councils: 'h1-het', 'council-kings': 'h1-het', tirthankara: 'h1-het', darshana: 'h1-het',
    edicts: 'h2-ash', tinai: 'h2-sang', 'early-terms': 'h3-econ', 'temple-dyn': 'h3-rel', capitals: 'h3-char',
    'med-admin': 'h5-madm', 'med-reform': 'h5-madm', factories: 'h5-trade', monuments: 'h6-arch', monuments2: 'h6-arch', 'sufi-place': 'h6-sufi', 'sufi-order': 'h6-sufi', 'bhakti-region': 'h6-bhak', doctrine: 'h6-bhak', painters: 'h6-paint', music: 'h6-paint',
    'acts-year': 'h7-adm', rev1857: 'h7-1857', 'treaties-year': 'h7-bri', 'treaty-war': 'h7-bri', 'mod-year': 'h7-bri',
    orgs: 'h8-soc', papers: 'h8-wom', rebels: 'h8-move', rebels2: 'h8-move', women: 'h8-wom',
    inc: 'h9-inc', plans: 'h9-post', 'post47-year': 'h9-post', 'ca-committees': 'h9-post', 'ind-historians': 'h10-ind',
    'p1-abbr': 'p1-ict', 'p1-ict-terms': 'p1-ict', 'p1-env-year': 'p1-env', 'p1-env-subject': 'p1-env', 'p1-pollution': 'p1-env', 'p1-he-year': 'p1-he', 'p1-polity': 'p1-he', 'p1-theory': 'p1-comm', 'p1-learning': 'p1-teach', 'p1-teach-terms': 'p1-teach', 'p1-res-terms': 'p1-res', 'p1-logic': 'p1-logic'
  };
  C.dyn = {};
  var D = {
    'h2-mag': 'haryanka shishunaga nanda', 'h2-mau': 'maurya', 'h2-pm': 'shunga kanva indogreek shaka kushana', 'h2-sat': 'satavahana', 'h2-gup': 'gupta vakataka', 'h2-har': 'pushyabhuti',
    'h3-dec1': 'badami vengi rashtrakuta kalyani kadamba westernganga', 'h3-dec2': 'hoysala yadava kakatiya', 'h3-south': 'pallava chola pandya', 'h3-east': 'pala sena varman', 'h3-wn': 'pratihara paramara chandela chahamana gahadavala kalachuri chaulukya maitraka', 'h3-arab': 'ghaznavid hindushahi',
    'h4-ds1': 'mamluk', 'h4-ds2': 'khalji', 'h4-ds3': 'tughlaq sayyid lodi', 'h4-mug1': 'sur', 'h4-mug2': 'mughal', 'h4-vij': 'easternganga gajapati vijayanagara bahmani adilshahi qutbshahi nizamshahi', 'h4-mar': 'chhatrapati peshwa',
    'h5-front': 'safavid', 'h6-sikh': 'sikhguru', 'h7-bri': 'bengalnawab awadh nizam mysore sikhempire durrani', 'h7-adm': 'governorgeneral', 'h9-post': 'primeminister'
  };
  Object.keys(D).forEach(function (t) { D[t].split(' ').forEach(function (d) { C.dyn[d] = t; }); });
  C.layers = { pre: 'h1-neo', hrp: 'h1-hrp', mjp: 'h1-mjp', ash: 'h2-ash', bud: 'h2-art', port: 'h2-trade', emed: 'h3-char', eur: 'h7-eur', r57: 'h7-1857', move: 'h8-move', nat: 'h9-gan' };

  /* Events: a word in the description decides first, then the year (up to and including the one given) */
  var EV = {
    H1: [[/Rajatarangini/, 'h1-lit'], [/Prinsep/, 'h1-src'], [/Meluhha|Decline/, 'h1-hrp2'], [-7000, 'h1-neo'], [-1900, 'h1-hrp'], [-1380, 'h1-ved'], [-1000, 'h1-lved'], [-600, 'h1-mjp'], [9999, 'h1-het']],
    H2: [[/Aryabhat|Brahmagupta/, 'h2-gupc'], [/monsoon/, 'h2-trade'], [/Satakarni/, 'h2-sat'], [-323, 'h2-mag'], [-305, 'h2-mau'], [-250, 'h2-ash'], [150, 'h2-pm'], [532, 'h2-gup'], [9999, 'h2-har']],
    H3: [[/Mahmud|Ghazn|Sindh|Sulaiman|Alberuni|Subuktigin/, 'h3-arab'], [/Bengal/, 'h3-east'], [/Shankara/, 'h3-rel'], [/Pratihara/, 'h3-wn'], [/Chola|Uttaramerur|Takkolam|Brihadishvara|Vatapi|Kulottunga/, 'h3-south'], [/Chennakeshava/, 'h3-dec2'], [9999, 'h3-dec1']],
    H4: [[/Vijayanagara|Bahmani|Gawan|Krishnadevaraya|Talikota|Charminar/, 'h4-vij'], [/Shivaji|Purandar|Sambhaji|Peshwa|Maratha|Palkhed|Third Battle of Panipat/, 'h4-mar'], [1266, 'h4-ds1'], [1311, 'h4-ds2'], [1504, 'h4-ds3'], [1545, 'h4-mug1'], [1707, 'h4-mug2'], [9999, 'h4-mug3']],
    H5: [[/Dahsala/, 'h5-madm'], [9999, 'h5-front']],
    H6: [[/Alai|Fatehpur|Taj/, 'h6-arch'], [/Tulsidas/, 'h6-bhak'], [9999, 'h6-sikh']],
    H7: [[/Regulating|Charter Act|Pitt|Hastings|Proclamation|Durbar|self-government/, 'h7-adm'], [/Councils Act|Minto|1935/, 'h7-const'], [/Vellore|Revolt of 1857/, 'h7-1857'], [/Nizam/, 'h7-bri'], [1751, 'h7-eur'], [/Wandiwash/, 'h7-eur'], [9999, 'h7-bri']],
    H8: [[/famine;|famine$/, 'h8-urb'], [/Gazette|Press Act|sati|Consent/, 'h8-wom'], [/Settlement|Ryotwari|Mahalwari/, 'h8-land'], [/Kol|Santhal|Indigo|Ulgulan|Moplah|Kisan/, 'h8-move'], [/railway|Factory/, 'h8-ind'], [/Naoroji/, 'h8-econ'], [9999, 'h8-soc']],
    H9: [[/Kakori|Communal Award|Socialist|Muslim League/, 'h9-left'], [/Champaran|Kheda|Gandhi returns/, 'h9-gan'], [1885, 'h9-inc'], [1918, 'h9-swad'], [1934, 'h9-gan'], [1947, 'h9-ind'], [9999, 'h9-post']],
    H10: [[/Subaltern/, 'h10-ind'], [1377, 'h10-anc'], [1824, 'h10-ren'], [9999, 'h10-phil']]
  };
  C.event = function (e) { var l = EV[e.u] || []; for (var i = 0; i < l.length; i++) if (typeof l[i][0] === 'number' ? e.y <= l[i][0] : l[i][0].test(e.t)) return l[i][1]; return ''; };

  /* Historiography questions follow the school of the historian concerned */
  var S = {};
  [['h10-anc', 'greek chinese church islamic'], ['h10-ren', 'renaissance erudite enlight romantic rankean positivist whig'], ['h10-phil', 'speculative marxist idealist analytic relativist annales micro cultural postmodern postcolonial gender global quant']].forEach(function (x) { x[1].split(' ').forEach(function (s) { S[s] = x[0]; }); });
  function of(x) { return !x ? '' : x.r === 'I' ? 'h10-ind' : /^(vico|hegel|herder)$/.test(x.id) ? 'h10-ren' : S[x.s[0]] || ''; }
  /* hand-written questions of extraq.js by position */
  C.extra = {};
  [['h1-hrp', 0, 1, 2], ['h1-pre', 3], ['h1-het', 4], ['h1-mjp', 5, 6], ['h1-ved', 7], ['h1-neo', 8], ['h2-mau', 9], ['h2-ash', 10, 11], ['h2-sat', 12, 13], ['h2-gupc', 14], ['h2-pm', 15], ['h2-gup', 16, 17], ['h2-trade', 18], ['h2-har', 19],
    ['h3-dec1', 20, 21], ['h3-south', 22], ['h3-char', 23, 24, 25], ['h3-rel', 26, 27], ['h3-arab', 28], ['h4-mug2', 29], ['h4-ds3', 30], ['h4-vij', 31, 32], ['h4-mar', 33, 36, 37], ['h4-src', 34], ['h4-mug1', 35], ['h5-sadm', 38, 40], ['h5-econ', 39], ['h5-madm', 41, 42, 43], ['h5-dadm', 44], ['h5-trade', 45, 46],
    ['h6-sufi', 47, 48, 49, 53], ['h6-arch', 50, 51], ['h6-paint', 52], ['h6-bhak', 54], ['h7-bri', 55, 56], ['h7-adm', 57, 58, 59], ['h8-land', 60, 65], ['h8-econ', 61], ['h8-soc', 62, 64], ['h8-move', 63], ['h9-gan', 66, 71], ['h9-inc', 67], ['h9-post', 68, 69], ['h9-ind', 70],
    ['h10-meth', 72], ['h10-phil', 73, 74, 75], ['h10-ind', 76], ['p1-teach', 77], ['p1-res', 78], ['p1-comm', 79], ['p1-logic', 80], ['p1-ict', 81, 82], ['p1-env', 83], ['p1-he', 84]].forEach(function (x) { x.slice(1).forEach(function (i) { C.extra[i] = x[0]; }); });
  C.historian = of;
  C.histo = function (p) {
    var H = J.H, x = null; if (!H) return '';
    if (p[0] === 'rw') x = (H.works[+p[1]] || {}).h; else if (p[0] === 'ry') x = (H.exact[+p[1]] || {}).h; else if (p[0] === 'ra' || p[0] === 'rs') x = H.byId[p[1]];
    else if (p[0] === 'rk' || p[0] === 'rkm') x = H.byId[(J.hConcepts[+p[1]] || {}).h]; else if (p[0] === 'rq') x = (H.quotes[+p[1]] || {}).h;
    else if (p[0] === 'rn') return (H.school[p[1]] || {}).r === 'I' ? 'h10-ind' : S[p[1]] || '';
    else if (p[0] === 'rc' || p[0] === 'rt') return p[1] === 'I' ? 'h10-ind' : ''; else if (p[0] === 'rm') return /I$/.test(p[1]) ? 'h10-ind' : '';
    return of(x);
  };
})(window.JRF);
