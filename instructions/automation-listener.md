# Instruction set: CAS Automation Listener (live session)

**STATUS: EXPERIMENTAL. NOT RELEASED. INTERNAL TESTING ONLY.**
The Automation Listener is not part of any released CAS version and may not be available in the user's CAS. Do not assume it exists. Use this set only when the user says a listener is running, or asks for it by name. If no session folder or `status.json` is found, say the listener is not available and use the normal workflow. Anything below may change without notice.

Apply `CAS-LLM-Instructions.md` first. Then apply `instructions/expressions.md` to every expression you send. This set adds the rules for running work against a live CAS session through the listener, so an expression, data pull or report can be tested instead of only written.

## What it is

The listener runs inside a CAS session and shows a small "Automation Listener (Experimental)" window. The user starts it; you cannot. It watches a folder for job files, runs each job against the file open in that CAS session and writes the answer next to the request. It runs in the same sandbox as CAS scripting, so an expression behaves as it would in a script.

You need two abilities: write files and read files in the session folder. If your tool cannot do both, say so and fall back to the normal workflow (write the answer, tell the user to test it in CAS). Never claim a job ran when you did not see a `result.json`.

## Find the session

Sessions are folders `s_*` under `%LOCALAPPDATA%\CarlisleGroup\CAS 7.0\`. A listener creates:

```
s_<id>\automation\
  status.json
  jobs\<job folder>\request.json
  jobs\<job folder>\result.json     written by CAS
  jobs\<job folder>\<guid>.csv|html|pdf|xlsx     generated files
