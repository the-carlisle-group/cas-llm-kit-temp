'use strict';
/* ---------- notices, tabs, theme ---------- */
function notice(msg, type = 'info') {
  $('#notice').innerHTML = msg ? `<div class="note ${type}"><span>${esc(msg)}</span><button title="Dismiss" onclick="notice('')">&times;</button></div>` : '';
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]'); if (!b) return;
  $$('#tabs button').forEach(x => x.classList.toggle('on', x === b));
  $$('.tab').forEach(t => t.classList.toggle('on', t.id === 'tab-' + b.dataset.tab));
  document.body.dataset.tab = b.dataset.tab;   // CSS hides the pool filter on tabs it does not affect
  const t = b.dataset.tab;
  if (t === 'activity') drawActivity();
  if (t === 'overview') EC.inst.forEach(c => c.resize());
  if (t === 'data' && S.D) drawGrid();
  if (t === 'compare') drawCompare();
});
const gotoTab = t => { const b = $(`#tabs button[data-tab="${t}"]`); if (b) b.click(); };
document.body.dataset.tab = 'overview';
/* router: the tab lives in the URL (#/report), so reload, back/forward and shared links land on the same tab */
const tabFromHash = () => (location.hash.match(/^#\/([\w-]+)/) || [])[1];
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]');
  if (b && tabFromHash() !== b.dataset.tab) location.hash = '/' + b.dataset.tab;
});
window.addEventListener('hashchange', () => { const t = tabFromHash(); if (t && document.body.dataset.tab !== t) gotoTab(t); });
function setTheme(t) { document.documentElement.dataset.theme = t; store.set('theme', t); if (window.monaco) monaco.editor.setTheme(t === 'dark' ? 'cas-dark' : 'cas-light'); if (S.D && S.D.n) drawOverview(); }
setTheme(store.get('theme', 'light'));
$('#themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
