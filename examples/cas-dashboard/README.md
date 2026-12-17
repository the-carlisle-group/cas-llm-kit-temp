# CAS Lite dashboard (test app)

**Test app only. No validation was made.** This is a demo of what a browser page can do on top of the CAS Automation Listener. It has not been reviewed, tested against a validation set or approved for production, and it is not part of any CAS release. Do not rely on its numbers for decisions. Check anything that matters in CAS itself.

It also depends on the Automation Listener, which is **unreleased and for internal testing only**. See [../../instructions/automation-listener.md](../../instructions/automation-listener.md). Without a running listener the page opens but cannot show data.

## What it is

A small local web page that sends jobs to a CAS session and shows the results: overview charts, strat tables, comparisons, a data grid, a report builder, stored CAS reports and an expression editor with CAS function help. It has no CAS logic of its own. Every number comes from a CAS job, so the open CAS file is the source.

The dashboard is Windows only, uses no database and has no installer.

## Before you start

1. A CAS build that has the Automation Listener (Beta menu, **Automation Listener**).
2. Open a file in CAS, then start the listener. Leave its small window open.
3. Make sure the dashboard can see the session folder. It looks in `%LOCALAPPDATA%\CarlisleGroup\CAS 7.0\s_*\automation\jobs` and picks the session whose CAS process is running.

## Start

Double-click `start.cmd`. It opens `http://127.0.0.1:8765/` in your browser.

`start.cmd` always runs Node.js from `runtime\node.exe` in this folder. Any Node.js on the PATH or in a developer folder is ignored on purpose.