```

- Pick the session whose `automation\status.json` was updated most recently and whose `pid` is a running CAS process. More than one may exist. If it is unclear, ask the user which session to use.
- Read `status.json` before every job. Fields: `state` (`idle`, `busy`, `stopped`), `current` (job folder being run), `busySince`, `updated` (UTC), `currentFile` (open CAS file, full path), `records` (record count of the open file), `readOnly`, `casVersion`, `filesDir` (CAS Files folder; help is under it), `pid`.
- Do not send a job when `state` is `stopped`, when `currentFile` is empty, or when `updated` is old (the listener may have been closed). Tell the user what you saw.
- Check `currentFile` is the file the user means. The listener runs on whatever file is open, not on the one you assume.

## Send a job

1. Create a new folder under `jobs\`. Names are processed in sorted order, so use a sortable name such as `20261216-153000-001`. Never reuse a folder that already has a `result.json`.
2. Write the complete request to `request.tmp` in that folder, close the file, then rename it to `request.json` in the same folder. Never write or copy directly to `request.json`. The listener can try to read it as soon as it appears, while the file is still locked or the JSON is incomplete. This is especially important for large report definitions.
3. Wait for `result.json` in the same folder. It appears when the job is done. Poll about once a second. A job can take a while on a large file; stop after a reasonable limit and tell the user, do not retry blindly.
4. Read `result.json`. Delete nothing; the user may want the folder.

The listener runs one job at a time, oldest folder first. Jobs queued ahead of yours delay yours.

## Request

JSON with these properties on every kind:

| Property | Meaning |
|----------|---------|
| `id` | Required label copied to the result. It does not determine the output filename. |
| `kind` | One of the kinds below. Required. |
| `base` | Optional. `file` (default) runs on all records of the open file. `selection` runs on the records flagged by the enabled selection criteria. |

### Kinds

| `kind` | Properties | What it does |
|--------|------------|--------------|
| `dictionary` | none | Returns the data dictionary of the open file. Do this first when you need real field names. |
| `objects` | optional `type` (for example `CAS Report`) | Lists the CAS items in the file: `name`, `type`, `path`. |
| `expression` | `expression`; optional `select` (list of CAS conditions that must all be true), optional `check` (`true` returns only whether it ran) | Evaluates a CAS expression over the records and returns the value. |
| `data` | `fields` (list of field names); optional `select`, optional `limit` (positive: first N rows, negative: last N rows, zero: no rows) | Saves a CSV and returns the row count and columns. |
| `report` | `item` (full path from `objects`); optional `output` (`HTML` default, `PDF`, `EXCEL`) | Runs a stored CAS Report item and saves an HTML, PDF or XLSX file. |
| `define` | `type` (`CAS Report` only); `fields` (`*` or a list of names or objects); optional `name`, `subTitle`, `sheetName`, `emptyItemsText`, `emptyItemsInclude`, `columnStats`, `exclude`, `itemDefaults`, `output` | Builds a report from the request, runs it and saves the file. Nothing is stored in the CAS file. |
| `steps` | `steps` (list of requests, each with its own `id` and `kind`) | Runs the steps in order and returns one result per step. A step cannot be `steps`. |

Details for `define`:

- `columnStats` is a list of `{desc, expression, format}` objects, each optionally with `condition`, `sort`, `align`. They apply to every item.
- `fields` entries can be a name or `{"field": name, ...item options}`. `itemDefaults` holds item options applied to every item. Item options: `title`, `itemTitle`, `format`, `selection`, `condition`, `footnote`, `keepEmptyRows`, `apply` (`Yes`, `No`, `Yes - With Condition`), `totalRow` (true, false or a label), `top` (`{basedOn, count, excludeOther, otherLabel}` or false), `range` (`none`, `auto`, `date`, or an object), `summary` (list of `{desc, expression, format}`), `autoSummary` (false drops Min, Max, Average), `columnStats` with `statsMode` (`after` default, `before`, `replace`).
- Use the rules in `instructions/report.md` for column statistics, formats and ranges. The listener is a way to run them, not different rules.

Example, one expression with a check on a selection:

```json
{
  "id": "t1",
  "kind": "expression",
  "expression": "sum BALANCE",
  "select": ["STATE eq 'TX'"]
}
```

## Result

`result.json` has:

| Property | Meaning |
|----------|---------|
| `id`, `kind` | Copied from the request. |
| `status` | `ok`, `error`, `skipped`, `timeout` or `interrupted`. For `steps`: `ok`, `partial` or `error`. |
| `value` | The answer (see `type` and `shape`). Empty on error. |
| `type`, `shape` | `type` is `numeric`, `text`, `object` or `none`. `shape` is `scalar`, `vector`, `table` or `none`. |
| `error` | Message text or message lines when `status` is `error`. |
| `files` | Generated filenames relative to the job folder. Each output gets a fresh GUID. Always use the returned names, never construct them from `id`. |
| `records` | On `expression`: records the expression ran over. |
| `stats.runMs` | Milliseconds the job took. |

## Rules

1. Report only what `result.json` and the generated files contain. Quote the value and the `records` count. Do not round, summarize away or invent values, and never invent field names. Get names from a `dictionary` job or from the user.
2. Say the result came from a live session, and name the file (`currentFile`) and `casVersion` it ran on. Say that it ran on that data only.
3. On `status` other than `ok`, show the `error` text exactly, then fix the cause using `instructions/debugging.md`. Do not retry the same request unchanged. Allow at most three attempts, then stop and ask.
4. Start with `check: true` for an unproven expression on a big file, or run it with a `select` that limits records, before running over everything.
5. For `data`, `report` and `define`, join each entry in `files` to the job folder. For `steps`, read each step's `files` from `value` in request order, even for a `partial` result. The parent `files` can be empty. Two steps with the same `id` still have separate files in the same folder. Do not supply `path`, `runKey` or `fileRef` in a step. Tell the user where the files are. Do not read customer record files into the conversation unless the user asked you to. A CSV from `data` contains customer data: summarize shape and columns, show rows only if asked.
6. Do not run jobs that the user did not ask for. A job only reads the open file and writes into its job folder, but it can be slow and it uses the user's CAS session.
7. Do not edit anything outside `automation\jobs\`. Do not edit `status.json`. Do not touch the CAS files.
8. A result is evidence for that data only. When you hand over the final expression, still list its sources as the normal rules require, and say it was tested live (or not).
