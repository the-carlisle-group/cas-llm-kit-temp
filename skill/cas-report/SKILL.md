---
name: cas-report
description: "Create a complete CAS Report as JSON (needs CAS 7.0.508 or later): report title and output type, report-level column statistics shared by all items, Report Items by field with ranges and top N, items that inherit, add to or replace the shared column statistics, and optional partition, summary edit, cross tab and multilevel pooling items. Also creates a standalone Cross Tab or Multilevel Pooling report as JSON, and report items that run a saved one. Use when the user asks to build, generate or draft a CAS report, a report with several breakdowns, or report JSON. In a CAS context includes portfolio breakdowns, loan stratification reports, pool summaries, crosstab and MLP. Not for a single expression or paste-ready columns."
---

Kit version: 2026-12-15-78c9340129

CAS documentation: 7.0 snapshot 4e40aab600. Build date (UTC): 2026-12-15.

Report JSON requires CAS 7.0.508 or later.

# CAS Report (JSON)

Read `instructions/rules.md` first. It holds the general CAS rules: use only the documentation, never guess. Then apply `instructions/expressions.md` to every expression and `instructions/column-stats.md` to every column statistic. This set adds the rules for producing a complete CAS Report as JSON. The JSON skeletons to copy are in `instructions/report-templates.md`.

## Requirements

- The JSON works only in CAS version 7.0.508 or later. Tell the user this every time you hand over a report. Older versions cannot read it.
- The report is data, not code. CAS fills in nothing that is missing, so copy the full templates and change only the values named below.
- Background: `references/Content/HelpTopics/CAS-Report-Report-Intro.md` and `references/Content/HelpTopics/Column-Statistics.md`.

## What a CAS Report is

A report has report-level settings (title, output type, Excel layout), report-level column statistics, and an ordered list of items in `ItemView`. Each Report Item breaks the data by one field (or a calculation) and shows the column statistics for every bucket. Items inherit the report-level column statistics and may add to them or replace them (see "Column statistics: report level and item level").

## Ask first

**Always start a new report by asking which kind of report the user wants, and wait for the answer.** Do this even when the request seems to name a type. Do not repeat the question for revisions to that report. Show the list below with the descriptions, CAS Report first:

1. **CAS Report (recommended for new work).** A multi-item report saved as one object, with a title, an output type (Excel, HTML or PDF) and column statistics defined once and shared by all items. Each item breaks the data by one field (or a calculation), with ranges and Top N. Items can also be Partitions, Summary Edits, Cross Tabs, Multilevel Pooling or Edit Sets, so a Cross Tab or Multilevel Pooling can be one item inside a CAS Report. Use it for a full report with several breakdowns, for example loan count and balance by State, by FICO range and by top zip codes, or for a single Cross Tab or Multilevel Pooling that may grow into more.
2. **Standalone Cross Tab.** One grid of one field down the rows against another field across the columns, with column statistics in the cells. It is saved on its own and can later be run from a CAS Report. Use it for a two-way table that is reused or run by itself, for example State by delinquency status. For new work a Cross Tab item inside a CAS Report is usually better.
3. **Standalone Multilevel Pooling.** One report that breaks the data by several fields, nested in order, with subtotals and a grand total, and optionally Top N and ranges. It is saved on its own and can later be run from a CAS Report. Use it for nested breakdowns that are reused or run by itself, for example property type, then coupon range, then state. For new work a Multilevel Pooling item inside a CAS Report is usually better.

If the reply is unclear, ask again. If you cannot ask interactively, present the choices and stop. Never select a type automatically. Confirm the choice for each new report, not for revisions to the same report. Then ask only applicable unanswered questions in one short message.

