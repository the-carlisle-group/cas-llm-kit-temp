'use strict';
/* ---------- activity ---------- */
function drawActivity() {
  if (!$('#tab-activity').classList.contains('on')) return;     // drawn when the tab is opened
  if (!S.jobs.length) { $('#activity').innerHTML = '<div class="empty">No jobs yet.</div>'; return; }
  const cls = s => s === 'ok' ? 'ok' : s === 'error' ? 'error' : 'run';
  $('#activity').innerHTML = `<table class="t"><thead><tr><th>Job</th><th>Kind</th><th>Status</th><th>Time</th><th>Files</th></tr></thead><tbody>` + S.jobs.map(j => {
    const files = (j.files || []).map(f => `<a href="/api/file/${j.folder}/${f}" target="_blank">${esc(f)}</a>`).join(' ');
    return `<tr><td><b>${esc(j.label)}</b><br><small>${esc(j.id)}</small>${j.error ? `<br><small style="color:var(--bad)">${esc(j.error)}</small>` : ''}<details><summary><small>request</small></summary><pre>${esc(JSON.stringify(j.request, null, 2))}</pre></details></td><td>${esc(j.kind)}</td><td><span class="badge ${cls(j.state)}">${esc(j.state)}</span></td><td>${j.ms != null ? (j.ms / 1000).toFixed(1) + ' s' : ''}</td><td>${files}${j.folder && j.result ? ` <a href="/api/file/${j.folder}/result.json" target="_blank">result.json</a>` : ''}</td></tr>`;
  }).join('') + '</tbody></table>';
}
