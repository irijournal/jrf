window.JRF = window.JRF || {}; JRF.BUNDLE = {"base":"build/","build":"15b62e3a95","needs":{"topics":[],"bank":["topics"],"practice":["bank"],"papers":["practice"],"study":[],"diagrams":["topics"],"atlas":["bank"],"research":["topics"],"scholars":["bank","research"],"visual":["bank","atlas","research"],"chronicle":["visual"],"shelf":["visual","scholars"],"process":["visual","diagrams"],"mapping":["visual"],"minds":["visual","practice"],"vault":["memory"],"memory":["chronicle","shelf","process","mapping","minds","study","practice"],"search":["bank","atlas","diagrams","research"],"lab":["bank","practice","research","atlas"],"analytics":[],"lectures":[],"books":["bank","practice","study"],"pages":[],"desk":["bank","practice","research"],"supabase":[],"cloud":["supabase"],"owner":["cloud","analytics"],"notes-h1":["topics"],"notes-h2":["topics"],"notes-h3":["topics"],"notes-h4":["topics"],"notes-h5":["topics"],"notes-h6":["topics"],"notes-h7":["topics"],"notes-h8":["topics"],"notes-h9":["topics"],"notes-h10":["topics"],"notes-p1":["topics"],"notes-w1":["topics"]}}; JRF.loaded = {};

(function (root) {
'use strict';
var J = (root.JRF = root.JRF || {});
function mark(o) {
o = o || {};
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"' + (o.size ? ' width="' + o.size + '" height="' + o.size + '"' : '') + (o.attrs ? ' ' + o.attrs : '') + '>' +
'<rect width="64" height="64"' + (o.bleed ? '' : ' rx="14"') + ' fill="#3770BF"/><path fill="#FFFFFF" d="M28 14h8v14h14v8H36v14h-8V36H14v-8h14z"/></svg>';
}
J.BRAND = {
name: 'ctrl + JRF',
words: ['ctrl', '+', 'JRF'],
slug: 'ctrl-jrf',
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
legacy: ['jrf-sadhana-v1'],
registry: 'jrf-accounts-v1'
},
cloud: { url: 'https://aympkmbzjvcxridqigln.supabase.co', key: 'sb_publishable_uzf_JwfZX4-hVwewu4TAlA_hfNOagUv', table: 'jrf_cloud_backups' },
mark: mark
};
})(typeof window !== 'undefined' ? window : globalThis);


