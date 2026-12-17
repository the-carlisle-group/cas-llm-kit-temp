'use strict';
// HTTP response helpers and the static file handler.
const fs = require('fs');
const path = require('path');
const { MAX_BODY } = require('./config');

function send(res, code, body, type = 'application/json; charset=utf-8', extra = {}) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body));
  res.writeHead(code, { 'Content-Type': type, 'Content-Length': buf.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra });
  res.end(buf);
}
const fail = (res, code, msg) => send(res, code, { error: msg });

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { reject(new Error('Request too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

// Serves one file below root. Only the file types in `types` are served, and never anything outside root.
function serveStatic(res, root, rel, types, extra = {}) {
  const full = path.resolve(root, rel);
  const ext = path.extname(full).slice(1).toLowerCase();
  if (!full.startsWith(root + path.sep) || !types[ext]) return fail(res, 403, 'Forbidden');
  let buf; try { buf = fs.readFileSync(full); } catch { return fail(res, 404, 'Not found'); }
  return send(res, 200, buf, types[ext], extra);
}

module.exports = { send, fail, readBody, serveStatic };
