'use strict';
/* ---------- aggregation ---------- */
const WAon = () => WA.filter(m => S.D && S.D.C[m.k]);
function group(keyFn, only) {
  const { n, C } = S.D, was = WAon(), map = new Map();
  for (let i = 0; i < n; i++) {
    if (only && !only(i)) continue;
    const k = keyFn(i); if (k === null || k === undefined) continue;
    let g = map.get(k);
    if (!g) { g = { key: k, n: 0, bal: 0, w: {} }; for (const m of was) g.w[m.k] = { s: 0, b: 0 }; map.set(k, g); }
    const b = C.bal[i] || 0; g.n++; g.bal += b;
    for (const m of was) { const v = C[m.k][i]; if (m.ok(v)) { g.w[m.k].s += v * b; g.w[m.k].b += b; } }
  }
  return [...map.values()];
}
const waOf = (g, k) => g.w[k] && g.w[k].b > 0 ? g.w[k].s / g.w[k].b : null;
const bandFn = (arr, edges, upperInclusive) => i => {
  const v = arr[i]; if (!isFinite(v) || v <= 0) return null;
  for (let j = 0; j < edges.length; j++) if (upperInclusive ? v <= edges[j] : v < edges[j]) return j;
  return edges.length;
};
const ficoBand = { edges: [620, 660, 700, 740, 780], labels: ['<620', '620-659', '660-699', '700-739', '740-779', '780+'], inc: false };
const ltvBand  = { edges: [60, 70, 80, 90, 95], labels: ['<=60', '60-70', '70-80', '80-90', '90-95', '>95'], inc: true };
const dtiBand  = { edges: [20, 30, 36, 43, 50], labels: ['<=20', '20-30', '30-36', '36-43', '43-50', '>50'], inc: true };
const balBand  = { edges: [100000, 200000, 300000, 400000, 500000, 750000], labels: ['<=100K', '100-200K', '200-300K', '300-400K', '400-500K', '500-750K', '>750K'], inc: true };

// CAS selection for one band of a banded field; matches bandFn (inc: L < X <= U, otherwise L <= X < U)
const bandCond = (k, b, scale = 1) => j => {
  const f = M[k], e = b.edges, [ge, lt] = b.inc ? ['gt', 'le'] : ['ge', 'lt'], v = x => Number((x / scale).toFixed(6));
  if (j === 0) return `(${f} gt 0) and (${f} ${lt} ${v(e[0])})`;
  if (j >= e.length) return `${f} ${ge} ${v(e[e.length - 1])}`;
  return `(${f} ${ge} ${v(e[j - 1])}) and (${f} ${lt} ${v(e[j])})`;
};
function buildDims() {
  const { C, rateScale } = S.D, d = [];
  const cat = (k, l) => { if (C[k]) d.push({ k, l, cat: k, key: i => C[k][i] || '(blank)', cond: v => v && v !== '(blank)' && !/['",]/.test(v) ? `${M[k]} in '${v}'` : null }); };
  cat('state', 'State'); cat('prop', 'Property type'); cat('purp', 'Loan purpose'); cat('occ', 'Occupancy');
  if (C.zip) {
    // ZIP3 = first three digits; a numeric ZIP field loses its leading zeros, so it is padded back to five digits first
    const znum = (S.byName[M.zip] || {}).type === 'Numeric';
    const z3 = i => { let s = String(C.zip[i]).replace(/\D/g, ''); if (znum && s) s = s.padStart(5, '0'); return s.length >= 3 ? s.slice(0, 3) : ''; };
    d.push({ k: 'zip', l: 'ZIP3 (first 3 digits)', cat: 'zip', key: i => z3(i) || '(blank)',
      cond: v => !/^\d{3}$/.test(v) ? null : znum ? `(${M.zip} ge ${+v * 100}) and (${M.zip} lt ${(+v + 1) * 100})` : `(3 takeleft ${M.zip}) eq '${v}'` });
  }
  const band = (k, l, b) => { if (C[k]) d.push({ k, l, key: bandFn(C[k], b.edges, b.inc), label: j => b.labels[j], num: 1, cond: bandCond(k, b) }); };
  band('fico', 'FICO band', ficoBand); band('ltv', 'LTV band', ltvBand); band('dti', 'DTI band', dtiBand); band('bal', 'Balance band', balBand);
  if (C.rate) {
    let lo = Infinity, hi = -Infinity;
    for (const v of C.rate) if (v > 0) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const span = hi - lo, step = !isFinite(span) || span <= 3.5 ? 0.25 : span <= 7 ? 0.5 : 1;
    const v = x => Number((x / rateScale).toFixed(6));
    d.push({ k: 'rate', l: 'Note rate', key: i => C.rate[i] > 0 ? Math.floor(C.rate[i] / step) : null, label: j => (j * step).toFixed(2) + '+', num: 1,
      cond: j => `(${M.rate} ge ${v(j * step)}) and (${M.rate} lt ${v((j + 1) * step)})` });
  }
  if (C.orig) d.push({ k: 'orig', l: 'Vintage (year)', key: i => { const m = /(\d{4})/.exec(C.orig[i]); return m ? +m[1] : null; }, label: j => String(j), num: 1, cond: y => `(year ${M.orig}) eq ${y}` });
  if (C.term) {
    // Original term is in months (360) or in years (30); detect it, then range it into the usual mortgage term bands.
    let tmx = 0; for (const v of C.term) if (v > tmx) tmx = v;
    const f = tmx > 0 && tmx <= 60 ? 12 : 1, u = f === 12 ? 'yr' : 'mo';
    S.termYears = f === 12;
    const tb = { edges: [120, 180, 240, 300, 360].map(e => e / f), inc: true, labels: ['<=10 yr', '10-15 yr', '15-20 yr', '20-25 yr', '25-30 yr', '>30 yr'] };
    d.push({ k: 'term', l: 'Original term (' + u + ')', key: bandFn(C.term, tb.edges, true), label: j => tb.labels[j], num: 1, cond: bandCond('term', tb) });
  }
  cat('dq', 'Delinquency'); cat('x', S.dictLabel('x'));
  S.dims = d;
}
S.dictLabel = k => M[k] || 'Custom';
