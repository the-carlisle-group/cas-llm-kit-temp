'use strict';
/* ---------- report builder ---------- */
const R = { sel: [], ft: 'all', cstats: [], statOrder: [] };
const PRESETS = {
  strats: [['state', { top: 10 }], ['prop'], ['purp'], ['occ'], ['fico', { range: 'custom', custom: '620,660,700,740,780', bound: 'L <= X < U' }], ['ltv', { range: 'custom', custom: '60,70,80,90,95' }], ['rate', { range: 'auto' }], ['bal', { range: 'auto' }], ['term', { range: 'custom', custom: '120,180,240,360' }], ['orig', { range: 'date', dinc: 'Year' }]],
  credit: [['fico', { range: 'custom', custom: '620,660,700,740,780', bound: 'L <= X < U' }], ['ltv', { range: 'custom', custom: '60,70,80,90,95' }], ['dti', { range: 'custom', custom: '20,30,36,43,50' }], ['rate', { range: 'auto' }]],
  geo: [['state', { top: 25 }], ['zip', { top: 25 }], ['prop'], ['occ']]
};
// Range is only for numeric and date fields, Top N only for text fields; presets and stale settings are cleaned to match the field type.
const fieldType = f => (S.byName[f] || {}).type || 'Text';
function newSel(field, o = {}) {
  const t = fieldType(field), s = { field, range: 'none', lower: '', upper: '', inc: '', custom: '', bound: 'L < X <= U', dinc: 'Year', top: 0, topBy: '', topEx: 0, topLbl: 'All other', keep: 0, open: 1, ...o };
  if (t === 'Text') { s.range = 'none'; s.keep = 0; } else s.top = 0;
  if (t === 'Numeric' && s.range === 'date') s.range = 'none';
  if (t === 'Date' && s.range !== 'none') s.range = 'date';
  return s;
}

const shownFields = () => {
  const q = $('#fsearch').value.trim().toLowerCase();
  return S.dict.filter(f => (R.ft === 'all' || f.type === R.ft) && (!q || (f.name + ' ' + (f.description || '')).toLowerCase().includes(q)));
};
function drawFieldList() {
  const chosen = new Set(R.sel.map(s => s.field));
  $('#fieldList').innerHTML = shownFields()
    .map(f => `<tr data-f="${esc(f.name)}" class="${chosen.has(f.name) ? 'on' : ''}"><td><input type="checkbox" ${chosen.has(f.name) ? 'checked' : ''} tabindex="-1"></td><td class="fn"><b>${esc(f.name)}</b></td><td class="fd" title="${esc(f.description || '')}"><small>${esc(f.description || '')}</small></td><td><span class="tag">${esc(f.type)}</span></td><td class="ff"><small>${esc(f.format || '')}</small></td></tr>`).join('');
  $('#selCount').textContent = R.sel.length ? R.sel.length + ' selected' : '';
}
$('#fsearch').oninput = drawFieldList;
$('#fieldList').addEventListener('click', e => {
  const tr = e.target.closest('tr[data-f]'); if (!tr) return;
  const f = tr.dataset.f, i = R.sel.findIndex(s => s.field === f);
  if (i >= 0) R.sel.splice(i, 1); else R.sel.push(newSel(f, S.byName[f] && S.byName[f].type === 'Date' ? { range: 'date' } : {}));
  drawFieldList(); drawSelected();
});