(function () {
'use strict';
var J = (window.JRF = window.JRF || {});
J.units = J.units || [];
J.topics = J.topics || [];
J.dyn = J.dyn || [];
J.events = J.events || [];
J.pairs = J.pairs || [];
J.places = J.places || [];
J.glossary = J.glossary || [];
J.stories = J.stories || [];
J.extraQ = J.extraQ || [];
var subs = {};
J.on = function (ev, fn) { (subs[ev] = subs[ev] || []).push(fn); };
J.emit = function (ev, data) { (subs[ev] || []).forEach(function (fn) { try { fn(data); } catch (e) { console.error(e); } }); };
function hash(str) {
var h = 2166136261 >>> 0;
for (var i = 0; i < str.length; i++) {
h ^= str.charCodeAt(i);
h = Math.imul(h, 16777619) >>> 0;
}
return h >>> 0;
}
function rng(seed) {
var s = seed >>> 0 || 1;
return function () {
s = (s + 0x6d2b79f5) >>> 0;
var t = s;
t = Math.imul(t ^ (t >>> 15), t | 1);
t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
}
function shuffle(arr, r) {
var a = arr.slice();
for (var i = a.length - 1; i > 0; i--) {
var j = Math.floor(r() * (i + 1));
var t = a[i]; a[i] = a[j]; a[j] = t;
}
return a;
}
J.hash = hash; J.rng = rng; J.shuffle = shuffle;
var L = ['A', 'B', 'C', 'D', 'E', 'F'];
var R = ['I', 'II', 'III', 'IV', 'V', 'VI'];
J.LETTERS = L; J.ROMAN = R;
function placeOptions(correct, distractors, r) {
var uniq = [];
distractors.forEach(function (d) { if (d !== correct && uniq.indexOf(d) < 0) uniq.push(d); });
var opts = shuffle(uniq, r).slice(0, 3);
var pos = Math.floor(r() * (opts.length + 1));
opts.splice(pos, 0, correct);
return { o: opts, a: pos };
}
J.placeOptions = placeOptions;
function permute(n, r) {
var p = []; for (var i = 0; i < n; i++) p.push(i);
return shuffle(p, r);
}
function samePerm(a, b) { for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
function distinctPerms(correct, count, r) {
var out = [correct];
var guard = 0;
while (out.length < count && guard++ < 200) {
var p;
if (r() < 0.6) {
p = correct.slice();
var i = Math.floor(r() * p.length), j = Math.floor(r() * p.length);
if (i === j) continue;
var t = p[i]; p[i] = p[j]; p[j] = t;
} else p = permute(correct.length, r);
if (!out.some(function (x) { return samePerm(x, p); })) out.push(p);
}
return out;
}
J.distinctPerms = distinctPerms;
var Q = (J.Q = {});
Q.mcq = function (q, o, a, ex) { return { k: 'mcq', q: q, o: o, a: a, ex: ex || '' }; };
Q.ar = function (A, Rr, key, ex) {
var o = [
'Both (A) and (R) are true and (R) is the correct explanation of (A)',
'Both (A) and (R) are true but (R) is NOT the correct explanation of (A)',
'(A) is true but (R) is false',
'(A) is false but (R) is true'
];
var q = 'Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).\nAssertion (A): ' + A + '\nReason (R): ' + Rr + '\nIn the light of the above statements, choose the correct answer.';
if (key === 4) { o[3] = 'Both (A) and (R) are false'; return { k: 'ar', q: q, o: o, a: 3, ex: ex || '', parts: { A: A, R: Rr, key: key } }; }
return { k: 'ar', q: q, o: o, a: key, ex: ex || '', parts: { A: A, R: Rr, key: key } };
};
Q.s2 = function (s1, s2, t1, t2, ex) {
var o = [
'Both Statement I and Statement II are true',
'Both Statement I and Statement II are false',
'Statement I is true but Statement II is false',
'Statement I is false but Statement II is true'
];
var a = t1 && t2 ? 0 : !t1 && !t2 ? 1 : t1 ? 2 : 3;
return { k: 's2', q: 'Given below are two statements:\nStatement I: ' + s1 + '\nStatement II: ' + s2 + '\nIn the light of the above statements, choose the most appropriate answer.', o: o, a: a, ex: ex || '', stmts: [s1, s2], truth: [t1, t2] };
};
Q.st = function (stem, stmts, truth, ex) {
var r = rng(hash(stem + stmts.join('|')));
var correct = [];
truth.forEach(function (t, i) { if (t) correct.push(L[i]); });
var label = function (arr) { return arr.length ? (arr.length === 1 ? arr[0] + ' only' : arr.join(', ') + ' only') : 'None of the above'; };
var key = label(correct);
var pool = [];
var n = stmts.length;
for (var mask = 1; mask < (1 << n); mask++) {
var c = []; for (var i = 0; i < n; i++) if (mask & (1 << i)) c.push(L[i]);
if (c.length >= 2 || n <= 3) pool.push(label(c));
}
if (pool.indexOf(key) < 0) pool.push(key);
var po = placeOptions(key, pool, r);
var body = stmts.map(function (s, i) { return L[i] + '. ' + s; }).join('\n');
return { k: 'st', q: stem + '\n' + body + '\nChoose the correct answer from the options given below:', o: po.o, a: po.a, ex: ex || '', stmts: stmts, truth: truth.map(Boolean) };
};
Q.mt = function (stem, left, right, ex, heads) {
var r = rng(hash(stem + left.join('|')));
var n = left.length;
var disp = permute(n, r);
var where = [];
for (var k = 0; k < n; k++) where[disp[k]] = k;
var perms = distinctPerms(where, 4, r);
var fmt = function (p) { return p.map(function (rp, i) { return L[i] + '-' + R[rp]; }).join(', '); };
var correct = fmt(where);
var opts = shuffle(perms.map(fmt), r);
var h = heads || ['List I', 'List II'];
return {
k: 'mt', q: stem, o: opts, a: opts.indexOf(correct), ex: ex || '', pairs: left.map(function (x, i) { return [x, right[i]]; }), codes: where,
table: { h: h, l: left.map(function (x, i) { return L[i] + '. ' + x; }), r: disp.map(function (d, k) { return R[k] + '. ' + right[d]; }) }
};
};
Q.ch = function (stem, items, ex) {
var r = rng(hash(stem + items.join('|')));
var n = items.length;
var disp = permute(n, r);
var order = [];
for (var t = 0; t < n; t++) order.push(disp.indexOf(t));
var perms = distinctPerms(order, 4, r);
var fmt = function (p) { return p.map(function (k) { return L[k]; }).join(', '); };
var correct = fmt(order);
var opts = shuffle(perms.map(fmt), r);
var body = disp.map(function (d, k) { return L[k] + '. ' + items[d]; }).join('\n');
return { k: 'ch', q: (stem || 'Arrange the following in chronological order:') + '\n' + body + '\nChoose the correct answer from the options given below:', o: opts, a: opts.indexOf(correct), ex: ex || '', order: items, letters: order.map(function (k) { return L[k]; }) };
};
var topicById = {}, unitById = {};
J.T = function (t) {
var old = topicById[t.id];
if (old) { for (var k in t) old[k] = t[k]; return old; }
t.idx = J.topics.length; J.topics.push(t); topicById[t.id] = t; return t;
};
J.U = function (u) { if (unitById[u.id]) return unitById[u.id]; J.units.push(u); unitById[u.id] = u; return u; };
J.topic = function (id) { return topicById[id]; };
J.unit = function (id) { return unitById[id]; };
J.coreTopics = function () { return J.topics.filter(function (t) { return !unitById[t.u].extra; }); };
J.unitTopics = function (uid) { return J.topics.filter(function (t) { return t.u === uid; }); };
J.unitLabel = function (u, long) { u = typeof u === 'string' ? unitById[u] : u; if (!u) return ''; if (u.id === 'W1') return 'World history'; return (u.paper === 1 ? 'Paper 1, Unit ' : 'Unit ') + u.n + (long ? ': ' + u.name : ''); };
J.X = J.X || {};
J.explain = function (map) { for (var k in map) J.X[k] = map[k]; };
J.NOTES = J.NOTES || {};
J.note = function (id, n) { J.NOTES[id] = n; };
})();


(function (J) {
'use strict';
var have = (J.loaded = J.loaded || {}), waiting = {};
J.BUNDLE = J.BUNDLE || { base: '', build: '', needs: {} };
function one(name) {
if (have[name]) return Promise.resolve();
if (waiting[name]) return waiting[name];
var deps = (J.BUNDLE.needs || {})[name] || [];
waiting[name] = J.need(deps).then(function () {
if (have[name]) return;
if (!J.BUNDLE.base) throw new Error('The “' + name + '” section is missing from this copy.');
return new Promise(function (ok, fail) {
var s = document.createElement('script');
s.src = J.BUNDLE.base + name + '.js?v=' + J.BUNDLE.build;
s.onload = function () { have[name] = 1; ok(); };
s.onerror = function () { s.remove(); fail(new Error(navigator.onLine === false ? 'You are offline and this section has not been saved on this device yet.' : 'This section could not be downloaded.')); };
document.head.appendChild(s);
});
}).then(function () { delete waiting[name]; J.emit('bundle', name); }, function (e) { delete waiting[name]; throw e; });
return waiting[name];
}
J.need = function (names) {
names = [].concat(names || []);
return Promise.all(names.map(one)).then(function () {});
};
J.ready = function (names) { return [].concat(names || []).every(function (n) { return have[n]; }); };
J.bundleNames = function () { return Object.keys(J.BUNDLE.needs || {}); };
J.prefetch = function (names) {
var go = function () { J.need(names).catch(function () {}); };
if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 1200);
};
})(window.JRF);


(function (J) {
var U = J.U;
U({ id: 'H1', paper: 2, n: 'I', name: 'Sources, Prehistory, Harappa, Vedic, Mahajanapadas', era: 'Ancient',
syl: 'Negotiating the Sources (archaeology, epigraphy, numismatics, dating; literary and foreign accounts). Pastoralism and food production: Neolithic and Chalcolithic. Indus/Harappa civilization. Vedic and later Vedic, Aryan debates, state, varna, iron, Megaliths of South India. Mahajanapadas, monarchies and republics, second urbanization; Jainism, Buddhism, Ajivikas.',
ignou: ['MHI-101 Ancient and Medieval Societies', 'MHI-104 Political Structures in India', 'MHI-105 Indian Economy-1 (to c.1700)', 'MHI-110 Urbanization in India'],
books: ['Upinder Singh ch. 1 to 6'] });
U({ id: 'H2', paper: 2, n: 'II', name: 'Mauryas to Harsha', era: 'Ancient',
syl: 'Rise of Magadha, Alexander, Mauryan polity/society/economy, Asoka’s Dhamma, edicts (language and script), decline, Mauryan art. Indo-Greeks, Sungas, Satavahanas, Kushanas, Saka-Ksatrapas, Sangam age, trade 2nd c. BCE to 3rd c. CE and Roman trade, Mahayana, Kharavela, Gandhara/Mathura/Amaravati. Gupta-Vakataka age: polity, land grants, coins, temples, Puranic Hinduism, Sanskrit, science. Harsha. Salankayanas and Vishnukundins.',
ignou: ['MHI-104 Political Structures', 'MHI-105 Indian Economy-1', 'MHI-106 Social Structures'],
books: ['Upinder Singh ch. 7 to 9'] });
U({ id: 'H3', paper: 2, n: 'III', name: 'Early Medieval India (c. 600 to 1200)', era: 'Early Medieval',
syl: 'Regional kingdoms of Deccan, South, East, West and North India. Administration and legitimation; agrarian economy, land grants, graded land rights; trade, guilds, SE Asia; Vaishnavism and Saivism, temple styles, Tamil Bhakti, Shankara, Madhva, Ramanuja; varna/jati, women, untouchability; agraharas, mathas, mahaviharas, regional languages. State-formation debates (feudal, segmentary, integrative). Arabs, Ghaznavids, Alberuni.',
ignou: ['MHI-104 Political Structures', 'MHI-105 Indian Economy-1', 'MHI-106 Social Structures'],
books: ['Upinder Singh ch. 10', 'Satish Chandra ch. 1 to 5'] });
U({ id: 'H4', paper: 2, n: 'IV', name: 'Sultanate, Mughals, Vijayanagara, Marathas (political)', era: 'Medieval',
syl: 'Sources of medieval history. Delhi Sultanate dynasties and decline. Babur, Humayun, Suris; Akbar to Aurangzeb; later Mughals. Vijayanagara, Bahmanis, Deccan Sultanates, Eastern Gangas and Gajapatis. Marathas: Shivaji, Peshwas, Confederacy, decline.',
ignou: ['MHI-104 Political Structures'],
books: ['Satish Chandra ch. 5 to 20', 'V.D. Mahajan (Sultanate and Mughal parts)'] });
U({ id: 'H5', paper: 2, n: 'V', name: 'Medieval Administration and Economy', era: 'Medieval',
syl: 'Sultanate administration, nature of state, succession. Sher Shah’s reforms; Mughal administration, mansabdari and jagirdari. Vijayanagara, Bahmani, Maratha (Ashta Pradhan). Frontier policy; inter-state relations. Agriculture, irrigation, village economy, peasantry, loans, urbanization. Industries, trade, European trade, ports, hundi, currency, mints, famines, peasant revolts.',
ignou: ['MHI-104 Political Structures', 'MHI-105 Indian Economy-1', 'MHI-110 Urbanization'],
books: ['Satish Chandra ch. 8, 16', 'V.D. Mahajan: Administrative System chapters'] });
U({ id: 'H6', paper: 2, n: 'VI', name: 'Medieval Society and Culture', era: 'Medieval',
syl: 'Social structure; Sufis; Bhakti (Shaivism, Vaishnavism, Shaktism); saints north and south, women saints; Sikh movement. Ruling class, ulema, merchants, Rajput society; rural society; women (zanana, devadasi); education and madrasa. Painting (Mughal, Rajasthani, Pahari, Garhwali), music; Indo-Islamic and Mughal architecture, gardens, Maratha forts, temples.',
ignou: ['MHI-106 Social Structures'],
books: ['Satish Chandra ch. 11, 17', 'V.D. Mahajan ch. 17 to 20 (Bhakti, Sufism, Architecture)'] });
U({ id: 'H7', paper: 2, n: 'VII', name: 'Rise of British Power and Colonial State', era: 'Modern',
syl: 'Sources of modern history. European traders. Expansion of British dominion; relations with Bengal, Oudh, Hyderabad, Mysore, Carnatic, Punjab. Revolt of 1857. Company and Crown administration; paramountcy, civil service, judiciary, police, army; local self-government; constitutional changes 1909 to 1935.',
ignou: ['MHI-109 Indian National Movement', 'MHI-104 Political Structures'],
books: ['Spectrum (Rajiv Ahir) Units 1 to 3'] });
U({ id: 'H8', paper: 2, n: 'VIII', name: 'Colonial Economy and Society in Transition', era: 'Modern',
syl: 'Colonial trade; commercialization, land settlements, indebtedness; de-industrialization, drain, world wars; industry, factory laws, labour; money, banking, railways, post and telegraph; urban centres; famines, epidemics; tribal and peasant movements. Missions; new education; Indian Renaissance; middle class; caste mobility; women’s question; press; languages, literature, painting, music.',
ignou: ['MHI-107 Indian Economy-2 (c.1700 to 2000)', 'MHI-106 Social Structures', 'MHI-110 Urbanization'],
books: ['Spectrum: Economic Impact, Socio-Religious Reform, Peasant/Tribal movements'] });
U({ id: 'H9', paper: 2, n: 'IX', name: 'National Movement and India after 1947', era: 'Modern',
syl: 'Rise of nationalism; INC 1885 to 1920; Swadeshi and Swaraj; Gandhian movements; Bose and INA; middle class; women; Left; depressed classes; communal politics and Pakistan; independence and partition. Integration of states; Ambedkar and Constitution; bureaucracy; education policy; planning; linguistic states; Panchsheel; Emergency; LPG.',
ignou: ['MHI-109 Indian National Movement', 'MHI-107 Indian Economy-2'],
books: ['Spectrum Units 4 to 8 (National Movement, Independence and after)'] });
U({ id: 'H10', paper: 2, n: 'X', name: 'Historical Method, Research and Historiography', era: 'Method',
syl: 'Scope, objectivity and bias, heuristics, criticism, synthesis; auxiliary sciences; science or art; causation and imagination; regional history; research methodology, hypothesis, sources, notes, footnotes, bibliography, plagiarism. Greek, Roman, Church historiography; Renaissance; positivism; Ranke; Marxism; Spengler; Toynbee; post-modernism.',
ignou: ['MHI-103 Historiography and Research Methods'],
books: ['E. Sreedharan, A Textbook of Historiography (whole)', 'E.H. Carr, What is History?'] });
var p1 = [
['P1', 'Teaching Aptitude', 'Teaching: levels (memory, understanding, reflective), characteristics; learner characteristics; factors affecting teaching; methods (teacher-centred vs learner-centred; offline vs online: SWAYAM, SWAYAMPRABHA, MOOCs); teaching support systems; evaluation systems (CBCS, assessment types).'],
['P2', 'Research Aptitude', 'Meaning, types, characteristics; positivism and post-positivism; methods (experimental, descriptive, historical, qualitative, quantitative); steps; thesis and article writing; ICT in research; research ethics.'],
['P3', 'Comprehension', 'A passage with 5 questions to be answered.'],
['P4', 'Communication', 'Meaning, types, characteristics; effective communication; verbal and non-verbal; inter-cultural and group; classroom communication; barriers; mass media and society.'],
['P5', 'Mathematical Reasoning and Aptitude', 'Types of reasoning; number series, letter series, codes, relationships; fractions, time and distance, ratio and proportion, percentage, profit and loss, interest, averages.'],
['P6', 'Logical Reasoning', 'Structure of arguments; deductive and inductive; analogies; Venn diagrams; Indian logic: Pramanas (pratyaksha, anumana, upamana, shabda, arthapatti, anupalabdhi); inference structure; hetvabhasas.'],
['P7', 'Data Interpretation', 'Sources, acquisition and classification of data; quantitative and qualitative data; graphical representation (bar, histogram, pie, table, line); data and governance.'],
['P8', 'Information and Communication Technology (ICT)', 'Terminology, abbreviations; Internet, intranet, e-mail, audio-video conferencing; digital initiatives in higher education; ICT and governance.'],
['P9', 'People, Development and Environment', 'Development and environment, MDGs and SDGs; human-environment interaction; pollution; impacts on health; natural and energy resources; disasters; environmental protection acts and international agreements (Montreal, Rio, Kyoto, Paris, ISA).'],
['P10', 'Higher Education System', 'Institutions of learning in ancient India; evolution post-independence; oriental, conventional and non-conventional programmes; professional/technical/skill education; value education and environmental education; policies, governance and administration.']
];
p1.forEach(function (x, i) {
U({ id: x[0], paper: 1, n: String(i + 1), name: x[1], era: 'Paper 1', syl: x[2], ignou: [], books: [] });
});
U({ id: 'W1', paper: 2, n: 'W', name: 'World history for comparison', era: 'World', extra: true,
syl: 'A supplement to the syllabus. It covers the French and Industrial Revolutions, nationalism, imperialism, the World Wars, the Russian Revolution, the Cold War, decolonisation, and modern China and Japan, so that Indian developments can be compared with events elsewhere.', ignou: ['MHI-102 Modern World'], books: ['Eric Hobsbawm, The Age of Revolution, The Age of Capital, The Age of Empire and Age of Extremes', 'Norman Lowe, Mastering Modern World History'] });
})(window.JRF);

window.JRF.TOPIC_INDEX = 1;
JRF.T({"id":"h1-src","u":"H1","t":"Archaeological sources: exploration, excavation, dating, epigraphy, coins","h":3,"np":12,"nq":6});
JRF.T({"id":"h1-lit","u":"H1","t":"Literary sources and foreign accounts (Greek, Chinese, Arabic)","h":2,"np":10,"nq":5});
JRF.T({"id":"h1-pre","u":"H1","t":"Prehistory: Palaeolithic and Mesolithic","h":1.5,"np":12,"nq":3});
JRF.T({"id":"h1-neo","u":"H1","t":"Neolithic and Chalcolithic: settlement, tools, exchange","h":2.5,"np":14,"nq":5});
JRF.T({"id":"h1-hrp","u":"H1","t":"Harappan civilization I: origin, extent, sites, town planning","h":3,"np":12,"nq":6});
JRF.T({"id":"h1-hrp2","u":"H1","t":"Harappan civilization II: craft, trade, religion, society, decline","h":2.5,"np":12,"nq":5});
JRF.T({"id":"h1-ved","u":"H1","t":"Early Vedic (Rigvedic) age and the Aryan debate","h":2.5,"np":12,"nq":6});
JRF.T({"id":"h1-lved","u":"H1","t":"Later Vedic age: state, varna, iron, philosophy","h":2.5,"np":13,"nq":6});
JRF.T({"id":"h1-meg","u":"H1","t":"Megaliths of South India and iron technology","h":1,"np":6,"nq":2});
JRF.T({"id":"h1-mjp","u":"H1","t":"Mahajanapadas, republics and second urbanization","h":2.5,"np":12,"nq":6});
JRF.T({"id":"h1-het","u":"H1","t":"Heterodox sects: Buddhism, Jainism, Ajivikas and others","h":3,"np":12,"nq":7});
JRF.T({"id":"h2-mag","u":"H2","t":"Rise of Magadha, Persian and Alexander’s invasions","h":2,"np":8,"nq":5});
JRF.T({"id":"h2-mau","u":"H2","t":"Mauryan empire: expansion, polity, society, economy","h":3,"np":10,"nq":6});
JRF.T({"id":"h2-ash","u":"H2","t":"Ashoka’s Dhamma, edicts, language and script","h":2.5,"np":10,"nq":6});
JRF.T({"id":"h2-maud","u":"H2","t":"Mauryan decline; Mauryan art and architecture","h":1.5,"np":6,"nq":3});
JRF.T({"id":"h2-pm","u":"H2","t":"Post-Mauryan north: Shungas, Kanvas, Indo-Greeks, Shakas, Parthians, Kushanas","h":3,"np":14,"nq":7});
JRF.T({"id":"h2-sat","u":"H2","t":"Satavahanas, Kharavela and Jainism","h":2,"np":8,"nq":5});
JRF.T({"id":"h2-sang","u":"H2","t":"Sangam age: literature, polity and society","h":2.5,"np":10,"nq":5});
JRF.T({"id":"h2-trade","u":"H2","t":"Trade and commerce (2nd c. BCE to 3rd c. CE), Roman trade, Mahayana","h":2,"np":9,"nq":4});
JRF.T({"id":"h2-art","u":"H2","t":"Post-Mauryan art: Gandhara, Mathura, Amaravati, stupas and caves","h":1.5,"np":5,"nq":3});
JRF.T({"id":"h2-gup","u":"H2","t":"Gupta-Vakataka age: polity, land grants, revenue, coins","h":3,"np":12,"nq":7});
JRF.T({"id":"h2-gupc","u":"H2","t":"Gupta culture: temples, Puranic Hinduism, Sanskrit, science","h":2.5,"np":12,"nq":5});
JRF.T({"id":"h2-har","u":"H2","t":"Harsha and his times; Salankayanas and Vishnukundins","h":1.5,"np":9,"nq":4});
JRF.T({"id":"h3-dec1","u":"H3","t":"Deccan I: Gangas, Kadambas, Chalukyas (Badami, Vengi, Kalyani), Rashtrakutas","h":3,"np":8,"nq":6});
JRF.T({"id":"h3-dec2","u":"H3","t":"Deccan II: Kakatiyas, Hoysalas, Yadavas","h":1.5,"np":4,"nq":3});
JRF.T({"id":"h3-south","u":"H3","t":"South: Pallavas, Cheras, Cholas, Pandyas","h":3,"np":8,"nq":6});
JRF.T({"id":"h3-east","u":"H3","t":"East: Palas, Senas, Varmans of Kamarupa, Bhaumakaras, Somavamshis","h":2,"np":5,"nq":5});
JRF.T({"id":"h3-wn","u":"H3","t":"West and North: Maitrakas, Chaulukyas, Pratiharas, Kalachuris, Gahadavalas, Paramaras; Tripartite struggle","h":2.5,"np":8,"nq":5});
JRF.T({"id":"h3-char","u":"H3","t":"Early medieval polity: legitimation and state-formation debates","h":2.5,"np":8,"nq":5});
JRF.T({"id":"h3-econ","u":"H3","t":"Agrarian economy, land rights, taxation, coins; trade, towns, guilds, SE Asia","h":2.5,"np":9,"nq":4});
JRF.T({"id":"h3-rel","u":"H3","t":"Brahmanical religions, Bhakti, philosophers, temple styles","h":3,"np":9,"nq":6});
JRF.T({"id":"h3-soc","u":"H3","t":"Society: varna-jati, women, untouchability; education and regional languages","h":2,"np":7,"nq":3});
JRF.T({"id":"h3-arab","u":"H3","t":"Arabs in Sindh, Ghaznavid conquests and Alberuni","h":1.5,"np":8,"nq":4});
JRF.T({"id":"h4-src","u":"H4","t":"Sources of medieval Indian history","h":2.5,"np":7,"nq":6});
JRF.T({"id":"h4-ds1","u":"H4","t":"Ghorids and the early Turkish (Ilbari) Sultans","h":2.5,"np":10,"nq":6});
JRF.T({"id":"h4-ds2","u":"H4","t":"Khaljis: conquests, market control, revenue, army","h":2.5,"np":12,"nq":6});
JRF.T({"id":"h4-ds3","u":"H4","t":"Tughlaqs, Sayyids, Lodis, provincial kingdoms and decline","h":3,"np":11,"nq":7});
JRF.T({"id":"h4-mug1","u":"H4","t":"Babur, Humayun and the Sur interlude","h":2.5,"np":11,"nq":6});
JRF.T({"id":"h4-mug2","u":"H4","t":"Akbar to Aurangzeb: expansion and consolidation","h":4,"np":14,"nq":7});
JRF.T({"id":"h4-mug3","u":"H4","t":"Later Mughals and decline of the Mughal Empire (debates)","h":2,"np":9,"nq":4});
JRF.T({"id":"h4-vij","u":"H4","t":"Vijayanagara, Bahmanis, Deccan Sultanates, Eastern Gangas and Gajapatis","h":3,"np":12,"nq":6});
JRF.T({"id":"h4-mar","u":"H4","t":"Marathas: Shivaji, Peshwas, Confederacy, decline","h":3,"np":11,"nq":6});
JRF.T({"id":"h5-sadm","u":"H5","t":"Sultanate administration, nature of state, iqta, succession","h":2.5,"np":10,"nq":5});
JRF.T({"id":"h5-madm","u":"H5","t":"Sher Shah’s reforms and Mughal administration: mansabdari, jagirdari, land revenue","h":4,"np":11,"nq":7});
JRF.T({"id":"h5-dadm","u":"H5","t":"Deccan administration: Vijayanagara, Bahmani, Maratha","h":2,"np":9,"nq":4});
JRF.T({"id":"h5-front","u":"H5","t":"Frontier policy and inter-state relations (Sultanate and Mughal)","h":1.5,"np":10,"nq":3});
JRF.T({"id":"h5-econ","u":"H5","t":"Agriculture, irrigation, village economy, peasantry, urbanization and demography","h":2.5,"np":8,"nq":3});
JRF.T({"id":"h5-trade","u":"H5","t":"Industries, trade, European trade, hundi, currency, mints, famines and revolts","h":2.5,"np":10,"nq":4});
JRF.T({"id":"h6-sufi","u":"H6","t":"Sufism: orders, beliefs, practices, saints","h":2.5,"np":10,"nq":6});
JRF.T({"id":"h6-bhak","u":"H6","t":"Bhakti movement: Shaivism, Vaishnavism, Shaktism; saints north and south; women saints","h":3,"np":10,"nq":6});
JRF.T({"id":"h6-sikh","u":"H6","t":"Sikh movement: Guru Nanak to the Khalsa","h":2,"np":6,"nq":4});
JRF.T({"id":"h6-soc","u":"H6","t":"Social classes, rural society, women, education and madrasas","h":2,"np":9,"nq":4});
JRF.T({"id":"h6-paint","u":"H6","t":"Painting schools and music","h":2,"np":8,"nq":5});
JRF.T({"id":"h6-arch","u":"H6","t":"Indo-Islamic, Mughal and regional architecture; gardens; Maratha forts; temples","h":3,"np":10,"nq":6});
JRF.T({"id":"h7-src","u":"H7","t":"Sources of modern Indian history and major approaches","h":2,"np":8,"nq":3});
JRF.T({"id":"h7-eur","u":"H7","t":"European traders: Portuguese, Dutch, English, French, Danes; Carnatic wars","h":2.5,"np":9,"nq":6});
JRF.T({"id":"h7-bri","u":"H7","t":"British expansion: Bengal, Mysore, Hyderabad, Awadh, Carnatic, Punjab; subsidiary alliance and lapse","h":3.5,"np":11,"nq":6});
JRF.T({"id":"h7-1857","u":"H7","t":"Revolt of 1857: causes, nature, impact","h":2.5,"np":7,"nq":6});
JRF.T({"id":"h7-adm","u":"H7","t":"Company and Crown administration: Acts, civil service, judiciary, police, army, paramountcy, local self-government","h":3.5,"np":9,"nq":6});
JRF.T({"id":"h7-const","u":"H7","t":"Constitutional changes 1861 to 1935 (focus 1909 to 1935)","h":3,"np":8,"nq":6});
JRF.T({"id":"h8-econ","u":"H8","t":"Colonial economy: trade, drain, de-industrialisation, world wars","h":3,"np":8,"nq":4});
JRF.T({"id":"h8-land","u":"H8","t":"Land settlements, commercialisation, indebtedness, irrigation","h":3,"np":6,"nq":4});
JRF.T({"id":"h8-ind","u":"H8","t":"Industry, factory laws, labour; money, banking, railways, post and telegraph","h":2.5,"np":7,"nq":4});
JRF.T({"id":"h8-urb","u":"H8","t":"Urban centres, town planning and architecture; famines, epidemics and policy","h":2,"np":6,"nq":3});
JRF.T({"id":"h8-move","u":"H8","t":"Tribal and peasant movements","h":3,"np":6,"nq":6});
JRF.T({"id":"h8-soc","u":"H8","t":"Missionaries, new education, science; Indian Renaissance and reform; middle class; caste mobility","h":4,"np":10,"nq":6});
JRF.T({"id":"h8-wom","u":"H8","t":"Women’s question; press and public opinion; languages, literature and arts","h":3,"np":8,"nq":5});
JRF.T({"id":"h9-inc","u":"H9","t":"Rise of nationalism; INC 1885 to 1905; Moderates and Assertive nationalists","h":3,"np":7,"nq":6});
JRF.T({"id":"h9-swad","u":"H9","t":"Swadeshi and Swaraj (1905 to 1918); early revolutionaries; Home Rule","h":3,"np":7,"nq":6});
JRF.T({"id":"h9-gan","u":"H9","t":"Gandhian mass movements; Bose and INA; middle class and women","h":4,"np":10,"nq":7});
JRF.T({"id":"h9-left","u":"H9","t":"Left wing, revolutionary socialists, depressed classes, communal politics and Pakistan","h":3.5,"np":5,"nq":6});
JRF.T({"id":"h9-ind","u":"H9","t":"Towards independence and partition (1939 to 1947)","h":2.5,"np":8,"nq":5});
JRF.T({"id":"h9-post","u":"H9","t":"India after 1947: integration, Constitution, bureaucracy, education, planning, states, foreign policy, Emergency, LPG","h":4,"np":12,"nq":7});
JRF.T({"id":"h10-meth","u":"H10","t":"Nature of history: scope, objectivity and bias, science or art, causation, auxiliary sciences, regional history","h":2.5,"np":7,"nq":6});
JRF.T({"id":"h10-res","u":"H10","t":"Research methodology: heuristics, criticism, hypothesis, sources, notes, footnotes, bibliography, thesis, plagiarism","h":3,"np":10,"nq":6});
JRF.T({"id":"h10-anc","u":"H10","t":"Greek, Roman, Chinese, Church and Islamic historiography","h":2.5,"np":7,"nq":9});
JRF.T({"id":"h10-ren","u":"H10","t":"Renaissance to 19th century: humanism, Vico, Enlightenment, Romanticism, Hegel, Positivism, Ranke","h":3,"np":12,"nq":10});
JRF.T({"id":"h10-phil","u":"H10","t":"Marxism, Spengler, Toynbee, Collingwood, Annales and Post-modernism","h":3,"np":8,"nq":16});
JRF.T({"id":"h10-ind","u":"H10","t":"Indian historiography: traditional, colonial, nationalist, Marxist, subaltern, regional; recent trends","h":2.5,"np":9,"nq":14});
JRF.T({"id":"p1-teach","u":"P1","t":"Teaching aptitude: levels, learner, methods, support systems, evaluation","h":3,"np":10,"nq":6});
JRF.T({"id":"p1-res","u":"P2","t":"Research aptitude: types, methods, steps, writing, ethics","h":3,"np":10,"nq":6});
JRF.T({"id":"p1-comp","u":"P3","t":"Comprehension: strategy for the reading passage","h":1,"np":5,"nq":2});
JRF.T({"id":"p1-comm","u":"P4","t":"Communication: types, barriers, classroom and mass media","h":2,"np":7,"nq":5});
JRF.T({"id":"p1-math","u":"P5","t":"Mathematical reasoning: series, coding, ratios, %, profit, interest, averages, time and distance","h":3,"np":10,"nq":5});
JRF.T({"id":"p1-logic","u":"P6","t":"Logical reasoning: arguments, deduction/induction, Venn diagrams, analogies, Indian logic","h":3,"np":8,"nq":6});
JRF.T({"id":"p1-di","u":"P7","t":"Data interpretation: data types, graphs, governance","h":2,"np":5,"nq":3});
JRF.T({"id":"p1-ict","u":"P8","t":"ICT: terms, internet, digital initiatives, e-governance","h":2,"np":7,"nq":4});
JRF.T({"id":"p1-env","u":"P9","t":"People, development and environment: SDGs, pollution, resources, disasters, laws, agreements","h":3,"np":7,"nq":6});
JRF.T({"id":"p1-he","u":"P10","t":"Higher education system: ancient centres, post-1947 evolution, bodies, policies and governance","h":2.5,"np":8,"nq":5});
JRF.T({"id":"w1-fr","u":"W1","t":"The French Revolution and Napoleon","h":2,"np":7,"nq":5});
JRF.T({"id":"w1-ind","u":"W1","t":"The Industrial Revolution","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-nat","u":"W1","t":"Nationalism and the nation state in Europe","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-imp","u":"W1","t":"Imperialism and colonialism","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-war","u":"W1","t":"The World Wars and the years between","h":2,"np":7,"nq":5});
JRF.T({"id":"w1-rus","u":"W1","t":"The Russian Revolution and the Soviet Union","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-cold","u":"W1","t":"The Cold War","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-decol","u":"W1","t":"Decolonisation and the postcolonial world","h":1.5,"np":7,"nq":5});
JRF.T({"id":"w1-asia","u":"W1","t":"Modern China and Japan","h":2,"np":7,"nq":5});
JRF.HNAMES = {"bloch":"Marc Bloch","collingwood":"R.G. Collingwood","carr":"E.H. Carr","hobsbawm":"Eric Hobsbawm","thompson":"E.P. Thompson","white":"Hayden White","said":"Edward Said","evans":"Richard J. Evans","chakrabarty":"Dipesh Chakrabarty","pomeranz":"Kenneth Pomeranz","burke":"Peter Burke","kalhana":"Kalhana","alberuni":"Alberuni","babur":"Babur","abul-fazl":"Abul Fazl","mill":"James Mill","elliot-dowson":"Elliot and Dowson","naoroji":"Dadabhai Naoroji","rcdutt":"R.C. Dutt","savarkar":"V.D. Savarkar","majumdar":"R.C. Majumdar","sastri":"K.A. Nilakanta Sastri","sn-sen":"S.N. Sen","nehru":"Jawaharlal Nehru","kosambi":"D.D. Kosambi","rssharma":"R.S. Sharma","thapar":"Romila Thapar","dnjha":"D.N. Jha","ihabib":"Irfan Habib","bipan":"Bipan Chandra","sumit-sarkar":"Sumit Sarkar","mukhia":"Harbans Mukhia","athar-ali":"M. Athar Ali","moosvi":"Shireen Moosvi","satish-chandra":"Satish Chandra","seal":"Anil Seal","jbrown":"Judith Brown","bayly":"C.A. Bayly","tapan":"Tapan Raychaudhuri","rguha":"Ranajit Guha","pchatterjee":"Partha Chatterjee","amin":"Shahid Amin","pandey":"Gyanendra Pandey","butalia":"Urvashi Butalia","forbes":"Geraldine Forbes","omvedt":"Gail Omvedt","ramachandra-guha":"Ramachandra Guha","tirthankar-roy":"Tirthankar Roy","dharma-kumar":"Dharma Kumar","kn-chaudhuri":"K.N. Chaudhuri","das-gupta":"Ashin Das Gupta","stein":"Burton Stein","kulke":"Hermann Kulke","bdc":"B.D. Chattopadhyaya","dirks":"Nicholas Dirks","trautmann":"Thomas Trautmann","basham":"A.L. Basham","upinder":"Upinder Singh","alam":"Muzaffar Alam","jalal":"Ayesha Jalal"};
JRF.COUNTS = {"bank":53773,"by":{"editorial":634,"generated":53139},"topics":89,"historians":256,"dynasties":64,"events":328,"places":246,"sources":143,"noted":9,"essays":0};
JRF.PAPER_COUNT = {"papers":8,"questions":800,"history":8,"general":0,"entrance":0};

(function (J) {
'use strict';
var STORE = J.BRAND.storage, BASEKEY = STORE.key, REG = STORE.registry;
var DAY = 86400000;
var storageOK = (function () { try { localStorage.setItem('jrf-t', '1'); localStorage.removeItem('jrf-t'); return true; } catch (e) { return false; } })();
function readReg() { try { var r = JSON.parse(localStorage.getItem(REG) || 'null'); if (r && r.list && r.list.length) return r; } catch (e) {} return null; }
function writeReg(r) { try { localStorage.setItem(REG, JSON.stringify(r)); } catch (e) {} }
function keyFor(id) { return id === 'main' ? BASEKEY : BASEKEY + ':' + id; }
var SIDE = ':workspace:student', CHOICE = 'jrf-workspace:';
function sideOf(id) { try { return localStorage.getItem(CHOICE + id) === 'student' ? 'student' : 'personal'; } catch (e) { return 'personal'; } }
function openKey(id) { return keyFor(id) + (sideOf(id) === 'student' ? SIDE : ''); }
function migrate() {
if (!storageOK) return 0;
var moved = 0;
STORE.legacy.forEach(function (old) {
var keys = [];
for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k === old || k.indexOf(old + ':') === 0) keys.push(k); }
keys.forEach(function (k) {
try {
var to = BASEKEY + k.slice(old.length), raw = localStorage.getItem(k), a = JSON.parse(raw), cur = localStorage.getItem(to), b = cur ? JSON.parse(cur) : null;
if (!a || a.v !== 1) return;
if (!b || (a.savedAt || 0) > (b.savedAt || 0)) {
try { localStorage.setItem(to, raw); }
catch (full) {
localStorage.removeItem(k);
try { localStorage.setItem(to, raw); } catch (e) { localStorage.setItem(k, raw); return; }
}
if (localStorage.getItem(to) !== raw) { if (!localStorage.getItem(k)) localStorage.setItem(k, raw); return; }
}
localStorage.removeItem(k);
moved++;
} catch (e) { /* an unreadable record is left exactly where it is */ }
});
});
return moved;
}
J.migrated = migrate();
var reg = readReg(), OWNER = reg ? reg.active : 'main', SPACE = sideOf(OWNER), KEY = openKey(OWNER);
function todayStr(d) {
d = d || new Date();
var m = d.getMonth() + 1, dd = d.getDate();
return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
}
function parseDay(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function dayNum(s) { return Math.round(parseDay(s || todayStr()).getTime() / DAY); }
function addDays(s, n) { var d = parseDay(s); d.setDate(d.getDate() + n); return todayStr(d); }
function diffDays(a, b) { return Math.round((parseDay(b) - parseDay(a)) / DAY); }
J.date = { today: todayStr, parse: parseDay, num: dayNum, add: addDays, diff: diffDays };
function fresh() {
var t = todayStr();
return {
v: 1,
created: t,
profile: { name: '', start: t, days: 120, goalQ: 40, goalMin: 150, purpose: '', target: '', examDate: '', hours: 0 },
prefs: {
skin: 'auto', font: 'inter', size: 17, lh: 1.65, ls: 0, motion: 'auto',
read: 'serif', width: 'medium', level: 'essential', confidence: true,
focus: false, sound: false, voice: 'english', cardMode: false,
tFocus: 25, tBreak: 5, keys: true, newCards: 25, calTime: '07:00', calMins: 120, calRemind: 15
},
topics: {}, q: {}, cards: {}, log: {}, xp: 0,
streak: { cur: 0, best: 0, last: '' }, freeze: 2,
badges: {}, pyq: [], dump: [], mocks: [], quests: { day: '', list: [] },
notes: {}, plan: null, planTicks: {}, recent: [], navOpen: {}, now: null, seen: { dyn: {} }, vid: { it: {}, goal: 3, cnt: {} }, combo: 0, bestCombo: 0, chrono: 0, mapHits: 0,
att: [],
err: {},
marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} },
hl: {}, bm: {}, read: {}, act: {},
diag: null, lib: {}, lab: {}, books2: {}, cmaps: [], boards: [], mnem: [], teach: {}, debates: {}, reports: [], desk: [], exam: null, retest: {},
mem: {},
vis: { lv: {}, f: '', cues: true }, vault: [], mmaps: {}
};
}
var S, known = null;
function normalize(o) {
var f = fresh();
for (var k in f) if (!(k in o)) o[k] = f[k];
for (var p in f.prefs) if (!(p in o.prefs)) o.prefs[p] = f.prefs[p];
for (var q in f.profile) if (!(q in o.profile)) o.profile[q] = f.profile[q];
if (!o.seen || !o.seen.dyn) o.seen = { dyn: {} };
if (!o.vid) o.vid = { it: {}, goal: 3, cnt: {} }; delete o.sync;
for (var mk in f.marks) if (!o.marks[mk]) o.marks[mk] = {};
if (!o.hasBooks) { for (var c in o.cards) if (c.indexOf('f|') === 0) { o.hasBooks = 1; break; } for (var b in o.q) if (!o.hasBooks && b.indexOf('b|') === 0) { o.hasBooks = 1; break; } }
return o;
}
function load() {
try {
var raw = localStorage.getItem(KEY);
if (raw) { S = normalize(JSON.parse(raw)); keep(raw, line(S, raw)); return; }
} catch (e) { /* storage blocked: run in memory */ }
S = fresh(); if (reg && SPACE === 'student') S.profile.name = (reg.list.filter(function (a) { return a.id === reg.active; })[0] || {}).name || '';
}
var past = [], own = false;
function line(o, raw) { return o.by && o.by.at === o.savedAt && Array.isArray(o.by.log) && o.by.log.length ? o.by.log : ['u' + (+o.savedAt || 0).toString(36) + '-' + raw.length.toString(36)]; }
function keep(raw, log) { known = raw; past.unshift({ raw: raw, log: log }); var i, n = 0; for (i = 0; i < past.length && i < 16 && (i < 3 || n < 6e6); i++) n += past[i].raw.length; past.length = i; }
function common(log) { var i; if (own && log.indexOf(past[0].log[0]) < 0) for (i = 1; i < past.length; i++) if (log.indexOf(past[i].log[0]) >= 0) return past[i]; return null; }
var WHOLE = { plan: 1, exam: 1, sess: 1, now: 1, streak: 1, diag: 1, dayMin: 1, teachDraft: 1, pf: 1 };
function plain(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
function same(a, b) { return a === b || JSON.stringify(a) === JSON.stringify(b); }
var PLACES = { q: [0, 1], cards: [2, 3], mem: [0, 1, 2, 3] };
function counts(p) { var f = p[0], n = p.length; return n === 1 ? /^(xp|chrono|mapHits)$/.test(f) : f === 'log' ? n > 2 : f === 'vid' ? p[1] === 'cnt' : f === 'lab' ? n === 3 : f === 'err' ? p[2] === 'n' : f === 'topics' && p[2] === 'revs'; }
function sum(x, y, z) { return Math.max(0, Math.round((y + z - (+x || 0)) * 100) / 100); }
function figures(a) { return a.length && a.every(function (x) { return typeof x === 'number' || x === null; }); }
function union(b, a, c) {
var t = function (l) { var o = {}; l.forEach(function (x) { o[JSON.stringify(x)] = 1; }); return o; }, B = t(b), A = t(a), O = t(c);
return a.filter(function (x) { x = JSON.stringify(x); return !B[x] || O[x]; }).concat(c.filter(function (x) { x = JSON.stringify(x); return !B[x] && !A[x]; }));
}
J.joinText = function (b, m, t, later) {
if (m === t) return m;
if (b === undefined || b === null) { if (t.indexOf(m) >= 0) return t; if (m.indexOf(t) >= 0) return m; return null; }
if (m === b) return t; if (t === b) return m;
var B = b.split('\n');
function change(txt) { var X = txt.split('\n'), s = 0, e = 0; while (s < B.length && s < X.length && B[s] === X[s]) s++; while (e < B.length - s && e < X.length - s && B[B.length - 1 - e] === X[X.length - 1 - e]) e++; return { s: s, e: B.length - e, put: X.slice(s, X.length - e) }; }
var p = change(m), q = change(t), one, two;
if (p.s === q.s && p.e === q.e && p.s === p.e) { one = later === 't' ? p : q; two = one === p ? q : p; return B.slice(0, p.s).concat(one.put, two.put, B.slice(p.e)).join('\n'); }
if (p.s <= q.s) { one = p; two = q; } else { one = q; two = p; }
if (one.e > two.s || (one.s === two.s)) return null;
return B.slice(0, one.s).concat(one.put, B.slice(one.e, two.s), two.put, B.slice(two.e)).join('\n');
};
function both(b, a, c, path) {
var keys = {}, n = 0; [b, a, c].forEach(function (o) { Object.keys(o).forEach(function (k) { keys[k] = 1; }); });
Object.keys(keys).forEach(function (k) {
var x = b[k], y = a[k], z = c[k], p = path.concat(k), t;
if (!path.length && k === 'by') return;
if (!path.length && (k === 'savedAt' || k === 'activeAt')) { a[k] = Math.max(+y || 0, +z || 0); return; }
if (same(x, z)) return;
if (same(x, y)) { n++; if (z === undefined) delete a[k]; else if (plain(y) && plain(z)) both(plain(x) ? x : {}, y, z, p); else a[k] = z; return; }
if (!path.length && k === 'ws' && y && z) { if ((z.n || 0) > (y.n || 0)) a.ws = z; return; }
if (!path.length && WHOLE[k]) return;
if (plain(y) && plain(z)) { n += both(plain(x) ? x : {}, y, z, p); return; }
if (typeof y === 'number' && typeof z === 'number' && counts(p)) { n++; a[k] = sum(x, y, z); return; }
if (Array.isArray(y) && Array.isArray(z)) {
x = Array.isArray(x) ? x : [];
if (figures(y) && figures(z)) { t = path[0] === 'log' ? y.map(function (v, i) { return i; }) : PLACES[path[0]] || []; n++; t.forEach(function (i) { if (i < y.length) y[i] = sum(x[i], +y[i] || 0, +z[i] || 0); }); return; }
if (!same(y, z)) { n++; a[k] = union(x, y, z); } return;
}
if (y === z || typeof y !== 'string' || typeof z !== 'string' || (path[0] !== 'notes' && path[1] !== 'note' && Math.max(y.length, z.length) < 60)) return;
t = J.joinText(typeof x === 'string' ? x : undefined, y, z, 'm'); n++; a[k] = t !== null ? t : y.indexOf(z) >= 0 ? y : z.indexOf(y) >= 0 ? z : y + '\n\n' + z;
});
return n;
}
function refresh() { var r = take(); if (r.lost) put(); return r.n > 0; }
function take() {
var raw, b, c, n, old, none = { n: 0 }; if (closed || !storageOK) return none; try { raw = localStorage.getItem(KEY); } catch (e) { return none; }
if (raw === known) return none;
if (!raw) { if (!listed()) closed = true; return none; }
try { c = normalize(JSON.parse(raw)); old = common(line(c, raw)); b = known ? normalize(JSON.parse(old ? old.raw : known)) : fresh(); } catch (e) { return none; }
own = false; keep(raw, line(c, raw)); n = both(b, S, c, []); if (n) J.emit('joined', n); return { n: n, lost: !!old };
}
function listed() { return !reg || (readReg() || { list: [] }).list.some(function (a) { return a.id === reg.active; }); }
J.heard = function (key, value) {
var log; if (closed) return; if (key === KEY && value === null) dropped = Date.now();
if (dropped && Date.now() - dropped < 5000 && !listed()) { closed = true; wipe(reg.active); return; }
if (key !== KEY || !own || !value) return; try { value = localStorage.getItem(KEY); if (!value || value === known) return; log = line(JSON.parse(value), value); } catch (e) { return; }
if (common(log)) refresh(); else if (log.indexOf(past[0].log[0]) >= 0) own = false;
};
var saveTimer = null, kept = true, closed = false, dropped = 0;
function put() {
if (closed) return; take(); if (closed) return;
S.by = { at: S.savedAt, log: [Math.random().toString(36).slice(2, 8)].concat(past.length ? past[0].log : []).slice(0, 60) };
try { var t = JSON.stringify(S); localStorage.setItem(KEY, t); keep(t, S.by.log); own = kept = true; } catch (e) { kept = false; }
J.emit('saved');
}
function save(now) {
S.savedAt = Date.now();
try { if (sessionStorage.getItem('jrf-in')) sessionStorage.setItem('jrf-in-at', String(S.savedAt)); } catch (e) {}
clearTimeout(saveTimer);
if (now) put(); else saveTimer = setTimeout(put, 250);
}
J.kept = function () { return kept; };
load();
J.bootActiveAt = S.activeAt || 0;
function sess(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
function pinHash(id, pin) { return J.hash('pin|' + id + '|' + pin).toString(36); }
function wipe(id) { [keyFor(id), keyFor(id) + '~copies', keyFor(id) + SIDE, keyFor(id) + SIDE + '~copies', CHOICE + id, 'ctrl-jrf-auth:' + id].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); }
function relist() { var r = readReg(); if (r) { if (reg) reg.list = r.list; else reg = r; } }
function findAcc(id) { return reg ? reg.list.filter(function (a) { return a.id === id; })[0] : null; }
var COLORS = ['#2F62A8', '#4E6413', '#0B1E3A', '#742F35', '#1C6E72', '#6A4A9C', '#7A5B00'];
J.accounts = {
ok: storageOK,
list: function () { return reg ? reg.list.slice() : []; },
active: function () { return reg ? findAcc(reg.active) : null; },
needsLogin: function () {
if (!storageOK) return '';
if (!reg) return 'create';
var a = findAcc(reg.active);
if (!a || a.out) return 'pick';
if (sess('jrf-in') === a.id) {
var at = +(sess('jrf-in-at') || 0);
if (!a.pin || Date.now() - at < 30 * 60000) { sess('jrf-in-at', String(Date.now())); return ''; }
sess('jrf-in', null); return 'pick';
}
if (!a.pin && reg.remember !== false) { sess('jrf-in', a.id); sess('jrf-in-at', String(Date.now())); return ''; }
return 'pick';
},
relist: relist,
create: function (name, pin) {
relist();
name = String(name || '').trim().slice(0, 40) || 'Me';
var first = !reg, id = first ? 'main' : 'a' + Date.now().toString(36);
if (first) reg = { active: 'main', remember: true, list: [] };
var acc = { id: id, name: name, pin: pin ? pinHash(id, pin) : '', created: todayStr(), color: COLORS[reg.list.length % COLORS.length] };
reg.list.push(acc);
if (first) { S.profile.name = name; save(true); reg.active = id; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now())); return { reload: false, acc: acc }; }
var f = fresh(); f.profile.name = name;
try { localStorage.setItem(keyFor(id), JSON.stringify(f)); } catch (e) {}
reg.active = id; reg.remember = true; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now()));
return { reload: true, acc: acc };
},
checkPin: function (id, pin) { var a = findAcc(id); return !!a && (!a.pin || a.pin === pinHash(id, pin)); },
login: function (id, pin) {
var a = findAcc(id); if (!a || a.out || !J.accounts.checkPin(id, pin)) return false;
return J.accounts.open(id);
},
open: function (id) {
var same = reg.active === id && KEY === openKey(id);
if (!same) save(true);
reg.active = id; reg.remember = true; writeReg(reg); sess('jrf-in', id); sess('jrf-in-at', String(Date.now()));
return { reload: !same };
},
logout: function () { save(true); if (reg) { reg.remember = false; writeReg(reg); } sess('jrf-in', null); },
rename: function (id, name) { relist(); var a = findAcc(id); if (!a) return; a.name = String(name).trim().slice(0, 40) || a.name; writeReg(reg); if (id === reg.active) { S.profile.name = a.name; save(); } },
setPin: function (id, pin) { relist(); var a = findAcc(id); if (!a) return; a.pin = pin ? pinHash(id, pin) : ''; writeReg(reg); },
remove: function (id) {
relist(); if (!reg || id === reg.active) return false;
reg.list = reg.list.filter(function (a) { return a.id !== id; }); writeReg(reg);
wipe(id); return true;
},
note: function (id, fields) { relist(); var a = findAcc(id); if (!a) return null; for (var k in fields) { if (fields[k] === null) delete a[k]; else a[k] = fields[k]; } writeReg(reg); return a; },
connected: function (uid) { return reg ? reg.list.filter(function (a) { return a.cloud === uid; })[0] || null : null; },
forget: function (id) {
relist(); closed = closed || !!reg && reg.active === id; if (!reg) return; reg.list = reg.list.filter(function (a) { return a.id !== id; }); wipe(id);
if (!reg.list.length) { try { localStorage.removeItem(REG); } catch (e) {} } else { if (reg.active === id) reg.active = ''; reg.remember = false; writeReg(reg); } sess('jrf-in', null);
},
peek: function (id) { try { var o = JSON.parse(localStorage.getItem(keyFor(id)) || 'null'); return o ? { xp: o.xp || 0, streak: (o.streak || {}).cur || 0, learned: Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length } : null; } catch (e) { return null; } },
cloudPrefix: function () { return !reg || reg.active === 'main' ? 'jrf_' : 'jrf-' + reg.active + '_'; },
merge: function (list) {
if (!reg || !list || !list.length) return 0;
var n = 0;
list.forEach(function (a) { if (a && a.id && !findAcc(a.id)) { reg.list.push({ id: a.id, name: a.name, pin: a.pin || '', created: a.created, color: a.color }); n++; } });
if (n) writeReg(reg); return n;
},
color: function (a) { return (a && a.color) || COLORS[0]; }
};
J.S = function () { return S; };
J.save = save;
J.refresh = refresh;
J.recordKey = KEY;
J.workspace = function () { return SPACE; };
J.otherRecord = function () { try { var o = JSON.parse(localStorage.getItem(keyFor(reg ? reg.active : 'main') + (SPACE === 'student' ? '' : SIDE)) || 'null'); return o && o.v === 1 ? normalize(o) : null; } catch (e) { return null; } };
J.switchWorkspace = function (name) {
if (name !== 'personal' && name !== 'student') throw new Error('Unknown workspace.'); if (name === SPACE) return false;
save(true); try { localStorage.setItem(CHOICE + (reg ? reg.active : 'main'), name); } catch (e) { return false; } return true;
};
J.normalize = normalize;
function replace(o, why) { refresh(); var ws = S.ws; S = o; if (ws) { S.ws = ws; S.ws.all = why; } else delete S.ws; save(true); J.emit('replaced', why); }
J.resetAll = function () { replace(fresh(), 'reset'); };
J.exportData = function () { var o = {}; for (var k in S) if (k !== 'ws' && k !== 'by') o[k] = S[k]; return JSON.stringify(o); };
var COPIES = KEY + '~copies';
J.copies = function () { try { return JSON.parse(localStorage.getItem(COPIES) || '[]'); } catch (e) { return []; } };
function weigh(o) { var n = 0, q = 0; for (var t in o.topics || {}) if (o.topics[t].st >= 2) n++; for (var d in o.log || {}) q += o.log[d].q || 0; return { learned: n, q: q }; }
function spare(l) { var best = 0, i; for (i = 1; i < l.length; i++) if ((l[i].q || 0) * 10 + (l[i].learned || 0) * 50 > (l[best].q || 0) * 10 + (l[best].learned || 0) * 50) best = i; return best === l.length - 1 ? l.length - 2 : l.length - 1; }
J.keepCopy = function (why, txt) {
var l = J.copies(), w; try { w = txt ? weigh(JSON.parse(txt)) : { learned: learnedCount(), q: totalQ() }; } catch (e) { return false; }
l.unshift({ at: Date.now(), why: why || 'weekly copy', learned: w.learned, q: w.q, data: txt || J.exportData() }); while (l.length > 3) l.splice(spare(l), 1);
while (l.length) { try { localStorage.setItem(COPIES, JSON.stringify(l)); S.copyAt = todayStr(); return true; } catch (full) { if (l.length < 2) break; l.splice(spare(l), 1); } }
return false;
};
J.restoreCopy = function (i) { var c = J.copies()[i]; if (!c) return false; var data = c.data; J.keepCopy('before returning to an earlier copy'); J.importData(data); return true; };
J.lostCopy = function () {
var l = J.copies(), q = totalQ(), n = learnedCount(), best = null, OLD = 'before cloud sync restore'; if (!l.some(function (c) { return c.why === OLD; })) return null;
l.forEach(function (c, i) { if ((c.why !== OLD && c.why !== 'weekly copy') || c.no || ((c.q || 0) <= q && (c.learned || 0) <= n)) return; if (!best || (c.q || 0) > best.q) best = { at: c.at, learned: c.learned || 0, q: c.q || 0, i: i }; });
return best;
};
J.leaveCopy = function (at) { var l = J.copies(); l.forEach(function (c) { if (c.at === at) c.no = 1; }); try { localStorage.setItem(COPIES, JSON.stringify(l)); } catch (e) {} };
J.weeklyCopy = function () { if ((!S.copyAt || diffDays(S.copyAt, todayStr()) >= 7) && (learnedCount() || totalQ())) { J.keepCopy('weekly copy'); save(); } };
J.importData = function (txt) {
var o = JSON.parse(txt);
if (!o || o.v !== 1 || !o.profile) throw new Error('This file is not a ' + J.BRAND.name + ' backup.');
replace(normalize(o), 'import');
};
function L(day) {
day = day || todayStr();
var l = S.log[day];
if (!l) l = S.log[day] = { q: 0, c: 0, xp: 0, min: 0, learned: [], revised: 0, cards: 0, u: {}, types: {} };
return l;
}
J.dayLog = L;
function touchStreak() {
var t = todayStr(), st = S.streak;
if (st.last === t) return;
if (!st.last) st.cur = 1;
else {
var gap = diffDays(st.last, t);
if (gap === 1) st.cur += 1;
else if (gap === 2 && S.freeze > 0) { S.freeze -= 1; st.cur += 1; }
else st.cur = 1;
}
st.last = t;
if (st.cur > st.best) st.best = st.cur;
if (st.cur > 0 && st.cur % 7 === 0) S.freeze = Math.min(3, S.freeze + 1);
}
J.addXP = function (n) {
S.xp += n; L().xp += n; S.activeAt = Date.now(); touchStreak();
checkBadges(); save();
};
var CONF = [0.8, 0.15, 0.6, 1];
function daysToExam() { var d = S.profile.examDate; return d ? diffDays(todayStr(), d) : 0; }
J.daysToExam = daysToExam;
J.recallNow = function (s, last) { return s > 0 && last ? Math.pow(0.9, Math.max(0, dayNum() - last) / s) : 0; };
function nextStability(s, last, ok, conf, lapses) {
var R = s && last ? J.recallNow(s, last) : 0;
if (!ok) return Math.max(0.5, (s || 1) * (conf === 3 ? 0.1 : 0.25));
if (!s) return conf === 3 ? 4 : conf === 2 ? 2 : conf === 1 ? 1 : 3;
return Math.min(365, s * (1 + 1.5 / (1 + 0.5 * lapses) * CONF[conf || 0] * (1 + 2 * (1 - R))));
}
function interval(s) {
var n = Math.max(1, Math.round(s)), left = daysToExam();
if (left > 1) n = Math.min(n, Math.max(1, Math.ceil(left / 2)));
return n;
}
J.nextStability = nextStability; J.interval = interval;
var BOX = [0, 1, 3, 7, 16, 35], ATT_MAX = 6000;
J.qRecord = function (id) {
var r = S.q[id]; if (!r) return null;
if (r.length < 7) { r[5] = r[3] ? BOX[r[3]] : 0.5; r[6] = r[0] - r[1]; r[7] = 0; }
return r;
};
J.recordAnswer = function (id, ok, unit, kind, x) {
x = x || {};
var r = J.qRecord(id) || [0, 0, 0, 0, 0, 0, 0, 0], dn = dayNum(), conf = x.conf || 0, before = { n: r[0], ok: r[1] };
var dim = x.dim == null ? J.learner.dimOf(id, kind, unit) : x.dim, topic = x.topic || (id.slice(0, 2) === 'h|' ? id.split('|')[1] : '');
r[5] = Math.round(nextStability(r[0] ? r[5] : 0, r[2], ok, conf, r[6]) * 100) / 100;
r[0]++; if (ok) r[1]++; else r[6]++;
r[2] = dn;
r[3] = ok ? Math.min(5, r[3] + 1) : 0;
r[7] = conf;
r[4] = !ok ? dn + 1 : (r[6] || (conf && conf < 3) || r[0] > 1) ? dn + interval(r[5]) : 0;
S.q[id] = r;
S.att.push([id, dn, ok ? 1 : 0, x.pick == null ? -1 : x.pick, Math.round(x.sec || 0), conf, x.chg || 0, x.mode || 'p', unit || '', dim, topic, x.lvl || J.learner.stageOf(id, kind)]);
if (S.att.length > ATT_MAX) S.att.splice(0, S.att.length - ATT_MAX);
var l = L(); l.q++; if (ok) l.c++;
if (unit) { var u = l.u[unit] || (l.u[unit] = [0, 0]); u[0]++; if (ok) u[1]++; }
if (kind) { var k = l.types[kind] || (l.types[kind] = [0, 0]); k[0]++; if (ok) k[1]++; }
if (ok) { S.combo++; if (S.combo > S.bestCombo) S.bestCombo = S.combo; } else S.combo = 0;
if (ok && kind === 'ch') S.chrono++;
if (x.sec) J.activity(x.mode === 'm' ? 'mock' : 'practice', Math.min(x.sec, 300) / 60, unit);
J.addXP(ok ? 10 : 2, 'answer');
J.emit('answer', { id: id, ok: ok, unit: unit, kind: kind, conf: conf, sec: x.sec || 0, pick: x.pick, dim: dim, topic: topic, before: before });
};
J.activity = function (kind, minutes, unit) {
if (!(minutes > 0)) return;
var l = L(), a = l.act || (l.act = {}), p = l.pap || (l.pap = [0, 0]);
a[kind] = Math.round(((a[kind] || 0) + Math.min(minutes, 30)) * 100) / 100;
if (unit) p[unit.charAt(0) === 'P' ? 0 : 1] = Math.round((p[unit.charAt(0) === 'P' ? 0 : 1] + Math.min(minutes, 30)) * 100) / 100;
};
J.mistakesDue = function () {
var dn = dayNum(), out = [];
for (var id in S.q) { var r = S.q[id]; if (r[4] && r[4] <= dn) out.push(id); }
return out;
};
J.mistakesAll = function () { var out = []; for (var id in S.q) if (S.q[id][0] > S.q[id][1]) out.push(id); return out; };
var TREV = [1, 3, 7, 14, 30, 60];
J.TREV = TREV;
function T(id) { return S.topics[id] || (S.topics[id] = { st: 0, stage: 0, next: '', learnedAt: '', revs: 0 }); }
J.topicState = function (id) { return S.topics[id] || { st: 0, stage: 0, next: '', revs: 0 }; };
J.markLearned = function (id) {
var t = T(id);
if (t.st >= 2) return;
t.st = 2; t.learnedAt = todayStr(); t.stage = 0; t.next = addDays(todayStr(), TREV[0]);
L().learned.push(id);
J.addXP(60, 'topic');
save();
return J.need(['topics', 'bank']).then(function () { J.unlockCards(id); save(); });
};
J.markStarted = function (id) { var t = T(id); if (t.st === 0) { t.st = 1; save(); } };
J.reviseTopic = function (id, rating) {
var t = T(id);
if (rating === 0) t.stage = Math.max(0, t.stage - 1);
else t.stage = Math.min(TREV.length - 1, t.stage + (rating === 2 ? 2 : 1));
t.next = addDays(todayStr(), interval(TREV[t.stage]));
t.revs++;
(t.h = t.h || []).push([dayNum(), rating]); if (t.h.length > 20) t.h.shift();
if (t.revs >= 3 && t.stage >= 3) t.st = 3;
L().revised++;
J.addXP(30, 'revise');
save();
};
J.topicsDue = function () {
var t = todayStr(), out = [];
J.topics.forEach(function (tp) { var s = S.topics[tp.id]; if (s && s.st >= 2 && s.next && s.next <= t) out.push(tp.id); });
return out;
};
var CBOX = [0, 1, 3, 7, 15, 30, 60];
J.unlockCards = function (topicId) {
var dn = dayNum();
J.cardsForTopic(topicId).forEach(function (c) { if (!S.cards[c.id]) S.cards[c.id] = [0, dn, 0, 0]; });
};
J.unlockUnitCards = function (unit) {
var dn = dayNum(), n = 0;
J.cardsForUnit(unit).forEach(function (c) { if (!S.cards[c.id]) { S.cards[c.id] = [0, dn, 0, 0]; n++; } });
save(); return n;
};
J.rateCard = function (id, r) {
var c = S.cards[id] || [0, 0, 0, 0], dn = dayNum();
if (c.length < 5) { c[4] = c[2] ? CBOX[c[0]] || 0.5 : 0; c[5] = c[2] ? c[1] - (CBOX[c[0]] || 0) : 0; }
c[4] = Math.round(nextStability(c[2] ? c[4] : 0, c[5], r > 0, r === 3 ? 3 : r === 2 ? 0 : r === 1 ? 2 : 0, c[3]) * 100) / 100;
if (r === 0) { c[0] = 0; c[3]++; c[1] = dn; }
else { c[0] = Math.min(CBOX.length - 1, c[0] + (r === 3 ? 2 : r === 2 ? 1 : 0)); c[1] = dn + interval(c[4]); }
c[2]++; c[5] = dn;
S.cards[id] = c;
L().cards++;
J.activity('revise', 0.15);
J.addXP(r === 0 ? 1 : 3, 'card');
};
J.nextGap = function (id, r) {
if (!r) return 'again today';
var c = S.cards[id] || [0, 0, 0, 0], st = c.length > 4 ? c[4] : CBOX[c[0]] || 0, last = c.length > 5 ? c[5] : c[1] - (CBOX[c[0]] || 0);
var d = interval(nextStability(c[2] ? st : 0, last, true, r === 3 ? 3 : r === 2 ? 0 : 2, c[3]));
return d === 1 ? 'in 1 day' : 'in ' + d + ' days';
};
J.cardsDue = function () {
var dn = dayNum(), out = [];
for (var id in S.cards) if (S.cards[id][1] <= dn) out.push(id);
return out;
};
J.addMinutes = function (m) { L().min += m; J.addXP(Math.round(m), 'focus'); };
J.minutesOn = function (day) { var l = S.log[day]; if (!l) return 0; var a = 0; for (var k in l.act || {}) a += l.act[k]; return Math.round(Math.max(l.min || 0, a)); };
J.usesPapers = function () { var k; for (k in S.q) if (k.charCodeAt(0) === 118 && k.charAt(1) === '|') return true; function has(l) { return (l || []).some(function (x) { return String(x).slice(0, 2) === 'v|'; }); } return has((S.exam || {}).ids) || has((S.sess || {}).ids) || S.mocks.some(function (m) { return m.paper; }) || ['fav', 'rev', 'later', 'note', 'amb'].some(function (k) { return has(Object.keys((S.marks || {})[k] || {})); }); };
function full(m) { return !m.kind || m.kind === 'full'; }
var BADGES = [
{ id: 'first', g: 'Study', t: 'First topic studied', d: 'One topic marked as studied', test: function () { return learnedCount() >= 1; } },
{ id: 't10', g: 'Study', t: 'Ten topics studied', d: 'Ten topics marked as studied', test: function () { return learnedCount() >= 10; } },
{ id: 't40', g: 'Study', t: 'Forty topics studied', d: 'Close to half of the full syllabus', test: function () { return learnedCount() >= 40; } },
{ id: 'tall', g: 'Study', t: 'Syllabus completed', d: 'Every topic in both papers studied', test: function () { return J.coreTopics().every(function (t) { return (S.topics[t.id] || {}).st >= 2; }); } },
{ id: 'q100', g: 'Practice', t: '100 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 100; } },
{ id: 'q1000', g: 'Practice', t: '1,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 1000; } },
{ id: 'q5000', g: 'Practice', t: '5,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 5000; } },
{ id: 'q10000', g: 'Practice', t: '10,000 questions answered', d: 'Across both papers', test: function () { return totalQ() >= 10000; } },
{ id: 's7', g: 'Continuity', t: 'Seven days in succession', d: 'Some study recorded on seven consecutive days', test: function () { return S.streak.best >= 7; } },
{ id: 's30', g: 'Continuity', t: 'Thirty days in succession', d: 'Some study recorded on thirty consecutive days', test: function () { return S.streak.best >= 30; } },
{ id: 's100', g: 'Continuity', t: 'One hundred days in succession', d: 'Some study recorded on one hundred consecutive days', test: function () { return S.streak.best >= 100; } },
{ id: 'c10', g: 'Accuracy', t: 'Ten consecutive correct answers', d: 'In any mode', test: function () { return S.bestCombo >= 10; } },
{ id: 'c25', g: 'Accuracy', t: 'Twenty-five consecutive correct answers', d: 'In any mode', test: function () { return S.bestCombo >= 25; } },
{ id: 'ch50', g: 'Accuracy', t: 'Fifty chronology questions correct', d: 'Ordering of events, rulers and works', test: function () { return S.chrono >= 50; } },
{ id: 'map50', g: 'Accuracy', t: 'Fifty places located', d: 'In the atlas exercises', test: function () { return S.mapHits >= 50; } },
{ id: 'mock1', g: 'Assessment', t: 'First full mock completed', d: 'A full examination paper submitted', test: function () { return S.mocks.some(full); } },
{ id: 'mock70', g: 'Assessment', t: 'Seventy per cent in a mock', d: 'In any full mock examination', test: function () { return S.mocks.some(function (m) { return full(m) && m.total && m.score / m.total >= 0.7; }); } },
{ id: 'dyn20', g: 'Study', t: 'Twenty dynasties consulted', d: 'In the dynasty and ruler register', test: function () { return Object.keys(S.seen.dyn).length >= 20; } }
];
J.BADGES = BADGES;
function learnedCount() { var n = 0; for (var k in S.topics) if (S.topics[k].st >= 2) n++; return n; }
function totalQ() { var n = 0; for (var d in S.log) n += S.log[d].q; return n; }
J.learnedCount = learnedCount; J.totalQ = totalQ;
function checkBadges(quiet) {
BADGES.forEach(function (b) {
if (!S.badges[b.id] && b.test()) { S.badges[b.id] = todayStr(); if (quiet !== true) J.emit('badge', b); }
});
}
J.checkBadges = checkBadges;
})(window.JRF);


(function (J) {
'use strict';
var D = J.date, LN = (J.learner = {});
LN.DIMS = [
{ id: 'recall', t: 'Factual recall', w: 4 },
{ id: 'chron', t: 'Chronology', w: 2 },
{ id: 'histo', t: 'Historiographical understanding', w: 3 },
{ id: 'pyq', t: 'Previous-paper performance', w: 2 }
];
LN.STAGES = ['', 'Factual recognition', 'Chronology and sequence', 'Conceptual relationships', 'Historiographical interpretation', 'Close discrimination'];
LN.COG = ['', 'Recall', 'Comprehension', 'Application', 'Analysis', 'Synthesis'];
LN.CONF = ['Not stated', 'Guessing', 'Unsure', 'Certain'];
LN.BANDS = [{ id: 0, t: 'Not yet assessed' }, { id: 1, t: 'Weak', to: 60 }, { id: 2, t: 'Developing', to: 70 }, { id: 3, t: 'Competent', to: 80 }, { id: 4, t: 'Strong', to: 101 }];
LN.STRANDS = [
{ id: 'anc', t: 'Ancient', long: 'Ancient and early medieval India', units: ['H1', 'H2', 'H3'] },
{ id: 'med', t: 'Medieval', long: 'Medieval India', units: ['H4', 'H5', 'H6'] },
{ id: 'mod', t: 'Modern', long: 'Modern India', units: ['H7', 'H8', 'H9'] },
{ id: 'wor', t: 'World', long: 'World history (supplementary)', units: ['W1'] },
{ id: 'his', t: 'Historiography', long: 'Historical method and historiography', units: ['H10'] },
{ id: 'gen', t: 'Paper 1', long: 'Paper 1: teaching and research aptitude', units: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10'] }
];
LN.ERR = {
fact: { t: 'Factual confusion', fix: 'Recall cards for the topic', d: 'A name, date or attribution was not remembered.' },
chron: { t: 'Chronological error', fix: 'A timeline exercise on the same period', d: 'Events, reigns or works were placed in the wrong order or period.' },
concept: { t: 'Conceptual misunderstanding', fix: 'The explanatory note on the topic', d: 'The facts were known but the relation between them was misjudged.' },
histo: { t: 'Historian or work confused', fix: 'A drill on historians and their works', d: 'An argument, book or school was attributed to the wrong scholar.' },
careless: { t: 'Misread or careless', fix: 'Practice in reading the stem closely', d: 'The question had been answered correctly before and was missed at speed.' },
guess: { t: 'Guesswork', fix: 'Confidence calibration on this unit', d: 'The answer was a guess, so the material still has to be learned.' }
};
LN.dimOf = function (id, kind, unit) {
var p = id.split('|')[0];
if (p === 'y' || p === 'v') return 3;
if (kind === 'ch' || /^(ec|ef|e2|ey|dn|dc|ry|lt)$/.test(p)) return 1;
if (/^r[a-z0-9]*$/.test(p) || unit === 'H10' || /-src\|/.test(id) || p === 'sd') return 2;
return 0;
};
LN.stageOf = function (id, kind, q) {
var x = J.X[id]; if (x && x.lvl) return x.lvl;
if (q && q.lvl) return q.lvl;
var p = id.split('|')[0];
if (/^r[a-z0-9]*$/.test(p)) return kind === 'mt' || p === 'ry' ? 2 : 4;
if (kind === 'ch') return 2;
if (kind === 'st') return q && q.stmts && q.stmts.length > 3 ? 5 : 3;
if (kind === 'ar' || kind === 's2') return 3;
if (p === 'cp') return 4;
if (kind === 'mt') return 2;
return 1;
};
var cache = null, cacheKey = '';
function cell() { return { n: 0, ok: 0, w: 0, s: 0, last: 0, dims: [null, null, null, null] }; }
function put(c, a, w) {
var v = a[2] ? (a[5] === 1 ? 0.5 : 1) : 0;
c.n++; if (a[2]) c.ok++; c.w += w; c.s += w * v; if (a[1] > c.last) c.last = a[1];
}
LN.index = function () {
var S = J.S(), dn = D.num(), key = S.att.length + '|' + dn + '|' + (S.att.length ? S.att[S.att.length - 1][0] : '') + '|' + (S.savedAt && S.att.length === 6000 ? S.savedAt : '');
if (cache && cacheKey === key) return cache;
var ix = { topics: {}, units: {}, dims: [cell(), cell(), cell(), cell()], all: cell() };
S.att.forEach(function (a) {
var w = Math.pow(0.5, (dn - a[1]) / 45), u = a[8] || (a[0].slice(0, 2) === 'h|' && (J.topic(a[0].split('|')[1]) || {}).u) || '', t = a[10] || (a[0].slice(0, 2) === 'h|' ? a[0].split('|')[1] : ''), d = a[9] == null ? LN.dimOf(a[0], '', u) : a[9];
[[ix.units, u], [ix.topics, t]].forEach(function (x) {
if (!x[1]) return;
var c = x[0][x[1]] || (x[0][x[1]] = cell());
put(c, a, w); put(c.dims[d] || (c.dims[d] = cell()), a, w);
});
put(ix.dims[d], a, w); put(ix.all, a, w);
});
cache = ix; cacheKey = key; return ix;
};
function score(c) { return c && c.w ? (c.s + 3 * 0.25) / (c.w + 3) : 0; }
function perf(c) {
if (!c) return null;
var tw = 0, ts = 0;
c.dims.forEach(function (d, i) { if (d && d.n >= 3) { tw += LN.DIMS[i].w; ts += LN.DIMS[i].w * score(d); } });
return tw ? ts / tw : c.n >= 3 ? score(c) : null;
}
LN.MIN = 5;
LN.band = function (pct, n) { if (n < LN.MIN || pct == null) return 0; for (var i = 1; i < 5; i++) if (pct < LN.BANDS[i].to) return i; return 4; };
function retention(test) {
var S = J.S(), n = 0, s = 0, id, r;
for (id in S.q) if (test(id)) { r = J.qRecord(id); if (r[1]) { n++; s += J.recallNow(r[5], r[2]); } }
for (id in S.cards) if (S.cards[id][2] && test(id)) { r = S.cards[id]; n++; s += J.recallNow(r[4] || 1, r[5] || D.num()); }
return { n: n, v: n ? s / n : 0 };
}
LN.retention = function (topicId) { return retention(topicId ? function (id) { return id.split('|')[1] === topicId; } : function () { return true; }); };
LN.topic = function (id) {
var S = J.S(), st = S.topics[id] || {}, c = LN.index().topics[id], p = perf(c), n = c ? c.n : 0, ret = LN.retention(id);
var study = [0, 0.4, 0.8, 1][st.st || 0], ev = Math.min(1, n / 10), rd = S.read[id];
return {
id: id, n: n, ok: c ? c.ok : 0, acc: n ? Math.round(c.ok / n * 100) : null,
dims: LN.DIMS.map(function (d, i) { var x = c && c.dims[i]; return { n: x ? x.n : 0, v: x && x.n >= 3 ? Math.round(score(x) * 100) : null }; }),
read: rd ? rd.p || 0 : (st.st >= 2 ? 100 : 0), notes: !!(S.notes[id] || Object.keys(S.hl[id] || {}).length), revs: st.revs || 0, teach: (S.teach[id] || []).length,
ret: ret.n ? Math.round(ret.v * 100) : null, perf: p == null ? null : Math.round(p * 100), band: LN.band(p == null ? null : p * 100, n),
all: Math.round(100 * (0.35 * study + 0.65 * ev * (p || 0) * (0.7 + 0.3 * ret.v)))
};
};
LN.unit = function (uid) {
var S = J.S(), c = LN.index().units[uid], p = perf(c), n = 0, ok = 0, ts = J.unitTopics(uid);
for (var d in S.log) { var u = (S.log[d].u || {})[uid]; if (u) { n += u[0]; ok += u[1]; } }
if (c && c.n > n) { n = c.n; ok = c.ok; }
if (p == null && n >= 8) p = (ok + 0.75) / (n + 3);
var done = ts.filter(function (t) { return (S.topics[t.id] || {}).st >= 2; }).length, all = ts.length ? ts.reduce(function (s, t) { return s + LN.topic(t.id).all; }, 0) / ts.length : 0;
return { id: uid, n: n, ok: ok, acc: n ? Math.round(ok / n * 100) : null, perf: p == null ? null : Math.round(p * 100), band: LN.band(p == null ? null : p * 100, n), done: done, of: ts.length, cover: ts.length ? Math.round(done / ts.length * 100) : 0, all: Math.round(all), dims: LN.DIMS.map(function (x, i) { var y = c && c.dims[i]; return { n: y ? y.n : 0, v: y && y.n >= 3 ? Math.round(score(y) * 100) : null }; }) };
};
LN.strand = function (s) {
var us = s.units.filter(function (u) { return J.unit(u); }).map(LN.unit), of = 0, done = 0, n = 0, ok = 0;
us.forEach(function (u) { of += u.of; done += u.done; n += u.n; ok += u.ok; });
return { of: of, done: done, cover: of ? Math.round(done / of * 100) : 0, n: n, acc: n ? Math.round(ok / n * 100) : null, units: us };
};
LN.weak = function (k) {
var out = [];
J.topics.forEach(function (t) { var m = LN.index().topics[t.id]; if (m && m.n >= 8) { var p = perf(m) * 100; if (p < 70) out.push({ topic: t.id, unit: t.u, t: t.t, p: Math.round(p), n: m.n }); } });
var seen = {}; out.forEach(function (x) { seen[x.unit] = 1; });
J.units.forEach(function (u) { var m = LN.unit(u.id); if (!seen[u.id] && m.n >= 8 && m.perf != null && m.perf < 70) out.push({ unit: u.id, t: J.unitLabel(u, 1), p: m.perf, n: m.n }); });
return out.sort(function (a, b) { return a.p - b.p; }).slice(0, k || 5);
};
LN.days = function (n, end) {
var S = J.S(), out = [], e = end || D.today();
for (var i = n - 1; i >= 0; i--) { var d = D.add(e, -i), l = S.log[d]; out.push({ d: d, q: l ? l.q : 0, c: l ? l.c : 0, min: J.minutesOn(d), cards: l ? l.cards : 0, rev: l ? l.revised : 0, learned: l ? (l.learned || []).length : 0, on: !!(l && (l.q || l.min || l.cards || l.revised || (l.learned || []).length || l.vid || (l.act && Object.keys(l.act).length))) }); }
return out;
};
LN.span = function (n, end) {
var t = { q: 0, c: 0, min: 0, cards: 0, rev: 0, learned: 0, days: 0 };
LN.days(n, end).forEach(function (x) { t.q += x.q; t.c += x.c; t.min += x.min; t.cards += x.cards; t.rev += x.rev; t.learned += x.learned; if (x.on) t.days++; });
t.acc = t.q ? Math.round(t.c / t.q * 100) : null; return t;
};
LN.calibration = function (from) {
var b = [0, 1, 2, 3].map(function () { return { n: 0, ok: 0 }; });
J.S().att.forEach(function (a) { if (from && a[1] < from) return; b[a[5] || 0].n++; if (a[2]) b[a[5] || 0].ok++; });
b.forEach(function (x) { x.p = x.n ? Math.round(x.ok / x.n * 100) : null; });
return { by: b, stated: b[1].n + b[2].n + b[3].n };
};
LN.times = function (from) {
var r = { n: 0, s: 0, okN: 0, okS: 0, noN: 0, noS: 0, slow: 0, fast: 0, chg: 0, chgOk: 0, units: {}, modes: {} };
J.S().att.forEach(function (a) {
if (!(a[4] > 0) || (from && a[1] < from)) return;
var t = Math.min(a[4], 600); r.n++; r.s += t;
if (a[2]) { r.okN++; r.okS += t; } else { r.noN++; r.noS += t; }
if (t > 90) r.slow++; if (t < 10) r.fast++;
if (a[6]) { r.chg++; if (a[2]) r.chgOk++; }
var u = a[8] || ''; if (u) { var x = r.units[u] || (r.units[u] = [0, 0]); x[0]++; x[1] += t; }
var m = r.modes[a[7] || 'p'] || (r.modes[a[7] || 'p'] = [0, 0]); m[0]++; m[1] += t;
});
r.avg = r.n ? r.s / r.n : 0; r.avgOk = r.okN ? r.okS / r.okN : 0; r.avgNo = r.noN ? r.noS / r.noN : 0; return r;
};
LN.readiness = function () {
var S = J.S(), h1 = 0, d1 = 0, h2 = 0, d2 = 0;
J.topics.forEach(function (t) { var st = (S.topics[t.id] || {}).st >= 2; if (t.u.charAt(0) === 'P') { h1 += t.h; if (st) d1 += t.h; } else if (t.u.charAt(0) === 'H') { h2 += t.h; if (st) d2 += t.h; } });
var core = J.units.filter(function (u) { return /^[HP]/.test(u.id); }), mast = 0;
core.forEach(function (u) { var m = LN.unit(u.id); mast += (m.perf || 0) * Math.min(1, m.n / 40) * (u.paper === 1 ? 1 : 2); });
mast = mast / core.reduce(function (s, u) { return s + (u.paper === 1 ? 1 : 2); }, 0);
var m30 = LN.span(30), m28 = LN.span(28), tm = LN.times(D.num() - 60), ret = LN.retention(), total = J.totalQ(), learned = J.learnedCount();
var parts = [
{ t: 'Coverage of the syllabus', w: 25, v: Math.round(100 * ((h1 ? d1 / h1 : 0) + 2 * (h2 ? d2 / h2 : 0)) / 3), d: 'Hours of topics studied, with Paper 2 counted twice as heavily as Paper 1, as in the examination.' },
{ t: 'Mastery of units', w: 25, v: Math.round(mast), d: 'Weighted accuracy in each unit, discounted until forty questions have been attempted in it.' },
{ t: 'Accuracy, last 30 days', w: 20, v: m30.q >= 30 ? m30.acc : 0, d: 'Counted once thirty questions have been answered in the period.' },
{ t: 'Estimated retention', w: 15, v: ret.n >= 20 ? Math.round(ret.v * 100) : 0, d: 'Present recall estimated from the revision schedule, counted from twenty items.' },
{ t: 'Consistency, last 28 days', w: 7.5, v: Math.min(100, Math.round(m28.days / 24 * 100)), d: 'Active days, with four rest days allowed.' },
{ t: 'Pace', w: 7.5, v: tm.n >= 30 ? Math.round(100 * Math.min(1, 72 / Math.max(30, tm.avg))) : 0, d: 'Average time per question against the 72 seconds the examination allows.' }
];
var need = []; if (total < 100) need.push(100 - total + ' more questions'); if (learned < 10) need.push(10 - learned + ' more topics studied');
return { parts: parts, v: Math.round(parts.reduce(function (s, p) { return s + p.v * p.w; }, 0) / 100), enough: !need.length, need: need };
};
LN.inferError = function (id, kind, dim, conf, sec, before) {
if (conf === 1) return 'guess';
if (before && before.ok && sec && sec < 12) return 'careless';
if (dim === 1) return 'chron';
if (dim === 2) return 'histo';
if (/^(ar|s2|st|ma)$/.test(kind || '')) return 'concept';
return 'fact';
};
J.on('answer', function (a) {
var S = J.S(), e = S.err[a.id], dn = D.num();
if (!a.ok) {
if (!e) e = S.err[a.id] = { n: 0 };
e.n++; e.last = dn; e.res = 0; e.okd = []; e.p = a.pick; e.c = a.conf;
if (e.by !== 'reader') { e.t = LN.inferError(a.id, a.kind, a.dim, a.conf, a.sec, a.before); e.by = 'inferred'; }
e.u = a.unit || e.u; e.tp = a.topic || e.tp;
} else if (e && !e.res) {
e.okd = e.okd || []; if (dn > e.last && e.okd.indexOf(dn) < 0) e.okd.push(dn);
if (e.okd.length >= 2) e.res = dn;
}
});
LN.errors = function (open) { var S = J.S(), out = []; for (var id in S.err) if (!open || !S.err[id].res) out.push(id); return out.sort(function (a, b) { return (S.err[b].last || 0) - (S.err[a].last || 0); }); };
LN.stage = function (uid) {
var by = {};
J.S().att.forEach(function (a) { if (uid && a[8] !== uid) return; var l = a[11] || 1; (by[l] = by[l] || []).push(a[2]); });
for (var l = 1; l < 5; l++) { var x = (by[l] || []).slice(-8); if (x.length < 6 || x.reduce(function (s, v) { return s + v; }, 0) / x.length < 0.75) return l; }
return 5;
};
LN.interleave = function (ids, keyOf) {
var g = {}, order = []; ids.forEach(function (id) { var k = keyOf(id) || ''; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(id); });
var out = []; while (out.length < ids.length) { order.sort(function (a, b) { return g[b].length - g[a].length; }); for (var i = 0; i < order.length; i++) if (g[order[i]].length) out.push(g[order[i]].shift()); }
return out;
};
})(window.JRF);


(function (J) {
'use strict';
var CHUNK = 180000, db = null, uid = null, lastSent = {}, timer = null, busy = false, ready = false;
function status(t) { J.syncStatus = t; J.emit('sync', t); }
function base() { return 'data/users/' + uid; }
function pre() { return J.accounts ? J.accounts.cloudPrefix() : 'jrf_'; }
function push() {
if (!db || !uid || busy) return;
busy = true;
var S = J.S(), txt = JSON.stringify(S), n = Math.ceil(txt.length / CHUNK), jobs = [];
for (var i = 0; i < n; i++) {
var part = txt.slice(i * CHUNK, (i + 1) * CHUNK);
if (lastSent[i] === part) continue;
(function (i, part) { jobs.push(db.doc(base() + '/' + pre() + i).set({ i: i, s: part }).then(function () { lastSent[i] = part; })); })(i, part);
}
Promise.all(jobs).then(function () {
return db.doc(base() + '/' + pre() + 'meta').set({ n: n, savedAt: S.savedAt || Date.now(), activeAt: S.activeAt || 0, v: 1 });
}).then(function () {
if (J.accounts && J.accounts.list().length) return db.doc(base() + '/jrf_accounts').set({ list: J.accounts.list() });
}).then(function () { status('Saved to your account'); }, function (e) {
status(e && e.code === 'quota_exceeded' ? 'The account copy is full; download a backup from Settings' : 'Saved on this device; the account copy will be retried');
}).then(function () { busy = false; });
}
function schedule() { if (!ready) return; clearTimeout(timer); timer = setTimeout(push, 15000); }
function pull() {
return db.doc(base() + '/' + pre() + 'meta').get().then(function (m) {
if (!m.exists) return false;
var meta = m.data(), local = J.bootActiveAt || 0, now = J.S().activeAt || 0;
if (!meta || !((meta.activeAt || 0) > local) || now > local) return false;
var reads = [];
for (var i = 0; i < meta.n; i++) reads.push(db.doc(base() + '/' + pre() + i).get());
return Promise.all(reads).then(function (snaps) {
var parts = snaps.map(function (s) { return s.exists ? (s.data() || {}).s || '' : ''; });
if (parts.some(function (p) { return !p; })) return false;
J.keepCopy('before loading the account copy'); J.importData(parts.join(''));
parts.forEach(function (p, i) { lastSent[i] = p; });
return true;
});
});
}
J.syncInit = function () {
if (!window.claude || typeof window.claude.use !== 'function') return;
var giveUp = setTimeout(function () { status(''); }, 10000);
Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (r) {
clearTimeout(giveUp);
db = r[0]; var user = r[1];
if (!db || !user) return null;
return user.id();
}).then(function (id) {
if (!id) return;
uid = id;
db.doc(base() + '/jrf_accounts').get().then(function (a) { if (a.exists && J.accounts) { var n = J.accounts.merge((a.data() || {}).list); if (n) J.UI.toast((n > 1 ? n + ' accounts' : 'One account') + ' from your other device added to the list'); } }, function () {});
return pull().then(function (changed) {
ready = true;
if (changed) { J.UI.applyPrefs(); J.UI.toast('The newer record from your account has been loaded'); J.UI.route(); }
else schedule();
status('Synced');
});
}).catch(function () { ready = !!(db && uid); status('Saved on this device'); });
J.on('saved', schedule);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && ready) { clearTimeout(timer); push(); } });
};
})(window.JRF);