If `runtime\node.exe` is missing, `get-node.ps1` downloads a portable Node.js v22.17.1 (about 30 MB) from nodejs.org into `runtime\` and checks it against a SHA-256 pinned in the script first. To force a fresh download, delete `runtime\`.

`runtime\` is not stored in Git for that reason.

The first start also downloads the third-party libraries (about 15 MB, see below). They are kept in `vendor\` and are not stored in Git. Later starts need no internet access.

| Script | Use |
|---|---|
| `start.cmd` | Start the dashboard and open the browser |
| `restart.cmd` | Stop whatever is using the dashboard port and start again. Use it after editing `server.js` or anything in `server/` |
| `pack.cmd` | Make `cas-dashboard.zip` one folder up, including the portable Node.js and the libraries, to send to someone else. It leaves out the saved layout |

Settings are environment variables:

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `8765` | Port on 127.0.0.1 |
| `CAS_JOBS_DIR` | found automatically | Use this jobs folder instead of looking for a live session |
| `OPEN_BROWSER` | set by `start.cmd` | Set to `1` to open the browser when the server starts |
| `CAS_FILES_DIR` | found automatically | CAS `Files` folder to copy the function help from (see below) |

### Function help

The CAS function help in the editor is not stored in this repository. Every time the dashboard starts it copies `Resources\Misc\user-function-details` from CAS into `data\user-function-details`, replacing what was there. Functions that were added, changed or removed in CAS therefore match the installed CAS. It copies again if the CAS session changes while the dashboard is running.

The source is the first of these that has help files:

1. `CAS_FILES_DIR`, if set
2. The `Files` folder the running listener reports in `status.json` (`filesDir`)
3. The most recently updated CAS install under `C:\Program Files\CarlisleGroup`

The copy goes into a new folder first and is swapped in only when it is complete. A source with no help files is skipped, so a bad path never empties the help. If no source is found the editor has no function help. Start CAS and the listener, or set `CAS_FILES_DIR`, and open the page again. Do not edit files in `data\`; they are overwritten.

## Pages

| Page | What it does |
|---|---|
| Overview | KPI tiles and charts for the open file. Map your fields first (see below) |
| Strat tables | One and two dimension breakdowns |
| Compare | Two filters side by side |
| Data | Pulls rows to a grid. Can open one full record |
| Report builder | Builds a CAS Report and shows the HTML, PDF or Excel result |
| CAS reports | Runs stored CAS Report items |
| Expressions | Editor with CAS function help, runs an expression against the file |
| Activity | Every job sent, its request and result files |

`Ctrl+K` opens the command palette. The tile layout is saved in `data\layout.json`. Other settings, such as field mapping and saved views, are saved in the browser's local storage.

### Field mapping

The page was built around a loan file. It looks for common names such as `CURBAL`, `LOANID`, `STATE`, `AGE` and `LOANPURP`. If your file uses other names, set them in **Field mapping**. A page that shows no data usually has an unmapped field.

## Data and privacy

- The server listens on 127.0.0.1 only and rejects other hosts and origins. While it runs it makes no internet requests. The only network use is the one-time downloads of Node.js (`get-node.ps1`) and the libraries (`server/get-vendor.js`).
- It reads and writes only inside the session `automation\jobs` folder, plus its own `data\layout.json`. The browser keeps settings in local storage.
- **Data pulls write real records.** The Data page and some charts save CSV files of the open file in the job folder and load them in the browser. If the CAS file holds customer data, those CSV files hold it too. The `.gitignore` in this folder blocks CSV, Excel, PDF, HTML (except `index.html`), `request.json`, `result.json`, job folders and everything in `data\`, so these files cannot be committed by accident. If you add a new output type, add it there too.
- The dashboard deletes job folders it created that are more than a day old when it starts. It does not clean up folders made by anything else, and it does not clean up while it runs.
- Do not use it on a shared machine or expose the port.

## How it talks to CAS

Each action writes one job folder, `request.json` first as `request.tmp` and then renamed so the listener never reads a half-written file. The listener writes `result.json` and any output files next to it. The page uses only the file names that come back in `result.json`, never names built from the job `id`. For a multi-step job it reads each step's files in request order, including partial results. The rules are in [../../instructions/automation-listener.md](../../instructions/automation-listener.md).

## Layout

| Path | Content |
|---|---|
| `server.js` | Entry point. Starts the local server (no dependencies) and routes requests |
| `server/` | Server modules: `config.js` (settings), `http.js` (responses, static files), `session.js` (finds the CAS session), `jobs.js` (queue, results, cleanup), `help.js` (CAS function help copy), `api.js` (the `/api/` routes), `get-vendor.js` (library fetch), `util.js` |
| `public/index.html` | The page markup. It lists the script files in load order |
| `public/css/` | Styles. The files are loaded in the order `base`, `components`, `theme`, `additions`; later files override earlier ones |
| `public/js/` | Page code as plain scripts that share one global scope, so the load order in `index.html` matters. `core/` (state, server calls, CSV, export), `data/` (dictionary, aggregation), `components/` (charts, editors, dropdowns, side panel, command palette), `tabs/` (one file per tab), `main.js` (start) |
| `vendor.json` | The libraries to fetch, with exact versions and hashes (see below) |
| `data/` | Local only, not in Git. Holds the tile layout and the function help copied from CAS at start |
| `vendor/` | Third-party libraries fetched at start, not in Git |

To change the page, edit the files under `public/` and reload the browser. Changes to `server.js` or `server/` need `restart.cmd`.

## Third-party libraries

Each folder under `vendor/` keeps its own license file.

The libraries are not stored in this repository. `server/get-vendor.js` runs at every start (and is run by `pack.cmd`) and fetches any that are missing, to limit supply chain exposure:

- Each library is an exact version with the SHA-512 of its package pinned in `vendor.json`. Nothing is unpacked unless the download matches the hash, so a changed or tampered package is rejected. There are no version ranges.
- Downloads use HTTPS only, from the npm registry (and the SheetJS CDN for SheetJS, which no longer publishes current versions to npm).
- Only the files listed in `vendor.json` are extracted. No install scripts run, no dependencies are pulled in, and no `npm` is needed.
- A failed or rejected download keeps the existing copy and the dashboard still starts. The page then lacks that library (for example no code editor) until the next successful start.
- The pin is stored in `vendor\<name>\.pin`. Changing a version in `vendor.json` replaces that library on the next start.

To update a library, change `version`, `url` and `integrity` together (the `integrity` value is `dist.integrity` from the npm registry for that version) and test the page. The SheetJS hash was computed from the package downloaded from the SheetJS CDN, so it has no independent source to compare with.

Monaco is the plain npm build of 0.42.0-dev-20230906, the same version CAS uses. CAS ships its own repacked copy of it, so the files are not byte-identical. A basic editor, highlighting and editor-worker check gave the same results for both.

| Library | Version |
|---|---|
| Monaco Editor | 0.42.0-dev-20230906 |
| Apache ECharts | 5.5.1 |
| SheetJS (mini build) | 0.20.3 |
| SortableJS | 1.15.7 |

| Library | License |
|---|---|
| Apache ECharts | Apache 2.0 (see `NOTICE`) |
| Monaco Editor | MIT |
| SheetJS (mini build) | Apache 2.0 |
| SortableJS | MIT |
| Node.js (downloaded, not stored here) | MIT and others, see `runtime\LICENSE` after download |

## Limits

- Not validated and not supported.
- Windows only. Node.js 22 was used.
- One CAS session at a time. The listener runs jobs one after another, so large pulls on a big file can be slow.
- Changes to the listener can break the page. If a job fails, open **Activity** and read `result.json`.
