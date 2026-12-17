'use strict';
/* ---------- command palette and shortcuts ---------- */
const PAL_ST = { items: [], list: [], sel: 0 };
function palItems() {
  const it = [];
  for (const b of $$('#tabs button')) it.push({ g: 'Go to', t: b.textContent, run: () => b.click() });
  it.push(
    { g: 'Action', t: 'Apply the pool filter', run: loadData },
    { g: 'Action', t: 'Clear the pool filter', run: () => { setFilter(''); loadData(); } },
    { g: 'Action', t: 'Switch between light and dark', run: () => $('#themeBtn').click() },
    { g: 'Action', t: 'Print or save as PDF', run: () => window.print() },
    { g: 'Action', t: 'Save the current view', run: () => $('#viewSave').click() },
    { g: 'Action', t: 'Compare the two pools', run: () => { gotoTab('compare'); runCompare(); } },
    { g: 'Action', t: 'Copy the strat table for Excel', run: () => { gotoTab('strats'); $('#copyBtn').click(); } },
    { g: 'Action', t: 'Download the strat table as CSV', run: () => { gotoTab('strats'); $('#csvBtn').click(); } });
  views().forEach(v => it.push({ g: 'View', t: v.name, run: () => applyView(v) }));
  S.dict.forEach(f => it.push({ g: 'Field', t: f.name, s: f.description, run: () => openField(f.name) }));
  S.help.forEach(f => it.push({ g: 'Function', t: f.name, s: f.summary, run: () => openHelp(f.name) }));
  return it;
}
function openPal() { PAL_ST.items = palItems(); PAL_ST.sel = 0; $('#pal').hidden = false; $('#palQ').value = ''; drawPal(); $('#palQ').focus(); }
const closePal = () => { $('#pal').hidden = true; };
function drawPal() {
  const q = $('#palQ').value.trim().toLowerCase();
  const hit = PAL_ST.items.filter(x => !q || (x.t + ' ' + (x.s || '') + ' ' + x.g).toLowerCase().includes(q));
  if (q) hit.sort((x, y) => (x.t.toLowerCase().startsWith(q) ? 0 : 1) - (y.t.toLowerCase().startsWith(q) ? 0 : 1));
  PAL_ST.list = hit.slice(0, 40); PAL_ST.sel = Math.min(PAL_ST.sel, Math.max(0, PAL_ST.list.length - 1));
  $('#palList').innerHTML = PAL_ST.list.map((x, i) => `<div class="pr${i === PAL_ST.sel ? ' on' : ''}" data-i="${i}"><span class="pg">${esc(x.g)}</span><b>${esc(x.t)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ''}</div>`).join('') || '<div class="empty">Nothing matches.</div>';
  const on = $('#palList .on'); if (on) on.scrollIntoView({ block: 'nearest' });
}
function runPal(i) { const x = PAL_ST.list[i]; closePal(); if (x) x.run(); }
$('#palQ').addEventListener('input', () => { PAL_ST.sel = 0; drawPal(); });
$('#palQ').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { PAL_ST.sel = Math.min(PAL_ST.sel + 1, PAL_ST.list.length - 1); drawPal(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { PAL_ST.sel = Math.max(PAL_ST.sel - 1, 0); drawPal(); e.preventDefault(); }
  else if (e.key === 'Enter') { runPal(PAL_ST.sel); e.preventDefault(); }
});
$('#palList').addEventListener('click', e => { const r = e.target.closest('[data-i]'); if (r) runPal(+r.dataset.i); });
$('#pal').addEventListener('mousedown', e => { if (e.target === $('#pal')) closePal(); });
$('#palBtn').onclick = openPal;
window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); e.stopPropagation(); $('#pal').hidden ? openPal() : closePal(); return; }
  if (e.key === 'Escape') { if (!$('#pal').hidden) closePal(); else if (!$('#pop').hidden) closePop(); return; }
  if (e.altKey && /^Digit[1-8]$/.test(e.code)) { const b = $$('#tabs button')[+e.code.slice(5) - 1]; if (b) { e.preventDefault(); b.click(); } }
}, true);
