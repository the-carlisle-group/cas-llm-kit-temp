'use strict';
/* ---------- export helpers ---------- */
const tsv = (head, rows) => [head, ...rows].map(r => r.map(v => String(v ?? '').replace(/[\t\r\n]+/g, ' ')).join('\t')).join('\r\n');
const csvText = (head, rows) => { const q = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }; return [head, ...rows].map(r => r.map(q).join(',')).join('\r\n'); };
function saveFile(name, href) { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
function saveText(name, text, type = 'text/csv') { const u = URL.createObjectURL(new Blob([text], { type })); saveFile(name, u); setTimeout(() => URL.revokeObjectURL(u), 2000); }
async function copyText(text, what) {
  try { await navigator.clipboard.writeText(text); toast(`${what || 'Table'} copied. Paste it into Excel.`); } catch (e) { toast('Could not copy: ' + e.message); }
}
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3000); }
