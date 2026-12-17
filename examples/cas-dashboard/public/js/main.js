'use strict';
/* ---------- start ---------- */
(async function boot() {
  setFilter(store.get('filter', '')); $('#limit').value = store.get('limit2', 0);
  drawViews(''); drawExprFav(); drawExprOut(); updExprScope();
  drawActivity(); await pollStatus(); setInterval(pollStatus, 3000);
  if (!S.status || !S.status.found) { notice(S.status ? 'No CAS session with an automation folder was found. Start CAS, open a file and start the Automation Listener. Jobs wait in the folder until it runs.' : 'The dashboard server is not reachable.', 'err'); }
  if (tabFromHash()) gotoTab(tabFromHash());      // open the tab named in the URL
  const editors = initEditors().catch(e => { console.warn('Editor features unavailable:', e); $('#helpCount').textContent = 'help unavailable: ' + e.message; });
  try {
    notice('Reading the data dictionary from CAS (the Automation Listener must be running)...', 'info');
    await loadDictionary(); detectMapping(); drawMapping(); drawPresets(); drawStats(); drawExprChips(); drawFieldList(); drawSelected();
    editors.then(() => { if (window.monaco && ED.expr) registerCas(); });   // add the field names to completion and colouring
    await loadData();
  } catch (e) { notice('Could not read the data dictionary: ' + e.message, 'err'); }
})();
