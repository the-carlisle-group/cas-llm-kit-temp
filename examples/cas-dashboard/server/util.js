'use strict';
// Small helpers used by several server modules.
const fs = require('fs');

const log = (...a) => console.log(new Date().toLocaleTimeString(), ...a);
const isDir = p => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));

// yyyymmddThhmmss in local time, the first part of a job folder name
function stamp() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

module.exports = { log, isDir, readJson, stamp };
