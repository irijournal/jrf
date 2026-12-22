/* Diagrams: trees, sequences, cycles, comparison tables and cause and result charts. Details can be hidden for recall.
   In the data a colon and a space separate a label from its detail, and a bar separates the columns of a table. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, byId = {}, hideOn = false; J.diagrams.forEach(function (d) { byId[d.id] = d; });
  J.diagramsFor = function (tid) { return J.diagrams.filter(function (d) { return d.topics.indexOf(tid) >= 0; }); };
  function secret(text) {
    if (!hideOn || !text) return h('span', null, text);
    var el = h('button', { class: 'hidden-name', 'aria-label': 'Uncover the detail', onclick: function () { el.classList.remove('hidden-name'); el.removeAttribute('aria-label'); } }, text); return el;
  }
  function lines(t) { return t.split('\n').filter(function (l) { return l.trim(); }); }
  function split(l, sep) { var i = l.indexOf(sep); return i < 0 ? [l.trim(), ''] : [l.slice(0, i).trim(), l.slice(i + sep.length).trim()]; }
  function labelled(l) { var p = split(l, ': '); return [h('b', null, p[0]), p[1] ? ' ' : null, p[1] ? secret(p[1]) : null]; }
  function parseTree(text) { var root = { kids: [], lvl: -1 }, stack = [root]; lines(text).forEach(function (l) { var lvl = l.match(/^ */)[0].length, node = { t: l.trim(), lvl: lvl, kids: [] }; while (stack.length > 1 && stack[stack.length - 1].lvl >= lvl) stack.pop(); stack[stack.length - 1].kids.push(node); stack.push(node); }); return root.kids; }
  function tree(text) {
    var out = h('div', { class: 'dg-tree' }); function list(ns) { return h('ul', { class: 'dg-list' }, ns.map(function (n) { return h('li', null, labelled(n.t), n.kids.length ? list(n.kids) : null); })); }
    parseTree(text).forEach(function (top) { out.appendChild(h('div', { class: 'dg-root' }, labelled(top.t))); if (!top.kids.length) return; if (top.kids.length === 1) { out.appendChild(h('div', { class: 'dg-chain' }, list(top.kids))); return; } out.appendChild(h('div', { class: 'dg-kids' }, top.kids.map(function (k) { return h('div', { class: 'dg-node' }, h('div', { class: 'dg-head' }, labelled(k.t)), k.kids.length ? list(k.kids) : null); }))); });
    return out;
  }
  function flow(text, cycle) { var st = lines(text).map(function (l) { return split(l, ' | '); }); return h('div', { class: 'stack' }, h('ol', { class: 'dg-flow' + (cycle ? ' cycle' : '') }, st.map(function (s, i) { return h('li', { class: 'dg-step' }, h('span', { class: 'dg-n num' }, String(i + 1)), h('b', null, s[0]), s[1] ? h('span', null, secret(s[1])) : null); })), cycle ? h('p', { class: 'dg-loop small' }, 'The sequence then returns to the first step, ' + st[0][0] + '.') : null); }
  function table(text) { var rows = lines(text).map(function (l) { return l.split('|').map(function (c) { return c.trim(); }); }), head = rows.shift(); return h('div', { class: 'scrollx' }, h('table', { class: 'dg-table' }, h('thead', null, h('tr', null, head.map(function (c) { return h('th', { scope: 'col' }, c); }))), h('tbody', null, rows.map(function (r) { return h('tr', null, r.map(function (c, i) { return i ? h('td', null, secret(c)) : h('th', { scope: 'row' }, c); })); })))); }
  function cer(text) {
    var C = [], E = [], R = []; lines(text).forEach(function (l) { l = l.trim(); ({ 'C:': C, 'E:': E, 'R:': R }[l.slice(0, 2)] || []).push(l.slice(2).trim()); });
    function item(t) { return /^[^.]{3,60}: /.test(t) ? labelled(t) : secret(t); } function col(t, l) { return h('div', { class: 'dg-col' }, h('h3', null, t), h('ul', { class: 'dg-list' }, l.map(function (x) { return h('li', null, item(x)); }))); }
    return h('div', { class: 'dg-cer' }, col('Causes', C), h('div', { class: 'dg-col event' }, h('h3', null, 'Event'), E.map(function (t) { return h('p', { class: 'dg-event' }, labelled(t)); })), col('Results', R));
  }
  J.renderDiagram = function (d, hide) { hideOn = !!hide; var el = d.type === 'tree' ? tree(d.body) : d.type === 'table' ? table(d.body) : d.type === 'cer' ? cer(d.body) : flow(d.body, d.type === 'cycle'); hideOn = false; return el; };
  var TYPE = { tree: 'Chart', flow: 'Sequence', cycle: 'Cycle', table: 'Comparison', cer: 'Causes and results' };
  function own(tid) { var t = J.topic(tid); return t && t.d ? { id: 't-' + tid, t: t.t, u: t.u, topics: [tid], type: 'tree', body: t.d, note: '' } : null; }
  function all() { return J.diagrams.concat(J.topics.map(function (t) { return own(t.id); }).filter(Boolean)); }
  J.V.diagrams = function (root) {
    var S = J.S(), uf = J.unit(S.diagUnit) ? S.diagUnit : '', list = all(), sel = h('select', { class: 'input', onchange: function () { S.diagUnit = sel.value; J.save(); U.route(); } }, [h('option', { value: '' }, 'Both papers')].concat(J.units.filter(function (u) { return list.some(function (d) { return d.u === u.id; }); }).map(function (u) { return h('option', { value: u.id, selected: uf === u.id ? true : null }, J.unitLabel(u.id, 1)); })));
    root.appendChild(U.pageHead('Diagrams', 'Administrative charts, sequences and comparison tables. Study the whole first, then hide the details and recall them.')); root.appendChild(h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Unit', sel)));
    J.units.forEach(function (u) { if (uf && u.id !== uf) return; var l = list.filter(function (d) { return d.u === u.id; }); if (l.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, J.unitLabel(u.id, 1)), h('ul', { class: 'shelf' }, l.map(function (d) { return h('li', null, h('a', { href: '#diag-' + d.id }, h('span', { class: 'bk' }, d.t)), h('span', { class: 'side small muted' }, TYPE[d.type])); })))); });
  };
  J.V.diag = function (root, id) {
    var S = J.S(), d = id.indexOf('t-') === 0 ? own(id.slice(2)) : byId[id], list = all(), i, hide = !!S.diagHide, holder = h('div', { class: 'dg-card' }); if (!d) { U.go('diagrams'); return; } i = list.map(function (x) { return x.id; }).indexOf(d.id);
    U.crumbs([['Diagrams', 'diagrams'], [d.t]]); root.appendChild(U.pageHead(d.t, d.note ? U.plain(d.note) : J.unitLabel(d.u, 1)));
    var btn = h('button', { class: 'btn', 'aria-pressed': String(hide), onclick: function () { hide = !hide; S.diagHide = hide; J.save(); btn.setAttribute('aria-pressed', String(hide)); btn.textContent = hide ? 'Show the details' : 'Hide the details'; draw(); } }, hide ? 'Show the details' : 'Hide the details'); function draw() { holder.innerHTML = ''; holder.appendChild(J.renderDiagram(d, hide)); }
    root.appendChild(h('div', { class: 'row' }, btn, h('button', { class: 'btn', onclick: function () { U.print('Diagram'); } }, 'Print'))); root.appendChild(holder); draw();
    root.appendChild(h('p', null, 'Topic: ', d.topics.map(function (t, k) { return J.topic(t) ? [k ? '; ' : '', h('a', { href: '#learn-' + t }, J.topic(t).t)] : null; }), '.'));
    root.appendChild(h('div', { class: 'row between' }, i > 0 ? h('a', { class: 'btn', href: '#diag-' + list[i - 1].id }, 'Previous diagram') : h('span'), i < list.length - 1 ? h('a', { class: 'btn', href: '#diag-' + list[i + 1].id }, 'Next diagram') : null));
  };
})(window.JRF);