function drawSelected() {
  $('#itemCount').textContent = R.sel.length ? R.sel.length + ' item' + (R.sel.length === 1 ? '' : 's') : '';
  if (!R.sel.length) { $('#selected').innerHTML = '<div class="empty">Choose fields above or use a preset.</div>'; return; }
  $('#selected').innerHTML = R.sel.map((s, i) => {
    const t = (S.byName[s.field] || {}).type || 'Text';
    const kinds = t === 'Numeric' ? ['none', 'auto', 'regular', 'custom'] : t === 'Date' ? ['none', 'date'] : ['none'];
    const inp = (p, l, cls = '', type = 'text') => `<div><label>${l}</label><input type="${type}" class="${cls}" data-p="${p}" value="${esc(s[p])}"></div>`;
    const quick = t === 'Text' ? `<input type="number" class="q" data-p="top" min="0" title="Top N values by size (0 = every value)" placeholder="Top N" value="${esc(s.top)}">` : `<select class="q" data-p="range" title="Range">${kinds.map(k => `<option ${k === s.range ? 'selected' : ''}>${k}</option>`).join('')}</select>`;     // the main setting sits in the header so a collapsed item can still be edited
  let b = '';
    if (s.range === 'regular') b += inp('lower', 'Lower') + inp('upper', 'Upper') + inp('inc', 'Increment');
    if (s.range === 'custom') b += inp('custom', 'Break points (comma separated)', 'wide');
    if (s.range === 'regular' || s.range === 'custom') b += `<div><label>Bounds</label><select data-p="bound">${['L < X <= U', 'L <= X < U'].map(k => `<option ${k === s.bound ? 'selected' : ''}>${k}</option>`).join('')}</select></div>`;
    if (s.range === 'date') b += `<div><label>Group by</label><select data-p="dinc">${['Day', 'Week', 'Month', 'Quarter', 'Semi Annual', 'Year'].map(k => `<option ${k === s.dinc ? 'selected' : ''}>${k}</option>`).join('')}</select></div>`;
    if (t === 'Text') {
      const by = s.topBy || M.bal || '', numF = S.dict.filter(f => f.type === 'Numeric');     // CAS ranks the values by a numeric field
      
      b += `<div><label>By (numeric field)</label><select data-p="topBy"><option value=""></option>${numF.map(f => `<option value="${esc(f.name)}" ${f.name === by ? 'selected' : ''}>${esc(f.name)}${f.title ? ' - ' + esc(f.title) : ''}</option>`).join('')}</select></div>`;
      b += `<div><label>&nbsp;</label><label><input type="checkbox" data-p="topEx" ${s.topEx ? 'checked' : ''}> Exclude other</label></div>` + inp('topLbl', 'Other label');
    }
    if (s.range !== 'none') b += `<div><label>&nbsp;</label><label><input type="checkbox" data-p="keep" ${s.keep ? 'checked' : ''}> Show empty ranges</label></div>`;
    return `<div class="sel${s.open ? '' : ' shut'}" data-i="${i}"><div class="sel-h"><span class="grab" title="Drag to reorder">&#8942;&#8942;</span><span class="car">&#9662;</span><span class="num">${i + 1}</span><b>${esc(s.field)}</b><span class="tag">${esc(t)}</span>${quick}<span class="sel-sum">${esc(itemSummary(s))}</span><span class="sp"></span><button data-act="up" title="Move up">&uarr;</button><button data-act="down" title="Move down">&darr;</button><button data-act="dup" title="Duplicate this item (for example with another range)">+</button><button data-act="del" title="Remove">&times;</button></div><div class="sel-b">${b}</div></div>`;
  }).join('');
}
// One line that says what the item does, shown in the header so a collapsed item still reads.
function itemSummary(s) {
  if (fieldType(s.field) === 'Text') return +s.top > 0 ? 'Top ' + (+s.top) + ' by ' + (s.topBy || M.bal || '?') + (+s.topEx ? ', no other' : '') : 'Every value';
  if (s.range === 'auto') return 'Auto range';
  if (s.range === 'regular') return `${s.lower} to ${s.upper} by ${s.inc}`;
  if (s.range === 'custom') return 'Breaks ' + s.custom;
  if (s.range === 'date') return 'By ' + String(s.dinc).toLowerCase();
  return 'No range';
}
$('#selected').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]');
  if (!b) {
    if (e.target.closest('select, input')) return;
    const h = e.target.closest('.sel-h'); if (!h) return;
    const s = R.sel[+h.parentNode.dataset.i]; if (!s) return;
    s.open = s.open ? 0 : 1; h.parentNode.classList.toggle('shut', !s.open); return;
  }
  const i = +b.closest('.sel').dataset.i, a = b.dataset.act;
  if (a === 'del') R.sel.splice(i, 1);
  else if (a === 'dup') R.sel.splice(i + 1, 0, { ...R.sel[i], open: 1 });
  else { const j = a === 'up' ? i - 1 : i + 1; if (j >= 0 && j < R.sel.length) [R.sel[i], R.sel[j]] = [R.sel[j], R.sel[i]]; }
  drawFieldList(); drawSelected();
});
$('#selOpen').onclick = () => { R.sel.forEach(s => s.open = 1); drawSelected(); };
$('#selShut').onclick = () => { R.sel.forEach(s => s.open = 0); drawSelected(); };
// SortableJS (vendor\sortable) drags the items by their handle; the container is created once and keeps its identity.
if (window.Sortable) Sortable.create($('#selected'), {
  animation: 150, handle: '.sel-h', filter: 'button, select, input', preventOnFilter: false, draggable: '.sel', ghostClass: 'dragging',
  onStart: () => $('#selected').classList.add('drag'),     // the whole header is the handle; bodies fold away while dragging so long lists are easy to reorder
  onEnd: ev => { $('#selected').classList.remove('drag'); if (ev.oldIndex === ev.newIndex) return; R.sel.splice(ev.newIndex, 0, R.sel.splice(ev.oldIndex, 1)[0]); drawSelected(); }
});
$('#ftype').addEventListener('click', e => {
  const b = e.target.closest('button[data-t]'); if (!b) return;
  R.ft = b.dataset.t; $$('#ftype button').forEach(x => x.classList.toggle('on', x === b)); drawFieldList();
});
$('#fAddAll').onclick = () => {
  const have = new Set(R.sel.map(s => s.field));
  shownFields().filter(f => !have.has(f.name)).forEach(f => R.sel.push(newSel(f.name, f.type === 'Date' ? { range: 'date', open: 0 } : { open: 0 })));
  drawFieldList(); drawSelected();
};
$('#selected').addEventListener('input', e => {
  const el = e.target.closest('[data-p]'); if (!el) return;
  const s = R.sel[+el.closest('.sel').dataset.i];
  s[el.dataset.p] = el.type === 'checkbox' ? (el.checked ? 1 : 0) : el.value;
  const sum = el.closest('.sel').querySelector('.sel-sum'); if (sum) sum.textContent = itemSummary(s);
});
$('#selected').addEventListener('change', e => { if (e.target.dataset.p === 'range') drawSelected(); });

