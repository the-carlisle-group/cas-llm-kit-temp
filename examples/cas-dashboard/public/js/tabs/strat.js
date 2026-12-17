'use strict';
/* ---------- strat tables ---------- */
function drawDimSelect() {
  const keep = id => $(id).value, put = (id, v) => { if ([...$(id).options].some(o => o.value === v)) $(id).value = v; };
  const p = { dim: keep('#dim'), dim2: keep('#dim2'), xval: keep('#xval'), cmp: keep('#cmpDim') };
  const opts = S.dims.map(d => `<option value="${d.k}">${esc(d.l)}</option>`).join('');
  $('#dim').innerHTML = opts; $('#cmpDim').innerHTML = opts; $('#dim2').innerHTML = '<option value="">(none)</option>' + opts;
  $('#xval').innerHTML = '<option value="pct">% of balance</option><option value="n">Loans</option><option value="bal">Balance</option>' + WAon().map(m => `<option value="${m.k}">${esc(m.l)}</option>`).join('');
  put('#dim', p.dim); put('#dim2', p.dim2); put('#xval', p.xval); put('#cmpDim', p.cmp);
}
$('#dim').onchange = () => { S.sort = null; S.seg = null; drawStrats(); };
$('#dim2').onchange = () => { S.seg = null; drawStrats(); };
$('#xval').onchange = () => drawStrats();

