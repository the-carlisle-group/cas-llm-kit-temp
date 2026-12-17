'use strict';
/* ---------- data tab: the first rows of the pool, with a start row, page size and paging ---------- */
let gridClickT = 0;
function gridState() {
  if (S.G) return S.G;
  const G = S.G = { q: '', sk: null, dir: 1, start: 0, size: 100, idx: null };     // start is the 0-based first row shown
  return G;
}
function gridIdx() {
  const G = gridState(); if (G.idx) return G.idx;
  const { n, C } = S.D, q = G.q.toLowerCase(), tcols = ROLES.filter(r => !r.num && C[r.k]).map(r => C[r.k]);
  const idx = [];
  for (let i = 0; i < n; i++) { if (q && !tcols.some(a => a[i].toLowerCase().includes(q))) continue; idx.push(i); }
  if (G.sk) {
    const a = C[G.sk], dir = G.dir;
    if (a instanceof Float64Array) { const v = i => isNaN(a[i]) ? -Infinity : a[i]; idx.sort((x, y) => (v(x) - v(y) || 0) * dir); }
    else idx.sort((x, y) => (a[x] < a[y] ? -1 : a[x] > a[y] ? 1 : 0) * dir);
  }
  return G.idx = idx;
}
const gridCols = () => ROLES.filter(r => S.D.C[r.k]);
const cellText = (r, v) => r.num ? (isNaN(v) ? '' : r.k === 'bal' ? fN(v, 2) : fN(v, v % 1 ? 2 : 0)) : v;
function drawGrid() {
  if (!$('#tab-data').classList.contains('on')) return;
  if (!S.D || !S.D.n) { $('#gridOut').innerHTML = '<div class="empty">No rows loaded.</div>'; $('#gridInfo').textContent = ''; $('#gridPage').textContent = ''; return; }
  const G = gridState(), idx = gridIdx(), cols = gridCols(), C = S.D.C;
  G.start = Math.max(0, Math.min(G.start, idx.length - 1));
  const end = Math.min(idx.length, G.start + G.size), slice = idx.slice(G.start, end);
  $('#gridInfo').textContent = `${fN(idx.length)} of ${fN(S.D.n)} rows`;
  $('#gridPage').textContent = idx.length ? `Showing ${fN(G.start + 1)}-${fN(end)}` : 'No matching rows';
  $('#gridSize').value = G.size; $('#gridStart').value = idx.length ? G.start + 1 : 1;
  $('#gridPrev').disabled = G.start <= 0; $('#gridNext').disabled = end >= idx.length;
  const head = cols.map(r => `<th data-gk="${r.k}" class="${r.num ? 'num' : ''}">${esc(r.l)}${G.sk === r.k ? (G.dir > 0 ? ' &uarr;' : ' &darr;') : ''}</th>`).join('');
  const body = slice.map(i => `<tr class="click" data-i="${i}">${cols.map(r => !r.num && dimBy(r.k) ? `<td data-k="${r.k}" title="Double-click to group the pool by this value">${esc(cellText(r, C[r.k][i]))}</td>` : `<td class="${r.num ? 'num' : ''}">${esc(cellText(r, C[r.k][i]))}</td>`).join('')}</tr>`).join('');
  $('#gridOut').innerHTML = `<div style="overflow:auto"><table class="t"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}
$('#gridQ').addEventListener('input', () => { const G = gridState(); G.q = $('#gridQ').value.trim(); G.idx = null; G.start = 0; drawGrid(); });
$('#gridPrev').onclick = () => { const G = gridState(); G.start = Math.max(0, G.start - G.size); drawGrid(); };
$('#gridNext').onclick = () => { const G = gridState(); G.start += G.size; drawGrid(); };
$('#gridSize').onchange = () => { gridState().size = +$('#gridSize').value || 100; drawGrid(); };
$('#gridStart').onchange = () => { gridState().start = Math.max(0, (parseInt($('#gridStart').value, 10) || 1) - 1); drawGrid(); };
$('#gridOut').addEventListener('click', e => {
  const th = e.target.closest('th[data-gk]');
  if (th) { const G = gridState(); G.dir = G.sk === th.dataset.gk ? -G.dir : 1; G.sk = th.dataset.gk; G.idx = null; G.start = 0; drawGrid(); return; }
  const tr = e.target.closest('tr[data-i]'); if (!tr) return;
  clearTimeout(gridClickT);
  // a text value that can be grouped waits a moment, so a double-click does not also open the record
  if (e.target.closest('td[data-k]')) gridClickT = setTimeout(() => openLoan(+tr.dataset.i), 260); else openLoan(+tr.dataset.i);
});
// Double-click a text value: show that group in Strat tables (same as clicking its row there), broken down across the other dimensions.
$('#gridOut').addEventListener('dblclick', e => {
  const td = e.target.closest('td[data-k]'), tr = e.target.closest('tr[data-i]'); if (!td || !tr) return;
  clearTimeout(gridClickT); getSelection().removeAllRanges();
  const d = dimBy(td.dataset.k); if (!d) return;
  $('#dim').value = d.k; $('#dim2').value = ''; S.sort = null; S.seg = { d: d.k, j: String(d.key(+tr.dataset.i)) };
  gotoTab('strats'); drawStrats(); $('#segPanel').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
$('#gridCsv').onclick = () => {
  if (!S.D || !S.D.n) return;
  const cols = gridCols(), C = S.D.C;
  saveText('data.csv', csvText(cols.map(r => r.l), gridIdx().map(i => cols.map(r => r.num && isNaN(C[r.k][i]) ? '' : C[r.k][i]))));
};
async function openLoan(i) {
  const C = S.D.C, f = S.byName[M.id];
  if (!M.id || !C.id || !f) { toast('Map a Loan ID field (Field mapping) to open the full loan record.'); return; }
  const v = C.id[i], cond = f.type === 'Numeric' ? `${M.id} eq ${v}` : `${M.id} in '${v}'`;
  openPop('Loan ' + v, '<div class="skeleton" style="height:200px"></div>');
  try {
    const r = await runJob('data', 'loan', { fields: S.dict.map(x => x.name), select: [cond], limit: 1 }, 'Loan record ' + v);
    const name = requireOutput(r, /\.csv$/i, 'CSV');
    const rows = parseCsv(await (await fetch(r.url(name))).text()), head = rows[0] || [], vals = rows[1];
    if (!vals) { $('#popBody').innerHTML = '<div class="empty">CAS returned no record for this loan.</div>'; return; }
    $('#popBody').innerHTML = `<table class="mini"><tr><td><b>Field</b></td><td><b>Value</b></td><td><b>Description</b></td></tr>${head.map((h, j) => `<tr><td><b>${esc(h)}</b></td><td>${esc(vals[j])}</td><td><small>${esc((S.byName[h] || {}).description || '')}</small></td></tr>`).join('')}</table>`;
  } catch (e) { $('#popBody').innerHTML = `<div class="note err"><span>${esc(e.message)}</span></div>`; }
}
