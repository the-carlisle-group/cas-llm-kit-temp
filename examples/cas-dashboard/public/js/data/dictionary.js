'use strict';
/* ---------- dictionary, mapping, data ---------- */
async function loadDictionary() {
  const r = await runJob('dictionary', 'dict', { detail: ['name', 'type', 'description', 'format', 'title'] }, 'Read the data dictionary');
  S.dict = Array.isArray(r.result.value) ? r.result.value : [];
  S.byName = Object.fromEntries(S.dict.map(f => [f.name, f]));
}
function detectMapping() {
  for (const r of ROLES) {
    if (M[r.k] && S.byName[M[r.k]]) continue;
    M[r.k] = (r.names.find(n => S.byName[n])) || '';
  }
  store.set('map', M);
}
function drawMapping() {
  const opts = S.dict.map(f => `<option value="${esc(f.name)}">${esc(f.name)}${f.description ? ' - ' + esc(f.description) : ''}</option>`).join('');
  $('#mapgrid').innerHTML = ROLES.map(r => `<div><label>${esc(r.l)}</label><select data-role="${r.k}"><option value="">(none)</option>${opts}</select></div>`).join('');
  $$('#mapgrid select').forEach(s => s.value = M[s.dataset.role] || '');
}
$('#mapgrid').addEventListener('change', e => {
  const s = e.target.closest('select[data-role]'); if (!s) return;
  M[s.dataset.role] = s.value; store.set('map', M);
  drawStats(); drawExprChips(); loadData();
});

const getFilter = () => ED.filter ? ED.filter.getValue() : $('#filter').value;
const setFilter = v => { if (ED.filter) ED.filter.setValue(v); else $('#filter').value = v; };
const getExpr = () => ED.expr ? ED.expr.getValue() : $('#expr').value;
const setExpr = v => { if (ED.expr) ED.expr.setValue(v); else $('#expr').value = v; };
const filterLines = () => getFilter().split('\n').map(x => x.trim()).filter(Boolean);

/* drill-down: every drill is one more CAS selection line, so the whole pool is re-read from CAS */
function drawCrumbs() {
  const l = filterLines();
  $('#crumbs').innerHTML = l.length ? '<span class="lbl">Drill</span>' + l.map((c, i) => `<span class="crumb">${esc(c)}<button data-i="${i}" title="Remove this drill">&times;</button></span>`).join('') + '<button class="reset" data-reset="1">Reset all</button>' : '';
}
$('#crumbs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.reset) setFilter(''); else { const l = filterLines(); l.splice(+b.dataset.i, 1); setFilter(l.join('\n')); }
  loadData();
});
function addFilters(conds) {
  const l = filterLines();
  for (const c of conds) if (c && !l.includes(c)) l.push(c);
  setFilter(l.join('\n')); loadData();
}
const dimBy = k => S.dims.find(d => d.k === k);
const dimCond = (k, j) => { const d = dimBy(k); return d && d.cond ? d.cond(d.num ? +j : j) : null; };
// attributes that make a chart element or table row drillable
const dattr = (d, g) => !g.other && g.key !== undefined && d.cond && d.cond(g.key) ? ` data-d="${d.k}" data-j="${esc(g.key)}"` : '';

// Reads the pool from CAS (one data job) and returns it as column arrays; the page and the compare tab both use this.
const poolFields = () => [...new Set(ROLES.map(r => M[r.k]).filter(Boolean))];
function requireOutput(job, pattern, label) {
  const name = job.files.find(f => pattern.test(f));
  if (!name) throw new Error(`CAS returned no ${label} file for this job.`);
  return name;
}
async function fetchPool(select, limit, label, onUpdate) {
  const body = { fields: poolFields(), select }; if (limit) body.limit = limit;   // select is always sent, an empty list means every row
  const r = await runJob('data', 'data', body, label, onUpdate);
  const name = requireOutput(r, /\.csv$/i, 'CSV');
  const text = await (await fetch(r.url(name))).text();
  return buildD(parseCsv(text), limit, select);
}
async function loadData() {
  if (!M.bal) { notice('Map a current balance field (Field mapping) to see the overview.', 'warn'); return; }
  const select = filterLines(), limit = Math.max(0, parseInt($('#limit').value, 10) || 0);
  store.set('filter', getFilter()); store.set('limit2', limit); drawCrumbs(); updExprScope();
  notice('');
  $('#kpis').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
  $('#apply').disabled = true;
  try {
    const D = await fetchPool(select, limit, 'Pool data' + (select.length ? ' (filtered)' : ''), e => notice('Waiting for CAS: ' + e.state, 'info'));
    notice('');
    ingest(D);
  } catch (e) {
    S.D = null; $('#kpis').innerHTML = ''; $('#charts').innerHTML = ''; disposeCharts();
    notice('Could not load the pool: ' + e.message, 'err');
  } finally { $('#apply').disabled = false; }
}

function buildD(rows, limit, select) {
  const head = rows.shift() || [];
  const n = rows.length, C = {};
  for (const r of ROLES) {
    const f = M[r.k]; if (!f) continue;
    const ix = head.indexOf(f); if (ix < 0) continue;
    if (r.num) {
      const a = new Float64Array(n);
      for (let i = 0; i < n; i++) a[i] = parseFloat(String(rows[i][ix]).replace(/,/g, ''));
      C[r.k] = a;
    } else C[r.k] = rows.map(x => String(x[ix] ?? '').trim());
  }
  let rateScale = 1;   // 100 when the file holds decimal rates (0.0725) that are shown as percent
  if (C.rate) { let mx = 0; for (const v of C.rate) if (v > mx) mx = v; if (mx > 0 && mx < 1) { for (let i = 0; i < n; i++) C.rate[i] *= 100; rateScale = 100; } }
  return { n, C, limit, select, hit: limit > 0 && n >= limit, rateScale };
}
function ingest(D) {
  S.D = D; S.seg = null; S.G = null; const n = D.n;
  if (!n) { notice('No loans match the filter.', 'warn'); }
  else if (D.hit) notice(`Only the first ${fN(n)} loans were loaded (Max loans). Totals cover those loans only; set Max loans to 0 for the whole pool.`, 'warn');
  buildDims(); drawOverview(); drawDimSelect(); drawStrats(); drawGrid();
}
// run fn with another pool temporarily as the current one (dimensions are bound to the pool they were built from)
function withD(D, fn) {
  const sd = S.D, dims = S.dims; S.D = D; buildDims();
  try { return fn(); } finally { S.D = sd; S.dims = dims; }
}
