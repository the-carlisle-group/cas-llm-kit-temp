'use strict';
/* ---------- Monaco editors and CAS function help ---------- */
// Monaco and the other libraries are fetched at start into vendor\ (get-vendor.js); the CAS user function help is copied into data\user-function-details.
S.help = []; S.helpBy = {};
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });

const helpArgs = f => [...f.left.map(x => ['left', x]), ...f.right.map(x => ['right', x])];
const helpMd = f => {
  let m = '```\n' + f.syntax + '\n```\n' + (f.summary ? f.summary + '\n\n' : '') + `*${f.cat || 'Function'}*, returns ${f.result || 'a value'}`;
  const a = helpArgs(f); if (a.length) m += '\n\n' + a.map(([, x]) => `- \`${x.n}\`${x.o ? ' (optional)' : ''}: ${x.d}`).join('\n');
  if (f.examples[0] && f.examples[0].x) m += '\n\nExample: `' + f.examples[0].x + '`';
  return m;
};
// Insert text for a function: prefix functions get a snippet with their required arguments.
const helpSnippet = f => {
  const req = f.left.length ? [] : f.right.filter(x => !x.o);
  return req.length ? f.name + ' ' + req.map((x, i) => '${' + (i + 1) + ':' + String(x.n).replace(/[^\w]/g, '') + '}').join(' ') : f.name;
};

function defineThemes() {
  const rules = (fn, fld, kw, str, num) => [{ token: 'cas-func', foreground: fn }, { token: 'cas-field', foreground: fld, fontStyle: 'bold' }, { token: 'keyword', foreground: kw }, { token: 'string', foreground: str }, { token: 'number', foreground: num }];
  monaco.editor.defineTheme('cas-light', { base: 'vs', inherit: true, rules: rules('1f5fbf', '217346', '7a3fc4', 'b5530d', '0b6bcb'), colors: { 'editor.background': '#ffffff' } });
  monaco.editor.defineTheme('cas-dark', { base: 'vs-dark', inherit: true, rules: rules('7fb0ff', '2fd18b', 'c39bff', 'f0a96a', '7cc4ff'), colors: { 'editor.background': '#0f151c' } });
}

