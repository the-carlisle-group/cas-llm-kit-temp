'use strict';
/* ---------- state ---------- */
const S = { dict: [], byName: {}, status: null, jobs: [], metric: 'bal', D: null, dims: [], sort: null };
let M = store.get('map', {});          // role -> field name
let running = 0;
const ED = { filter: null, expr: null };   // Monaco editors, null until Monaco has loaded (the plain textareas work meanwhile)

const ROLES = [
  { k: 'bal',   l: 'Current balance',  names: ['CURBAL', 'UPB', 'BALANCE', 'CURRENTBALANCE'], num: 1 },
  { k: 'rate',  l: 'Note rate',        names: ['RATE', 'NOTERATE', 'WAC', 'GROSSRATE', 'INTRATE'], num: 1 },
  { k: 'ltv',   l: 'LTV',              names: ['LTV', 'OLTV'], num: 1 },
  { k: 'fico',  l: 'FICO',             names: ['FICO1', 'FICO', 'CREDITSCORE', 'SCORE'], num: 1 },
  { k: 'dti',   l: 'DTI',              names: ['DTI'], num: 1 },
  { k: 'age',   l: 'Loan age',         names: ['AGE', 'WALA', 'LOANAGE'], num: 1 },
  { k: 'term',  l: 'Original term',    names: ['ORIGTERM', 'TERM'], num: 1 },
  { k: 'orig',  l: 'Origination date', names: ['ORIGDATE', 'FPDATE'] },
  { k: 'id',    l: 'Loan ID',          names: ['LOANID', 'LOANNUM', 'LOANNUMBER'] },
  { k: 'state', l: 'State',            names: ['STATE'] },
  { k: 'zip',   l: 'ZIP code',         names: ['ZIP', 'ZIPCODE', 'ZIP_CODE', 'ZIPCD', 'PROPZIP', 'PROPERTYZIP', 'POSTALCODE', 'ZIP5'] },
  { k: 'prop',  l: 'Property type',    names: ['PROPTYPE'] },
  { k: 'purp',  l: 'Loan purpose',     names: ['LOANPURP', 'PURPOSE'] },
  { k: 'occ',   l: 'Occupancy',        names: ['OWNOCC', 'OCCUPANCY'] },
  { k: 'cpr',   l: 'CPR (prepayment)', names: ['CPR', 'CPR1M', 'CPR3M', 'SMM'], num: 1 },
  { k: 'dq',    l: 'Delinquency status', names: ['DELQSTAT', 'DELQ', 'DQSTAT', 'DQSTATUS', 'DELINQ', 'DLQ', 'PAYSTATUS'] },
  { k: 'x',     l: 'Custom breakdown', names: ['LOANTYPE'] }
];
const WA = [
  { k: 'rate', l: 'WA rate', f: v => v.toFixed(3) + '%', ok: v => v > 0 },
  { k: 'fico', l: 'WA FICO', f: v => v.toFixed(0), ok: v => v > 0 },
  { k: 'ltv',  l: 'WA LTV',  f: v => v.toFixed(2), ok: v => v > 0 },
  { k: 'dti',  l: 'WA DTI',  f: v => v.toFixed(1), ok: v => v > 0 },
  { k: 'age',  l: 'WA age',  f: v => v.toFixed(1), ok: v => isFinite(v) },
  { k: 'term', l: 'WA term', f: v => v.toFixed(0), ok: v => v > 0 },
  { k: 'cpr',  l: 'WA CPR',  f: v => v.toFixed(2), ok: v => isFinite(v) }
];
const PAL = ['--c0', '--c1', '--c2', '--c3', '--c4', '--c5', '--c6', '--c7'].map(v => `var(${v})`);