(function (J) {
'use strict';
var D = J.date;
var HIST = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'];
var P1 = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10'];
function hours(t) {
var g = J.S().diag, w = g && g.w ? g.w[t.u.charAt(0) === 'P' ? 'gen' : ({ H1: 'anc', H2: 'anc', H3: 'anc', H4: 'med', H5: 'med', H6: 'med', H7: 'mod', H8: 'mod', H9: 'mod', H10: 'his', W1: 'wor' })[t.u]] : 1;
return t.h * (w || 1);
}
function build(start, totalDays, learned) {
learned = learned || {};
var hist = J.topics.filter(function (t) { return t.u.charAt(0) === 'H' && !learned[t.id]; });
var p1 = J.topics.filter(function (t) { return t.u.charAt(0) === 'P' && !learned[t.id]; });
var n = Math.max(14, totalDays);
var buildDays = Math.round(n * 0.70), reviseDays = Math.round(n * 0.175), mockDays = n - buildDays - reviseDays;
var days = [];
var studyIdx = [];
for (var d = 0; d < buildDays; d++) {
var weekly = (d + 1) % 7 === 0;
days.push({ d: d, date: D.add(start, d), phase: 1, weekly: weekly, tasks: [] });
if (!weekly) studyIdx.push(d);
}
var totalH = hist.reduce(function (s, t) { return s + hours(t); }, 0) || 1, cum = 0;
hist.forEach(function (t) {
var slot = Math.min(studyIdx.length - 1, Math.floor((cum / totalH) * studyIdx.length));
cum += hours(t);
var day = days[studyIdx[slot]];
var lt = day.tasks.filter(function (x) { return x.k === 'learn'; })[0];
if (!lt) { lt = { k: 'learn', ids: [] }; day.tasks.push(lt); }
lt.ids.push(t.id);
});
var every = Math.max(1, Math.floor(studyIdx.length / Math.max(1, p1.length)));
var p1i = 0, drillU = 0;
studyIdx.forEach(function (di, k) {
var day = days[di];
if (k % every === 0 && p1i < p1.length) { day.tasks.push({ k: 'p1', id: p1[p1i++].id }); }
else { day.tasks.push({ k: 'p1drill', u: P1[[4, 5, 6, 7, 8, 9, 3, 0, 1][drillU++ % 9]] }); }
day.tasks.push({ k: 'revise' });
day.tasks.push({ k: 'practice', n: 30 });
});
days.forEach(function (day) {
if (day.weekly) day.tasks = [{ k: 'weekly' }, { k: 'revise' }, { k: 'practice', n: 50, scope: 'week' }];
});
var per = Math.max(1, Math.floor((reviseDays - 1) / HIST.length));
for (var r = 0; r < reviseDays; r++) {
var dd = buildDays + r, u = HIST[Math.min(HIST.length - 1, Math.floor(r / per))];
var last = r === reviseDays - 1;
days.push({ d: dd, date: D.add(start, dd), phase: 2, tasks: last ? [{ k: 'mock' }, { k: 'analyse' }] : [{ k: 'sprint', u: u }, { k: 'revise' }, { k: 'unittest', u: u, n: 50 }, { k: 'p1drill', u: P1[r % 10] }] });
}
for (var m = 0; m < mockDays; m++) {
var d3 = buildDays + reviseDays + m, isLast = m >= mockDays - 2;
var tasks = isLast ? [{ k: 'light' }, { k: 'revise' }] : (m % 2 === 0 ? [{ k: 'mock' }, { k: 'analyse' }] : [{ k: 'weak' }, { k: 'revise' }, { k: 'practice', n: 60, scope: 'mistakes' }]);
days.push({ d: d3, date: D.add(start, d3), phase: 3, tasks: tasks });
}
return { start: start, n: n, made: D.today(), days: days };
}
J.planEnsure = function () {
var S = J.S();
if (!S.plan || !S.plan.days || S.plan.start !== S.profile.start && !S.plan.replanned) {
S.plan = build(S.profile.start, S.profile.days);
J.save();
}
return S.plan;
};
J.planRebuild = function () {
var S = J.S();
S.plan = build(S.profile.start, S.profile.days); J.save(); return S.plan;
};
J.planReplan = function () {
var S = J.S(), today = D.today(), end = S.profile.examDate && S.profile.examDate > today ? D.add(S.profile.examDate, -1) : D.add(S.profile.start, S.profile.days - 1);
var left = Math.max(14, D.diff(today, end) + 1), learned = {};
for (var k in S.topics) if (S.topics[k].st >= 2) learned[k] = 1;
S.plan = build(today, left, learned); S.plan.replanned = true; J.save(); return S.plan;
};
J.planForExam = function (date) {
var S = J.S(), today = D.today(); S.profile.examDate = date || '';
if (date && date > today) { S.profile.start = today; S.profile.days = Math.max(14, D.diff(today, date)); J.planReplan(); } else J.save();
};
J.planToday = function () {
var p = J.planEnsure(), t = D.today();
for (var i = 0; i < p.days.length; i++) if (p.days[i].date === t) return p.days[i];
return null;
};
J.dayNumber = function () { var S = J.S(); return D.diff(S.profile.start, D.today()) + 1; };
J.phaseName = function (ph) { return ph === 1 ? 'Coverage' : ph === 2 ? 'Revision' : 'Mock examinations'; };
J.planBehind = function () {
var p = J.planEnsure(), t = D.today(), S = J.S(), due = [];
p.days.forEach(function (day) {
if (day.date >= t) return;
day.tasks.forEach(function (x) {
if (x.k === 'learn') x.ids.forEach(function (id) { if (!(S.topics[id] && S.topics[id].st >= 2)) due.push(id); });
if (x.k === 'p1' && !(S.topics[x.id] && S.topics[x.id].st >= 2)) due.push(x.id);
});
});
return due;
};
function tt(id) { return (J.topic(id) || { t: id }).t; }
J.taskLabel = function (x) {
var u = x.u && J.unit(x.u);
switch (x.k) {
case 'learn': return 'Study ' + J.UI.list(x.ids.map(tt));
case 'p1': return 'Paper 1: ' + tt(x.id);
case 'p1drill': return 'Paper 1 practice: ' + u.name;
case 'revise': return 'Revise everything that falls due today';
case 'practice': return x.scope === 'mistakes' ? 'Return to ' + x.n + ' questions from the error notebook' : x.scope === 'week' ? 'Answer ' + x.n + ' questions on this week\u2019s units' : 'Answer ' + x.n + ' questions from the units studied so far';
case 'weekly': return 'Weekly review of the topics studied since the last review day';
case 'sprint': return 'Unit revision: ' + J.unitLabel(u, 1);
case 'unittest': return 'Timed unit test, Unit ' + u.n + ', ' + x.n + ' questions';
case 'mock': return 'Full mock examination, 150 questions in three hours';
case 'analyse': return 'Review the mock and return to every question missed';
case 'weak': return 'Work on the weakest topics first';
case 'light': return 'A light day: memory aids and the timeline, then rest';
}
return x.k;
};
J.taskMinutes = function (x) {
var S = J.S();
switch (x.k) {
case 'learn': return Math.round(x.ids.reduce(function (s, id) { return s + ((S.topics[id] || {}).st >= 2 ? 0 : (J.topic(id) || { h: 1 }).h * 60); }, 0));
case 'p1': return Math.round((J.topic(x.id) || { h: 1 }).h * 60);
case 'p1drill': return 18;
case 'revise': return J.dueMinutes();
case 'practice': return Math.round(x.n * 1.2);
case 'weekly': return 45; case 'sprint': return 60; case 'unittest': return Math.round(x.n * 1.2);
case 'mock': return 180; case 'analyse': return 60; case 'weak': return 45; case 'light': return 40;
}
return 20;
};
J.dueReviews = function () { var S = J.S(); return J.cardsDue().filter(function (id) { return S.cards[id][2] > 0; }); };
J.dueCounts = function () { return { topics: J.topicsDue().length, cards: J.dueReviews().length, fresh: J.cardsDue().length - J.dueReviews().length, questions: J.mistakesDue().length }; };
J.dueMinutes = function () { var d = J.dueCounts(); return Math.round(d.topics * 5 + Math.min(d.cards, 80) * 0.3 + Math.min(d.fresh, J.S().prefs.newCards) * 0.4 + Math.min(d.questions, 40) * 1); };
J.learnedUnits = function () { var S = J.S(), u = {}; J.topics.forEach(function (t) { if ((S.topics[t.id] || {}).st >= 2) u[t.u] = 1; }); return Object.keys(u); };
J.taskDone = function (day, x, i) {
var S = J.S(), tick = (S.planTicks || {})[day.date] || {};
if (tick[i]) return true;
var l = S.log[day.date] || { q: 0, u: {} };
switch (x.k) {
case 'learn': return x.ids.every(function (id) { return (S.topics[id] || {}).st >= 2; });
case 'p1': return (S.topics[x.id] || {}).st >= 2;
case 'p1drill': return ((l.u || {})[x.u] || [0])[0] >= 15;
case 'practice': return l.q >= x.n;
case 'unittest': return ((l.u || {})[x.u] || [0])[0] >= x.n;
case 'revise': var d = J.dueCounts(); return day.date === D.today() && !d.topics && !d.cards && !d.questions;
case 'mock': return S.mocks.some(function (m) { return m.day === day.date; });
case 'weak': return !!(S.did && S.did['weak' + day.date]);
}
return false;
};
J.agenda = function () {
var S = J.S(), day = J.planToday(), t = D.today(), out = [], d = J.dueCounts(), used = 0;
var budget = (S.dayMin && S.dayMin[0] === t ? S.dayMin[1] : 0) || (S.profile.hours ? S.profile.hours * 60 : S.profile.goalMin) || 150;
var tasks = day ? day.tasks : [{ k: 'revise' }, { k: 'practice', n: 30 }], holder = day || { date: t, tasks: tasks };
var rank = { revise: 0, mock: 1, learn: 2, sprint: 2, weekly: 2, p1: 3, weak: 4, practice: 5, unittest: 5, analyse: 5, p1drill: 6, light: 7 };
tasks.forEach(function (x, i) { out.push({ x: x, i: i, t: J.taskLabel(x), done: J.taskDone(holder, x, i), min: J.taskMinutes(x), r: rank[x.k] == null ? 9 : rank[x.k] }); });
var weak = J.learner.weak(1)[0];
if (weak && !tasks.some(function (x) { return x.k === 'weak' || x.k === 'mock'; })) out.push({ x: { k: 'weakone', id: weak.topic, u: weak.unit }, i: 'w', t: 'Return to a weak area: ' + weak.t, why: weak.p + ' per cent over ' + weak.n + ' attempts', done: !!(((S.log[t] || {}).u || {})[weak.unit] && S.did && S.did['w' + t] === (weak.topic || weak.unit)), min: 15, r: 4 });
out = out.filter(function (a) { return !(a.x.k === 'revise' && !a.done && !(d.topics + d.cards + d.questions + d.fresh)); });
out.sort(function (a, b) { return a.r - b.r; });
out.forEach(function (a) { if (a.done) return; a.over = used > 0 && used + a.min > budget * 1.15; if (!a.over) used += a.min; });
return { list: out, day: day, budget: budget, used: used, holder: holder };
};
})(window.JRF);


