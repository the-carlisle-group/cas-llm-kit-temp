'use strict';
// Finds the CAS session (its automation folder) the dashboard talks to.
const fs = require('fs');
const path = require('path');
const { CAS_BASE } = require('./config');
const { isDir, readJson } = require('./util');

function pidAlive(pid) {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; }
}

// The live session is the one whose CAS process is still running; the newest status.json wins a tie.
let cache = { at: 0, value: null };
function findSession() {
  if (Date.now() - cache.at < 1500) return cache.value;
  let best = null;
  if (process.env.CAS_JOBS_DIR) {
    const jobs = path.resolve(process.env.CAS_JOBS_DIR);
    best = { session: 'CAS_JOBS_DIR', jobs, auto: path.dirname(jobs), alive: null, score: 0 };
  } else {
    let dirs = [];
    try { dirs = fs.readdirSync(CAS_BASE, { withFileTypes: true }); } catch { /* no CAS data folder */ }
    for (const d of dirs) {
      if (!d.isDirectory() || !/^s_/.test(d.name)) continue;
      const auto = path.join(CAS_BASE, d.name, 'automation');
      const jobs = path.join(auto, 'jobs');
      if (!isDir(jobs)) continue;
      let mtime = 0, alive = false;
      try {
        const f = path.join(auto, 'status.json');
        mtime = fs.statSync(f).mtimeMs;
        alive = pidAlive(readJson(f).pid);
      } catch { /* no status yet */ }
      try { mtime = Math.max(mtime, fs.statSync(auto).birthtimeMs); } catch { /* keep the status time */ }   // a fresh listener has no status.json yet
      const score = (alive ? 1e15 : 0) + mtime;
      if (!best || score > best.score) best = { session: d.name, jobs, auto, alive, score };
    }
  }
  cache = { at: Date.now(), value: best };
  return best;
}

module.exports = { findSession };
