// Fetches the third-party libraries listed in vendor.json into .\vendor.
// Supply chain rules: every library is an exact version, downloaded over HTTPS only, and its package must match the
// SHA-512 pinned in vendor.json before a single file is kept. Only the files named in the manifest are extracted
// (no install scripts are run, no dependencies are pulled in). A failed or tampered download leaves the old copy alone.
// Runs at dashboard start (server.js); can also be run on its own: node server/get-vendor.js
'use strict';
const https = require('https');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const { ROOT, VENDOR_DIR: VENDOR } = require('./config');
const MAX_PACKAGE = 60 * 1024 * 1024;      // compressed download limit
const MAX_UNPACKED = 400 * 1024 * 1024;    // unpacked limit (the Monaco package is about 90 MB)

function download(url, hops = 0) {
  return new Promise((ok, no) => {
    if (!/^https:\/\//.test(url)) return no(new Error('Only https downloads are allowed: ' + url));
    const req = https.get(url, { headers: { 'User-Agent': 'cas-dashboard-get-vendor' }, timeout: 60000 }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        if (hops >= 3) return no(new Error('Too many redirects: ' + url));
        return ok(download(new URL(res.headers.location, url).href, hops + 1));   // the next hop must also be https
      }
      if (res.statusCode !== 200) { res.resume(); return no(new Error(`HTTP ${res.statusCode} for ${url}`)); }
      const parts = []; let n = 0;
      res.on('data', c => { n += c.length; if (n > MAX_PACKAGE) { req.destroy(new Error('Download is larger than expected: ' + url)); } else parts.push(c); });
      res.on('end', () => ok(Buffer.concat(parts)));
      res.on('error', no);
    });
    req.on('timeout', () => req.destroy(new Error('Timed out: ' + url)));
    req.on('error', no);
  });
}

// SRI check: "sha512-<base64>" is compared with the hash of the bytes that were downloaded.
function checkIntegrity(buf, integrity) {
  const m = /^sha512-([A-Za-z0-9+/]+=*)$/.exec(integrity || '');
  if (!m) throw new Error('vendor.json needs a sha512-... integrity value');
  const got = crypto.createHash('sha512').update(buf).digest('base64');
  if (got !== m[1]) throw new Error(`integrity mismatch (expected sha512-${m[1].slice(0, 16)}..., got sha512-${got.slice(0, 16)}...)`);
}

// Minimal tar reader (ustar, GNU long names, pax paths). Yields only regular files.
function* untar(buf) {
  const str = (b, o, l) => { const s = b.subarray(o, o + l); const z = s.indexOf(0); return s.subarray(0, z < 0 ? s.length : z).toString('utf8'); };
  let off = 0, longName = null, paxPath = null;
  while (off + 512 <= buf.length) {
    const h = buf.subarray(off, off + 512);
    if (h.every(b => b === 0)) return;
    let name = str(h, 0, 100);
    const size = parseInt(str(h, 124, 12).trim() || '0', 8), type = h[156] === 0 ? '0' : String.fromCharCode(h[156]);
    if (!Number.isFinite(size) || off + 512 + size > buf.length) throw new Error('the package is truncated or damaged');
    if (str(h, 257, 5) === 'ustar' && str(h, 345, 155)) name = str(h, 345, 155) + '/' + name;
    const data = buf.subarray(off + 512, off + 512 + size);
    off += 512 + Math.ceil(size / 512) * 512;
    if (type === 'L') { longName = str(data, 0, data.length); continue; }
    if (type === 'x') { const m = /(?:^|\n)\d+ path=([^\n]*)/.exec(data.toString('utf8')); paxPath = m ? m[1] : null; continue; }
    if (type === 'g') continue;
    if (longName) { name = longName; longName = null; }
    if (paxPath) { name = paxPath; paxPath = null; }
    if (type === '0') yield { name, data };
  }
}

// Maps a tar entry name to its path inside the library folder, or null when the manifest does not ask for it.
function destFor(name, files) {
  for (const f of files) {
    const hit = f.from.endsWith('/') ? name.startsWith(f.from) : name === f.from;
    if (!hit) continue;
    const rel = f.from.endsWith('/') ? f.to + name.slice(f.from.length) : f.to;
    if (path.isAbsolute(rel) || rel.split(/[\\/]/).includes('..')) throw new Error('unsafe path in package: ' + name);
    return rel;
  }
  return null;
}

async function fetchLib(lib) {
  const dir = path.join(VENDOR, lib.name), pinFile = path.join(dir, '.pin');
  let pinned = ''; try { pinned = fs.readFileSync(pinFile, 'utf8').trim(); } catch { /* not fetched yet */ }
  const ready = lib.require.every(r => fs.existsSync(path.join(dir, r)));
  if (pinned === lib.integrity && ready) return false;

  console.log(`  fetching ${lib.name} ${lib.version} ...`);
  const tgz = await download(lib.url);
  checkIntegrity(tgz, lib.integrity);                       // nothing is unpacked before this passes
  const tar = zlib.gunzipSync(tgz, { maxOutputLength: MAX_UNPACKED });
  const next = path.join(VENDOR, `.${lib.name}.new`), old = path.join(VENDOR, `.${lib.name}.old`);
  fs.rmSync(next, { recursive: true, force: true });
  let count = 0;
  try {
    for (const e of untar(tar)) {
      const rel = destFor(e.name, lib.files);
      if (rel === null) continue;
      const out = path.resolve(next, rel);
      if (!out.startsWith(next + path.sep)) throw new Error('unsafe path in package: ' + e.name);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, e.data);
      count++;
    }
    for (const r of lib.require) if (!fs.existsSync(path.join(next, r))) throw new Error(`${r} is missing from the package`);
    fs.writeFileSync(path.join(next, '.pin'), lib.integrity + '\n');   // last, so a partial copy is never taken as complete
  } catch (e) { fs.rmSync(next, { recursive: true, force: true }); throw e; }
  fs.rmSync(old, { recursive: true, force: true });
  if (fs.existsSync(dir)) fs.renameSync(dir, old);
  fs.renameSync(next, dir);
  fs.rmSync(old, { recursive: true, force: true });
  console.log(`  ${lib.name} ${lib.version}: ${count} files`);
  return true;
}

// Fetches every library that is missing or whose pin changed. Returns the names that failed (empty when all is ready).
async function ensureVendor() {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'vendor.json'), 'utf8'));
  fs.mkdirSync(VENDOR, { recursive: true });
  const failed = [];
  for (const lib of manifest.libs) {
    try { await fetchLib(lib); }
    catch (e) { failed.push(lib.name); console.error(`  ${lib.name}: not installed (${e.message}). Existing files, if any, were left as they are.`); }
  }
  return failed;
}

module.exports = { ensureVendor };
if (require.main === module) ensureVendor().then(f => process.exit(f.length ? 1 : 0));
