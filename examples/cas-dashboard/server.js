'use strict';
// CAS Lite - local bridge between the browser page and the CAS Automation Listener.
// The listener watches <session>\automation\jobs\<folder>\request.json and writes result.json (and any files)
// next to it. This server only creates job folders and reads results; it has no dependencies.
// It listens on 127.0.0.1 only and never touches anything outside the jobs folder.
//
//   server.js          this file: starts the server and routes requests
//   server/            config, http helpers, session lookup, jobs, CAS function help, the /api routes, library fetch
//   public/            the page (index.html, css/, js/)
//   vendor/            third-party libraries, fetched at start (not in Git)
//   data/              local only: tile layout and the function help copied from CAS (not in Git)

const http = require('http');
const { exec } = require('child_process');
const { PORT, HOST, PUBLIC_DIR, VENDOR_DIR, CAS_BASE, PUBLIC_TYPES, VENDOR_TYPES } = require('./server/config');
const { log } = require('./server/util');
const { fail, serveStatic } = require('./server/http');
const { findSession } = require('./server/session');
const { cleanup } = require('./server/jobs');
const { syncHelp } = require('./server/help');
const { api } = require('./server/api');
const { ensureVendor } = require('./server/get-vendor');

const server = http.createServer(async (req, res) => {
  try {
    // Only the local page may talk to this server (blocks DNS rebinding and other sites in the browser).
    if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return fail(res, 403, 'Forbidden host');
    if (req.method === 'POST') {
      const origin = req.headers.origin;
      if (origin && origin !== `http://${req.headers.host}`) return fail(res, 403, 'Forbidden origin');
      if (!/^application\/json/.test(req.headers['content-type'] || '')) return fail(res, 415, 'JSON only');
    }
    const url = new URL(req.url, `http://${req.headers.host}`);
    const p = url.pathname;
    if (p.startsWith('/api/')) return await api(req, res, url);
    if (req.method === 'GET') {
      if (p === '/' || p === '/index.html') return serveStatic(res, PUBLIC_DIR, 'index.html', PUBLIC_TYPES);
      if (p.startsWith('/css/') || p.startsWith('/js/')) return serveStatic(res, PUBLIC_DIR, decodeURIComponent(p.slice(1)), PUBLIC_TYPES);
      if (p.startsWith('/vendor/')) return serveStatic(res, VENDOR_DIR, decodeURIComponent(p.slice(8)), VENDOR_TYPES, { 'Cache-Control': 'public, max-age=86400' });
    }
    return fail(res, 404, 'Not found');
  } catch (e) {
    log('error', e.message);
    return fail(res, 500, e.message);
  }
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    // Most likely the dashboard is already running: just open it instead of failing.
    console.log(`The dashboard is already running on port ${PORT}; opening it. (set PORT to use another port, or stop the other node.exe to restart it)`);
    if (process.env.OPEN_BROWSER === '1') exec(`start "" "http://${HOST}:${PORT}/"`);
    return setTimeout(() => process.exit(0), 500);
  }
  console.error(e.message);
  process.exit(1);
});

// Fetch the pinned libraries first; the page opens only when they are ready (or could not be fetched).
console.log('Checking the third-party libraries ...');
ensureVendor().catch(e => console.error('Library check failed:', e.message)).then(() => server.listen(PORT, HOST, () => {
  const s = findSession();
  const url = `http://${HOST}:${PORT}/`;
  log(`CAS Lite at ${url}`);
  log(s ? `CAS session ${s.session}${s.alive === false ? ' (CAS process not running)' : ''}\n  jobs: ${s.jobs}` : `No CAS session found under ${CAS_BASE}`);
  try { cleanup(); } catch (e) { log('cleanup skipped:', e.message); }
  try { syncHelp(); } catch (e) { log('help copy skipped:', e.message); }
  if (process.env.OPEN_BROWSER === '1') exec(`start "" "${url}"`);
}));
