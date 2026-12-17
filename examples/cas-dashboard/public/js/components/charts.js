'use strict';
/* ---------- charts: ECharts (Apache-2.0, vendor\echarts) with the plain CSS charts as a fallback ---------- */
const EC = { inst: [], opts: [] };
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function disposeCharts() { EC.inst.forEach(c => c.dispose()); EC.inst = []; }
function mountCharts() {
  disposeCharts();
  if (!window.echarts) return;
  $$('#charts .ec').forEach(el => {
    const spec = EC.opts[+el.dataset.i]; if (!spec) return;
    const c = echarts.init(el); c.setOption(spec.option); EC.inst.push(c);
    c.on('click', p => {
      const g = spec.rows[p.dataIndex];
      const cond = g && !g.other && g.key !== undefined && spec.d.cond ? spec.d.cond(g.key) : null;
      if (cond) addFilters([cond]);
    });
  });
}
window.addEventListener('resize', () => EC.inst.forEach(c => c.resize()));
function ecOption(kind, rows, tot) {
  const ink = cssv('--ink'), mute = cssv('--mute'), bar = cssv('--bar'), accent = cssv('--accent');
  const labels = rows.map(g => g.label), vals = rows.map(valOf), fmt = v => `${fVal(v)} (${fPct(v / tot)})`;
  const tip = { trigger: 'item', backgroundColor: cssv('--panel'), borderColor: cssv('--line'), textStyle: { color: ink, fontSize: 12 }, confine: true, formatter: p => `${esc(p.name)}<br>${fmt(p.value)}` };
  const base = { animationDuration: 300, textStyle: { fontFamily: 'Segoe UI, Calibri, sans-serif' }, tooltip: tip };
  if (kind === 'hbar') return { ...base, grid: { left: 4, right: 130, top: 4, bottom: 4, containLabel: true },
    xAxis: { type: 'value', show: false },
    yAxis: { type: 'category', inverse: true, data: labels, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: ink, fontSize: 12, width: 110, overflow: 'truncate' } },
    series: [{ type: 'bar', data: vals, barWidth: 11, itemStyle: { color: bar }, emphasis: { itemStyle: { color: accent } }, label: { show: true, position: 'right', color: mute, fontSize: 11, formatter: p => `${fVal(p.value)}  ${fPct(p.value / tot)}` } }] };
  if (kind === 'cols') return { ...base, grid: { left: 8, right: 8, top: 24, bottom: 4, containLabel: true },
    xAxis: { type: 'category', data: labels, axisTick: { show: false }, axisLine: { lineStyle: { color: cssv('--line') } }, axisLabel: { color: mute, fontSize: 11, interval: 0, rotate: rows.length > 8 ? 35 : 0 } },
    yAxis: { type: 'value', show: false },
    series: [{ type: 'bar', data: vals, barMaxWidth: 46, itemStyle: { color: bar }, emphasis: { itemStyle: { color: accent } }, label: { show: true, position: 'top', color: mute, fontSize: 11, formatter: p => fPct(p.value / tot) } }] };
  const pal = [0, 1, 2, 3, 4, 5, 6, 7].map(i => cssv('--c' + i));
  return { ...base, color: pal,
    title: { text: fVal(tot), subtext: S.metric === 'bal' ? 'balance' : 'loans', left: '27%', top: '38%', textAlign: 'center', textStyle: { color: ink, fontSize: 14, fontWeight: 600 }, subtextStyle: { color: mute, fontSize: 10 } },
    legend: { type: 'scroll', orient: 'vertical', right: 4, top: 'middle', icon: 'roundRect', itemWidth: 9, itemHeight: 9, textStyle: { color: ink, fontSize: 12 }, formatter: name => { const g = rows.find(r => r.label === name); return name + '   ' + (g ? fPct(valOf(g) / tot) : ''); } },
    series: [{ type: 'pie', radius: ['52%', '80%'], center: ['27%', '50%'], avoidLabelOverlap: false, label: { show: false }, itemStyle: { borderColor: cssv('--panel'), borderWidth: 2 }, data: rows.map(g => ({ name: g.label, value: valOf(g) })) }] };
}
function chartCard(d, title, kind, top) {
  if (!window.echarts) return chartCardCss(d, title, kind, top);
  let rows = dimRows(d); const tot = rows.reduce((s, g) => s + valOf(g), 0) || 1;
  if (kind === 'hbar' && top && rows.length > top) {
    const t = rows.sort((a, b) => valOf(b) - valOf(a)), rest = t.slice(top);
    rows = t.slice(0, top);
    rows.push({ label: `Other (${rest.length})`, bal: rest.reduce((s, g) => s + g.bal, 0), n: rest.reduce((s, g) => s + g.n, 0), other: 1 });
  }
  if (kind === 'donut') {
    const shown = rows.slice().sort((a, b) => valOf(b) - valOf(a));
    rows = shown.slice(0, 7); const rest = shown.slice(7);
    if (rest.length) rows.push({ label: `Other (${rest.length})`, bal: rest.reduce((s, g) => s + g.bal, 0), n: rest.reduce((s, g) => s + g.n, 0), other: 1 });
  }
  const idx = EC.opts.push({ d, rows, option: ecOption(kind, rows, tot) }) - 1;
  const h = kind === 'hbar' ? rows.length * 24 + 12 : kind === 'cols' ? 240 : 190;
  const sub = rows.length + ' ' + (rows.length === 1 ? 'group' : 'groups');
  const tools = '<span class="tools"><button data-x="copy" title="Copy as text for Excel">Copy</button><button data-x="csv" title="Download CSV">CSV</button><button data-x="png" title="Save the chart as an image">PNG</button><button data-x="wide" title="Toggle full width">Wide</button><button data-x="hide" title="Remove this tile (add it back from the list above the tiles)">&times;</button></span>';
  return `<div class="card" data-dk="${d.k}"><h2><span>${esc(title)} <small>${esc(sub)}</small></span>${tools}</h2><div class="ec" data-i="${idx}" style="height:${h}px"></div></div>`;
}
function chartTool(btn) {
  const card = btn.closest('.card'), d = dimBy(card.dataset.dk), what = btn.dataset.x; if (!d) return;
  if (what === 'png') {
    const el = card.querySelector('.ec'), c = el && window.echarts && echarts.getInstanceByDom(el); if (!c) return;
    saveFile(`${d.k}.png`, c.getDataURL({ pixelRatio: 2, backgroundColor: cssv('--panel') })); return;
  }
  const rows = dimRows(d), tot = rows.reduce((s, g) => s + g.bal, 0) || 1;
  const head = [d.l, 'Loans', 'Balance', '% balance'], data = rows.map(r => [r.label, r.n, r.bal, (r.bal / tot * 100).toFixed(2)]);
  if (what === 'copy') copyText(tsv(head, data), d.l); else saveText(`${d.k}.csv`, csvText(head, data));
}

