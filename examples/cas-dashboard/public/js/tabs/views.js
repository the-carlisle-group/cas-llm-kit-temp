'use strict';
/* ---------- saved views ---------- */
const views = () => store.get('views', []);
function drawViews(sel) {
  $('#viewSel').innerHTML = '<option value="">(none)</option>' + views().map((v, i) => `<option value="${i}">${esc(v.name)}</option>`).join('');
  if (sel !== undefined) $('#viewSel').value = sel;
}
async function applyView(v) {
  setFilter(v.filter || ''); $('#limit').value = v.limit || 0;
  S.metric = v.metric || 'bal'; $$('#metric button').forEach(x => x.classList.toggle('on', x.dataset.m === S.metric));
  Object.assign(M, v.map || {}); store.set('map', M); drawMapping(); drawStats(); drawExprChips(); drawPresets();
  await loadData();
  for (const [id, val] of [['#dim', v.dim], ['#dim2', v.dim2]]) if (val !== undefined && [...$(id).options].some(o => o.value === val)) $(id).value = val;
  drawStrats();
}
$('#viewSel').onchange = () => { const v = views()[+$('#viewSel').value]; if ($('#viewSel').value !== '' && v) applyView(v); };
$('#viewSave').onclick = () => {
  const cur = views()[+$('#viewSel').value];
  const name = (prompt('Name for this view (filter, loan limit, mapping and metric are saved)', cur ? cur.name : '') || '').trim(); if (!name) return;
  const l = views().filter(x => x.name !== name);
  l.push({ name, filter: getFilter(), limit: $('#limit').value, metric: S.metric, map: { ...M }, dim: $('#dim').value, dim2: $('#dim2').value });
  l.sort((a, b) => a.name.localeCompare(b.name)); store.set('views', l);
  drawViews(l.findIndex(x => x.name === name)); toast('View saved: ' + name);
};
$('#viewDel').onclick = () => {
  const i = $('#viewSel').value; if (i === '') return;
  const l = views(); const [v] = l.splice(+i, 1); store.set('views', l); drawViews(''); toast('View deleted: ' + v.name);
};
$('#printBtn').onclick = () => window.print();
