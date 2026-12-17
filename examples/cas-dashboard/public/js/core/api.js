'use strict';
/* ---------- talking to the server and CAS ---------- */
async function http(url, opts) {
  const r = await fetch(url, opts);
  const t = await r.text();
  let j = null; try { j = JSON.parse(t); } catch { /* not JSON */ }
  if (!r.ok) throw new Error((j && j.error) || t || ('HTTP ' + r.status));
  return j;
}
const busy = d => { running += d; $('#bar').classList.toggle('on', running > 0); };

// Sends one job to the listener and waits for result.json. The listener runs jobs one at a time, in folder-name order.
async function runJob(kind, tag, body, label, onUpdate) {
  const id = `dash-${tag}-${Math.random().toString(36).slice(2, 8)}`;
  const request = { kind, ...body };
  const e = { id, kind, label: label || tag, state: 'queued', t0: Date.now(), request };
  S.jobs.unshift(e); if (S.jobs.length > 200) S.jobs.pop();
  drawActivity(); busy(1);
  try {
    const { folder } = await http('/api/job', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, request }) });
    e.folder = folder;
    for (;;) {
      if (Date.now() - e.t0 > 600000) throw new Error('Timed out waiting for CAS. Is the Automation Listener running?');
      const j = await http('/api/job/' + folder);
      if (j.done) { e.result = j.result; e.files = j.files; break; }
      e.state = j.ahead > 0 ? `queued (${j.ahead} ahead)` : 'running';
      if (onUpdate) onUpdate(e);
      drawActivity();
      await sleep(350);
    }
    e.ms = Date.now() - e.t0; e.state = e.result.status;
    drawActivity();
    if (e.result.status === 'error') throw new Error(e.result.error || 'The job failed');
    return { result: e.result, folder, files: e.files, url: n => `/api/file/${folder}/${n}`, entry: e };
  } catch (err) {
    e.state = 'error'; e.error = err.message; e.ms = Date.now() - e.t0; drawActivity();
    throw err;
  } finally { busy(-1); }
}

async function pollStatus() {
  try { S.status = await http('/api/status'); } catch { S.status = null; }
  drawPill();
}
function drawPill() {
  const p = $('#pill'), s = S.status;
  let cls = 'bad', txt = 'Dashboard server offline', info = 'cannot reach the local server';
  if (s && !s.found) { txt = 'No CAS session found'; info = 'start CAS and the Automation Listener'; }
  else if (s) {
    const st = s.status || {};
    if (s.alive === false) { txt = 'CAS is not running'; info = 'last session ' + s.session; }
    else if (st.state === 'busy') { cls = 'busy'; txt = 'CAS busy' + (st.current ? ': ' + st.current : ''); }
    else { cls = 'ok'; txt = 'CAS ready'; }
    const f = String(st.currentFile || '').split(/[\\/]/).pop();
    if (s.alive !== false) info = (f ? f + ' - ' : '') + (st.records ? fN(st.records) + ' records' : 'session ' + s.session);
  }
  p.className = 'pill ' + cls; p.lastElementChild.textContent = txt; $('#fileInfo').textContent = info;
  const jd = s && s.jobsDir ? s.jobsDir : '';
  $('#srv').textContent = jd;
  $('#srvSession').textContent = jd ? jd.replace(/[\\/]+[^\\/]+[\\/]+[^\\/]+[\\/]*$/, '') : '';   // jobs folder minus \automation\jobs
  $('#fileInfo').title = info + (jd ? '\nSession: ' + $('#srvSession').textContent : '');
}

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copypath]'); if (!b) return;
  const text = $('#' + b.dataset.copypath).textContent; if (!text) return toast('No path yet');
  try { await navigator.clipboard.writeText(text); toast('Path copied'); }
  catch { const r = document.createRange(); r.selectNodeContents($('#' + b.dataset.copypath)); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); toast('Path selected, press Ctrl+C'); }
});