function chartCardCss(d, title, kind, top) {
  let rows = dimRows(d); const tot = rows.reduce((s, g) => s + valOf(g), 0) || 1;
  if (top && rows.length > top) {
    const t = rows.sort((a, b) => valOf(b) - valOf(a)); const rest = t.slice(top);
    rows = t.slice(0, top);
    rows.push({ label: `Other (${rest.length})`, bal: rest.reduce((s, g) => s + g.bal, 0), n: rest.reduce((s, g) => s + g.n, 0), other: 1 });
  }
  let body = '';
  const sub = rows.length + ' ' + (rows.length === 1 ? 'group' : 'groups');
  if (kind === 'hbar') {
    const max = Math.max(...rows.map(valOf), 1);
    body = rows.map((g, i) => {
      const da = dattr(d, g), click = da ? ` class="hrow click"${da} title="Click to drill into ${esc(g.label)}"` : ' class="hrow"';
      return `<div${click}><span class="hl">${esc(g.label)}</span><span class="ht"><i style="width:${(valOf(g) / max * 100).toFixed(1)}%"></i></span><span class="hv">${fVal(valOf(g))}<small>${fPct(valOf(g) / tot)}</small></span></div>`;
    }).join('');
  } else if (kind === 'cols') {
    const max = Math.max(...rows.map(valOf), 1);
    body = `<div class="cols">` + rows.map(g => `<div class="col${dattr(d, g) ? ' click' : ''}"${dattr(d, g)} title="${esc(g.label)}: ${esc(fVal(valOf(g)))} (${fPct(valOf(g) / tot)})${dattr(d, g) ? ' - click to drill' : ''}"><div class="cv">${fPct(valOf(g) / tot)}</div><div class="cb" style="height:${Math.max(1, valOf(g) / max * 78).toFixed(1)}%"></div><div class="cl">${esc(g.label)}</div></div>`).join('') + `</div>`;
  } else {
    const shown = rows.sort((a, b) => valOf(b) - valOf(a));
    let items = shown.slice(0, 7); const rest = shown.slice(7);
    if (rest.length) items.push({ label: `Other (${rest.length})`, bal: rest.reduce((s, g) => s + g.bal, 0), n: rest.reduce((s, g) => s + g.n, 0) });
    const R = 46, Cc = 2 * Math.PI * R; let off = 0;
    const arcs = items.map((g, i) => { const len = valOf(g) / tot * Cc; const el = `<circle${dattr(d, g)} r="${R}" cx="60" cy="60" fill="none" stroke="${colors(i)}" stroke-width="18" stroke-dasharray="${len.toFixed(2)} ${(Cc - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 60 60)"><title>${esc(g.label)}: ${esc(fVal(valOf(g)))} (${fPct(valOf(g) / tot)})</title></circle>`; off += len; return el; }).join('');
    body = `<div class="donut"><svg viewBox="0 0 120 120"><circle r="${R}" cx="60" cy="60" fill="none" stroke="var(--soft)" stroke-width="18"/>${arcs}<text class="dnum" x="60" y="60" text-anchor="middle">${esc(fVal(tot))}</text><text class="dtxt" x="60" y="74" text-anchor="middle">${S.metric === 'bal' ? 'balance' : 'loans'}</text></svg><div class="legend">${items.map((g, i) => `<div${dattr(d, g)}><i style="background:${colors(i)}"></i><span title="${esc(g.label)}">${esc(g.label)}</span><b>${fPct(valOf(g) / tot)}</b></div>`).join('')}</div></div>`;
  }
  return `<div class="card"><h2>${esc(title)}<small>${esc(sub)}</small></h2>${body}</div>`;
}

