'use strict';
/* ---------- overview tiles: drag to reorder, remove, add back, full width; saved in the browser and in data\layout.json ---------- */
const tileSpecs = () => [
  { id: 'state', t: 'Largest states', kind: 'hbar', top: 10 }, { id: 'zip', t: 'Largest ZIP3 areas', kind: 'hbar', top: 10 },
  { id: 'fico', t: 'FICO distribution', kind: 'cols' }, { id: 'ltv', t: 'LTV distribution', kind: 'cols' }, { id: 'rate', t: 'Note rate distribution', kind: 'cols' },
  { id: 'prop', t: 'Property type', kind: 'donut' }, { id: 'purp', t: 'Loan purpose', kind: 'donut' }, { id: 'occ', t: 'Occupancy', kind: 'donut' },
  { id: 'orig', t: 'Origination vintage', kind: 'cols' }, { id: 'dti', t: 'DTI distribution', kind: 'cols' }, { id: 'bal', t: 'Balance bands', kind: 'cols' }, { id: 'term', t: 'Original term', kind: 'cols' },
  { id: 'dq', t: 'Delinquency status', kind: 'donut' }, { id: 'x', t: S.dictLabel('x'), kind: 'hbar', top: 10 }
];
const cleanLayout = o => { const a = v => Array.isArray(v) ? v.filter(x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(x)).slice(0, 100) : []; o = o || {}; return { order: a(o.order), hidden: a(o.hidden), wide: a(o.wide) }; };
let L = cleanLayout(store.get('layout', null));
let layoutT = 0;
function saveLayout() {
  store.set('layout', L);
  clearTimeout(layoutT);
  layoutT = setTimeout(() => http('/api/layout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(L) }).catch(() => { /* the browser copy still holds it */ }), 400);
}
function fillTileMenu(specs) {
  const hid = specs.filter(s => L.hidden.includes(s.id));
  $('#tileAdd').innerHTML = `<option value="">${hid.length ? 'Add a tile (' + hid.length + ' removed)...' : 'No removed tiles'}</option>` + hid.map(s => `<option value="${s.id}">${esc(s.t)}</option>`).join('');
  $('#tileAdd').disabled = !hid.length;
}
function tileOp(id, op) {
  if (!id) return;
  if (op === 'hide') { if (!L.hidden.includes(id)) L.hidden.push(id); saveLayout(); drawOverview(); return; }
  if (op === 'wide') {
    L.wide = L.wide.includes(id) ? L.wide.filter(x => x !== id) : [...L.wide, id]; saveLayout();
    const c = $(`#charts .card[data-tile="${id}"]`); if (c) c.classList.toggle('wide', L.wide.includes(id));
    EC.inst.forEach(i => i.resize());
  }
}
$('#tileAdd').onchange = e => { const id = e.target.value; if (!id) return; L.hidden = L.hidden.filter(x => x !== id); saveLayout(); if (S.D && S.D.n) drawOverview(); };
$('#layoutReset').onclick = () => { L = cleanLayout(null); saveLayout(); if (S.D && S.D.n) drawOverview(); toast('Layout reset'); };
$('#layoutExport').onclick = () => saveText('dashboard-layout.json', JSON.stringify({ app: 'cas-dashboard', version: 1, layout: L }, null, 2), 'application/json');
$('#layoutImport').onclick = () => $('#layoutFile').click();
$('#layoutFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const j = JSON.parse(await f.text()); L = cleanLayout(j.layout || j); saveLayout(); if (S.D && S.D.n) drawOverview(); toast('Layout loaded'); }
  catch (err) { toast('Not a layout file: ' + err.message); }
};