document.addEventListener('click', e => {
  const b = e.target.closest('[data-preset]'); if (!b) return;
  R.sel = PRESETS[b.dataset.preset].filter(([role]) => M[role]).map(([role, o]) => newSel(M[role], role === 'term' && S.termYears && o ? { ...o, custom: '10,15,20,30' } : o));
  if (!R.sel.length) notice('The preset needs mapped fields (Field mapping).', 'warn');
  if (R.sel.length > 3) R.sel.forEach(s => s.open = 0);     // a long preset starts collapsed so the list stays readable
  drawFieldList(); drawSelected();
});
$('#repClear').onclick = () => { R.sel = []; drawFieldList(); drawSelected(); repReset(); };

const STATS = [
  { k: 'cnt',  l: 'Loan count',      on: 1, d: 'Loan/Count',      f: 'CI12',    e: () => `count ${M.id || M.bal}` },
  { k: 'bal',  l: 'Current balance', on: 1, d: 'Current/Balance', f: 'CF16.2',  e: () => M.bal && `total ${M.bal}` },
  { k: 'pbal', l: '% of balance',     on: 1, d: '%/Balance',       f: 'Q<%>F7.2', e: () => M.bal && `percent ${M.bal}` },       // column percent (additive: the column adds up to 100)
  { k: 'pcnt', l: '% of loans',       on: 0, d: '%/Loans',         f: 'Q<%>F7.2', e: () => M.bal && `percentbycount ${M.bal}` },
  { k: 'rate', l: 'WA rate',         on: 1, d: 'WA/Rate',         f: 'F7.3',    e: () => M.rate && M.bal && `wa ${M.rate} ${M.bal}` },
  { k: 'fico', l: 'WA FICO',         on: 1, d: 'WA/FICO',         f: 'F7.1',    e: () => M.fico && M.bal && `wa ${M.fico} ${M.bal}` },
  { k: 'ltv',  l: 'WA LTV',          on: 1, d: 'WA/LTV',          f: 'F7.2',    e: () => M.ltv && M.bal && `wa ${M.ltv} ${M.bal}` },
  { k: 'dti',  l: 'WA DTI',          on: 0, d: 'WA/DTI',          f: 'F7.1',    e: () => M.dti && M.bal && `wa ${M.dti} ${M.bal}` },
  { k: 'age',  l: 'WA age',          on: 0, d: 'WA/Age',          f: 'F7.1',    e: () => M.age && M.bal && `wa ${M.age} ${M.bal}` }
];
const ordOf = s => { const i = R.statOrder.indexOf(s.k); return i < 0 ? 1000 + STATS.indexOf(s) : i; };     // dragged order first, new stats after
function drawStats() {
  const was = {}; $$('#stats input').forEach(i => was[i.dataset.k] = i.checked);
  $('#stats').innerHTML = STATS.filter(s => s.e()).sort((a, b) => ordOf(a) - ordOf(b)).map(s => `<label class="tog"><span class="grab" title="Drag to reorder">&#8942;&#8942;</span><input type="checkbox" data-k="${s.k}" ${(s.k in was ? was[s.k] : s.on) ? 'checked' : ''}><span><b>${esc(s.l)}</b><small>${esc(s.d.replace('/', ' '))}</small></span></label>`).join('');
}