$('#charts').addEventListener('click', e => {
  const x = e.target.closest('[data-x]'); if (x) { const t = x.dataset.x; if (t === 'wide' || t === 'hide') tileOp(x.closest('.card').dataset.tile, t); else chartTool(x); return; }
  const r = e.target.closest('[data-d]'); if (!r) return;
  addFilters([dimCond(r.dataset.d, r.dataset.j)]);
});
$('#metric').addEventListener('click', e => {
  const b = e.target.closest('button[data-m]'); if (!b) return;
  S.metric = b.dataset.m; $$('#metric button').forEach(x => x.classList.toggle('on', x === b));
  if (S.D && S.D.n) drawOverview();
});
$('#apply').onclick = loadData;
$('#clear').onclick = () => { setFilter(''); loadData(); };
$('#filter').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) loadData(); });

function drawPresets() {
  const list = [];
  if (M.state) list.push([`${M.state} in 'CA'`, 'State is CA']);
  if (M.fico) list.push([`${M.fico} lt 660`, 'FICO below 660']);
  if (M.ltv) list.push([`${M.ltv} gt 80`, 'LTV above 80']);
  if (M.bal) list.push([`${M.bal} gt 417000`, 'Jumbo balance']);
  if (M.rate) list.push([`${M.rate} gt 7`, 'Rate above 7']);
  if (M.occ) list.push([`${M.occ} in 'I'`, 'Investor (occupancy I)']);
  $('#presets').innerHTML = list.map(([c, t]) => `<button class="chip" data-c="${esc(c)}">${esc(t)}</button>`).join('');
}
$('#presets').addEventListener('click', e => {
  const c = e.target.closest('[data-c]'); if (!c) return;
  const cur = getFilter().trim();
  setFilter((cur ? cur + '\n' : '') + c.dataset.c);
});
