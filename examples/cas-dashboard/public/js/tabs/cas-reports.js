'use strict';
/* ---------- CAS reports tab: any report type RecordSet.RunCASReport accepts, run as stored in the file ---------- */
const XR_TYPES = ['CAS Report', 'Table Report', 'Edit Set', 'Frequency', 'Data List', 'Multilevel Pooling', 'Summary Edit', 'Partition Summary', 'Field Comparison', 'Cross Tab', 'Field Check'];
let XR = [], XRsel = -1, xrTried = 0, xrBusy = 0, xrFile = null;
const xrFolder = x => x.path.endsWith(x.name) ? x.path.slice(0, x.path.length - x.name.length).replace(/[\\/]+$/, '') : '';
async function loadXr() {
  xrTried = 1; $('#xrMsg').textContent = 'Reading the reports in the file...'; $('#xrLoad').disabled = true;
  try {
    const r = await runJob('objects', 'xobj', {}, 'List CAS reports'), v = r.result.value;
    XR = (Array.isArray(v) ? v : v && v.path ? [v] : []).filter(x => XR_TYPES.includes(x.type)).sort((a, b) => a.path.localeCompare(b.path));
    const keep = $('#xrType').value;
    $('#xrType').innerHTML = '<option value="">All types</option>' + XR_TYPES.filter(t => XR.some(x => x.type === t)).map(t => `<option>${esc(t)}</option>`).join('');
    $('#xrType').value = keep; XRsel = -1; $('#xrMsg').textContent = '';
  } catch (e) { $('#xrMsg').textContent = e.message; }
  $('#xrLoad').disabled = false; drawXr();
}
function drawXr() {
  const q = $('#xrSearch').value.trim().toLowerCase(), ty = $('#xrType').value;
  const rows = XR.map((x, i) => [x, i]).filter(([x]) => (!ty || x.type === ty) && (!q || x.path.toLowerCase().includes(q)));
  $('#xrCount').textContent = XR.length ? `${rows.length} of ${XR.length}` : '';
  $('#xrTable').innerHTML = rows.length ? rows.map(([x, i]) => `<tr data-i="${i}" class="${i === XRsel ? 'on' : ''}"><td>${esc(x.name)}</td><td class="fd">${esc(xrFolder(x))}</td><td><span class="tag">${esc(x.type)}</span></td></tr>`).join('') : `<tr><td class="hint">${xrTried ? 'No reports found.' : 'Reading...'}</td></tr>`;
  $('#xrRun').disabled = xrBusy || !XR[XRsel];
}
$('#xrSearch').oninput = drawXr; $('#xrType').onchange = drawXr; $('#xrLoad').onclick = loadXr;
$('#xrTable').addEventListener('click', e => {
  const tr = e.target.closest('tr[data-i]'); if (!tr) return;
  XRsel = +tr.dataset.i; const x = XR[XRsel];
  if (x.type === 'Field Comparison') $('#xrOut').value = 'EXCEL';      // CAS allows only Excel output for this type
  $('#xrTitle').textContent = x.name; drawXr(); xrAuto();
});
// Choosing a report runs it after a short pause, so clicking down the list runs only the last one. Excel is slow, so it waits for Run report.
let xrTimer = 0;
function xrAuto() {
  clearTimeout(xrTimer);
  const x = XR[XRsel]; if (!x) return;
  if (x.type === 'Field Comparison' || $('#xrOut').value === 'EXCEL') { $('#xrMsg').textContent = 'Excel is slow: press Run report.'; return; }
  xrTimer = setTimeout(function go() { if (xrBusy) { xrTimer = setTimeout(go, 300); return; } runXr(); }, 400);
}
$('#xrRun').onclick = () => { clearTimeout(xrTimer); runXr(); };
$('#tab-reports').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runXr(); } });
$('#xrPrint').onclick = () => {
  const fr = $('#xrView iframe');
  if (fr && fr.contentWindow) { fr.contentWindow.focus(); fr.contentWindow.print(); } else if (xrFile) window.open(xrFile, '_blank');
};
$('#tabs button[data-tab="reports"]').addEventListener('click', () => { if (!xrTried) loadXr(); });
async function runXr() {
  clearTimeout(xrTimer);
  const x = XR[XRsel]; if (!x || xrBusy) return;
  const out = x.type === 'Field Comparison' ? 'EXCEL' : $('#xrOut').value;
  xrBusy = 1; $('#xrRun').disabled = true; $('#xrMsg').textContent = 'Sending to CAS...'; $('#xrLinks').innerHTML = ''; $('#xrPrint').disabled = true; xrFile = null;
  $('#xrView').innerHTML = '<div class="skeleton"></div>';
  try {
    const r = await runJob('report', 'xrep', { item: x.path, output: out }, 'CAS report: ' + x.name, e => $('#xrMsg').textContent = 'CAS: ' + e.state);
    const file = requireOutput(r, /\.(html|pdf|xlsx)$/i, 'report'), url = r.url(file);
    $('#xrMsg').textContent = `${x.name}: done in ${((r.entry.ms || 0) / 1000).toFixed(1)} s`;
    $('#xrLinks').innerHTML = `<a href="${url}" target="_blank">Open in a new tab</a> &middot; <a href="${url}?download=1">Download ${esc(file)}</a>`;
    xrFile = url; $('#xrPrint').disabled = false;
    if (/\.xlsx$/i.test(file)) {
      if (!window.XLSX) throw new Error('The Excel reader (vendor\\sheetjs) is missing. Use the links above to download the file.');
      $('#xrView').innerHTML = '<iframe class="rep" sandbox="allow-same-origin allow-modals"></iframe>';
      $('#xrView iframe').srcdoc = await xlHtml(url);
    } else $('#xrView').innerHTML = `<iframe class="rep" src="${url}"></iframe>`;
  } catch (e) {
    xrFile = null; $('#xrPrint').disabled = true; $('#xrMsg').textContent = ''; $('#xrLinks').innerHTML = '';
    $('#xrView').innerHTML = `<div class="note err"><span>${esc(e.message)}</span></div>`;
  } finally { xrBusy = 0; drawXr(); }
}