/* two-dimension strat: a heat-map grid, one pass over the loans */
const newAcc = was => { const g = { n: 0, bal: 0, w: {} }; for (const m of was) g.w[m.k] = { s: 0, b: 0 }; return g; };
function addAcc(g, i, was, C) { const b = C.bal[i] || 0; g.n++; g.bal += b; for (const m of was) { const v = C[m.k][i]; if (m.ok(v)) { g.w[m.k].s += v * b; g.w[m.k].b += b; } } }
const isCross = () => $('#dim2').value && $('#dim2').value !== $('#dim').value;
function crossData() {
  const d1 = dimBy($('#dim').value), d2 = dimBy($('#dim2').value);
  if (!d1 || !d2 || d1 === d2 || !S.D || !S.D.n) return null;
  const { n, C } = S.D, was = WAon(), R1 = new Map(), C1 = new Map(), cells = new Map(), all = newAcc(was);
  const get = (m, k) => { let g = m.get(k); if (!g) { g = newAcc(was); m.set(k, g); } return g; };
  for (let i = 0; i < n; i++) {
    const a = d1.key(i), b = d2.key(i); if (a === null || a === undefined || b === null || b === undefined) continue;
    addAcc(get(R1, a), i, was, C); addAcc(get(C1, b), i, was, C); addAcc(get(cells, a + '\u0001' + b), i, was, C); addAcc(all, i, was, C);
  }
  const order = (m, d, limit) => { let k = [...m.keys()]; if (d.num) k.sort((x, y) => x - y); else { k.sort((x, y) => m.get(y).bal - m.get(x).bal); k = k.slice(0, limit); } return k; };
  const lab = (d, k) => d.label ? d.label(k) : k, vk = $('#xval').value, wm = was.find(m => m.k === vk);
  const val = g => !g ? null : vk === 'pct' ? g.bal / (all.bal || 1) : vk === 'n' ? g.n : vk === 'bal' ? g.bal : waOf(g, vk);
  const fmt = v => v == null ? '' : vk === 'pct' ? fPct(v) : vk === 'n' ? fN(v) : vk === 'bal' ? fMoney(v) : wm ? wm.f(v) : String(v);
  return { d1, d2, all, val, fmt, ck: (a, b) => a + '\u0001' + b, cells,
    rows: order(R1, d1, 60).map(k => ({ k, label: lab(d1, k), acc: R1.get(k) })), cols: order(C1, d2, 12).map(k => ({ k, label: lab(d2, k), acc: C1.get(k) })) };
}
function drawCross() {
  const t = crossData(); if (!t) { $('#stratTable').innerHTML = '<div class="empty">No data loaded.</div>'; return; }
  let lo = Infinity, hi = -Infinity;
  for (const r of t.rows) for (const c of t.cols) { const v = t.val(t.cells.get(t.ck(r.k, c.k))); if (v != null && isFinite(v)) { if (v < lo) lo = v; if (v > hi) hi = v; } }
  const shade = v => v == null || !isFinite(v) || hi <= lo ? '' : ` style="background:color-mix(in srgb, var(--accent) ${(((v - lo) / (hi - lo)) * 55).toFixed(0)}%, transparent)"`;
  const head = `<tr><th>${esc(t.d1.l)} / ${esc(t.d2.l)}</th>${t.cols.map(c => `<th data-b="${esc(c.k)}" title="Drill into ${esc(c.label)}">${esc(c.label)}</th>`).join('')}<th>Total</th></tr>`;
  const body = t.rows.map(r => `<tr><td data-a="${esc(r.k)}" class="rh" title="Drill into ${esc(r.label)}">${esc(r.label)}</td>${t.cols.map(c => { const v = t.val(t.cells.get(t.ck(r.k, c.k))); return `<td class="hm" data-a="${esc(r.k)}" data-b="${esc(c.k)}"${shade(v)}>${esc(t.fmt(v))}</td>`; }).join('')}<td><b>${esc(t.fmt(t.val(r.acc)))}</b></td></tr>`).join('');
  const foot = `<tr class="total"><td>Total</td>${t.cols.map(c => `<td>${esc(t.fmt(t.val(c.acc)))}</td>`).join('')}<td>${esc(t.fmt(t.val(t.all)))}</td></tr>`;
  $('#stratTable').innerHTML = `<div style="overflow:auto"><table class="t xt"><thead>${head}</thead><tbody>${body}${foot}</tbody></table></div>`;
  $('#segPanel').innerHTML = '';
}
function stratExport() {
  if (isCross()) {
    const t = crossData(); if (!t) return null;
    const raw = v => v == null ? '' : v;
    return { name: `strat-${t.d1.k}-by-${t.d2.k}`, head: [`${t.d1.l} / ${t.d2.l}`, ...t.cols.map(c => c.label), 'Total'],
      rows: t.rows.map(r => [r.label, ...t.cols.map(c => raw(t.val(t.cells.get(t.ck(r.k, c.k))))), raw(t.val(r.acc))]) };
  }
  const t = stratData(); if (!t) return null;
  const cols = t.cols.filter(c => c.k !== 'pct');
  return { name: `strat-${t.d.k}`, head: cols.map(c => c.l), rows: t.rows.map(r => cols.map(c => { const v = c.v(r); return v === -Infinity ? '' : v; })) };
}
function stratData() {
  const d = S.dims.find(x => x.k === $('#dim').value);
  if (!d || !S.D || !S.D.n) return null;
  const rows = dimRows(d), tot = rows.reduce((s, g) => s + g.bal, 0) || 1;
  const cols = [{ k: 'label', l: d.l, f: r => esc(r.label), v: r => r.label }, { k: 'n', l: 'Loans', f: r => fN(r.n), v: r => r.n }, { k: 'bal', l: 'Balance', f: r => fFull(r.bal), v: r => r.bal }, { k: 'pct', l: '% balance', f: r => fPct(r.bal / tot) + `<span class="share" style="width:${(r.bal / tot * 80).toFixed(0)}px"></span>`, v: r => r.bal / tot }];
  for (const m of WAon()) cols.push({ k: m.k, l: m.l, f: r => { const w = waOf(r, m.k); return w == null ? '-' : m.f(w); }, v: r => waOf(r, m.k) ?? -Infinity });
  return { rows, cols, tot, all: group(() => 'all')[0], d };
}
function drawStrats() {
  if (isCross()) return drawCross();
  const t = stratData(); if (!t) { $('#stratTable').innerHTML = '<div class="empty">No data loaded.</div>'; return; }
  let rows = t.rows.slice();
  if (S.sort) { const c = t.cols.find(x => x.k === S.sort.k); if (c) rows.sort((a, b) => { const x = c.v(a), y = c.v(b); return (x < y ? -1 : x > y ? 1 : 0) * S.sort.dir; }); }
  const head = t.cols.map(c => `<th data-k="${c.k}">${esc(c.l)}${S.sort && S.sort.k === c.k ? (S.sort.dir > 0 ? ' &uarr;' : ' &darr;') : ''}</th>`).join('');
  const body = rows.map(r => { const da = dattr(t.d, r), on = S.seg && S.seg.d === t.d.k && String(S.seg.j) === String(r.key); return `<tr${da ? ` class="click${on ? ' on' : ''}"${da} title="Click to see this group broken down"` : ''}>${t.cols.map(c => `<td>${c.f(r)}</td>`).join('')}</tr>`; }).join('');
  const all = t.all, tr = { label: 'Total', n: all.n, bal: all.bal, w: all.w };
  const foot = `<tr class="total">${t.cols.map(c => `<td>${c.k === 'pct' ? '100.0%' : c.f(tr)}</td>`).join('')}</tr>`;
  $('#stratTable').innerHTML = `<table class="t"><thead><tr>${head}</tr></thead><tbody>${body}${foot}</tbody></table>`;
  drawSeg();
}