(function (J) {
'use strict';
J.SECTIONS = [
{ id: 'today', t: 'Dashboard', mob: 'Home', ic: 'home' },
{ id: 'study', t: 'Study', mob: 'Study', ic: 'book', d: 'Notes, lectures, revision and the full syllabus of both papers.' },
{ id: 'practice', t: 'Practice', mob: 'Practice', ic: 'target', d: 'Question sets, mock examinations, the error notebook and the learning lab.' },
{ id: 'papers', t: 'Previous papers', mob: 'Papers', ic: 'scroll', d: 'Question papers of past years, sat like a mock or solved question by question.' },
{ id: 'research', t: 'Research', mob: 'Library', ic: 'library', d: 'Source library, historians, debates, atlas and the knowledge graph.' },
{ id: 'analytics', t: 'Analytics', mob: 'Stats', ic: 'chart', d: 'Mastery, errors, timing and reports drawn from your own record.' }
];
J.ROUTES = {
today: { s: 'today', t: 'Dashboard', need: [] },
study: { s: 'study', t: 'Study', need: ['study'], hub: 1 },
visual: { s: 'study', t: 'Interactive learning studio', d: 'Timelines, books, maps, flowcharts and cards for visual memory and active recall.', need: ['chronicle', 'shelf', 'process', 'mapping'], nav: 1, lv: 1 },
'timeline-lab': { s: 'study', t: 'Timeline lab', d: 'Events to scale, landmark dates and the record of each event.', need: ['chronicle', 'process'], up: 'visual' },
event: { s: 'study', t: 'Event', need: ['chronicle', 'process'], up: 'timeline-lab' },
'book-library': { s: 'study', t: 'Book library', d: 'A shelf of the books of the syllabus, their identity cards and matching games.', need: ['shelf', 'chronicle'], up: 'visual' },
'map-explorer': { s: 'study', t: 'Map explorer', d: 'Territory and movement stage by stage, with questions that follow.', need: ['mapping', 'chronicle'], up: 'visual' },
flowcharts: { s: 'study', t: 'Flowchart studio', d: 'Causes and consequences that can be hidden, rebuilt and tested.', need: ['process', 'chronicle'], up: 'visual' },
'historian-hub': { s: 'study', t: 'Historian hub', d: 'Historians, their influences and their opponents.', need: ['shelf', 'chronicle'], up: 'visual' },
'memory-cards': { s: 'study', t: 'Memory cards', d: 'Staged cards, mnemonics, mixed revision and the memory dashboard.', need: ['topics', 'bank', 'memory'], up: 'visual' },
'error-review': { s: 'study', t: 'Error notebook of the studio', d: 'Mistakes turned into statements to be learned and tested again.', need: ['topics', 'bank', 'memory'], up: 'visual' },
'revision-vault': { s: 'study', t: 'Revision vault', d: 'Your own collections of events, books, pictures and maps.', need: ['vault'], up: 'visual' },
'mind-maps': { s: 'study', t: 'Mind map lab', d: 'A map of every major topic, to be hidden, rebuilt and edited.', need: ['minds', 'chronicle'], up: 'visual' },
'chronology-games': { s: 'study', t: 'Chronology games', d: 'Ordering puzzles, broken sequences, one year rebuilt and escape rooms.', need: ['chronicle', 'practice'], up: 'visual' },
syllabus: { s: 'study', t: 'Syllabus and topics', d: 'Every unit and topic of both papers with your progress.', need: ['study'], nav: 1, lv: 1 },
unit: { s: 'study', t: 'Unit workspace', need: ['topics', 'study'], up: 'syllabus' },
learn: { s: 'study', t: 'Topic', need: ['topics', 'study'], up: 'syllabus' },
plan: { s: 'study', t: 'Study plan', d: 'The day by day schedule up to your examination date.', need: ['study'], nav: 1, lv: 1 },
revise: { s: 'study', t: 'Revision centre', d: 'Topics, flashcards and questions whose review falls due today.', need: ['topics', 'bank', 'study'], nav: 1, lv: 1 },
cards: { s: 'study', t: 'Flashcards', need: ['topics', 'bank', 'study'], up: 'revise' },
videos: { s: 'study', t: 'Lectures', d: 'Playlists for every unit, with a record of what you have watched.', need: ['lectures'], nav: 1, lv: 1 },
diagrams: { s: 'study', t: 'Diagrams', d: 'Administrative charts, sequences and comparison tables that can be hidden for recall.', need: ['topics', 'study', 'diagrams'], nav: 1, lv: 2 },
diag: { s: 'study', t: 'Diagram', need: ['topics', 'study', 'diagrams'], up: 'diagrams' },
glossary: { s: 'study', t: 'Glossary and memory aids', d: 'The key terms of the syllabus and the mnemonics attached to topics.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
diagnostic: { s: 'study', t: 'Diagnostic assessment', d: 'A short test across all areas that sets your starting plan.', need: ['topics', 'bank', 'practice'], lv: 1 },
practice: { s: 'practice', t: 'Practice', need: ['topics', 'bank', 'practice'], hub: 1 },
quiz: { s: 'practice', t: 'Question set', need: ['topics', 'bank', 'practice'], up: 'practice' },
mock: { s: 'practice', t: 'Mock examinations', d: 'A timed paper in the examination format, with a full analysis afterwards.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 1 },
lab: { s: 'practice', t: 'Learning lab', d: 'Exercises in chronology, evidence, elimination, statistics, logic and research design.', need: ['topics', 'bank', 'practice', 'research', 'atlas', 'lab'], nav: 1, lv: 2 },
errors: { s: 'practice', t: 'Error notebook', d: 'Every mistake with its likely cause, a remedy and its state.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 1 },
collections: { s: 'practice', t: 'Saved questions', d: 'Bookmarks, marked questions, notes and your own collections.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 2 },
papers: { s: 'papers', t: 'Previous papers', need: ['topics', 'bank', 'practice', 'papers'], hub: 1 },
'papers-history': { s: 'papers', v: 'papers', p: 'history', t: 'UGC NET History', d: 'Paper 2, year by year, each to be sat in two hours.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
'papers-entrance': { s: 'papers', v: 'papers', p: 'entrance', t: 'CUET PG and MA entrance', d: 'Entrance examinations for the MA in History.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
'papers-general': { s: 'papers', v: 'papers', p: 'general', t: 'Paper 1 by year', d: 'The general paper of every session and shift, each to be solved in one hour.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
'papers-units': { s: 'papers', v: 'papers', p: 'units', t: 'Papers by unit and topic', d: 'Questions of all years on one unit, and the topics that recur most.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
paper: { s: 'papers', t: 'Question paper', need: ['topics', 'bank', 'practice', 'papers'], up: 'papers' },
pyq: { s: 'papers', t: 'Import and analyse papers', d: 'Add papers that you hold and study what recurs in them, by theme, format and unit.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 2 },
research: { s: 'research', t: 'Research', need: ['research'], hub: 1 },
library: { s: 'research', t: 'Source library', d: 'Books, primary sources and official documents with bibliographic records.', need: ['research'], nav: 1, lv: 1 },
source: { s: 'research', t: 'Source', need: ['research'], up: 'library' },
studio: { s: 'research', t: 'Historiography studio', d: 'Debates set side by side, a comparison matrix, contested concepts and a source laboratory.', need: ['research'], nav: 1, lv: 2 },
debate: { s: 'research', t: 'Debate', need: ['research'], up: 'studio' },
histo: { s: 'research', t: 'Historians and schools', d: 'Historians, their works, methods and the schools they are associated with.', need: ['topics', 'bank', 'research', 'scholars'], nav: 1, lv: 2 },
maps: { s: 'research', t: 'Historical atlas', d: 'Sites, inscriptions, capitals, battles and movements on one map.', need: ['atlas'], nav: 1, lv: 1 },
timeline: { s: 'research', t: 'Timeline', d: 'Dated events that can be filtered, compared across regions and turned into exercises.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
dynasties: { s: 'research', t: 'Dynasties and rulers', d: 'Orders of succession, reigns and what each ruler is known for.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
dyn: { s: 'research', t: 'Dynasty', need: ['topics', 'bank', 'atlas'], up: 'dynasties' },
graph: { s: 'research', t: 'Knowledge graph', d: 'How historians, books, concepts, topics and questions connect.', need: ['topics', 'bank', 'research', 'scholars'], nav: 1, lv: 3 },
books: { s: 'research', t: 'Your books', d: 'Load your own copies on this device to draw facts, cards and coverage from them.', need: ['topics', 'bank', 'practice', 'study', 'books'], nav: 1, lv: 3 },
book: { s: 'research', t: 'Your book', need: ['topics', 'bank', 'practice', 'study', 'books'], up: 'books' },
analytics: { s: 'analytics', t: 'Analytics', need: ['analytics'], hub: 1 },
mastery: { s: 'analytics', t: 'Syllabus mastery', d: 'Recall, chronology, historiography and previous papers, topic by topic.', need: ['analytics'], nav: 1, lv: 1 },
insights: { s: 'analytics', t: 'Errors, time and confidence', d: 'Why marks are lost, how time is spent and how well confidence matches results.', need: ['analytics'], nav: 1, lv: 2 },
reports: { s: 'analytics', t: 'Reports', d: 'Daily, weekly and monthly records, ready to print or save as PDF.', need: ['topics', 'bank', 'analytics'], nav: 1, lv: 1 },
exports: { s: 'analytics', t: 'Printable booklets', d: 'Unit notes, revision sheets, error notebook, schedules and bibliographies.', need: ['topics', 'analytics'], nav: 1, lv: 2 },
badges: { s: 'analytics', t: 'Milestones', d: 'Study continuity and points reached so far.', need: ['analytics'], nav: 1, lv: 1 },
tweaks: { s: '', t: 'Settings', d: 'Appearance, reading, study preferences and your data.', need: ['pages'], ic: 'sliders' },
account: { s: '', t: 'Account', d: 'Name, PIN and moving progress between devices.', need: ['pages'], up: 'tweaks' },
calendar: { s: '', t: 'Calendar', d: 'Send the plan to your calendar.', need: ['pages'], up: 'tweaks' },
help: { s: '', t: 'Help', d: 'How the platform works and answers to common questions.', need: ['pages'], ic: 'help' },
exam: { s: '', t: 'The examination', d: 'Pattern, question formats and strategy.', need: ['pages'], up: 'help' },
search: { s: '', t: 'Search', need: ['topics', 'bank', 'atlas', 'diagrams', 'research', 'search'] },
about: { s: '', t: 'About', d: 'Why the platform exists, who maintains it and what it does not claim.', need: ['pages'] },
methodology: { s: '', t: 'Methodology', d: 'How mastery, difficulty, weakness, revision and readiness are calculated.', need: ['pages'], up: 'about' },
editorial: { s: '', t: 'Editorial policy', d: 'How questions and notes are written, sourced, labelled and corrected.', need: ['pages'], up: 'about' },
privacy: { s: '', t: 'Privacy and data', d: 'What is stored, where, and how to remove it.', need: ['pages'], up: 'about' },
terms: { s: '', t: 'Terms of use', d: 'Conditions of use, affiliation and copyright.', need: ['pages'], up: 'about' },
corrections: { s: '', t: 'Corrections', d: 'The correction policy, the public log and how to report an error.', need: ['pages'], up: 'about' },
changelog: { s: '', t: 'Editions and changes', d: 'What each content edition added or revised.', need: ['pages'], up: 'about' },
contact: { s: '', t: 'Contact', d: 'How to reach the maintainer.', need: ['pages'], up: 'about' },
resources: { s: '', t: 'Resource centre', d: 'Open samples: a unit note, an essay, questions and the syllabus.', need: ['topics', 'bank', 'pages'], up: 'about' },
digest: { s: '', t: 'Weekly digest', d: 'One debate, five questions, one historian, one chronology and one exam insight.', need: ['topics', 'bank', 'practice', 'research', 'pages'] },
desk: { s: '', t: 'Editorial desk', d: 'Draft, check and export questions and references.', need: ['topics', 'bank', 'practice', 'research', 'desk'], up: 'editorial', lv: 3 },
welcome: { s: '', t: 'Introduction', need: ['pages'] },
'sign-in': { s: '', t: 'Sign in', need: [] },
register: { s: '', t: 'Create account', need: [] },
reset: { s: '', t: 'Set a new password', need: [] },
workspace: { s: '', t: 'Workspace', d: 'Sync, backups, devices and activity of your account.', need: [], ic: 'vault', cloud: 1 },
'workspace-backup': { s: '', t: 'Cloud backup', d: 'Back up, compare and restore the record in your account.', need: [], up: 'workspace', cloud: 1 },
'workspace-devices': { s: '', t: 'Device sync', d: 'Devices signed in to your account, with the time of the last sync.', need: [], up: 'workspace', cloud: 1 },
'workspace-versions': { s: '', t: 'Versions', d: 'Two versions of one entry, and earlier or deleted notes.', need: [], up: 'workspace', cloud: 1 },
'workspace-activity': { s: '', t: 'Activity history', d: 'Sign-ins, backups and restorations of your account.', need: [], up: 'workspace', cloud: 1 },
'workspace-profile': { s: '', t: 'Your account', d: 'Name, password, signing out and deletion of the account.', need: [], up: 'workspace', cloud: 1 },
'workspace-move': { s: '', t: 'Bring a record into the account', need: [], up: 'workspace' },
'workspace-students': { s: '', t: 'Students', need: [], up: 'workspace' },
'workspace-student': { s: '', t: 'Student', need: [], up: 'workspace-students' }
};
J.ALIAS = { more: 'study', settings: 'tweaks', paper2: 'syllabus', paper1: 'syllabus', mistakes: 'errors', home: 'today', dashboard: 'today', lectures: 'videos', atlas: 'maps', historians: 'histo', stats: 'analytics' };
J.PREFIXES = ['paper', 'learn', 'dyn', 'quiz', 'cards', 'unit', 'book', 'histo', 'diag', 'source', 'debate', 'studio', 'lab', 'exports', 'library', 'insights', 'mock', 'errors', 'corrections', 'pyq', 'maps', 'timeline', 'graph', 'mastery', 'reports',
'event', 'timeline-lab', 'book-library', 'map-explorer', 'flowcharts', 'historian-hub', 'chronology-games', 'memory-cards', 'error-review', 'mind-maps', 'revision-vault', 'workspace-backup', 'workspace-activity', 'workspace-student'];
J.inSection = function (s, onlyNav) {
return Object.keys(J.ROUTES).filter(function (k) { var r = J.ROUTES[k]; return r.s === s && !r.hub && r.d && (!onlyNav || r.nav); });
};
J.LEVELS = { essential: 1, advanced: 2, research: 3 };
})(window.JRF);


(function (J) {
'use strict';
var U = (J.UI = {});
function h(tag, attrs) {
var el = document.createElement(tag);
if (attrs) for (var k in attrs) {
var v = attrs[k];
if (v == null || v === false) continue;
if (k === 'class') el.className = v;
else if (k === 'html') el.innerHTML = v;
else if (k === 'text') el.textContent = v;
else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
else if (k === 'style' && typeof v === 'object') { for (var p in v) { if (p.slice(0, 2) === '--') el.style.setProperty(p, v[p]); else el.style[p] = v[p]; } }
else el.setAttribute(k, v === true ? '' : v);
}
for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
return el;
}
function add(el, c) {
if (c == null || c === false || c === true) return;
if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
if (typeof c === 'string' || typeof c === 'number') { el.appendChild(document.createTextNode(String(c))); return; }
el.appendChild(c);
}
U.h = h; U.add = add;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
U.esc = esc;
U.md = function (s) {
return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, '$1<i>$2</i>').replace(/\n/g, '<br>');
};
U.mdEl = function (tag, s, attrs) { var e = h(tag, attrs); e.innerHTML = U.md(s); return e; };
U.plain = function (s) { return String(s).replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, '$1$2'); };
U.n = function (n, one, many) { return (n ? n.toLocaleString('en-IN') : 'no') + ' ' + (n === 1 ? one : many || one + 's'); };
U.num = function (n) { return Number(n || 0).toLocaleString('en-IN'); };
U.mins = function (m) { m = Math.round(m); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); };
U.list = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
U.date = function (s, o) { o = o || {}; var d = s instanceof Date ? s : J.date.parse(s); return (o.wd ? WD[d.getDay()] + ' ' : '') + d.getDate() + ' ' + (o.short ? MON[d.getMonth()].slice(0, 3) : MON[d.getMonth()]) + (o.y ? ' ' + d.getFullYear() : ''); };
var P = {
home: '<path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1z"/>',
book: '<path d="M12 6.3C10.3 5 7.8 4.5 4 4.5v13.7c3.8 0 6.3.5 8 1.8 1.7-1.3 4.2-1.8 8-1.8V4.5c-3.8 0-6.3.5-8 1.8z"/><path d="M12 6.3V20"/>',
library: '<path d="M4.5 20V6M8.5 20V4M12.5 20V6"/><path d="m15.7 6.8 4.3 12.7"/><path d="M3 20h18"/>',
target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4.2v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 19.8v-4.5h4.5"/>',
grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.7M9.5 3h5"/>',
note: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19M9 12.5h7M9 16.2h5"/>',
map: '<path d="M9 4.5 3.5 6.7v13L9 17.5l6 2.2 5.5-2.2v-13L15 6.7z"/><path d="M9 4.5v13M15 6.7v13"/>',
clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2V12l3.2 2"/>',
crown: '<path d="M4 18.5 3 8l5 3.5L12 5l4 6.5L21 8l-1 10.5z"/>',
chart: '<path d="M4 20h16M6.5 20v-7M12 20V5M17.5 20v-10"/>',
sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
x: '<path d="m6 6 12 12M18 6 6 18"/>',
star: '<path d="m12 4 2.4 5 5.5.8-4 3.9.9 5.5L12 16.6l-4.8 2.6.9-5.5-4-3.9 5.5-.8z"/>',
arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>', arrowD: '<path d="M7 7l10 10M17 8.5V17H8.5"/>', up: '<path d="m6 14 6-6 6 6"/>', down: '<path d="m6 10 6 6 6-6"/>', chev: '<path d="m9 6 6 6-6 6"/>',
eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
eyeoff: '<path d="M4 4l16 16M9.9 5.9A9.7 9.7 0 0112 5.7c6 0 9.5 6.3 9.5 6.3a16 16 0 01-3.2 3.7M6.2 7.6C3.8 9.3 2.5 12 2.5 12S6 18.3 12 18.3a9.6 9.6 0 004.3-1M10 10.2a2.8 2.8 0 003.8 3.9"/>',
list: '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4.2 6.5h.1M4.2 12h.1M4.2 17.5h.1"/>',
layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 13 8.5 4.5 8.5-4.5"/>',
play: '<path d="M7.5 5v14l11-7z"/>', pause: '<path d="M8.5 5v14M15.5 5v14"/>', reset: '<path d="M4 12a8 8 0 1 0 2.7-6"/><path d="M4 4.5V9h4.5"/>',
search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
flag: '<path d="M5.5 21V4.5M5.5 5H18l-2.2 4L18 13H5.5"/>',
lamp: '<path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.8 10.6c.6.6.8 1.2.8 2h6c0-.8.2-1.4.8-2A6 6 0 0 0 12 3.5z"/>',
scroll: '<path d="M7 4.5h11.5v10.3"/><path d="M7 4.5A2.5 2.5 0 0 0 4.5 7v1.5H9V7a2 2 0 0 0-2-2.5z"/><path d="M9 7v10.5a2.2 2.2 0 0 0 2.2 2.2h7.6A2.2 2.2 0 0 0 21 17.5v-1.2h-7.6v1.2a2.2 2.2 0 0 1-2.2 2.2"/><path d="M12 9h3.5M12 12h3.5"/>',
bookmark: '<path d="M6.5 4h11v16L12 15.8 6.5 20z"/>',
pen: '<path d="M4 20l1-4.5L16 4.5 19.5 8 8.5 19z"/><path d="m13.5 7 3.5 3.5"/>',
help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 1 1 3.5 2.1c-.8.5-1.2 1-1.2 1.9M12 16.6v.1"/>',
menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', grip: '<path d="M9 6v.01M9 12v.01M9 18v.01M15 6v.01M15 12v.01M15 18v.01" stroke-width="2.6"/>', strike: '<path d="M4.5 12h15"/><path d="M16.5 8.2C15.8 6.4 14.2 5.5 12 5.5c-2.7 0-4.3 1.3-4.3 3.2 0 .7.2 1.3.6 1.8M7.3 15.4c.6 2 2.3 3.1 4.8 3.1 2.7 0 4.5-1.3 4.5-3.4 0-.4-.1-.8-.2-1.1"/>',
graph: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="m8.3 6.8 7.2-.6M7.3 9.2l3.5 6.6M16.7 8.2l-3.5 7.6"/>',
lab: '<path d="M9.5 3.5h5M10.5 3.5v6L5 18.3A1.5 1.5 0 0 0 6.3 20.5h11.4a1.5 1.5 0 0 0 1.3-2.2L13.5 9.5v-6"/><path d="M8 14.5h8"/>',
link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 1 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 1 0 11 18.7l1-1"/>',
print: '<path d="M7 9V4h10v5M7 17H4.5v-6A1.5 1.5 0 0 1 6 9.5h12a1.5 1.5 0 0 1 1.5 1.5v6H17"/><path d="M7 14.5h10V20H7z"/>',
down2: '<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 19.5h14"/>',
sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4M12 16.8v.1"/>',
stupa: '<path d="M4.5 16.5a7.5 7.5 0 0 1 15 0z"/><path d="M3 20h18M5 16.5V20M19 16.5V20M12 9V4M9.5 6.5h5"/>',
dome: '<path d="M6 20v-7.5c0-3 3-4.4 6-7.5 3 3.1 6 4.5 6 7.5V20z"/><path d="M3 20h18M10 20v-4a2 2 0 0 1 4 0v4M12 5V3"/>',
rail: '<rect x="6" y="4" width="12" height="12.5" rx="2.5"/><path d="M6 10.5h12M9 13.5h.1M15 13.5h.1M8.5 16.5 6.5 20.5M15.5 16.5l2 4M7.5 18.5h9"/>',
globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.7 5.2 3.7 8.5s-1.2 6.1-3.7 8.5c-2.5-2.4-3.7-5.2-3.7-8.5S9.5 5.9 12 3.5z"/>',
quill: '<path d="M5 20c1.5-7.5 5.5-13 14.5-15.5C19 11.5 15.5 15.5 9 16"/><path d="M5 20c2-5 5-8.5 9-11M12 20h7.5"/>',
lens: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5h5M10.5 8v5"/>',
flow: '<rect x="3.5" y="4" width="7" height="5" rx="1"/><rect x="13.5" y="9.5" width="7" height="5" rx="1"/><rect x="3.5" y="15" width="7" height="5" rx="1"/><path d="M10.5 6.5H17v3M10.5 17.5H17v-3"/>',
mind: '<circle cx="12" cy="12" r="2.8"/><path d="M9.5 10.5 6 7.5M14.5 10.5 18 7.5M9.5 13.5 6 16.5M14.5 13.5l3.5 3"/><circle cx="4.7" cy="6.4" r="1.7"/><circle cx="19.3" cy="6.4" r="1.7"/><circle cx="4.7" cy="17.6" r="1.7"/><circle cx="19.3" cy="17.6" r="1.7"/>',
cards: '<rect x="4" y="7" width="12" height="13" rx="1.5"/><path d="M8.5 4H18.5A1.5 1.5 0 0 1 20 5.5V16.5M7.5 11.5h5M7.5 15h3.5"/>',
puzzle: '<path d="M5 8h4.2a2 2 0 1 1 3.6 0H17v4.2a2 2 0 1 1 0 3.6V20H5v-4.2a2 2 0 1 0 0-3.6z"/>',
vault: '<rect x="3.5" y="4.5" width="17" height="14" rx="1.5"/><circle cx="12" cy="11.5" r="3.2"/><path d="M12 8.3V6.5M12 16.5v-1.8M15.2 11.5H17M7 11.5h1.8M6 18.5v2M18 18.5v2"/>',
portrait: '<rect x="4.5" y="3.5" width="15" height="17" rx="1"/><circle cx="12" cy="10" r="2.8"/><path d="M7.5 17c.7-2.4 2.3-3.5 4.5-3.5s3.8 1.1 4.5 3.5"/>',
plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.8-3.8 3.7-5.7 7.5-5.7s6.7 1.9 7.5 5.7"/>', board: '<rect x="3.5" y="5" width="17" height="12" rx="1.5"/><path d="M8 21l4-4 4 4M7.5 13l2.5-3 2 2 4-4"/>'
};
['flame', 'bolt', 'crownSm'].forEach(function (k) { P[k] = P.chart; });
U.icon = function (name, size) {
var s = size || 20, span = document.createElement('span');
span.className = 'ic'; span.setAttribute('aria-hidden', 'true');
span.innerHTML = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.grid) + '</svg>';
return span;
};
J.FIELDS = [
{ id: 'anc', t: 'Ancient', long: 'Ancient and early medieval India', ic: 'stupa', units: ['H1', 'H2', 'H3'] },
{ id: 'med', t: 'Medieval', long: 'Medieval India', ic: 'dome', units: ['H4', 'H5', 'H6'] },
{ id: 'mod', t: 'Modern', long: 'Modern India', ic: 'rail', units: ['H7', 'H8', 'H9'] },
{ id: 'wor', t: 'World', long: 'World history', ic: 'globe', units: ['W1'] },
{ id: 'his', t: 'Historiography', long: 'Historiography', ic: 'quill', units: ['H10'] },
{ id: 'res', t: 'Research methodology', long: 'Research methodology', ic: 'lens', units: ['P2'], topics: ['h10-meth', 'h10-res'] }
];
J.field = function (id) { return J.FIELDS.filter(function (f) { return f.id === id; })[0]; };
J.fieldOf = function (unit, topic) { return J.FIELDS.filter(function (f) { return topic && (f.topics || []).indexOf(topic) >= 0; })[0] || J.FIELDS.filter(function (f) { return f.units.indexOf(unit) >= 0; })[0] || null; };
U.field = function (f, cls) { f = typeof f === 'string' ? J.field(f) : f; return f ? h('span', { class: 'fld f-' + f.id + (cls ? ' ' + cls : '') }, U.icon(f.ic, 16), f.t) : null; };
U.brand = function (o) {
o = o || {}; var B = J.BRAND, el = h(o.href ? 'a' : 'span', { class: 'brand' + (o.big ? ' big' : ''), href: o.href, 'aria-label': B.name + (o.href ? ', dashboard' : ''), role: o.href ? null : 'img' });
el.innerHTML = '<span class="w-lead" aria-hidden="true">' + esc(B.words[0]) + '</span><span class="w-plus" aria-hidden="true">' + esc(B.words[1]) + '</span><span class="w-tail" aria-hidden="true">' + esc(B.words[2]) + '</span>';
return el;
};
U.sun = function (night) {
var s = '<svg viewBox="0 0 100 100" aria-hidden="true">', i, pts = [];
if (night) return s + '<path fill="currentColor" d="M62 14a38 38 0 1 0 24 56A32 32 0 0 1 62 14z"/></svg>';
for (i = 0; i < 40; i++) { var r = i % 2 ? 27 : 49, a = Math.PI * 2 * i / 40; pts.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1)); }
return s + '<polygon fill="currentColor" points="' + pts.join(' ') + '"/></svg>';
};
var FONTS = {
inter: "'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif",
lexend: "'Lexend', 'Segoe UI', system-ui, sans-serif",
atkinson: "'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif",
system: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
serif: "'Source Serif 4', Georgia, 'Times New Roman', serif"
};
var WEB = { lexend: 'Lexend:wght@400;500;600;700', atkinson: 'Atkinson+Hyperlegible:wght@400;700' }, fetched = {};
U.applyPrefs = function () {
var p = J.S().prefs, root = document.documentElement;
if (p.skin && p.skin !== 'auto') root.setAttribute('data-skin', p.skin); else root.removeAttribute('data-skin');
root.style.setProperty('--f-body', FONTS[p.font] || FONTS.inter);
root.style.setProperty('--f-read', p.read === 'sans' ? (FONTS[p.font] || FONTS.inter) : FONTS.serif);
root.style.setProperty('--fs', p.size + 'px');
root.style.setProperty('--lh', p.lh);
root.style.setProperty('--rlh', Math.max(1.5, +p.lh + .03));
root.style.setProperty('--ls', (p.ls || 0) + 'em');
document.body.classList.toggle('focus-mode', !!p.focus);
document.body.classList.toggle('reduce-motion', p.motion === 'reduce');
if (WEB[p.font] && !fetched[p.font]) {
fetched[p.font] = 1;
document.head.appendChild(h('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=' + WEB[p.font] + '&display=swap' }));
}
};
U.level = function () { return J.LEVELS[J.S().prefs.level] || 1; };
var toastHost;
U.toast = function (msg, ms) {
if (!toastHost) { toastHost = h('div', { class: 'toast-host', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toastHost); }
var t = h('div', { class: 'toast' }, msg);
toastHost.appendChild(t);
setTimeout(function () { t.remove(); }, ms || 3200);
};
var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, summary, [tabindex="0"]';
function trap(box, close, sticky) {
var back = document.activeElement;
function onKey(e) {
if (e.key === 'Escape' && !sticky) { e.stopPropagation(); close(); return; }
if (e.key !== 'Tab') return;
var f = Array.prototype.filter.call(box.querySelectorAll(FOCUSABLE), function (x) { return x.offsetParent !== null; });
if (!f.length) { e.preventDefault(); return; }
if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
}
document.addEventListener('keydown', onKey, true);
return function () { document.removeEventListener('keydown', onKey, true); if (back && back.focus && document.contains(back)) back.focus(); };
}
U.trap = trap;
U.modal = function (content, opts) {
opts = opts || {};
var scrim = h('div', { class: 'scrim', onmousedown: function (e) { if (e.target === scrim && !opts.sticky) close(); } });
var box = h('div', { class: 'modal ' + (opts.cls || ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.label || null, tabindex: '-1' });
add(box, content); scrim.appendChild(box); document.body.appendChild(scrim);
var head = box.querySelector('h1, h2'); if (head && !opts.label) { head.id = head.id || 'dlg-' + Date.now(); box.setAttribute('aria-labelledby', head.id); }
var release = trap(box, close, opts.sticky), open = true;
function close() { if (!open) return; open = false; scrim.remove(); release(); if (opts.onClose) opts.onClose(); }
setTimeout(function () { var f = box.querySelector('[data-first]') || box.querySelector('input, textarea, select') || box.querySelector('button') || box; f.focus(); }, 30);
return { close: close, box: box };
};
U.closeBtn = function (fn) { return h('button', { class: 'iconbtn', onclick: fn, 'aria-label': 'Close' }, U.icon('x', 20)); };
U.confirm = function (title, body, yesText, onYes, danger) {
var m = U.modal([
h('h2', null, title), h('p', { class: 'muted' }, body),
h('div', { class: 'row', style: { justifyContent: 'flex-end' } },
h('button', { class: 'btn', 'data-first': '1', onclick: function () { m.close(); } }, 'Cancel'),
h('button', { class: 'btn ' + (danger ? 'bad' : 'primary'), onclick: function () { m.close(); onYes(); } }, yesText))
]);
};
var actx = null;
U.sound = function (kind) {
if (!J.S().prefs.sound) return;
try {
actx = actx || new (window.AudioContext || window.webkitAudioContext)();
var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime, f = kind === 'good' ? [660, 880] : kind === 'bad' ? [300, 220] : [520];
o.type = 'sine'; o.connect(g); g.connect(actx.destination);
g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
f.forEach(function (fr, i) { o.frequency.setValueAtTime(fr, t + i * 0.09); });
g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12 + f.length * 0.09);
o.start(t); o.stop(t + 0.15 + f.length * 0.09);
} catch (e) { /* audio unavailable */ }
};
var T = { mode: 'focus', left: 0, total: 0, running: false, id: null, started: 0 };
U.timerText = function () { return T.running ? fmt(T.left) : ''; };
function tick() {
if (!T.running) return;
T.left = Math.max(0, T.total - Math.round((Date.now() - T.started) / 1000));
mini();
if (T.left <= 0) {
T.running = false; clearInterval(T.id);
if (T.mode === 'focus') { J.addMinutes(Math.round(T.total / 60)); U.toast('Session complete. ' + Math.round(T.total / 60) + ' minutes recorded; a short break is due.'); U.sound('good'); T.mode = 'break'; }
else { U.toast('The break is over. Start the next session when you are ready.'); U.sound('good'); T.mode = 'focus'; }
resetT(); if (U._timerRender) U._timerRender();
}
if (U._timerRender) U._timerRender();
}
function resetT() { var p = J.S().prefs; T.total = (T.mode === 'focus' ? p.tFocus : p.tBreak) * 60; T.left = T.total; mini(); }
function fmt(s) { var hh = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss; }
U.clock = fmt;
function mini() { var e = document.getElementById('timer-mini'); if (e) e.textContent = T.running ? fmt(T.left) : ''; }
U.openTimer = function () {
if (!T.total) resetT();
var ringC = 2 * Math.PI * 64, body = h('div', { class: 'stack loose' });
var m = U.modal(body, { label: 'Study timer', onClose: function () { U._timerRender = null; } });
U._timerRender = function () {
body.innerHTML = '';
var ring = h('div', { html: '<svg class="timer-ring" viewBox="0 0 150 150" role="img" aria-label="' + fmt(T.left) + ' remaining"><circle class="track" cx="75" cy="75" r="64"/><circle class="prog" cx="75" cy="75" r="64" stroke-dasharray="' + ringC + '" stroke-dashoffset="' + ringC * (1 - (T.total ? T.left / T.total : 1)) + '"/><text x="75" y="85" text-anchor="middle">' + fmt(T.left) + '</text></svg>' });
add(body, [
h('div', { class: 'row between' }, h('h2', null, T.mode === 'focus' ? 'Study session' : 'Break'), U.closeBtn(m.close)),
h('p', { class: 'muted small' }, T.mode === 'focus' ? 'Keep to one task until the timer ends. A stray thought can be parked in the notepad and dealt with later.' : 'Leave the screen for a few minutes before the next session.'),
ring,
h('div', { class: 'row', style: { justifyContent: 'center' } },
h('button', { class: 'btn primary big', 'data-first': '1', onclick: function () { if (T.running) { T.running = false; clearInterval(T.id); T.total = T.left; } else { T.running = true; T.started = Date.now(); T.id = setInterval(tick, 1000); } U._timerRender(); } }, U.icon(T.running ? 'pause' : 'play', 20), T.running ? 'Pause' : 'Start'),
h('button', { class: 'btn', onclick: function () { T.running = false; clearInterval(T.id); resetT(); U._timerRender(); } }, U.icon('reset', 18), 'Reset')),
h('div', { class: 'row', style: { justifyContent: 'center' } }, U.seg([['focus', 'Study, ' + J.S().prefs.tFocus + ' min'], ['break', 'Break, ' + J.S().prefs.tBreak + ' min']], T.mode, function (md) { if (T.running) return; T.mode = md; resetT(); U._timerRender(); }, 'Timer mode'))
]);
};
U._timerRender();
};
U.SIZE_MIN = 14; U.SIZE_MAX = 30;
U.openSize = function () {
var p = J.S().prefs, body = h('div', { class: 'size-pop' }), m = U.modal(body, { label: 'Text and reading' });
function set(k, v) { p[k] = v; J.save(); U.applyPrefs(); draw(); }
function draw() {
body.innerHTML = '';
var lbl = h('b', null, 'Text size: ' + p.size + ' px');
var range = h('input', { type: 'range', id: 'size-range', min: String(U.SIZE_MIN), max: String(U.SIZE_MAX), step: '1', value: String(p.size), 'aria-label': 'Text size in pixels' });
range.addEventListener('input', function () { p.size = +range.value; J.save(); U.applyPrefs(); lbl.textContent = 'Text size: ' + p.size + ' px'; });
add(body, [
h('div', { class: 'row between' }, h('h2', null, 'Text and reading'), U.closeBtn(m.close)), lbl,
h('div', { class: 'size-row' }, h('button', { 'aria-label': 'Smaller text', onclick: function () { set('size', Math.max(U.SIZE_MIN, p.size - 1)); } }, 'A'), range, h('button', { 'aria-label': 'Larger text', style: { fontSize: '22px' }, onclick: function () { set('size', Math.min(U.SIZE_MAX, p.size + 1)); } }, 'A')),
h('div', { class: 'field' }, 'Notes and essays', U.seg([['serif', 'Serif'], ['sans', 'Interface face']], p.read, function (v) { set('read', v); }, 'Reading face')),
h('div', { class: 'field' }, 'Interface face', U.seg([['inter', 'Inter'], ['lexend', 'Lexend'], ['atkinson', 'Atkinson Hyperlegible'], ['system', 'Device default'], ['serif', 'Serif']], p.font, function (v) { set('font', v); }, 'Interface face')),
h('div', { class: 'field' }, 'Line spacing', U.seg([[1.5, 'Close'], [1.65, 'Standard'], [1.85, 'Open'], [2.05, 'Very open']], p.lh, function (v) { set('lh', v); }, 'Line spacing')),
h('div', { class: 'field' }, 'Reading width', U.seg([['narrow', 'Narrow'], ['medium', 'Medium'], ['wide', 'Wide']], p.width, function (v) { set('width', v); }, 'Reading width')),
U.mdEl('div', 'The *Ain-i-Akbari* records the **mansabdari** system as Abu\u2019l-Fazl wished it to be understood, which is itself a fact about the late sixteenth-century court.', { class: 'size-preview' })
]);
}
draw();
};
U.openDump = function () {
var S = J.S(), scrim = h('div', { class: 'scrim', style: { placeItems: 'stretch end', padding: 0 }, onmousedown: function (e) { if (e.target === scrim) shut(); } });
var list = h('div', { class: 'stack', style: { overflow: 'auto', alignContent: 'start' } }), ta = h('textarea', { class: 'input', id: 'dump-input', 'aria-label': 'New note', placeholder: 'Write it down and return to your work', style: { minHeight: '90px' } });
function render() {
list.innerHTML = '';
if (!S.dump.length) list.appendChild(h('p', { class: 'muted small' }, 'Nothing is parked here at the moment.'));
S.dump.slice().reverse().forEach(function (d) { list.appendChild(h('button', { class: 'check' + (d.done ? ' done' : ''), 'aria-pressed': String(!!d.done), onclick: function () { d.done = !d.done; J.save(); render(); } }, h('span', { class: 'box' }, d.done ? U.icon('check', 14) : null), h('span', { class: 'lbl' }, d.t, h('br'), h('span', { class: 'tiny muted' }, U.date(d.day))))); });
}
var dr = h('aside', { class: 'drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Notepad' },
h('div', { class: 'stack' }, h('div', { class: 'row between' }, h('h2', null, 'Notepad'), U.closeBtn(function () { shut(); })),
h('p', { class: 'muted small' }, 'A place to set aside a passing thought so that it does not interrupt the session.'), ta,
h('div', { class: 'row' },
h('button', { class: 'btn primary', onclick: function () { var v = ta.value.trim(); if (!v) return; S.dump.push({ t: v, day: J.date.today(), done: false }); ta.value = ''; J.save(); render(); } }, 'Save note'),
h('button', { class: 'btn ghost', onclick: function () { S.dump = S.dump.filter(function (d) { return !d.done; }); J.save(); render(); } }, 'Clear finished'))), list);
scrim.appendChild(dr); document.body.appendChild(scrim); render();
var release = trap(dr, shut); function shut() { scrim.remove(); release(); }
setTimeout(function () { ta.focus(); }, 30);
};
U.bar = function (pct, cls, label) { var b = h('div', { class: 'bar ' + (cls || ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct)), 'aria-label': label || 'Progress' }), i = h('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%'; b.appendChild(i); return b; };
U.stat = function (v, l) { return h('div', { class: 'stat' }, h('b', null, String(v)), h('span', null, l)); };
U.meta4 = function (rows) { return h('dl', { class: 'meta4' }, rows.filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); })); };
U.seg = function (opts, cur, onPick, label) {
return h('div', { class: 'seg', role: 'group', 'aria-label': label || '' }, opts.map(function (o) {
return h('button', { type: 'button', 'aria-pressed': String(o[0] === cur), onclick: function () { onPick(o[0]); } }, o[1]);
}));
};
U.tabs = function (opts, cur, href) { return h('nav', { class: 'tabs', 'aria-label': 'Views' }, opts.map(function (o) { return h('a', { href: href(o[0]), 'aria-current': o[0] === cur ? 'page' : null }, o[1]); })); };
U.pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
U.empty = function (title, text, action) { return h('div', { class: 'empty' }, h('h3', null, title), h('p', null, text), action || null); };
U.notice = function (kind, text, action) { return h('div', { class: 'notice ' + kind }, U.icon(kind === 'bad' || kind === 'warn' ? 'alert' : 'check', 20), h('div', null, typeof text === 'string' ? h('span', null, text) : text, action || null)); };
U.copy = function (text) {
function fallback() { var ta = h('textarea', { class: 'input' }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
var done = function () { U.toast('Copied to the clipboard'); };
try { navigator.clipboard.writeText(text).then(done, function () { fallback(); done(); }); } catch (e) { fallback(); done(); }
};
U.loading = function () { return h('div', { class: 'loading', role: 'status', 'aria-label': 'Loading' }, h('i'), h('i'), h('i'), h('i')); };
U.masthead = function (sec, title, text, extra) {
return h('header', { class: 'mast c-' + sec }, h('h1', { class: 'swash' }, title), text ? h('p', null, text) : null, extra || null);
};
U.pageHead = function (title, text, extra) { return h('header', { class: 'page-head' }, h('h1', null, title), text ? h('p', null, text) : null, extra || null); };
})(window.JRF);
(function (J) {
'use strict';
var U = J.UI, h = U.h;
U.later = function (box, needs, draw) {
if (J.ready(needs)) { draw(box); return box; }
var w = U.loading(); box.appendChild(w);
J.need(needs).then(function () { w.remove(); if (document.contains(box)) draw(box); }, function (e) { w.remove(); box.appendChild(h('p', { class: 'muted small' }, 'This part did not load. ' + e.message)); });
return box;
};
U.ST = ['Not started', 'In progress', 'Studied', 'Secure'];
U.status = function (st) { return h('span', { class: 'pill st' + (st || 0) }, U.ST[st || 0]); };
U.fold = function (title, body, open, side) { return h('details', { class: 'fold', open: open ? true : null }, h('summary', null, h('span', null, title), side ? h('span', { class: 'muted small' }, side) : null), h('div', { class: 'in' }, body)); };
U.print = function (title) {
var name = title + ' - ' + J.BRAND.name, main = document.querySelector('main'), shut = [].slice.call(main.querySelectorAll('details:not([open])'));
shut.forEach(function (d) { d.open = true; });
function back() { shut.forEach(function (d) { d.open = false; }); }
if (!(window.claude && typeof window.claude.use === 'function')) { var old = document.title; document.title = name; setTimeout(function () { window.print(); document.title = old; back(); }, 60); return; }
var copy = main.cloneNode(true), css = [].map.call(document.querySelectorAll('style'), function (s) { return s.textContent; }).join('\n'), boards = main.querySelectorAll('canvas');
[].forEach.call(copy.querySelectorAll('canvas'), function (c, i) { var im = document.createElement('img'); im.src = boards[i].toDataURL(); im.alt = 'Drawing'; im.style.width = '100%'; c.replaceWith(im); });
[].forEach.call(copy.querySelectorAll('button[data-print]'), function (e) { var sp = document.createElement('span'); while (e.firstChild) sp.appendChild(e.firstChild); e.replaceWith(sp); });
[].forEach.call(copy.querySelectorAll('.no-print, button, input, select, textarea, .site-foot'), function (e) { e.remove(); }); back();
[].forEach.call(copy.querySelectorAll('a[href^="#"]'), function (a) { a.removeAttribute('href'); });
J.download(title.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) + '.html', '<!doctype html><html lang="en" data-skin="light"><head><meta charset="utf-8"><title>' + U.esc(name) + '</title><style>' + css + '</style></head><body>' + copy.outerHTML + '<script>addEventListener("load",function(){setTimeout(function(){print()},300)})<\/script></body></html>', 'text/html', 'The page has been saved. Open the file, then print it or save it as a PDF.');
};
U.table = function (head, rows, cls) {
var fig = head.map(function (_, i) { return i > 0 && rows.length > 0 && rows.every(function (r) { return r[i] == null || r[i] === '' || typeof r[i] === 'number' || /^[\d.,]+( ?%| s)?$/.test(r[i]); }); });
return h('div', { class: 'scrollx', tabindex: '0', role: 'region', 'aria-label': 'Table: ' + head.filter(function (x) { return typeof x === 'string' && x; }).slice(0, 3).join(', ') }, h('table', { class: 'tbl ' + (cls || '') },
h('thead', null, h('tr', null, head.map(function (x, i) { return h('th', { scope: 'col', class: fig[i] ? 'num' : null }, x); }))),
h('tbody', null, rows.map(function (r) { return h('tr', null, r.map(function (c, i) { return i ? h('td', { class: fig[i] ? 'num' : null }, typeof c === 'number' ? U.num(c) : c) : h('th', { scope: 'row' }, c); })); }))));
};
var sp = window.speechSynthesis, now = null;
U.canSpeak = !!(sp && window.SpeechSynthesisUtterance);
U.stopSpeaking = function () { if (now) { var n = now; now = null; sp.cancel(); if (n.done) n.done(); } };
U.speak = function (parts, on, rate) {
U.stopSpeaking();
var me = now = { done: function () { if (on) on(-1); } }, i = 0, S = J.S();
parts = parts.map(function (p) { return U.plain(p).replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim(); });
function voice() { var v = sp.getVoices(), en = v.filter(function (x) { return /^en[-_]IN/i.test(x.lang); })[0] || v.filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0]; return en; }
function say() {
if (now !== me) return;
if (i >= parts.length) { U.stopSpeaking(); return; }
if (on) on(i);
var list = parts[i].match(/[^.;:?!]+[.;:?!]*\s*/g) || [parts[i]], k = 0;
(function piece() {
if (now !== me) return; if (k >= list.length) { i++; say(); return; }
var u = new SpeechSynthesisUtterance(list[k++]), v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
u.rate = rate || S.prefs.rate || 0.95; u.onend = piece; u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') { U.toast('Reading aloud is not available on this device'); U.stopSpeaking(); } }; sp.speak(u);
})();
}
say();
return { pause: function () { sp.pause(); }, resume: function () { sp.resume(); }, stop: U.stopSpeaking, skip: function () { sp.cancel(); i++; say(); } };
};
U.speaker = function (label, parts, on) {
if (!U.canSpeak) return null;
var b, playing = false;
function set(p) { playing = p; b.innerHTML = ''; U.add(b, [U.icon(p ? 'pause' : 'sound', 18), p ? 'Stop reading' : label]); b.setAttribute('aria-pressed', String(p)); }
b = h('button', { class: 'btn small', onclick: function () { if (playing) { U.stopSpeaking(); return; } set(true); U.speak(typeof parts === 'function' ? parts() : parts, function (i) { if (i < 0) set(false); if (on) on(i); }); } });
set(false); return b;
};
U.cite = function (r) {
if (!r) return h('span', null, 'Source not found');
var who = r.author || '', rest = [], el = h('span');
if (who) el.appendChild(document.createTextNode(who + (r.role ? ' (' + r.role + ')' : '') + ', '));
el.appendChild(h('i', null, r.title));
if (r.edition) rest.push(r.edition);
if (r.publisher) rest.push(r.publisher);
if (r.publicationYear) rest.push(String(r.publicationYear));
el.appendChild(document.createTextNode((rest.length ? ' (' + rest.join(', ') + ')' : '') + '.'));
return el;
};
U.sourceOf = function (id) { id = String(id).split('@')[0]; return (J.LIB || []).filter(function (x) { return x.id === id; })[0]; };
U.citePop = function (ref) {
J.need(['research']).then(function () {
var id = String(ref).split('@'), r = U.sourceOf(id[0]); if (!r) { U.toast('That source is not in the library'); return; }
var m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Source'), U.closeBtn(function () { m.close(); })), h('p', null, U.cite(r)), id[1] ? h('p', { class: 'small' }, 'Page ' + id[1]) : null, r.sum ? h('p', { class: 'muted' }, r.sum) : null, h('p', { class: 'small muted' }, J.LIBREV ? J.LIBREV(r) : ''), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { m.close(); U.go('source-' + r.id); } }, 'Open the full record'))], { label: 'Source' });
}, function () { U.toast('The source library did not load'); });
};
U.reportText = function (r) { return ['Kind: ' + r.kind, 'Reference: ' + r.ref, r.label ? 'Concerning: ' + r.label : '', 'Content edition: ' + J.BRAND.edition, '', 'Alleged error', r.what, '', 'Suggested correction', r.fix || 'Not given', '', 'Supporting source', r.src || 'Not given'].filter(function (x, i) { return x || i > 3; }).join('\n'); };
U.reportUrl = function (r) { return J.BRAND.links.issues + '/new?title=' + encodeURIComponent('Correction: ' + (r.label || r.ref).slice(0, 90)) + '&body=' + encodeURIComponent(U.reportText(r)); };
U.report = function (kind, ref, label, done) {
var S = J.S(), what = h('textarea', { class: 'input', required: true, style: { minHeight: '84px' } }), fix = h('textarea', { class: 'input', style: { minHeight: '60px' } }), src = h('input', { class: 'input', placeholder: 'Author, title, edition and page, if you have them' }), m;
function save() { if (!what.value.trim()) { U.toast('Describe the error first'); what.focus(); return null; } var r = { id: 'r' + Date.now().toString(36), kind: kind, ref: ref, label: label || '', what: what.value.trim(), fix: fix.value.trim(), src: src.value.trim(), at: J.date.today() }; S.reports.push(r); J.save(true); m.close(); if (done) done(); return r; }
m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Report an academic error'), U.closeBtn(function () { m.close(); })), h('p', { class: 'small muted' }, label || ref),
h('label', { class: 'field' }, 'What appears to be wrong', what), h('label', { class: 'field' }, 'Suggested correction', fix), h('label', { class: 'field' }, 'Supporting source', src),
h('p', { class: 'small muted' }, 'The public log is the issue list of the project on GitHub. Opening a report there needs a GitHub account, and the text will be visible to everyone.'),
h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var r = save(); if (r) { r.sent = J.date.today(); J.save(); window.open(U.reportUrl(r), '_blank', 'noopener'); } } }, 'Open it in the public log'), h('button', { class: 'btn', onclick: function () { if (save()) U.toast('Saved on this device'); } }, 'Keep it on this device'))], { cls: 'wide', label: 'Report an academic error' });
};
U.withCites = function (el, refs) {
if (!refs || !refs.length) return el;
el.innerHTML = el.innerHTML.replace(/\[(\d+)\]/g, function (m, n) { return refs[n - 1] ? '<button type="button" class="cite" data-ref="' + U.esc(refs[n - 1]) + '" aria-label="Source ' + n + '">' + n + '</button>' : ''; });
el.addEventListener('click', function (e) { var b = e.target.closest('.cite'); if (b) { e.preventDefault(); U.citePop(b.getAttribute('data-ref')); } });
return el;
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, shell = {};
J.V = J.V || {};
function parse() {
var hash = decodeURIComponent((location.hash || '#today').slice(1)), name = hash, param = '';
if (!J.ROUTES[name] && !J.ALIAS[name]) J.PREFIXES.forEach(function (k) { if (hash.indexOf(k + '-') === 0) { name = k; param = hash.slice(k.length + 1); } });
if (J.ALIAS[name]) { if (name === 'paper1') param = '1'; if (name === 'paper2') param = '2'; name = J.ALIAS[name]; }
if (!J.ROUTES[name]) { name = 'today'; param = ''; }
if (J.ROUTES[name].p) param = J.ROUTES[name].p;
return { name: name, param: param, r: J.ROUTES[name] };
}
function railBody(onGo) {
var cur = parse(), lv = U.level(), S = J.S(), openSec = S.navOpen || {};
var nav = h('nav', { 'aria-label': 'Main' });
J.SECTIONS.forEach(function (s) {
var here = cur.r.s === s.id;
if (s.id === 'today') { nav.appendChild(h('a', { class: 'sec' + (cur.name === 'today' ? ' here' : ''), href: '#today', 'aria-current': cur.name === 'today' ? 'page' : null, onclick: onGo }, U.icon(s.ic, 20), s.t)); return; }
var kids = J.inSection(s.id, true).filter(function (k) { return (J.ROUTES[k].lv || 1) <= lv || k === cur.name; });
var open = openSec[s.id] == null ? here : openSec[s.id] || here;
var det = h('details', { open: open ? true : null }, h('summary', { class: here && cur.r.hub ? 'here' : '' }, U.icon(s.ic, 20), s.t, h('span', { class: 'tw' }, U.icon('chev', 16))),
h('div', { class: 'sub' }, h('a', { href: '#' + s.id, 'aria-current': cur.name === s.id ? 'page' : null, onclick: onGo }, 'Overview'), kids.map(function (k) {
var on = cur.name === k || cur.r.up === k;
return h('a', { href: '#' + k, 'aria-current': on ? 'page' : null, onclick: onGo }, J.ROUTES[k].t);
})));
det.addEventListener('toggle', function () { S.navOpen = S.navOpen || {}; S.navOpen[s.id] = det.open; J.save(); });
nav.appendChild(det);
});
var foot = h('div', { class: 'foot' }, (J.cloudOn() ? ['workspace'] : []).concat(['tweaks', 'help']).map(function (k) { return h('a', { class: 'sec' + (cur.name === k || (cur.r.up || '').indexOf(k) === 0 ? ' here' : ''), href: '#' + k, 'aria-current': cur.name === k ? 'page' : null, onclick: onGo }, U.icon(J.ROUTES[k].ic, 20), J.ROUTES[k].t); }));
return [U.brand({ href: '#today' }), nav, foot];
}
U.openMenu = function () {
var panel = h('div', { class: 'rail', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu' }), back = h('div', { class: 'rail-drawer', onmousedown: function (e) { if (e.target === back) shut(); } }, panel);
U.add(panel, [h('div', { class: 'row between' }, h('b', null, 'Menu'), U.closeBtn(function () { shut(); })), railBody(function () { shut(); })]);
document.body.appendChild(back);
var release = U.trap(panel, shut), open = true; function shut() { if (!open) return; open = false; back.remove(); release(); }
panel.querySelector('button').focus();
};
U.buildShell = function () {
document.body.appendChild(h('a', { class: 'skip', href: '#main', onclick: function (e) { e.preventDefault(); shell.main.focus(); } }, 'Skip to content'));
shell.root = h('div', { class: 'shell' });
shell.rail = h('div', { class: 'rail' });
shell.crumbs = h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' });
var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
var top = h('header', { class: 'top' }, h('div', { class: 'top-in' },
h('button', { class: 'tool menu-btn', 'aria-label': 'Open menu', onclick: U.openMenu }, U.icon('menu', 22)),
U.brand({ href: '#today' }), shell.crumbs,
h('div', { class: 'top-tools' },
h('button', { class: 'tool find', 'aria-label': 'Search and commands', title: 'Search and commands', onclick: function () { U.palette(); } }, U.icon('search', 18), h('span', { class: 'lbl' }, 'Search the platform'), h('span', { class: 'kbd' }, mac ? '⌘ K' : 'Ctrl K')),
h('button', { class: 'tool hide-in-focus', title: 'Text and reading', 'aria-label': 'Text and reading', onclick: U.openSize }, h('span', { style: { fontWeight: '700', fontSize: '1.08em' } }, 'Aa')),
h('button', { class: 'tool', title: 'Study timer', 'aria-label': 'Study timer', onclick: U.openTimer }, U.icon('timer', 20), h('span', { class: 'num', id: 'timer-mini' }, U.timerText())),
h('button', { class: 'tool hide-in-focus phone-off', title: 'Notepad', 'aria-label': 'Notepad', onclick: U.openDump }, U.icon('note', 20)),
shell.acc = h('a', { class: 'tool', href: '#account', title: 'Account' }))));
shell.main = h('main', { id: 'main', tabindex: '-1' });
shell.foot = U.footer();
U.add(shell.root, [shell.rail, top, shell.main, shell.foot]);
shell.bottom = h('nav', { class: 'bottom-nav', 'aria-label': 'Main' }, J.SECTIONS.map(function (s) { return h('a', { href: '#' + s.id, 'data-id': s.id }, U.icon(s.ic, 22), s.mob); }));
U.add(document.body, [shell.root, shell.bottom]);
U.refreshChips();
document.addEventListener('keydown', function (e) {
if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); U.palette(); }
else if (e.key === '/' && !(e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) && !document.querySelector('.scrim')) { e.preventDefault(); U.palette(); }
});
};
U.footer = function () {
var B = J.BRAND, col = function (title, links) { return h('div', null, h('h2', null, title), links.map(function (l) { return /^https/.test(l) ? null : h('a', { href: '#' + l }, J.ROUTES[l].t); })); };
return h('footer', { class: 'site-foot hide-in-focus' }, h('div', { class: 'in' },
h('div', { class: 'lead' }, U.brand(), h('p', null, B.descriptor + '. ' + B.summary)),
col('Study', ['syllabus', 'revise', 'videos', 'plan']), col('Practice', ['practice', 'papers', 'mock', 'errors']), col('Research', ['library', 'studio', 'histo', 'maps']),
col('The platform', ['about', 'editorial', 'methodology', 'corrections', 'changelog']), col('Your data', (J.cloudOn() ? ['workspace'] : []).concat(['privacy', 'terms', 'account', 'contact'])),
h('p', { class: 'legal' }, B.affiliation + ' Content edition ' + B.edition + '. ', h('a', { href: B.links.nta, target: '_blank', rel: 'noopener' }, 'Official UGC NET website'), '.')));
};
U.refreshChips = function () {
var acc = J.accounts && J.accounts.active();
if (!shell.acc) return;
shell.acc.innerHTML = '';
U.add(shell.acc, acc && U.avatar ? U.avatar(acc, 28) : U.icon('user', 20)); shell.acc.setAttribute('aria-label', acc ? 'Account: ' + acc.name : 'Account'); if (J.gate) J.gate.mark(shell.acc);
};
var tail = null;
U.crumbs = function (t) { tail = t; drawCrumbs(); };
function drawCrumbs() {
var cur = parse(), r = cur.r, trail = [], sec = J.SECTIONS.filter(function (s) { return s.id === r.s; })[0];
if (cur.name !== 'today') {
trail.push(['Dashboard', 'today']);
if (sec && !r.hub) trail.push([sec.t, sec.id]);
if (tail) trail = trail.concat(tail);
else { if (r.up) trail.push([J.ROUTES[r.up].t, r.up]); trail.push([r.t]); }
} else trail.push(['Dashboard']);
var make = function () { return h('ol', null, trail.map(function (x, i) { var last = i === trail.length - 1; return h('li', null, last || !x[1] ? h('span', { 'aria-current': last ? 'page' : null, title: x[0] }, x[0]) : h('a', { href: '#' + x[1] }, x[0])); })); };
shell.crumbs.innerHTML = ''; shell.crumbs.appendChild(make());
var old = shell.main.querySelector(':scope > .crumbs'); if (old) old.remove();
if (cur.name !== 'today' && trail.length > 1) shell.main.insertBefore(h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, make()), shell.main.firstChild);
var t = trail[trail.length - 1][0]; document.title = (cur.name === 'today' ? '' : t + ' | ') + J.BRAND.name;
}
var seq = 0, scrolls = {}, lastHash = '';
U.route = function () {
var cur = parse(), my = ++seq, S = J.S();
if (lastHash && lastHash !== location.hash) scrolls[lastHash] = window.scrollY;
var same = lastHash === location.hash, keepY = same ? window.scrollY : 0; lastHash = location.hash;
if (U.cleanup) { try { U.cleanup(); } catch (e) {} U.cleanup = null; }
var focusLost = shell.main.contains(document.activeElement);
tail = null;
shell.rail.innerHTML = ''; U.add(shell.rail, railBody());
[].forEach.call(shell.bottom.children, function (a) { if (a.getAttribute('data-id') === (cur.r.s || '')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
var wrap = h('div', { class: 'wrap' });
function draw() {
if (my !== seq) return;
shell.main.innerHTML = ''; shell.main.appendChild(wrap); drawCrumbs();
try { J.V[cur.r.v || cur.name](wrap, cur.param); }
catch (e) { console.error(e); wrap.innerHTML = ''; wrap.appendChild(fault(e)); }
if (!wrap.querySelector('h1')) wrap.insertBefore(h('h1', { class: 'visually-hidden' }, cur.r.t), wrap.firstChild);
window.scrollTo(0, keepY);
if (focusLost && !same) shell.main.focus({ preventScroll: true });
U.refreshChips();
J.emit('route', cur.name);
if (!same) { S.recent = [location.hash.slice(1) || 'today'].concat((S.recent || []).filter(function (x) { return x !== location.hash.slice(1); })).slice(0, 8); }
}
var need = S.hasBooks && /^(revise|cards|quiz|practice|errors|collections|memory-cards|error-review|revision-vault)$/.test(cur.name) ? cur.r.need.concat('books') : cur.r.need, books = need !== cur.r.need;
var past = /^(revise|quiz|errors|collections|mock|reports|exports|search|learn|insights|papers|practice|memory-cards|error-review|revision-vault)$/.test(cur.name) && J.usesPapers() ? 1 : 0; if (past && need.indexOf('papers') < 0) need = need.concat('papers');
if (J.ready(need) && !(books && !J.booksLoaded) && !(past && J.papers.missing(J.paperIds()).length)) { draw(); return; }
var wait = setTimeout(function () { if (my === seq) { shell.main.innerHTML = ''; var w = h('div', { class: 'wrap' }, U.loading()); shell.main.appendChild(w); drawCrumbs(); } }, 120);
J.need(need).then(function () { return books ? J.booksReady : null; }).then(function () { return past ? J.papers.need(J.paperIds()).catch(function (e) { if (/^(quiz|mock)$/.test(cur.name)) throw e; }) : null; }).then(function () { clearTimeout(wait); draw(); }, function (e) {
clearTimeout(wait); if (my !== seq) return;
shell.main.innerHTML = ''; shell.main.appendChild(h('div', { class: 'wrap' }, U.empty('This section did not load', e.message + ' Your progress is safe on this device.', h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: U.route }, 'Try again'), h('a', { class: 'btn', href: '#today' }, 'Return to the dashboard'))))); drawCrumbs();
});
};
function fault(e) {
return h('div', { class: 'card' }, h('h2', null, 'This page could not be displayed'), h('p', { class: 'muted' }, 'Your saved progress has not been affected. The technical message was: ' + String(e && e.message || e)), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#today' }, 'Return to the dashboard'), h('a', { class: 'btn', href: '#contact' }, 'Report the problem')));
}
U.go = function (hash) { if (location.hash === '#' + hash) { lastHash = ''; U.route(); } else location.hash = '#' + hash; };
function commands() {
var out = [], lv = 3;
[['study', 'Open the study plan for today', function () { U.go('plan'); }], ['timer', 'Start the study timer', U.openTimer], ['note', 'Open the notepad', U.openDump], ['sliders', 'Adjust text size and reading width', U.openSize],
['eye', 'Turn focus mode on or off', function () { var p = J.S().prefs; p.focus = !p.focus; J.save(); U.applyPrefs(); U.toast(p.focus ? 'Focus mode is on: navigation is hidden. Press Ctrl K to leave it.' : 'Focus mode is off'); }],
['target', 'Practise ten mixed questions', function () { J.need(['topics', 'bank', 'practice']).then(function () { J.quickSet(10); }); }]].forEach(function (c) { out.push({ g: 'Actions', ic: c[0] === 'study' ? 'book' : c[0], t: c[1], run: c[2] }); });
Object.keys(J.ROUTES).forEach(function (k) { var r = J.ROUTES[k]; if ((r.d || r.hub || k === 'today') && (r.lv || 1) <= lv && J.cloudHas(k)) out.push({ g: 'Pages', ic: r.ic || (J.SECTIONS.filter(function (s) { return s.id === r.s; })[0] || {}).ic || 'grid', t: r.t, s: r.d || '', go: k }); });
return out;
}
var openPal = null;
U.palette = function (initial) {
if (openPal) { openPal(); return; }
var input = h('input', { class: 'input', type: 'search', placeholder: 'Search topics, historians, books, events and pages', 'aria-label': 'Search topics, historians, books, events and pages', autocomplete: 'off', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'cmdk-list', value: initial || '' });
var list = h('div', { class: 'hits', id: 'cmdk-list', role: 'listbox', 'aria-label': 'Results' }), sel = 0, items = [], base = commands();
var scrim = h('div', { class: 'scrim', style: { placeItems: 'start center' }, onmousedown: function (e) { if (e.target === scrim) shut(); } });
var box = h('div', { class: 'modal cmdk', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search and commands' }, h('div', { class: 'searchbar' }, U.icon('search', 20), input), list,
h('div', { class: 'foot' }, h('span', null, h('span', { class: 'kbd' }, 'Enter'), ' open'), h('span', null, h('span', { class: 'kbd' }, 'Up'), ' ', h('span', { class: 'kbd' }, 'Down'), ' move'), h('span', null, h('span', { class: 'kbd' }, 'Esc'), ' close')));
scrim.appendChild(box); document.body.appendChild(scrim);
var release = U.trap(box, shut); openPal = shut;
function shut() { if (!openPal) return; openPal = null; scrim.remove(); release(); }
function run(it) { shut(); if (it.run) it.run(); else U.go(it.go); }
function draw() {
var q = input.value.trim(), words = q.toLowerCase().split(/\s+/).filter(Boolean);
var hit = function (t) { t = t.toLowerCase(); return words.every(function (w) { return t.indexOf(w) >= 0; }); };
items = [];
if (!q) {
(J.S().recent || []).slice(0, 5).forEach(function (r) { var t = label(r); if (t) items.push({ g: 'Recent', ic: 'clock', t: t, go: r }); });
items = items.concat(base.filter(function (c) { return c.g === 'Actions' || ['study', 'practice', 'research', 'analytics', 'tweaks', 'help'].indexOf(c.go) >= 0; }));
} else {
if (J.search && J.ready(['topics', 'bank', 'atlas', 'diagrams', 'research', 'search'])) J.search(q, 6).forEach(function (r) { items.push({ g: r.g, ic: r.ic, t: r.t, s: r.s, go: r.go }); });
else J.topics.filter(function (t) { return hit(t.t); }).slice(0, 8).forEach(function (t) { items.push({ g: 'Topics', ic: 'book', t: t.t, s: J.unitLabel(t.u, 1), go: 'learn-' + t.id }); });
base.filter(function (c) { return hit(c.t + ' ' + (c.s || '')); }).slice(0, 8).forEach(function (c) { items.push(c); });
}
items = items.slice(0, 40); sel = 0; list.innerHTML = '';
if (!items.length) list.appendChild(h('p', { class: 'muted', style: { padding: '14px' } }, J.ready(['topics', 'bank', 'research']) ? 'Nothing matches these words. Try a surname, a title, a dynasty or a year.' : 'The full index is loading.'));
var g = '';
items.forEach(function (it, i) {
if (it.g !== g) { g = it.g; list.appendChild(h('div', { class: 'grp' }, g)); }
list.appendChild(h('button', { class: 'hit', role: 'option', id: 'hit-' + i, tabindex: '-1', 'aria-selected': String(i === 0), onmousemove: function () { mark(i); }, onclick: function () { run(it); } }, U.icon(it.ic, 18), h('span', null, h('b', null, it.t), it.s ? h('small', null, it.s) : null)));
});
if (items.length) input.setAttribute('aria-activedescendant', 'hit-0'); else input.removeAttribute('aria-activedescendant');
}
function mark(i) { if (i === sel) return; var a = document.getElementById('hit-' + sel), b = document.getElementById('hit-' + i); if (a) a.setAttribute('aria-selected', 'false'); if (b) { b.setAttribute('aria-selected', 'true'); b.scrollIntoView({ block: 'nearest' }); } sel = i; input.setAttribute('aria-activedescendant', 'hit-' + i); }
input.addEventListener('input', draw);
input.addEventListener('keydown', function (e) {
if (e.key === 'ArrowDown') { e.preventDefault(); mark(Math.min(items.length - 1, sel + 1)); }
else if (e.key === 'ArrowUp') { e.preventDefault(); mark(Math.max(0, sel - 1)); }
else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); run(items[sel]); }
});
draw(); input.focus();
J.need(['topics', 'bank', 'atlas', 'diagrams', 'research', 'search']).then(function () { if (openPal === shut) draw(); }, function () {});
};
function label(r) {
if (J.ROUTES[r]) return J.ROUTES[r].hub || J.ROUTES[r].d || r === 'today' ? J.ROUTES[r].t : '';
if (r.indexOf('learn-') === 0) { var t = J.topic(r.slice(6)); return t ? t.t : ''; }
if (r.indexOf('unit-') === 0) { var u = J.unit(r.slice(5)); return u ? J.unitLabel(u, 1) : ''; }
return '';
}
U.routeLabel = label;
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, A = J.accounts, REG = J.BRAND.storage.registry, typed = 0, due = false, timer = null, gone = false;
function seen() { return document.visibilityState !== 'hidden'; }
function engaged() { var s = J.session; return !!document.querySelector('.scrim') || !!(s && s.ids && !s.done && /^#quiz/.test(location.hash)); }
function look() {
clearTimeout(timer); if (!due || !seen()) return;
if (engaged() || Date.now() - typed < 10000) { timer = setTimeout(look, 2000); return; }
due = false; if (!document.querySelector('.shell')) return; U.applyPrefs(); U.route();
}
J.on('joined', function () { due = true; clearTimeout(timer); timer = setTimeout(look, 60); });
function back() { if (!seen()) return; if (gone) { location.reload(); return; } if (J.refresh()) typed = 0; look(); }
function link(a) { return a ? (a.cloud || '') + '|' + (a.out || '') : 'none'; }
window.addEventListener('storage', function (e) {
J.heard(e.key, e.newValue); if (e.key === J.recordKey && seen()) setTimeout(J.refresh, 60);
if (e.key !== REG || !A.ok) return; var was = link(A.active()); A.relist();
if (was !== link(A.active()) && was !== 'none') { gone = true; if (!seen() || !document.hasFocus()) location.reload(); }
});
document.addEventListener('input', function () { typed = Date.now(); }, true);
document.addEventListener('visibilitychange', back); window.addEventListener('focus', back); window.addEventListener('pageshow', back);
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, A = J.accounts, CFG = window.JRF_CLOUD || J.BRAND.cloud || {}, G = (J.gate = {});
var PLAIN = { 'sign-in': 1, register: 1, reset: 1, workspace: 1, 'workspace-profile': 1 };
var SCREENS = ['sign-in', 'register', 'reset', 'workspace', 'workspace-profile', 'workspace-move', 'workspace-backup', 'workspace-versions', 'workspace-devices', 'workspace-activity', 'workspace-students', 'workspace-student'];
J.cloudConfig = { url: String(CFG.url || '').replace(/\/+$/, ''), key: String(CFG.key || ''), table: String(CFG.table || '') };
J.cloudOn = function () { return !!(J.cloudConfig.url && J.cloudConfig.key && A && A.ok && J.BUNDLE.base && /^https?:$/.test(location.protocol) && !(window.claude && typeof window.claude.use === 'function')); };
J.cloudPlain = function () { return !!J.cloudConfig.table && J.cloudOn(); };
J.cloudHas = function (name) { return !(J.ROUTES[name] || {}).cloud || (J.cloudOn() && (!J.cloudConfig.table || !!PLAIN[name])); };
G.OLD = 'sb-' + J.cloudConfig.url.replace(/^https?:\/\//, '').split('.')[0] + '-auth-token';
var ST = J.cloudState = { state: 'off', why: '', at: 0 };
var WORDS = { opening: 'Connecting with the account', working: 'Synchronising', synced: 'Everything is stored in the account', waiting: 'No connection; changes are kept here and sent later', held: 'Changes from another device wait until you have finished here', resting: 'Another window of this browser is synchronising', ask: 'A question has to be answered before synchronising', full: 'This browser has no room left for the record', fresh: 'This record is not yet in the account', 'signed-out': 'Signed out of the account', stopped: 'Synchronisation has stopped' }, EMPTY = 'The account holds no record at present';
J.cloudSet = function (state, why, more) { ST.state = state; ST.why = why || ''; for (var k in more || {}) ST[k] = more[k]; J.emit('cloud', ST); mark(); };
J.cloudWords = function () { return (ST.why === 'account-empty' && EMPTY) || WORDS[ST.state] || ''; };
function kind() { return { synced: 'good', resting: 'good', working: 'busy', opening: 'busy', held: 'busy', waiting: 'wait' }[ST.state] || 'bad'; }
J.cloudDot = function () { return h('span', { class: 'cloud-dot ' + kind(), 'aria-hidden': 'true' }); };
var host = null;
function mark(el) {
host = el || host; if (!host) return; var old = host.querySelector('.cloud-dot'), a = A.active(); if (old) old.remove(); if (ST.state === 'off' || !a) return;
host.appendChild(J.cloudDot()); host.setAttribute('aria-label', 'Account: ' + a.name + '. ' + J.cloudWords()); host.title = J.cloudWords(); host.href = a.cloud ? '#workspace' : '#account';
}
G.mark = mark;
G.read = function () {
var q = new URLSearchParams(location.search), f = new URLSearchParams(/[=&]/.test(location.hash) ? location.hash.slice(1) : ''), o = null, inv = /^#join-([\w-]{4,40})$/.exec(location.hash);
if (inv) { if (!J.cloudConfig.table) { try { localStorage.setItem('ctrl-jrf-invite', inv[1].toUpperCase()); } catch (e) {} } G.want = 'register'; history.replaceState(null, '', location.pathname + '#register'); }
if (q.get('error') || f.get('error') || f.get('error_code')) o = { error: f.get('error_description') || q.get('error_description') || q.get('error') || f.get('error') || '', code: f.get('error_code') || q.get('error_code') || '' };
else if (q.get('code')) o = { code: q.get('code') };
else if (f.get('access_token')) o = { access: f.get('access_token'), refresh: f.get('refresh_token') || '', type: f.get('type') || '' };
else if (q.get('token_hash')) o = { hash: q.get('token_hash'), type: q.get('type') || 'email' };
if (o) history.replaceState(null, '', location.pathname + '#today');
return o;
};
G.begin = function (go) {
if (!J.cloudOn()) return false; var back = G.read(); if (!back) return false;
var splash = document.getElementById('splash'); if (splash) splash.remove();
var wait = h('main', { class: 'login' }, h('div', { class: 'login-mid' }, h('div', { class: 'login-card' }, h('h1', null, 'Opening your account'), U.loading()))); document.body.appendChild(wait);
function on() { wait.remove(); go(); }
J.need(['cloud']).then(function () { J.cloudAuth.returned(back, on, wait); }, function () { on(); U.toast('The sign-in could not be completed without a connection. Please try again.', 6000); }); return true;
};
G.wake = function () {
if (!J.cloudOn()) return; var a = A.active(), open = false, old = false; try { open = !!localStorage.getItem('ctrl-jrf-auth:new'); old = J.cloudPlain() && !!localStorage.getItem(G.OLD); } catch (e) {}
if (!(a && a.cloud) && !open && !old) return; if (a && a.cloud) J.cloudSet('opening');
var load = function () { J.need(['cloud']).then(function () { if (old) J.cloudAuth.adopt(); a = A.active(); if (a && a.cloud) J.cloudAuth.start(); else J.cloudAuth.resume(); }, function () { J.cloudSet('waiting', 'network'); window.addEventListener('online', load, { once: true }); }); };
if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 1500 }); else setTimeout(load, 300);
};
SCREENS.forEach(function (name) {
J.V[name] = function (root, param) {
if (J.cloudOn() && J.cloudConfig.table && !PLAIN[name]) { history.replaceState(null, '', location.pathname + '#workspace'); U.route(); return; }
if (!J.cloudOn()) { root.classList.add('narrow'); root.appendChild(U.empty('Accounts are not connected on this copy', 'Your record is kept in this browser. To use it on another device, download a backup here and restore it there.', h('a', { class: 'btn primary', href: '#account' }, 'Open the account page'))); return; }
U.later(root, /student/.test(name) ? ['owner'] : ['cloud'], function (b) { J.VC[name](b, param); });
};
});
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, A = J.accounts, B = J.BRAND;
function onCloud() { return !!(window.claude && typeof window.claude.use === 'function'); }
J.onCloud = onCloud;
function avatar(a, size) {
var n = (a && a.name || '?').trim(); size = size || 40;
return h('span', { class: 'avatar', style: { background: A.color(a), width: size + 'px', height: size + 'px', fontSize: Math.round(size * 0.45) + 'px' }, 'aria-hidden': 'true' }, n.charAt(0).toUpperCase());
}
U.avatar = avatar;
function pinInput(label) { return h('input', { class: 'input pin', type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '6', autocomplete: 'off', 'aria-label': label || 'PIN' }); }
function validPin(v) { return !v || /^[0-9]{4,6}$/.test(v); }
function summary(st) { return (st.learned ? U.n(st.learned, 'topic') + ' studied' : 'No topics studied yet'); }
J.lostNotice = function () {
var c = J.lostCopy(); if (!c) return null;
function bring(e) {
e.target.disabled = true;
J.need(['cloud']).then(function () {
var d = J.copies()[c.i]; if (!d || d.at !== c.at) { U.route(); return; }
J.keepCopy('before an earlier copy was brought back'); var n = J.cloud.merge(J.S(), JSON.parse(d.data)); J.leaveCopy(c.at); J.save(true); U.applyPrefs(); U.toast(n ? 'The earlier copy has been joined with your record' : 'Your record already holds everything in this copy', 7000); U.route();
}).catch(function () { e.target.disabled = false; U.toast('The copy could not be read. Please try again with a connection.'); });
}
return U.notice('warn', h('span', null, h('b', null, 'An earlier copy holds more than this record. '), 'It was kept on ' + U.date(new Date(c.at), { y: 1 }) + ' with ' + U.n(c.q, 'answer') + ' and ' + U.n(c.learned, 'studied topic') + '. An earlier version of the synchronisation may have replaced your record by a poorer one. Bringing the copy back only adds; nothing in the present record is lost.'),
h('div', { class: 'row' }, h('button', { class: 'btn small primary', type: 'button', onclick: bring }, 'Bring it back'), h('button', { class: 'btn small', type: 'button', onclick: function () { J.leaveCopy(c.at); U.route(); } }, 'Leave it')));
};
U.loginScreen = function (mode, done) {
var splash = document.getElementById('splash'); if (splash) splash.remove();
var wrap = h('main', { class: 'login' }); document.body.appendChild(wrap);
var on = J.cloudOn();
function asked() { var m = on && /^#(sign-in|register|reset)$/.exec(location.hash); return m ? m[1] : ''; }
function moved() { if (asked()) sign(asked()); }
window.addEventListener('hashchange', moved);
function finish(res) { if (res && res.reload) { location.reload(); return; } window.removeEventListener('hashchange', moved); wrap.remove(); done(); }
function top(more) { return h('div', { class: 'land-in land-top' }, U.brand(), more || h('p', { class: 'small muted' }, B.descriptor)); }
function sign(card, o) {
wrap.innerHTML = ''; var box = h('div', { class: 'login-mid' }), back = h('button', { class: 'btn ghost', type: 'button', style: { justifySelf: 'center' }, onclick: function () { history.replaceState(null, '', location.pathname + '#today'); entrance(); } }, mode === 'create' ? 'Return to the introduction' : 'Choose a record on this device');
U.add(wrap, [box, h('div', { class: 'login-back' }, back)]); wrap.scrollTop = 0; U.later(box, ['cloud'], function (b) { J.VC.enter(b, card, o || {}); });
}
function entrance() { wrap.innerHTML = ''; if (mode === 'create') landing(); else pick(); }
function createForm(first) {
var S = J.S(), had = first && (S.xp > 0 || Object.keys(S.log || {}).length > 1);
var name = h('input', { class: 'input', type: 'text', maxlength: '40', autocomplete: 'name', value: first ? (S.profile.name || '') : '' }), pin = pinInput('PIN'), err = h('p', { class: 'small bad-text', role: 'alert' });
return h('form', { class: 'login-card', id: 'begin', onsubmit: function (e) {
e.preventDefault();
if (!name.value.trim()) { err.textContent = 'Enter a name so that progress can be kept under it.'; name.focus(); return; }
if (!validPin(pin.value)) { err.textContent = 'A PIN has four to six digits. It can also be left empty.'; pin.focus(); return; }
finish(A.create(name.value, pin.value));
} }, h('h2', null, first ? 'Begin' : 'New record'), first && on ? [h('p', { class: 'muted small' }, 'With an account the same record opens on every device' + (J.cloudPlain() ? '.' : ' and is backed up every day.')), h('div', { class: 'row' }, h('button', { class: 'btn primary big', type: 'button', onclick: function () { sign('register'); } }, 'Create account'), h('button', { class: 'btn big', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in')), h('div', { class: 'or' }, 'or'), h('h3', null, 'Without an account')] : null,
h('p', { class: 'muted small' }, had ? 'The progress already on this device will be kept under this name.' : first ? 'Progress is kept on this device under the name you give. No email address is asked for' + (on ? ', and the record can be brought into an account later.' : '.') : 'It stays separate from the other records on this device.'),
h('label', { class: 'field' }, 'Name', name), h('label', { class: 'field' }, h('span', null, 'PIN ', h('span', { class: 'hint' }, 'optional, four to six digits, for a shared device')), pin), err,
h('button', { class: 'btn big' + (first && on ? '' : ' primary'), type: 'submit' }, first ? 'Start studying' : 'Create the record'), first ? null : h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'));
}
function units(paper, title) {
return h('section', { class: 'stack' }, h('h3', null, title), h('ul', { class: 'linklist' }, J.units.filter(function (u) { return u.paper === paper && /^[HP]/.test(u.id); }).map(function (u) { return h('li', null, h('span', null, 'Unit ' + u.n), h('span', { style: { flex: '1' } }, u.name), h('span', { class: 'muted small' }, U.n(J.unitTopics(u.id).length, 'topic'))); })));
}
function landing() {
var C = J.COUNTS || {}, form = createForm(true), syl = h('section', { class: 'land-in', id: 'land-syllabus', tabindex: '-1' }, h('div', { class: 'stack loose', style: { paddingBlock: '36px' } }, h('h2', null, 'The syllabus'), h('div', { class: 'grid2' }, units(2, 'Paper 2, History'), units(1, 'Paper 1, teaching and research aptitude'))));
var row = function (n, t) { return n ? h('li', null, h('b', { class: 'num' }, U.num(n)), h('span', { style: { flex: '1' } }, t)) : null; };
U.add(wrap, h('div', { class: 'land' },
top(on ? h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in')) : null),
h('div', { class: 'land-hero' }, h('div', { class: 'sun', html: U.sun(false) }), h('div', { class: 'land-in' },
h('p', null, 'UGC NET and JRF, History'), h('h1', null, B.invitation), h('p', null, 'Structured syllabus study, historiographical debates, source-based practice and adaptive revision.'),
h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { form.scrollIntoView({ block: 'center' }); form.querySelector('input').focus(); } }, 'Begin'), h('button', { class: 'btn big', style: { background: 'transparent', color: 'inherit', borderColor: 'currentColor' }, onclick: function () { syl.scrollIntoView(); syl.focus(); } }, 'Explore the syllabus')))),
h('div', { class: 'land-in land-two' },
h('div', { class: 'stack loose' }, h('h2', null, 'What it contains'), h('ul', { class: 'linklist' }, row(C.topics, 'topics across the ten units of Paper 2 and the ten units of Paper 1'), row((C.by || {}).editorial, 'editorial questions, most of them with a written explanation'), row((C.by || {}).generated, 'generated practice questions built from checked fact tables, always labelled as such'), row(C.historians, 'historians with their works, methods and schools'), row(C.sources, 'books, primary sources and official documents in the source library')),
h('p', { class: 'muted' }, 'Question papers of past years are kept apart from the practice repository, and each states whether its answers follow the official key. The other questions and the notes have not been reviewed by an outside academic, and every record shows the state of its review.'), h('p', { class: 'muted small' }, B.affiliation)),
form), syl));
}
function pick() {
wrap.innerHTML = ''; var card = h('div', { class: 'login-card' }); U.add(wrap, [top(), h('div', { class: 'login-mid' }, card)]);
card.appendChild(h('h1', null, 'Choose your record'));
card.appendChild(h('div', { class: 'acc-grid' }, A.list().map(function (a) {
return h('button', { class: 'acc-tile', type: 'button', onclick: function () {
if (a.out && on) { sign('sign-in', { mail: a.mail, note: 'The record of ' + a.name + ' is locked until you sign in again.' }); return; }
if (a.out) A.note(a.id, { out: null });
if (!a.pin) { finish(A.login(a.id, '')); return; }
var p = pinInput('PIN for ' + a.name), e2 = h('p', { class: 'small bad-text', role: 'alert' });
card.innerHTML = '';
U.add(card, [h('h1', null, a.name), h('form', { class: 'stack', onsubmit: function (ev) { ev.preventDefault(); var r = A.login(a.id, p.value); if (!r) { e2.textContent = 'That PIN does not match this account.'; p.value = ''; p.focus(); return; } finish(r); } }, h('label', { class: 'field' }, 'PIN', p), e2, h('button', { class: 'btn primary big', type: 'submit' }, 'Open the record'), h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'))]);
p.focus();
} }, avatar(a, 52), h('b', null, a.name), h('span', { class: 'tiny muted' }, a.out && on ? 'Signed out' : summary(A.peek(a.id) || {}) + (a.pin ? ', PIN set' : '')));
}), h('button', { class: 'acc-tile', type: 'button', onclick: function () { card.replaceWith(createForm(false)); wrap.querySelector('input').focus(); } }, h('span', { class: 'avatar add', 'aria-hidden': 'true' }, '+'), h('b', null, 'New record'))));
if (on) card.appendChild(h('button', { class: 'btn', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in to an account'));
}
if (asked()) sign(asked()); else entrance();
};
J.V.account = function (root) {
var a = A.active(), S = J.S(), on = J.cloudOn();
root.classList.add('narrow');
if (!a) { root.appendChild(U.empty('Accounts are not available here', 'This browser does not allow the page to store data, so progress lasts only until the page is closed. Turning off private browsing usually restores storage.')); return; }
root.appendChild(h('header', { class: 'row' }, avatar(a, 56), h('div', null, h('h1', null, a.name), h('p', { class: 'muted small' }, 'Record begun on ' + U.date(a.created, { y: 1 }) + (a.pin ? ', protected by a PIN' : '')))));
var lost = J.lostNotice(); if (lost) root.appendChild(lost);
root.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(J.totalQ()), 'questions answered'), U.stat(J.learnedCount(), 'topics studied'), U.stat(S.streak.best, 'longest run of study days')));
if (on && a.cloud) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Connected with your account'), h('p', null, 'This record is kept on this device and in the account of ', h('b', null, a.mail || a.name), '. ' + J.cloudWords() + '.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the workspace'), h('a', { class: 'btn', href: '#workspace-profile' }, J.cloudPlain() ? 'Password and signing out' : 'Password, signing out and deletion'))));
else if (on) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Use this record on all your devices'), h('p', null, 'At present the record exists on this device only. Connected with an account, it opens wherever you sign in' + (J.cloudPlain() ? '. Nothing here is deleted by that.' : ', and it is backed up every day. Nothing here is deleted or changed before you have seen a summary.')), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#register' }, 'Create account'), h('a', { class: 'btn', href: '#sign-in' }, 'Sign in'))));
else root.appendChild(h('p', { class: 'muted small' }, J.syncStatus ? 'Progress is stored on this device and in your claude.ai account. ' + J.syncStatus + '.' : 'Progress is stored on this device only. Use a backup to carry it to another device.'));
var name = h('input', { class: 'input', value: a.name, maxlength: '40' }), pin = pinInput(a.pin ? 'New PIN' : 'PIN');
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Name and PIN'),
h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); A.rename(a.id, name.value); U.toast('Name saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, 'Name', name), h('button', { class: 'btn', style: { alignSelf: 'end' } }, 'Save name')),
h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); if (!/^[0-9]{4,6}$/.test(pin.value)) { U.toast('A PIN has four to six digits'); return; } A.setPin(a.id, pin.value); U.toast('PIN saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, a.pin ? 'New PIN' : 'PIN, four to six digits', pin), h('button', { class: 'btn', style: { alignSelf: 'end' } }, a.pin ? 'Change PIN' : 'Set PIN'), a.pin ? h('button', { class: 'btn ghost', type: 'button', style: { alignSelf: 'end' }, onclick: function () { A.setPin(a.id, ''); U.toast('PIN removed'); U.route(); } }, 'Remove PIN') : null),
h('p', { class: 'small muted' }, 'The PIN keeps other users of a shared device out of your record. It is a simple lock, not encryption, so do not reuse a PIN that protects anything valuable.')));
var others = A.list().filter(function (x) { return x.id !== a.id; });
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Records on this device'),
others.length ? h('div', null, others.map(function (x) {
return h('div', { class: 'row between acc-row' }, h('div', { class: 'row' }, avatar(x, 36), h('div', null, h('b', null, x.name), h('div', { class: 'small muted' }, x.out && on ? 'Signed out' : summary(A.peek(x.id) || {}) + (x.cloud && on ? ', in the account of ' + x.mail : '')))),
h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, 'Switch'),
h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete the record of ' + x.name + '?', x.cloud && on ? 'Only the copy on this device is removed. The account keeps everything that had been synchronised.' : 'All progress stored in this record on this device will be removed. This cannot be undone.', 'Delete the record', function () { A.remove(x.id); U.route(); }, true); } }, 'Delete')));
})) : h('p', { class: 'muted' }, 'This is the only record on the device. Another person can study here with a separate one.'),
h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, others.length ? 'Choose another record' : 'Add another record'))));
root.appendChild(J.backupCard(a));
};
J.backupCard = function (a) {
var S = J.S(), ta = h('textarea', { class: 'input', 'aria-label': 'Backup text' });
function restore(txt) {
var o; try { o = JSON.parse(txt); if (!o || o.v !== 1 || !o.profile) throw 0; } catch (e) { U.toast('This is not a ' + B.name + ' backup.'); return; }
var days = Object.keys(o.log || {}).sort(), when = days.length ? U.date(days[days.length - 1], { y: 1 }) : 'an unknown date';
if (J.cloudOn() && A.active() && A.active().cloud) { both(txt, o, when); return; }
U.confirm('Restore this backup?', 'It holds ' + U.n(Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length, 'studied topic') + ' and activity up to ' + when + '. It replaces the progress now on this device; a copy of the present record is kept and can be brought back from Settings.', 'Restore', function () {
J.keepCopy('before restoring a backup'); J.importData(txt); if (a) A.rename(a.id, a.name); U.applyPrefs(); U.toast('The backup has been restored'); U.go('today');
});
}
function both(txt, o, when) {
var out = h('p', { class: 'small bad-text', role: 'alert' });
function b(label, fn, cls) { var el = h('button', { class: 'btn big ' + (cls || ''), type: 'button', onclick: function () { el.disabled = true; J.need(['cloud']).then(fn).then(function () { m.close(); }).catch(function (e) { el.disabled = false; out.textContent = e.message; }); } }, label); return el; }
var m = U.modal([h('h2', null, 'Restore from this file'), h('p', null, 'The file holds ' + U.n(Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length, 'studied topic') + ' and activity up to ' + when + '.'), h('div', { class: 'choice2' },
b('Only add what is missing', function () { J.keepCopy('before adding a backup'); var n = J.cloud.addMissing(J.S(), J.normalize(o)); J.save(true); U.applyPrefs(); U.toast(n ? U.n(n, 'entry was', 'entries were').replace(/^./, function (c) { return c.toUpperCase(); }) + ' added from the file' : 'The record already holds everything in this file'); U.route(); }, 'primary'), h('p', { class: 'small muted' }, 'Everything in your present record stays as it is.'),
b('Replace the record', function () { J.keepCopy('before restoring a backup'); J.importData(txt); if (a) A.rename(a.id, a.name); U.applyPrefs(); U.toast('The backup has been restored'); U.go('today'); }), h('p', { class: 'small muted' }, 'The record becomes what it was in the file, here and on your other devices. ' + (J.cloudPlain() ? 'A copy of the present state is kept in this browser.' : 'The account first keeps a backup of the present state.'))), out, h('div', null, h('button', { class: 'btn ghost', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))], { label: 'Restore from this file' });
}
var file = h('input', { type: 'file', accept: '.json,application/json,text/plain', class: 'visually-hidden', 'aria-label': 'Backup file', onchange: function () { var f = file.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { restore(String(rd.result)); file.value = ''; }; rd.readAsText(f); } });
return h('section', { class: 'card' }, h('h2', null, 'Backup and transfer'),
h('p', { class: 'muted' }, 'A backup is one file holding the whole of this record: topics, answers, notes, highlights and settings. Restore it on another device to continue there.'),
h('div', { class: 'row' },
h('button', { class: 'btn primary', onclick: function () { S.lastBackup = J.date.today(); J.save(true); J.download(B.slug + '-backup-' + J.date.today() + '.json', J.exportData(), 'application/json'); } }, 'Download a backup'),
h('button', { class: 'btn', onclick: function () { file.click(); } }, 'Restore from a file'), file),
h('p', { class: 'small muted' }, S.lastBackup ? 'Last backup: ' + U.date(S.lastBackup, { y: 1 }) + '.' : 'No backup has been made from this device yet.'),
h('details', { class: 'fold' }, h('summary', null, 'Use text instead of a file'), h('div', { class: 'in' }, h('button', { class: 'btn', style: { justifySelf: 'start' }, onclick: function () { U.copy(J.exportData()); } }, 'Copy the backup as text'), ta, h('button', { class: 'btn', style: { justifySelf: 'start' }, onclick: function () { restore(ta.value); } }, 'Restore from this text'))));
};
J.download = function (name, text, type, done) {
function copied() { if (typeof text !== 'string') return U.toast('This file cannot be saved here. Open the website to save it.'); U.copy(text); U.toast('Files cannot be saved here, so the contents were copied instead'); }
if (onCloud()) {
window.claude.use('downloads').then(function (dl) {
if (!dl) return copied();
return dl.save({ filename: name, data: text }).then(function () { U.toast(done || 'Saved as ' + name); }, function (e) { var c = e && e.code; if (c === 'declined') U.toast('The file was not saved'); else if (c === 'rate_limited') U.toast('A save request is already open'); else copied(); });
}, copied);
return;
}
try {
var url = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })), a = h('a', { href: url, download: name });
document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
U.toast('Saved as ' + name);
} catch (e) { copied(); }
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, D = J.date, LN = J.learner;
function quiz(o) { return J.need(['topics', 'bank', 'practice']).then(function () { var G = J.G; o.ids = o.ids || G.sample(G.pool(o.pool || {}), o.n || 10); delete o.pool; J.startQuiz(o); }); }
function units(list) { return list.length ? list : null; }
J.quickSet = function (n) { return quiz({ pool: { units: units(J.learnedUnits()) }, n: n || 10, title: 'Mixed practice, ' + (n || 10) + ' questions' }); };
J.taskAction = function (x) {
switch (x.k) {
case 'learn': var first = x.ids.filter(function (id) { return (J.S().topics[id] || {}).st < 2 || !J.S().topics[id]; })[0] || x.ids[0]; return function () { U.go('learn-' + first); };
case 'p1': return function () { U.go('learn-' + x.id); };
case 'p1drill': return function () { quiz({ pool: { units: [x.u] }, n: 15, title: 'Paper 1 practice: ' + J.unit(x.u).name }); };
case 'practice': return function () {
var us = x.scope === 'week' ? weekUnits() : J.learnedUnits();
J.need(['topics', 'bank', 'practice']).then(function () { var G = J.G, pool = G.pool({ units: units(us), src: x.scope === 'mistakes' ? 'mistakes' : 'all' }); if (!pool.length) pool = G.pool({ units: us.length ? us : ['H1'] }); quiz({ ids: G.sample(pool, x.n), title: x.scope === 'mistakes' ? 'Error notebook practice' : 'Daily practice' }); });
};
case 'sprint': return function () { U.go('unit-' + x.u); };
case 'unittest': return function () { quiz({ pool: { units: [x.u] }, n: x.n, title: 'Unit test, Unit ' + J.unit(x.u).n, mode: 'test' }); };
case 'mock': return function () { U.go('mock'); };
case 'analyse': return function () { U.go('errors'); };
case 'weak': return function () { mark('weak' + D.today(), 1); U.go('insights'); };
case 'weakone': return function () { mark('w' + D.today(), x.id || x.u); if (x.id) U.go('learn-' + x.id); else quiz({ pool: { units: [x.u] }, n: 15, title: 'Weak area: ' + J.unitLabel(x.u, 1) }); };
case 'light': return function () { U.go('glossary'); };
default: return function () { U.go('revise'); };
}
};
function mark(k, v) { var S = J.S(); S.did = S.did || {}; S.did[k] = v; J.save(); }
function weekUnits() {
var p = J.planEnsure(), t = D.today(), u = {};
p.days.forEach(function (d) { if (d.date <= t && D.diff(d.date, t) < 7) d.tasks.forEach(function (x) { if (x.k === 'learn') x.ids.forEach(function (id) { u[J.topic(id).u] = 1; }); }); });
return Object.keys(u);
}
function next() {
var S = J.S(), ag = J.agenda(), t = null, due = J.dueCounts(), dueN = due.topics + due.cards + due.questions;
if (S.exam && S.exam.ids) return { kind: 'exam', head: 'Finish the examination in progress', text: 'Your answers and the time remaining were saved. The paper continues from the question you had reached.', meta: [['Answered', S.exam.ans.filter(function (x) { return x != null; }).length + ' of ' + S.exam.ids.length], ['Time left', U.mins(S.exam.left / 60)]], go: function () { U.go('mock'); }, verb: 'Return to the paper' };
if (S.now && J.topic(S.now.id) && (S.topics[S.now.id] || {}).st !== 2 && (S.topics[S.now.id] || {}).st !== 3) t = S.now.id;
if (!t) { var l = ag.list.filter(function (a) { return !a.done && (a.x.k === 'learn' || a.x.k === 'p1'); })[0]; if (l) t = l.x.k === 'p1' ? l.x.id : l.x.ids.filter(function (id) { return !((S.topics[id] || {}).st >= 2); })[0]; }
if (!t) { var b = J.planBehind()[0]; if (b) t = b; }
if (t) {
var tp = J.topic(t), u = J.unit(tp.u), rd = S.read[t] || {}, p = rd.p || 0, mins = Math.max(5, Math.round(tp.h * 60 * (1 - p / 100)));
return { kind: 'topic', id: t, head: tp.t, text: tp.sc || 'The main points, chronology and debates of this topic, followed by practice questions drawn from it.',
meta: [['Unit', J.unitLabel(u)], ['Time', U.mins(mins)], [p ? 'Read so far' : 'Main points', p ? p + '%' : String(tp.np || (tp.p || []).length)], ['Revision due', dueN ? U.n(dueN, 'item') : 'None']], go: function () { U.go('learn-' + t); }, verb: p || (S.topics[t] || {}).st === 1 ? 'Resume' : 'Begin' };
}
if (dueN) return { kind: 'due', head: 'Revise what falls due today', text: 'Every topic in the syllabus has been studied. The remaining work is to keep it: these items are close to being forgotten.', meta: [['Topics', String(due.topics)], ['Cards', String(due.cards)], ['Questions', String(due.questions)], ['Time', U.mins(J.dueMinutes())]], go: function () { U.go('revise'); }, verb: 'Begin revision' };
return { kind: 'set', head: 'Today\u2019s plan is complete', text: 'Nothing further is due. A short mixed set keeps earlier units in circulation, though rest is also part of the schedule.', meta: [['Questions', '10'], ['Time', '12 min']], go: function () { J.quickSet(10); }, verb: 'Answer ten questions' };
}
var WORDS = { m: { a: 'morn', b: 'ing.', ka: 2.4, kb: 1.72, sa: 2.84, sb: 1.8, desc: 1, hi: 'Good morning' }, a: { a: 'after', b: 'noon.', ka: 2.13, kb: 2.61, sa: 2.29, sb: 2.84, hi: 'Good afternoon' }, e: { a: 'even', b: 'ing.', ka: 2.19, kb: 1.72, sa: 2.33, sb: 1.8, desc: 1, hi: 'Good evening' } };
function poster(n) {
var S = J.S(), hr = new Date().getHours(), w = hr >= 4 && hr < 12 ? WORDS.m : hr >= 12 && hr < 17 ? WORDS.a : WORDS.e, night = hr >= 20 || hr < 4, name = (S.profile.name || '').split(' ')[0], left = J.daysToExam(), dn = J.dayNumber();
var when = left > 0 ? 'Exam in ' + U.n(left, 'day') : left === 0 && S.profile.examDate ? 'Examination day' : dn >= 1 && dn <= S.profile.days ? 'Day ' + dn + ' of ' + S.profile.days : 'No exam date set';
var strip = h('div', { class: 'strip' }, h('span', { html: U.sun(night) }), h('div', { class: 'lines' }, h('span', null, name || w.hi), h('span', null, U.date(new Date(), { wd: 1, short: 1 })), h('span', null, when)));
var word = h('div', { class: 'poster-word', 'aria-hidden': 'true', style: { '--ka': w.ka, '--kb': w.kb, '--sa': w.sa, '--sb': w.sb } }, h('div', { class: 'l1' }, h('b', null, w.a)), h('div', { class: 'l2' + (w.desc ? ' desc' : '') }, strip, h('b', null, w.b)));
var hello = h('h1', { class: 'visually-hidden' }, w.hi + (name ? ', ' + name : '') + '. ' + U.date(new Date(), { wd: 1, y: 1 }) + '. ' + when);
var panel = h('section', { class: 'poster-panel', 'aria-labelledby': 'cont-h' }, h('div', { class: 'sun', html: U.sun(night) }),
h('div', { class: 'stack' }, h('p', { class: 'top-line' }, n.kind === 'topic' ? 'Continue studying' : n.kind === 'exam' ? 'Examination in progress' : 'Next'), h('h2', { id: 'cont-h' }, n.head), h('p', null, n.text)),
h('div', { class: 'stack loose' }, h('div', { class: 'actions' }, h('button', { class: 'btn primary big', onclick: n.go }, n.verb), h('button', { class: 'btn big', onclick: U.openTimer }, U.icon('timer', 20), 'Set a timer')), U.meta4(n.meta)));
return h('div', { class: 'poster' }, h('div', { class: 'poster-side' }, hello, word, weekStrip()), panel);
}
function weekStrip() {
var ds = LN.days(7), goal = J.S().profile.goalQ || 40, wk = LN.span(7), L = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
return h('section', { class: 'stack', 'aria-label': 'The last seven days' },
h('div', { class: 'week7', role: 'img', 'aria-label': ds.map(function (d) { return U.date(d.d) + ', ' + U.n(d.q, 'question'); }).join('; ') }, ds.map(function (d, i) { var v = Math.min(100, Math.round(d.q / goal * 100)); return h('div', { class: i === 6 ? 'now' : '', title: U.date(d.d) + ': ' + U.n(d.q, 'question') + ', ' + U.mins(d.min) }, h('i', { class: d.on ? 'on' : '', style: { '--v': Math.max(d.on ? 12 : 0, v) + '%' } }), h('span', null, L[D.parse(d.d).getDay()])); })),
h('p', { class: 'small muted' }, wk.q || wk.min ? 'Last seven days: ' + U.n(wk.q, 'question') + (wk.acc != null ? ' at ' + wk.acc + ' per cent' : '') + ' and ' + U.mins(wk.min) + ' of study on ' + U.n(wk.days, 'day') + '.' : 'Nothing has been recorded in the last seven days. Questions, reading and revision appear here as you work.'));
}
function agendaCard() {
var S = J.S(), ag = J.agenda(), open = ag.list.filter(function (a) { return !a.done; });
var card = h('section', { class: 'stack', 'aria-labelledby': 'ag-h' }, h('div', { class: 'row between' }, h('h2', { id: 'ag-h' }, 'Today\u2019s priorities'), h('a', { class: 'small', href: '#plan' }, 'Full plan')));
card.appendChild(h('ul', { class: 'agenda' }, ag.list.map(function (a) {
return h('li', { class: a.done ? 'done' : '' },
a.i === 'w' ? h('span', { class: 'muted', 'aria-hidden': 'true' }, U.icon('flag', 20)) : h('button', { class: 'tick', 'aria-pressed': String(!!a.done), 'aria-label': (a.done ? 'Completed: ' : 'Mark as completed: ') + a.t, onclick: function () { S.planTicks = S.planTicks || {}; var t = S.planTicks[ag.holder.date] = S.planTicks[ag.holder.date] || {}; t[a.i] = !t[a.i]; J.save(); U.route(); } }, a.done ? U.icon('check', 16) : null),
h('div', null, h('button', { class: 'go', onclick: J.taskAction(a.x) }, a.t), a.why || a.over ? h('div', { class: 'small muted' }, a.over ? 'Held over: it does not fit in the time set for today' : a.why) : null),
h('span', { class: 'mins' }, a.done ? 'done' : U.mins(a.min)));
})));
var set = function (v) { S.dayMin = [D.today(), v]; J.save(); U.route(); };
card.appendChild(h('div', { class: 'row between' }, h('p', { class: 'small muted' }, open.length ? U.mins(ag.used) + ' of work fitted to ' + U.mins(ag.budget) : 'Everything set for today has been completed.'),
h('div', { class: 'row' }, h('button', { class: 'btn small', 'aria-label': 'Less time today', onclick: function () { set(Math.max(30, ag.budget - 30)); } }, 'Less time'), h('button', { class: 'btn small', 'aria-label': 'More time today', onclick: function () { set(Math.min(720, ag.budget + 30)); } }, 'More time'))));
return card;
}
function dueCard() {
var d = J.dueCounts(), n = d.topics + d.cards + d.questions;
return h('section', { class: 'card', 'aria-labelledby': 'due-h' }, h('div', { class: 'row between' }, h('h3', { id: 'due-h' }, 'Revision due'), h('a', { class: 'small', href: '#revise' }, 'Revision centre')),
n ? h('div', { class: 'stat-row' }, U.stat(d.topics, 'topics'), U.stat(d.cards, 'cards'), U.stat(d.questions, 'questions')) : h('p', { class: 'muted' }, J.learnedCount() || J.totalQ() ? 'Nothing is due today. The next items return when they are close to being forgotten.' : 'Revision begins the day after a topic is studied or a question is missed.'),
n ? h('button', { class: 'btn', onclick: function () { U.go('revise'); } }, 'Revise for about ' + U.mins(J.dueMinutes())) : null);
}
function behindCard() {
var b = J.planBehind(); if (b.length < 2) return null;
return U.notice('warn', b.length + ' topics from earlier days have not been studied. Replanning spreads them over the days that remain and leaves completed work unchanged.', h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { J.planReplan(); U.toast('The plan has been recalculated'); U.route(); } }, 'Replan from today')));
}
function syllabusCard() {
return h('section', { class: 'card', 'aria-labelledby': 'syl-h' }, h('div', { class: 'row between' }, h('h3', { id: 'syl-h' }, 'Syllabus progress'), h('a', { class: 'small', href: '#syllabus' }, 'All topics')),
h('div', { class: 'syl-rows' }, LN.STRANDS.map(function (s) { var m = LN.strand(s); if (!m.of) return null; return h('a', { class: 'syl-row', href: '#syllabus', title: m.done + ' of ' + m.of + ' topics studied' }, h('span', null, s.t), U.bar(m.cover, '', s.long + ', topics studied'), h('span', null, m.cover + '%')); })));
}
function accuracyCard() {
var a = LN.span(7), p = LN.span(7, D.add(D.today(), -7));
return h('section', { class: 'card', 'aria-labelledby': 'acc-h' }, h('div', { class: 'row between' }, h('h3', { id: 'acc-h' }, 'Practice accuracy, last 7 days'), h('a', { class: 'small', href: '#analytics' }, 'Analytics')),
a.q ? h('div', { class: 'row', style: { alignItems: 'baseline' } }, U.stat(a.acc + '%', U.n(a.q, 'question')), p.q >= 10 && a.q >= 10 ? h('p', { class: 'small muted' }, a.acc === p.acc ? 'The same as the week before.' : Math.abs(a.acc - p.acc) + ' points ' + (a.acc > p.acc ? 'above' : 'below') + ' the week before, over ' + U.n(p.q, 'question') + '.') : null) : h('p', { class: 'muted' }, 'No questions have been answered in the last seven days.'),
a.q ? null : h('button', { class: 'btn', onclick: function () { J.quickSet(10); } }, 'Answer ten questions'));
}
function blocks() {
return h('nav', { class: 'blocks', 'aria-label': 'Sections' }, J.SECTIONS.slice(1).map(function (s) { return h('a', { class: 'block c-' + s.id, href: '#' + s.id }, h('b', null, s.t), h('span', null, s.d)); }));
}
J.V.today = function (root) {
var S = J.S();
root.classList.add('wide');
J.planEnsure();
if (J.migrated && !S.told) { root.appendChild(U.notice('good', 'Your earlier progress has been carried over in full. The platform has a new name, ' + J.BRAND.name + ', and a new layout.', h('button', { class: 'btn small', onclick: function () { S.told = 1; J.save(); U.route(); } }, 'Continue'))); }
var lost = J.lostNotice(); if (lost) root.appendChild(lost);
root.appendChild(poster(next()));
if (!S.onboarded && !J.learnedCount() && !J.totalQ()) root.appendChild(U.notice('', h('span', null, 'Set your examination date and take the diagnostic assessment to receive a plan based on what you already know.'), h('div', { class: 'row' }, h('a', { class: 'btn small primary', href: '#welcome' }, 'Set up the plan'), h('button', { class: 'btn small', onclick: function () { S.onboarded = 1; J.save(); U.route(); } }, 'Not now'))));
var bh = behindCard(); if (bh) root.appendChild(bh);
root.appendChild(h('div', { class: 'today-two' }, agendaCard(), blocks()));
root.appendChild(h('div', { class: 'grid3 wide3' }, dueCard(), accuracyCard(), syllabusCard()));
J.prefetch(['topics', 'bank', 'study', 'practice']);
};
U.hub = function (root, id, extra) {
var s = J.SECTIONS.filter(function (x) { return x.id === id; })[0], lv = U.level(), all = J.inSection(id), rest = 0;
root.appendChild(U.masthead(id, s.t, s.d, extra));
var list = all.filter(function (k) { var ok = (J.ROUTES[k].lv || 1) <= lv; if (!ok) rest++; return ok; });
return { dir: h('div', { class: 'stack' }, h('ul', { class: 'dir' }, list.map(function (k) { return h('li', null, h('a', { href: '#' + k }, h('b', null, J.ROUTES[k].t), h('span', null, J.ROUTES[k].d))); })),
rest ? h('p', { class: 'small muted' }, U.n(rest, 'further tool') + ' in this section ' + (rest === 1 ? 'is' : 'are') + ' hidden at the present level. ', h('button', { class: 'linkish', onclick: function () { J.S().prefs.level = 'research'; J.save(); U.route(); } }, 'Show every tool')) : null) };
};
})(window.JRF);


