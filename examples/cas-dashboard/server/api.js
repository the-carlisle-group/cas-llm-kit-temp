'use strict';
// The /api/ routes. Routes in `open` work without a CAS session; routes in `session` need one (503 otherwise).
const fs = require('fs');
const path = require('path');
const { DATA_DIR, VENDOR_DIR, CAS_BASE, KINDS, FILE_TYPES, FOLDER_RE, ID_RE, FILE_RE } = require('./config');
const { log, isDir, readJson, stamp } = require('./util');
const { send, fail, readBody } = require('./http');
const { findSession } = require('./session');
const { outputFiles, queueAhead } = require('./jobs');
const { ensureHelp, loadHelp } = require('./help');

// ---- routes that need no CAS session ----
const help = ({ res }) => { ensureHelp(); return send(res, 200, loadHelp()); };

const monaco = ({ res }) => {
  let w = ''; try { w = fs.readdirSync(path.join(VENDOR_DIR, 'monaco', 'vs', 'assets')).find(f => /^editor\.worker-.*\.js$/.test(f)) || ''; } catch { /* not fetched yet */ }
  return send(res, 200, { installed: fs.existsSync(path.join(VENDOR_DIR, 'monaco', 'vs', 'loader.js')), worker: w ? '/vendor/monaco/vs/assets/' + w : '' });
};

const status = ({ res, s }) => {
  if (!s) return send(res, 200, { found: false, base: CAS_BASE });
  let st = null;
  try { st = readJson(path.join(s.auto, 'status.json')); } catch { /* not written yet */ }
  return send(res, 200, { found: true, session: s.session, jobsDir: s.jobs, alive: s.alive, status: st });
};

// Tile layout of the Overview, kept in data\layout.json so it travels with the folder (needs no CAS session).
const LAYOUT_FILE = path.join(DATA_DIR, 'layout.json');
const getLayout = ({ res }) => {
  let layout = null; try { layout = readJson(LAYOUT_FILE); } catch { /* none saved yet */ }
  return send(res, 200, { layout });
};
const postLayout = async ({ req, res }) => {
  const body = JSON.parse(await readBody(req)), ids = a => (Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(x)).slice(0, 100);
  const layout = { order: ids(body.order), hidden: ids(body.hidden), wide: ids(body.wide) };
  fs.mkdirSync(path.dirname(LAYOUT_FILE), { recursive: true });
  fs.writeFileSync(LAYOUT_FILE, JSON.stringify(layout, null, 2), 'utf8');
  return send(res, 200, { layout });
};

// ---- routes that need a CAS session ----
const postJob = async ({ req, res, s }) => {
  const body = JSON.parse(await readBody(req));
  const id = String(body.id || '');
  const request = body.request;
  if (!ID_RE.test(id)) return fail(res, 400, 'Bad job id');
  if (!request || typeof request !== 'object' || !KINDS.includes(request.kind)) return fail(res, 400, 'Bad job kind');
  request.id = id;
  const folder = `${stamp()}-${Math.floor(Math.random() * 65536).toString(16).padStart(4, '0')}-${id}`;
  const dir = path.join(s.jobs, folder);
  fs.mkdirSync(dir);
  // Write under another name, then rename: the listener must never see a half-written request.json.
  fs.writeFileSync(path.join(dir, 'request.tmp'), JSON.stringify(request), 'utf8');
  fs.renameSync(path.join(dir, 'request.tmp'), path.join(dir, 'request.json'));
  log(`job ${folder} (${request.kind})`);
  return send(res, 200, { folder, id });
};

const getJob = ({ res, s, m }) => {
  const folder = m[1];
  if (!FOLDER_RE.test(folder)) return fail(res, 400, 'Bad folder');
  const dir = path.join(s.jobs, folder);
  if (!isDir(dir)) return fail(res, 404, 'Job folder not found');
  const rp = path.join(dir, 'result.json');
  if (fs.existsSync(rp)) {
    try {
      const result = readJson(rp);
      const files = outputFiles(result);
      return send(res, 200, { done: true, result, files });
    } catch { /* result.json is still being written */ }
  }
  return send(res, 200, { done: false, ahead: queueAhead(s.jobs, folder) });
};

const getFile = ({ res, url, s, m }) => {
  const [, folder, name] = m;
  const ext = path.extname(name).slice(1).toLowerCase();
  if (!FOLDER_RE.test(folder) || !FILE_RE.test(name) || !FILE_TYPES[ext]) return fail(res, 400, 'Bad file');
  const full = path.join(s.jobs, folder, name);
  if (!fs.existsSync(full)) return fail(res, 404, 'File not found');
  const extra = url.searchParams.has('download') ? { 'Content-Disposition': `attachment; filename="${name}"` } : {};
  return send(res, 200, fs.readFileSync(full), FILE_TYPES[ext], extra);
};

const open = [
  ['GET', /^\/api\/help$/, help],
  ['GET', /^\/api\/monaco$/, monaco],
  ['GET', /^\/api\/status$/, status],
  ['GET', /^\/api\/layout$/, getLayout],
  ['POST', /^\/api\/layout$/, postLayout]
];
const session = [
  ['POST', /^\/api\/job$/, postJob],
  ['GET', /^\/api\/job\/([^/]+)$/, getJob],
  ['GET', /^\/api\/file\/([^/]+)\/([^/]+)$/, getFile]
];

async function api(req, res, url) {
  const s = findSession();
  const run = async list => {
    for (const [method, re, handler] of list) {
      const m = req.method === method && re.exec(url.pathname);
      if (m) { await handler({ req, res, url, s, m }); return true; }
    }
    return false;
  };
  if (await run(open)) return;
  if (!s) return fail(res, 503, 'No CAS session with an automation folder was found. Start CAS and the Automation Listener.');
  if (await run(session)) return;
  return fail(res, 404, 'Unknown request');
}

module.exports = { api };