function registerCas() {
  if (!monaco.languages.getLanguages().some(l => l.id === 'cas')) monaco.languages.register({ id: 'cas' });
  (ED.disp || []).forEach(d => d.dispose());
  const fields = S.dict.map(f => f.name.toUpperCase()), live = S.help.filter(f => !f.obsolete);
  const ops = live.filter(f => /Relational|Logical/.test(f.cat)).map(f => f.name), funcs = live.map(f => f.name);
  monaco.languages.setLanguageConfiguration('cas', { brackets: [['(', ')']], autoClosingPairs: [{ open: '(', close: ')' }, { open: "'", close: "'", notIn: ['string'] }], surroundingPairs: [{ open: '(', close: ')' }, { open: "'", close: "'" }] });
  const d1 = monaco.languages.setMonarchTokensProvider('cas', {
    ignoreCase: false, fields, ops, funcs,
    tokenizer: { root: [
      [/'[^']*'/, 'string'], [/\d+(\.\d+)?/, 'number'],
      [/[A-Za-z_][A-Za-z0-9_]*/, { cases: { '@fields': 'cas-field', '@ops': 'keyword', '@funcs': 'cas-func', '@default': 'identifier' } }],
      [/[()]/, '@brackets']
    ] }
  });
  const inString = (model, pos) => (model.getValueInRange({ startLineNumber: pos.lineNumber, startColumn: 1, endLineNumber: pos.lineNumber, endColumn: pos.column }).match(/'/g) || []).length % 2 === 1;
  const d2 = monaco.languages.registerCompletionItemProvider('cas', {
    provideCompletionItems(model, pos) {
      if (inString(model, pos)) return { suggestions: [] };
      const w = model.getWordUntilPosition(pos), range = { startLineNumber: pos.lineNumber, endLineNumber: pos.lineNumber, startColumn: w.startColumn, endColumn: w.endColumn };
      const K = monaco.languages.CompletionItemKind, up = w.word && w.word === w.word.toUpperCase();
      const fs = S.dict.map(f => ({ label: f.name.toUpperCase(), kind: K.Field, detail: f.type || 'Field', documentation: f.description || f.title || '', insertText: f.name.toUpperCase(), range, sortText: (up ? '0' : '2') + f.name.toUpperCase() }));
      const fn = live.map(f => ({ label: f.name, kind: K.Function, detail: f.syntax, documentation: { value: helpMd(f) }, insertText: helpSnippet(f), insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet, filterText: f.name + ' ' + f.alias, range, sortText: (up ? '2' : '0') + f.name }));
      return { suggestions: [...fs, ...fn] };
    }
  });
  const d3 = monaco.languages.registerHoverProvider('cas', {
    provideHover(model, pos) {
      const w = model.getWordAtPosition(pos); if (!w || inString(model, pos)) return null;
      const range = { startLineNumber: pos.lineNumber, endLineNumber: pos.lineNumber, startColumn: w.startColumn, endColumn: w.endColumn };
      const f = S.helpBy[w.word]; if (f) return { range, contents: [{ value: '**' + f.name + '**' + (f.alias ? ' (' + f.alias + ')' : '') }, { value: helpMd(f) }, { value: '*Double-click the name for the full help.*' }] };
      const fld = S.byName[w.word.toUpperCase()] || S.byName[w.word]; if (fld) return { range, contents: [{ value: '**' + fld.name.toUpperCase() + '** (' + (fld.type || 'field') + ')' }, { value: fld.description || fld.title || '' }, { value: '*Double-click the name for the field details.*' }] };
      return null;
    }
  });
  ED.disp = [d1, d2, d3];
}

function mkEditor(host, ta, minH, maxH, onRun) {
  const ed = monaco.editor.create(host, {
    value: ta.value, language: 'cas', theme: document.documentElement.dataset.theme === 'dark' ? 'cas-dark' : 'cas-light',
    minimap: { enabled: false }, lineNumbers: 'off', glyphMargin: false, folding: false, lineDecorationsWidth: 8, lineNumbersMinChars: 0,
    scrollBeyondLastLine: false, overviewRulerLanes: 0, hideCursorInOverviewRuler: true, overviewRulerBorder: false, renderLineHighlight: 'none',
    fontSize: 13, fontFamily: '"Cascadia Mono", Consolas, monospace', wordWrap: 'on', automaticLayout: true, fixedOverflowWidgets: true,
    padding: { top: 7, bottom: 7 }, scrollbar: { vertical: 'auto', horizontal: 'hidden', useShadows: false }, contextmenu: false,
    quickSuggestions: { other: true, comments: false, strings: false }, suggestOnTriggerCharacters: true, tabCompletion: 'on', ariaLabel: ta.id,
    suggest: { matchOnWordStartOnly: false }   // typed text matches anywhere in a name (BAL finds CURBAL), not only from its start
  });
  ta.hidden = true; host.hidden = false;
  const fit = () => { host.style.height = Math.max(minH, Math.min(maxH, ed.getContentHeight())) + 'px'; ed.layout(); };
  ed.onDidContentSizeChange(fit); fit();
  ed.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, onRun);
  // double-click a function or field name: full help in the side panel
  ed.onMouseDown(e => {
    if (e.event.detail !== 2 || !e.target.position) return;
    const w = ed.getModel().getWordAtPosition(e.target.position); if (w) showWord(w.word);
  });
  ed.addAction({ id: 'cas.help', label: 'Show the full help for the word', keybindings: [monaco.KeyMod.Alt | monaco.KeyCode.F1], run: () => { const p = ed.getPosition(), w = p && ed.getModel().getWordAtPosition(p); if (w) showWord(w.word); } });
  return ed;
}

async function initEditors() {
  const info = await http('/api/monaco');
  if (!info.installed) throw new Error('Monaco is not in the vendor folder. It is fetched when the dashboard starts, so start it again with an internet connection (see the start window for the reason)');
  const [help] = await Promise.all([http('/api/help'), loadScript('/vendor/monaco/vs/loader.js')]);
  S.help = help; S.helpBy = Object.fromEntries(help.map(f => [f.name, f]));
  drawHelpList();
  if (info.worker) self.MonacoEnvironment = { getWorker: () => new Worker(info.worker, { type: 'module' }) };
  await new Promise((ok, no) => { require.config({ paths: { vs: '/vendor/monaco/vs' } }); require(['vs/editor/editor.main'], ok, no); });
  defineThemes(); registerCas();
  ED.filter = mkEditor($('#filterMon'), $('#filter'), 38, 150, loadData);
  ED.expr = mkEditor($('#exprMon'), $('#expr'), 84, 240, runExpr);
  drawCStats();     // custom report columns: swap their plain boxes for the CAS editor
}

function drawHelpList() {
  const q = $('#hsearch').value.trim().toLowerCase();
  const list = S.help.filter(f => !q || (f.name + ' ' + f.alias + ' ' + f.summary + ' ' + f.cat + ' ' + f.kw).toLowerCase().includes(q));
  $('#helpCount').textContent = S.help.length ? `${list.length} of ${S.help.length}` : 'help not available';
  $('#hlist').innerHTML = '<table>' + list.map(f => `<tr data-n="${esc(f.name)}" class="${S.hsel === f.name ? 'on' : ''}"><td><b>${esc(f.name)}</b></td><td><small>${esc(f.summary)}</small></td><td><span class="tag">${esc(f.cat)}</span></td></tr>`).join('') + '</table>';
}
function drawHelpDetail(name) {
  const f = S.helpBy[name]; if (!f) return;
  S.hsel = name; drawHelpList(); $('#hdetail').innerHTML = helpHtml(f);
}
function helpHtml(f) {
  const args = helpArgs(f).map(([side, x]) => `<tr><td><code>${esc(x.n)}</code></td><td>${esc(side)}${x.o ? ', optional' : ''}</td><td>${esc((x.t || []).join(' / '))}</td><td>${esc(x.d)}</td></tr>`).join('');
  const ul = a => a.length ? '<ul>' + a.map(t => `<li>${esc(t)}</li>`).join('') + '</ul>' : '';
  return `<div class="hd"><h3>${esc(f.name)} <span class="tag">${esc(f.cat)}</span>${f.alias ? ` <small>${esc(f.alias)}</small>` : ''}${f.obsolete ? ' <span class="badge error">obsolete</span>' : ''}</h3>`
    + `<pre>${esc(f.syntax)}</pre><p><button class="chip" data-ins="${esc(f.name)}">Insert the name into the expression</button></p><p>${esc(f.summary)}</p>${f.desc ? `<p class="hint">${esc(f.desc)}</p>` : ''}`
    + `<p class="hint">Returns ${esc(f.result || 'a value')}</p>`
    + (args ? `<table class="mini"><tr><td><b>Argument</b></td><td><b>Side</b></td><td><b>Type</b></td><td><b>Description</b></td></tr>${args}</table>` : '')
    + (f.examples.length ? '<h4>Examples</h4>' + f.examples.map(x => `<div class="ex"><button class="chip" data-use="${esc(x.x)}">Use</button> <code>${esc(x.x)}</code>${x.d ? ` <small>${esc(x.d)}</small>` : ''}</div>`).join('') : '')
    + (f.tips.length ? '<h4>Tips</h4>' + ul(f.tips) : '') + (f.mistakes.length ? '<h4>Common mistakes</h4>' + ul(f.mistakes) : '') + '</div>';
}
$('#hsearch').addEventListener('input', drawHelpList);
$('#hlist').addEventListener('click', e => { const r = e.target.closest('tr[data-n]'); if (r) drawHelpDetail(r.dataset.n); });
