'use strict';
/* ---------- compare two pools ---------- */
$('#cmpA').value = store.get('cmpA', ''); $('#cmpB').value = store.get('cmpB', '');
document.addEventListener('click', e => { const b = e.target.closest('[data-cmpuse]'); if (b) $('#' + b.dataset.cmpuse).value = getFilter(); });
const linesOf = s => s.split('\n').map(x => x.trim()).filter(Boolean);
async function runCompare() {
  store.set('cmpA', $('#cmpA').value); store.set('cmpB', $('#cmpB').value);
  const limit = Math.max(0, parseInt($('#limit').value, 10) || 0), msg = t => $('#cmpMsg').textContent = t;
  $('#cmpRun').disabled = true;
  try {
    msg('Loading pool A from CAS...');
    const A = await fetchPool(linesOf($('#cmpA').value), limit, 'Compare: pool A', e => msg('Pool A: ' + e.state));
    msg('Loading pool B from CAS...');
    const B = await fetchPool(linesOf($('#cmpB').value), limit, 'Compare: pool B', e => msg('Pool B: ' + e.state));
    S.cmp = { A, B }; msg(''); drawCompare();
  } catch (e) { msg(''); $('#cmpOut').innerHTML = `<div class="note err"><span>${esc(e.message)}</span></div>`; }
  finally { $('#cmpRun').disabled = false; }
}
$('#cmpRun').onclick = runCompare;
$('#cmpDim').onchange = () => drawCompare();
function drawCompare() {
  const c = S.cmp; if (!c) return;
  const k = $('#cmpDim').value, was = WA.filter(m => c.A.C[m.k] && c.B.C[m.k]);
  const side = D => withD(D, () => { const d = dimBy(k); return { all: group(() => 'all')[0] || { n: 0, bal: 0, w: {} }, rows: d ? dimRows(d) : [], d }; });
  const a = side(c.A), b = side(c.B), d = a.d || b.d;
  const sg = (v, f) => v == null || !isFinite(v) ? '-' : (v > 0 ? '+' : v < 0 ? '-' : '') + f(Math.abs(v));
  const cls = v => v > 0 ? 'pos' : v < 0 ? 'neg' : '';
  const pc = (x, y) => x ? ((y - x) / Math.abs(x) * 100).toFixed(1) + '%' : '-';
  const meas = [{ l: 'Loans', a: a.all.n, b: b.all.n, f: v => fN(v) }, { l: 'Balance', a: a.all.bal, b: b.all.bal, f: fFull }, ...was.map(m => ({ l: m.l, a: waOf(a.all, m.k), b: waOf(b.all, m.k), f: m.f }))];
  const fm = (m, v) => v == null || !isFinite(v) ? '-' : m.f(v);
  const sumHead = ['Measure', 'Pool A', 'Pool B', 'Change', '% change'], sumRows = meas.map(m => [m.l, fm(m, m.a), fm(m, m.b), m.a == null || m.b == null ? '-' : sg(m.b - m.a, v => fm(m, v)), m.a == null || m.b == null ? '-' : pc(m.a, m.b)]);
  const summary = `<table class="t"><thead><tr>${sumHead.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${meas.map((m, i) => `<tr><td><b>${esc(m.l)}</b></td><td>${esc(sumRows[i][1])}</td><td>${esc(sumRows[i][2])}</td><td class="${m.a == null || m.b == null ? '' : cls(m.b - m.a)}">${esc(sumRows[i][3])}</td><td>${esc(sumRows[i][4])}</td></tr>`).join('')}</tbody></table>`;
  let strat = '', head = [], rows = [];
  if (d) {
    const ma = new Map(a.rows.map(r => [String(r.key), r])), mb = new Map(b.rows.map(r => [String(r.key), r]));
    let keys = [...new Set([...ma.keys(), ...mb.keys()])];
    const bal = key => Math.max((ma.get(key) || {}).bal || 0, (mb.get(key) || {}).bal || 0);
    if (d.num) keys.sort((x, y) => x - y); else keys = keys.sort((x, y) => bal(y) - bal(x)).slice(0, 30);
    head = [d.l, 'Loans A', 'Loans B', '% bal A', '% bal B', 'Change (pp)'];
    for (const m of was) head.push(m.l + ' A', m.l + ' B', m.l + ' chg');
    const ta = a.all.bal || 1, tb = b.all.bal || 1;
    rows = keys.map(key => {
      const ra = ma.get(key), rb = mb.get(key), r = [(ra || rb).label, ra ? ra.n : 0, rb ? rb.n : 0];
      const pa = ra ? ra.bal / ta : 0, pb = rb ? rb.bal / tb : 0;
      r.push(fPct(pa), fPct(pb), sg((pb - pa) * 100, v => v.toFixed(1)));
      r.dir = [null, null, null, null, null, pb - pa];
      for (const m of was) {
        const x = ra ? waOf(ra, m.k) : null, y = rb ? waOf(rb, m.k) : null;
        r.push(fm(m, x), fm(m, y), x == null || y == null ? '-' : sg(y - x, v => m.f(v))); r.dir.push(null, null, x == null || y == null ? 0 : y - x);
      }
      return r;
    });
    strat = `<div style="overflow:auto"><table class="t"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td class="${r.dir[i] != null ? cls(r.dir[i]) : ''}">${esc(i === 1 || i === 2 ? fN(v) : v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  S.cmpExport = { head: sumHead, rows: sumRows, head2: head, rows2: rows };
  $('#cmpOut').innerHTML = `<div style="padding:0 14px 14px"><h3 class="sub">Summary</h3>${summary}${d ? `<h3 class="sub" style="margin-top:18px">By ${esc(d.l)}</h3>${strat}` : ''}</div>`;
}
$('#cmpCopy').onclick = () => {
  const x = S.cmpExport; if (!x) return;
  copyText(tsv(x.head, x.rows) + (x.head2.length ? '\r\n\r\n' + tsv(x.head2, x.rows2) : ''), 'Comparison');
};
