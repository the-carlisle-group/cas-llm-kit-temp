'use strict';
/* ---------- expressions ---------- */
function drawExprChips() {
  const l = [];
  if (M.id) l.push(`count ${M.id}`);
  if (M.bal) l.push(`total ${M.bal}`, `avg ${M.bal}`, `high ${M.bal}`, `low ${M.bal}`);
  if (M.rate && M.bal) l.push(`wa ${M.rate} ${M.bal}`);
  if (M.fico && M.bal) l.push(`wa ${M.fico} ${M.bal}`);
  if (M.bal && M.state) l.push(`total ${M.bal} (${M.state} in 'VA')`);
  $('#exprChips').innerHTML = l.map(x => `<button class="chip" data-x="${esc(x)}">${esc(x)}</button>`).join('');
}
$('#exprChips').addEventListener('click', e => { const c = e.target.closest('[data-x]'); if (c) { setExpr(c.dataset.x); runExpr(); } });
$('#runExpr').onclick = runExpr;
$('#expr').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) runExpr(); });
const exprHist = store.get('exprHist', []);      // newest first, kept in this browser
let exprFav = store.get('exprFav', []);
function updExprScope() {
  const n = filterLines().length, use = $('#exprUseFilter').checked;
  $('#exprScope').textContent = use && n ? `runs over the pool filter (${n} condition${n === 1 ? '' : 's'})` : 'runs over the whole file';
}
$('#exprUseFilter').onchange = updExprScope;
function drawExprFav() {
  $('#exprFav').innerHTML = exprFav.map((x, i) => `<span class="chip fav"><span data-fx="${i}" title="Run: ${esc(x)}">${esc(x.length > 48 ? x.slice(0, 48) + '...' : x)}</span><button class="rm" data-fr="${i}" title="Remove from favourites">&times;</button></span>`).join('');
}
$('#exprFav').addEventListener('click', e => {
  const r = e.target.closest('[data-fr]'); if (r) { exprFav.splice(+r.dataset.fr, 1); store.set('exprFav', exprFav); drawExprFav(); drawExprOut(); return; }
  const f = e.target.closest('[data-fx]'); if (f) { setExpr(exprFav[+f.dataset.fx]); runExpr(); }
});
const valText = v => typeof v === 'string' ? v : JSON.stringify(v, null, 2);
function drawExprOut() {
  $('#exprOut').innerHTML = exprHist.slice(0, 10).map((h, i) => {
    const fav = exprFav.includes(h.expression);
    const meta = h.ok ? `<span class="badge ok">${esc(h.type)} ${esc(h.shape)}</span> <small>${h.ms} ms${h.records != null ? ', ' + fN(h.records) + ' records' : ''}${h.scoped ? ', pool filter' : ', whole file'}</small>` : '<span class="badge error">error</span>';
    return `<div class="xr"><div class="xh"><b>${esc(h.expression)}</b> ${meta}<span class="sp"></span><button class="chip" data-xr="edit" data-i="${i}">Edit</button><button class="chip" data-xr="copy" data-i="${i}">Copy result</button><button class="chip" data-xr="fav" data-i="${i}">${fav ? 'Unfavourite' : 'Favourite'}</button></div>${h.warn ? `<div class="note warn"><span>${esc(h.warn)}</span></div>` : ''}<pre>${esc(h.ok ? valText(h.value) : h.error)}</pre></div>`;
  }).join('');
}
$('#exprOut').addEventListener('click', e => {
  const b = e.target.closest('[data-xr]'); if (!b) return;
  const h = exprHist[+b.dataset.i]; if (!h) return;
  if (b.dataset.xr === 'edit') { setExpr(h.expression); if (ED.expr) ED.expr.focus(); }
  else if (b.dataset.xr === 'copy') copyText(h.ok ? valText(h.value) : h.error, 'Result');
  else { const i = exprFav.indexOf(h.expression); if (i >= 0) exprFav.splice(i, 1); else exprFav.unshift(h.expression); store.set('exprFav', exprFav); drawExprFav(); drawExprOut(); }
});
async function runExpr() {
  const expression = getExpr().trim(); if (!expression) return;
  const sel = $('#exprUseFilter').checked ? filterLines() : [];
  $('#runExpr').disabled = true;
  const item = { expression, scoped: sel.length };
  try {
    const body = { expression }; if (sel.length) body.select = sel;
    const r = await runJob('expression', 'expr', body, 'Expression' + (sel.length ? ' (filtered)' : ''), e => $('#exprOut').innerHTML = `<div class="hint">CAS: ${esc(e.state)}</div>`);
    item.ok = 1; item.value = r.result.value; item.type = r.result.type; item.shape = r.result.shape; item.ms = r.entry.ms; item.records = r.result.records;
    if (sel.length && r.result.records === undefined) item.warn = 'The listener did not report a record count, so it probably ran over the whole file. Reload the Automation Listener functions to use the pool filter.';
    if (valText(item.value).length > 20000) item.value = valText(item.value).slice(0, 20000) + '\n... (shortened)';
  } catch (e) { item.ok = 0; item.error = e.message; }
  exprHist.unshift(item); if (exprHist.length > 30) exprHist.pop();
  try { store.set('exprHist', exprHist); } catch { /* storage full */ }
  drawExprOut();
  $('#runExpr').disabled = false;
}
