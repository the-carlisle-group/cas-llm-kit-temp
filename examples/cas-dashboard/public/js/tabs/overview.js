'use strict';
/* ---------- overview ---------- */
const valOf = g => S.metric === 'bal' ? g.bal : g.n;
const fVal = v => S.metric === 'bal' ? fMoney(v) : fN(v);
const colors = i => PAL[i % PAL.length];

function drawOverview() {
  const { n, C } = S.D;
  EC.opts = [];
  if (!n) { disposeCharts(); $('#kpis').innerHTML = '<div class="empty" style="grid-column:1/-1">No loans to show.</div>'; $('#charts').innerHTML = ''; return; }
  let bal = 0, mx = 0; for (let i = 0; i < n; i++) { const b = C.bal[i] || 0; bal += b; if (b > mx) mx = b; }
  const fileN = S.status && S.status.status && S.status.status.records > 0 ? S.status.status.records : 0;
  const loanSub = S.D.hit ? `capped by Max loans` + (fileN ? `; file has ${fN(fileN)}` : '') : (S.D.select.length ? (fileN ? `of ${fN(fileN)} in the file (filtered)` : 'filtered') : (fileN && fileN !== n ? `file reports ${fN(fileN)}` : 'all loans in the file'));
  const k = [
    { l: 'Loans', v: fN(n), s: loanSub },
    { l: 'Current balance', v: fMoney(bal), s: fFull(bal) },
    { l: 'Average balance', v: fMoney(bal / n), s: 'largest ' + fMoney(mx) }
  ];
  const all = group(() => 'all')[0];
  for (const m of WAon()) {
    const w = waOf(all, m.k); let lo = Infinity, hi = -Infinity;
    for (const v of C[m.k]) if (m.ok(v)) { if (v < lo) lo = v; if (v > hi) hi = v; }
    k.push({ l: m.l, v: w == null ? '-' : m.f(w), s: isFinite(lo) ? `range ${m.f(lo)} to ${m.f(hi)}` : '' });
  }
  $('#kpis').innerHTML = k.map(x => `<div class="kpi"><div class="l">${esc(x.l)}</div><div class="v">${esc(x.v)}</div><div class="s">${esc(x.s || '')}</div></div>`).join('');

  const by = key => S.dims.find(d => d.k === key);
  const specs = tileSpecs().filter(s => by(s.id));
  const pos = id => { const i = L.order.indexOf(id); return i < 0 ? 1e6 + specs.findIndex(s => s.id === id) : i; };
  specs.sort((a, b) => pos(a.id) - pos(b.id));
  const cards = specs.filter(s => !L.hidden.includes(s.id)).map(s => chartCard(by(s.id), s.t, s.kind, s.top).replace('<div class="card"', `<div class="card${L.wide.includes(s.id) ? ' wide' : ''}" data-tile="${s.id}"`));
  fillTileMenu(specs);
  $('#charts').innerHTML = cards.join('') || '<div class="empty">Map some fields (Field mapping) to see charts, or add a tile back from the list above.</div>';
  mountCharts();
}