// Custom column stats: a heading, a CAS expression and a format; they are added after the ticked columns in every item.
function drawCStats() {
  (ED.cs || []).forEach(e => e.dispose()); ED.cs = [];
  const useMon = !!(window.monaco && ED.expr);     // the same CAS editor (colours, completion, hover help) once Monaco has loaded; a plain box until then
  $('#cstats').innerHTML = R.cstats.map((c, i) => `<div class="cs" data-i="${i}"><span class="grab" title="Drag to reorder">&#8942;&#8942;</span><input type="text" data-c="desc" placeholder="Heading" value="${esc(c.desc)}">${useMon ? '<div class="mon cs-mon"></div>' : `<input type="text" data-c="expr" placeholder="CAS expression, e.g. total ${esc(M.bal || 'BALANCE')}" value="${esc(c.expr)}">`}<input type="text" data-c="fmt" placeholder="Format" title="Column format, for example F12.2 or CF16.2" value="${esc(c.fmt)}"><button class="chip" data-cdel="1" title="Remove this column">&times;</button></div>`).join('') + '<button class="chip" data-cadd="1">+ Add custom column</button>';
  if (useMon) $$('#cstats .cs').forEach(row => {
    const c = R.cstats[+row.dataset.i], ed = mkEditor(row.querySelector('.cs-mon'), { value: c.expr, id: 'custom column expression' }, 34, 120, runReport);
    ed.onDidChangeModelContent(() => { c.expr = ed.getValue(); });
    ED.cs.push(ed);
  });
}
$('#cstats').addEventListener('input', e => { const el = e.target.closest('[data-c]'); if (el) R.cstats[+el.closest('.cs').dataset.i][el.dataset.c] = el.value; });
$('#cstats').addEventListener('click', e => {
  if (e.target.closest('[data-cadd]')) { R.cstats.push({ desc: '', expr: '', fmt: 'F12.2' }); drawCStats(); const r = $$('#cstats .cs'); if (r.length) r[r.length - 1].querySelector('input').focus(); }
  const d = e.target.closest('[data-cdel]'); if (d) { R.cstats.splice(+d.closest('.cs').dataset.i, 1); drawCStats(); }
});
drawCStats();

// Drag to order the report columns (SortableJS). The ticked tiles become columns in this order; custom columns follow them and are ordered among themselves.
if (window.Sortable) {
  Sortable.create($('#stats'), { animation: 150, handle: '.grab', draggable: '.tog', ghostClass: 'dragging', onEnd: () => { R.statOrder = $$('#stats input').map(i => i.dataset.k); } });
  Sortable.create($('#cstats'), { animation: 150, handle: '.grab', draggable: '.cs', ghostClass: 'dragging', onEnd: ev => { if (ev.oldIndex === ev.newIndex) return; R.cstats.splice(ev.newIndex, 0, R.cstats.splice(ev.oldIndex, 1)[0]); drawCStats(); } });
}

