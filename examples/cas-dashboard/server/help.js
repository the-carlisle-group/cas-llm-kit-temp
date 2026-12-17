'use strict';
// CAS user function help: copied from the installed CAS, never stored in this repository.
// Every start mirrors <CAS Files>\Resources\Misc\user-function-details into data\, so functions that were
// added, changed or removed in CAS show up here too. Source order: CAS_FILES_DIR, the Files folder the live
// listener reports in status.json (filesDir), then the newest CAS install under Program Files.
const fs = require('fs');
const path = require('path');
const { DATA_DIR } = require('./config');
const { log, readJson } = require('./util');
const { findSession } = require('./session');

const HELP_DIR = path.join(DATA_DIR, 'user-function-details');
const HELP_REL = path.join('Resources', 'Misc', 'user-function-details');
let helpSession = null, helpTried = 0;
let helpCache = { at: -1, value: [] };

function helpSources() {
  const files = [];
  if (process.env.CAS_FILES_DIR) files.push(process.env.CAS_FILES_DIR);
  const s = findSession();
  if (s) { try { const d = readJson(path.join(s.auto, 'status.json')).filesDir; if (typeof d === 'string' && d) files.push(d); } catch { /* no status yet */ } }
  const installs = [];
  for (const base of [process.env.ProgramFiles, process.env['ProgramFiles(x86)']].filter(Boolean)) {
    const root = path.join(base, 'CarlisleGroup');
    let names = []; try { names = fs.readdirSync(root); } catch { /* not installed here */ }
    for (const n of names) {
      const dir = path.join(root, n, 'Files');
      try { installs.push({ dir, at: fs.statSync(path.join(dir, HELP_REL)).mtimeMs }); } catch { /* not a CAS folder */ }
    }
  }
  installs.sort((a, b) => b.at - a.at).forEach(i => files.push(i.dir));
  return [...new Set(files.map(d => path.resolve(d)))].map(d => path.join(d, HELP_REL));
}

function syncHelp() {
  helpTried = Date.now();
  for (const src of helpSources()) {
    let names; try { names = fs.readdirSync(src).filter(f => f.toLowerCase().endsWith('.json')); } catch { continue; }
    if (!names.length) continue;   // never replace the copy with nothing
    const tmp = HELP_DIR + '.new';
    try {
      fs.rmSync(tmp, { recursive: true, force: true });
      fs.mkdirSync(tmp, { recursive: true });
      for (const f of names) fs.copyFileSync(path.join(src, f), path.join(tmp, f));
      fs.rmSync(HELP_DIR, { recursive: true, force: true });   // removes functions CAS no longer has
      fs.renameSync(tmp, HELP_DIR);
      helpCache = { at: -1, value: [] };
      const s = findSession(); helpSession = s ? s.session : '';
      log(`copied ${names.length} user function help files from ${src}`);
      return true;
    } catch (e) { log('help copy failed:', e.message); }
  }
  log('no CAS Files folder found for the function help; set CAS_FILES_DIR or start CAS and the listener');
  return false;
}

// Called for each help request: copies again when nothing was copied yet or the CAS session changed.
function ensureHelp() {
  const s = findSession(), now = helpSession === null;
  if ((now || (s && s.session !== helpSession)) && Date.now() - helpTried > 10000) syncHelp();
}

// The help files reduced to what the editor needs.
function loadHelp() {
  let at = -1; try { at = fs.statSync(HELP_DIR).mtimeMs; } catch { return []; }
  if (at === helpCache.at) return helpCache.value;
  const text = d => Array.isArray(d) ? d.filter(x => x && x.type === 'string').map(x => x.text).join(' ') : String(d || '');
  const args = a => (Array.isArray(a) ? a : []).map(x => ({ n: x.name, o: !!x.optional, t: x.dataType || [], i: x.inputType || [], d: x.description || '', def: x.default }));
  const out = [];
  for (const f of fs.readdirSync(HELP_DIR)) {
    if (!f.endsWith('.json')) continue;
    try {
      const j = readJson(path.join(HELP_DIR, f)), g = j.llmGuidance || {};
      out.push({
        name: j.name, alias: j.alias || '', cat: (j.category || []).join(', '), summary: j.summary || '', syntax: j.syntax || j.name,
        desc: text(j.description), left: args(j.leftArgs), right: args(j.rightArgs), result: (j.resultType || []).join(' / '),
        examples: (j.examples || []).slice(0, 4).map(e => ({ d: e.description || '', x: e.expression || '' })),
        tips: (g.tips || []).slice(0, 3), mistakes: (g.commonMistakes || []).slice(0, 3), obsolete: !!j.obsolete, topic: j.helpTopic || '',
        kw: [].concat(j.keywords || [], g.intentPatterns || []).join(' ')
      });
    } catch (e) { log('help file skipped', f, e.message); }
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  helpCache = { at, value: out };
  log(`loaded help for ${out.length} functions`);
  return out;
}

module.exports = { syncHelp, ensureHelp, loadHelp };