- **Fields.** Reuse field metadata already supplied for this dataset, including attachments and identified workspace files. Ask only for missing details. Never invent a field.
- **Output type.** Default to `HTML` for all three report types without asking about format. Use another supported format only when the user requests it. Still return the report definition as JSON.
- **Title and sub title.** Ask for the report title and an optional sub title, in the same message as the other questions. Suggest a title from the request, for example "Loan Tape Summary", so the user can accept it. Never leave a template title in place. This applies to a CAS Report and to a standalone Cross Tab or Multilevel Pooling report. It is the report title, not an item `Title`, which is the heading of the first column.
- **Where to put the report (only if you can create and edit files in the user's workspace, for example agent mode in VS Code).** Ask once, in the same message as the other questions: "Save the report as a .json file in your workspace and edit that file as we go? This is much faster than pasting large JSON in chat." Recommend yes. If the user already answered earlier in the conversation, do not ask again. If you cannot create files, do not ask: use the chat block. See "Report as a workspace file" under "Output rules".
- **Which fields to break by.** If the user says "by every field" or does not list fields, ask which fields (one Report Item is made per field). More than about 15 items is rarely wanted. For a Cross Tab, the row field and the column field.
- **CAS Report only:** Which statistics are shared by all items and which are for one item? If unclear, put the statistics described once at report level.
- Everything in `instructions/column-stats.md` that says to ask (percent across or down, the word "state").
- **Names of objects that live in the user's CAS file.** A named Column Statistics object, a named Edit Set, a named Field Range or a named Page Layout exists only in the user's file. Use one only if the user gives you its exact name. Otherwise leave the property at its default.

## Output rules

- Give the report as ONE code block of JSON. Nothing else goes inside the block.
- Always give the complete report JSON, every time, including after a revision. The user cannot edit part of a report in CAS, for example one field of a Multilevel Pooling item or one column statistic, so a fragment, a diff or a "change X to Y" instruction cannot be used. When the user asks for a change, apply it and give the whole report again with everything else unchanged. Never write "rest unchanged" or "...", and never leave out items, dictionaries or properties. When the report is saved as a workspace file, the file is the complete report: see "Report as a workspace file".
- The JSON must be valid: double quotes, no comments, no trailing commas, no line breaks inside a string, ASCII characters only (see below).
- Property names are case-sensitive. Spell them as in the templates. Do not add, rename or drop properties, except the optional ones this file names.
- Use `instructions/report-templates.md`. For a CAS Report replace the sample `ItemView` with exactly the requested items (Templates 2-7). For standalone reports use Template 8 or 9 directly. Keep every `Dictionary` unchanged. Apply column statistics calculation rules only, not tab-separated output.
- The layout (indentation, one property per line) does not matter to CAS. Keep the layout of the templates so the user can read it.
- **Report as a workspace file.** If the user chose to save the report as a file: write the complete JSON to a .json file in the workspace, in a `reports` folder, with an ASCII file name taken from the title (for example `reports/Loan-Tape-Summary.json`). Never overwrite an existing file without asking. For every later change, edit that file in place with small targeted edits, so the rest of the file stays intact, and do not paste the JSON into chat again. The file must always be the complete, valid report, with no placeholders and no missing items. After each change, if you can run a command, check that the file parses as JSON. Tell the user the file path, then give the summary below.
- After the block, or after saving the file (give its path), give: a short list of what the report contains (items and report-level column statistics), the assumptions, the CAS 7.0.508 requirement, and the reminder that it was not tested in CAS.
- Use only ASCII characters in every string: straight quotes only, `-` for a hyphen, no curly quotes, no en or em dash, no ellipsis character. In JSON strings a `\` must be written `\\`.

## Report level

Copy these from Template 1 and change only what the user asks for.

| Property | Value |
|---|---|
| `Title` | Report title, as the user gave it. Set `_MetaData.Name` to the same text. |
| `SubTitle` | The sub title the user gave (a second title line), or `""` if they declined. |
| `OutputType` | `HTML` by default. Use `Excel` or `PDF` only on request. |
| `PageLayout` | `""` unless the user gives the exact name of a page layout in their file. |
| `ExcelReportOutput*` | Keep as in the template. They matter only for `Excel` output. `ExcelReportOutputSheetName` is the worksheet name. |
| `EmptyItemsInclude`, `EmptyItemsText` | Keep. `EmptyItemsText` is shown when an item has no records. |
| `Comments` | Notes for the author. They do not appear in the output. Keep `[""]`. |
| `ColStatsItem`, `CSGrid`, `AppendStatsToObjectLocation` | The report-level column statistics. See the next section. |
| `_MetaData`, `_Type` | Keep as in the template. |

## Column statistics: report level and item level

Column statistics are the measures shown for every bucket of an item. They can be defined once for the whole report and reused by every item, and an item can add to them or replace them. This is the most important part of a report.

For a CAS Report and its inline items only, each `CSGrid.Data` row has all seven properties below. Standalone reports use only `DESC`, `FMT` and `EXP`.

| Property | Meaning |
|---|---|
| `DESC` | Column heading. A slash (/) starts a new heading line, for example `Current/Balance`. |
| `EXP` | A CAS summary expression. |
| `FMT` | Format string. |
| `COND` | Optional condition. The column is shown only when the condition is true. `""` for always. |
| `ONOFF` | `"On"` or `"Off"`. A row set to `"Off"` is kept but not shown. |
| `SORT` | `0` for no sorting. `1` sorts the item rows ascending by this column, `-1` descending. Leave `0` unless the user asks. |
| `TEXT_ALIGNMENT` | `""` (the default), `"Left"`, `"Center"` or `"Right"`. |

Write `DESC`, `EXP` and `FMT` as described in `instructions/column-stats.md`. The rules in that file for expressions, formats, `pct` and `percent`, and `range` apply to every row.

### Report-level column statistics (the common set)

At report level, `ColStatsItem` is `"{use stats below}"` and the rows go in the report's `CSGrid.Data`. Do this by default: the statistics the user wants on every item are written once here.

### What an item does with them

Every item has `ColStatsItem`, `CSGrid` and `AppendStatsToObjectLocation`. Pick one of these four patterns:

| Goal | `ColStatsItem` | `AppendStatsToObjectLocation` | Item `CSGrid.Data` |
|---|---|---|---|
| Inherit the report-level statistics unchanged (default) | `"{use object stats}"` | `"No"` | `[]` |
| Inherit and add rows after the report-level columns | `"{use object stats}"` | `"After"` | the extra rows |
| Inherit and add rows before the report-level columns | `"{use object stats}"` | `"Before"` | the extra rows |
| Replace them: this item has only its own statistics | `"{use stats below}"` | `"No"` | all the rows for this item |

Rules:

- Use `"{use object stats}"` with `"No"` on every item that has no special need. Never copy the report-level rows into an item.
- To give one item an extra column, use `"After"` (or `"Before"`) and put only the extra rows in that item's `CSGrid.Data`.
- To remove a report-level column from one item, there is no per-column switch. Use the replace pattern and list the rows that item should show. Tell the user that this item no longer follows later changes to the report-level columns.
- A row in the report-level grid that is `"Off"` is not shown on any item that inherits it.
- A named Column Statistics object from the user's file can be used instead of the report-level rows: set `ColStatsItem` to its exact name. Use `"After"` or `"Before"` to add the item's own rows to it. Only use a name the user gave.
- If an item ends up with no enabled column statistics, CAS shows a single Count column.
- `"{use object stats}"` is valid on items only. At report level use `"{use stats below}"` or a named object.
- The report level can also use `AppendStatsToObjectLocation` `"After"` or `"Before"` with a named object, to add its own rows to that object. Leave it `"No"` unless the user asks for this.

### Choosing where a statistic goes

- Described once for "all items", "every breakdown", "the standard columns": report level.
- Described for one breakdown only ("for State also show the top zip code"): that item, with `"After"`.
- A breakdown that needs a completely different set (for example a Partition or a Cross Tab): replace pattern on that item.
- When in doubt, put it at report level and say so in the assumptions.

## Report Item (Template 2)

A Report Item is a frequency table on one field. Change only these properties in the copy:

| Property | Meaning |
|---|---|
| `Field` | The dictionary field name (uppercase). Required when `RunOn` is `Field`. |
| `Title` | Heading of the first column (the break values). Use the dictionary heading, for example `Loan/Number`. |
| `_ItemName` | Name of the item in the report. Use the field description, for example `State`. |
| `ItemTitle` | Optional section title shown above the item, or `""`. |
| `Format` | Format of the break values. Start from the Format of the field in the dictionary. |
| `Apply` | `"Yes"` to include the item, `"No"` to keep but skip it, `"Yes - With Condition"` to include it only when `Condition` is true. |
| `Condition` | A selection-style expression, used only with `"Yes - With Condition"`. Otherwise `""`. |
| `RunOn` | `"Field"` (default), `"Calculation"` (breaks by the result of `Calculation`, `Field` is then ignored) or `"Summary Stats"` (no breakout: only the `SMGrid` summary rows). |
| `Calculation` | A record expression, only with `RunOn` `"Calculation"`. |
| `Selection` | A selection expression that limits the records of this item only. `""` for all records. |
| `KeepEmptyRows` | `1` to show buckets with no records (useful for ranges and partitions), else `0`. |
| `TotalRowsInclude`, `TotalRowLabel` | `1` and a label such as `"Total:"` for a total row. |
| `Footnote` | Array of text lines shown below the item. `[]` for none. See "Footnotes". |
| `Comments` | Notes for the author, not shown in the output. `[]` for none. |
| `MaskFormat`, `CodeTemplate` | Hide the real values behind codes. Leave `"None"` and `""` unless the user asks. Other `MaskFormat` values: `"Letters (A-Z)"`, `"Numbers (1-N)"`, `"Padded (001-N)"`, `"Random (8 chars)"`, `"Random (Auto)"`. |
| `ExcelReportItemOutput*`, `ExcelGraph` | Keep as in the template. |
| `MapGrid` | Leave `MapGrid.Data` as `[]`. |
| `SMGrid` | Summary statistics shown at the bottom of the item. `[]` for none. Each row has `COND`, `DESC`, `EXP`, `FMT` and `ONOFF` only, with the same rules as column statistics. |

### Ranges (numeric and date fields)

For a numeric or date field with many values, bucket it with a range. Set `Range` and `RangeEdit.RangeApply` to the same value:

| `Range` | What it does | `RangeEdit` properties to set |
|---|---|---|
| `"None"` | No range (use for text fields and for fields with few values). | none |
| `"Auto"` | CAS chooses the buckets. | none |
| `"Regular"` | Equal-size buckets. | `LowerLimit`, `UpperLimit`, `Increment`, all as text, for example `"0"`, `"300000"`, `"25000"`. |
| `"Custom"` | Unequal buckets. | `Custom`: an array with one break point or one `from to to by step` line per element, for example `["0","60","80","110"]` or `["0 to 50 by 10","55","75"]`. |
| `"Date"` | Date buckets. | `DateIncrement`: `"Day"`, `"Week"`, `"Month"`, `"Quarter"`, `"Semi Annual"` or `"Year"`. |
| `"Reference"` | Use a Field Range object from the user's file. | `Ref`: its exact name. Only with a name the user gave. |

Other `RangeEdit` properties: `Sort` is `"Ascending"` or `"Descending"`. `Bound` is `"L < X <= U"` or `"L <= X < U"`. `RangeFormat` is a format string for the bucket labels (`""` uses the field format). Keep the remaining properties as in the template.

Use a range only on Numeric or Date fields, never on Text. If the user does not say how to bucket a Numeric field with many values, use `"Auto"` and say so. A Text field with many values (zip code, county) uses Top instead.

### Top N

For a field with many values, show only the largest: set `TopIsEnabled` `1`, `TopCount` the number, `TopBasedOn` the Numeric field that ranks the values (for example `CURBAL`), `TopExcludeOther` `0` to add an "Other" row or `1` to drop the rest, and `TopOtherLabel` `"Other"`. When `TopIsEnabled` is `0` leave `TopCount` `5`, `TopBasedOn` `""`.

### Footnotes

`Footnote` and `Comments` are arrays of strings, one string per line or paragraph. A footnote, `Title` or `ItemTitle` can contain a live value as `@expression#format@`, for example `Total balance: @total CURBAL#P<$>CI14@`. The expression is a summary expression for the selected records, and the format follows the `#`. Apply the expression rules to it.

## Other item types

Use these only when the user asks. Copy the template and change only what is named here.

- **Partition** (Template 3). Rows of `PartitionGrid.Data` are `{"DESC": heading, "EXP": selection expression, "ONOFF": "On"}`. Each row of the report holds the records that satisfy its expression. `Overlapping` `0` puts a record in the first row only, `1` lets it appear in several. `TotalCountType` stays `"Net"`.
- **Summary Edit** (Template 4). `EditsGrid.Data` rows are `{"COND","DESC","EXP","FMT","ONOFF","REL","VALUE"}`. `EXP` is a summary expression, `REL` is the comparison (`gt`, `lt`, `ge`, `le` or `eq` only) and `VALUE` is the threshold as text. The result of `EXP` is compared with `VALUE` using `REL`. `PassValue` and `FailValue` are the texts shown. It has no `AppendStatsToObjectLocation`.
- **Cross Tab** (Template 5). `RField` is the row field and `CField` the column field (`"{None}"` for none). `Group` is `"All"`, `"Rows"` or `"Columns"`. `IRowTot` and `IColTot` add totals. `IZeroRow` and `IZeroCol` keep empty rows and columns. `NullValue` is the text for empty cells. Optional properties, added only when the user wants them: `RowTotLabel` (default `"Row Totals"`), `ColTotLabel` (default `"Column Totals"`) and `ExcelReportItemOutputOmitSingleRowBorder` (`0` or `1`).
- **Multilevel Pooling** (Template 6). `FListView` lists the break fields in order. Each entry has `Name` (field), `Desc` (heading), `Format`, `Range` and `RangeEdit` (same rules as a Report Item), `STotal` (subtotal, 1 or 0), `Top` and `TopN`, `Based` and `Calculation`. `GrandTotal` is 1 or 0. `Apply` is `"Field"`, `"Calculation"` or `"None"`. `Based` is the field that ranks the Top values. Optional entry properties: `TopOtherLabel` (default `"Other"`), `STotalLabel` (default `"Total:"`) and `SPosition` (`"Last"` or `"First"`, where the subtotal goes). Optional report item properties: `GrandTotalLabel` (default `"Grand Total:"`), `KeepZeroRow` (`0` or `1`) and `ExcelReportItemOutputOmitSingleRowBorder`.

In a Cross Tab or Multilevel Pooling item with `RunOn` `"This Item"`, the column statistics follow the rules in "Column statistics: report level and item level". With `RunOn` `"Summary Stats"` only the summary rows are used.
- **Edit Set** (Template 7). It only points to an Edit Set that already exists in the user's file. `ReportItem` is its full path. Do not create one unless the user gives the exact path.

## Standalone Cross Tab and Multilevel Pooling reports

A Cross Tab or a Multilevel Pooling report can be saved on its own, outside any CAS Report. For new work, prefer a CAS Report with a Cross Tab or Multilevel Pooling item (Templates 5 and 6): it shares the report-level column statistics and can hold more items later. Say this when the user chooses a standalone report, and still build the standalone report if the user wants it, for example to reuse it from several reports or to run it by itself. This is a recommendation, not a rule. Copy Template 9 (Cross Tab) or Template 8 (Multilevel Pooling). Give it as one JSON block, with the same output rules as a CAS Report.

A standalone report is a whole report, so:

- It has no report-level statistics and inherits nothing. All its column statistics are its own.
- `Title` is the report title and `SubTitle` an optional second line. Ask for both (see "Ask first"). Set `_MetaData.Name` to the same text as `Title`.
- Selection criteria are not part of the JSON. Tell the user to set them in CAS if they want to limit the records.
- Keep `PageLayout` as in the template unless the user gives the exact name of a page layout in their file.
- Do not use `Group`, `ColStatsItem`, `AppendStatsToObjectLocation`, `_ItemPropNS` or `_Type` on the report itself. Those are for items inside a CAS Report.

### Column statistics of a standalone report

- `lL` is `"{use stats below}"`. The statistics are the rows of `CSGrid.Data`. A named Column Statistics object from the user's file can be used instead: set `lL` to its exact name, only if the user gave it.
- Each row has `DESC`, `FMT` and `EXP` only. There is no `ONOFF`, `COND`, `SORT` or alignment here. Write them as described in `instructions/column-stats.md`.
- With no rows CAS shows a Count of the first field, so always write the statistics the user asked for.

### Standalone Cross Tab (Template 9)

| Property | Meaning |
|---|---|
| `RField`, `CField` | Row and column field (dictionary names). `CField` may be `"{None}"`. |
| `RRange`, `CRange` | The range of the row or column field, as in a Report Item (see "Ranges"). `{}` means no range. Use ranges only on Numeric or Date fields. |
| `ActionType` | Output type: `"RTF"`, `"HTML"`, `"XCEL"` or `"PDF"`. Set the matching `RTF`, `HTML`, `XCEL` or `PDF` flag to `1` and the others to `0`. Use `"HTML"` if the user does not say. |
| `All`, `Row`, `Col` | "Group By", used for percentage calculations: percents are taken over all cells, within each row, or within each column. Exactly one is `1`. Keep `All` `1` unless the user asks for row or column. |
| `IRowTot`, `IColTot` | `1` to add row or column totals. |
| `IZeroRow`, `IZeroCol` | `1` to keep empty rows or columns. |
| `NullValue` | Text for an empty cell. |
| `FirstColCellTitle` | Text for the top left cell. `""` for none. |
| `OmitSingleRowBorder`, `RowTotLabel`, `ColTotLabel` | Optional. Omit them unless the user asks. Defaults: `0`, `"Row Totals"`, `"Column Totals"`. |

### Standalone Multilevel Pooling (Template 8)

| Property | Meaning |
|---|---|
| `FListView` | The break fields in order. Each entry is the same as in a Multilevel Pooling item (see "Other item types"). Copy the entry from Template 8 once per field. |
| `ActionType` | Where the report goes: `"REP"` (a report), `"CAS"`, `"CSV"`, `"XCEL"` or `"MFIELD"`. Set the matching `REP`, `CAS`, `CSV`, `XCEL` or `MFIELD` flag to `1` and the others to `0`. Use `"REP"` if the user does not say. |
| `ReportOutputType` | For `"REP"`: `"RTF"`, `"HTML"`, `"XL"` or `"PDF"`. Set the matching `RTF`, `HTML`, `XL` or `PDF` flag to `1` and the others to `0`. Use `"HTML"` if the user does not say. |
| `GrandTotal` | `1` for a grand total row. |
| `GroupPercent` | `"{None}"`, or the `_ItemName` of one `FListView` entry to show percents within it. |
| `GrandTotalLabel`, `KeepZeroRow`, `PoolingField`, `PoolingFieldDelimiter` | Optional. Omit them unless the user asks. Defaults: `"Grand Total"`, `0`, `"Values"`, `"/ "`. |
| `SaveCas`, `SaveCsv`, `SaveXcel` | File names for the matching `ActionType`. `""` unless the user gives one. |
| `Delimiter`, `Qualifier`, `FdName` | CSV settings. Keep as in the template. |

## Running a saved report from a CAS Report

A Cross Tab or Multilevel Pooling item in a CAS Report can run a Cross Tab or Multilevel Pooling report that was saved on its own (Template 10). Set `RunOn` to `"Reference"` and `ReportItem` to the exact path of the saved report, for example `"\\CAS Items\\CrossTab\\State by Delinquency"` or `"\\CAS Items\\MultiLevel Pooling\\Rate by Loan Type"`.

- Use a path only if the user gave you the name. Never guess one.
- The saved report supplies its own fields, ranges, options and column statistics. The item does not inherit the report-level statistics, and the item's own `FListView`, `RField`, `CField` and `CSGrid` are ignored.
- The item's `Title` is shown in the top left cell and its `Selection` limits the records.
- Keep the other properties of the item as in Template 5 or 6, including the field properties, because CAS still reads them.
- If the user wants the same breakdown in several reports, saving it once as a standalone report and referencing it is the way. Say so.

## Check before you answer

0. You asked which kind of report the user wants (CAS Report, standalone Cross Tab or standalone Multilevel Pooling) and they answered.
0a. You asked for the report title and an optional sub title, or the user already gave them. The title is not the template sample.
1. The block parses as JSON (every bracket closed, no trailing comma, `\\` for each backslash).
2. Every `Field`, and every field in an expression, is in the user's dictionary.
3. Every item has all the properties of its template, with the template's `_ItemPropNS` and `_Type`.
4. Every `CSGrid`, `SMGrid`, `MapGrid`, `PartitionGrid` and `EditsGrid` keeps its `Dictionary` and `MetaData` from the template.
5. Items that inherit use `"{use object stats}"` with `"No"` and an empty `CSGrid.Data`.
6. CAS Report `CSGrid.Data` rows have seven properties; standalone rows have three. Check every `EXP` against `instructions/column-stats.md`.
7. Ranges only on Numeric or Date fields. Match `Range` to `RangeEdit.RangeApply` when present; `{}` means no range.
8. No named object (column statistics, edit set, field range, page layout, saved report) that the user did not name.
9. A standalone report has `lL` and exactly one action flag matching `ActionType`. For pooling with `REP`, separately check one format flag matching `ReportOutputType`.
10. The block (or the workspace file) is the complete report, including after a revision, not only the part that changed.

## Do not

- Do not give the report as anything other than one JSON block, and do not wrap it in more than the code fence.
- Do not give only the changed part of a report, a patch, or steps to edit it by hand. In chat, repeat the full JSON. In a workspace file, never leave the file partial.
- Do not repeat the report-level column statistics inside each item.
- Do not invent a property, a field or a named object.
- Do not copy the sample mistakes: a "60 days" column that uses the 30-day code, or a title that does not match its expression. Check each description against its expression.
- Do not claim the report was tested or that it will import. Say it needs CAS 7.0.508 or later and has not been tested.
