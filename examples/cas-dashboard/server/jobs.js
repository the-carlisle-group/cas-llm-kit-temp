'use strict';
// Job folders: queue position, results and cleanup.
const fs = require('fs');
const path = require('path');
const { FOLDER_RE, FILE_RE } = require('./config');
const { log } = require('./util');
const { findSession } = require('./session');

// The files a result names, in request order. Step IDs can repeat, so only the listener's own file names are used.
function outputFiles(result) {
  const results = result.kind === 'steps' && Array.isArray(result.value) ? result.value : [result];
  return results.flatMap(r => Array.isArray(r?.files) ? r.files : [])
    .filter(f => typeof f === 'string' && FILE_RE.test(f) && /\.(csv|html|pdf|xlsx)$/i.test(f));
}

// A folder is queued when it has a request and no result; the listener runs folders in name order.
function queueAhead(jobs, folder) {
  try {
    return fs.readdirSync(jobs).filter(n => n < folder && fs.existsSync(path.join(jobs, n, 'request.json')) && !fs.existsSync(path.join(jobs, n, 'result.json'))).length;
  } catch { return 0; }
}

// Folders created by this server are removed after a day so the jobs folder does not grow forever.
function cleanup() {
  const s = findSession();
  if (!s) return;
  const cutoff = Date.now() - 24 * 3600 * 1000;
  let n = 0;
  for (const name of fs.readdirSync(s.jobs)) {
    if (!FOLDER_RE.test(name) || !name.includes('-dash-')) continue;
    const full = path.join(s.jobs, name);
    try {
      if (fs.statSync(full).mtimeMs < cutoff) { fs.rmSync(full, { recursive: true, force: true }); n++; }
    } catch { /* in use by CAS, leave it */ }
  }
  if (n) log(`cleaned ${n} old dashboard job folder(s)`);
}

module.exports = { outputFiles, queueAhead, cleanup };