function buildReport() {
  if (!R.sel.length) throw new Error('Choose at least one field.');
  const num = (v, what) => { const x = Number(v); if (String(v).trim() === '' || !isFinite(x)) throw new Error(what + ' must be a number.'); return x; };
  const fields = R.sel.map(s => {
    const o = { field: s.field }, t = fieldType(s.field);
    if (t === 'Text') s = { ...s, range: 'none' }; else s = { ...s, top: 0 };
    if (s.range === 'auto') o.range = 'auto';
    else if (s.range === 'regular') {
      const inc = num(s.inc, `${s.field} increment`);
      if (inc <= 0) throw new Error(`${s.field} increment must be above zero.`);
      o.range = { type: 'regular', lower: num(s.lower, `${s.field} lower`), upper: num(s.upper, `${s.field} upper`), increment: inc, bound: s.bound };
    } else if (s.range === 'custom') {
      const pts = String(s.custom).split(/[\s,;]+/).filter(Boolean).map(Number);
      if (!pts.length || pts.some(x => !isFinite(x))) throw new Error(`${s.field} needs numeric break points.`);
      o.range = { type: 'custom', custom: pts, bound: s.bound };
    } else if (s.range === 'date') o.range = { type: 'date', dateIncrement: s.dinc };
    const by = s.topBy || M.bal;
    if (+s.top > 0) { if (!by) throw new Error(`${s.field}: choose the numeric field for Top N.`); o.top = { basedOn: by, count: +s.top, excludeOther: +s.topEx ? 1 : 0, otherLabel: s.topLbl || 'All other' }; }
    if (s.keep) o.keepEmptyRows = 1;
    return o;
  });
  const checked = new Set($$('#stats input:checked').map(i => i.dataset.k));
  const columnStats = $$('#stats input:checked').map(i => STATS.find(s => s.k === i.dataset.k)).filter(s => s && s.e()).map(s => ({ desc: s.d, expression: s.e(), format: s.f, align: 'Right' }));
  R.cstats.filter(c => c.expr.trim()).forEach(c => columnStats.push({ desc: c.desc.trim() || c.expr.trim(), expression: c.expr.trim(), format: c.fmt.trim() || 'F12.2', align: 'Right' }));
  if (!columnStats.length) throw new Error('Choose at least one column.');
  const itemDefaults = { totalRow: $('#oTotal').checked ? 'Total:' : 0, autoSummary: $('#oSumm').checked ? 1 : 0 };
  const lines = filterLines();
  if ($('#oFilter').checked && lines.length) itemDefaults.selection = lines.length === 1 ? lines[0] : lines.map(l => `(${l})`).join(' and ');
  const req = { type: 'CAS Report', name: $('#rTitle').value.trim() || 'CAS Report', output: $('#rOut').value, emptyItemsText: 'No records in this group.', columnStats, itemDefaults, fields };
  if ($('#rSub').value.trim()) req.subTitle = $('#rSub').value.trim();
  return req;
}
$('#copyJson').onclick = async () => {
  try { const t = JSON.stringify({ kind: 'define', ...buildReport() }, null, 2); await navigator.clipboard.writeText(t); $('#repMsg').textContent = 'Job JSON copied.'; }
  catch (e) { $('#repMsg').textContent = e.message; }
};
let repSig = '', repRunSig = null, repTimer = 0, repBusy = 0, repFile = null;
// A signature of everything that changes the report; the watcher compares it with the last run to show "Out of date" and to drive auto-run.
const repState = () => JSON.stringify([R.sel.map(({ open, ...r }) => r), $('#rTitle').value, $('#rSub').value, $('#rOut').value, $$('#stats input').map(i => i.dataset.k + i.checked), R.cstats, $('#oTotal').checked, $('#oSumm').checked, $('#oFilter').checked, $('#oFilter').checked ? filterLines() : []]);
const REP_EMPTY = '<div class="empty">Choose fields, then run the report. It appears here.</div>';
function repReset() {
  repRunSig = null; repFile = null; clearTimeout(repTimer);
  $('#repLinks').innerHTML = ''; $('#repMsg').textContent = ''; $('#repPrint').disabled = true;
  $('#repOut').className = 'rb-out'; $('#repOut').innerHTML = REP_EMPTY;
}
function repWatch() {
  if (!$('#tab-report').classList.contains('on')) return;
  const sig = repState();
  if (sig !== repSig) {
    repSig = sig; clearTimeout(repTimer);
    if (R.sel.length && $('#repAuto').checked && $('#rOut').value !== 'EXCEL') repTimer = setTimeout(() => { if (!repBusy && repState() !== repRunSig) runReport(); }, 1500);
  }
  const stale = repRunSig !== null && sig !== repRunSig;
  $('#repState').textContent = repBusy ? 'Running...' : repRunSig === null ? '' : stale ? 'Out of date' : 'Up to date';
  $('#repState').classList.toggle('stale', stale && !repBusy);
  $('#repOut').classList.toggle('stale', stale);
}
setInterval(repWatch, 600);
$('#repAuto').checked = store.get('repAuto', true);
$('#repAuto').onchange = () => { store.set('repAuto', $('#repAuto').checked); repSig = ''; };
$('#tab-report').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runReport(); } });
$('#runRep').onclick = () => runReport();
$('#repPrint').onclick = () => {
  const fr = $('#repOut iframe');
  if (fr && fr.contentWindow) { fr.contentWindow.focus(); fr.contentWindow.print(); }
  else if (repFile) window.open(repFile, '_blank');     // a PDF opens in the browser viewer, which has its own print button
};
// Excel preview: SheetJS (vendor\sheetjs, Apache-2.0) reads the .xlsx in the browser; the sheets are shown as plain tables in a frame, so Print works the same as for HTML.
async function xlHtml(url) {
  const r = await fetch(url); if (!r.ok) throw new Error('Could not read the Excel file (' + r.status + ').');
  const wb = XLSX.read(await r.arrayBuffer(), { type: 'array' });
  const css = 'body{font:12px "Segoe UI",Arial,sans-serif;margin:8px;color:#1f2328}h3{margin:14px 0 6px;font-size:12px}table{border-collapse:collapse}td,th{border:1px solid #c6ccd2;padding:2px 8px;white-space:nowrap}';
  return '<!doctype html><meta charset="utf-8"><style>' + css + '</style>' + wb.SheetNames.map(n => (wb.SheetNames.length > 1 ? `<h3>${esc(n)}</h3>` : '') + XLSX.utils.sheet_to_html(wb.Sheets[n], { header: '', footer: '' })).join('');
}
async function runReport() {
  if (repBusy) return;
  clearTimeout(repTimer);
  let req; try { req = buildReport(); } catch (e) { $('#repMsg').textContent = e.message; return; }
  repBusy = 1; repRunSig = repState(); repSig = repRunSig;
  const btn = $('#runRep'); btn.disabled = true; $('#repMsg').textContent = 'Sending to CAS...';
  const old = $('#repOut iframe');
  if (!old) { $('#repOut').className = 'rb-out'; $('#repOut').innerHTML = '<div class="skeleton"></div>'; }
  try {
    const r = await runJob('define', 'rep', req, 'Report: ' + req.name, e => $('#repMsg').textContent = 'CAS: ' + e.state);
    const file = requireOutput(r, /\.(html|pdf|xlsx)$/i, 'report'), url = r.url(file);
    $('#repMsg').textContent = `Done in ${((r.entry.ms || 0) / 1000).toFixed(1)} s`;
    $('#repLinks').innerHTML = `<a href="${url}" target="_blank">Open in a new tab</a> &middot; <a href="${url}?download=1">Download ${esc(file)}</a>`;
    repFile = url; $('#repPrint').disabled = false;
    if (/\.xlsx$/i.test(file)) {
      if (!window.XLSX) throw new Error('The Excel reader (vendor\\sheetjs) is missing. Use the links above to download the file.');
      const doc = await xlHtml(url);
      $('#repOut').innerHTML = '<iframe class="rep" sandbox="allow-same-origin allow-modals"></iframe>';
      $('#repOut iframe').srcdoc = doc;
    } else {
      const fr = $('#repOut iframe');     // HTML and PDF both show in a frame; the browser has its own PDF viewer
      if (fr && !fr.hasAttribute('sandbox')) { fr.removeAttribute('srcdoc'); fr.src = url; } else $('#repOut').innerHTML = `<iframe class="rep" src="${url}"></iframe>`;
    }
  } catch (e) {
    repFile = null; $('#repPrint').disabled = true; $('#repMsg').textContent = ''; $('#repLinks').innerHTML = '';
    $('#repOut').innerHTML = `<div class="note err"><span>${esc(e.message)}</span></div>`;
  } finally {
    repBusy = 0; btn.disabled = false; repSig = '';     // forces the watcher to look again; a change made during the run starts the auto-run timer
  }
}