(function (J) {
'use strict';
var O = (J.offline = { on: false, waiting: null, prompt: null });
var PACK = J.BRAND.slug + '-packs';
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); O.prompt = e; J.emit('offline'); });
O.supported = function () { return !!(J.BUNDLE.base && 'serviceWorker' in navigator && window.caches && /^https?:$/.test(location.protocol)); };
function url(name) { return J.BUNDLE.base + name + '.js?v=' + J.BUNDLE.build; }
O.units = function () { return J.bundleNames().filter(function (n) { return n.indexOf('notes-') === 0; }); };
O.app = function () { return J.bundleNames().filter(function (n) { return n !== 'core' && n.indexOf('notes-') !== 0 && (n !== 'supabase' && n !== 'cloud' && n !== 'owner' || J.cloudOn()) && (n !== 'owner' || !J.cloudPlain()); }); };
O.saved = function () {
if (!window.caches) return Promise.resolve([]);
return caches.open(PACK).then(function (c) { return c.keys(); }).then(function (ks) { var have = ks.map(function (r) { return r.url; }); return J.bundleNames().filter(function (n) { return have.some(function (x) { return x.indexOf('/' + url(n)) >= 0; }); }); });
};
O.save = function (names, step) {
return caches.open(PACK).then(function (c) {
var i = 0;
function one() { if (i >= names.length) return; var n = names[i++]; return c.match(url(n)).then(function (m) { return m || c.add(url(n)); }).then(function () { if (step) step(i, names.length); return one(); }); }
return one();
}).then(function () { return caches.open(PACK); }).then(function (c) {
return c.keys().then(function (ks) { return Promise.all(ks.filter(function (r) { return r.url.indexOf('v=' + J.BUNDLE.build) < 0 && names.some(function (n) { return r.url.indexOf('/' + n + '.js') >= 0; }); }).map(function (r) { return c.delete(r); })); });
});
};
O.drop = function (names) { return caches.open(PACK).then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.filter(function (r) { return names.some(function (n) { return r.url.indexOf('/' + n + '.js') >= 0; }); }).map(function (r) { return c.delete(r); })); }); }); };
O.update = function () { if (O.waiting) O.waiting.postMessage('activate-now'); };
J.offlineInit = function () {
if (!O.supported()) return;
var had = !!navigator.serviceWorker.controller, reloading = false, quiet = false, asked = Date.now();
navigator.serviceWorker.addEventListener('controllerchange', function () { if (had && !quiet && !reloading) { reloading = true; J.save(true); location.reload(); } had = true; quiet = false; });
navigator.serviceWorker.register('sw.js').then(function (reg) {
O.on = true;
function found(w) {
if (!w || !navigator.serviceWorker.controller) return; var line = new MessageChannel(), told = false;
function tell() { if (told) return; told = true; O.waiting = w; J.emit('offline'); J.UI.toast(J.UI.h('span', null, 'A new version of the platform is ready. ', J.UI.h('button', { class: 'linkish', style: { color: 'inherit', pointerEvents: 'auto' }, onclick: O.update }, 'Show it now')), 12000); }
line.port1.onmessage = function (m) { if (m.data.own) { told = true; quiet = !!m.data.quiet; } else tell(); }; w.postMessage({ build: J.BUNDLE.build }, [line.port2]); setTimeout(tell, 3000);
}
if (reg.waiting) found(reg.waiting);
reg.addEventListener('updatefound', function () { var w = reg.installing; w.addEventListener('statechange', function () { if (w.state === 'installed') found(w); }); });
function look(gap) { if (document.visibilityState !== 'visible' || Date.now() - asked < gap) return; asked = Date.now(); reg.update().catch(function () {}); }
setInterval(function () { look(3600000); }, 600000); document.addEventListener('visibilitychange', function () { look(600000); });
}).catch(function () {});
window.addEventListener('offline', function () { J.UI.toast('You are offline. Sections already opened or saved remain available.'); });
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI;
function start() {
U.applyPrefs();
if (!J.gate.begin(go)) go();
}
function go() {
var need = J.accounts && J.accounts.needsLogin();
if (need) { U.loginScreen(need, run); return; }
run();
}
function run() {
var splash = document.getElementById('splash'); if (splash) splash.remove();
U.buildShell();
J.on('badge', function (b) { U.toast('Milestone reached: ' + b.t.charAt(0).toLowerCase() + b.t.slice(1)); });
J.on('toast', function (x) { U.toast(x.t); });
window.addEventListener('hashchange', U.route);
J.checkBadges(true); J.weeklyCopy();
U.route();
if (J.syncInit) J.syncInit();
J.gate.wake();
if (J.offlineInit) J.offlineInit();
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') J.save(true); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window.JRF);