// Frequency breakdown of one strat group across every other dimension (in memory, no CAS call).
function drawSeg() {
  const el = $('#segPanel'), s = S.seg, d = s && dimBy(s.d);
  if (!d || !S.D || !S.D.n) { el.innerHTML = ''; return; }
  const key = d.num ? +s.j : s.j, only = i => d.key(i) === key;
  const seg = group(() => 'all', only)[0];
  if (!seg) { el.innerHTML = ''; return; }
  const poolBal = group(() => 'all')[0].bal || 1, label = d.label ? d.label(key) : key;
  const stats = [['Loans', fN(seg.n)], ['Balance', fFull(seg.bal)], ['% of pool', fPct(seg.bal / poolBal)]];
  for (const m of WAon()) { const w = waOf(seg, m.k); if (w != null) stats.push([m.l, m.f(w)]); }
  const cards = S.dims.filter(x => x.k !== d.k).map(x => {
    let rows = dimRows(x, only); if (!x.num) rows = rows.slice(0, 8);
    if (!rows.length) return '';
    const trs = rows.map(r => `<tr${dattr(x, r) ? ` class="click"${dattr(x, r)} title="Drill into ${esc(label)} and ${esc(r.label)}"` : ''}><td>${esc(r.label)}</td><td>${fN(r.n)}</td><td>${fPct(r.bal / (seg.bal || 1))}</td></tr>`).join('');
    return `<div class="card"><h2>${esc(x.l)}<small>loans / % balance</small></h2><table class="mini">${trs}</table></div>`;
  }).join('');
  el.innerHTML = `<div class="segbar"><span>${esc(d.l)}: <b>${esc(label)}</b></span><button class="btn primary" data-drill="1" title="Filter the pool to this group and list its records in the Data tab">Drill into this group</button><button class="btn" data-close="1">Close</button></div><div class="drill"><div class="card"><h2><span>Group detail: <b>${esc(d.l)} ${esc(label)}</b></span></h2><div class="kpis" style="margin-top:0;margin-bottom:0">${stats.map(([l, v]) => `<div class="kpi"><div class="l">${esc(l)}</div><div class="v" style="font-size:18px">${esc(v)}</div></div>`).join('')}</div></div><div class="grid" style="margin-top:16px">${cards}</div></div>`;
}
$('#segPanel').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { S.seg = null; drawStrats(); return; }
  if (e.target.closest('[data-drill]') && S.seg) {
    const c = dimCond(S.seg.d, S.seg.j); if (!c) { toast('This value cannot be used as a filter.'); return; }
    addFilters([c]); gotoTab('data'); window.scrollTo(0, 0); return;      // the pool reloads with the drill; the Data tab lists those records, from the top
  }
  const r = e.target.closest('[data-d]');
  if (r && S.seg) addFilters([dimCond(S.seg.d, S.seg.j), dimCond(r.dataset.d, r.dataset.j)]);
});
$('#stratTable').addEventListener('click', e => {
  const cell = e.target.closest('[data-a], th[data-b]');
  if (cell && isCross()) { const a = cell.dataset.a, b = cell.dataset.b; addFilters([a !== undefined ? dimCond($('#dim').value, a) : null, b !== undefined ? dimCond($('#dim2').value, b) : null]); return; }
  const row = e.target.closest('tr[data-d]');
  if (row) { S.seg = { d: row.dataset.d, j: row.dataset.j }; drawStrats(); return; }     // no scrolling: the group bar is fixed on screen, the detail is below the table
  const th = e.target.closest('th[data-k]'); if (!th) return;
  S.sort = { k: th.dataset.k, dir: S.sort && S.sort.k === th.dataset.k ? -S.sort.dir : (th.dataset.k === 'label' ? 1 : -1) };
  drawStrats();
});
$('#csvBtn').onclick = () => { const x = stratExport(); if (x) saveText(x.name + '.csv', csvText(x.head, x.rows)); };
$('#copyBtn').onclick = () => { const x = stratExport(); if (x) copyText(tsv(x.head, x.rows), 'Strat table'); };
