'use strict';
/* ---------- searchable dropdowns: a select with 8 or more options opens a type-to-filter list instead of the native one ---------- */
const CBX_MIN = 8, CBX_MAX = 300;
let cbx = null;
function cbxClose(refocus) { if (!cbx) return; const s = cbx.sel; cbx.el.remove(); cbx = null; if (refocus) s.focus(); }
function cbxOpen(sel) {
  cbxClose();
  const el = document.createElement('div'); el.className = 'cbx';
  el.innerHTML = '<input type="text" class="cbx-q" placeholder="Type to filter..." spellcheck="false" autocomplete="off"><div class="cbx-list" role="listbox"></div><div class="cbx-more" hidden></div>';
  document.body.appendChild(el);
  const r = sel.getBoundingClientRect(), w = Math.max(r.width, 280), below = innerHeight - r.bottom;
  el.style.minWidth = w + 'px'; el.style.left = Math.max(4, Math.min(r.left, innerWidth - w - 8)) + 'px';
  if (below < 330 && r.top > below) el.style.bottom = (innerHeight - r.top + 2) + 'px'; else el.style.top = (r.bottom + 2) + 'px';
  const q = el.children[0], list = el.children[1], more = el.children[2];
  const opts = Array.from(sel.options).map((o, i) => ({ i, t: o.text, d: o.disabled }));
  let hits = [], at = 0;
  const draw = () => {
    const toks = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    hits = opts.filter(o => !o.d && toks.every(t => o.t.toLowerCase().includes(t)));
    at = q.value ? 0 : Math.max(0, hits.findIndex(o => o.i === sel.selectedIndex));
    list.innerHTML = hits.slice(0, CBX_MAX).map((o, k) => `<div class="cbx-o${k === at ? ' on' : ''}${o.i === sel.selectedIndex ? ' cur' : ''}" data-k="${k}">${esc(o.t) || '&nbsp;'}</div>`).join('') || '<div class="cbx-none">No match</div>';
    more.hidden = hits.length <= CBX_MAX; more.textContent = (hits.length - CBX_MAX) + ' more - keep typing to narrow';
    const a = list.querySelector('.on'); if (a) a.scrollIntoView({ block: 'nearest' });
  };
  const move = d => { const m = Math.min(hits.length, CBX_MAX) - 1; if (m < 0) return; const o = list.querySelector('.on'); if (o) o.classList.remove('on'); at = Math.max(0, Math.min(m, at + d)); const a = list.children[at]; a.classList.add('on'); a.scrollIntoView({ block: 'nearest' }); };
  const pick = k => {
    const o = hits[k]; if (!o) return;
    sel.selectedIndex = o.i; cbxClose(true);
    sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
  };
  q.addEventListener('input', draw);
  q.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'PageDown') { e.preventDefault(); move(10); }
    else if (e.key === 'PageUp') { e.preventDefault(); move(-10); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(at); }
    else if (e.key === 'Escape') { e.preventDefault(); cbxClose(true); }
    else if (e.key === 'Tab') cbxClose();
  });
  list.addEventListener('mousedown', e => { e.preventDefault(); const o = e.target.closest('[data-k]'); if (o) pick(+o.dataset.k); });
  cbx = { el, sel };
  draw(); q.focus();
}
document.addEventListener('mousedown', e => {
  const sel = e.target.closest && e.target.closest('select');
  if (cbx) {
    if (sel && sel === cbx.sel) { e.preventDefault(); cbxClose(true); return; }
    if (!cbx.el.contains(e.target)) cbxClose();
  }
  if (!sel || sel.disabled || sel.multiple || sel.options.length < CBX_MIN || e.button) return;
  e.preventDefault(); sel.focus(); cbxOpen(sel);
}, true);
document.addEventListener('keydown', e => {
  const sel = e.target;
  if (cbx || !sel || sel.tagName !== 'SELECT' || sel.disabled || sel.options.length < CBX_MIN) return;
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'F4' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); cbxOpen(sel); }
});
window.addEventListener('resize', () => cbxClose());
window.addEventListener('scroll', e => { if (cbx && !cbx.el.contains(e.target)) cbxClose(); }, true);

// SortableJS (MIT, vendor\sortable) does the dragging; #charts keeps its identity when the tiles are redrawn, so it is created once.
if (window.Sortable) Sortable.create($('#charts'), {
  animation: 150, handle: 'h2', filter: 'button', preventOnFilter: false, draggable: '.card[data-tile]', ghostClass: 'dragging',
  onEnd: () => {
    const vis = $$('#charts .card[data-tile]').map(c => c.dataset.tile);
    L.order = [...vis, ...L.order.filter(id => !vis.includes(id))]; saveLayout();
    EC.inst.forEach(i => i.resize());
  }
});
http('/api/layout').then(j => { if (j && j.layout) { L = cleanLayout(j.layout); store.set('layout', L); if (S.D && S.D.n) drawOverview(); } }).catch(() => { /* no server copy */ });

function dimRows(d, only) {
  const rows = group(d.key, only).map(g => ({ ...g, label: d.label ? d.label(g.key) : g.key }));
  rows.sort(d.num ? (a, b) => a.key - b.key : (a, b) => b.bal - a.bal);
  return rows;
}
