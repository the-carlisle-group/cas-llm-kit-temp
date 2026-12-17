'use strict';
/* ---------- side panel: full help, field details, one loan record ---------- */
function openPop(title, html) { $('#popTitle').textContent = title; $('#popBody').innerHTML = html; $('#pop').hidden = false; $('#pop').scrollTop = 0; }
const closePop = () => { $('#pop').hidden = true; };
$('#popClose').onclick = closePop;
function openHelp(name) {
  const f = S.helpBy[name]; if (!f) return false;
  openPop(f.name, helpHtml(f)); return true;
}
function openField(name) {
  const f = S.byName[String(name).toUpperCase()] || S.byName[name]; if (!f) return false;
  const row = (l, v) => v ? `<tr><td><b>${l}</b></td><td>${esc(v)}</td></tr>` : '';
  const role = ROLES.filter(r => M[r.k] === f.name).map(r => r.l).join(', ');
  openPop(f.name, `<div class="hd"><h3>${esc(f.name.toUpperCase())} <span class="tag">${esc(f.type || '')}</span></h3><p>${esc(f.description || f.title || '')}</p><table class="mini">${row('Title', f.title)}${row('Format', f.format)}${row('Used for', role)}</table><p><button class="chip" data-ins="${esc(f.name.toUpperCase())}">Insert the name into the expression</button></p></div>`);
  return true;
}
function showWord(w) {
  if (S.helpBy[w]) return openHelp(w);
  if (S.helpBy[w.toLowerCase()]) return openHelp(w.toLowerCase());
  return openField(w);
}
function insertExpr(text) {
  if (ED.expr) { ED.expr.focus(); ED.expr.trigger('keyboard', 'type', { text }); }
  else { const t = $('#expr'); t.setRangeText(text, t.selectionStart, t.selectionEnd, 'end'); t.focus(); }
}
document.addEventListener('click', e => {
  const u = e.target.closest('[data-use]'), i = e.target.closest('[data-ins]');
  if (!u && !i) return;
  gotoTab('expr');
  if (u) { setExpr(u.dataset.use); if (ED.expr) ED.expr.focus(); } else insertExpr(i.dataset.ins + ' ');
});