/* saved reports: the items, settings and column choices, kept in this browser */
const reps = () => store.get('reports', []);
function drawRepSaved(sel) {
  $('#repSaved').innerHTML = '<option value="">(none)</option>' + reps().map((v, i) => `<option value="${i}">${esc(v.name)}</option>`).join('');
  if (sel !== undefined) $('#repSaved').value = sel;
}
function applyRep(v) {
  R.sel = (v.sel || []).filter(s => S.byName[s.field]).map(s => newSel(s.field, s));
  $('#rTitle').value = v.title || ''; $('#rSub').value = v.sub || ''; if (v.out) $('#rOut').value = v.out;
  $('#oTotal').checked = v.total !== 0; $('#oSumm').checked = !!v.summ; $('#oFilter').checked = v.filt !== 0;
  R.cstats = (v.cstats || []).map(c => ({ desc: c.desc || '', expr: c.expr || '', fmt: c.fmt || 'F12.2' })); drawCStats();
  R.statOrder = v.statOrder || [];
  drawStats(); $$('#stats input').forEach(i => { if (v.stats && i.dataset.k in v.stats) i.checked = !!v.stats[i.dataset.k]; });
  drawFieldList(); drawSelected();
}
$('#repSaved').onchange = () => { const v = reps()[+$('#repSaved').value]; if ($('#repSaved').value !== '' && v) applyRep(v); };
$('#repSave').onclick = () => {
  const cur = reps()[+$('#repSaved').value];
  const name = (prompt('Name for this report (items, settings and columns are saved)', cur ? cur.name : $('#rTitle').value) || '').trim(); if (!name) return;
  const l = reps().filter(x => x.name !== name);
  l.push({ name, sel: R.sel.map(s => ({ ...s })), title: $('#rTitle').value, sub: $('#rSub').value, out: $('#rOut').value, total: +$('#oTotal').checked, summ: +$('#oSumm').checked, filt: +$('#oFilter').checked, stats: Object.fromEntries($$('#stats input').map(i => [i.dataset.k, i.checked])), cstats: R.cstats.map(c => ({ ...c })), statOrder: $$('#stats input').map(i => i.dataset.k) });
  l.sort((a, b) => a.name.localeCompare(b.name)); store.set('reports', l);
  drawRepSaved(l.findIndex(x => x.name === name)); toast('Report saved: ' + name);
};
$('#repDel').onclick = () => {
  const i = $('#repSaved').value; if (i === '') return;
  const l = reps(); const [v] = l.splice(+i, 1); store.set('reports', l); drawRepSaved(''); toast('Report deleted: ' + v.name);
};
drawRepSaved('');
