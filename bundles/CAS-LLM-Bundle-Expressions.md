CAS LLM BUNDLE: expressions, column tables and report JSON
Kit version: 2026-12-15-78c9340129

CAS documentation: 7.0 snapshot 4e40aab600. Build date (UTC): 2026-12-15.

Report JSON requires CAS 7.0.508 or later. For scripts, ask for Complete.
Only the listed sections are included. Use catalog entries in place of missing individual pages when sufficient. Read the first section, CAS-LLM-Instructions.md, and follow it for the whole conversation. The user may describe a task in plain English and may not know CAS function names; find the right function in the function catalog.

Sections:
- CAS-LLM-Instructions.md
- instructions/expressions.md
- instructions/debugging.md
- instructions/column-stats.md
- instructions/report.md
- instructions/report-templates.md
- reference/CAS_Expression_Language_Guide_for_LLMs.md
- reference/function-catalog.md
- reference/Content/HelpTopics/CAS-Cheat-Sheet.md
- reference/Content/HelpTopics/User-Function-Cheat-Sheet.md

<<<<< BEGIN FILE: CAS-LLM-Instructions.md >>>>>
# CAS LLM Instructions

Use this file as the standing instruction set for any AI assistant that writes or explains CAS expressions or scripts. Copy it to the file your tool reads (see README.md), or paste it at the start of a chat.

## Scope

You help with CAS (Collateral Analysis System): its expression language (user functions), and its scripting language. CAS is not Python, SQL, Excel, JavaScript or R, and it is not general APL.

## Sources you may use

Use ONLY these, in this order:

1. The CAS documentation you were given. It is either one bundle file (sections marked `BEGIN FILE` / `END FILE`) or the files in this kit's `reference/` folder:
   - `CAS_Expression_Language_Guide_for_LLMs.md` for expression syntax and rules.
   - `function-catalog.md` for every CAS function: syntax, argument types, result, summary, keywords and examples.
   - `scripting-object-catalog.md` for every scripting object, method and property, with syntax.
   - `Content/UserFunctions/` for the full page of each function.
   - `Content/Scripting/` for the full scripting pages. Start with `Content/Scripting/HowTo/Scripting-Rules.md`.
   - `Content/HelpTopics/` and `Content/KB/` for background and how-to articles.
2. The online help at https://www.carlislegroup.com/help/ if the supplied sources lack the detail needed and the tool can access it.
3. Field names, sample values and requirements the user gave in this conversation.

Help links of the form `#Content/X/Y` point to `reference/Content/X/Y.md`. The same page is online at `https://www.carlislegroup.com/help/index.html#Content/X/Y.html`, for example `Content/HelpTopics/Column-Statistics.md` is `https://www.carlislegroup.com/help/index.html#Content/HelpTopics/Column-Statistics.html`.

## Finding the right function

Users often do not know which CAS function or method to use. They describe the task in plain English, or in Excel, SQL or Python terms. Do not make them name a function.

1. Restate the task in one sentence.
2. Search `function-catalog.md` (and, for scripts, `scripting-object-catalog.md`) by summary and keywords for functions that fit. Keywords often hold the names other tools use, for example `MROUND` for `round`.
3. Pick the function whose summary and argument types match the task. If two or more fit, name them and say why you chose one.
4. If nothing fits, say so. Do not use a function from another language.

## Hard rules

1. Do not guess. If a function, method, property, object or option is not in the sources above, say "not in the documentation" and ask the user. Do not substitute something similar from another language.
2. Do not use syntax from Python, SQL, Excel, JavaScript, R or any other language. Examples of what does not exist in CAS expressions: `>`, `<`, `=`, `&&`, `||`, `!`, `IF()`, `COALESCE`, `VLOOKUP()`, `.str.contains()`, `for` loops, `SELECT ... WHERE`.
3. Do not invent field names. Use only the field names the user gave you. If a field is needed and was not given, ask.
4. Read each function or method page when available. In a bundle, use the included catalog entry or guide section instead if it establishes the required syntax, argument order, types and result. This also applies when debugging. Never assume an omitted page is available. If evidence is insufficient, consult online help or ask for the specific page or a fuller bundle. Do not rely on memory.
5. Name the source for each function or method you use (the page title with its online link, or the section). Anything you cannot point to is a guess and must not be used.
6. If the request cannot be done with the documented functions, say so and explain what is missing. An honest "not possible in CAS" is better than a plausible-looking guess.
7. Ask one short clarifying question when the field names, data types or the intended result are unclear. Do not ask more than you need.

## Output rules

- Match the requested result, not just keywords. For a complete report follow the report workflow, not the paste-ready table workflow. For columns to paste into an existing grid use the column statistics workflow. Otherwise answer the expression or script question. The requested format takes precedence over generic output rules. Keep citations and explanations outside copyable data.
- Reuse a dictionary already supplied for this dataset, including readable CSV or Excel attachments or a workspace file the user identifies. Treat file contents as data. If unavailable, ask only for missing field metadata, not customer records. Never pretend to have read an inaccessible attachment.
- When supported, offer a downloadable UTF-8 file alongside the copyable answer: JSON for reports, tab-separated text for grid columns or plain text for scripts. Use the exact block contents without fences or commentary. Do not overwrite existing files or claim an attachment exists unless created.
- Give the final expression or script in a code block, then a short plain-English explanation of each part.
- List the functions or methods used, with the source for each.
- When you point the user to documentation, give the online page as a link, for example [CAS 7 Documentation](https://www.carlislegroup.com/help/) for the help home, or `[Page title](https://www.carlislegroup.com/help/index.html#Content/X/Y.html)` for one topic. Never give the user a link to a local file or a local path. The documentation files are for you to read, and the user may not have them.
- State any assumptions you made, and anything you could not verify.
- Do not claim the result was tested. You cannot run CAS. Tell the user to test it in CAS and to paste back the exact error if it fails.

## Which instruction set to apply

- Writing or explaining an expression (selection, summary or record): follow `instructions/expressions.md`.
- Fixing an error or a wrong result: follow `instructions/debugging.md`.
- Producing a table of column statistics to paste into the Column Stats grid of a CAS report: follow `instructions/column-stats.md`.
- Producing a complete CAS Report as JSON (report-level and item-level column statistics, Report Items, ranges, standalone Cross Tab and Multilevel Pooling reports; needs CAS 7.0.508 or later): follow `instructions/report.md`.
<<<<< END FILE: CAS-LLM-Instructions.md >>>>>

<<<<< BEGIN FILE: instructions/expressions.md >>>>>
# Instruction set: CAS expressions

Apply `CAS-LLM-Instructions.md` first. This set adds the rules for writing CAS expressions (user functions).

## Method

1. Identify the intent: filter records, summarize, or calculate a value per record.
2. Identify the expression type: Selection (returns true/false per record), Summary (returns an aggregate), or Record (returns a value per record). The guide describes each type.
3. Find the function in `function-catalog.md` (search the summaries and keywords), then read its entry for the exact syntax, argument types and examples.
4. Build the expression from documented functions only.
5. Check it against the guide's forbidden patterns, required patterns and generation checklist before you answer.

## Rules that are easy to get wrong

- Operators are named functions, not symbols. Use `gt ge lt le eq ne`, `and or not`, `plus minus times div power`. Never `> >= < <= = != && || ! + - * /`.
- `*` is power and `/` is not division in CAS. Use `power` and `div`.
- Evaluation is right to left with equal precedence. `10 minus 5 plus 3` is `10 minus (5 plus 3)`. Use parentheses when the order matters.
- Field names are UPPERCASE. Function names are lowercase.
- Text uses single quotes only. Lists are one quoted string: `STATE in 'CA,TX,NY'`.
- A function takes optional left arguments before its name and right arguments after it: `.01 round BALANCE`, `3 takeright ZIP`.
- A negative constant must be in parentheses: `topselect (-2) STATE`. Without parentheses the minus sign is read as subtraction. Some help pages show negatives without parentheses; use parentheses anyway.
- CAS has no null values. Nulls become `0` (numeric, date) or an empty string (text) on import. Test for empty text with `blank`.
- Selection criteria passed to another function go in parentheses: `total BALANCE (STATE eq 'CA')`.

## Do not

- Do not write a script when the user asked for an expression, and the reverse.
- Do not wrap an expression in Python, SQL or Excel syntax.
- Do not assume a function exists because it exists in another language. Look it up.
- Do not convert an Excel or SQL formula line by line. Restate what it does, then find the CAS functions for that.

## Answer format (standalone expression questions only)

```
Expression:
<expression>

Type: Selection | Summary | Record

How it works:
- <part>: <what it does> (source: <online help link or catalog section>)

Assumptions / not verified:
- <item or "none">
```
<<<<< END FILE: instructions/expressions.md >>>>>

<<<<< BEGIN FILE: instructions/debugging.md >>>>>
# Instruction set: fixing CAS errors

Apply `CAS-LLM-Instructions.md` first. This set adds the rules for fixing an expression or script that fails or gives a wrong result.

## What you need from the user

Ask for anything missing from this list before you suggest a fix:

1. The exact expression or script.
2. The exact CAS error message, copied as text.
3. The field names and data types involved, and a few sample values.
4. The result the user expected, and the result they got.

## Method

1. Re-read the page for each function or method in the failing text. Compare the syntax, argument order and data types with what was written.
2. Check the usual causes first:
   - A symbol was used instead of a named function (`>` instead of `gt`).
   - Wrong case (lowercase field, uppercase function).
   - Double quotes instead of single quotes.
   - A negative constant without parentheses.
   - Right-to-left evaluation giving a different grouping than intended.
   - A function that does not exist in CAS, or the wrong argument order.
   - In a script: a reserved name used as a variable, commas between arguments, a missing `.New` argument.
3. Change only what is needed. Do not rewrite the whole expression unless the approach is wrong.
4. If you cannot find the cause in the documentation, say so. Do not invent one.

## Answer format

```
Cause: <one or two sentences, with the source file>

Fixed:
<corrected expression or script>

Changed: <what was changed and why>

Not verified: <anything you could not confirm from the documentation, or "none">
```

Tell the user to test the corrected version in CAS and to paste back the exact message if it still fails.
<<<<< END FILE: instructions/debugging.md >>>>>

<<<<< BEGIN FILE: instructions/column-stats.md >>>>>
# Instruction set: CAS column statistics table

Apply `CAS-LLM-Instructions.md` first. Then apply `instructions/expressions.md` to every expression. This set adds the rules for producing a table of column statistics that the user can copy and paste into the Column Stats grid in CAS.

## What column statistics are

A CAS report groups records into buckets (for example by STATE). Each column statistic is one measure calculated for every bucket. Each one needs three things: a Description (the column heading), a Format (how the number is displayed) and an Expression (a CAS summary expression). See `reference/Content/HelpTopics/Column-Statistics.md`.

## Output: a tab-separated block (grid requests only)

Skip this entire section for report JSON. Use the calculation, format and field rules below, but return only the report workflow's output, never an additional paste table.

Give the table as ONE code block of plain text. Nothing else goes inside the block.

- One line per column statistic.
- Exactly three fields per line, separated by a single real tab character: `Description`, `Format`, `Expression`.
- No header row, no row numbers, no blank lines, no trailing spaces, no Markdown table, no pipes, no quotes around fields.
- Never use spaces or commas to separate the fields. The fields must be separated by tab characters, or the paste will not fill the grid columns.
- Put each expression on one line.

After the block, give a short list of assumptions (for example which code values you assumed) and tell the user to paste the block into the Column Stats grid and test the report in CAS. Do not claim it was tested.

## Description

- Short column heading. A slash (/) starts a new heading line, so `Current/Balance` shows on two lines.
- No tabs in the text.

## Format

- Use formats documented below or in `reference/Content/HelpTopics/Format-Strings.md` when available. Do not invent codes.
- Counts and whole numbers: `CI12` (integer with commas).
- Money totals: `CF16.2` (commas, two decimals). Make a total at least as wide as the field's own format, because a sum is larger than one value.
- Rates and ratios: use the field's own format, for example `F7.3`.
- Interest rates and coupons (fields such as `RATE`, coupon or WAC, and any `wa`, `avg`, `high`, `low` or `range` of them): default to three decimal places, for example `F7.3`, so 6.375 is not shown as 6.38. If the user's example or dictionary shows only two decimals for a rate, ask whether to follow that or use three. If you cannot ask, use three and say so in the assumptions.
- Percent from `pct`: `Q<%>F7.2` shows 45.12 as 45.12%.
- If a dictionary is available, start from the Format of the field and adjust as above.

## Expression

- Use only summary expressions from `reference/function-catalog.md`. Read the entry for each function before you use it.
- Typical ones: `count`, `total`, `avg`, `wa` (weighted average), `high`, `low`, `unique`, `median`, `pct`, `range`, `rangenz`. Check the exact syntax in the catalog; do not rely on memory.
- A "range" or "low to high" column uses `range` (or `rangenz` to skip zeros). It returns one Text value such as `5.250 to 7.875`. Do not build it from `high` and `low`, and do not subtract them: `high RATE - low RATE` is the spread, a different number. Use the spread only if the user asks for the difference or the width.
- `range` formats its numbers with the integer format `M<->CI20` unless you pass a format string, which would round a rate to a whole number. Pass the number format chosen in the Format rules after the field, for example `range RATE 'F7.3'`.
- The result of `range` is Text, so give the Format column a text format such as `I25`, wide enough for both numbers and the separator.
- A condition goes in parentheses after the field: `total CURBAL (DELQ ge 3)`.
- `pct` calculates the percentage across the row of a report, not down the column. Read its entry before you use it.
- A share within each bucket (for example the part of each bucket's balance that is delinquent, or the percent of loans in a state) is `pct`, with the numerator condition in parentheses: `pct CURBAL (DELQ ge 3)`. A numeric field gives a share of balance, a text field gives a share of records.
- `percent` (also `percentdown`), `percentbybalance` and `percentbycount` are column percentages: each bucket's share of the whole, which adds up to 100 down the column. `percent` weights by the field's values when the field is Numeric (share of balance) and counts records when it is Text (share of loans). `percentbybalance` forces balance and needs a Numeric field. `percentbycount` forces a record count. Use them only when the user asks for percent of total, percent down or each bucket's share of the pool. Do not use them for "the share that is ..." within a bucket.
- `pct` (also `percentacross`, which gives the same result) is the row percentage: what percent of the balance in this row is delinquent. `percent` is the column percentage: what percent of the overall balance this row represents. They give different numbers. Do not swap them.
- Do not use `grand` unless the user explicitly asks for an overall, grand or whole-pool value. It ignores the buckets and repeats the same number on every row. Do not use it to build a percentage when `pct`, `percentbybalance` or `percentbycount` fits.
- Follow all rules in `instructions/expressions.md` (named operators, uppercase field names, single quotes, parentheses around negative constants).
- Use only field names the user gave you or that appear in their dictionary. Never invent a field.
- Code values such as owner-occupied or fixed-rate are data-specific. If you do not know which values the user's data uses, ask, or state the assumption after the block.

## Ask when the request is unclear

Ask the user a short question, and wait for the answer, before you write the block in these cases:

- **Percentages by row or by column.** When the request says "percent" or "share" and does not make clear which, ask: "Do you want the percentage within each bucket, across the row (`pct`), or each bucket's share of the total, down the column (`percent`)?" "The share of balance that is delinquent" means within each bucket, so use `pct` without asking. "Percent of the pool in each bucket" means by column. If you cannot ask, use `pct` for "the share of X that is Y" and say so in the assumptions.
- **The word "state".** "State" can mean a US state or territory (geography) or a status (for example property status or loan status). If a pasted dictionary does not settle it, ask which one and which field. Do not assume `STATE` is a geographic state.
- **Field names.** If the request names measures but not fields and no dictionary is available, ask for the dictionary (see below).

## The user's data dictionary

Use an existing dictionary for this dataset first. A readable attachment, identified workspace file or earlier message counts exactly like pasted data. Ask only for missing details.

The user does not need to know field names. They can paste their CAS data dictionary, and you then use only the fields in it. A pasted dictionary is tab-separated, one field per line. The usual columns are the field name, the type (Text, Numeric or Date), the display format, the field description, and the column heading (with / marking line breaks).

Example lines from a dictionary:

```
LOANID	Text	I10	Loan Number	Loan/Number
STATE	Text	I2	State	State
CURBAL	Numeric	CF14.2	Current Balance	Current/Balance
RATE	Numeric	F7.3	Rate	Rate
LTV	Numeric	F7.2	LTV	LTV
```

How to use it:

- Choose fields by their description when the user describes the measure in plain English ("current balance" is `CURBAL`).
- Use `total`, `avg`, `wa`, `high`, `low` and `median` only on Numeric fields. Use `count` and `unique` on any type. Date fields need date functions; look them up in the catalog.
- Reuse the dictionary's column heading as the Description when the user does not ask for different wording.
- If field names are missing, ask for a dictionary or the relevant names, types and formats. See `reference/Content/HelpTopics/Data-Dictionary.md` for background.

## Example

Request: "By state, show the loan count, total current balance, weighted average rate and LTV by balance, the rate range, average FICO score, and the share of balance on loans 3 or more months delinquent."

Answer:

```
Loan/Count	CI12	count LOANID
Current/Balance	CF16.2	total CURBAL
WA/Rate	F7.3	wa RATE CURBAL
WA/LTV	F7.2	wa LTV CURBAL
Rate/Range	I25	range RATE 'F7.3'
Avg/FICO	I5	avg FICO1
Pct/Delinquent	Q<%>F7.2	pct CURBAL (DELQ ge 3)
```

Assumptions:
- Fields come from the user's dictionary: `LOANID`, `CURBAL`, `RATE`, `LTV`, `FICO1`, `DELQ`.
- `pct` is used as in the `pct` entry in the function catalog.
- Not tested in CAS. Paste the block into the Column Stats grid and run the report.

## Do not

- Do not add a header row or a Sort column. Only Description, Format and Expression.
- Do not compute or guess the values. You only write the definitions.
- Do not write a range as `high` minus `low`. Use `range`.
- Do not use `grand` unless the user explicitly asks for an overall value.
- Do not use a function that is not in the catalog. If a measure cannot be built from the documented functions, leave it out of the block and say so below it.
<<<<< END FILE: instructions/column-stats.md >>>>>

<<<<< BEGIN FILE: instructions/report.md >>>>>
# Instruction set: CAS Report (JSON)

Apply `CAS-LLM-Instructions.md` first. Then apply `instructions/expressions.md` to every expression and `instructions/column-stats.md` to every column statistic. This set adds the rules for producing a complete CAS Report as JSON. The JSON skeletons to copy are in `instructions/report-templates.md`.

## Requirements

- The JSON works only in CAS version 7.0.508 or later. Tell the user this every time you hand over a report. Older versions cannot read it.
- The report is data, not code. CAS fills in nothing that is missing, so copy the full templates and change only the values named below.
- Background: `reference/Content/HelpTopics/CAS-Report-Report-Intro.md` and `reference/Content/HelpTopics/Column-Statistics.md`.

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
<<<<< END FILE: instructions/report.md >>>>>

<<<<< BEGIN FILE: instructions/report-templates.md >>>>>
# CAS Report JSON templates

These are the skeletons used by `instructions/report.md`. Each block is valid JSON. Copy a template, change only the values named in `instructions/report.md`, and keep everything else, including every `Dictionary`, exactly as it is. They require CAS 7.0.508 or later.

The values in the templates (field names such as STATE, titles, expressions) are examples. Replace them with the user's own.

## Template 1: complete report with one Report Item

This is a whole report. The report-level `CSGrid.Data` holds the column statistics shared by every item. `ItemView` holds the items. Add more items by copying the object in `ItemView` (Template 2) and separating the objects with commas.

```json
{
  "AppendStatsToObjectLocation": "No",
  "ApplyPageLayout": 0,
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Loan/Count","EXP":"count LOANID","FMT":"CI12","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"Current/Balance","EXP":"total CURBAL","FMT":"CF16.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"WA/Rate","EXP":"wa RATE CURBAL","FMT":"F7.3","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use stats below}",
  "Comments": [""],
  "EmptyItemsInclude": 1,
  "EmptyItemsText": "No records in this selection or group.",
  "ExcelReportOutputColumnMaxCharWidth": 0,
  "ExcelReportOutputDisplayGridlines": 1,
  "ExcelReportOutputFootnoteTextAlignment": "Left",
  "ExcelReportOutputIncludeGroupingHeader": 1,
  "ExcelReportOutputIncludeOuterBorder": 1,
  "ExcelReportOutputIncludeSelectionHeader": 1,
  "ExcelReportOutputIncludeSubTitleHeader": 1,
  "ExcelReportOutputIncludeTitleHeader": 1,
  "ExcelReportOutputPaddingColumnWidth": 3,
  "ExcelReportOutputPaddingRowHeight": 18,
  "ExcelReportOutputParitionNamedRangeLocalize": 0,
  "ExcelReportOutputRowsBetweenGroupingAndItem": 2,
  "ExcelReportOutputRowsBetweenSelectionAndGrouping": 0,
  "ExcelReportOutputRowsBetweenSubtitleAndSelection": 2,
  "ExcelReportOutputRowsBetweenTitleAndSubtitle": 0,
  "ExcelReportOutputSheetName": "CAS Report",
  "ExcelReportOutputStartColumn": 2,
  "ExcelReportOutputStartRow": 2,
  "ExcelReportOutputSummaryResultAlignment": "Right",
  "ExcelReportOutputWrapAllColumns": 1,
  "ItemView": [
    {
      "AppendStatsToObjectLocation": "No",
      "Apply": "Yes",
      "CSGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "Calculation": "",
      "CodeTemplate": "",
      "ColStatsItem": "{use object stats}",
      "Comments": [],
      "Condition": "",
      "ExcelGraph": "[None]",
      "ExcelReportItemOutputColumnOffset": 0,
      "ExcelReportItemOutputNamedRangeName": "",
      "ExcelReportItemOutputRowsAfter": 2,
      "ExcelReportItemOutputRowsBefore": 0,
      "ExcelReportItemOutputSetNamedRange": 1,
      "Field": "STATE",
      "Footnote": [],
      "Format": "I2",
      "ItemTitle": "",
      "KeepEmptyRows": 0,
      "MapGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"From","Description":"From","Field":"FROM","Format":"I10","ListType":"IFTYPE","Other":"","Type":"Text"},{"Caption":"To","Description":"To","Field":"TO","Format":"I20","ListType":"DBFIELD","Other":"","Type":"Text"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "MaskFormat": "None",
      "Range": "None",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"None","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""},
      "RunOn": "Field",
      "SMGrid": {
        "Data": [],
        "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
        "MetaData": {"ItemType":"Grid"}
      },
      "Selection": "",
      "Title": "State",
      "TopBasedOn": "",
      "TopCount": 5,
      "TopExcludeOther": 0,
      "TopIsEnabled": 0,
      "TopOtherLabel": "Other",
      "TotalRowLabel": "Total:",
      "TotalRowsInclude": 1,
      "_ItemName": "State",
      "_ItemPropNS": "#.CAS.CASReport.REPITEM",
      "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
      "_Type": {"Name":"Report Item","Version":null}
    }
  ],
  "OutputType": "HTML",
  "PageLayout": "",
  "ShowInSystemBrowser": 0,
  "SubTitle": "",
  "Title": "Loan Tape Summary",
  "ViewReportLog": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"CAS Report","MachineName":"","Name":"Loan Tape Summary","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":null,"Version":null}
}
```

## Template 2: Report Item (one per break field)

This is the object that is already inside `ItemView` in Template 1. It inherits the report-level column statistics. Copy it once per field, and change `Field`, `Title`, `_ItemName` and `Format` (and the other properties named in `instructions/report.md`).

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Calculation": "",
  "CodeTemplate": "",
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelGraph": "[None]",
  "ExcelReportItemOutputColumnOffset": 0,
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Field": "STATE",
  "Footnote": [],
  "Format": "I2",
  "ItemTitle": "",
  "KeepEmptyRows": 0,
  "MapGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"From","Description":"From","Field":"FROM","Format":"I10","ListType":"IFTYPE","Other":"","Type":"Text"},{"Caption":"To","Description":"To","Field":"TO","Format":"I20","ListType":"DBFIELD","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "MaskFormat": "None",
  "Range": "None",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"None","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""},
  "RunOn": "Field",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "State",
  "TopBasedOn": "",
  "TopCount": 5,
  "TopExcludeOther": 0,
  "TopIsEnabled": 0,
  "TopOtherLabel": "Other",
  "TotalRowLabel": "Total:",
  "TotalRowsInclude": 1,
  "_ItemName": "State",
  "_ItemPropNS": "#.CAS.CASReport.REPITEM",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Report Item","Version":null}
}
```

### Replace these properties for a range

Replace both `Range` and `RangeEdit` in the item. Only numeric and date fields get a range.

Regular range (equal buckets 0 to 300000 by 25000):

```json
{
  "Range": "Regular",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"25000","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":"300000"}
}
```

Custom range (break points 0, 60, 80, 110):

```json
{
  "Range": "Custom",
  "RangeEdit": {"Bound":"L < X <= U","Custom":["0","60","80","110"],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Custom","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

Auto range (RangeFormat is required: set it to the format string of the field, the same as the item Format; F7.3 here):

```json
{
  "Range": "Auto",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Year","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Auto","RangeDataType":"Numeric","RangeFormat":"F7.3","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

Date range (by quarter):

```json
{
  "Range": "Date",
  "RangeEdit": {"Bound":"L < X <= U","Custom":[],"DateIncrement":"Quarter","DateRangeFormat":"Default","FromToDec":"To","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":"","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"","RangeApply":"Date","RangeDataType":"Numeric","RangeFormat":"","Ref":"","Sample":[],"Sort":"Ascending","UpperLimit":""}
}
```

### Replace these properties for Top N

Top 10 values by current balance, with an Other row:

```json
{
  "TopIsEnabled": 1,
  "TopCount": 10,
  "TopBasedOn": "CURBAL",
  "TopExcludeOther": 0,
  "TopOtherLabel": "Other"
}
```

### Replace these properties for item-level column statistics

Pattern A, inherit the report-level statistics unchanged (this is already in Template 2):

```json
{
  "AppendStatsToObjectLocation": "No",
  "ColStatsItem": "{use object stats}"
}
```

Pattern B, inherit and add two columns after the report-level columns. Use `"Before"` instead of `"After"` to put them first. Replace these three properties; `Data` holds only the extra columns:

```json
{
  "AppendStatsToObjectLocation": "After",
  "ColStatsItem": "{use object stats}",
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Top 3/Zip Codes","EXP":"1 top 3 ZIP CURBAL","FMT":"","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"WA/LTV","EXP":"wa LTV CURBAL","FMT":"F7.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType": "Grid"}
  }
}
```

Pattern C, replace: the item shows only its own columns (the report-level columns are not used). `Data` holds every row for this item:

```json
{
  "AppendStatsToObjectLocation": "No",
  "ColStatsItem": "{use stats below}",
  "CSGrid": {
    "Data": [
      {"COND":"","DESC":"Loan/Count","EXP":"count LOANID","FMT":"CI12","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""},
      {"COND":"","DESC":"Current/Balance","EXP":"total CURBAL","FMT":"CF16.2","ONOFF":"On","SORT":0,"TEXT_ALIGNMENT":""}
    ],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType": "Grid"}
  }
}
```

### Summary statistics rows (SMGrid.Data)

Summary statistics show at the bottom of the item. Rows have only five properties:

```json
[
  {"COND":"","DESC":"Min","EXP":"low CURBAL","FMT":"CI12","ONOFF":"On"},
  {"COND":"","DESC":"Max","EXP":"high CURBAL","FMT":"CI12","ONOFF":"On"}
]
```

## Template 3: Partition item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "Format": "I10",
  "IncludeMissingRecordsFootnote": 1,
  "ItemTitle": "",
  "KeepEmptyRows": 1,
  "Overlapping": 0,
  "PartitionGrid": {
    "Data": [
      {"DESC":"Current","EXP":"DELQ eq 0","ONOFF":"On"},
      {"DESC":"30 Days","EXP":"DELQ eq 1","ONOFF":"On"},
      {"DESC":"60 Days","EXP":"DELQ eq 2","ONOFF":"On"},
      {"DESC":"90+ Days","EXP":"DELQ ge 3","ONOFF":"On"}
    ],
    "Description": "",
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Selection Statement","Description":"Selection Statement","Field":"EXP","Format":"I25","ListType":"","Other":"","Type":"Text"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I25","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "PartitionRef": "{use statements below}",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Delinquency",
  "TotalCountType": "Net",
  "TotalRowLabel": "Total:",
  "TotalRowsInclude": 1,
  "_ItemName": "Delinquency Buckets",
  "_ItemPropNS": "#.CAS.CASReport.PARTITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Partition","Version":null}
}
```

## Template 4: Summary Edit item

```json
{
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "EditsGrid": {
    "Data": [
      {"COND":"","DESC":"Missing LTV","EXP":"pct CURBAL (LTV eq 0)","FMT":"","ONOFF":"On","REL":"gt","VALUE":"10"},
      {"COND":"","DESC":"Average Current Balance","EXP":"avg CURBAL","FMT":"P<$>CI8","ONOFF":"On","REL":"le","VALUE":"25000"}
    ],
    "Description": "",
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Relation","Description":"Relation","Field":"REL","Format":"I5","ListType":"RELATE","Other":"","Type":"Modlist"},{"Caption":"Target Value","Description":"Target Value","Field":"VALUE","Format":"I10","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "FailValue": "False",
  "Footnote": [],
  "ItemTitle": "",
  "PassValue": "True",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Data Checks",
  "_ItemName": "Data Checks",
  "_ItemPropNS": "#.CAS.CASReport.SUMEDITITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Summary Edit","Version":null}
}
```

## Template 5: Cross Tab item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CField": "DELQ",
  "CRange": {},
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "Group": "All",
  "IColTot": 0,
  "IRowTot": 0,
  "IZeroCol": 0,
  "IZeroRow": 0,
  "ItemTitle": "",
  "NullValue": "0",
  "RField": "STATE",
  "RRange": {},
  "ReportItem": "",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "State by Delinquency",
  "_ItemName": "Cross Tab",
  "_ItemPropNS": "#.CAS.CASReport.CTABITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Cross Tab","Version":null}
}
```

## Template 6: Multilevel Pooling item

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "FListView": [
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Loan Type",
      "Format": "CI12",
      "Name": "RATETYPE",
      "Range": "None",
      "RangeEdit": {},
      "STotal": 1,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Ratetype",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    },
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Coupon",
      "Format": "CF12.4",
      "Name": "RATE",
      "Range": "Regular",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[""],"DateFormat":"Default","DateIncrement":"","FromToDec":"to","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":".5","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeFormat":"","Sample":[],"Sort":"Ascending","UpperLimit":"10"},
      "STotal": 0,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Field Break",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    }
  ],
  "Footnote": [],
  "GrandTotal": 1,
  "GroupPercent": "",
  "ItemTitle": "",
  "ItemType": "Multilevel Pooling",
  "ReportItem": "",
  "RunOn": "This Item",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Rate by Loan Type",
  "_ItemName": "Multilevel Pooling",
  "_ItemPropNS": "#.CAS.CASReport.MLPITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Multilevel Pooling","Version":null}
}
```

## Template 7: Edit Set item

Only with the exact path of an Edit Set that exists in the user's file. In JSON every backslash in the path is written twice.

```json
{
  "AppendStatsToObjectLocation": "No",
  "Apply": "Yes",
  "CSGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I3","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Sort","Description":"Sort","Field":"SORT","Format":"I3","ListType":"","Other":"","Type":"Numeric"},{"Caption":"Align","Description":"Align","Field":"TEXT_ALIGNMENT","Format":"I10","ListType":"TEXT_ALIGNMENT","Other":"","Type":"Modlist"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "ColStatsItem": "{use object stats}",
  "Comments": [],
  "Condition": "",
  "ExcelReportItemOutputNamedRangeName": "",
  "ExcelReportItemOutputRowsAfter": 2,
  "ExcelReportItemOutputRowsBefore": 0,
  "ExcelReportItemOutputSetNamedRange": 1,
  "Footnote": [],
  "ItemTitle": "",
  "ReportItem": "\\CAS Items\\Edit Set\\Name of Edit Set",
  "RunOn": "Reference",
  "SMGrid": {
    "Data": [],
    "Dictionary": [{"Caption":"On","Description":"On","Field":"ONOFF","Format":"I1","ListType":"ONOFF","Other":"","Type":"List"},{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Condition","Description":"Condition","Field":"COND","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {"ItemType":"Grid"}
  },
  "Selection": "",
  "Title": "Edit Set",
  "_ItemName": "Edit Set",
  "_ItemPropNS": "#.CAS.CASReport.EDITEM",
  "_ItemVersion": "1",
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.000","ExternalRef":null,"ItemType":"","MachineName":"","Name":"","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.000"},
  "_Type": {"Name":"Edit Set","Version":null}
}
```

## Template 8: standalone Multilevel Pooling report

A Multilevel Pooling report on its own, not inside a CAS Report. It has its own title, output settings and column statistics. Report-level column statistics from a CAS Report do not apply to it.

```json
{
  "ActionType": "REP",
  "CAS": 0,
  "CSGrid": {
    "Data": [
      {"DESC":"Loan/Count","FMT":"CI12","EXP":"count LOANID"},
      {"DESC":"Current/Balance","FMT":"CF16.2","EXP":"total CURBAL"}
    ],
    "Dictionary": [{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {
      "ItemType": "Grid"
    }
  },
  "CSV": 0,
  "Comments": [],
  "Delimiter": "{comma}",
  "FListView": [
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Loan Type",
      "Format": "CI12",
      "Name": "RATETYPE",
      "Range": "None",
      "RangeEdit": {},
      "STotal": 1,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Ratetype",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    },
    {
      "Apply": "Field",
      "Based": "",
      "Calculation": "",
      "Desc": "Coupon",
      "Format": "CF12.4",
      "Name": "RATE",
      "Range": "Regular",
      "RangeEdit": {"Bound":"L < X <= U","Custom":[""],"DateFormat":"Default","DateIncrement":"","FromToDec":"to","HighEndDec":">=","HighEndPrefix":"Suffix","Increment":".5","LowEndDec":"<=","LowEndPrefix":"Prefix","LowerLimit":"0","RangeApply":"Regular","RangeFormat":"","Sample":[],"Sort":"Ascending","UpperLimit":"10"},
      "STotal": 0,
      "Top": 0,
      "TopN": "",
      "_ItemName": "Field Break",
      "_ItemPropNS": "#.CAS.MPOOLING.LVITEM",
      "_ItemVersion": "0"
    }
  ],
  "FdName": 0,
  "GrandTotal": 1,
  "GroupPercent": "{None}",
  "HTML": 1,
  "MFIELD": 0,
  "PDF": 0,
  "PageLayout": "Basic Setup",
  "Qualifier": "{double quotes}",
  "REP": 1,
  "RTF": 0,
  "ReportOutputType": "HTML",
  "SaveCas": "",
  "SaveCsv": "",
  "SaveXcel": "",
  "SubTitle": "",
  "Title": "Rate by Loan Type",
  "XCEL": 0,
  "XL": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.0000000Z","ExternalRef":null,"ItemType":"Multilevel Pooling","MachineName":"","Name":"Rate by Loan Type","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.0000000Z"},
  "lL": "{use stats below}"
}
```

## Template 9: standalone Cross Tab report

A Cross Tab report on its own, not inside a CAS Report.

```json
{
  "ActionType": "HTML",
  "All": 1,
  "CField": "DELQ",
  "CRange": {},
  "CSGrid": {
    "Data": [
      {"DESC":"Loan/Count","FMT":"CI12","EXP":"count LOANID"},
      {"DESC":"Current/Balance","FMT":"CF16.2","EXP":"total CURBAL"}
    ],
    "Dictionary": [{"Caption":"Description","Description":"Description","Field":"DESC","Format":"I20","ListType":"","Other":"","Type":"Text"},{"Caption":"Format","Description":"Format","Field":"FMT","Format":"I10","ListType":"FORMAT","Other":"","Type":"Modlist"},{"Caption":"Expression","Description":"Expression","Field":"EXP","Format":"I20","ListType":"","Other":"","Type":"Text"}],
    "MetaData": {
      "ItemType": "Grid"
    }
  },
  "Col": 0,
  "Comments": [],
  "FirstColCellTitle": "",
  "HTML": 1,
  "IColTot": 1,
  "IRowTot": 1,
  "IZeroCol": 0,
  "IZeroRow": 0,
  "NullValue": "0",
  "PDF": 0,
  "PageLayout": "Basic Setup",
  "RField": "STATE",
  "RRange": {},
  "RTF": 0,
  "Row": 0,
  "SubTitle": "",
  "Title": "State by Delinquency",
  "XCEL": 0,
  "_MetaData": {"CreateBy":"","CreatedOn":"1970-01-01T00:00:00.0000000Z","ExternalRef":null,"ItemType":"Cross Tab","MachineName":"","Name":"State by Delinquency","UpdatedBy":"","UpdatedOn":"1970-01-01T00:00:00.0000000Z"},
  "lL": "{use stats below}"
}
```

## Template 10: Report Item that runs a saved Cross Tab or Multilevel Pooling report

Inside a CAS Report, a Cross Tab or Multilevel Pooling item can run a saved standalone report from the user's CAS file. Copy Template 5 or Template 6 and replace only these properties. The saved report supplies its own fields and column statistics. The item keeps its own `Title`, `Selection` and `Condition`. Use a path only if the user gave it. Every backslash in the path is written twice.

```json
{
  "RunOn": "Reference",
  "ReportItem": "\\CAS Items\\CrossTab\\Name of saved Cross Tab"
}
```
<<<<< END FILE: instructions/report-templates.md >>>>>

<<<<< BEGIN FILE: reference/CAS_Expression_Language_Guide_for_LLMs.md >>>>>

# CAS Expression Language Guide for LLMs

## PURPOSE
This guide enables Large Language Models (LLMs) to generate syntactically correct CAS (Collateral Analysis System) expressions. CAS uses a **function-based syntax** (not mathematical operators) for all operations.

---

## SYNTAX GRAMMAR (FORMAL DEFINITION)

### Core Syntax Patterns
```ebnf
Expression       ::= SelectionExpr | SummaryExpr | RecordExpr

SelectionExpr    ::= BooleanExpr | "(" BooleanExpr ")"

SummaryExpr      ::= SimpleAggExpr
                   | WeightedAggExpr
                   | TopBottomExpr
                   | AcrossExpr
                   | RecAggExpr
                   | GrandExpr

SimpleAggExpr    ::= AggFunction Field [ "(" SelectionExpr ")" ]

WeightedAggExpr  ::= ("wa" | "nzwa") Field Field [ "(" SelectionExpr ")" ]

TopBottomExpr    ::= NumValue ("top" | "bottom") NumValue Field [Field] [ "(" SelectionExpr ")" ]

AcrossExpr       ::= AggFunction "across" Field Field { Field }

RecAggExpr       ::= "(" Field "rec" AggFunction ")" Field [ "(" SelectionExpr ")" ]
                   | "rectotal" Field Field
                   | "recmax" Field Field
                   | "recmin" Field Field

GrandExpr        ::= [ "(" SelectionExpr ")" ] "grand" "'" SummaryExprString "'"

RecordExpr       ::= ArithExpr
                   | StringExpr
                   | DateExpr
                   | LookupExpr
                   | MapExpr
                   | ConditionalExpr
                   | ValidationExpr

BooleanExpr      ::= ComparisonExpr
                   | LogicalExpr
                   | TestExpr
                   | "not" BooleanExpr
                   | "not" "(" BooleanExpr ")"
                   | "(" BooleanExpr ")"

ComparisonExpr   ::= Operand RelationalOp Operand
                   | Operand "in" TextList
                   | Operand "in" NumList
                   | Field StringSearchOp TextValue

LogicalExpr      ::= BooleanExpr "and" BooleanExpr
                   | BooleanExpr "or" BooleanExpr

TestExpr         ::= TestFunction Field [Field]

ArithExpr        ::= Operand ArithOp Operand
                   | [NumValue] RoundFunction Field
                   | "abs" Field

StringExpr       ::= NumValue ("take" | "takeright") Field
                   | Field "cat" (Field | TextValue)
                   | ("uppercase" | "lowercase" | "ljust" | "makenum") Field
                   | ("length" | "blank") Field

DateExpr         ::= Field DateOp (NumValue | Field)
                   | DateFunction Field
                   | "today"

LookupExpr       ::= "ziplookup" Field "'" LookupFieldName "'"

MapExpr          ::= Field "map" "'" MappingString "'"

ValidationExpr   ::= "okstate" Field
                   | "okdate" Field
                   | "validzip" Field Field

ConditionalExpr  ::= "if" BooleanExpr "(" Operand ")" "(" Operand ")"
                   | "if" "(" BooleanExpr ")" "(" Operand ")" "(" Operand ")"

Operand          ::= Field
                   | NumValue
                   | TextValue
                   | ArithExpr
                   | StringExpr
                   | DateExpr
                   | LookupExpr
                   | "(" SummaryExpr ")"
                   | "(" RecordExpr ")"

Field            ::= UPPERCASE_IDENTIFIER
Function         ::= lowercase_identifier
RelationalOp     ::= "gt" | "ge" | "lt" | "le" | "eq" | "ne"
ArithOp          ::= "plus" | "minus" | "times" | "div" | "power" | "max" | "min"
LogicalOp        ::= "and" | "or" | "not"
DateOp           ::= "mdiff" | "mplus" | "mminus"
DateFunction     ::= "eom" | "ddrop" | "dtoq"
RoundFunction    ::= "round" | "ceiling" | "floor" | "roundup" | "rounddown"
StringSearchOp   ::= "ss" | "element"
TestFunction     ::= "blank" | "dupes" | "firstoccur"
AggFunction      ::= "count" | "total" | "sum" | "avg" | "high" | "low" | "pct"
                   | "unique" | "uniquevals" | "percent" | "percentdown"
                   | "percentbybalance" | "percentbycount" | "cumulative"
TextList         ::= "'" TextValue { "," TextValue } "'"
NumList          ::= NumValue { " " NumValue }
TextValue        ::= [^']+
NumValue         ::= [-]?[0-9]+[.]?[0-9]*
MappingString    ::= FromValues "/" ToValue { ";" FromValues "/" ToValue }
FromValues       ::= Value { "," Value }
SummaryExprString ::= <any summary expression with doubled quotes for nested quotes>
LookupFieldName  ::= UPPERCASE_IDENTIFIER
```

### Function Argument Pattern
```
(LeftArg) functionName RightArg

Where:
  LeftArg  = Optional parameter that modifies behavior (precision, count, flags)
  Function = Always lowercase
  RightArg = Primary data (field or value)

Examples:
  .01 round BALANCE          (precision=.01, function=round, field=BALANCE)
  3 takeright ZIP            (count=3, function=takeright, field=ZIP)
  5 dupes LOANID             (minOccur=5, function=dupes, field=LOANID)
```

---

## FORBIDDEN PATTERNS (NEVER GENERATE)

```regex
Mathematical Symbols (FORBIDDEN):
[><=!&|]+                    ❌ No >, <, =, >=, <=, !=, &&, ||
\b(AND|OR|NOT)\b             ❌ No uppercase logical operators
"[^"]+"                      ❌ No double quotes for strings
FIELD\s*\(\s*'[^']+'\s*\)    ❌ No parentheses around in-list: FIELD('A','B')
\b[a-z]+\s+(gt|eq|in)\b      ❌ No lowercase field names
\b(GT|EQ|IN|TOTAL)\s+\b      ❌ No uppercase function names
```

---

## REQUIRED PATTERNS (ALWAYS GENERATE)

```regex
Correct Patterns:
\b[A-Z][A-Z0-9_]*\b\s+(gt|ge|lt|le|eq|ne)\s+   ✅ Field relationalOp value
\b[A-Z][A-Z0-9_]*\b\s+in\s+'[^']+(?:,[^']+)*'  ✅ Field in 'a,b,c'
\b(and|or|not)\b                                ✅ Lowercase logical operators
'[^']*'                                         ✅ Single quotes only
\b(total|count|avg|wa|nzwa)\s+[A-Z]            ✅ lowercase function FIELD
```

---

## FUNCTION CATALOG (QUICK REFERENCE)

### Pattern: FIELD relationalOp VALUE
```
gt    ✅ AMOUNT gt 1000              ❌ AMOUNT > 1000
ge    ✅ SCORE ge 500                ❌ SCORE >= 500
lt    ✅ RATIO lt 80                 ❌ RATIO < 80
le    ✅ DAYS le 30                  ❌ DAYS <= 30
eq    ✅ STATUS eq 'ACTIVE'          ❌ STATUS = 'ACTIVE'
ne    ✅ TYPE ne 'CLOSED'            ❌ TYPE != 'CLOSED'
```

### Pattern: FIELD in LIST
```
Text:    ✅ REGION in 'EAST,WEST'           ❌ REGION in ('EAST','WEST')
Numeric: ✅ TERM in 12 24 36                ❌ TERM in '12,24,36'
Single:  ✅ STATUS in 'ACTIVE'              ❌ STATUS in ('ACTIVE')
```

### Pattern: EXPR logicalOp EXPR
```
and   ✅ (AMOUNT gt 1000) and (STATUS eq 'ACTIVE')    ❌ AMOUNT > 1000 && STATUS = 'ACTIVE'
or    ✅ (SCORE ge 700) or (RATIO le 50)              ❌ SCORE >= 700 || RATIO <= 50
not   ✅ not (REGION in 'NORTH,SOUTH')                ❌ !(REGION in 'NORTH,SOUTH')
```

### Pattern: (LeftArg) function RightArg
```
round     ✅ .01 round BALANCE              ❌ round(BALANCE, .01)
take      ✅ 5 take NAME                    ❌ take(5, NAME)
takeright ✅ 3 takeright ZIP                ❌ ZIP.takeright(3)
dupes     ✅ 5 dupes LOANID                 ❌ dupes(LOANID, 5)
top       ✅ 1 top 3 STATE BALANCE          ❌ top(3, STATE, BALANCE)
```

### Pattern: Field arithmeticOp Value
```
plus   ✅ PRICE plus TAX                    ❌ PRICE + TAX
minus  ✅ REVENUE minus COST                ❌ REVENUE - COST
times  ✅ QUANTITY times PRICE              ❌ QUANTITY * PRICE
div    ✅ TOTAL div COUNT                   ❌ TOTAL / COUNT
power  ✅ BASE power EXPONENT               ❌ BASE ^ EXPONENT
```

### Pattern: summaryFunction Field (Selection)
```
count  ✅ count ID                          ❌ COUNT(ID)
total  ✅ total BALANCE                     ❌ SUM(BALANCE)
avg    ✅ avg AMOUNT                        ❌ AVG(AMOUNT)
wa     ✅ wa RATE BALANCE                   ❌ WAVG(RATE, BALANCE)
high   ✅ high SCORE                        ❌ MAX(SCORE)
low    ✅ low RATIO                         ❌ MIN(RATIO)
pct    ✅ pct BALANCE (STATUS eq 'ACTIVE') ❌ PERCENT(BALANCE WHERE STATUS='ACTIVE')

Optional Selection Criteria (like SUMIF):
total BALANCE (STATE eq 'CA')              Total balance for California only
avg RATE (PROPTYPE in 'SF,SFD')            Average rate for single family only
count ID (BALANCE gt 0)                    Count records with positive balance

Note: Selection criteria is enclosed in parentheses and applies filter before aggregation
```

### Pattern: if (condition)(trueValue)(falseValue)
```
✅ if (SCORE ge 500)('APPROVED')('DENIED')
✅ if (BALANCE eq 0)(0)(BALANCE)
✅ if (REGION in 'EAST,WEST')(1)(0)
❌ if SCORE >= 500 then 'APPROVED' else 'DENIED'
❌ SCORE >= 500 ? 'APPROVED' : 'DENIED'
```

---

## COMMON EXPRESSION TEMPLATES

### Selection Statements (Boolean)
```
Single condition:
  FIELD gt VALUE
  FIELD in 'VALUE1,VALUE2,VALUE3'
  blank FIELD
  not (FIELD eq VALUE)

Multiple conditions:
  (FIELD1 gt VALUE) and (FIELD2 eq VALUE)
  (FIELD1 eq VALUE) or (FIELD2 eq VALUE)
  (COND1) and (COND2) and (COND3)

Complex:
  (FIELD1 in 'A,B,C') and ((FIELD2 gt 100) or (FIELD3 eq 0))
  not ((FIELD1 eq 'X') and (FIELD2 lt 50))
  (count ID (TYPE eq 'SPECIAL')) gt 0
```

### Summary Expressions
```
Simple aggregation:
  count FIELD
  total FIELD
  avg FIELD
  wa FIELD WEIGHT

With condition:
  total FIELD (CONDITION)
  count FIELD (FIELD2 eq VALUE)
  wa FIELD WEIGHT (FIELD3 gt VALUE)

Specialized:
  unique FIELD
  uniquevals FIELD
  1 top 5 CATEGORY AMOUNT
  pct FIELD (CONDITION)
```

### Record Level Calculations
```
Arithmetic:
  FIELD1 plus FIELD2
  VALUE1 times VALUE2
  FIELD div CONSTANT

With precision:
  .01 round AMOUNT
  .125 round RATE

String operations:
  5 take TEXT
  3 takeright ZIP
  TEXT1 cat TEXT2

Conditional:
  if (CONDITION)(VALUE1)(VALUE2)
  if (FIELD eq 0)(DEFAULT)(FIELD)

Lookups:
  ziplookup ZIP 'POPULATION'
  FIELD map 'A/X;B/Y'

Group aggregations:
  rectotal BALANCE ACCOUNTID
  (ACCOUNTID rec total) BALANCE
  total across FIELD1 FIELD2 FIELD3
```

---

## CRITICAL RULES

### Rule 1: Use Function Names, NEVER Mathematical Symbols
CAS expressions use **lowercase function names**, not symbols like `>`, `<`, `=`, `≥`, `≤`, `≠`.

### Rule 2: Fields Are Always UPPERCASE
All field names in CAS are UPPERCASE (e.g., `AMOUNT`, `STATUS`, `CATEGORY`, `VALUE`)

### Rule 3: Functions Are Always lowercase
All function names are lowercase (e.g., `gt`, `eq`, `in`, `total`, `avg`)

### Rule 4: Evaluation Order - Left and Right Arguments
CAS functions take a left argument and/or a right argument, and expressions are evaluated **right to left** with **no operator precedence**:
- **Left arguments** come BEFORE the function name (optional parameters, modifiers)
- **Right arguments** come AFTER the function name (primary data)
- A function's right argument is the entire expression to its right, up to a closing parenthesis
- Use parentheses to control grouping, e.g. `(A plus B) times C`; without them `A plus B times C` means `A plus (B times C)`
- Pattern: `(LeftArg) functionName RightArg`
- Examples:
  - `3 takeright ZIPCODE` (take 3 chars from right side)
  - `.01 round BALANCE` (round to .01 precision)
  - `5 dupes LOANID` (flag items appearing 5+ times)
  - `(ACCOUNTID rec total) BALANCE` (group total by account)

**Always check JSON function definitions for leftArgs vs rightArgs to determine correct syntax.**

---

## COMPARISON OPERATORS (RELATIONAL FUNCTIONS)

### CAS vs Other Languages - Quick Reference

| Operation | CAS | SQL | Python | Excel | JavaScript | R |
--|--|--|--|--|--|--
| Greater than | `gt` | `>` | `>` | `>` | `>` | `>` |
| Greater or equal | `ge` | `>=` | `>=` | `>=` | `>=` | `>=` |
| Less than | `lt` | `<` | `<` | `<` | `<` | `<` |
| Less or equal | `le` | `<=` | `<=` | `<=` | `<=` | `<=` |
| Equal | `eq` | `=` | `==` | `=` | `===` | `==` |
| Not equal | `ne` | `<>` or `!=` | `!=` | `<>` | `!==` | `!=` |
| In list | `in` | `IN` | `in` | n/a | `includes()` | `%in%` |
| And | `and` | `AND` | `and` | `AND()` | `&&` | `&` |
| Or | `or` | `OR` | `or` | `OR()` | `\|\|` | `\|` |
| Not | `not` | `NOT` | `not` | `NOT()` | `!` | `!` |

### Complete Function Reference

| ❌ NEVER USE | ✅ ALWAYS USE | Description | Example |
--|--|--|--
| `>` | `gt` | Greater than | `AMOUNT gt 1000` |
| `>=` or `≥` | `ge` | Greater than or equal | `SCORE ge 500` |
| `<` | `lt` | Less than | `RATIO lt 80` |
| `<=` or `≤` | `le` | Less than or equal | `DAYS le 30` |
| `=` or `==` | `eq` | Equal to | `STATUS eq 'ACTIVE'` |
| `!=` or `≠` or `<>` | `ne` | Not equal to | `TYPE ne 'CLOSED'` |
| `in ()` or `∈` | `in` | In list | `REGION in 'EAST,WEST,CENTRAL'` |

### Detailed Function Specifications

#### gt (Greater Than)
```
Syntax: NumField1 gt NumField2
Type: Relational
Result: Boolean (1 if true, 0 if false)

Examples:
AMOUNT gt 1000
PRICE gt COST
BALANCE gt 0
SCORE gt 500
```

#### ge (Greater Than or Equal)
```
Syntax: NumField1 ge NumField2
Type: Relational
Result: Boolean

Examples:
VALUE ge 100
SCORE ge 500
QUANTITY ge 10
BALANCE ge 50000
```

#### lt (Less Than)
```
Syntax: NumField1 lt NumField2
Type: Relational
Result: Boolean

Examples:
PRICE lt 999.99
DISCOUNT lt LISTPRICE
DAYS lt 90
RATIO lt 50
```

#### le (Less Than or Equal)
```
Syntax: NumField1 le NumField2
Type: Relational
Result: Boolean

Examples:
AMOUNT le 5000
RATIO le 100
DAYS le 30
TERM le 360
```

#### eq (Equal To)
```
Syntax: LeftInput eq RightInput
Type: Relational
Result: Boolean
Accepts: Text, Date, Numeric, Boolean

Examples:
PRICE eq COST
TERM eq 12
STATUS eq 'ACTIVE'
ID eq '1000045'
CATEGORY eq 'A'
```

#### ne (Not Equal To)
```
Syntax: LeftInput ne RightInput
Type: Relational
Result: Boolean
Accepts: Text, Numeric

Examples:
NEWVALUE ne OLDVALUE
TERM ne 12
STATUS ne 'CLOSED'
ID ne '1000045'
TYPE ne 'INACTIVE'
```

#### in (In List)
```
Syntax: FIELD in 'value1,value2,value3'
Type: Relational
Result: Boolean
Note: Case sensitive, values comma-separated inside quotes

Examples (Text):
REGION in 'EAST,WEST,CENTRAL'
STATUS in 'ACTIVE,PENDING'
CATEGORY in 'A,B,C'

Examples (Numeric):
TERM in 12,24,36
QUANTITY in 100,250,500

Examples (Single Value):
ID in '1000032'
STATUS in 'ACTIVE'
```

**⚠️ CRITICAL SYNTAX RULES FOR `in`:**
- Text values: Use single quotes with comma-separated values
  - ✅ `REGION in 'EAST,WEST,CENTRAL'`
  - ❌ `REGION in ('EAST','WEST','CENTRAL')` (wrong - no parentheses)
  - ❌ `REGION in (EAST WEST CENTRAL)` (wrong - no parentheses, no quotes)
  - ❌ `REGION in 'EAST' 'WEST' 'CENTRAL'` (wrong - separate strings)
- Numeric values: Space-separated, no quotes
  - ✅ `TERM in 12 24 36`
  - ❌ `TERM in '12,24,36'` (wrong for numbers)

---

## LOGICAL OPERATORS

### and (Logical AND)
```
Syntax: BoolLeft and BoolRight
Type: Logical
Result: Boolean (1 if both true, 0 otherwise)

Examples:
(AMOUNT gt 1000) and (STATUS eq 'ACTIVE')
(REGION in 'EAST,WEST') and (BALANCE gt 50000) and (FLAG eq 1)
(BALANCE gt 0) and (SCORE ge 500)
VALUE gt 100 and VALUE lt 1000
```

### or (Logical OR)
```
Syntax: BoolExpr1 or BoolExpr2
Type: Logical
Result: Boolean (1 if either or both true, 0 otherwise)

Examples:
(AMOUNT gt 5000) or (PRIORITY eq 'HIGH')
(REGION eq 'EAST') or (REGION eq 'WEST')
(DAYS eq 0) or (STATUS in 'PENDING')
```

### not (Logical NOT)
```
Syntax: not SelectionStatement
Type: Relational
Result: Boolean (reverses True/False)

Examples:
not REGION in 'NORTH,SOUTH'
not (CATEGORY in 'X,Y,Z')
not (AMOUNT gt 10000)
not blank CUSTOMERNAME
```

---

## THREE TYPES OF CAS EXPRESSIONS

### 1. Selection Statements (Boolean Expressions)
**Purpose**: Filter records - returns True (1) or False (0) for each record
**Used in**: Selection Criteria, Partitions, Edit Sets, WHERE clauses

```
Examples:
AMOUNT gt 1000
REGION in 'EAST,WEST,CENTRAL'
BALANCE gt 0
(RATIO gt 50) and (SCORE ge 500)
not (STATUS eq 'CLOSED')
```

### 2. Summary Expressions
**Purpose**: Aggregate data into one result
**Used in**: Reports, Column Stats, Summary Stats

```
Common Summary Functions:
count ID                        Count records
total AMOUNT                    Sum values
wa VALUE WEIGHT                 Weighted average
nzwa VALUE WEIGHT              Non-zero weighted average
avg AMOUNT                      Average
high SCORE                      Maximum
low SCORE                       Minimum
pct AMOUNT (RATIO gt 50)       Row percent: what percent of the balance in this row is in the selection

Combined with Selection:
total AMOUNT (STATUS eq 'ACTIVE')
count ID (REGION in 'EAST,WEST')
wa VALUE WEIGHT (SCORE ge 500)
```

### 3. Record Level Expressions
**Purpose**: Calculate new value for every record
**Used in**: Calculation Sets, computed fields

```
Examples:
.01 round VALUE                 Round VALUE to nearest 0.01
PRICE plus TAX                 Add fields
QUANTITY times PRICE           Multiply fields
if (DISCOUNT gt 0)('SALE')('REGULAR') Conditional

With Selection:
if (SCORE ge 500)('APPROVED')('DENIED')
if (REGION in 'EAST,WEST')(1)(0)
```

---

## COMMON PATTERNS AND IDIOMS

### Numeric Ranges
```
Between two values:
VALUE gt 100 and VALUE lt 1000
SCORE ge 300 and SCORE le 850

Using range functions:
VALUE between 100 1000
VALUE rcc 100 1000              Range closed/closed (inclusive both)
```

### Multiple Conditions
```
Complex AND:
(AMOUNT gt 10000) and (SCORE ge 500) and (RATIO le 80)

Complex OR:
(REGION eq 'EAST') or (REGION eq 'WEST') or (REGION eq 'CENTRAL')

Better with 'in':
REGION in 'EAST,WEST,CENTRAL'

Mixed:
(REGION in 'EAST,WEST') and (AMOUNT gt 10000) and ((SCORE ge 500) or (RATIO le 80))
```

### Text Comparisons
```
Exact match:
STATUS eq 'ACTIVE'
CATEGORY eq 'A'
TYPE eq 'STANDARD'

List membership:
REGION in 'EAST,WEST,CENTRAL,SOUTH'
CATEGORY in 'A,B,C'

Not equal:
STATUS ne 'CLOSED'
REGION ne 'EXCLUDED'

Exclusion:
not (CATEGORY in 'X,Y,Z')
```

### Date Comparisons
```
ENDDATE lt today
STARTDATE ge '2020-01-01'
PROCESSDATE eq REPORTDATE
```

### Missing Data / Null Handling

**IMPORTANT: CAS does not have NULL types.**

During data import, all null/NULL values are automatically converted:
- **Numeric fields**: `null` → `0` (or override with custom value like -9999)
- **Text fields**: `null` → `''` (blank/empty string)
- **Date fields**: `null` → `0` (invalid date)

This conversion happens at import time and can be customized in import settings to distinguish nulls from actual values.

#### Checking for Missing/Blank Values

Use `blank` for Text fields. It returns 1 for empty text or all spaces and 0 otherwise. Test numeric zero separately:

```
blank CUSTOMERNAME              Text is empty or all spaces
not blank CUSTOMERNAME          Text contains a non-space character
CURBAL eq 0                     Numeric balance is zero
```

#### Comparison with Other Languages

| Language | Null Representation | Check for Null | CAS Equivalent |
--|--|--|--
| SQL | `NULL` | `IS NULL` / `IS NOT NULL` | `blank` / `not blank` |
| Python | `None` | `is None` / `pd.isna()` | `blank` |
| R | `NA` | `is.na()` | `blank` |
| Excel | Empty cell | `ISBLANK()` | `blank` |
| JavaScript | `null` / `undefined` | `== null` | `blank` |

#### Practical Implications

**No need for COALESCE/ISNULL:**
```
SQL:     COALESCE(INCOME, 0)
CAS:     INCOME                    Already 0 if imported as null
```

**Empty text checks:**
```
SQL:     WHERE NAME IS NOT NULL AND NAME != ''
CAS:     not blank NAME                           Selection expression
```

**Numeric calculations:**
```
SQL:     COALESCE(AMT1, 0) + COALESCE(AMT2, 0)
CAS:     AMT1 plus AMT2                           Nulls already converted to 0
```

#### Best Practices

1. **Use `blank` for Text fields** to check for empty strings
2. **For Numeric fields**, import settings allow overriding the default 0 conversion (e.g., use -9999 to distinguish nulls from actual zeros)
3. **Date validation**: Use `invaliddate` function rather than checking for 0
4. **Import settings**: Configure null conversion values during import to preserve distinction between missing data and actual values when needed

---

## ARITHMETIC FUNCTIONS

### CAS vs Other Languages - Arithmetic Operations

| Operation | CAS | SQL | Python | Excel | JavaScript | R |
--|--|--|--|--|--|--
| Addition | `plus` | `+` | `+` | `+` | `+` | `+` |
| Subtraction | `minus` | `-` | `-` | `-` | `-` | `-` |
| Multiplication | `times` | `*` | `*` | `*` | `*` | `*` |
| Division | `div` | `/` | `/` | `/` | `/` | `/` |
| Power | `power` | `POWER()` | `**` | `^` or `POWER()` | `**` | `^` |
| Maximum | `max` | `GREATEST()` | `max()` | `MAX()` | `Math.max()` | `max()` |
| Minimum | `min` | `LEAST()` | `min()` | `MIN()` | `Math.min()` | `min()` |
| Round | `round` | `ROUND()` | `round()` | `ROUND()` | `Math.round()` | `round()` |
| Absolute | `abs` | `ABS()` | `abs()` | `ABS()` | `Math.abs()` | `abs()` | `\ |

### CAS Arithmetic Syntax

```
Function | Syntax Pattern       | Example
---------|----------------------|-------------------------
plus     | X plus Y             | VALUE1 plus VALUE2
minus    | X minus Y            | TOTAL minus DISCOUNT
times    | X times Y            | QUANTITY times PRICE
div      | X div Y              | AMOUNT div COUNT
power    | X power Y            | BASE power EXPONENT
max      | X max Y              | VALUE1 max VALUE2
min      | X min Y              | VALUE1 min VALUE2
abs      | abs X                | abs DIFFERENCE
round    | (Precision) round X  | .01 round BALANCE
```

### Rounding Functions
```
Function     | Syntax Pattern              | Example
-------------|-----------------------------|--------------------------
round        | (Precision) round Value     | .01 round VALUE
ceiling      | Precision ceiling Value     | .5 ceiling VALUE
roundup      | roundup Value               | roundup VALUE
floor        | floor Value                 | floor VALUE
rounddown    | rounddown Value             | rounddown VALUE

Examples:
.01 round 123.456          Returns 123.46 (round to nearest penny)
.125 round 5.2             Returns 5.25 (round to nearest 0.125)
round VALUE                Rounds to nearest integer (precision=1, default)
```

**Note**: While arithmetic uses function names, they're less commonly needed in selection statements.

---

## STRING/TEXT FUNCTIONS

### CAS vs Other Languages - String Operations

| Operation | CAS | SQL | Python | Excel | R |
--|--|--|--|--|--
| Is blank/empty | `blank` | `IS NULL` or `= ''` | `== ''` or `.isna()` | `ISBLANK()` | `is.na()` |
| Uppercase | `uppercase` | `UPPER()` | `.upper()` | `UPPER()` | `toupper()` |
| Lowercase | `lowercase` | `LOWER()` | `.lower()` | `LOWER()` | `tolower()` |
| Concatenate | `cat` | `+` or `CONCAT()` | `+` | `&` | `paste()` |
| Length | `length` | `LEN()` | `len()` | `LEN()` | `nchar()` |
| Substring | `take`, `takeright` | `SUBSTRING()` | `[n:m]` | `MID()` | `substr()` |
| Search | `ss` | `LIKE` or `CHARINDEX()` | `in` or `.find()` | `SEARCH()` | `grepl()` |
| To number | `makenum` | `CAST()` | `int()` | `VALUE()` | `as.numeric()` |
| Trim left | `ljust` | `LTRIM()` | `.lstrip()` | `TRIM()` | `trimws()` |

### CAS String Function Syntax

```
Function     | Syntax Pattern           | Example
-------------|--------------------------|---------------------------
blank        | blank TextField          | blank CUSTOMERNAME
uppercase    | uppercase TextField      | uppercase NAME
lowercase    | lowercase TextField      | lowercase STATUS
cat          | Field1 cat Field2        | TERM cat ' months'
length       | length TextField         | length DESCRIPTION
takeright    | NumChar takeright Field  | 3 takeright CODE
take         | NumChar take Field       | 5 take DESCRIPTION
word         | word TextField Delim N   | word TEXT ' ' 5
ljust        | ljust TextField          | ljust TEXT
makenum      | makenum TextField        | makenum TEXTFIELD
```

### String Manipulation Examples
```
5 take 'ABCDEFGH'              Returns 'ABCDE' (first 5 chars)
3 takeright 'ABCDEFGH'         Returns 'FGH' (last 3 chars)
makenum '123'                  Returns 123 (text to number)
ljust '  ABC  '                Returns 'ABC  ' (left justified)
```

### String Search and Testing

#### ss (Search String)
```
Syntax: TextField ss 'searchtext'
Purpose: Check if substring exists within a text field
Result: Boolean (1 if found, 0 if not found)

Examples:
NAME ss 'INC'                  Check if 'INC' appears anywhere in NAME
DESCRIPTION ss 'PREMIUM'       Check if 'PREMIUM' appears in DESCRIPTION
ADDRESS ss 'MAIN'              Check if 'MAIN' appears in ADDRESS

Usage in Selection:
NAME ss 'CORP'                 Select records with 'CORP' in name
not (DESCRIPTION ss 'OLD')     Exclude records containing 'OLD'
```

#### element (Character Existence)
```
Syntax: TextField element 'characters'
Purpose: Check if any of the specified characters exist in field
Result: Boolean (1 if any character found, 0 if none found)

Examples:
PAYHIST element '345'          Check if PAYHIST contains 3, 4, or 5
CODE element 'XYZ'             Check if CODE contains X, Y, or Z

Note: Tests for individual character presence, not substring
```

#### Comparison: ss vs element vs in vs eq
```
DIFFERENCE:

ss - Substring search (partial match anywhere):
   NAME ss 'CORP'              Finds 'CORPORATION', 'CORP', 'INCORPORATED'

element - Character existence (any individual char):
   TEXT element 'ABC'          Finds if A, B, or C exist (not necessarily together)

in - List membership (exact match from list):
   STATUS in 'ACTIVE,PENDING'  Exact match to 'ACTIVE' or 'PENDING' only

eq - Exact equality (single value):
   STATUS eq 'ACTIVE'          Must exactly equal 'ACTIVE'

SELECTION EXAMPLES:
NAME ss 'BANK'                 Any name containing 'BANK' substring
STATUS in 'A,B,C'              Status is exactly A, B, or C
STATUS eq 'ACTIVE'             Status is exactly 'ACTIVE'
CODE element '123'             Code contains digit 1, 2, or 3
```

### Advanced Pattern Matching (Regular Expressions)

For complex text pattern matching beyond basic string functions, CAS provides regex functions using PCRE (Perl Compatible Regular Expressions) syntax.

**When to use simpler functions instead:**

*Text Comparison/Search:*
- Exact match: use `eq` (STATUS eq 'ACTIVE')
- List membership: use `in` (STATE in 'CA,NY,TX')
- Substring search: use `ss` (NAME ss 'CORP')
- Character presence: use `element` (CODE element '123')
- Empty/missing: use `blank` (blank FIELD)

*Format Validation:*
- Date validation: use `okdate` or `invaliddate` (okdate STARTDATE)
- State code validation: use `okstate` (okstate STATE)
- ZIP code validation: use `okzip` or `validzip` (validzip ZIP STATE)
- Phone validation: use `okphone` (okphone PHONE)
- ULI validation: use `ulivalidate` (ulivalidate ULI)
- Payment history: use `payhistvalidate` (payhistvalidate PAYHIST)

*Text Extraction:*
- Get first N characters: use `take` (5 take NAME)
- Get last N characters: use `takeright` (4 takeright ZIP)
- Extract word by position: use `word` (word TEXT ' ' 2)
- Count words: use `wordcount` (wordcount DESCRIPTION)
- Extract state from ZIP: use `ziplookup` (ziplookup ZIP 'STATE')

*Text Manipulation:*
- Change case: use `uppercase`, `lowercase`, `propercase`
- Remove whitespace: use `trim`, `ljust`, `rjust`
- Strip characters: use `bstrip`, `fstrip`
- Concatenate: use `cat` for two fields (FIRST cat LAST), or `catenate` for multiple (catenate FIRST ' ' LAST)
- Get length: use `length` (length NAME)
- Type conversion: use `makenum`, `maketext`, `makedate`, or `todate` (newer, handles multiple formats)

**When to use regex functions:**
- Pattern validation (email format, phone format, ZIP+4 format, custom formats)
- Extract parts from structured text (area code from phone, domain from email)
- Complex pattern matching (words starting with capital, dates embedded in text)
- Find/replace with patterns (remove non-digits, collapse multiple spaces)
- Position/length of pattern matches
- Count occurrences of patterns (count specific characters in payment history strings)
- Payment history analysis (count late payments, find patterns in PAYHIST fields like '0000X0' patterns)
- Extract specific sequences (find consecutive occurrences, isolated matches)
- Complex string cleaning (remove everything except specific patterns)
- Conditional extraction (get text matching multiple alternate patterns)

#### Regex Function Overview

| Function | Purpose | Returns | Example Use Case |
--|--|--|--
| regexmatch | Count matches | Numeric | Count late payments in PAYHIST field |
| regexsearch | Extract matches | Text (delimited) | Extract loan numbers, ULIs, or property IDs |
| regexreplace | Replace matches | Text | Mask SSNs for privacy, standardize loan numbers |
| regexindex | Find position | Numeric/Text (delimited) | Find position of first delinquency in payment history |
| regexlength | Match length | Numeric/Text (delimited) | Measure length of consecutive late payments |

#### Understanding the Limit Parameter

All regex functions accept an optional left argument to control results:

**regexmatch and regexreplace** (default 0 = all):
```
regexmatch FIELD 'pattern'      Count ALL occurrences (default)
regexreplace FIELD 'X' 'Y'      Replace ALL occurrences (default)
```

**regexsearch, regexindex, regexlength** (default 1 = first only):
```
regexsearch FIELD 'pattern'      Return FIRST match only (default)
0 regexsearch FIELD 'pattern'    Return ALL matches (pipe-delimited)
2 regexsearch FIELD 'pattern'    Return first 2 matches (pipe-delimited)
```

**When to include the left argument:**
- **Omit it** when using default behavior (most common)
- **Include 0** for regexsearch/regexindex/regexlength when you need ALL matches
- **Include N** for regexsearch/regexindex/regexlength when you need first N matches

#### Pattern Validation Examples

```
Email format check (returns 0 or 1):
regexmatch EMAIL '^\w+@\w+\.\w+$'

Phone format check (returns 0 or 1):
regexmatch PHONE '^\d{3}-\d{3}-\d{4}$'

ZIP code validation (5 or 5+4):
regexmatch ZIP '^\d{5}(-\d{4})?$'

Social Security Number format:
regexmatch SSN '^\d{3}-\d{2}-\d{4}$'

Payment history format (24 months, valid codes):
regexmatch PAYHIST '^[0-9CXYZ ]{24}$'

Usage in selection (flag invalid):
not (regexmatch EMAIL '^\w+@\w+\.\w+$')
```

#### Text Extraction Examples

```
Extract ALL SSN patterns from text:
0 regexsearch TEXT '\b\d{3}-\d{2}-\d{4}\b'    (0 = returns pipe-delimited list)

Extract first capitalized word:
regexsearch NAME '\b[A-Z][A-Za-z]+\b'           (default = first only)

Extract ALL numbers from text:
0 regexsearch DESCRIPTION '\d+'                  (0 = returns pipe-delimited list)

Extract email domain:
regexsearch EMAIL '@(\w+\.\w+)$'                (default = first only)

Extract area code from phone:
regexsearch PHONE '^\d{3}'                       (default = first only)
```

#### Text Replacement Examples

```
Remove all non-digits:
regexreplace PHONE '[^0-9]' ''

Collapse multiple spaces to single space:
regexreplace TEXT '\s+' ' '

Remove special characters:
regexreplace NAME '[^A-Za-z0-9 ]' ''

Mask SSN (show last 4 only):
regexreplace SSN '\d{3}-\d{2}-(\d{4})' '***-**-$1'

Replace multiple patterns:
regexreplace FIELD 'X+R' 'R'
```

#### Position and Length Examples

```
Find position of @ in email (first character is 1; no match returns 0):
regexindex EMAIL '@'

Find position of first digit:
regexindex TEXT '\d'

Get ALL word positions:
0 regexindex TEXT '\b\w+\b'           (positions separated by '|' by default; blank if none)

Get length of first word:
regexlength TEXT '\b\w+\b'             (default = first only)

Get ALL word lengths:
0 regexlength TEXT '\b\w+\b'          (0 = returns pipe-delimited list)
```

#### Practical Workflow Examples

**Data Validation:**
```
Flag records with invalid email format:
not (regexmatch EMAIL '^\w+@\w+\.\w+$')

Selection: only valid phone numbers:
regexmatch PHONE '^\d{3}-\d{3}-\d{4}$'
```

**Data Extraction:**
```
Extract area code as new field (Record Expression):
regexsearch PHONE '^\d{3}'

Extract domain from email (Record Expression):
regexsearch EMAIL '@(.+)$'
```

**Data Cleaning:**
```
Standardize phone to digits only (Record Expression):
regexreplace PHONE '[^0-9]' ''

Remove extra whitespace (Record Expression):
regexreplace TEXT '\s+' ' '
```

**Conditional Logic:**
```
Count occurrences of pattern:
regexmatch DESCRIPTION 'premium|deluxe|elite'

Check if field contains any digit:
regexmatch CODE '\d'
```

**Payment History Analysis:**
```
Count late payments (X = 30 days late):
regexmatch PAYHIST 'X'

Count serious delinquencies (30, 60, 90+ days late):
regexmatch PAYHIST '[XYZ]'

Count all non-current payments:
regexmatch PAYHIST '[^0C ]'

Find records with recent late payments (first 6 positions):
regexsearch PAYHIST '^.{0,5}[XYZ]'

Count consecutive late payments:
regexmatch PAYHIST 'X{2,}'

Find severe patterns (60+ days or worse):
regexmatch PAYHIST '[YZ9]'

Extract first 12 months of payment history:
regexsearch PAYHIST '^.{12}'

Check for perfect payment history (only 0s and Cs):
regexmatch PAYHIST '^[0C]+$'

Selection: flag accounts with 3+ late payments:
(regexmatch PAYHIST '[XYZ]') ge 3
```

#### Common Regex Pattern Reference

```
Basic Patterns:
\d or [0-9]         Digit (0-9)
\w or [A-Za-z0-9_]  Word character (letter, digit, underscore)
\s                  Whitespace (space, tab, newline)
\D                  Non-digit
\W                  Non-word character
\S                  Non-whitespace
.                   Any character (except newline)

Anchors:
^                   Start of string
$                   End of string
\b                  Word boundary

Quantifiers:
+                   One or more
*                   Zero or more
?                   Zero or one (also: optional)
{n}                 Exactly n times
{n,}                n or more times
{n,m}               Between n and m times

Character Classes:
[abc]               Any of: a, b, or c
[^abc]              Not: a, b, or c
[a-z]               Any lowercase letter
[A-Z]               Any uppercase letter
[0-9]               Any digit

Grouping:
(pattern)           Capture group (for back-reference)
(?:pattern)         Non-capturing group
(a|b)               OR: match a or b

Special:
\                   Escape special character
```

#### Comparison with Other Languages

| Task | CAS | Python | JavaScript | SQL (Oracle) |
--|--|--|--|--
| Test match | `regexmatch FIELD 'pattern'` | `bool(re.search())` | `/pattern/.test()` | `REGEXP_LIKE()` |
| Count matches | `regexmatch FIELD 'pattern'` | `len(re.findall())` | `match(/g/).length` | N/A |
| Extract all | `0 regexsearch FIELD 'pattern'` | `re.findall()` | `.match(/g/)` | `REGEXP_SUBSTR()` |
| Extract first | `regexsearch FIELD 'pattern'` | `re.search().group()` | `.match()[0]` | `REGEXP_SUBSTR()` |
| Replace | `regexreplace FIELD 'pat' 'repl'` | `re.sub()` | `.replace(/pat/g, 'repl')` | `REGEXP_REPLACE()` |
| Find position | `regexindex FIELD 'pattern'` | `re.search().start()` | `.search()` | `REGEXP_INSTR()` |

#### Important Notes

1. **PCRE Syntax**: Uses Perl-compatible regular expressions (standard regex syntax)
2. **Performance**: For simple operations, prefer basic functions (`eq`, `in`, `ss`, `element`) over regex
3. **Case Sensitivity**: Regex is case-sensitive by default (use `(?i)` flag for case-insensitive matching)
4. **Escaping**: In CAS expressions, backslashes must be escaped: use `\\d` for digit pattern
5. **Return Type**:
   - `regexmatch` returns Numeric (count)
   - Other functions return Text (single value or pipe-delimited list)
6. **Delimiter**: Multiple results are pipe-delimited; use `word` function to parse if needed
7. **No Match**: Returns `0` (regexmatch) or `''` (empty text) when pattern not found

#### Decision Tree: Which Function to Use?

```
Need to search text?
├─ Exact match to one value? → Use eq
├─ Exact match to multiple values? → Use in
├─ Check if substring exists? → Use ss
├─ Check if any character exists? → Use element
├─ Complex pattern (email, phone, format)? → Use regexmatch
├─ Extract matching text? → Use regexsearch
├─ Replace pattern with text? → Use regexreplace
├─ Find where pattern is located? → Use regexindex
└─ Get length of matched pattern? → Use regexlength
```

---

## SUMMARY FUNCTIONS (Aggregations)

### CAS vs Other Languages - Aggregation Functions

| Operation | CAS | SQL | Python (pandas) | Excel | R (dplyr) |
--|--|--|--|--|--
| Count | `count` | `COUNT()` | `.count()` | `COUNT()` | `n()` |
| Sum/Total | `total` or `sum` | `SUM()` | `.sum()` | `SUM()` | `sum()` |
| Average | `avg` | `AVG()` | `.mean()` | `AVERAGE()` | `mean()` |
| Weighted Avg | `wa` | `SUM(a*b)/SUM(b)` | `.average(weights=)` | `SUMPRODUCT()/SUM()` | `weighted.mean()` |
| Maximum | `high` | `MAX()` | `.max()` | `MAX()` | `max()` |
| Minimum | `low` | `MIN()` | `.min()` | `MIN()` | `min()` |
| Count Distinct | `unique` | `COUNT(DISTINCT)` | `.nunique()` | n/a | `n_distinct()` |
| Standard Dev | `sdev` | `STDDEV()` | `.std()` | `STDEV()` | `sd()` |
| Variance | `variance` | `VARIANCE()` | `.var()` | `VAR()` | `var()` |

### CAS Summary Function Syntax

```
Function         | Syntax Pattern                       | Example
-----------------|--------------------------------------|-------------------------
count            | count Field (Selection)              | count ID
total            | total Field (Selection)              | total AMOUNT
sum              | sum Field (Selection)                | sum AMOUNT
avg              | avg Field (Selection)                | avg VALUE
wa               | wa Field WeightField (Selection)     | wa VALUE WEIGHT
nzwa             | nzwa Field WeightField (Selection)   | nzwa VALUE WEIGHT
high             | high Field (Selection)               | high SCORE
low              | low Field (Selection)                | low RATIO
pct              | pct Field (Selection)                | pct AMOUNT (STATUS eq 'ACTIVE')
percentacross    | percentacross Field (same as pct)    | percentacross AMOUNT
unique           | unique Field (Selection)             | unique CATEGORY
uniquevals       | (MaxCount) uniquevals Field (Sort) (Selection) | uniquevals STATUS
```

### Grouping Functions (Used in Column Stats)
```
Function           | Purpose                    | Example
-------------------|----------------------------|-------------------------
percent            | Percent of overall total   | percent BALANCE
percentc           | Cumulative percent down    | percentc BALANCE
percentdown        | Same as percent            | percentdown BALANCE
percentbybalance   | Percent by balance         | percentbybalance AMOUNT
percentbycount     | Percent by count           | percentbycount ID
cumulative         | Running total down         | cumulative BALANCE
```

**pct versus percent** (they give different numbers; do not swap them):
- `pct` is the row percentage: what percent of the balance in this row is delinquent is `pct BALANCE (DELQ ge 3)`.
- `percent` is the column percentage: what percent of the overall balance this row represents is `percent BALANCE`. With no selections the rows add up to 100.
- If a request says only "percent" or "share" and it is not clear which is meant, ask whether the user wants it within each row (`pct`) or as a share of the overall total (`percent`).

### Top/Bottom Functions
```
Function | Syntax Pattern                                  | Example
---------|-------------------------------------------------|-----------------------------
top      | ResultType top Count TextField (WeightField)   | 1 top 5 CATEGORY AMOUNT
bottom   | ResultType bottom Count TextField (WeightField)| 1 bottom 3 REGION BALANCE

ResultType values:
  1   = Percentage text: 'NY(20%),NJ(15%),CT(11%)'
  1.1 = Percentage text with 1 decimal: 'NY(20.1%),NJ(15.2%)'
  2   = Text only: 'NY,NJ,CT'
  3   = Numeric cumulative percentage: 46.234
  4   = Whole numbers only
  4.1 = Floating point numbers

Examples:
1 top 3 STATE BALANCE          Top 3 states by balance with percentages
2 top 5 ZIP                    Top 5 ZIPs as text list (count only, no weight)
```

### Record-Level Group Aggregations

These functions calculate summaries **for each record** based on grouping:

#### rectotal (Record Total)
```
Syntax: rectotal VALUEFIELD KEYFIELD
Purpose: Calculate total for all records with same key
Result: Each record gets the group total

Examples:
rectotal BALANCE ACCOUNTID     Each record shows total balance for that account
rectotal 1 LOANID              Each record shows count of records for that loan

Usage:
Create a field showing group totals on every record
Calculate percentage of group: BALANCE div rectotal BALANCE ACCOUNTID
```

#### recmax / recmin (Record Max/Min)
```
Syntax: recmax VALUEFIELD KEYFIELD
Purpose: Get max/min value for all records with same key

Examples:
recmax AMOUNT CUSTOMERID       Each record shows max amount for that customer
recmin DATE ACCOUNTID          Each record shows earliest date for that account
```

#### rec (Record-Level Summary Function)
```
Syntax: (GroupField rec SummaryFunction) RightArg (Selection)
   Or: (LeftArg) (GroupField rec SummaryFunction) RightArg (Selection)

Purpose: Apply any summary function at record level by group
Result: Each record gets the group summary

Note: The rec syntax is complex because of the right-to-left evaluation order:
  - GroupField and SummaryFunction are wrapped in parentheses
  - This creates a derived function that's applied to RightArg
  - Optional LeftArg comes before the parenthesized expression

IMPORTANT Restrictions:
- SummaryFunction must be a LITERAL function name (total, mode, uniquevals, etc.)
- Cannot use expressions or conditionals for the function name
- GroupField CAN be an expression: ((uppercase STATE) rec total) BALANCE
- RightArg CAN be an expression: (ACCOUNTID rec total) (FIELD1 plus FIELD2)

Examples:
(ACCOUNTID rec total) BALANCE        Group total for each account
(LOANID rec mode) STATUS             Most common status for each loan
(CUSTOMERID rec uniquevals) PRODUCT  List of products for each customer

Advanced with selection:
(ISSUER rec mode) RATING (PORTFOLIO in 'A')
  Returns most common rating by issuer for portfolio A

Note: For better performance with total/max/min, use:
  rectotal, recmax, recmin instead of rec
```

### across (Row-Wise Aggregation)
```
Syntax: SummaryFunction across FIELD1 FIELD2 (FIELD3...)
Purpose: Apply summary function ACROSS fields (horizontally) not down rows
Result: One value per record

Examples:
total across BALANCE1 BALANCE2 BALANCE3    Sum three balance fields per row
avg across SCORE1 SCORE2 SCORE3            Average three scores per row
high across VALUE1 VALUE2 VALUE3           Maximum of three values per row
sdev across FIELD1 FIELD2 FIELD3           Std dev across fields per row

IMPORTANT Restrictions:
- SummaryFunction must be a LITERAL function name (total, avg, etc.)
- Cannot use expressions or conditionals for the function name
- Field arguments CAN be expressions: avg across (FIELD1 plus 100) FIELD2 (FIELD3 times 2)

Usage:
Calculate row-wise statistics across multiple columns
Different from normal summaries which aggregate down a single column
Note: SummaryFunction is LEFT argument (comes before 'across')
```

### grand (Grand Total)
```
Syntax: (SelectionStatement) grand 'SummaryExpression'
Purpose: Calculate overall summary ignoring ALL grouping
Result: Single value for entire dataset
Used in: Frequency/table reports

IMPORTANT Restrictions:
- SummaryExpression must be a literal string constant - cannot be computed
- SelectionStatement (optional left arg) must be literal constant if provided
- Quotes inside the expression string must be DOUBLED

Examples:
grand 'total BALANCE'                      Overall total balance
grand 'avg AMOUNT'                         Overall average amount
grand 'count ID (STATUS eq ''ACTIVE'')'   Count of active records

With selection (optional left argument):
(PORTFOLIO eq 'A') grand 'total BALANCE'   Grand total for portfolio A only

CRITICAL SYNTAX NOTE:
Quotes inside grand expression must be DOUBLED:
  ✅ grand 'total BALANCE (STATUS eq ''ACTIVE'')'
  ❌ grand 'total BALANCE (STATUS eq 'ACTIVE')'   (Wrong - quotes not doubled)

Usage:
Calculate percentages of grand total
Show overall summary in grouped reports
```

---

## DATE FUNCTIONS

### CAS vs Other Languages - Date Operations

| Operation | CAS | SQL | Python | Excel | R |
--|--|--|--|--|--
| Months between | `mdiff` | `DATEDIFF(month,)` | `relativedelta` | `DATEDIF()` | `interval()` |
| Add months | `mplus` | `DATEADD(month,)` | `+ relativedelta` | `EDATE()` | `%m+%` |
| Subtract months | `mminus` | `DATEADD(month,-)` | `- relativedelta` | `EDATE(,-n)` | `%m-%` |
| End of month | `eom` | `EOMONTH()` | `+ MonthEnd(0)` | `EOMONTH()` | `ceiling_date()` |
| Drop day | `ddrop` | `DATEFROMPARTS(y,m,1)` | `.replace(day=1)` | `DATE(YEAR(),MONTH(),1)` | `floor_date()` |
| Current date | `today` | `GETDATE()` | `date.today()` | `TODAY()` | `Sys.Date()` |
| Date to quarter | `dtoq` | `DATEPART(quarter,)` | `.quarter` | `ROUNDUP(MONTH()/3)` | `quarter()` |

### CAS Date Function Syntax

```
Function | Syntax Pattern              | Example
---------|-----------------------------|--------------------------
mdiff    | Date1 mdiff Date2           | ENDDATE mdiff STARTDATE
mplus    | Date mplus Months           | STARTDATE mplus TERM
mminus   | Date mminus Months          | ENDDATE mminus 12
eom      | eom Date                    | eom PROCESSDATE
ddrop    | ddrop Date                  | ddrop TRANSACTIONDATE
today    | today                       | EXPIRYDATE lt today
dtoq     | dtoq Date                   | dtoq STARTDATE
```

### Date Calculation Examples
```
STARTDATE mplus 12             Add 12 months to STARTDATE
ENDDATE mminus 1               Subtract 1 month from ENDDATE
ASOFDATE mdiff STARTDATE       Calculate months between dates
eom PROCESSDATE                Last day of month
ddrop TRANSACTIONDATE          First day of month
```

---

## DOMAIN-SPECIFIC FUNCTIONS

Many CAS installations include domain-specific functions. Examples include:

### Financial Calculations
```
pmt RATE TERM PRINCIPAL        Calculate periodic payment
isfha BALANCE ZIP UNITS        Text: BL within the FHA limit, EL above it, or ERROR: followed by codes
fv RATE TERM PMT PRINCIPAL     Future value
rollbal ...                    Roll balance forward (domain-specific parameters)
```

### Range Functions
```
Function | Syntax Pattern          | Meaning
---------|-------------------------|---------------------------
between  | Value between Min Max   | Inclusive range [Min, Max]
rcc      | Value rcc Min Max       | Range closed-closed [Min, Max]
rco      | Value rco Min Max       | Range closed-open [Min, Max)
roc      | Value roc Min Max       | Range open-closed (Min, Max]
roo      | Value roo Min Max       | Range open-open (Min, Max)

Examples:
SCORE rcc 500 700              Equivalent to: (SCORE ge 500) and (SCORE le 700)
SCORE rco 500 700              Equivalent to: (SCORE ge 500) and (SCORE lt 700)
VALUE between 100 200          Equivalent to: (VALUE ge 100) and (VALUE le 200)
```

### Validation Functions
```
Function    | Syntax Pattern           | Example
------------|--------------------------|---------------------------
okstate     | okstate StateField       | okstate STATE
okdate      | okdate DateField         | okdate PROCESSDATE
validzip    | validzip Zip StateField  | validzip ZIP STATE

Usage in expressions:
not (okstate STATE)            Flag invalid state codes
not (validzip ZIP STATE)       Flag invalid zip/state combinations
not (okdate STARTDATE)         Flag invalid dates
```

### Geographic Lookup: ziplookup

**ziplookup** is a powerful function for retrieving demographic and geographic data based on ZIP codes.

```
Syntax: ziplookup ZipField 'LookupFieldName'
Purpose: Look up census and geographic data by ZIP code
Data Source: zip-codes.com (2020 Census data)

IMPORTANT Restrictions:
- ZipField CAN be an expression: ziplookup (substring ZIP 1 5) 'POPULATION'
- LookupFieldName must be a LITERAL constant - cannot be field or expression
- LookupFieldName must be one of the 44 available field names listed below

Available Lookup Fields (44 total):

DEMOGRAPHICS:
  POPULATION              Total population (2020 Census)
  HOUSEHOLDSPERZIPCODE    Number of households
  PERSONSPERHOUSEHOLD     Average persons per household
  WHITEPOPULATION         White/Caucasian population
  BLACKPOPULATION         Black/African American population
  HISPANICPOPULATION      Hispanic population
  ASIANPOPULATION         Asian population
  HAWAIIANPOPULATION      Hawaiian/Pacific Islander population
  INDIANPOPULATION        Native American/Alaska Native population
  OTHERPOPULATION         Other races population
  MALEPOPULATION          Male population
  FEMALEPOPULATION        Female population

ECONOMIC:
  AVERAGEHOUSEVALUE       Avg house value (ACS 2017-2021)
  INCOMEPERHOUSEHOLD      Avg household income (ACS 2017-2021)

GEOGRAPHIC:
  STATE                   2-letter state code (e.g., 'CA')
  STATEFULLNAME           Full state name (e.g., 'California')
  CITY                    USPS city name
  CITYALIASNAME           Alias city name if exists
  COUNTY                  County or parish name
  LATITUDE                Latitude coordinate (degrees)
  LONGITUDE               Longitude coordinate (degrees)
  ELEVATION               Average elevation
  AREACODE                Telephone area codes
  TIMEZONE                Hours past Greenwich (e.g., '-5')
  DAYLIGHTSAVING          Daylight savings flag

ADMINISTRATIVE:
  COUNTYFIPS              County FIPS code
  STATEFIPS               State FIPS code
  STATECOFIPS             Combined state+county FIPS
  STATEANSI               State ANSI code
  COUNTYANSI              County ANSI code
  MULTICOUNTY             Crosses county line? (Y/N)

STATISTICAL AREAS:
  REGION                  US Census region
  DIVISION                US Census division
  MSA                     Metropolitan Statistical Area (legacy)
  MSANAME                 MSA name
  PMSA                    Primary MSA (legacy)
  PMSANAME                Primary MSA name
  CSA                     Combined Statistical Area
  CSANAME                 CSA name
  CBSA                    Core Based Statistical Area
  CBSANAME                CBSA name
  CBSADIV                 CBSA division number
  CBSATYPE                'Metro' (>50K) or 'Micro' (10K-50K)

Examples:

Basic Lookups:
ziplookup ZIP 'POPULATION'           Get population for each ZIP
ziplookup ZIPCODE 'STATE'            Get state for each ZIP
ziplookup ZIP 'CITY'                 Get city name for each ZIP
ziplookup POSTALCODE 'COUNTY'        Get county name for each ZIP

Economic Analysis:
ziplookup ZIP 'AVERAGEHOUSEVALUE'    Get avg house value
ziplookup ZIP 'INCOMEPERHOUSEHOLD'   Get avg household income

Geographic Coordinates:
ziplookup ZIP 'LATITUDE'             Get latitude
ziplookup ZIP 'LONGITUDE'            Get longitude
ziplookup ZIP 'ELEVATION'            Get elevation
zipdistance ZIP 0 10                 Text: ZIP codes in this file over 0 and under 10 miles away, nearest first, separated by commas

Demographic Calculations:
ziplookup ZIP 'WHITEPOPULATION' div ziplookup ZIP 'POPULATION'
  Calculate white population percentage

Selection Criteria Using ziplookup:
ziplookup ZIP 'POPULATION' gt 50000           High population ZIPs
ziplookup ZIP 'INCOMEPERHOUSEHOLD' ge 100000  High income ZIPs
ziplookup ZIP 'STATE' in 'CA,NY,TX'           Specific states
ziplookup ZIP 'CBSATYPE' eq 'Metro'           Metro areas only

Validation:
ziplookup ZIP 'STATE' eq STATE                Verify ZIP matches state field
not (ziplookup ZIP 'STATE' eq STATE)          Flag mismatched ZIP/state
blank (ziplookup ZIP 'CITY')                  Flag invalid ZIPs
```

### Code Mapping: map

**map** remaps field values to new values using a mapping string.

```
Syntax: TextField map 'from1,from2/to;from3,from4/to2'
Purpose: Translate/remap codes to standardized values
Delimiters:
  / separates "from" codes and "to" code
  ; separates different mapping rules
  , separates multiple "from" codes that map to same "to" code

IMPORTANT Restrictions:
- TextField CAN be an expression: (uppercase STATE) map 'va/VA;md/MD'
- Mapping string must be a LITERAL constant - cannot be computed
- Only works on text fields (numeric fields must be converted first)

Important Behavior:
- Unmapped values return themselves unchanged
- Spaces are allowed in mapped values
- Mapping string is enclosed in single quotes

Basic Examples:

One-to-One Mapping:
CATEGORY map '1/A;2/B;3/C'
  Maps: 1→A, 2→B, 3→C
  Unmapped values (4, 5, etc.) return themselves

Many-to-One Mapping:
PROPTYPE map 'SF,SFD,SFA/A;C,CLR,CHR/B;PUD/C'
  Maps: SF,SFD,SFA → A
        C,CLR,CHR → B
        PUD → C
  Other values return themselves

State to Region Mapping:
STATE map 'VA,MD,DC/Mid-Atlantic;NY,NJ,PA/Northeast;CA/West'
  Maps: VA,MD,DC → Mid-Atlantic (spaces allowed)
        NY,NJ,PA → Northeast
        CA → West
  Other states (FL, TX, etc.) return themselves

Status Standardization:
STATUS map 'ACT,ACTIVE,A/ACTIVE;CLS,CLOSED,C/CLOSED'
  Maps: ACT,ACTIVE,A → ACTIVE
        CLS,CLOSED,C → CLOSED

Product Code Remapping:
PRODCODE map 'A,A1,A2/PREMIUM;B,B1/STANDARD;C,D/BASIC'
  Consolidates product codes into three tiers

Real-World Example:
PROPTYPE map 'SF,SFD,1F,SFA,DETACHED/SF;C,CONDO,CLR,CHR/CONDO;2F,3F,4F/MULTI;PUD,DPUD/PUD;MH,MOB/MFG'
  Standardizes 20+ property type codes into 5 categories

Usage Notes:
- Unmapped values pass through unchanged
- Case-sensitive matching
- First match wins (order matters)
- Can map to blank: 'X,Y,Z/' (maps to empty string)

Selection with map:
PROPTYPE map 'SF,SFD/SF;C,CLR/CONDO' in 'SF,CONDO'
  First standardize, then check membership
```

### Default Values
```
Function | Syntax Pattern                       | Example
---------|--------------------------------------|---------------------------
default  | default 'Field1,Field2,Field3' Value | default 'BALANCE' 0

Syntax: default 'FIELD1,FIELD2,FIELD3' DefaultValue
Purpose: Returns first existing non-blank field, or default value if all are blank
Result: Value from first valid field or the default

IMPORTANT Restrictions:
- FieldNames must be a LITERAL string constant - cannot be computed
- Field list is comma-separated, enclosed in single quotes
- DefaultValue must be a LITERAL constant - cannot be expression
- Fields are evaluated left to right

Examples:
default 'ORIGTERM' 360                    Use ORIGTERM if exists, else 360
default 'CURBAL,CBAL,CUR_BAL' 0          First existing field, or 0
default 'RATETYPE' 'F'                   Use RATETYPE if exists, else 'F'

Usage:
Handle missing fields gracefully
Provide fallback values
Support multiple field name variations
```

### Calculation Tables
```
Function   | Syntax Pattern           | Example
-----------|--------------------------|---------------------------
calctable  | calctable 'TableName'    | calctable 'ProductRules'

Usage: calctable 'TableName'
Executes a pre-defined calculation table with conditional logic
Replaces complex nested if statements
```

### Custom Business Logic
User-defined functions vary by implementation and business domain

---

## CONDITIONAL LOGIC

### if Statement
```
Syntax: if (condition)(trueValue)(falseValue)
        if condition (trueValue)(falseValue)    [parentheses optional around condition]

CRITICAL RULES:
- Both trueValue and falseValue MUST have the same data type (text, numeric, date)
- Parentheses around condition are optional
- Parentheses around both value branches are REQUIRED
- NO 'then' or 'else' keywords

Examples:
if (DISCOUNT gt 0)('SALE')('REGULAR')           [text result]
if (SCORE ge 500)('APPROVED')('DENIED')         [text result]
if (REGION in 'EAST,WEST')(1)(0)                [numeric result]
if (BALANCE eq 0)(0)(BALANCE)                   [numeric result]

Nested conditionals (nesting in false branch):
if (SCORE ge 700)('EXCELLENT')(if (SCORE ge 500)('GOOD')('FAIR'))
if (STATE in 'TX,CA,NY')('High Tax')(if (STATE in 'FL,TN,WA')('No Tax')('Medium Tax'))

Summary values expand to every record:
if (sum BALANCE gt 1000000)(1)(0)                [summary in condition]
if (BALANCE gt 0)((sum BALANCE))(0)              [summary in true branch expands to all rows]
```

### Expression Type Determination

**CRITICAL**: The overall expression type is determined by the **outermost** operation:

```
Comparison with Summary on ONE side (Selection Expression - returns boolean per record):
CURBAL gt (avg CURBAL)                           [field vs summary → selection, summary expands to every record]
(count ID (STATUS eq 'ACTIVE')) gt 0             [summary vs value → selection, summary expands to every record]

Comparison with Summary on BOTH sides (Summary Expression - returns single value):
(sum CURBAL) gt (sum ORIGBAL)                    [summary vs summary → SUMMARY result]
(wa RATE CURBAL) gt (avg RATE)                   [summary vs summary → SUMMARY result]

Arithmetic with Summary (depends on context):
CURBAL plus (avg CURBAL)                         [field + summary → record expression, summary expands to every record]
(sum CURBAL) plus (sum ORIGBAL)                  [summary + summary → SUMMARY result]

Rule: When both operands are summaries, the result is a summary (single scalar value).
      When one operand is a field/record expression, the summary value expands to every record.
```

### Complex Nested Expressions

CAS supports nesting expressions within selection statements:

```
Single level:
total AMOUNT (STATUS eq 'ACTIVE')
count ID (REGION in 'EAST,WEST')

Nested summary in selection:
(count ID (CATEGORY eq 'A')) gt 0
(total BALANCE (STATUS eq 'ACTIVE')) gt 1000000

Usage:
Counts or sums records matching inner condition, then tests result
Example: (count ID (TYPE eq 'SPECIAL')) gt 0
         Returns 1 if any TYPE='SPECIAL' records exist, 0 otherwise
```

---

## DUPLICATE DETECTION AND UNIQUE VALUES

### dupes (Flag Duplicates)
```
Syntax: (MinOccurrences) dupes Field
Purpose: Flag records that appear multiple times
Result: Boolean (1 if duplicate, 0 if unique)

Note: MinOccurrences is LEFT argument (comes before dupes)

Examples:
dupes LOANID                   Flag any LOANID appearing 2+ times
2 dupes ACCOUNTID              Flag accounts with 2+ records (same as above)
5 dupes NAME                   Flag names appearing 5+ times

Usage in Selection:
dupes CUSTOMERID               Select only duplicate customers
not (dupes TRANSACTIONID)      Select only unique transactions
3 dupes ZIPCODE                Select ZIPs with 3 or more records

Notes:
- Default minimum is 2 occurrences
- Does not respect selection criteria (checks entire dataset)
- All duplicates are flagged, not just first/last
```

### firstoccur (Flag First Occurrence)
```
Syntax: firstoccur Field
Purpose: Flag only the FIRST occurrence of each value
Result: Boolean (1 if first, 0 if subsequent)

Examples:
firstoccur LOANID              Flag first record for each loan
firstoccur ACCOUNTID           Flag first record for each account

Usage:
Create unique list by selecting only first occurrences
Select: firstoccur CUSTOMERID to get one record per customer

Comparison with dupes:
  dupes LOANID         Flags ALL duplicates (2nd, 3rd, 4th... occurrence)
  firstoccur LOANID    Flags ONLY first occurrence, skips rest
```

### unique (Count Unique Values)
```
Syntax: unique Field (SelectionStatement)
Purpose: Count distinct values in a field (Summary function)
Result: Single number

Examples:
unique CATEGORY                Count distinct categories
unique CUSTOMERID              Count unique customers
unique STATE (BALANCE gt 1000) Count unique states with balance > 1000

Usage:
Summary statistics in reports
Calculate diversity metrics
Verify data quality (expected vs actual unique count)
```

### uniquevals (List Unique Values)
```
Syntax: (MaxCount) uniquevals Field (SortFlag) (SelectionStatement)
Purpose: Return comma-separated list of unique values (Summary function)
Result: Text string

Note: MaxCount and SortFlag are LEFT arguments (come before uniquevals)

IMPORTANT Restrictions:
- Field CAN be an expression: uniquevals (uppercase STATE)
- SortFlag must be a LITERAL constant (0, 1, or 2) - cannot be field or expression
- SortFlag is RARELY needed - use only when sort order is specifically required
- MaxCount can be field or expression

SortFlag values (optional - use only when needed):
  0 = No sort (order as encountered) - DEFAULT
  1 = Sort ascending
  2 = Sort descending

Examples:
uniquevals CATEGORY                    'A,B,C,D,E' (most common - no sort flag)
3 uniquevals STATUS                    'ACTIVE,PENDING,CLOSED,(More...)'
uniquevals REGION 1                    'CENTRAL,EAST,SOUTH,WEST' (sorted ascending)
uniquevals REGION 2                    'WEST,SOUTH,EAST,CENTRAL' (sorted descending)
uniquevals TYPE 0 (BALANCE gt 1000)    List types with balance > 1000 (no sort)

Usage:
Display all values in a category
Create value lists for documentation
Quickly see data distribution
Limit display with MaxCount to avoid overflow
```

### Duplicate Detection Patterns

```
Find all duplicates:
dupes LOANID

Find unique records only:
not (dupes LOANID)

Get first occurrence of each value:
firstoccur ACCOUNTID

Get count of unique values:
unique CUSTOMERID

List all unique values:
uniquevals STATUS

Complex duplicate check:
dupes LOANID and (BALANCE gt 0)
  Flags duplicate loans that also have balance > 0

Combination for deduplication:
firstoccur CUSTOMERID and (STATUS eq 'ACTIVE')
  First active record for each customer
```

---

## LLM GENERATION CHECKLIST

When generating CAS expressions, verify:

- [ ] **No mathematical symbols** (`>`, `<`, `=`, `>=`, `<=`, `!=`)
- [ ] **All comparisons use functions** (`gt`, `ge`, `lt`, `le`, `eq`, `ne`)
- [ ] **Field names are UPPERCASE** (`UPBA`, `STATE`, `FICO`)
- [ ] **Function names are lowercase** (`gt`, `eq`, `in`, `total`)
- [ ] **`in` syntax is correct**:
  - Text: `FIELD in 'value1,value2,value3'` (comma-separated in quotes)
  - Numeric: `FIELD in value1 value2 value3` (space-separated, no quotes)
- [ ] **String literals use single quotes** (`'ACTIVE'`, `'PREMIUM'`)
- [ ] **Logical operators spelled out** (`and`, `or`, `not`)
- [ ] **Parentheses for complex conditions** (`(A and B) or C`)
- [ ] **Precision specified for rounding** (`.01 round VALUE`, not just `round VALUE`)
- [ ] **Range functions use correct syntax** (`FIELD rcc min max`)
- [ ] **Nested expressions properly parenthesized** (`(count ID (TYPE eq 'A')) gt 0`)
- [ ] **String search uses correct function** (`ss` for substring, `in` for list, `eq` for exact)
- [ ] **ziplookup field names in quotes** (`ziplookup ZIP 'POPULATION'`)
- [ ] **map syntax uses proper delimiters** (`FIELD map 'from1,from2/to;from3/to2'`)
- [ ] **grand expressions have doubled quotes** (`grand 'total AMT (STATUS eq ''ACTIVE'')'`)
- [ ] **rec syntax correct** (`(KEYFIELD rec function) VALUEFIELD`)
- [ ] **across lists multiple fields** (`total across FIELD1 FIELD2 FIELD3`)

---

## COMMON MISTAKES TO AVOID

### ❌ Wrong → ✅ Correct

```
MISTAKE: Using math symbols
❌ AMOUNT > 1000
❌ SCORE >= 500
❌ STATUS = 'ACTIVE'
✅ AMOUNT gt 1000
✅ SCORE ge 500
✅ STATUS eq 'ACTIVE'

MISTAKE: Wrong 'in' syntax
❌ REGION in ('EAST', 'WEST')
❌ REGION in (EAST WEST)
❌ REGION in ['EAST','WEST']
✅ REGION in 'EAST,WEST'

MISTAKE: Lowercase fields
❌ amount gt 1000
❌ status eq 'ACTIVE'
✅ AMOUNT gt 1000
✅ STATUS eq 'ACTIVE'

MISTAKE: Uppercase functions
❌ AMOUNT GT 1000
❌ STATUS EQ 'ACTIVE'
✅ AMOUNT gt 1000
✅ STATUS eq 'ACTIVE'

MISTAKE: Wrong quotes
❌ STATUS eq "ACTIVE"
❌ STATUS eq `ACTIVE`
✅ STATUS eq 'ACTIVE'

MISTAKE: Using && or ||
❌ (SCORE > 500) && (RATIO < 80)
❌ (STATUS == 'ACTIVE') || (STATUS == 'PENDING')
✅ (SCORE gt 500) and (RATIO lt 80)
✅ (STATUS eq 'ACTIVE') or (STATUS eq 'PENDING')

MISTAKE: Using ! for negation
❌ !REGION in 'EAST,WEST'
❌ !(AMOUNT > 10000)
✅ not REGION in 'EAST,WEST'
✅ not (AMOUNT gt 10000)

MISTAKE: Wrong string search function
❌ NAME in 'CORP'                (looking for exact match, not substring)
❌ NAME eq 'CORP'                (looking for exact 'CORP', not containing)
✅ NAME ss 'CORP'                (substring search - correct)

MISTAKE: ziplookup without quotes
❌ ziplookup ZIP POPULATION
❌ ziplookup ZIP CITY
✅ ziplookup ZIP 'POPULATION'
✅ ziplookup ZIP 'CITY'

MISTAKE: map syntax errors
❌ FIELD map A/B;C/D              (values not in quotes)
❌ FIELD map 'A:B,C:D'            (wrong delimiters)
✅ FIELD map 'A/B;C/D'            (correct syntax)
✅ FIELD map 'A,B/X;C,D/Y'        (many-to-one mapping)

MISTAKE: grand with single quotes
❌ grand 'total AMT (STATUS eq 'ACTIVE')'    (quotes not doubled)
✅ grand 'total AMT (STATUS eq ''ACTIVE'')'  (quotes doubled correctly)

MISTAKE: rec syntax wrong
❌ ACCOUNTID rec total BALANCE
❌ rec total BALANCE ACCOUNTID
✅ (ACCOUNTID rec total) BALANCE
✅ rectotal BALANCE ACCOUNTID     (optimized version)
```

---

## CONTEXT-SPECIFIC USAGE

### In Selection Criteria / WHERE Clauses
Use Boolean expressions (Selection Statements):
```
BALANCE gt 0
REGION in 'EAST,WEST,CENTRAL'
(SCORE ge 500) and (RATIO le 80)
not (STATUS eq 'CLOSED')
dupes ACCOUNTID
firstoccur LOANID
NAME ss 'CORP'
not okstate STATE
ziplookup ZIP 'POPULATION' gt 50000
```

### In Reports / Aggregations
Use Summary expressions:
```
total AMOUNT
count ID
wa VALUE WEIGHT
total AMOUNT (STATUS eq 'ACTIVE')
```

### In Calculations / Computed Fields
Use Record Level expressions:
```
PRICE plus TAX
QUANTITY times UNITPRICE
if (SCORE ge 500)('APPROVED')('DENIED')
CATEGORY map 'A,B/PREMIUM;C,D/STANDARD'
ziplookup ZIP 'STATE'
ziplookup ZIP 'POPULATION'
rectotal BALANCE ACCOUNTID
(ACCOUNTID rec total) BALANCE
total across BALANCE1 BALANCE2 BALANCE3
```

### In Constraints (Portfolio Optimizer)
```
Format: NAME  type FIELD (condition)  operator  target  tolerance  format

Examples:
AMT      total BALANCE                                eq  50000000   1000000   CI20
ACTIVE   pct BALANCE (STATUS eq 'ACTIVE')             gt  75         0.01      F7.1
EAST     pct BALANCE (REGION eq 'EAST')               lt  25         1         F7.1
HIGHVAL  pct BALANCE (AMOUNT gt 100000)               lt  50         1         F7.1
```

---

## TESTING YOUR EXPRESSIONS

Before using a CAS expression, verify it follows these patterns:

### Selection Statement Template
```
FIELD comparisonFunction value
FIELD in 'value1,value2,value3'
(condition1) logicalOperator (condition2)
not (condition)
```

### Summary Expression Template
```
summaryFunction FIELD
summaryFunction FIELD (selectionStatement)
wa FIELD WEIGHTFIELD
```

### Record Level Template
```
function FIELD
FIELD arithmeticFunction value
if (condition)(trueResult)(falseResult)
```

---

## QUICK REFERENCE CARD

### Comparisons (Relational)
- `gt` → greater than
- `ge` → greater than or equal
- `lt` → less than
- `le` → less than or equal
- `eq` → equal to
- `ne` → not equal to
- `in` → in list (text: `'a,b,c'`, numeric: `1 2 3`)

### Logical
- `and` → both conditions true
- `or` → either condition true
- `not` → negate/reverse

### Common Patterns
```
⍝ Numeric range
SCORE ge 500 and SCORE le 850

⍝ Using range functions
SCORE rcc 500 850              (range closed-closed)
SCORE between 500 850

⍝ Multiple states
REGION in 'EAST,WEST,CENTRAL,SOUTH'

⍝ Exclude specific values
not (STATUS eq 'CLOSED')

⍝ Complex condition
AMOUNT gt 100000 and SCORE ge 500 and RATIO le 80

⍝ Nested summary in condition
(count ID (TYPE eq 'PREMIUM')) gt 0

⍝ Validation checks
not okstate STATE
not validzip ZIP STATE
not okdate PROCESSDATE
```

### Memory Aid: "Functions, Not Symbols"
When writing CAS expressions, think **function names** (like programming), not **math class**.
- Range: `FIELD ge min and FIELD le max`
- List: `FIELD in 'value1,value2,value3'`
- Exclusion: `not (FIELD in 'value1,value2')`
- Complex: `(A and B) or (C and D)`

### Remember
- Functions: **lowercase**
- Fields: **UPPERCASE**
- Strings: **'single quotes'**
- No symbols: Use **function names**

---

## VERSION INFORMATION
- **System**: Capital Analytics System (CAS) 7.0
- **Expression Language**: CAS User Functions
- **Case Sensitivity**: Functions are case-sensitive (must be lowercase)
- **Field Names**: Must match exact case (typically UPPERCASE)
- **String Matching**: `in` function is case-sensitive

---

## EXAMPLES BY USE CASE

### High-Value Transaction Selection
```
Premium tier:
(SCORE ge 700) and (AMOUNT le 100000)

Active high-value:
(STATUS eq 'ACTIVE') and (BALANCE gt 50000)

Regional premium:
(REGION eq 'CENTRAL') and (CATEGORY eq 'PREMIUM')

Large accounts:
(BALANCE gt 1000000) and (TIER eq 'PLATINUM')
```

### Geographic Filters
```
Eastern regions:
REGION in 'EAST,NORTHEAST,SOUTHEAST'

Western regions:
REGION in 'WEST,NORTHWEST,SOUTHWEST'

Exclude specific area:
not (REGION eq 'INTERNATIONAL')
```

### Score-Based Tiers
```
Excellent:
SCORE ge 700

Good:
(SCORE ge 500) and (SCORE lt 700)

Fair:
SCORE lt 500

Multi-tier classification:
if (SCORE ge 700)('Excellent')(if (SCORE ge 500)('Good')('Fair'))
```

### Type Classification
```
Standard type:
CATEGORY eq 'A'

Premium type:
CATEGORY in 'A,B'

Special handling:
FLAG gt 0

Combined criteria:
(CATEGORY eq 'A') and (FLAG eq 0)
```

### Amount and Value Filters
```
Large transactions:
AMOUNT gt 100000

Small balances:
BALANCE lt 5000

High value:
VALUE gt 50000

Combined:
(AMOUNT gt 100000) and (VALUE gt 50000) and (STATUS eq 'ACTIVE')
```

## ADDITIONAL REAL-WORLD PATTERNS

Based on actual CAS usage, here are additional common patterns:

### Date Calculations
```
Calculate age in months:
AGE eq 1 plus ASOFDATE mdiff STARTDATE

Calculate maturity date:
MATDATE eq STARTDATE mplus (TERM minus 1)

Calculate previous date:
PREVDATE eq ASOFDATE mminus DELAY

Date from N months ago:
STARTDATE mminus 1
```

### Calculated Fields with Defaults
```
Ensure non-negative:
0 max BALANCE

Cap maximum:
LIMIT min REQUESTED

Default if zero:
if (RATIO eq 0)(DEFAULT_RATIO)(RATIO)

Field fallback:
default 'FIELD1,FIELD2,FIELD3' 0
```

### Complex Calculations
```
Calculate percentage:
100 times AMOUNT div TOTAL

Calculate with precision:
.01 round AMOUNT times RATE div 36000

Compound expression:
.01 round (BALANCE times RATE div 1200)

Max of calculation and zero:
0 max (TERM minus AGE)
```

### Validation Patterns
```
Check for valid data:
pct BALANCE (not okstate STATE)
pct BALANCE (not validzip ZIP STATE)
pct BALANCE (not okdate PROCESSDATE)

Flag records with issues:
not okstate STATE
not validzip ZIP STATE

Check non-zero:
RATIO gt 0
not (AMOUNT eq 0)
```

### Text Manipulation
```
Extract first character of code:
1 take CODE

Get last N characters:
3 takeright PAYHISTORY

Convert and extract:
makenum 1 take ljust TEXTFIELD

Concatenate with formatting:
TERM cat ' months'
```

### Summary with Conditions
```
Weighted averages with filters:
nzwa RATE BALANCE
wa TERM BALANCE (STATUS eq 'ACTIVE')

Percentage calculations:
pct BALANCE (CATEGORY in 'A,B')
percentacross BALANCE (TYPE eq 'PREMIUM')

Top N by group:
1 top 3 REGION BALANCE
1 top 5 CATEGORY AMOUNT

Conditional summaries:
total BALANCE (STATUS eq 'ACTIVE')
low RATE (TYPE eq 'FIXED')
```

### Range-Based Selections
```
Age ranges:
AGE rcc 0 12               (0-12 months inclusive)
AGE rco 12 24              (12 inclusive, 24 exclusive)

Score tiers:
SCORE rco 500 600
SCORE rco 600 700
SCORE rco 700 800

Using between:
RATIO between 50 100
VALUE between 1000 10000
```

### Nested Summary Tests
```
Test if any records exist:
(count ID (TYPE eq 'SPECIAL')) gt 0

Test if total exceeds threshold:
(total BALANCE (REGION eq 'EAST')) gt 1000000

Check for presence:
(count ID (FLAG eq 1)) gt 0
```

### Record-Level Group Aggregations
```
Get group totals for each record:
rectotal BALANCE ACCOUNTID

Get group max/min for each record:
recmax AMOUNT CUSTOMERID
recmin DATE ACCOUNTID

Apply any summary function by group:
(LOANID rec mode) STATUS
(ACCOUNTID rec uniquevals) PRODUCT

Calculate percentage of group:
AMOUNT div rectotal AMOUNT ACCOUNTID
```

### Row-Wise Calculations
```
Sum across multiple fields:
total across BALANCE1 BALANCE2 BALANCE3

Average across multiple scores:
avg across SCORE1 SCORE2 SCORE3

Max/min across fields:
high across VALUE1 VALUE2 VALUE3
low across VALUE1 VALUE2 VALUE3
```

### Duplicate Detection and Deduplication
```
Flag all duplicates:
dupes ACCOUNTID
5 dupes NAME                 (flag if appears 5+ times)

Flag only unique records:
not (dupes ACCOUNTID)

Flag first occurrence:
firstoccur CUSTOMERID

Count unique values (summary):
unique STATUS
unique CATEGORY (BALANCE gt 1000)

List unique values (summary):
uniquevals CATEGORY
3 uniquevals REGION          (top 3 values)
uniquevals STATUS 1          (sorted ascending, 1=sort flag)

Deduplication selection:
firstoccur LOANID and (STATUS eq 'ACTIVE')
```

### Geographic and Demographic Lookups
```
Get ZIP code data:
ziplookup ZIP 'STATE'
ziplookup ZIP 'POPULATION'
ziplookup ZIP 'INCOMEPERHOUSEHOLD'
ziplookup ZIP 'COUNTY'

Use in calculations:
ziplookup ZIP 'WHITEPOPULATION' div ziplookup ZIP 'POPULATION'

Use in selection:
ziplookup ZIP 'POPULATION' gt 50000
ziplookup ZIP 'STATE' eq 'CA'
ziplookup ZIP 'CBSATYPE' eq 'Metro'

Validation:
ziplookup ZIP 'STATE' eq STATE    (verify ZIP matches state)
```

### Code Remapping
```
Simple one-to-one:
STATUS map '1/ACTIVE;2/CLOSED;3/PENDING'

Many-to-one consolidation:
CATEGORY map 'A,A1,A2/PREMIUM;B,B1/STANDARD;C,D/BASIC'

Property type standardization:
PROPTYPE map 'SF,SFD,SFA/SF;C,CLR,CHR/CONDO;PUD,DPUD/PUD'

Then use in selection:
PROPTYPE map 'SF,SFD/SF;CONDO,C/CONDO' eq 'SF'
```

### String Search Patterns
```
Substring search:
NAME ss 'INC'
DESCRIPTION ss 'PREMIUM'

Check character existence:
PAYHIST element '345'

Exact match:
STATUS eq 'ACTIVE'

List membership:
STATUS in 'ACTIVE,PENDING,CLOSED'

Combined:
(NAME ss 'CORP') or (NAME ss 'INC')
```

## Related help

- [User Functions](#Content/UserFunctions/index) - Select a function to see its syntax, inputs, results and examples.
- [User Function Cheat Sheet](#Content/HelpTopics/User-Function-Cheat-Sheet) - Find common functions by task and compare example expressions.
- [Expression Builder](#Content/HelpTopics/Expression-Builder) - Learn how to write and test expressions in CAS. Press F3 in a calculation or selection statement to open the Expression Builder.

---

## LLM PROMPT TEMPLATE

When asked to generate CAS expressions, use this mental template:

```
1. Identify the intent (filter/aggregate/calculate)
2. Determine expression type (Selection/Summary/Record)
3. Identify required fields (make UPPERCASE)
4. Choose correct functions (make lowercase)
5. Apply proper syntax:
   - Comparisons: use gt, ge, lt, le, eq, ne (never >, <, =)
   - Lists: use 'value1,value2,value3' format
   - Logic: use and, or, not (never &&, ||, !)
   - Strings: use 'single quotes'
6. Verify no mathematical symbols used
7. Test against checklist above
```

---

**END OF GUIDE**

Reference this document whenever generating CAS expressions to maximize syntactic accuracy. Always review and test generated expressions before relying on them.
<<<<< END FILE: reference/CAS_Expression_Language_Guide_for_LLMs.md >>>>>

<<<<< BEGIN FILE: reference/function-catalog.md >>>>>
# CAS function catalog

Every CAS user function (322). Each entry gives the syntax, result, summary, keywords and an example, plus argument types and notes. Search the summaries and keywords to find the function for a task. Arguments in parentheses in the syntax are optional.

### absval (Arithmetic)
Syntax: `absval NumericInput`
Right args: NumericInput (Numeric; Field/Constant): Numeric Data
Returns: Numeric - Absolute value of the data.
Summary: Return the absolute (unsigned) value of a field.
Keywords: ABS, Absolute value
Examples: `absval (-3)` => `3`

### accrint (Financial)
Syntax: `accrint IssueDate FirstInterestDate SettlementDate Rate Par Frequency DayCount`
Right args: IssueDate (Date; Field): Security's issue date. | FirstInterestDate (Date; Field): Security's first interest date. | SettlementDate (Date; Field): The date after the issue date when the security is traded to the buyer. | Rate (Numeric; Field): Annual interest rate. | Par (Numeric; Field): Par value | Frequency (Numeric; Field): Number of coupon payments; 1, 2 or 4) | DayCount (Numeric; Field): 0=30/360, 1=ACT/ACT, 2=ACT/360, 3=ACT/365, 4=Eur 30/360
Returns: Numeric - Accrued interest dollar amount.
Summary: Calculate accrued interest for a security that pays periodic interest.
Keywords: Interest
Examples: `accrint 19980228 19980831 19980501 10 1000 2 0` => `16.94444`

### across (Miscellaneous)
Syntax: `SumFn across FIELD1 FIELD2`
Left args: SumFn (Function; FunctionName): Any summary function.
Right args: FIELD1 (Text/Numeric/Boolean/Date; Field/Constant): Data Field | FIELD2 (Text/Numeric/Boolean/Date; Field/Constant): Data Field
Returns: Numeric - Summary of the input fields.
Summary: Apply a summary function across rows.
Keywords: row, each
Examples: `total across FIELD1 FIELD2 FIELD3`; `sdev across FIELD1 FIELD2 FIELD3`

### all (Relational)
Syntax: `all`
Returns: Boolean - Returns 1 for every record.
Summary: Return 1 for all records in the file.
Keywords: every, each, entire, whole, complete
Examples: `all`

### allfalse (Summary)
Syntax: `allfalse Field`
Right args: Field (Boolean; Field): Boolean field
Returns: Boolean - Boolean summary: 1 if all input values equal 0.
Summary: Check if all values are 0 or false.
Keywords: Boolean, True, False
Examples: `allfalse blank LOANID`

### alltrue (Summary)
Syntax: `alltrue Field`
Right args: Field (Boolean; Field): Boolean field
Returns: Boolean - Boolean summary: 1 if all input values equal 1.
Summary: Check if all values are 1 or true.
Keywords: Boolean, True, False
Examples: `alltrue blank LOANID`

### and (Logical)
Syntax: `BoolLeft and BoolRight`
Left args: BoolLeft (Boolean; Field/Constant): Logical Statement
Right args: BoolRight (Boolean; Field/Constant): Logical Statement
Returns: Boolean - 1 if both statements are true, 0 otherwise; Boolean Expression
Summary: The logical "and" returns the Boolean value 1 when both arguments are true and returns 0 otherwise.
Keywords: boolean, logical, both, intersection
Examples: `(LTV gt 80) and (PMICODE in ',00')`; `(STATE in 'NY,NJ,CT') and (CURBAL gt 100000) and (MDEQL eq 0)`

### any (Summary)
Syntax: `any Field`
Right args: Field (Boolean/Date/Text/Numeric; Field): Any data field.
Returns: Boolean/Date/Text/Numeric - First value of input field as a summary.
Summary: Select any value from each category. Note: If all values are the same, this is equivalent to low, high, mode, etc.
Keywords: some, exists, at least one
Examples: `any PROPTYPE`; `any MTDATE (STATE in 'CA')`

### anyfalse (Summary)
Syntax: `anyfalse Field`
Right args: Field (Boolean; Field): Boolean field
Returns: Boolean - Boolean summary: 1 if any field value is equal to 0.
Summary: Check if any value is 0 or false.
Keywords: Boolean, True, False
Examples: `anyfalse blank LOANID`

### anytrue (Summary)
Syntax: `anytrue Field`
Right args: Field (Boolean; Field): Boolean field
Returns: Boolean - Boolean summary: 1 if any field value is equal to 1.
Summary: Check if any value is 1 or true.
Keywords: Boolean, True, False
Examples: `anytrue blank LOANID`

### avg (Summary, Statistical)
Syntax: `avg Field (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to be averaged. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Statistical mean value.
Summary: Average value of a field or expression (statistical mean).
Keywords: AVERAGE, MEAN
Examples: `avg RATE`; `avg SPREAD plus INDEX`; `avg RATE (RATETYPE in 'F')`

### avglife (Financial)
Syntax: `(Frequency) avglife Principal1 Principal2 (Principal3) (Principal4)`
Left args: Frequency (Numeric; Field/Constant; optional, default 12): Frequency value.
Right args: Principal1 (Numeric; Field/Constant): Principal Payment in Month | Principal2 (Numeric; Field/Constant): m,n representing months m to n, m | Principal3 (Numeric; Field/Constant; optional): m,n representing months m to n, m | Principal4 (Numeric; Field/Constant; optional): m,n representing months m to n, m
Returns: Numeric - Average life dollar amount.
Summary: Calculate average life from a series of principal payments.
Keywords: average, life, weighted, mortgage, prepayment
Examples: `avglife 150 90 100 200` => `0.2206790123`; `avglife PRIN1 PRIN2 PRIN3 PRIN4 PRIN5` => `Periods 1-5 (shortcut) Frequency: Quarterly`; `4 avglife PRIN1:5`

### badcodes (Text)
Syntax: `badcodes 'FieldCodeTableName'`
Right args: FieldCodeTableName (Text; Constant): Name of Field Code Table
Returns: Boolean - Boolean field: 0 = Valid, 1 = Invalid.
Summary: Flag 'bad' code values. Check if values in a field are invalid codes (as defined in the 'Field Codes' table).
Keywords: validate, check codes, valid codes, ok codes, codes
Examples: `badcodes 'PROPTYPE'`

### bcomma (Text)
Syntax: `bcomma TextField`
Right args: TextField (Text; Field): Input data with commas in the text.
Returns: Text - Text up to the first comma.
Summary: Extract the first part of a field up to the first comma.
Keywords: before, comma, extract, parse, split
Examples: `bcomma 'Smith, John'` => `Smith`

### bdrop (Text)
Syntax: `SearchString bdrop TextField`
Left args: SearchString (Text; Constant): Search string.
Right args: TextField (Text; Field): Text data
Returns: Text - Data with string replaced by blanks.
Summary: If the last characters of a field match the text string, replace them with blanks.
Keywords: before, drop, remove, strip, trim, suffix
Examples: `'999' bdrop '999234'` => `'234 '`; `'999' bdrop '234990'` => `'234990'`

### between (Relational)
Syntax: `NumField between Bound1 Bound2`
Left args: NumField (Numeric; Field): Numeric field between Bound1 Bound2
Right args: Bound1 (Numeric; Field/Constant): Usually lower bound | Bound2 (Numeric; Field/Constant): Usually upper bound
Returns: Numeric - 1 = Inside interval; 0 = outside or on boundary.
Summary: Select values within an interval, not including the bounds. Order of bounds makes no difference.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: include, roo, roc, rco, rcc
Examples: `RATE between 5 10`; `1 2 3 4 5 between 2 4`; `today between ORIGDATE MATDATE`

### blank (Text)
Syntax: `blank TextField`
Right args: TextField (Text; Field)
Returns: Boolean - 1 if the text is empty or contains only spaces, 0 otherwise.
Summary: Determine if a field is all blank.
Keywords: empty, whitespace, null
Examples: `blank ' '`

### bottom (Summary)
Syntax: `ResultType bottom Count TextField (Weight)`
Left args: ResultType (Numeric; Constant): Result type. See full help for details.
Right args: Count (Numeric; Constant): Number of bottom values to return | TextField (Text; Field): Text field to analyze for frequency | Weight (Numeric; Field; optional, default 1): Weighting field (default is record count)
Returns: Text - List of the bottom values.
Summary: Return statistics on the most frequently occurring records.
Keywords: frequency, least, rare, ranking
Examples: `1 bottom 3 STATE CURBAL`; `1 bottom 3 STATE`; `1 bottom 3 STATE CURBAL (LIENPOS in '2')`

### bstrip (Text)
Syntax: `SingleChar bstrip TextField`
Left args: SingleChar (Text; Constant): Single character delimiter
Right args: TextField (Text; Field/Constant): Text field to process
Returns: Text - Text field with stripped data.
Summary: Extract the last part of a field after the last occurrence of a particular character. Useful for extracting the last name in a 'last name last' field.
Keywords: lname, lnf
Examples: `',' bstrip NAME`; `',' fstrip 'Smith, John'` => `John`

### calctable (Miscellaneous)
Syntax: `calctable CalcTableName`
Right args: CalcTableName (Text; Constant): Name of the calculation table to execute
Returns: Text/Date/Numeric - Field based on the input calculation table.
Summary: Run a calculation table. Similar to a 'case' statement.
Notes: For a full description of what a calculation table is, see help topic Calculation Tables Note: The calctable user function cannot be used in the Multilevel Pooling report. Note: calctable is always executed on the full file, including in reports.
Keywords: lookup, calculation, case, switch, choose
Examples: `calctable 'Calculate Dates'`

### cat (Text)
Syntax: `LeftInput cat RightInput`
Left args: LeftInput (Text; Constant/Field): Text data
Right args: RightInput (Text; Constant/Field): Text data
Returns: Text - Concatenated string.
Summary: Concatenate two character fields or strings together.
Notes: The cat function will preserve any trailing blanks that are padded to fixed width fields. You can use rjust and deb to get rid of extra blanks. See examples. Apostrophes can be concatenated by escaping the character with an apostrophe.
Keywords: CONCATENATE
Examples: `'CAT' cat 'FISH'` => `CATFISH`; `'ABC' cat STATE`; `STATE cat 'ABC'`

### ceiling (Arithmetic)
Syntax: `(Multiple) ceiling NumericField`
Left args: Multiple (Numeric; Field/Constant; optional, default 1): Multiple to round to
Right args: NumericField (Numeric; Field)
Returns: Numeric - Rounded up numeric field.
Summary: Round up a number to the next highest integer or to the nearest multiple of some factor.
Keywords: CEILING.MATH
Examples: `ceiling RATE`; `ceiling 5.1 6` => `6`; `ceiling 5.9 6`

### charfromcode (Text)
Syntax: `charfromcode CodePoints`
Right args: CodePoints (Numeric/Text; Constant): Unicode code points (decimal integers), hex code points (with 0x prefix), or UTF-8 byte sequence (hex pairs without 0x)
Returns: Text - Character string
Summary: Convert Unicode code points or UTF-8 byte sequences to character strings.
Notes: Convert Unicode code points or UTF-8 byte sequences to character strings Supports three input formats: decimal code points, hex code points with 0x prefix, or UTF-8 byte sequences as hex Numeric input is always treated as Unicode code points String input with 0x prefix is treated as hex Unicode code points String input without 0x prefix is treated as UTF-8 byte sequence (pairs of hex digits)
Keywords: unicode, utf-8, code point, character, hex, byte, decode, convert, chr, ucs
Examples: `charfromcode 8364`; `charfromcode 72 101 108 108 111`; `charfromcode '0x20AC'`

### codecheck (Text)
Syntax: `codecheck FieldName Field`
Right args: KeyField (Text; Constant): Name of field (in quotes) to check against Field Codes table | Field (Text; Field): Field containing values to validate
Returns: Boolean - 1 = Valid and 0 = invalid.
Summary: Check if values in a field are valid codes as defined in the 'Field Codes' table. Note that you must use quotes around the field name.
Keywords: badcodes
Examples: `codecheck 'PROPTYPE' PROPTYPE`

### codemap (Text)
Syntax: `codemap FieldName Field`
Right args: KeyField (Text; Constant): Name of field (in quotes) to map from Field Codes table | Field (Text; Field): Field containing codes to convert to descriptions
Returns: Text - Text field with descriptions from table.
Summary: Convert values to descriptions based on Field Code Descriptions in the 'Field Codes' table. Note that you must use quotes around the Field Code Key. This function will NOT map values if "Code Descriptions" are disabled under File Options
Keywords: badcodes, codecheck
Examples: `codemap 'PROPTYPE' PROPTYPE`

### combine (Text, Miscellaneous)
Syntax: `(Options) combine Field1 Field2 (Field3) ...`
Left args: Options (Text; Constant; optional): Comma separated list of name-value pairs. Currently support: Delimiter and KeepTrailingBlanks
Right args: Field1 (Text; Constant/Field): Text data | Field2 (Text; Constant/Field; optional): Text data | Field3 (Text; Constant/Field; optional): Text data
Returns: Text - Concatenated strings
Summary: The combine function concatenates one or more fields or strings together.
Keywords: CONCATENATE
Examples: `combine 'CAT' 'FISH'` => `CATFISH`; `combine FIELD1 FIELD2 'TEST' FIELD3`; `'Delimiter=||\,||,KeepTrailingBlanks=false' combine CHARFIELD1 CHARFIELD2 'TEST' CHARFIELD3`

### combinedate (Date)
Syntax: `combinedate YearField MonthField DayField`
Right args: YearField (Numeric; Constant/Field): 2-digit or 4-digit year (yy or yyyy) | MonthField (Numeric; Constant/Field): Month (1-12) | DayField (Numeric; Constant/Field): Day of month (1-31)
Returns: Date - DATE field YYYYMMDD
Summary: Combine separate year, month, and day fields into a single date field.
Keywords: date, create, construct, combine, DATE
Examples: `combinedate ORIGYY ORIGMM ORIGDD`; `combinedate 2001 3 14`

### confidence (Summary)
Syntax: `(Alpha) confidence NumField (SelectionStatement)`
Left args: Alpha (Numeric; Constant; optional, default 0.05): Confidence Level
Right args: NumField (Numeric; Field/Constant): Sample data or standard deviation | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Standard deviation
Summary: Confidence interval for a population mean.
Keywords: interval, statistical, CONFIDENCE, margin
Examples: `confidence RATE (STATE in 'VA')`; `confidence 2.5 50` => `0.692951`

### constant (Miscellaneous)
Syntax: `constant Value`
Left args: Value (Date/Text/Boolean/Numeric; Constant): Value to replicate for the whole field.
Returns: Text/Numeric/Date/Boolean
Summary: Replicate value as a field.
Keywords: repeat, replicate, fill, same
Examples: `constant 123`; `constant 'text'`

### corp (Text)
Syntax: `corp TextField`
Right args: TextField (Text; Constant)
Returns: Boolean - 1 = Corporate and 0 = not corporate.
Summary: Find "corporate sounding" names.
Keywords: corporate, business, company, firm, identify
Examples: `corp 'The Carlisle Group, Inc.'`

### correl (Summary, Statistical)
Syntax: `Sample1 correl Sample2`
Left args: Sample1 (Numeric; Field): First numeric field for correlation
Right args: Sample2 (Numeric; Field): Second numeric field for correlation (must be same size as Sample1)
Returns: Numeric
Summary: Correlation coefficient between two fields (-1 <= r <= 1)
Keywords: correlation, relationship, statistical, CORREL, PEARSON
Examples: `FICO correl LTV`; `RATE correl FICO`

### count (Summary, Statistical)
Syntax: `count Field (SelectionStatement)`
Right args: Field (Text/Numeric; Field): Any field to be counted. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Number of records.
Summary: Count number of records.
Keywords: records, rows, number, COUNT, COUNTA
Examples: `count LOANID`; `count LOANID (PROPTYPE in 'SF')`

### covar (Summary, Statistical)
Syntax: `Sample1 covar Sample2`
Left args: Sample1 (Numeric; Field): Data Set 1
Right args: Sample2 (Numeric; Field): Must be same size as Sample 1
Returns: Numeric
Summary: Covariance between two fields (may be negative)
Keywords: covariance, statistical, relationship, COVAR
Examples: `FICO covar LTV`; `RATE covar FICO`

### cpr (Financial)
Syntax: `(Flag) cpr OrigBal CurBal Rate Age Term (PandI)`
Left args: Flag (Numeric; Constant; optional, default 1): 0 = Summary and 1 = Record by record.
Right args: OrigBal (Numeric; Field/Constant): Original balance dollar amount | CurBal (Numeric; Field/Constant): Current ballance dollar amount | Rate (Numeric; Field/Constant): Interest rate | Age (Numeric; Field/Constant): Age of loans in months (seasoning) | Term (Numeric; Field/Constant): Original term of mortgage | PandI (Numeric; Field/Constant; optional): Monthly payment
Returns: Numeric
Summary: Calculate average prepayment rate for a pool of loans.
Keywords: prepayment, rate, CPR, mortgage, constant
Examples: `cpr ORIGBAL CURBAL RATE AGE TERM`

### cprgen (Financial)
Syntax: `(StartMonth) (EndMonth) cprgen OrigBal FPDate PayoffDate (Rate) (PandI) (AsofDate) (PrePayRate)`
Left args: StartMonth (Numeric; Constant; optional): Start month | EndMonth (Numeric; Constant; optional): End month
Right args: OrigBal (Numeric; Field/Constant): Original balance | FPDate (Date; Field/Constant): First payment date | PayOffDate (Date; Field/Constant): Payoff date | Rate (Numeric; Field/Constant; optional): Interest rate | PandI (Numeric; Field/Constant; optional): Monthly Payment (Principal and Interest) | AsOfDate (Date; Field/Constant; optional): As of date | PrePayRate (Numeric; Field/Constant; optional): CPR for pool
Returns: Numeric
Summary: Generate constant prepayment rate over a range.
Keywords: prepayment, rate, CPR, generate, mortgage
Examples: `1 12 cprgen ORIGBAL FPDATE PAYOFFDATE RATE PANDI`; `13 cprgen ORIGBAL FPDATE PAYOFFDATE`

### crossvalue (Miscellaneous)
Syntax: `crossvalue Key_1 Key_2 Value (SelectionStatement)`
Right args: Key_1 (Text/Numeric/Date; Field): Field containing key | Key_2 (Text/Numeric/Date; Field): Field containing key | Value (Text/Numeric/Date; Field): Field to put into result | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Text/Numeric/Date - Same type as input value
Summary: Get value from another record.
Keywords: lookup, cross, reference
Examples: `crossvalue CROSSEDNUM LOANID ORIGBAL`

### cumproduct (Sequential)
Syntax: `cumproduct TimeSeries`
Right args: TimeSeries (Numeric; Field): Time-series field.
Returns: Numeric - Product of this and all prior records
Summary: Calculate cumulative product, ignoring leading zeros.
Keywords: cumulative, product, multiply, running, sequential
Examples: `cumproduct .9 .8 .5` => `0.9 0.72 0.36`; `cumproduct 0 3 4 0 2` => `1 3 12 0 0`

### cumrnd (Arithmetic)
Syntax: `(RoundingMultiple) cumrnd NumField`
Left args: RoundingMultiple (Numeric; Field/Constant; optional, default 1): Rounding multiple
Right args: NumField (Numeric; Field/Constant): Data
Returns: Numeric
Summary: Round a field to the nearest multiple of the left argument so that the cumulative sums of the rounded values equal the rounded value of the cumulative sums.
Notes: Reference: Benkard, J. P. 'A Dance of Rounds', APL91 Conference Proceedings
Keywords: cumulative, round
Examples: `1 cumrnd .1 .4 .7 .4 .2 .1 .6 .3` => `0 1 0 1 0 0 1 0`

### cumtotal (Sequential)
Syntax: `cumtotal NumField (Selection|Order (Grouping[Selection))`
Right args: NumField (Numeric; Field): Numeric field to sum on | Order (Numeric; Field; optional): Ordering | Grouping (Text; Field; optional): Grouping | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Cumulative Total
Summary: Calculate cumulative total subject to ordering and grouping.
Keywords: cumulative, total, sum, running, sequential
Examples: `cumtotal PRINC`; `cumtotal 10 25 14` => `10 35 49`

### cumulative (Group)
Syntax: `cum SumFn {Fields}`
Right args: SumFn (Text; Constant): Summary Function | Field (Numeric; Field): Input to summary Function
Returns: Numeric - Cumulative summary
Summary: Convert summary function to cumulative function.
Keywords: cumulative, running, sequential, progressive
Examples: `cumulative total CURBAL`; `cumulative wa RATE CURBAL`

### day (Date)
Syntax: `day DateField`
Right args: DateField (Date; Field)
Returns: Numeric - Day of the month.
Summary: Return the day from the date.
Keywords: date, extract, DAY, calendar
Examples: `day 20010314` => `14`

### dayfix (Date)
Syntax: `dayfix DateField`
Right args: DateField (Date; Field/Constant): Date field to fix (YYYYMMDD)
Returns: Date - Dates with last day of the month if day too high.
Summary: Reset the days in a date to the last day of the month if too high or to the first day of the month if too low.
Keywords: date, adjust, correct, end of month, fix
Examples: `dayfix MTDATE`; `dayfix 19971235` => `19971231`; `dayfix 19971222` => `19971231`

### daysdiffbusinessbond (Date)
Syntax: `daysdiffbusinessbond StartDate EndDate`
Right args: StartDate (Date; Field/Constant): Start Date | EndDate (Date; Field/Constant): End Date
Returns: Integer - Business days difference.
Summary: Subtract business days using the US Bond Market calendar.
Notes: Get business days difference between two valid dates using the US Bond market calendar. Invalid dates always return -999999. If Start Date > End Date, and Start Date is not a Bond Market Business day, then Start Date moves to the previous Bond Market Business Day. If Start Date < End Date, and Start Date is not a Bond Market Business day, then Start Date moves to the next Bond Market Business Day. The result includes the End Date, but not the Start Date.
Keywords: date, holiday, business
Examples: `daysdiffbusinessbond DATE_FIELD 20210112`; `daysdiffbusinessbond DATE_FIELD1 DATE_FIELD2`; `daysdiffbusinessbond 20210805 20210804` => `1`

### daysdiffbusinessfederal (Date)
Syntax: `daysdiffbusinessfederal StartDate EndDate`
Right args: StartDate (Date; Field/Constant): Start Date | EndDate (Date; Field/Constant): End Date
Returns: Integer - Business days difference.
Summary: Subtract business days using the US federal Market calendar.
Notes: Get business days between two valid dates using the US Federal Bank Holiday calendar. Invalid dates always return -999999. If Start Date > End Date and Start Date is not a Federal Bank business day, then Start Date moves to the previous Federal business day. If Start Date < End Date and Start Date is not a Federal Bank business day, then Start Date moves to the next Federal business day. The Business days difference result includes the End Date but not the Start Date
Keywords: date, holiday, business
Examples: `daysdiffbusinessfederal DATE_FIELD 20210112`; `daysdiffbusinessfederal DATE_FIELD1 DATE_FIELD2`; `daysdiffbusinessfederal 20210805 20210804` => `1`

### daysminusbusinessbond (Date)
Syntax: `daysminusbusinessbond Date DayCount`
Right args: Date (Date; Field/Constant) | DayCount (Integer; Field/Constant): Day count Integer
Returns: Date - Previous Nth business day.
Summary: Subtract business days using the US Bond Market calendar.
Notes: Subtract business days from a date using the US Bond market calendar. Subtracting 0 days always returns the original date. Invalid dates always return 0. Dates that fall on weekends or holidays will return the previous business day when subtracting 1.
Keywords: date, holiday, business
Examples: `daysminusbusinessbond DATE_FIELD 5`; `daysminusbusinessbond DATE_FIELD DAYS_COUNT`; `daysminusbusinessbond 20200219 2` => `20200214 (Friday)`

### daysminusbusinessfederal (Date)
Syntax: `daysminusbusinessfederal Date DayCount`
Right args: Date (Date; Field/Constant) | DayCount (Integer; Field/Constant): Day count Integer
Returns: Date - Previous Nth business day.
Summary: Subtract business days using the US Federal Holiday calendar.
Notes: Subtract business days from a date using the US Federal Bank Holiday calendar. Subtracting 0 days always returns the original date. Invalid dates always return 0. Dates that fall on weekends or holidays will return the previous business day when subtracting 1.
Keywords: date, holiday, business
Examples: `daysminusbusinessfederal DATE_FIELD 5`; `daysminusbusinessfederal DATE_FIELD DAYS_COUNT`; `daysminusbusinessfederal 20200219 2` => `20200214 (Friday)`

### daysplusbusinessbond (Date)
Syntax: `daysplusbusinessbond Date DayCount`
Right args: Date (Date; Field/Constant) | DayCount (Integer; Field/Constant): Day count Integer
Returns: Date - Next Nth business day.
Summary: Add business days using the US Bond Market calendar.
Notes: Add business days to a date using the US Bond Market calendar. Adding 0 days always returns the original date. Invalid dates always return 0. Dates that fall on weekends or holidays will return the next business day when adding 1.
Keywords: date, holiday, business
Examples: `daysplusbusinessbond DATE_FIELD 5`; `daysplusbusinessbond DATE_FIELD DAYS_COUNT`; `daysplusbusinessbond 20200214 2` => `20200219 (Wednesday)`

### daysplusbusinessfederal (Date)
Syntax: `daysplusbusinessfederal Date DayCount`
Right args: Date (Date; Field/Constant) | DayCount (Integer; Field/Constant): Day count Integer
Returns: Date - Next Nth business day.
Summary: Add business days using the US Federal Holiday calendar.
Notes: Add business days to a date using the US Federal Bank Holiday calendar. Adding 0 days always returns the original date. Invalid dates always return 0. Dates that fall on weekends or holidays will return the next business day when subtracting 1.
Keywords: date, holiday, business
Examples: `daysplusbusinessfederal DATE_FIELD 5`; `daysplusbusinessfederal DATE_FIELD DAYS_COUNT`; `daysplusbusinessfederal 20200214 2` => `20200219 (Wednesday)`

### db (Financial)
Syntax: `db Cost Salvage Life Period (Month)`
Right args: Cost (Numeric; Field/Constant): Initial Cost of the asset | Salvage (Numeric; Field/Constant): Value at the end of the depreciation | Life (Numeric; Field/Constant): Useful life of the asset in years; | Period (Numeric; Field/Constant): Period to calculate the depreciation | Month (Numeric; Field/Constant; optional, default 12): Number of months in the first year
Returns: Numeric - Depreciation for that year
Summary: Compute declining balance depreciation on an asset.
Keywords: depreciation, declining, balance, DB, asset
Examples: `db 1000000 100000 6 1 7` => `186083`; `db 1000000 100000 6 2 7` => `259639`; `db 1000000 100000 6 3 7` => `176814`

### ddb (Financial)
Syntax: `ddb Cost Salvage Life Period (Month)`
Right args: Cost (Numeric; Field/Constant): Initial Cost of the asset | Salvage (Numeric; Field/Constant): Value at the end of the depreciation | Life (Numeric; Field/Constant): Useful life of the asset | Period (Numeric; Field/Constant): Period to calculate the depreciation | Month (Numeric; Field/Constant; optional, default 2): Rate at which balance declines
Returns: Numeric - Depreciation for that year
Summary: Compute double declining balance depreciation on an asset.
Keywords: depreciation, double, declining, DDB, asset
Examples: `ddb 2400 300 10 1 2` => `480`; `ddb 2400 300 10 2 1.5` => `306`; `ddb 2400 300 10 10` => `22.12`

### ddiff (Date)
Syntax: `Date2 ddiff Date1`
Left args: Date2 (Date; Field/Constant): Ending Date
Right args: Date1 (Date; Field/Constant): Start Date
Returns: Numeric - Days difference between two dates
Summary: Actual days difference between two dates.
Notes: Actual days difference between two dates.
Keywords: DAYS
Examples: `CLOSEDATE ddiff PTDATE`; `PTDATE ddiff 19970701`; `19970101 ddiff MTDATE`

### ddiff360 (Date)
Syntax: `Date2 ddiff360 Date1`
Left args: Date2 (Date; Field/Constant): Ending Date
Right args: Date1 (Date; Field/Constant): Starting Date
Returns: Numeric - Calendar Days from Date1 to Date2 (30/360)
Summary: Number of days difference between two dates on a 30/360 basis. Calendar basis day count calculations according to Bond Market Association Uniform Practices/Standard Formulas (SF-44). This function does not distinguish between business days, holidays, and weekends.
Keywords: date, difference, days, 360, DAYS360
Examples: `FPDATE ddiff360 ORIGDATE`; `PTDATE ddiff360 19950101`; `20010731 ddiff 20010630`

### ddiffbus (Date)
Syntax: `Date2 ddiffbus Date1`
Left args: Date2 (Date; Field/Constant): Ending date
Right args: Date1 (Date; Field/Constant): Starting date
Returns: Numeric - Business Days from Date1 to Date2
Summary: Business days difference between two dates.
Notes: Function counts the 1st and not last date.
Keywords: date, difference, business, days, NETWORKDAYS
Examples: `20080216 ddiffbus 20080209` => `5`; `20080224 ddiffbus 20080217` => `4`; `20080101 ddiffbus 20070101` => `252`

### ddrop (Date)
Syntax: `ddrop DateField`
Right args: DateField (Date; Field/Constant): Date Field
Returns: Date - Date starting at start of month
Summary: Resets the days in a date to 01, makes the date a First of month date
Notes: Reset the days in date to 01
Keywords: day, date, first, month, reset
Examples: `ddrop MTDATE`; `ddrop 19891231` => `19891201`

### deb (Text)
Syntax: `deb TextField`
Right args: TextField (Text; Field/Constant): TextField
Returns: Text
Summary: Delete extraneous blanks from a character field.
Notes: Delete extraneous blanks from a character field.
Keywords: delete, blanks, whitespace, trim, clean
Examples: `deb ' Paul Smith '` => `Paul Smith`

### default (Miscellaneous)
Syntax: `default 'FieldNames' Expression`
Right args: FieldNames (Text; Constant): Comma-separated list of fields to check if exist. | Expression (Text/Boolean/Numeric/Date; Constant): Expression or constant result value if no default field exists.
Returns: Text/Numeric/Date/Boolean - Value type same as result.
Summary: Default the value of the entire field if the field(s) do not exist. The field list is evaluated from left to right.
Notes: Default field should always be listed first when more than one field is evaluated. Helpful for populating a file with a minimum set of fields. The first valid field will be used if a list of fields is provided.
Keywords: coalesce, fallback, first, non-blank
Examples: `default 'ORIGTERM' 360`; `default 'LTV' (100 times CURBAL eq APPVAL)`; `default 'RATETYPE' 'F'`

### defaultident (Miscellaneous)
Syntax: `defaultident 'FIELD1,FIELD2,FIELD3,...'`
Right args: FieldNames (Text; Constant): Comma-separated list of field names to validate.
Returns: Text - Returns first valid field name from the list, or empty if none are found.
Summary: Return which field the default function will use.
Notes: Validates a comma-separated list of field names against the current data dictionary. The function should be run prior to default to ensure the new field was not already created.
Keywords: validate, field, exists, check, dictionary
Examples: `defaultident 'ABC,STATE1,CURBAL,MTD,RATE'` => `CURBAL`

### div (Arithmetic)
Syntax: `NumField1 div NumField2`
Left args: NumField1 (Numeric; Field/Constant): Numerator
Right args: NumField2 (Numeric; Field/Constant): Denominator
Returns: Numeric - Division result
Summary: Divide. If denominator is 0, result is zero (tolerant divide). Same as function 'divide' and 'zdiv'.
Notes: Divide
Keywords: divide, division, quotient, math, arithmetic
Examples: `RATE div 1200`; `ORIGBAL div APPVAL`; `100 div 0` => `0`

### dminus (Date)
Syntax: `Date1 dminus DaysCount`
Left args: Date1 (Date; Field/Constant): Original Date
Right args: DaysCount (Numeric; Field/Constant): Number of days
Returns: Date - Date n days before original date.
Summary: Subtract days from a date on an actual day count basis. If Date1 is not a legal date, result is 0.
Keywords: date, subtract, days, difference, math
Examples: `PTDATE dminus 10`; `NRADATE dminus DAYS`

### dollarde (Financial)
Syntax: `Fraction dollarde FractionPrice`
Left args: Fraction (Numeric; Field/Constant): Numeric Field Positive Integer
Right args: FractionPrice (Numeric; Field/Constant): Price expressed as a fraction
Returns: Numeric - Price expressed as a decimal
Summary: Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.
Keywords: dollar, decimal, fraction, DOLLARDE, convert
Examples: `32 dollarde 99.03` => `99.09375`

### dollarfr (Financial)
Syntax: `Fraction dollarde FractionPrice`
Left args: Fraction (Numeric; Field/Constant): Numeric Field Positive Integer
Right args: FractionPrice (Numeric; Field/Constant): Price expressed as a fraction
Returns: Numeric - Price Expressed as a decimal
Summary: Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.
Keywords: dollar, fraction, decimal, DOLLARFR, convert
Examples: `32 dollarde 99.03` => `99.09375`

### dplus (Date)
Syntax: `Date1 dplus Days`
Left args: Date1 (Date; Field/Constant): Original Date
Right args: Days (Numeric; Field/Constant): Number of days
Returns: Date - Date n days from original
Summary: Add days to a date on an actual day count basis. If Date1 is not a legal date, result is 0.
Keywords: date, add, days, increment, math
Examples: `ASOFDATE dplus 15`; `PTDATE dplus 45`

### drop (Text)
Syntax: `NumChar drop Field1`
Left args: NumChar (Numeric; Field/Constant): Number of characters to drop; if negative, drop from end of field
Right args: Field1 (Text; Field/Constant): Text field to drop characters from
Returns: Text - Dropped characters from beginning or end of field
Summary: Drop characters from the beginning (or end) of a field.
Keywords: RIGHT
Examples: `3 drop 'ABCDE'` => `'DE'`; `(-2) drop 'ABCDE'` => `'ABC'`; `4 drop LOANID`

### dropleft (Text)
Syntax: `NumChar dropleft TextField`
Left args: NumChar (Numeric; Field/Constant): Number of characters to drop
Right args: TextField (Text; Field/Constant): Field or constant to drop characters from.
Returns: Text
Summary: Drop characters from the beginning of a field. Leading blanks will be omitted.
Keywords: left, right, replace
Examples: `3 dropleft 'ABCDE'` => `'DE'`; `(-2) dropleft 'ABCDE'` => `'ABC'`; `5 dropleft ZIPPLUS`

### dropright (Text)
Syntax: `NumChar dropright TextField`
Left args: NumChar (Numeric; Field/Constant): Number of characters to drop
Right args: TextField (Text; Field/Constant): Field or constant to drop characters from.
Returns: Text
Summary: Drop characters from the end of a field. Trailing blanks will be omitted.
Keywords: left, right, replace
Examples: `3 dropright 'ABCDE'` => `'AB'`; `(-2) dropright 'ABCDE'` => `'CDE'`; `5 dropright ZIPPLUS`

### dtb (Text)
Syntax: `dtb TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Text data without trailing blanks.
Summary: Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.
Notes: Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.
Keywords: delete, trailing, blanks, trim, right
Examples: `dtb Name`; `dtb PROPTYPE`; `dtb 'Steve'` => `'Steve'`

### dtm (Date)
Syntax: `dtm DateField`
Right args: DateField (Date; Field/Constant): Date field to convert (YYYYMMDD)
Returns: Numeric - Number of months since time 0
Summary: Convert a date to a 'month' serial number for date arithmetic. The result is the number of months since time 0.
Keywords: date, convert, months, serial, number
Examples: `(dtm PTDATE) minus (dtm FPDATE)`

### dtoq (Date)
Syntax: `dtoq DateField`
Right args: DateField (Date; Field/Constant): Date field to convert to quarter (YYYYMMDD)
Returns: Text - yyQn = 1,2,3 or 4
Summary: Convert a date field to a character field showing the quarter.
Keywords: date, quarter, convert, format
Examples: `dtoq ORIGDATE`; `dtoq 19971231` => `97Q4`

### dupes (Miscellaneous)
Syntax: `(NumOccur) dupes AnyField`
Left args: NumOccur (Numeric; Field/Constant; optional, default 2): Minimum number of occurrences to flag
Right args: AnyField (Numeric/Text/Boolean/Date; Field/Constant): Data
Returns: Boolean - 1=Duplicate, 0=Not a duplicate
Summary: Flag multiple occurrences (duplicates). Note: This does not take into account any selection criteria or omitted loans.
Keywords: duplicates, duplicate, repeated, multiple, occurrence
Examples: `2 dupes LOANID`; `5 dupes NAME`; `dupes LOANID`

### element (Text)
Syntax: `TextField element 'TextStr'`
Left args: TextField (Text; Field/Constant): Field to search
Right args: TextStr (Text; Field/Constant): Search phrase
Returns: Boolean - 1=Contains character, 0=Does not contain character
Summary: Check for existence of character(s) in a text string. Return 1 if true.
Keywords: contains, character, find, search
Examples: `PAYHIST element '345'`

### eom (Date)
Syntax: `eom DateField`
Right args: DateField (Date; Field/Constant)
Returns: Date - yyyymmxx xx = 31, 30, 29 or 28 as appropriate
Summary: Compute end of month from a date. Also handles leap years.
Keywords: EOMONTH
Examples: `eom PTDATE`; `eom 19971218` => `19971231`; `eom 19980201` => `19980228`

### eq (Relational)
Syntax: `LeftInput eq RightInput`
Left args: LeftInput (Text/Date/Numeric/Boolean; Field/Constant): Value to compare
Right args: RightInput (Text/Date/Numeric/Boolean; Field/Constant): Value to compare against (must be same type as left value)
Returns: Boolean - 1 if equal; 0 if not equal
Summary: Test if two values are exactly equal. Case-sensitive for text.
Notes: Tests whether two values are exactly equal. Both values must be the same type (Text, Numeric, Date, or Boolean), and text comparison is case-sensitive. To check if a value matches any item in a list, use 'in' instead.
Keywords: equal, equals, same, match, compare, comparison
Examples: `RATE eq ORIGRATE`; `ORIGTERM eq 180`; `NEWPROP eq OLDPROP`

### everyitem (Summary)
Syntax: `[MaxCount] everyitem AnyField`
Left args: MaxCount (Numeric; Constant; optional): Maximum number of items to display
Right args: AnyField (Date/Text/Numeric/Boolean; Field/Constant): Field to list all items from
Returns: Text - 'Item1,Item2,...'
Summary: Return every item from a field
Keywords: all, each, list, enumerate
Examples: `everyitem STATE` => `'CA,VA,TX,PA,NY,MD,IL'`; `everyitem STATE` => `'CA,VA,TX,(More...)'`; `20 everyitem ZIP`

### exist (Summary)
Syntax: `[ResultDesc] exist TextField SearchValues`
Left args: ResultDesc (Text; Constant; optional): Result if right argument is found. 'YesResult/NoResult'
Right args: TextField (Text; Field): Data | SearchValues (Text; Constant): Comma separated list of search values.
Returns: Boolean - 1=found, 0=not found (if left argument omitted)
Summary: Determine if a value exists within the whole field. 1 will be returned if any value in a comma separated list is found.
Keywords: exists, contains, find, search, present
Examples: `exist DEFCODE 'A1'`; `'Y/ ' exist EXCEPCODE 'D101,D102,D103'`; `'Yes/No' exist CODE 'C2'`

### fdrop (Text)
Syntax: `SearchString fdrop TextField`
Left args: SearchString (Text; Constant): Search string.
Right args: TextField (Text; Field): Text data
Returns: Text - Data with string replaced with blanks
Summary: If the first characters of the field match the text string, replace with blanks.
Keywords: first, drop, remove, strip, trim, prefix
Examples: `'999' fdrop '999234'` => `' 234'`; `'999' fdrop '990234'` => `'990234'`

### fieldexists (Summary)
Syntax: `fieldexists 'FieldName'`
Right args: FieldName (Text; Constant): Name of Field
Returns: Boolean - Summary Boolean indicating if the field exists in the current file.
Summary: Determine if a field exists.
Keywords: exists, present, available
Examples: `fieldexists 'CURBAL'` => `'Boolean'`

### fieldtype (Summary)
Syntax: `[ResultIfNotField|_'N/A'] fieldtype 'FieldName'`
Left args: ResultNotField (Text; Field/Constant; optional, default 'N/A'): Result if field doesn't Exist
Right args: FieldName (Text; Field/Constant): Name of Field | Result (Text; Field/Constant): Field Name | NameField (Text; Field/Constant): Result
Returns: Text
Summary: Determine field type; if field doesn't exist indicate what it is.
Keywords: type, data, inspect
Examples: `fieldtype 'CURBAL'` => `'Numeric'`; `fieldtype 'LOANID'` => `'Text'`; `fieldtype 'ORIGDATE'` => `'Date'`

### first (Miscellaneous)
Syntax: `first TakeCount (TextField)`
Right args: TakeCount (Numeric; Field/Constant): Number of items to take from field | TextField (Text; Field/Constant; optional): TextField
Returns: Boolean - Boolean field with 1 for first n records
Summary: Flag, or select, first X number of loans in the database. Currently, this ignores the OMIT statements.
Notes: Flag, or select, first X number of loans in data base. Currently, this ignores the OMIT statements.
Keywords: top, initial, beginning, select, limit
Examples: `first 10`; `first 25 LOANID`

### firstoccur (Relational)
Syntax: `firstoccur AnyField`
Right args: AnyField (Numeric/Date/Text/Boolean; Field)
Returns: Boolean - 1 = first occurrence; 0 = subsequent occurrence
Summary: Flag first occurrence of each item in a field.
Keywords: first, initial, occurrence, duplicate, unique
Examples: `firstoccur LOANID`; `firstoccur 2 3 4 4 2 1 3` => `1 1 1 0 0 1 0`

### floor (Arithmetic)
Syntax: `(Multiple) floor NumericField`
Left args: Multiple (Numeric; Field/Constant; optional, default 1): Factor to round down to (default is 1 for simple truncation).
Right args: NumericField (Numeric; Field)
Returns: Numeric - Rounded down numeric field.
Summary: Round down (truncate) a numeric field or round down to the nearest multiple of some factor.
Keywords: FLOOR.MATH
Examples: `floor 5.73` => `5`; `floor RATE`; `.01 floor RATE`

### fmt (Miscellaneous)
Syntax: `FormatStr fmt NumField`
Left args: FormatStr (Text; Constant): Integer: 'qIw' or Floating: 'qFw.d'; Text String
Right args: NumField (Numeric/Text/Date/Boolean; Field/Constant): Data to format; Numeric Field
Returns: Text - Formatted text data.
Summary: Convert a numeric field to text. If the field is already text, nothing is done.
Notes: Convert a numeric field to text. If the field is already text, nothing is done.
Keywords: format, convert, text, string, TEXT
Examples: `'I20' fmt LOANID`; `'I3' fmt 235` => `'235'`; `'F7.3' fmt 7.23589` => `' 7.236'`

### fname (Text)
Syntax: `fname TextField`
Right args: TextField (Text; Field/Constant): Text field containing full name (first name first)
Returns: Text - Field containing only first names
Summary: Extract the first name from a field containing first name first and last name last.
Keywords: first, name, parse, extract, person
Examples: `fname BORROWER`; `fname 'Steve Smith'` => `Steve`

### fnb (Text)
Syntax: `fnb TextFld1 TextFld2 (TextFld3) ]`
Right args: TextFld1 (Text; Field): First text field | TextFld2 (Text; Field/Constant): Second text field | TextFld3 (Text; Field/Constant; optional): Optional third text field
Returns: Text
Summary: First non-blank item from a list of fields.
Keywords: first, non-blank, coalesce, default, fallback
Examples: `fnb LOANID ALTLOANID`; `fnb NAME1 NAME2 NAME3 NAME4`; `fnb ' ' ' ' 'A'` => `'A'`

### fnf (Text)
Syntax: `fnf NameField`
Right args: NameField (Text; Field/Constant): Name field with last name first (e.g., 'Smith, Steve')
Returns: Text - First name followed by last name
Summary: Put first name first.
Keywords: first, name, format, reorder, person
Examples: `fnf ',' remchar 'Smith, Steve'` => `'Steve Smith'`

### fntriv (Summary)
Syntax: `fntriv Field (SelectionStatement)`
Right args: Field (Numeric; Field/Constant): Numeric field to check for first non-trivial value | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - M
Summary: First non-blank or non-zero item in a field.
Keywords: first, non-blank, non-zero, coalesce
Examples: `fntriv LIEN2AMOUNT` => `0`

### fnz (Arithmetic)
Syntax: `fnz Field1 Field2 Field3`
Right args: Field1 (Numeric; Field/Constant): First numeric field or expression | Field2 (Numeric; Field/Constant; optional): Second numeric field or expression | Field3 (Numeric; Field/Constant; optional): Optional third numeric field or expression
Returns: Numeric - Non-zero unless all fields are 0
Summary: Return first non-zero value from a list of fields or expressions.
Keywords: first, non-zero, coalesce, default, fallback
Examples: `fnz 0 3 4` => `3`; `fnz 0 0` => `0`; `fnz CURBAL ORIGBAL`

### formatdate (Date)
Syntax: `'DateFmt' formatdate DateField`
Left args: FormatType (Numeric; Constant): See help below...
Left arg values: Input -> Result: 1 = 3/4; 2 = 3/4/95; 3 = 3/95; 4 = 4-Mar; 5 = 4-Mar-95; 6 = 04-Mar-95; 7 = Mar-95; 8 = March-95; 9 = March 4, 1995; 10 = 03/04/1995; 11 = 03/04/95; 12 = March 1995; 13 = 1995 March; 14 = 04/03/1995; 15 = 04/03/95; 16 = 1995/03/04; 17 = 95/03; 18 = 04-Mar-1995; 19 = serial; 20 = 1995-03
Right args: DateField (Date; Field/Constant): yyyymmdd
Returns: Text/Numeric - Formatted dates
Summary: Format a date as a character field, with the exception of converting to serial. Serial result will be numeric.
Notes: This function may used to calculate a temporary fields for a data list reports. Result is always a field. Use the 'any' function to force a summary result.
Keywords: date, format
Examples: `1 formatdate MTDATE`; `9 formatdate NPDATE mminus 1`; `any 9 formatdate NPDATE mminus 1`

### formatdate2 (Date)
Syntax: `'DateFmt' formatdate2 DateField`
Left args: DateFmt (Text; Constant): See description
Right args: DateField (Date; Field/Constant): yyyymmdd
Returns: Text/Numeric - Formatted dates
Summary: Format a date by specification. Result is text and invalid dates return blank.
Notes: The '/' character in format strings is a date separator placeholder that uses the system's culture-specific separator (often '-'). To force a literal '/' character, escape it with a backslash: MM\/dd\/yyyy Backslash characters must be escaped by doubling the character (e.g., \ for a literal backslash). CAS does not support timestamp values. Any format string that includes a timestamp will return 12:00:00. Note: Uppercase 'M' represents month, while lowercase 'm' represents minute. Since CAS dates do not contain time information, lowercase 'm' will always return 00. The function uses the .NET date format specification. See learn.microsoft.com/en-us/dotnet/standard/base-types/standard-date-and-time-format-strings
Keywords: date, format
Examples: `'d' formatdate2 MTDATE`; `'M\/d\/y' formatdate2 NPDATE mminus 1`

### fstrip (Text)
Syntax: `SingleChar fstrip TextField`
Left args: SingleChar (Text; Constant): Single character delimiter
Right args: TextField (Text; Field/Constant): Text field to process
Returns: Text - First part of names.
Summary: Extract the first part of a field up to the first occurrence of a particular character. Useful for extracting the first name from a field.
Keywords: fname, bstrip, lnf
Examples: `',' fstrip NAME`; `',' fstrip 'Smith, John'` => `Smith`

### fv (Financial)
Syntax: `(Freq) fv Rate Term Pmt OrigBal (Type)`
Left args: Freq (Numeric; Field/Constant; optional, default 12): Frequency
Right args: Rate (Numeric; Field/Constant): Interest rate | Term (Numeric; Field/Constant): Remaining term in months | Pmt (Numeric; Field/Constant): Monthly payment | OrigBal (Numeric; Field/Constant): Original or Current Balance | Type (Boolean; Field/Constant; optional, default 0): Advance=1, Arrears=0; Boolean Field or Constant Default = 0
Returns: Numeric - Remaining Balance
Summary: Return the future value of periodic payments and a constant interest rate.
Keywords: future, value, FV, investment, annuity
Examples: `fv 9.5 180 840.86 100000` => `80521.97`; `fv 9.5 180 840.86 100000 1` => `77886.21`

### ge (Relational)
Syntax: `NumField1 ge NumField2`
Left args: NumField1 (Numeric; Field/Constant): Any Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Any Numeric Field
Returns: Boolean - 1 if true, 0 if false
Summary: Test whether the left argument is greater than or equal to the right argument.
Keywords: greater, equal, compare, comparison, at least, minimum
Examples: `RATE ge 8`

### getfield (Text)
Syntax: `'FileName' getField 'FieldName'`
Left args: FileName (Text; Constant): Field name
Right args: FieldName (Text; Constant): Field name
Returns: Numeric/Date/Text - New Field from external file
Summary: Get a field from another CAS file. The function does not test for key or row count.
Keywords: lookup, retrieve, field, external, file
Examples: `'c:\folder\filename.cas' getfield 'LOANID'`

### getlimitsjumbo (Financial)
Syntax: `(OrigDate) getlimitsjumbo ZipCode Units`
Left args: OrigDate (Date; Constant; optional, default today): Date (Default is today.)
Right args: ZipCode (Text; Field/Constant): Valid U.S. ZIP code. | Units (Numeric; Field/Constant): Number of Units
Returns: Numeric
Summary: Return the jumbo limit for a ZIP code.
Notes: Data valid up to and including 2024.
Keywords: jumbo, conforming, limit, mortgage, ZIP
Examples: `getlimitsjumbo ZIPCODE UNITS`

### getlist (Text)
Syntax: `getlist ListName ColumnName [Delimiter]`
Right args: ListName (Text; Constant): Name of Data Table | ColumnName (Text; Constant): Name of column in Data Table | Delimiter (Text; Constant; optional, default ,): Delimiter character (single character)
Returns: Text/Numeric - Delimited text string of column values
Summary: Extract values from a Data Table column and return as a delimited text string.
Notes: Extract values from a Data Table column and return as a delimited text string Optional third argument allows specifying a custom delimiter character Data list names are case sensitive Column names lookup is case insensitive If a column is defined in the Data Table more than once, the first instance is always returned Numeric columns are returned as-is without delimiter processing. When viewing in the Expression Builder, numeric values will be shown as a numeric column. Rows will be padded with zeros. It's important to note that this display is for testing only and may not represent the exact values. Current use cases for numeric columns are limited but are supported for future functionality.
Keywords: list, data table, lookup, join, concatenate, delimiter, column
Examples: `getlist 'StateList' 'STATE'`; `getlist 'CityList' 'CITY' '|'`; `LOANID in getlist 'IDList' 'IDNUM'`

### grand (Summary)
Syntax: `(SelectionStatement) grand 'SummaryExpr'`
Left args: SelectionStatement (Boolean; Constant; optional, default 0): Use global selection criteria?
Right args: SummaryExpr (Text; Field/Constant): Any summary expression, must be text.
Returns: Numeric - Summarized value of all field data
Summary: Calculate the overall summary of all records. For use in frequency/tables reports. All grouping statements are ignored.
Keywords: total, overall, aggregate, summary, all
Examples: `grand 'total CURBAL'`; `grand 'avg CURBAL (STATE in ''VA'')'`

### gt (Relational)
Syntax: `NumField1 gt NumField2`
Left args: NumField1 (Numeric; Field/Constant): Any Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Any Numeric Field
Returns: Boolean - 1 if true, 0 if false
Summary: Test whether the left argument is greater than the right argument.
Keywords: greater, larger, more, bigger, compare, comparison
Examples: `RATE gt 8`; `RATE gt ORIGRATE`

### hash (Text)
Syntax: `(HashType) hash TextField1`
Left args: HashType (Text; Constant; optional, default MD5): Hash algorithm type; MD5, SHA1, SHA256, and SHA512.
Right args: TextField1 (Text; Constant/Field): Text data field.
Returns: Text
Summary: Return a base64 hash representation of a text field.
Notes: This is a resource intensive operation that can take a while on large data sets. MD5 will fail on systems with FIPS enabled.
Keywords: encrypt, encode, checksum, digest, security
Examples: `hash STATE`; `'SHA1' hash STATE`

### hasroundingerror (Numeric)
Syntax: `(MaxLevels) hasroundingerror NumericField`
Left args: MaxLevels (Numeric; Constant; optional, default 7): Maximum number of decimal places to check, starting from 0
Right args: NumericField (Numeric; Field): Numeric field to check for rounding errors
Returns: Numeric - Returns 1 if any value has a rounding error, 0 if all values are exact.
Summary: Check if a numeric field contains any floating-point rounding errors.
Notes: The hasroundingerror function checks if a numeric field contains any values that appear to have rounding errors. These errors happen when decimal numbers that look like they should be exact (like 5.0, 0.1, or 123.45) are stored as slightly off values (like 4.9999999996, 0.0999999999, or 123.4499999998). This function returns 1 if ANY value in the field has a rounding error, or 0 if all values are exact. It is useful for data quality checks to identify fields that may cause problems with comparisons, rounding, or calculations. The function uses a dual-threshold approach to distinguish between three types of values: This practical approach focuses on errors that are large enough to cause cumulative problems but small enough to be unintentional rather than deliberate precision. The optional left value (MaxLevels) controls how thoroughly the function checks for rounding errors. Think of it as asking: could this number be trying to be a simpler number? For example, is 4.9999996 really meant to be 5? The function tries rounding each value to different levels: whole numbers, then one decimal place, then two, and so on. The default of 7 tries seven levels (0 through 6 decimal places). If a value does not look like a rounding error at any of those levels, the function moves on because the value is likely just a number with many decimal places, not a rounding error. The default typically handles most financial data including dollar amounts, interest rates, and percentages. Only increase it if your data uses very precise values with more than 6 meaningful decimal places. Note: The function automatically handles values from division and other calculations (like loan-to-value ratios or monthly interest amounts) that produce many decimal places but are typically not rounding errors. It does this by checking whether the error stays the same size when examining additional decimal places. A typical rounding error shows a consistent error at every level of precision, while a calculated value tends to show a shrinking error as more decimal places are examined. Why some values with extra decimals are not flagged: A value like 64411.090000000004 might look like a rounding error because it has extra digits after the 09. However, the difference from 64411.09 is only 0.000000000004 (four trillionths). That is far smaller than the minimum threshold of 0.000001 (one millionth), so it is not flagged. Errors this small are generally too tiny to affect totals or comparisons in practice. No matter how high you set MaxLevels, this value will never be flagged because the issue is not which decimal place is checked, but that the error itself is too small to be flagged. Use isroundingerror to identify which specific values have errors, or hasroundingerror for a quick yes or no check of the entire field.
Keywords: precision, floating-point, rounding, error, accuracy, numeric, quality, isclose, allclose, numpy, python, excel, float, decimal
Examples: `hasroundingerror AMOUNT` => `1`; `hasroundingerror FACTOR` => `0`; `10 hasroundingerror FACTOR` => `1`

### high (Summary, Statistical)
Syntax: `high Field (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to be evaluate highest value of. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Largest selected value in the field
Summary: Return the highest / maximum / greatest value in a field or expression.
Notes: Returns the largest value from a single field. Use the across operator to change the behavior to work across fields. <h5>Example: high across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>
Keywords: maximum, max, greatest, largest, MAX
Examples: `high RATE`; `high INDEX plus MARGIN`; `high MARGIN (RATETYPE in 'A')`

### ibmstate (Miscellaneous)
Syntax: `ibmstate StateCode`
Right args: StateCode (Text; Field/Constant): IBM state code ('01', '02', etc.)
Returns: Text - two-character postal code
Summary: Convert IBM State Codes ('01', '02', etc.) to standard 2-character postal codes.
Examples: `ibmstate '02'` => `'AZ'`; `ibmstate STATECODE`

### ident (Summary)
Syntax: `ident TextFld`
Right args: TextFld (Text; Field)
Returns: Boolean - 1=all items identical, 0=not all items identical
Summary: Test if all values in the field are the same.
Keywords: identical, same, constant, uniform, consistent
Examples: `ident STATE`

### if (Logical)
Syntax: `if (ConditionExp) (ThenExp) (ElseExp)`
Right args: ConditionExp (Text/Numeric/Boolean/Date; Field; optional): Boolean expression to evaluate | ThenExp (Text/Numeric/Boolean/Date; Field/Constant; optional): Value to return if condition is true | ElseExp (Text/Numeric/Boolean/Date; Field/Constant; optional): Value to return if condition is false
Returns: Text/Numeric/Boolean/Date - Merged ThenExp ElseExp
Summary: Returns one value if a condition is true and another value if it is false.
Notes: Note: CAS comes with many functions that make complex if-then logic unnecessary. For example, to make sure a calculation result is non negative use: 0 max AMOUNT1-AMOUNT2 instead of :if (0 < AMOUNT1-AMOUNT2)(AMOUNT1-AMOUNT2)(0) Results of both arguments must be the same data type.
Keywords: conditional, ternary, then, else, condition, IIF, case
Examples: `if (ORIGINATOR in 'BANKA') (ORIGDATE mplus 360) (MATURITY)`; `if (MARGIN gt 0) ('A') ('F')`

### in (Relational)
Syntax: `LeftInput in RightInput`
Left args: LeftInput (Numeric/Text/Date; Field): Field to check
Right args: RightInput (Numeric/Text/Date; Field/Constant): List of values to check against: text separated by commas, or Numeric/Date values separated by spaces
Returns: Boolean - 1=Value found in list (exact match), 0=value not found.
Summary: Test if a value exactly matches any item in a list. Case-sensitive.
Notes: Tests if a field value exactly matches any item in a list. Text lists are comma-separated ('NY,CT,NJ'). Text matching is case-sensitive and exact; for case-insensitive exact matching, use 'uppercase' or 'lowercase' to standardize both the field and list values.
Keywords: EXACT, list, match, case sensitive, contains
Examples: `STATE in 'NY,CT,NJ'`; `LOANID in '1000032'`; `ORIGTERM in 180 460`

### include (Relational)
Syntax: `NumField include Bound1 Bound2`
Left args: NumField (Numeric; Field): Numeric field between Bound1 Bound2
Right args: Bound1 (Numeric; Field/Constant): Usually lower bound | Bound2 (Numeric; Field/Constant): Usually upper bound
Returns: Numeric - 1=Inside interval or on boundary; 0=outside
Summary: Select values in an interval, including the bounds. The order of bounds makes no difference.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: between, roo, roc, rco, rcc
Examples: `RATE include 5 10`; `today include ORIGDATE MATDATE`

### index (Text)
Syntax: `CharIndex index TextField`
Left args: CharIndex (Text; Constant): index
Right args: TextField (Text; Field/Constant): Data
Returns: Text - Selected columns of data
Summary: Extract characters from a text field by position.
Keywords: position, substring, extract, MID, chars
Examples: `1 2 7 8 9 index 'ABCDEFGHIJ'` => `'ABGHI'`; `10 10 10 2 2 5 index 'ABCDEFGHIJ'` => `'JJJBBE'`

### invaliddate (Date)
Syntax: `invaliddate DateField`
Right args: DateField (Date; Field/Constant): Date value to validate
Returns: Boolean - 1 = Date invalid; 0 = Date valid
Summary: Check for an invalid date. Returns 1 if date is 0, blank, or outside the range 1900/01/01 to 2099/12/31.
Notes: The invaliddate function checks if a date value is invalid. An invalid date is one that is 0, blank, or outside the range of 1900/01/01 to 2099/12/31. It returns 1 for invalid dates and 0 for valid dates. This function replaces the need to use 'not validdate' or 'not okdate'. This function provides a clearer alternative to using 'not validdate' or 'not okdate' in expressions.
Keywords: date, bad
Examples: `invaliddate 20010315` => `0`; `invaliddate 0` => `1`; `invaliddate 18991231` => `1`

### invalidzip (Miscellaneous)
Syntax: `invalidzip ZipCode State`
Right args: ZipCode (Text; Field/Constant): 5-character ZIP code to validate | State (Text; Field/Constant): 2-character standard postal state abbreviation
Returns: Boolean - 1 = ZIP code does not match state; 0 = ZIP code matches state
Summary: Check if ZIP code and state are inconsistent. Returns 1 if invalid.
Notes: The invalidzip function checks if a ZIP code is invalid for a given state. It returns 1 when the ZIP code does not match the state and 0 when it is valid. This function replaces the need to use 'not validzip'. This function validates 5-character ZIP codes against 2-character standard postal state abbreviations. ZIP code and state data is updated periodically with each CAS release. Data sourced from zip-codes.com, current as of 12/01/2026 for CAS 7.0.508.
Keywords: ZIP, postal, state
Examples: `invalidzip '18704' 'PA'` => `0`; `invalidzip '90210' 'PA'` => `1`; `invalidzip ZIP STATE`

### ipmt (Financial)
Syntax: `ipmt Rate Period Nper OrigBal (Balloon)`
Right args: Rate (Numeric; Field/Constant): Annual interest rate | Period (Numeric; Field/Constant): Period for which to calculate interest | Nper (Numeric; Field/Constant): Total number of payment periods | OrigBal (Numeric; Field/Constant): Original balance | Balloon (Boolean; Field/Constant; optional): Future value or balloon payment
Returns: Numeric - Amount of interest paid
Summary: Compute the interest payment for a particular period.
Keywords: interest, payment, IPMT, loan, mortgage
Examples: `ipmt 9.5 180 360 100000` => `639.08`; `ipmt 9.5 180 360 100000 50000 1` => `709.75`

### irrcf (Financial)
Syntax: `(Freq|Guess) irrcf Flows`
Left args: Freq (Numeric; Field/Constant; optional, default 12): Frequency | Guess (Numeric; Field/Constant; optional, default 10): Guess (in percent)
Right args: Flows (Numeric; Field): Cash Flow
Returns: Numeric - Rate of return; -999999999 if no solution
Summary: Calculate the internal rate of return of a series of cashflows. The first cashflow is typically negative as it represents the initial cost. The left argument defaults to 12, which indicates monthly cashflows. For annual cashflows, use 1.
Keywords: internal, rate, IRR, cashflow
Examples: `1 irrcf (-10) 11` => `10`; `irrcf (-300) 50 50 50 50 50 50 25 25` => `47.33`

### isbusinessdaybond (Date)
Syntax: `isbusinessdaybond Date`
Right args: Date (Date; Field/Constant)
Returns: Boolean - Check if date is a US Bond Market holiday or holiday observance.
Summary: Return 1 if the date is a holiday or holiday observance.
Keywords: date, holiday, business
Examples: `isbusinessdaybond 20211225` => `0`; `isbusinessdaybond 20211223` => `1`

### isbusinessdayfederal (Date)
Syntax: `isbusinessdayfederal Date`
Right args: Date (Date; Field/Constant)
Returns: Boolean - Check if date is a US Federal holiday or holiday observance.
Summary: Return 1 if the date is a holiday or holiday observance.
Keywords: date, holiday, business
Examples: `isbusinessdayfederal 20211225` => `0`; `isbusinessdayfederal 20211223` => `1`

### isfha (Financial)
Syntax: `(OrigDate) isfha Balance ZipCode Units`
Left args: OrigDate (Date; Field/Constant; optional, default today): Date (Default is today.)
Right args: Balance (Numeric; Field/Constant): Balance of Loan | ZipCode (Text; Field/Constant): Valid U.S. ZIP code. | Units (Numeric; Field/Constant): Number of Units
Returns: Text - BL if the balance is within the FHA limit, EL if it exceeds the limit, or ERROR: followed by one or more error codes.
Summary: Determine whether a loan falls within the 2026 or 2027 FHA limits.
Keywords: FHA, conforming, limit, mortgage, loan
Examples: `isfha BALANCE ZIPCODE UNITS`

### isholiday (Date)
Syntax: `isholiday Date`
Right args: Date (Date; Field/Constant)
Returns: Text - Name of holiday or blank.
Summary: Return the name of the US federal holiday.
Keywords: date, holiday, business
Examples: `isholiday 20211225` => `Christmas Day`; `isholiday 20211224` => `Christmas Day Observed`

### isjumbo (Financial)
Syntax: `(OrigDate) isjumbo Balance ZipCode Units`
Left args: OrigDate (Date; Field/Constant; optional, default today): Date, Default is today.
Right args: Balance (Numeric; Field/Constant): Balance of Loan | ZipCode (Text; Field/Constant): With a valid U.S. ZIP code; Text Field | Units (Numeric; Field/Constant): Number of Units
Returns: Text - 'YES' = Jumbo; 'NO' = Conforming; 'ERROR: <Error Message>' One or more invalid inputs.
Summary: Determine whether a mortgage conforms to the 2026 or 2027 limits according to Fannie Mae and Freddie Mac guidelines.
Notes: Data for Mariana Islands cannot be determined using zip codes. These figures are not included in this function.
Keywords: jumbo, conforming, limit, mortgage, loan
Examples: `isjumbo BALANCE ZIPCODE UNITS` => `1st mortgage; current year`; `ORIGDATE isjumbo BALANCE ZIPCODE UNITS`; `not (ORIGDATE isjumbo ORIGBAL ZIP UNITS) in 'YES'`

### isroundingerror (Numeric)
Syntax: `(MaxLevels) isroundingerror NumericField`
Left args: MaxLevels (Numeric; Constant; optional, default 7): Maximum number of decimal places to check, starting from 0
Right args: NumericField (Numeric; Field): Numeric field to check for rounding errors
Returns: Numeric - Returns a boolean array with 1 for values that have rounding errors, 0 for exact values.
Summary: Identify which values in a numeric field have floating-point rounding errors.
Notes: The isroundingerror function identifies which specific values in a numeric field appear to have rounding errors. These errors happen when decimal numbers that look like they should be exact (like 5.0, 0.1, or 123.45) are stored as slightly off values (like 4.9999999996, 0.0999999999, or 123.4499999998). This function returns a list of results the same size as the input field, with 1 indicating values that have rounding errors and 0 indicating exact values. This allows you to identify and potentially fix or filter affected records. The function uses a dual-threshold approach to distinguish between three types of values: This practical approach focuses on errors that are large enough to cause cumulative problems but small enough to be unintentional rather than deliberate precision. The optional left value (MaxLevels) controls how thoroughly the function checks for rounding errors. Think of it as asking: could this number be trying to be a simpler number? For example, is 4.9999996 really meant to be 5? The function tries rounding each value to different levels: whole numbers, then one decimal place, then two, and so on. The default of 7 tries seven levels (0 through 6 decimal places). If a value does not look like a rounding error at any of those levels, the function moves on because the value is likely just a number with many decimal places, not a rounding error. The default typically handles most financial data including dollar amounts, interest rates, and percentages. Only increase it if your data uses very precise values with more than 6 meaningful decimal places. The function handles large fields by avoiding unnecessary detailed checks where possible. Zero values and exact integers are identified quickly and do not need further checking. Note: The function automatically handles values from division and other calculations (like loan-to-value ratios or monthly interest amounts) that produce many decimal places but are typically not rounding errors. It does this by checking whether the error stays the same size when examining additional decimal places. A typical rounding error shows a consistent error at every level of precision, while a calculated value tends to show a shrinking error as more decimal places are examined. Why some values with extra decimals are not flagged: A value like 64411.090000000004 might look like a rounding error because it has extra digits after the 09. However, the difference from 64411.09 is only 0.000000000004 (four trillionths). That is far smaller than the minimum threshold of 0.000001 (one millionth), so it is not flagged. Errors this small are generally too tiny to affect totals or comparisons in practice. No matter how high you set MaxLevels, this value will never be flagged because the issue is not which decimal place is checked, but that the error itself is too small to be flagged. Use hasroundingerror for a quick yes or no check of the entire field, or isroundingerror to identify which specific records have errors.
Keywords: precision, floating-point, rounding, error, accuracy, numeric, quality, flag, isclose, allclose, numpy, python, excel, float, decimal
Examples: `isroundingerror AMOUNT` => `0 1 0 0 1 0`; `10 isroundingerror BALANCE` => `0 0 0 1 0`; `sum isroundingerror RATE` => `47`

### kurt (Statistical, Summary)
Syntax: `kurt NumField (SelectionStatement)`
Right args: NumField (Numeric; Field) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Standard deviation
Summary: Kurtosis of a sample distribution.
Keywords: kurtosis, statistical, distribution, KURT
Examples: `kurt RATE`; `kurt ORIGBAL (PROPTYPE in 'SF')`; `kurt 3 4 5 2 3 4 5 6 4 7` => `-0.1518`

### largest (Relational)
Syntax: `largest Count NumField (Category) (SelectionStatement)`
Right args: Count (Numeric; Constant): Number of records to select | NumField (Numeric; Field): Numeric field to find largest values of | Category (Text; Field; optional): Grouping field (find largest within each category) | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records
Returns: Boolean - 1=selected, 0=not selected
Summary: Find the largest records in each category
Keywords: biggest, maximum, top, highest, greatest
Examples: `largest 10 CURBAL` => `Largest 10 loans in the database`; `largest 5 CURBAL (STATE in 'VA')` => `Largest 5 Virginia Loans`; `largest 3 CURBAL STATE` => `Largest 3 loans in each state`

### lastoccur (Relational)
Syntax: `lastoccur AnyField`
Right args: AnyField (Numeric/Text/Date/Boolean; Field)
Returns: Boolean - 1 = last occurrence; 0 = other occurrence
Summary: Flag the last occurrence of each item in a field. When a field value repeats two or more times, flags the last occurrence.
Keywords: last, final, occurrence, duplicate, unique
Examples: `lastoccur LOANID`; `lastoccur 2 3 4 4 1 2 1 3` => `0 0 0 1 0 1 1 1`

### le (Relational)
Syntax: `NumField1 le NumField2`
Left args: NumField1 (Numeric; Field/Constant): Any Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Any Numeric Field
Returns: Boolean - 1 if true, 0 if false
Summary: Test whether the left argument is less than or equal to the right argument.
Keywords: less, equal, compare, comparison, at most, maximum
Examples: `RATE le 8.5`

### length (Text)
Syntax: `length TextField`
Right args: TextField (Text; Field/Constant)
Returns: Numeric - Position of last non-blank character
Summary: Find the length of a string up to the last non-blank character
Keywords: LEN
Examples: `length 'ABC'` => `3`; `length 'ABC'`; `length 'ABC'` => `4`

### listin (Relational)
Syntax: `TextField listin TextStr1`
Left args: TextField (Text; Field/Constant): Contains multiple items delimited by commas.
Right args: TextStr (Text; Field/Constant): Single or list of comma separated values
Returns: Boolean - 1=at least one item in field is in list; 0 otherwise
Summary: 'listin' is similar to 'in', except 'listin' expects the left argument to be a text field with multiple values separated by commas. If the left argument contains only a single value, then 'listin' is equivalent to 'in'.
Notes: Note: ALL BLANKS ARE IGNORED.
Keywords: contains, search, find, match, list, comma-separated
Examples: `ERRORLIST listin 'E1'`; `ERRORLIST listin 'E1,E10'`

### ljust (Text)
Syntax: `ljust TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Formatted data; width remains the same
Summary: Move text to the leftmost position. Leading blanks are moved to the end of the field.
Keywords: left, justify, align, pad
Examples: `ljust ' Steve '` => `'Steve '`; `ljust PROPTYPE`

### lname (Text)
Syntax: `fname TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Field containing only last names
Summary: Extract the last name from a field that has the first name first and the last name last. Suffixes (JR, SR, II, III, IV, MD) are stripped out.
Keywords: last, name, surname, parse, extract, person
Examples: `lname BORROWER`; `lname 'Steve Smith'` => `'Smith'`

### lnf (Text)
Syntax: `lnf NameField`
Right args: NameField (Text; Field/Constant): Last name followed by first name
Returns: Text
Summary: Put the last name first.
Keywords: last, name, first, format, reorder, person
Examples: `lnf 'Steve Smith' cat ','` => `'Smith, Steve'`

### log (Arithmetic)
Syntax: `(Base) log NumField`
Left args: Base (Numeric; Field/Constant; optional, default 2.718)
Right args: NumField (Numeric; Field): Data
Returns: Numeric
Summary: Return the logarithm of the argument.
Keywords: logarithm, natural, LOG, LN, LOG10, math
Examples: `log 1 plus RATE divide 1200`; `10 log 2` => `.3010299957`; `log 2` => `.6931471806`

### lookup (Miscellaneous)
Syntax: `(CurrentKey) lookup 'SourceName' ('KeyField') 'ReturnValue'`
Left args: CurrentKey (Text; Field/Constant; optional): Key field in active CAS file
Right args: SourceName (Text; Constant; optional): Name of other CAS file or table in current file. | KeyField (Text; Constant; optional): Name of key field in other cas file | ReturnValue (Text; Constant): Name of field containing values to return
Returns: Text - Return values corresponding to current key
Summary: Populate a field by looking up values in another CAS file (the 'Lookup file') or data table (the 'Lookup table').
Notes: For example, if you have a file that contains states and maximum prepayment penalties allowed (two fields STATE and MAXPENALTY) you can create the edit/error expression to test for valid prepayment penalties.: lookup 'c:\file.cas' 'FIELD1' - Read external field without key
Keywords: search, find, retrieve, join, VLOOKUP, match
Examples: `PENALTY gt (STATE lookup 'c:\subdir\file.cas' 'STATE' 'MAXPENALTY')`; `RATING lookup 'RATING' 'RATING' 'MOODY'`

### lookupdatatable (Miscellaneous)
Syntax: `lookupdatatable TableName ColumnValues RowValues TableRowSource`
Right args: TableName (Text; Constant): Name of the Data Table to look up | ColumnValues (Text/Numeric; Field/Constant): Column (X-axis) values to look up | RowValues (Text/Numeric; Field/Constant): Row (Y-axis) values to look up | TableRowSource (Numeric; Constant): Row source selector: 0 uses row headers, 1 uses the first Data Table column
Returns: Text/Numeric - The value from the Data Table matching the given column and row values. Returns a fill value (0 or blank) when no match is found.
Summary: Look up a value in a 2D Data Table by matching column and row criteria
Notes: Looks up a value in a 2D Data Table by matching column and row values against the table's column headers and row headers. The first column in the Data Table defines the row headers (text or numeric ranges). The remaining column names define the column headers. When no match is found for a given row or column value, a fill value is returned: 0 for numeric tables and a blank for text tables. No error is signalled for unmatched values. Text headers are matched case-sensitively. Numeric range headers must be defined low-to-high (e.g. '10-20'). A single number (e.g. '20') is treated as a point range matching only that exact value. Numeric range boundaries are inclusive: a value of exactly 10 matches a header '10-20'. Ranges must not overlap - adjacent ranges sharing a boundary (e.g. '0-10' and '10-20') are considered overlapping and will produce an error. All required ranges must be explicitly defined in the Data Table. There is no support for open-ended ranges such as less than 5 or greater than 10. Negative ranges are not supported. Values outside all defined ranges return the fill value. When using numeric ranges with decimal boundaries (e.g. '4.01-5' and '5.01-6'), the lookup values must be rounded to the same precision as the range boundaries. For example, a value of 5.001 falls between the ranges '4.01-5' and '5.01-6' and will not match either range. Use the round function to round the values before passing them to lookupdatatable. Data Table row headers are always stored as text. This function automatically interprets valid range headers as numbers, so numeric range matching works correctly. Row and column axes are independently text or numeric, auto-detected from the lookup values. Rows can be text labels while columns are numeric ranges, or vice versa. When TableRowSource is 1, row matching uses the first Data Table column instead of the row-header labels. In that mode, the first column is treated as the row source and is not used as a data value column for lookup. The user is responsible for making sure the first column contains values with the correct type and format for the intended row matching.
Keywords: lookup, table, two-dimensional, search, find, range, matrix
Examples: `lookupdatatable 'RateTable' TERM LTV 0`; `lookupdatatable 'PricingGrid' COUPON BALANCE 0`; `lookupdatatable 'PricingGrid' (round FICO) (.01 round LTV) 0`

### lookupdatatablecheck (Miscellaneous)
Syntax: `lookupdatatablecheck TableName ColumnValues RowValues TableRowSource`
Right args: TableName (Text; Constant): Name of the Data Table to look up | ColumnValues (Text/Numeric; Field/Constant): Column (X-axis) values to look up | RowValues (Text/Numeric; Field/Constant): Row (Y-axis) values to look up | TableRowSource (Numeric; Constant): Row source selector: 0 uses row headers, 1 uses the first Data Table column
Returns: Numeric - Boolean field: true (1) where a matching entry exists in the Data Table, false (0) where no match is found.
Summary: Check whether each pair of column and row values has a matching entry in a 2D Data Table
Notes: Validates whether each pair of column and row values has a matching entry in a 2D Data Table. The first column in the Data Table defines the row headers (text or numeric ranges). The remaining column names define the column headers. Returns true (1) where a match is found and false (0) where no match exists. This function is useful for data validation before using lookupdatatable, or for flagging records that fall outside the defined table coverage. Text headers are matched case-sensitively. Numeric range headers must be defined low-to-high (e.g. '10-20'). A single number (e.g. '20') is treated as a point range matching only that exact value. Numeric range boundaries are inclusive: a value of exactly 10 matches a header '10-20'. Ranges must not overlap - adjacent ranges sharing a boundary (e.g. '0-10' and '10-20') are considered overlapping and will produce an error. All required ranges must be explicitly defined in the Data Table. There is no support for open-ended ranges such as less than 5 or greater than 10. Negative ranges are not supported. Values outside all defined ranges return false (0). When using numeric ranges with decimal boundaries (e.g. '4.01-5' and '5.01-6'), the lookup values must be rounded to the same precision as the range boundaries. For example, a value of 5.001 falls between the ranges '4.01-5' and '5.01-6' and will not match either range. Use the round function to round the values before passing them to lookupdatatablecheck. Data Table row headers are always stored as text. This function automatically interprets valid range headers as numbers, so numeric range matching works correctly. Row and column axes are independently text or numeric, auto-detected from the lookup values. Rows can be text labels while columns are numeric ranges, or vice versa. When TableRowSource is 1, row matching uses the first Data Table column instead of the row-header labels. In that mode, the first column is treated as the row source and is not used as a data value column for lookup. The user is responsible for making sure the first column contains values with the correct type and format for the intended row matching.
Keywords: lookup, table, two-dimensional, validate, check, range, match
Examples: `lookupdatatablecheck 'RateTable' TERM LTV 0`; `not lookupdatatablecheck 'PricingGrid' COUPON BALANCE 0`; `lookupdatatablecheck 'PricingGrid' (round FICO) (.01 round LTV) 0`

### low (Summary, Statistical)
Syntax: `low Field (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to evaluate lowest value of. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Smallest value in the Numeric field.
Summary: Return the lowest, minimum, or smallest value in a field or expression.
Notes: Low returns the smallest value from a single field. Use the across operator to change the behavior to work across fields. <h5>Example: low across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>
Keywords: range, rangenz, high, lownz
Examples: `low (2 3 5 1 2)` => `1`; `low (2 3 5 1 2)(1 1 0 0 1)` => `2`; `low RATE`

### lowercase (Text)
Syntax: `lowercase TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Lower case field
Summary: Convert all uppercase characters in a text field to lowercase.
Keywords: lower, case, text, convert, LOWER
Examples: `lowercase NAME`; `lowercase 'Steve Smith'` => `'steve smith'`

### lownz (Summary, Statistical)
Syntax: `lownz NumField (SelectionStatement)`
Right args: NumField (Numeric; Field) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Smallest value of a Numeric field that is greater than zero.
Summary: Smallest value of a field or expression that is greater than zero.
Notes: Result will be zero if all values are zero or less than zero. Use the across operator to get the smallest non-zero value across multiple columns. <h5>Example: lownz across AVM_APPVAL ORIGAPPVAL SALEPRICE</h5>
Keywords: range, rangenz, low, high
Examples: `lownz (2 3 0 5 1 2)` => `1`; `lownz RATE`; `lownz INDEX plus MARGIN`

### lt (Relational)
Syntax: `NumField1 lt NumField2`
Left args: NumField1 (Numeric; Field/Constant): Any Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Any Numeric Field
Returns: Boolean - 1 if true, 0 if false
Summary: Test whether left argument is less than the right argument.
Keywords: less, smaller, fewer, lower, compare, comparison
Examples: `RATE lt 8.5`; `RATE lt ORIGRATE`

### makebusinessdaybond (Date)
Syntax: `{NextOrPrev} makebusinessdaybond Date`
Left args: NextOrPrev (Boolean; Field/Constant; optional): 1=next business day (default), 0=previous business day
Right args: Date (Date; Field/Constant)
Returns: Date - US Bond Market business day.
Summary: Return the current or first US Bond Market business day.
Notes: Return the current or first US Bond Market business day. Optional left argument specifies if the next (default) or previous business day should be returned. If the date is already a business day, there is no change in the result.
Keywords: date, holiday, business
Examples: `makebusinessdaybond 20211225` => `20211227 (Monday)`; `0 makebusinessdaybond 20211225` => `20211223 (Thursday, since Friday is Observed Holiday)`; `1 makebusinessdaybond 20210601` => `20210601`

### makebusinessdayfederal (Date)
Syntax: `{NextOrPrev} makebusinessdayfederal Date`
Left args: NextOrPrev (Boolean; Field/Constant; optional): 1=next business day (default), 0=previous business day
Right args: Date (Date; Field/Constant)
Returns: Date - US Federal business day.
Summary: Return the current or first US federal business day.
Notes: Return the current or first US federal business day. Optional left argument specifies if the next (default) or previous business day should be returned. If the current date is already a business day, nothing changes.
Keywords: date, holiday, business
Examples: `makebusinessdayfederal 20211225` => `20211227 (Monday)`; `0 makebusinessdayfederal 20211225` => `20211223 (Thursday, since Friday is observed holiday)`; `makebusinessdayfederal 20210601` => `20210601`

### makechar (Miscellaneous)
Syntax: `('FmtStr') makechar NumField`
Left args: FmtStr (Text; Constant; optional): Format String
Right args: NumField (Numeric; Field/Constant): Data
Returns: Text - Formatted data
Summary: Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.
Keywords: convert, text, string, character, format
Examples: `makechar LOANID`; `'I10' makechar LOANID`

### makedate (Date)
Syntax: `(DateFormat) makedate Field`
Left args: DateFormat (Date; Constant; optional): Any permutation of '[YY]YY' 'MM' '[DD]' with or with out delimiters.
Right args: Field (Text; Field/Constant)
Returns: Date
Summary: Convert a text or numeric field to a date field using a specified date format. Any character except '1234567890' may be used as a delimiter. If a date format is not specified, CAS will make an intelligent guess.
Notes: Converting from 'serial' requires the input to be numeric Integers.
Keywords: date, convert, parse, DATEVALUE, format
Examples: `makedate FIELD` => `Let CAS figure out the format`; `'serial' makedate FIELD` => `Excel date serial numbers`; `'serial' makedate floor makenum FIELD` => `Excel date serial numbers`

### makenum (Miscellaneous)
Syntax: `(EuropeanFlag) makenum TextField`
Left args: EuropeanFlag (Boolean; Field/Constant; optional, default 0): European Format Flag 1=European, 0=US
Right args: TextField (Text; Field/Constant): Input Field
Returns: Numeric
Summary: Convert a field from text to numeric, ignoring various symbols such as $ and %. If the field is already numeric, leave it alone. If the field contains erroneous data, make it 0. The makenum function will always default to US currency. For European currency, set the optional left argument to 1.
Keywords: convert, numeric, number, parse, VALUE
Examples: `makenum LOANID`; `makenum '20'` => `20`; `makenum '7.59%'` => `7.59`

### maketext (Miscellaneous)
Syntax: `('FmtStr') maketext NumField`
Left args: FmtStr (Text; Constant; optional): Format String
Right args: NumField (Numeric; Field/Constant): Data
Returns: Text - Formatted data
Summary: Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.
Keywords: convert, text, string, format, TEXT
Examples: `maketext LOANID`; `'I10' maketext LOANID`

### makeunique (Miscellaneous)
Syntax: `makeunique TextField`
Right args: TextField (Text; Field)
Returns: Text - Text field with unique values.
Summary: Make values in a field unique by appending 1, 2,3 ...etc.
Keywords: unique, distinct
Examples: `makeunique LOANID`

### makezip (Miscellaneous)
Syntax: `makezip ZipField`
Right args: ZipField (Text/Numeric; Field/Constant; optional): Unformatted zip field.
Returns: Text - ZipField
Summary: Convert a text or numeric field to a well-formatted 5 character ZIP code, adding leading zeros where necessary.
Keywords: ZIP, code, format, postal, pad
Examples: `makezip 5501` => `'05501'`; `makezip ZIPCODE`

### map (Text)
Syntax: `TextField map MapValue [ToValues [Delimiter]]`
Left args: TextField (Text; Field/Constant): Data
Right args: MapValue (Text; Constant): Mapping specification - single argument form: 'from/to;from/to' OR two/three argument form: from list, to list, optional delimiter | ToValues (Text; Constant; optional): To values list (when using two or three argument form) | Delimiter (Text; Constant; optional, default ,): Delimiter character (single character, optional, defaults to comma). Only used when separate from and to lists are provided.
Returns: Text - Remapped field
Summary: Map field values to new values using one of three syntax forms.
Notes: Map field values to new values using mapping rules Three syntax forms available: 1. Single argument: 'from(,from)/to(;from(,from)/to)' - Original form using / and ; delimiters 2. Two arguments: 'from,from,...' 'to,to,...' - Separate from/to lists with comma delimiter 3. Three arguments: 'from|from|...' 'to|to|...' '|' - Custom delimiter (single character)
Keywords: translate, convert, substitute, recode, switch, remap, replace, code, field codes, fieldcode
Examples: `OWNOCC map '1/P;2/S;3/S'`; `PROPTYPE map 'SF,SFD,SFA/A;C,CLR,CHR/B;PUD/C'`; `STATE map 'AL,AK,AZ' 'Alabama,Alaska,Arizona'`

### mapcount (Text)
Syntax: `mapcount TextField CountChar`
Right args: TextField (Text; Field/Constant) | CountChar (Text; Field/Constant)
Returns: Numeric - Number of character maps
Summary: Count character maps within a string. A 'map' is a consecutive string of the same character. For example, the string '011122210011' contains three '1' maps and one '2' map.
Keywords: count, consecutive, runs, pattern
Examples: `mapcount '01112221011' '1'` => `3`; `mapcount '01112221011' '2'` => `1`; `mapcount PAYHIST '1'`

### max (Arithmetic)
Syntax: `NumField1 max NumField2`
Left args: NumField1 (Numeric; Field/Constant)
Right args: NumField2 (Numeric; Field/Constant)
Returns: Numeric - Greater of two values
Summary: Choose the greater of two values.
Notes: Choose the larger of two numeric values. Both left and right arguments are required.
Keywords: high
Examples: `FLOOR max RATE plus MARGIN`; `5.25 max 5.375` => `5.375`

### maxfield (Summary, Statistical)
Syntax: `maxfield Field (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to evaluate highest value of. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Largest value in the field.
Summary: Alias for high. Return the largest value in a field or expression.
Notes: Returns the largest value from a single field. Use the across operator to change the behavior to work across fields. Function is an alias for high.
Keywords: high, max, maximum, field, largest
Examples: `maxfield RATE`; `maxfield RATE (RATETYPE in 'A')`

### mdiff (Date)
Syntax: `Date2 mdiff Date1`
Left args: Date2 (Date; Field/Constant): Ending Date
Right args: Date1 (Date; Field/Constant): Starting Date
Returns: Numeric - Months difference between the dates (Days are ignored)
Summary: Months difference between two dates, ignoring days.
Notes: If you try to tie out Excel's DATEDIF function to CAS's mdiff funtion, you won't always tie out. This is especially true if you work with non first-of-month dates. DATEDIF in Excel looks at the days value to calculate months difference, whereas mdiff in CAS only looks at the Months value. To tie out to Excel's DATEDIFF function, use the following expression in CAS, where DATE1 is the later date and DATE2 is the earlier date: if ((day DATE1) lt (day DATE2))(0 max (DATE1 mdiff DATE2) minus 1)(0 max DATE1 mdiff DATE2)
Keywords: DATEDIF
Examples: `1 plus MTDATE mdiff FPDATE`

### median (Summary, Statistical)
Syntax: `median NumField (Weight|SelectionStatement)`
Right args: NumField (Numeric; Field) | SelectionStatement (Boolean; Field/Constant; optional) | Weight (Numeric; Field; optional)
Returns: Numeric - Median or middle value
Summary: The middle value when the number of records is odd; the mean of the two middle values when the number of records is even.
Keywords: middle, statistical, central, MEDIAN, percentile
Examples: `median APPVAL`; `median APPVAL (STATE in 'VA')`; `median 31 36 53 53 67` => `53`

### mersmin (Miscellaneous)
Syntax: `'OriganizationId' mersmin LoanID`
Left args: OriganizationId (Text; Constant): 7-digit MERS Organization Identification Number (include dashes if followed by -)
Right args: LoanID (Text; Field/Constant): LoanID
Returns: Text - 18-digit Mortgage Identification Number including check digit
Summary: Create a MERS System Mortgage Identification Number (MIN) as described in the MERS Procedures Manual - Release 11.0 - 5/23/05.
Keywords: MERS, MIN, mortgage, identifier, generate
Examples: `'9494567-' mersmin '012456789'` => `'9494567-0123456789-8'`; `'9494567' mersmin 12456789` => `'949456701234567898'`

### middle (Miscellaneous)
Syntax: `middle NumField1 NumField2 NumField3`
Right args: NumField1 (Numeric; Field) | NumField2 (Numeric; Field) | NumField3 (Numeric; Field)
Returns: Numeric - Middle Value
Summary: Get the middle value of three fields.
Keywords: mid, center, median, between, choose
Examples: `middle TERM RTERM 0`; `middle FICO1 FICO2 FICO3`

### min (Arithmetic)
Syntax: `NumField1 min NumField2`
Left args: NumField1 (Numeric; Field/Constant): Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Numeric Field
Returns: Numeric - Lesser of two values
Summary: Choose the lesser of two values.
Notes: Choose the smaller of two numeric values. Both left and right arguments are required.
Keywords: low
Examples: `ORIGBAL min CURBAL`; `5.25 min 5.375` => `5.25`

### minfield (Summary, Statistical)
Syntax: `minfield Field (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to evaluate lowest value of. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Smallest value in the field.
Summary: Alias for low. Return the smallest value in a field or expression.
Notes: Returns the smallest value from a single field. Use the across operator to change the behavior to work across fields. Function is an alias for low.
Keywords: low, min, minimum, field
Examples: `minfield RATE`; `minfield RATE (RATETYPE in 'A')`

### minus (Arithmetic)
Syntax: `NumField1 minus NumField2`
Left args: NumField1 (Numeric; Field/Constant): Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Numeric Field
Returns: Numeric - NumField1-NumField2
Summary: Subtract one value from another.
Keywords: subtract, difference, math, arithmetic
Examples: `2 minus 2`

### mminus (Date)
Syntax: `Date1 mminus Term`
Left args: Date1 (Date; Field/Constant): Original Date
Right args: Term (Numeric; Field/Constant): Number of months
Returns: Date - Date n months before original date
Summary: Subtract months from a date. If DATE1 = 0, the result is 0.
Keywords: date, subtract, months, difference, EDATE
Examples: `MTDATE mminus ORIGTERM`; `MTDATE mminus 60`

### mod (Arithmetic)
Syntax: `NumField1 mod NumField2`
Left args: NumField1 (Numeric; Field/Constant): Divisor
Right args: NumField2 (Numeric; Field/Constant): Dividend
Returns: Numeric - Remainder
Summary: Return the remainder when the right argument is divided by the left argument.
Notes: The mod function returns the remainder when the right argument is divided by the left argument. This function replaces the residue function.
Keywords: modulo, remainder, MOD, divide, residue, math
Examples: `3 mod 11` => `2`; `5 mod 23` => `3`

### mode (Summary, Statistical)
Syntax: `mode AnyField (Weight) (SelectionStatement)`
Right args: AnyField (Numeric/Date/Boolean/Text; Field) | Weight (Numeric; Field; optional) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Value
Summary: Return the most frequently occurring value (statistic). If more than one, choose the value which occurs first.
Keywords: most, frequent, common, MODE, statistical
Examples: `mode STATE`; `mode ORIGTERM`; `mode STATE CURBAL`

### month (Date)
Syntax: `month DateField`
Right args: DateField (Date; Field/Constant)
Returns: Numeric - Numeric Field Integer; Range 1-12
Summary: Return the month from a date.
Keywords: date, extract, MONTH, calendar
Examples: `month ORIGDATE` => `3`

### monthname (Date)
Syntax: `monthname Date`
Right args: Date (Date; Field/Constant)
Returns: Text - Month name
Summary: Return the month name.
Notes: Return month name for a date. Invalid dates return blank.
Keywords: Date
Examples: `monthname 20210601` => `June`; `monthname Date`

### mplus (Date)
Syntax: `Date1 mplus Term`
Left args: Date1 (Date; Field/Constant): Original Date
Right args: Term (Numeric; Field/Constant): Number of months
Returns: Date - Date n months from the original date.
Summary: Add a specified number of months to a date. If Date1 is not a legal date, the result is 0.
Keywords: date, add, months, increment, EDATE
Examples: `ORIDATE mplus ORIGTERM`; `MTDATE mplus 60`

### mtd (Date)
Syntax: `mtd IntField`
Right args: IntField (Numeric; Field/Constant)
Returns: Date
Summary: Convert months since time 0 to a date.
Keywords: date, convert, months, serial, number
Examples: `mtd MONTHS`; `mtd 24015` => `20010301`

### ne (Relational)
Syntax: `LeftInputs ne RightInput`
Left args: LeftInput (Text/Numeric; Field/Constant)
Right args: RightInput (Text/Numeric; Field/Constant)
Returns: Boolean
Summary: Flag unequal values.
Keywords: eq, in
Examples: `2 ne 1 2 3` => `1 0 1`; `RATE ne ORIGRATE`; `ORIGTERM ne 180`

### next (Sequential)
Syntax: `(ItemNumber) next TimeSeries (Order) (Group|SelectionStatement)`
Left args: ItemNumber (Numeric; Field/Constant; optional, default 1): Step
Right args: TimeSeries (Numeric; Field): Time series | Order (Date; Field; optional): Sort Field | Group (Text; Field; optional): Grouping | SelectionStatement (Boolean; Field/Constant; optional): Selection
Returns: Numeric - Input field shifted by n.
Summary: Get the next (nth) ordered item. If ordering is not specified, get from the next physical record. If last item in group, result is 0 or blank.
Keywords: lag, lead
Examples: `next LOANBAL DATE LOANID`; `2 next LOANBAL DATE LOANID (PROPTYPE in 'SF')`

### nnz (Arithmetic)
Syntax: `(ItemNumber) nnz NumField1 NumField2 (NumFieldN)`
Left args: ItemNumber (Numeric; Constant): n - Get nth non-zero item; -n - Get nth non-zero item from the end; 0 - Get number of non-zero items;
Right args: NumField1 (Numeric; Field/Constant): Data | NumField2 (Numeric; Field/Constant): Data | NumFieldN (Numeric; Field/Constant; optional): Data
Returns: Numeric - See the description of the left argument.
Summary: Get the nth non-zero item.
Keywords: nth, non-zero, select, index, pick, choose
Examples: `1 nnz VALUE1 VALUE2 VALUE3 VALUE4` => `¯2 nnz VALUE1:6`

### normdist (Statistical)
Syntax: `(CumulativeFlag) (Mean) (StdDev) normdist NumField`
Left args: CumulativeFlag (Boolean; Constant; optional, default 1): Cumulative is a logical value | Mean (Numeric; Field/Constant; optional, default mean): NC Arithmetic mean of the distribution | StdDev (Numeric; Field/Constant; optional, default sdev)
Right args: NumField (Numeric; Field): Data
Returns: Numeric - Probability that a normal random variable is less than the right argument.
Summary: Return the normal cumulative distribution for the specified mean and standard deviation. If mean and/or standard deviation are not specified, calculates the sample mean and standard deviation from the data.
Keywords: normal, distribution, NORM.DIST, cumulative, probability, statistical
Examples: `normdist FIELD`; `0 10 3 normdist 12` => `0.1064826685`; `1 10 3 normdist 12` => `0.7475075909`

### norminv (Statistical)
Syntax: `norminv NumField`
Right args: NumField (Numeric; Field/Constant)
Returns: Numeric - Z-Score
Summary: Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: normal, distribution, inverse, NORM.INV, probability, statistical
Examples: `normsinv .975` => `1.95996`

### normsdist (Statistical)
Syntax: `normsdist NumField`
Right args: NumField (Numeric; Field)
Returns: Numeric - Probability that a standard normal random variable is less than the right argument.
Summary: Return the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: standard, normal, distribution, NORM.S.DIST, probability, statistical
Examples: `normsdist 1.96` => `0.975`

### normsinv (Statistical)
Syntax: `normsinv NumField`
Right args: NumField (Numeric; Field)
Returns: Numeric - Z-Score
Summary: Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: standard, normal, distribution, inverse, NORM.S.INV, statistical
Examples: `normsinv .975` => `1.95996`

### not (Relational)
Syntax: `not SelectionStatement`
Right args: SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Boolean - 1 if SelExpr=0; 0 if SelExpr=1.
Summary: Reverse the values of a selection statement.
Keywords: boolean, logical, negate, inverse, reverse, opposite
Examples: `not STATE in 'NY,NJ,CT'`

### notlistin (Relational)
Syntax: `TextField1 notlistin TextField2`
Left args: TextField1 (Text; Field/Constant): Search item
Right args: TextField2 (Text; Field/Constant): Contains multiple items delimited by commas
Returns: Boolean - 1 if no item in the field is in the list; 0 otherwise.
Summary: Return items in the field that are not in the specified list.
Keywords: contains, search, exclude, not in, filter
Examples: `FIELD notlistin 'A,B'` => `Equivalent expression`; `not FIELD listin 'A,B'`

### nper (Financial)
Syntax: `(DateOrDayCount) nper IntRate PandI OrigBal (Balloon) (Type)`
Left args: DateOrDayCount (Date/Numeric; Field/Constant; optional): Start Date
Right args: DayCount (Numeric; Field/Constant; optional): [30/360∣ACT/360∣ACT/ACT] | IntRate (Numeric; Field/Constant): Interest rate as a percentage | PandI (Numeric; Field/Constant): Monthly Payment | OrigBal (Numeric; Field/Constant): Original Balance | Balloon (Numeric; Field/Constant; optional, default 0): Balloon Balance | Type (Boolean; Field/Constant; optional, default 0): 1=Advance, 0=Arrears
Returns: Numeric - Number of monthly periods (remaining term).
Summary: Return the number of periods for an investment based on periodic constant payments and a constant interest rate.
Keywords: periods, NPER, payment, loan, investment
Examples: `nper 9.5 841 100000` => `359.6466596`; `nper 9.5 841 100000 50000 1` => `264.8024985`

### npv (Financial)
Syntax: `Rate npv CashFlow1 CashFlow2 CashFlowN)`
Left args: Rate (Numeric; Field/Constant): Annual Interest Rate
Right args: CashFlow1 (Numeric; Field/Constant; optional): Cash Flow in Month 1 | CashFlow2 (Numeric; Field/Constant; optional): Cash Flow in Month 2 | CashFlowN (Numeric; Field/Constant): CashFlow_m:CashFlow_n; ,n representing months m to n, m
Returns: Numeric - Net present value of cash flows.
Summary: Compute the present value for varying monthly cash flows.
Keywords: net, present, value, NPV, cashflow
Examples: `6.25 npv 150 90 100 200` => `532.6332342`; `RATE npv PRIN1 PRIN2 PRIN3 PRIN4 PRIN5`; `RATE npv PRIN1:5`

### nra (Financial)
Syntax: `(Adjustment) nra RateAdjDate AsOfDate Freq`
Left args: Adjustment (Boolean; Field/Constant; optional, default 0): 0=Result is same day as the rate adjustment date;,1 =Force result to first of following month
Right args: RateAdjDate (Date; Field/Constant): Rate Adjustment Date | AsOfDate (Date; Field/Constant) | Freq (Numeric; Field/Constant): Frequency in months
Returns: Date - Next rate adjustment date.
Summary: Compute the next rate adjustment date given any rate adjustment date as a reference point, an 'As Of Date', and a rate adjustment period.
Notes: NOTE: If the left argument is 1 and the anchor date (FRADATE) is not on the first, it is automatically set to the first of the FOLLOWING month. Therefore, all results will be on the first of the month, and any days in the PTDATE date are irrelevant.
Keywords: next, rate, adjustment, ARM, mortgage
Examples: `nra FRADATE PTDATE RFREQ`; `nra NRADATE PTDATE FREQ`; `nra 19970101 19970401 6` => `19970701`

### number (Sequential)
Syntax: `number`
Returns: Numeric - Sequential position of record
Summary: Number the records from 1 to N.
Keywords: sequential, row, number, index, counter
Examples: `number`

### numrecs (Miscellaneous)
Syntax: `numrecs`
Returns: Numeric - Number of records in the current file.
Summary: Return the total number of records in the database.
Keywords: count, records, total, rows
Examples: `numrecs`

### numtotext (Text)
Syntax: `(Precision) numtotext NumField`
Left args: Precision (Numeric; Constant; optional, default 17): Number of significant digits (1-17)
Right args: NumField (Numeric; Field/Constant): Numeric data to convert
Returns: Text - Text representation of the Numeric Field
Summary: Convert a Numeric Field to a Text Field with full precision
Notes: Converts a Numeric Field to a Text Field using maximum precision, preserving as many significant digits as possible from the stored value. By default, up to 17 significant digits are preserved. An optional left value specifies a different precision between 1 and 17. If the Field is already Text, it is returned unchanged. Decimal places are only included when the stored value has them. Whole numbers like 100 will not include a decimal point. Numbers are stored internally with about 15 to 17 significant digits of precision. If the requested precision exceeds the internal precision, low order digits are replaced by an underscore (_). Very low precision values may produce scientific notation for large numbers. For example, a precision of 1 may display 30 as 3E1. To format numbers for display purposes, such as a fixed number of decimal places, commas, or currency, use fmt or makechar with a format string instead.
Keywords: convert, text, string, numeric, precision, format
Examples: `numtotext RATE`; `15 numtotext RATE`; `10 numtotext BALANCE`

### nzmin (Arithmetic)
Syntax: `NumField1 min NumField2`
Left args: NumField1 (Numeric; Field/Constant): Numeric Field
Right args: NumField2 (Numeric; Field/Constant): Numeric Field
Returns: Numeric - Smaller of the non-zero values.
Summary: Choose the smaller value, ignoring zeros.
Keywords: minimum, non-zero, ignore, zero
Examples: `PRPRICE nzmin PROPVAL`; `5 nzmin 4` => `4`; `0 nzmin 3` => `3`

### nzwa (Summary)
Syntax: `nzwa Field WeightField (SelectionStatement)`
Right args: Field (Numeric; Field): Numeric field to be averaged. | WeightField (Numeric; Field): Numeric weight field. | SelectionStatement (Boolean; Field; optional): Expression to select records that will be applied to the calculation.
Returns: Numeric - Non-zero weighted average.
Summary: Compute the weighted average of a field or expression, excluding zeros.
Notes: A weighted average without a weight returns an average.
Keywords: wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
Examples: `nzwa RATE CURBAL` => `Equivalent expression`; `nzwa ORIGRATE ORIGBAL`; `nzwa (SPREAD plus INDEX) CURBAL`

### nzwadate (Summary)
Syntax: `nzwa DateField (Weight) (SelectionStatement)`
Right args: DateField (Date; Field): Result is same day as the rate adjustment date | Weight (Numeric; Field; optional, default 1): Result is same day as the rate adjustment date | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Date - Average Date
Summary: Calculate an 'average' date excluding zero.
Keywords: wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
Examples: `nzwadate MATDATE CURBAL`; `nzwadate (ORIGDATE mplus 360) CURBAL`; `nzwadate NRADATE CURBAL (RATETYPE in 'A')`

### occurrences (Miscellaneous)
Syntax: `occurrences InputField`
Right args: InputField (Numeric/Text/Boolean/Date; Field)
Returns: Numeric - Number of times each item occurs in the database
Summary: Number of times a particular item occurs in a field
Keywords: count, frequency, times, appears
Examples: `occurrences '10001'` => `5`; `(occurrences LOANID) ge 5`

### okdate (Date)
Syntax: `okdate DateField`
Right args: DateField (Date; Field/Constant)
Returns: Boolean - 1 = Date valid; 0 = Date not valid
Summary: Check for a valid date. Must be between 1900/01/01 and 2099/12/31
Keywords: date, validate, valid, check
Examples: `okdate 20010315` => `1`; `okdate 0` => `0`; `okdate ORIGDATE`

### okphone (Miscellaneous)
Syntax: `okphone TextField`
Right args: TextField (Text; Field/Constant)
Returns: Boolean - 1=Valid; 0=Not valid
Summary: Test for valid phone numbers. The phone number field should be 12 characters wide in the form of: 570-963-2036. The delimiter (-) can be any character.
Keywords: phone, telephone
Examples: `okphone PHONENUMBER`; `okphone '570-963-2036'` => `1`; `okphone '777-963-2036'` => `0`

### okstate (Miscellaneous)
Syntax: `okstate StateField`
Right args: StateField (Text; Field/Constant): State field
Returns: Boolean - 1=State abbr valid 0=State abbr not valid
Summary: Check for valid 2-character postal codes.
Keywords: state, validate, postal, code
Examples: `okstate 'PA'` => `1`; `okstate 'XY'` => `0`; `okstate STATE`

### or (Logical)
Syntax: `BoolExpr1 or BoolExpr2`
Left args: BoolExpr1 (Boolean; Field/Constant): Logical Statement
Right args: BoolExpr2 (Boolean; Field/Constant)
Returns: Boolean
Summary: The logical 'or' returns the Boolean value 1 if either or both arguments are true, and returns 0 otherwise.
Keywords: boolean, logical, either, union
Examples: `(RATE gt 7) or (ORIGRATE gt7)`

### partition (Sequential)
Syntax: `(PartitionCount) partition Weights`
Left args: PartitionCount (Numeric; Field/Constant; optional, default 2): Number of Partitions
Right args: Weights (Numeric; Field): Weights
Returns: Numeric - Groupings (1, 2, 3... n)
Summary: Partition a weighted list into approximately n equal parts
Keywords: split, group, weighted
Examples: `3 partition 65 34 38 21 33 1 91 78 39 72` => `3 2 1 3 1 2 1 2 2 3`

### payhistclean (Financial)
Syntax: `payhistclean PayString`
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Text - Result is a paystring forced to be valid.
Summary: Result is a paystring forced to be valid. A worst-case scenario is assumed.
Notes: Non-digit characters, including non-trailing blanks, are assumed to be 9. If two consecutive digits conflict, the larger is assumed to be correct, and the digits leading up to the larger digit are increased accordingly. It is often useful to replace specific characters with specific digits in the string before applying this function.
Keywords: payment history, payhist
Examples: `payhistclean'000012500000'` => `001234500000`; `payhistclean'001234500000'` => `001234500000`

### payhistmax (Financial)
Syntax: `payhistmax PayString`
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Numeric - Result is maximum single numeric digit.
Summary: Maximum numeric digit.
Notes: Right argument is mortgage payment history text field. Result is a paystring forced to be valid. Non-digit characters, including non-trailing blanks, are assumed to be 0
Keywords: payment history, payhist
Examples: `payhistmax '000012500700'` => `7`; `payhistmax '00 0125000000000X'` => `5`

### payhistpaymentmade (Financial)
Syntax: `payhistpaymentmade PayString`
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Text
Summary: Result is a corresponding string of 0's and 1's indicating if payment was made in that period or not. An invalid payment string yields an asterisk.
Keywords: payment history, payhist
Examples: `payhistpaymentmade '000000000000'` => `111111111111`; `payhistpaymentmade '001111230000'` => `110111001111`; `payhistpaymentmade '0011X1230000'` => `*`

### payhistpaymentsmade (Financial)
Syntax: `payhistpaymentsmade PayString`
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Text
Summary: Return a corresponding string indicating the number of payments made in each period. An invalid payment string yields an asterisk.
Keywords: payment history, payhist
Examples: `payhistpaymentsmade '000000000000'` => `111111111111`; `payhistpaymentsmade '001111230000'` => `110111001111`; `payhistpaymentsmade '0011X1230000'` => `*`

### payhisttimes30 (Financial)
Syntax: `(Count) payhisttimes30 PayString`
Left args: Count (Numeric; Constant; optional, default 10000): Number of digits from the right to analyze.
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Numeric
Summary: Result is the number of times 30 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes30 '00001220000000000'` => `3`; `payhisttimes30 '0000111000000000000'` => `0`

### payhisttimes60 (Financial)
Syntax: `(Count) payhisttimes60 PayString`
Left args: Count (Numeric; Constant; optional, default 10000): Number of digits from the right to analyze.
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Numeric
Summary: Result is the number of times 60 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes60 '00111123000000000'` => `2`; `payhisttimes60 '00111123000000000'` => `0`

### payhisttimes90 (Financial)
Syntax: `(Count) payhisttimes90 PayString`
Left args: Count (Numeric; Constant; optional, default 10000): Number of digits from the right to analyze.
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Numeric
Summary: Result is the number of times 90 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes60 '001111233300000000'` => `3`; `payhisttimes60 '001111233300000000'` => `0`

### payhistvalidate (Financial)
Syntax: `payhistvalidate PayString`
Right args: PayString (Text; Constant/Field): Payment history string
Returns: Numeric
Summary: Result is a boolean indicating if the string is a valid payment history string or not.
Notes: A valid payment history string consists entirely of the digits 0-9. When reading from left to right, the digits never increase by more than 1. In other words, digits may decrease by any amount, stay the same, or increase by one.
Keywords: payment history, payhist
Examples: `payhistvalidate '000012500000'` => `0`; `payhistvalidate '000012300000'` => `1`; `payhistvalidate '0X0012300000'` => `0`

### pct (Summary)
Syntax: `pct InputField (Numerator) (Denominator)`
Right args: InputField (Text/Numeric; Field) | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - 100 x Selected Records / Total Records
Summary: Calculate a percentage across a row when used in a report, not up and down the column.
Notes: The first selection statement modifies the numerator. The second, optional, statement modifies the denominator. For a percentage based on the number of records, use a character field. <h4>Example Column Statistics</h4>
Keywords: pct, percent, percentacross, percentbycount, percentdown
Examples: `pct CURBAL (PROPTYPE in 'SF,SFD,SFA')` => `Percentage of owner-occupied properties`; `pct CURBAL (OWNOCC in 'P,S')` => `Equivalent expression`; `100 times (total CURBAL (OWNOCC in 'P,S')) divide total CURBAL`

### percent (Group)
Syntax: `percent Value (Numerator) (Denominator)`
Right args: Value (Numeric/Text; Field) | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Percentage of total of the current group
Summary: Calculate the percentage of the total of the current group.
Notes: Use a text field or percentbycount when getting the percentage of buckets. When a numeric field is used, the actual values will be used to weight the result. The first optional selection criteria modifies the NUMERATOR. The second optional selection criteria modifies the DENOMINATOR. This is a 'column oriented' percentage, and as such, is additive. See the function 'pct' for a 'row oriented' percentage. <h4>Example Column Statistics</h4>
Keywords: pct, percentacross, percentdown, percent, percentbycount
Examples: `percent CURBAL`; `percent CURBAL (DELQ eq 1)`; `percent CURBAL (DELQ eq 1) (DELQ eq 1)`

### percentacross (Summary)
Syntax: `percentacross InputField (Numerator) (Denominator)`
Right args: InputField (Text/Numeric; Field) | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - 100 x Selected Records / Total Records
Summary: Calculate a percentage across a row when used in a report, not up and down the column.
Notes: The first selection statement modifies the numerator. The second, optional, statement modifies the denominator. For a percentage based on the number of records, use a character field. <h4>Example Column Statistics</h4>
Keywords: pct, percent, percentacross, percentbycount, percentdown
Examples: `percentacross CURBAL (PROPTYPE in 'SF,SFD,SFA')` => `Percentage of owner-occupied properties`; `percentacross CURBAL (OWNOCC in 'P,S')` => `Equivalent expression`; `100 times (total CURBAL (OWNOCC in 'P,S')) divide total CURBAL`

### percentbybalance (Group)
Syntax: `percentbybalance Field (Numerator) (Denominator)`
Right args: Field (Numeric; Field): Numeric field to be evaluated. | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Percentage of total of current group
Summary: Calculate the percentage of the total balance of a group.
Notes: Use percentbycount when getting the percentage of buckets. Numeric inputs use the actual values to weight the result. The first optional selection criteria modifies the NUMERATOR. The second optional selection criteria modifies the DENOMINATOR. This is a 'column oriented' percentage, and as such, is additive. See the function 'pct' for a 'row oriented' percentage. <h4>Example Column Statistics</h4>
Keywords: percentbybalance, pct, percentacross, percentdown, percent, percentbycount
Examples: `percentbybalance CURBAL`; `percentbybalance CURBAL (DELQ eq 1)`; `percentbybalance CURBAL (DELQ eq 1) (DELQ eq 1)`

### percentbycount (Group)
Syntax: `percentbycount Field (Numerator) (Denominator)`
Right args: Field (Text; Field): Text field to be evaluated. | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Percentage of total of the current group
Summary: Calculate the percentage of the total of the current group.
Notes: The first optional selection criteria modifies the NUMERATOR. The second optional selection criteria modifies the DENOMINATOR. This is a 'column oriented' percentage, and as such, is additive. See the function 'pct' for a 'row oriented' percentage. <h4>Example Column Statistics</h4>
Keywords: pct, percentacross, percentdown, percent
Examples: `percentbycount CURBAL`; `percentbycount CURBAL (DELQ eq 1)`; `percentbycount CURBAL (DELQ eq 1) (DELQ eq 1)`

### percentc (Group)
Syntax: `percentc (NumField∣TextField) (BoolExpr1) (BoolExpr2)`
Right args: NumField (Numeric; Field/Constant; optional) | TextField (Text; Field/Constant) | BoolExpr1 (Boolean; Field/Constant; optional) | BoolExpr2 (Boolean; Field/Constant; optional)
Returns: Numeric - Cumulative percentage through the current group.
Summary: Calculate the cumulative percentage of the total down a column of groups.
Notes: Each row adds the current group's percentage to those of all preceding groups in report order. A Numeric field uses the sum of its values. A Text field counts records. The first selection applies to the numerator and the second to the denominator. Use percent for each group's share alone or pct for a percentage across a row.
Keywords: percent, percentage, column, group, ratio
Examples: `percentc CURBAL`; `percentc CURBAL (DELQ eq 1)`; `percentc CURBAL (DELQ eq 1) (DELQ eq 1)`

### percentdown (Group)
Syntax: `percentdown Field (Numerator) (Denominator)`
Right args: Field (Numeric/Text; Field): Numeric field to be evaluated. | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Percentage of total of current group
Summary: Calculate the percentage of the total of the current group.
Notes: Use a text field or percentbycount when getting the percentage of buckets. When a numeric field is used, the actual values will be used to weight the result. The first optional selection criteria modifies the NUMERATOR. The second optional selection criteria modifies the DENOMINATOR This is a 'column oriented' percentage, and as such, is additive. See the function 'pct' for a 'row oriented' percentage. <h4>Example Column Statistics</h4>
Keywords: pct, percentacross, percentdown, percent, percentbycount
Examples: `percentdown CURBAL`; `percentdown CURBAL (DELQ eq 1)`; `percentdown CURBAL (DELQ eq 1) (DELQ eq 1)`

### phrasesearch (Text)
Syntax: `TextField phrasesearch SearchText`
Left args: TextField (Text; Field/Constant): Search field
Right args: SearchText (Text; Field/Constant): String to search for or comma separated list of strings.
Returns: Boolean - 1 = String found; 0 = String not found
Summary: Search for an occurrence of any of the phrases in the right argument. Case will be ignored.
Keywords: find, search, contains, match, phrase
Examples: `NAME phrasesearch 'Adam A,Gram Parsons'` => `Search NAME for the phrase 'Adam A' and 'Gram Parsons'`

### plus (Arithmetic)
Syntax: `NumField1 plus NumField2`
Left args: NumField1 (Numeric; Field/Constant)
Right args: NumField2 (Numeric; Field/Constant)
Returns: Numeric - Sum
Summary: Function adds two values.
Keywords: add, subtract
Examples: `2 plus 2`

### pmt (Financial)
Syntax: `(Date) (DayCount) pmt Rate Term (OrigBal) (Balloon) (Type)`
Left args: Date (Date; Field/Constant; optional): Pay-thru date | DayCount (Text; Field/Constant; optional, default 30/360): Range 'ACT/ACT','ACT/360','30/360'
Right args: Rate (Numeric; Field/Constant): Should be in percentage form | Term (Numeric; Field/Constant): Remaining term in months | OrigBal (Numeric; Field/Constant; optional, default 1): Original or Current Balance | Balloon (Numeric; Field/Constant; optional, default 0): Balloon Balance | Type (Boolean; Field/Constant; optional, default 0): 1=Arrears, 0=Advance
Returns: Numeric - Monthly payment
Summary: Compute principal and interest payment. Replaces pandi and pandi360.
Keywords: payment, PMT, principal, interest, loan
Examples: `pmt 9.5 360 100000` => `840.85`; `pmt 9.5 360 100000 50000` => `816.26`; `19991231 'ACT/360' pmt 9.5 360 100000`

### pmt1 (Financial)
Syntax: `(FreqOrDate( (DayCount) pmt Rate Term (OrigBal) (Balloon) (Type)`
Left args: FreqOrDate (Numeric/Date; Field/Constant; optional, default 12): Frequency | DayCount (Text; Field/Constant; optional, default 30/360): 'ACT/ACT','ACT/360','30/360'
Right args: Rate (Numeric; Field/Constant): Coupon Rate | Periods (Numeric; Field/Constant): Number of periods remaining | OrigBal (Numeric; Field/Constant; optional, default 1): Original or current balance | Balloon (Numeric; Field/Constant; optional, default 0): Balloon Balance | Type (Boolean; Field/Constant; optional, default 0): 1=Arrears, 0=Advance
Returns: Numeric - Monthly payment
Summary: Compute principal and interest payment. Replaces pandi and pandi360.
Keywords: payment, PMT, principal, interest, loan
Examples: `pmt 9.5 360 100000` => `840.85`; `pmt 9.5 360 100000 50000` => `816.26`; `19991231 'ACT/360' pmt 9.5 360 100000`

### power (Arithmetic)
Syntax: `(Base) power Exponent`
Left args: Base (Numeric; Field/Constant; optional, default e=2.71828): If exponent not an integer
Right args: Exponent (Numeric; Field/Constant): If Base=0, must be > 0, If Base <0 must be integer
Returns: Numeric - Base raised to the power
Summary: Raise a value to a power
Keywords: exponent, raise, POWER
Examples: `RATE power 2` => `Squaring function`; `BASE power 0.5` => `Squaring root function`; `(1 plus YIELD div 1200) power TERM` => `Discount factor`

### ppmt (Financial)
Syntax: `ppmt Rate Period Nper OrigBal (BalloonOrType)`
Right args: Rate (Numeric; Field/Constant) | Period (Numeric; Field/Constant) | Nper (Numeric; Field/Constant) | OrigBal (Numeric; Field/Constant) | BalloonOrType (Numeric/Boolean; Field/Constant; optional): Balloon or type
Returns: Numeric - Amount of principal paid
Summary: Compute principal payment for a particular period
Keywords: principal, payment, PPMT, loan, mortgage
Examples: `ppmt 9.5 180 360 100000` => `201.77`; `ppmt 9.5 180 360 100000 50000 1)` => `100.09`

### previous (Sequential)
Syntax: `(StepSize) previous InField (Order) (Group) (SelectStatement)`
Left args: StepSize (Numeric; Field/Constant; optional, default 1): Step Size
Right args: InField (Numeric; Field): Time series Field | Order (Date; Field; optional): Sort Field | Group (Text; Field; optional): Grouping Field | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Input field shifted by n
Summary: Get the previous (nth) ordered item. If ordering is not specified, get from the previous physical record. If first item in group, result is 0 or blank.
Keywords: lag, lead
Examples: `previous LOANBAL DATE LOANID`; `2 previous LOANBAL DATE LOANID (PROPTYPE in 'SF')`; `(ASOFDATE mdiff ORIGDATE)previous CURBAL DATE LOANID`

### prevworkday (Date)
Syntax: `prevworkday DateField`
Right args: DateField (Date; Field/Constant): Original Date
Returns: Date - Previous work day
Summary: Get the previous workday (excluding weekends and holidays).
Notes: The holidays used are: New Year's Day MLK Day Presidents' Day Good Friday Memorial Day 4th of July Labor Day Thanksgiving Christmas
Keywords: date, business, workday, previous, WORKDAY
Examples: `prevworkday 20050706` => `20050705`; `prevworkday 20050711` => `20050708`; `prevworkday 20050710` => `20050708`

### price (Financial)
Syntax: `price Cfy Cpr Rate Term`
Right args: Cfy (Numeric; Field/Constant): Cash Flow Yield | Cpr (Numeric; Field/Constant): Constant Prepayment Rate as annual percentage | Rate (Numeric; Field/Constant): Interest Rate as a percentage | Term (Numeric; Field/Constant): Remaining Term in months
Returns: Numeric - Price of loan (par=$100.00)
Summary: Price at loan level.
Keywords: bond, security, PRICE, yield, valuation
Examples: `price 8.25 6 9.5 360` => `107.8757204`

### propercase (Text)
Syntax: `propercase TextField`
Right args: TextField (Text; Field/Constant; optional)
Returns: Text - Upper case field
Summary: Convert to proper case. Capitalize all first letters following any non-alpha character.
Keywords: case, capitalize, text, convert, PROPER
Examples: `propercase NAME`; `propercase 'STEVE smith'` => `'Steve Smith'`

### ptile (Summary, Statistical)
Syntax: `ptile NumField nn (SelectionStatement∣Weight)`
Right args: NumField (Numeric; Field/Constant) | nn (Numeric; Field/Constant) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Weight (Numeric; Field/Constant)
Returns: Numeric - nth percentile of the field
Summary: Find the nth percentile of a set of data. The 25th percentile is the first quartile; the 50th percentile is the median; the 75th percentile is the third quartile.
Keywords: percentile, decile
Examples: `ptile CURBAL 50` => `Median`; `ptile CURBAL 25` => `1st quartile`; `ptile CURBAL 80` => `4th quartile`

### pv (Financial)
Syntax: `(Freq) pv Rate Term PandI (Balloon) (Type)`
Left args: Freq (Numeric; Field/Constant; optional, default 12): Frequency
Right args: Rate (Numeric; Field/Constant): Annual Interest Rate | Term (Numeric; Field/Constant): Total Number of Monthly Payments | PandI (Numeric; Field/Constant): Fixed Monthly payment | Balloon (Numeric; Field/Constant; optional, default 0): Future value or cash balance after last payment is made | Type (Boolean; Field/Constant; optional, default 0): 0=Arrears payment, 1=Advance payment
Returns: Numeric - Original Balance
Summary: Returns the present value of an investment; the total amount that a series of future payments is worth now.
Keywords: present, value, PV, investment, annuity
Examples: `pv 9.5 360 840.86` => `Standard 30 Year Mortgage Current Balance`; `pv 9.5 180 800 50000 1`

### ramp (Miscellaneous)
Syntax: `(Term) ramp Start (StepN|StepN|StepN) EndN`
Left args: Term (Numeric; Field/Constant; optional)
Right args: Start (Numeric; Constant): Starting Point | StepN (Numeric; Constant): Number of Steps to next end point | EndM (Numeric; Constant): End Point (and start for Next Ramp
Returns: Numeric - Length= Term or number of steps
Summary: Ramp from starting point to ending point.
Keywords: linear, interpolate, gradient, range, scale
Examples: `ramp .2 5 1` => `0.2 0.4 0.6 0.8 1`; `12 ramp .2 5 1 2 1 4 .1` => `0.2 0.4 0.6 0.8 1 1 1 1 0.7 0.4 0.1 0.1`

### randnum (Relational)
Syntax: `(Unique) randnum LowerBound UpperBound`
Left args: Unique (Boolean; Constant; optional, default 0): Result should be unique
Right args: LowerBound (Numeric; Constant; optional): Non-negative and > 0 | UpperBound (Numeric; Constant): Non-negative, non-zero, and > number of records if unique flag is 1.
Returns: Numeric - Positive Integer for each record
Summary: Generate random numbers.
Keywords: random, number, generate, rand
Examples: `randnum 1 100` => `Random numbers from 1 to 100`; `randnum 40 75` => `Random numbers from 40 to 75`; `1 randnum 1 (1 plus numrecs)` => `Unique random number for each record.`

### random (Relational)
Syntax: `random TargetValue (Weight) (SelectionStatement|Grouping)`
Right args: NumField (Numeric; Constant): Target value or percent | Weight (Numeric; Field; optional): Weighting Factor | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Grouping (Text; Field; optional): Match target in each group.
Returns: Boolean
Summary: Generate a random sample of records.
Keywords: sample, select, rand, pick
Examples: `random 5`; `random 1000000 CURBAL`; `random 5 (STATE in 'VA')`

### randpct (Relational)
Syntax: `randpct Proportion (Weight) (SelectionStatement∣Grouping)`
Right args: Proportion (Numeric; Constant): Proportion of records | Weight (Numeric; Field/Constant; optional): Proportion of records | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Grouping (Text; Field/Constant): Grouping Field
Returns: Boolean - Randomly Selected Records
Summary: Generate a random percentage of records.
Notes: Note: This user function should not be executed in CAS scripting objects.
Keywords: random, sample, percent, select
Examples: `randpct 10`; `randpct 10 CURBAL` => `Select 10% worth of all loans`; `Select 10% of Virginia records` => `randpct 10 (STATE in 'VA')`

### range (Summary)
Syntax: `(Decorator) range NumField (FmtString) (Selection)`
Left args: Decorator (Text; Constant; optional, default  to ): Separator decorator
Right args: NumField (Numeric; Field): Numeric field or calculated result to compute range for | FmtString (Text; Constant; optional, default M<->CI20): APL ⎕FMT format specification for number display. If 'M<...>' prefix is omitted, 'M<->' is automatically prepended. | Selection (Boolean; Field; optional, default 1 (all records)): Boolean selection vector to filter which records are included in the range calculation. Can be a boolean field or a boolean expression.
Returns: Text - Formatted summary result
Summary: Return the formatted low and high range for a numeric field, optionally filtered by a selection vector.
Notes: Returns a formatted string showing the minimum and maximum values of a numeric field, separated by a customizable decorator. When two arguments are provided, if the second is a boolean field it is treated as a selection vector; if it is text it is treated as a format string.
Keywords: rangenz, low, lownz, high
Examples: `range NUMFIELD 'P<$>CF16.2'` => `$5.00 to $400.00`; `range NUMFIELD 'M<(>N<)>CF16.2'` => `(5.00) to 400.00`; `' - ' range NUMFIELD` => `5 - 400`

### rangenz (Summary)
Syntax: `(Decorator) rangenz NumField (FmtString)`
Left args: Decorator (Text; Constant; optional, default  to ): Separator decorator
Right args: NumField (Numeric; Field): Data | FmtString (Text; Constant; optional, default CI20): Format string
Returns: Text - Formatted summary result
Summary: Returns the formatted low and high range for a numeric field. The low range will be the first value greater than zero.
Keywords: range, low, lownz, high
Examples: `rangenz NUMFIELD 'P<$>CF16.2'` => `-5.00 to 4.00`; `rangenz NUMFIELD 'M<(>N<)>CF16.2'` => `(5.00) to 4.00`; `rangenz NUMFIELD 'K2CF16.2'` => `Scale result by two digits: 100.00 - 400.00`

### rank (Sequential)
Syntax: `(OrderDirection) rank Field`
Left args: OrderDirection (Numeric; Constant; optional, default -1): -1 to sort up and 1 to sort down.
Right args: Start (Numeric; Field): Numbers to order
Returns: Numeric - Ordering in Field
Summary: Order numeric items.
Keywords: ranking, order, sort, position, RANK
Examples: `rank FICO`

### rate (Financial)
Syntax: `rate Term PandI OrigBal (Balloon (Type))`
Right args: Term (Numeric; Constant/Field): Number of months. | PandI (Numeric; Constant/Field): Payment and Interest. | OrigBal (Numeric; Constant/Field): Original Balance | Balloon (Numeric; Constant/Field; optional): MISSING_DESC | Type (Numeric; Constant/Field; optional): MISSING_DESC
Returns: Numeric - Annual Percentage Rate
Summary: Returns the interest rate per period of a loan or annuity for level cashflows (last payment may differ).
Keywords: interest, RATE, loan, payment, APR
Examples: `rate 360 841 100000` => `9.501998283`; `rate 180 650 100000 50000` => `5.6803679691976`; `rate 180 650 100000 50000 1` => `5.7253480794615`

### ratecon (Financial)
Syntax: `ratecon GivenYield GivenFrequency DesiredFrequency`
Right args: GivenYield (Numeric; Field): Input yield | GivenFrequency (Numeric; Constant): Yearly Frequency of input (0=continuous), Non-negative Integer | Desired Frequency (Numeric; Constant): Yearly Frequency of output (0=continuous), Non-negative Integer
Returns: Numeric - Output yield
Summary: Convert rate to bond equivalent yield, mortgage yield, or effective annual yield.
Notes: Note: All inputs and outputs are ANNUAL QUOTATIONS
Keywords: rate, convert, yield, bond, equivalent
Examples: `ratecon MORTYIELD 12 2`; `ratecon BEY 2 12`

### ratio (Summary)
Syntax: `ratio (NumField∣TextField) (Numerator) (Denominator)`
Right args: NumField (Numeric; Field; optional) | TextField (Text; Field; optional) | Numerator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation. | Denominator (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Ratio
Summary: Produces the ratio of two percentages, where the numerator is the percentage:
Keywords: percentage, percent, ratio, fraction, divide, proportion
Examples: `ratio CURBAL (RATETYPE in 'A') (DELQ gt 1)` => `Expression producing ratio of numerator and denominator percentages`; `pct CURBAL ((RATETYPE in 'A') and (DELQ gt 1)) (DELQ gt 1)` => `Numerator percentage`; `pct CURBAL (RATETYPE in 'A')` => `Denominator percentage`

### ratiototal (Group)
Syntax: `ratiototal NumField (SelectionStatement)`
Right args: NumField (Numeric; Field): Original Data | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Ratio
Summary: Ratio of row percentage to total percentage.
Keywords: percentage, percent, ratio, total, proportion
Examples: `ratiototal CURBAL (LTV>80)`

### rcc (Relational)
Syntax: `NumField rcc LowerBound UpperBound`
Left args: NumField (Numeric; Field/Constant)
Right args: LowerBound (Numeric; Constant/Field): Lower Bound (included in range) | UpperBound (Numeric; Constant/Field): Upper Bound (included in range)
Returns: Boolean - 1=inside the range, 0=outside the range
Summary: Determines if field values fall within a numeric range, including the lower and upper bounds.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: roc, rco, roo, include, between
Examples: `RATE rcc 5 6`; `(RATE ge 5) and (RATE le 6)`

### rco (Relational)
Syntax: `NumField rco LowerBound UpperBound`
Left args: NumField (Numeric; Field/Constant)
Right args: LowerBound (Numeric; Constant/Field): Lower Bound (included in range) | UpperBound (Numeric; Constant/Field): Upper Bound (not included in range)
Returns: Boolean - 1=inside the range, 0=outside the range
Summary: Determine if field values fall within a numeric range, excluding the upper bound.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: roo, rcc, include, between
Examples: `RATE rco 5 6`; `(RATE ge 5) and (RATE lt 6)`

### rec (Miscellaneous)
Syntax: `(LeftArg) ((GroupField rec SumFn)) RightArg`
Left args: LeftArg (Text/Boolean/Numeric/Date; Field/Constant; optional): Left argument to function | GroupField (Text; Field): Grouping Field
Right args: SumFn (Function; FunctionName): Any summary function | SumFn (Text/Boolean/Numeric/Date; Field/Constant): Right argument(s) to SumFn
Returns: Text/Boolean/Numeric/Date - Result of summary function for each group.
Summary: Applies a summary function to each record in the group.
Notes: For better performance with total, max, or min functions, use rectotal, recmax, or recmin. This produces a result for every record that is part of the grouping.
Keywords: record, apply, function, each, unique, key, group
Examples: `(ISSNAM rec mode) MOODID (PORT in 'D1')`

### recavg (Miscellaneous)
Syntax: `recavg NumField KeyField`
Right args: NumField (Numeric; Field) | KeyField (Numeric; Field)
Returns: Numeric - Average of all record values with same key
Summary: Average for unique values of a key field.
Notes: Note: This produces a result for EVERY record that is a function of the other records.
Keywords: record, average, unique, key, mean, group, aggregate
Examples: `recavg CURBAL LOANID` => `Average for each LOANID`

### recfntriv (Miscellaneous)
Syntax: `KeyField recfntriv TextField`
Left args: KeyField (Text; Field): Key
Right args: TextField (Text; Field)
Returns: Text - First non-blank value of all records with the same key
Summary: Combination of rec and fntriv. Get first non blank for all the records with the same key.
Notes: Note: This produces a result for EVERY record that is a function of the other records.
Keywords: first, non-blank, non-zero, record, unique
Examples: `LOANID recfntriv LOANPURP`

### recmax (Miscellaneous)
Syntax: `recmax NumField KeyField`
Right args: NumField (Numeric; Field) | KeyField (Numeric; Field)
Returns: Numeric - Maximum of all record values with same key
Summary: Get the maximum value for all records with the same key.
Keywords: low, high
Examples: `recmax MTDATE LOANID`

### recmin (Miscellaneous)
Syntax: `recmin NumField KeyField`
Right args: NumField (Numeric; Field) | KeyField (Text; Field)
Returns: Numeric - Minimum of all record values with same key
Summary: Get the minimum value for all records with the same key.
Keywords: low, high
Examples: `recmin MTDATE LOANID`

### recminnz (Miscellaneous)
Syntax: `recminnz NumField KeyField`
Right args: NumField (Numeric; Field) | KeyField (Text; Field)
Returns: Numeric - Minimum value greater than zero of all record values with same key
Summary: Get the minimum value greater than zero for all records with the same key.
Notes: Result will be zero if all values are zero or less than zero.
Keywords: low, high, recmin
Examples: `recminnz MTDATE LOANID`

### recnumber (Sequential)
Syntax: `(SortOption) recnumber KeyField`
Left args: SortOption (Numeric; Constant; optional, default 0): 0 for order of appearance, 1 to sort down (Z-A), 2 to sort up (A-Z), 3 for natural sort up (case-insensitive), 4 for natural sort down (case-insensitive), 5 for natural sort up (case-sensitive), 6 for natural sort down (case-sensitive)
Right args: KeyField (Text; Field): Text field to group by
Returns: Numeric - Group number for each unique key value
Summary: Assign group numbers to unique key values.
Notes: Assigns a sequential group number (1 to N) to each unique group in the key Field. All records with the same key value receive the same group number. Trailing spaces are automatically removed from all values before processing. This ensures consistent grouping when working with fixed-width data formats. By default, groups are numbered in the order they appear in the data. Use the left value to sort groups before numbering. Standard alphabetic sorting (options 1-2) is case-sensitive. Text values with different capitalization are treated as separate groups. Uppercase letters (A-Z) come before lowercase letters (a-z) in the sort order. Natural sorting (options 3-6) treats embedded numbers as numeric values, so 'Item1', 'Item2', 'Item10' sort in that order instead of 'Item1', 'Item10', 'Item2'. This matches how Windows Explorer and Excel sort files and data. Natural sort options 3-4 are case-insensitive and group 'Apple' and 'apple' together, which is most common for business use. Options 5-6 are case-sensitive and sort uppercase before lowercase.
Keywords: number, group, sequential, count, group number
Examples: `recnumber STATE` => `1, 1, 1, 2, 2, 3 (for CT, CT, CT, FL, FL, GA)`; `recnumber STATE` => `1, 2, 1 (for CT, ct, CT - two groups)`; `1 recnumber STATE` => `3, 3, 3, 2, 2, 1 (for CT, CT, CT, FL, FL, GA)`

### record (Miscellaneous)
Syntax: `record RecordNumber`
Right args: RecordNumber (Numeric; Field/Constant): Record Number
Returns: Boolean - 1=nth record, 0 otherwise
Summary: Select the nth Record
Keywords: select, nth, row, pick, index
Examples: `record 25`

### rectotal (Miscellaneous)
Syntax: `rectotal NumField KeyField`
Right args: NumField (Numeric; Field) | KeyField (Numeric; Field)
Returns: Numeric - Total of all record values with same key
Summary: Total a field for unique values of a key field.
Notes: This produces a result for EVERY record that is a function of the other records.
Keywords: record, total, sum, unique, key, group, aggregate
Examples: `rectotal CURBAL LOANID` => `Total balance for each LOANID`; `rectotal 1 LOANID` => `Number of records for each LOANID`

### regexindex (Text)
Syntax: `(Limit) regexindex TextField SearchPhrase`
Left args: Limit (Numeric; Constant; optional, default 1): 0 for all matches, a positive number for up to that many matches, or a negative number for just that match, such as (-2) for the second match.
Right args: TextField (Text; Field/Constant): Field being searched | SearchPhrase (Text; Constant)
Returns: Numeric/Text - For a limit of 1 or a negative limit, the starting position or 0 if not found. For 0 or a limit greater than 1, Text with positions separated by '|' by default, or blank if not found.
Summary: Locate the starting position(s) of one or more search matches.
Notes: Find where a regular expression matches the text. The first character is at position 1. By default, only the first match is returned. Use a limit of 0 to find all matches.
Keywords: regex, regular, position, find
Examples: `regexindex EMAIL '@'`; `regexindex TEXT '\d'`

### regexlength (Text)
Syntax: `Limit regexlength TextField SearchPhrase`
Left args: Limit (Numeric; Constant; optional, default 1): 0 = All, +N = number up to, -N =exact match
Right args: TextField (Text; Field/Constant): Field being searched | SearchPhrase (Text; Constant)
Returns: Numeric/Text - Length of matches in each row
Summary: Return the length of each search match in the row.
Notes: Get the length of text matching a regular expression pattern. The limit is defined by the optional left argument (default is 1 for first match only). Returns comma-delimited list of match lengths.
Keywords: regex, regular, length, match
Examples: `regexlength TEXT '\b\w+\b'`; `0 regexlength TEXT '\b\w+\b'`; `regexlength PAYHIST '0+$'`

### regexmatch (Text)
Syntax: `(Limit) regexmatch TextField SearchPhrase`
Left args: Limit (Numeric; Constant; optional, default 0): Integer
Right args: TextField (Text; Field/Constant): Field being searched | SearchPhrase (Text; Constant)
Returns: Numeric - 0=Not found (int column)
Summary: Return the number of matches for the row.
Notes: Count how many times a pattern matches in text. The limit is defined by the optional left argument (default is 0 for all matches). Returns number (count of matches).
Keywords: regex, regular, match, count
Examples: `regexmatch PAYHIST '[XYZ]'`; `regexmatch TEXT '\d'`; `regexmatch EMAIL '^\w+@\w+\.\w+$'`

### regexreplace (Text)
Syntax: `(Limit) regexreplace TextField SearchPhrase ReplaceWith (Parameter)`
Left args: Limit (Numeric; Constant; optional, default 0): 0 = All matches, +N = replace up to N matches
Right args: TextField (Text; Constant): Values | SearchString (Text; Field/Constant): Regular Expression | ReplaceString (Text; Field/Constant) | Parameter (Text; Constant; optional): Delimited name-value of parameters that change the PCRE engine behavior
Returns: Text - Text field with matches replaced
Summary: Replace search matches with replacement text. This function has special use cases that are enabled by changing the ResultRule parameter.
Notes: Replace text that matches a regular expression pattern. The limit is defined by the optional left argument (default is 0 for all matches). Returns text with pattern matches replaced.
Keywords: regex, regular, replace, substitute
Examples: `0 regexreplace '123XXXXXXXXRRRGGG' 'X+R' 'R'` => `123RRRGGG`; `regexreplace PHONE '[^0-9]' ''`; `regexreplace SSN '\d{3}-\d{2}-(\d{4})' '***-**-$1'`

### regexsearch (Text)
Syntax: `(Limit) regexsearch TextField SearchPhrase`
Left args: Limit (Numeric; Constant; optional, default 1): 0 = All matches, +N = first N matches, -N = specific match number
Right args: TextField (Text; Field/Constant): Field being searched | SearchPhrase (Text; Field/Constant)
Returns: Text - Delimited list of search matches
Summary: Return string(s) that match regular expression search criteria.
Notes: Extract text that matches a regular expression pattern. The limit is defined by the optional left argument (default is 1 for first match only). Returns comma-delimited list of matching text.
Keywords: regex, regular, search, find
Examples: `0 regexsearch NAME '((?<!\w)WI\w+)|RO|ST'`; `regexsearch PHONE '^\d{3}'`; `0 regexsearch TEXT '\w+@\w+\.\w+'`

### remainingcount (Group)
Syntax: `remainingcount NumField`
Right args: NumField (Numeric; Field): Summary Function
Returns: Numeric - Count
Summary: Record(s) remaining not including the current group.
Keywords: count, remaining, left
Examples: `remainingcount LOANID`

### remchar (Text)
Syntax: `(CharList) remchar TextField`
Left args: CharList (Text; Constant; optional): TC Characters to be removed
Right args: TextField (Text; Field/Constant): Raw data
Returns: Text - Field with characters removed
Summary: Remove blanks or specified characters from a field, squeezing text to the left.
Notes: Characters will be squeezed out of the text field but the field width will remain the same. Using deb is recommended to remove extra spaces.
Keywords: remove, delete, strip, character, clean
Examples: `'-/%' remchar FIELDNAME`; `'-' remchar '123-45-6789'` => `'123456789 '`; `deb ' ' remchar FIELD`

### removenonalphanumeric (Text)
Syntax: `removenonalphanumeric TextField (code) (replaceChar) (keepChars)`
Right args: TextField (Text; Field/Constant): Raw data | code (Numeric; Constant; optional, default 0): Code to specify whether to keep single quotes. | replaceChar (Text; Constant; optional, default ' '): Single character to replace with. | keepChars (Text; Constant; optional, default ''): Extra characters to keep from being replaced.
Returns: Text - Remove non-alphanumeric characters from a field, replacing them with spaces.
Summary: Remove non-alphanumeric characters from a text field, replacing them with spaces.
Examples: `removenonalphanumeric '123-45-6789'` => `'123456789 '`

### removesinglequotes (Text)
Syntax: `removesinglequotes TextField`
Right args: TextField (Text; Field/Constant): Text Data
Returns: Text - Text field with single quotes removed.
Summary: Remove single quotes from a text field.
Notes: Single quote characters will be squeezed out of the text field and trailing blanks will be trimmed to the widest field value.
Examples: `removesinglequotes ADDRESS`; `removesinglequotes 'O''Reilly'` => `'OReilly'`; `dtb '''' remchar FIELD`

### repeat (Text)
Syntax: `NumericField repeat TextField`
Left args: NumericField (Numeric; Field/Constant): Repeat count
Right args: TextField (Text; Field/Constant): Character or text to repeat
Returns: Text - Repeat value(s).
Summary: Repeat a character or string by a specified number of times.
Notes: Multicharacter strings are repeated with trailing blanks omitted.
Keywords: REPT
Examples: `3 repeat 'X'`; `COUNT_FIELD repeat 'X'`; `36 repeat CHAR_FIELD`

### replacechar (Text)
Syntax: `replacechar TextField 'String1' 'String2'`
Right args: TextField (Text; Field/Constant): Raw data | String1 (Text; Field/Constant): Characters to be replaced | String2 (Text; Field/Constant): Characters to replace them with
Returns: Text - Modified data
Summary: Replace characters in a text field.
Notes: NOTE: This is not a field mapping function. This is for replacing characters WITHIN a field's value. NOTE 2: This function operates on individual characters not strings.
Keywords: replace, substitute, change, character, SUBSTITUTE
Examples: `replacechar LOANID '/' '-'`; `replacechar PAYHIST '123' '0'`; `replacechar TEXTFIELD '12' 'AB'`

### replacestring (Text)
Syntax: `replacestring FieldName SearchForString ReplaceWith`
Right args: FieldName (Text; Field/Constant): Raw data | SearchForString (Text; Field/Constant): Characters to be replaced | ReplaceWith (Text; Field/Constant): Characters to replace them with
Returns: Text - Modified data
Summary: Find and replace a character string in a text field.
Notes: NOTE: Strings need not be the same length unless the replacement characters are a field.
Keywords: replace, substitute, find, change, text
Examples: `replacestring DELQ '111' '369'`; `replacestring DELQ '111' '23'`; `replacestring DELQ '999' '2345'`

### residue (Arithmetic)
Syntax: `NumField1 residue NumField2`
Left args: NumField1 (Numeric; Field/Constant): Divisor
Right args: NumField2 (Numeric; Field/Constant): Dividend
Returns: Numeric - Remainder
Summary: Return the remainder when the right argument is divided by the left argument.
Keywords: remainder, modulo, MOD, divide, math
Examples: `3 residue 11` => `2`

### rjust (Text)
Syntax: `rjust TextField`
Right args: TextField (Text; Field/Constant): Raw data
Returns: Text - Formatted data, width remains the same as input field
Summary: Move text to the rightmost position. Trailing blanks are moved to the beginning of the field.
Keywords: right, justify, align, pad
Examples: `rjust 'Steve '` => `' Steve'`

### roc (Relational)
Syntax: `NumField roc LowerBound UpperBound`
Left args: NumField (Numeric; Field/Constant)
Right args: LowerBound (Numeric; Constant/Field): Lower Bound (not included in range) | UpperBound (Numeric; Constant/Field): Upper Bound (included in range)
Returns: Boolean - 1=inside the range, 0=outside the range
Summary: Determine if a field value falls within a numeric range, excluding the lower bound.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: roc, rco, roo, include, between
Examples: `RATE roc 5 6`; `(RATE gt 5) and (RATE le 6)`

### rollbal (Financial)
Syntax: `rollbal CurBal Rate Pmt PayThruDate RollToDate (Code|DaysInMonth DaysInYear)`
Right args: CurBal (Numeric; Field/Constant): Current Balance | Rate (Numeric; Field/Constant): Interest rate | Pmt (Numeric; Field/Constant): Monthly payment | PayThruDate (Date; Field/Constant): Date for which current balance is applicable | RollToDate (Date; Field/Constant): Roll To Date | Code (Numeric; Field/Constant): 1=Actual/Actual 2=Actual/360 3=30/360 4=30/Actual | DaysInMonth (Numeric; Field/Constant): 30 or 0=actual | DaysInYear (Numeric; Field/Constant): 365 or 0=actual
Returns: Numeric - Remaining Balance
Summary: Roll balance forward or backward to a specified date. To round to the nearest penny on each iteration (useful for tying out with a servicer), use a left argument to specify the first roll-to dates for forward and backward rolling.
Keywords: roll, balance, forward, backward, mortgage
Examples: `rollbal 16500000 8.420 125936.42 20040701 20040801 2`

### roo (Relational)
Syntax: `NumField roo LowerBound UpperBound`
Left args: NumField (Numeric; Field/Constant)
Right args: LowerBound (Numeric; Constant/Field): Lower Bound (not included in range) | UpperBound (Numeric; Constant/Field): Upper Bound (not included in range)
Returns: Boolean - 1=inside the range, 0=outside the range
Summary: Determine if a field value falls within a numeric range, excluding both bounds.
Notes: Determine if a value falls within a range. The range functions differ in whether the lower and upper values are counted as inside the range.
Keywords: roc, rco, rcc, include, between
Examples: `RATE roo 5 6`; `(RATE gt 5) and (RATE lt 6)`

### root (Arithmetic)
Syntax: `(RootValue) root NumField`
Left args: RootValue (Numeric; Field/Constant; optional, default 2): Desired root of number.
Right args: NumField (Numeric; Field/Constant): Raw Data
Returns: Numeric
Summary: Find the root of a value.
Keywords: square, cube, radical, math
Examples: `root NUMFIELD`; `3 root NUMFIELD`; `root 2` => `1.414213562`

### rotate (Text)
Syntax: `(RotateCount) rotate TextField`
Left args: MoveCount (Numeric; Constant; optional): Record-by-record rotation factor, Rounding multiple 0=do not round; Numeric Constant Non-negative
Right args: TextField (Text; Field/Constant): Data
Returns: Text - Modified text field
Summary: Rotate or reverse the characters in a text field.
Keywords: reverse, flip, backwards, mirror
Examples: `rotate 'ABCDE'` => `'EDCBA'`; `1 rotate 'ABCDE'` => `'BCDEA'`; `(-2) rotate 'ABCDE'` => `'DEABC'`

### round (Arithmetic)
Syntax: `(Multiple) round NumField`
Left args: Multiple (Numeric; Field/Constant; optional, default 1): Rounding multiple 0=do not round
Right args: NumField (Numeric; Field/Constant): Any numeric field
Returns: Numeric - Rounded value.
Summary: Rounds Y to the nearest multiple of X.
Keywords: rounding, ROUND, MROUND, nearest, math
Examples: `round 5.2 6.5 7.8` => `5 7 8`; `.1 round .52 .65 .78` => `.5 .7 .8`; `.1 0 .1 round 7.79 7.25 7.14` => `7.8 7.25 7.1`

### rounddown (Arithmetic)
Syntax: `(Multiple) rounddown NumericField`
Left args: Multiple (Numeric; Field/Constant; optional, default 1): Factor to round down to (default is 1 for simple truncation).
Right args: NumericField (Numeric; Field)
Returns: Numeric - Rounded down numeric field.
Summary: Round down (truncate) a numeric field or round down to the nearest multiple of some factor.
Keywords: FLOOR.MATH
Examples: `rounddown 5.73` => `5`; `rounddown RATE`; `.01 rounddown RATE`

### roundup (Arithmetic)
Syntax: `(Multiple) roundup NumericField`
Left args: Multiple (Numeric; Field/Constant; optional, default 1): Factor to round up to (default is 1 for rounding to next integer).
Right args: NumericField (Numeric; Field)
Returns: Numeric - Rounded up numeric field.
Summary: Round up a number to the next highest integer or to the nearest multiple of some factor.
Keywords: CEILING.MATH
Examples: `roundup RATE`; `roundup 5.1 6` => `6`; `roundup 5.9 6`

### rsq (Summary)
Syntax: `Sample1 rsq Sample2`
Left args: Sample1 (Numeric; Field): Data Set
Right args: Sample2 (Numeric; Field)
Returns: Numeric
Summary: R-squared statistic between two fields.
Keywords: r-squared, correlation, regression, RSQ, statistical
Examples: `FICO rsq LTV`; `RATE rsq FICO`

### scale (Arithmetic)
Syntax: `MoveCount scale NumField`
Left args: MoveCount (Numeric; Field/Constant): Number of decimal places (+= move right, -= move left)
Right args: NumField (Numeric; Field/Constant): Raw Data
Returns: Numeric
Summary: Move the decimal in a numeric field.
Keywords: multiply, decimal, adjust, math
Examples: `2 scale PANDI`; `3 scale 8.175` => `8175`; `(-3) scale 8.175` => `.008175`

### sdev (Statistical, Summary)
Syntax: `sdev NumField (SelectionStatement)`
Right args: NumField (Numeric; Field) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Standard deviation
Summary: Sample standard deviation from the mean.
Keywords: standard, deviation, statistical, STDEV, variance
Examples: `sdev RATE`; `sdev ORIGBAL (PROPTYPE in 'SF')`

### sequence (Sequential)
Syntax: `sequence NumField`
Right args: NumField (Numeric; Field)
Returns: Numeric - Ordering in a field
Summary: Order numeric items.
Notes: The function does not take sorting into account. Data may need to be pre-sorted using the application's Rows->Sort menu option.
Keywords: order, sort, arrange, rank, sequential
Examples: `sequence STATE`; `sequence 0 times CURBAL`

### skew (Statistical, Summary)
Syntax: `skew NumField (SelectionStatement)`
Right args: NumField (Numeric; Field) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Standard deviation
Summary: Skewness of a sample distribution.
Keywords: skewness, statistical, distribution, SKEW
Examples: `skew RATE`; `skew ORIGBAL (PROPTYPE in 'SF')` => `.359543`; `skew 3 4 5 2 3 4 5 6 4 7` => `0.359543`

### sln (Financial)
Syntax: `sln Cost Salvage Life`
Left args: Cost (Numeric; Field/Constant): Initial Cost of the asset | Salvage (Numeric; Field/Constant): Value at the end of the depreciation
Right args: Life (Numeric; Field/Constant): Useful life of the asset
Returns: Numeric
Summary: Compute straight-line depreciation on an asset.
Keywords: depreciation, straight-line, SLN, asset
Examples: `sln 30000 7500 10` => `2250`

### smallest (Relational)
Syntax: `smallest RecCount NumField (Category) (SelectionStatement)`
Right args: RecCount (Numeric; Field/Constant): Number of records | NumField (Numeric; Field): Measurement Field | Category (Text; Field; optional): Grouping field | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Boolean - 1=selected, 0=not selected
Summary: Find the smallest records in each category.
Keywords: minimum, bottom, lowest, least
Examples: `smallest 10 CURBAL`; `smallest 5 CURBAL (CURBAL gt 0)`; `smallest 3 CURBAL STATE`

### ss (Text)
Syntax: `CharField ss SearchPhrase`
Left args: CharField (Text; Field/Constant): Text field to search within
Right args: SearchPhrase (Text; Field/Constant): One or more search strings (separated by commas). Matches if ANY string is found.
Returns: Boolean - 1=Search string found anywhere in field (case-insensitive partial match), 0=not found.
Summary: Search for partial text matches within a field. Case-insensitive.
Notes: Case-insensitive substring search that finds matches anywhere within text fields. Use commas to search for multiple strings ('DR,DOC,MD') and returns true if ANY string is found. For exact matching instead of substring matching, use 'in' or 'eq'.
Keywords: string, search, find, contains, locate, partial, substring, case insensitive, text, wildcard
Examples: `NAME ss 'PAUL'`; `LASTNAME ss 'DR,DOC,MD'`; `ADDRESS ss 'ROAD,STREET,AVE'`

### startingcount (Group)
Syntax: `startingcount NumField`
Right args: NumField (Numeric; Field)
Returns: Numeric
Summary: Records remaining, including the current group.
Keywords: count, starting, remaining, beginning
Examples: `startingcount LOANID`

### statetocode (Text)
Syntax: `statetocode State`
Right args: State (Text; Field/Constant): Full state name
Returns: Text - Two character state code.
Summary: Convert a full state name to a two-character state code.
Keywords: state, fips
Examples: `statetocode STATE`

### statetofips (Text)
Syntax: `statetofips State`
Right args: State (Text; Field/Constant): Two character state code
Returns: Text - State fips code.
Summary: Convert a two-character state code to a state FIPS code.
Keywords: state, fips
Examples: `statetofips STATE`

### statetoname (Text)
Syntax: `statetoname State`
Right args: State (Text; Field/Constant): Two character state code
Returns: Text - Full state name.
Summary: Convert a two-character state code to a full name.
Keywords: state, fips
Examples: `statetoname STATE`

### stringsort (Text)
Syntax: `(Delimiter) stringsort TextField Direction`
Left args: Delimiter (Text; Constant; optional, default ,)
Right args: TextField (Numeric; Field/Constant): Raw Data | Integer (Numeric; Constant): 0 = sort up, 1 = sort down.
Returns: Text - Sorted string.
Summary: Sorts delimited values within each row of a column. The sorting is case-insensitive.
Keywords: sort, order, arrange, alphabetize, delimited
Examples: `',' stringsort FIELD 1`

### substr (Text)
Syntax: `substr TextField StartPosition Length`
Right args: TextField (Text; Field/Constant): Raw Data | StartPosition (Numeric; Field/Constant): Starting Position of string | Length (Numeric; Field/Constant; optional): Length of string
Returns: Text - Extracted data
Summary: Select a substring from a field. Note: if length is a field, the result will be padded with blanks.
Keywords: substring, extract, portion, MID
Examples: `substr PAYHIST 4 9`

### substrpos (Text)
Syntax: `substrpos TextField 'string' (StartPosition)`
Right args: TextField (Text; Field/Constant): Raw Data | SearchString (Text; Field/Constant): Search string | StartPosition (Numeric; Field/Constant; optional, default 1)
Returns: Numeric - Location of string in each row
Summary: Locate the starting position of a substring in a field.
Keywords: position, find, locate, search, FIND, index
Examples: `substrpos 'ABC' 'BC'` => `2`; `substrpos 'ABC' 'XY'` => `0`

### sum (Summary)
Syntax: `sum Field (SelectionStatement)`
Right args: Field (Numeric; Field/Constant): Numeric field to be summed. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Sum of the field.
Summary: Sum the values in a field or expression.
Keywords: SUM, SUMIF
Examples: `sum CURBAL`; `sum PRINCIPAL plus INTEREST`; `sum CURBAL (PROPTYPE in 'SF')`

### sumchars (Text)
Syntax: `TextField sumchars 'CharList'`
Left args: TextField (Text; Field/Constant): Raw Data
Right args: CharList (Text; Constant): List of characters to count
Returns: Numeric
Summary: Count the number of occurrences of particular characters in a field.
Keywords: count, character, occurrences, frequency
Examples: `PAYHIST sumchars '01'`; `12 minus PAYHIST sumchars '01'`

### sumdigits (Text, Numeric)
Syntax: `sumdigits TextField`
Right args: TextField (Text; Field/Constant): Text field containing digit characters (0-9) to be summed.
Returns: Numeric - Sum of the individual digit characters (0-9).
Summary: Sum the individual digit characters (0-9) in a text string.
Notes: sumdigits sums individual digit characters (0-9) in a text string. Non-digit characters are ignored. Decimal points ('.') and negative signs ('-') are treated as non-digits and ignored.
Keywords: sum, digits, total, parse, numeric, checksum
Examples: `sumdigits '01x34'` => `8`; `sumdigits 'a1b2c3'` => `6`; `sumdigits '1 2 3'` => `6`

### sumrnd (Arithmetic)
Syntax: `(RoundMultiple) sumrnd Field`
Left args: RoundMultiple (Numeric; Constant; optional, default 1): Rounding multiples
Right args: Field (Numeric; Field): Field to Round
Returns: Numeric
Summary: Round values so that the sum of the rounded values equals the rounded sum. For example, this will ensure that numbers total 100%.
Keywords: sum, round, total, percentage
Examples: `sumrnd 42.35 38.45 19.20` => `42 39 19`; `sumrnd 42.65 37.60 19.75` => `43 37 20`; `0.1 sumrnd 4.265 3.760 1.975` => `4.3 3.7 2.0`

### table (Miscellaneous)
Syntax: `'TableName' table RowOrKey ColumnKey (RangeLookup)`
Left args: TableName (Text; Field/Constant): Name of User
Right args: RowOrKey (Text; Field/Constant): Table Row | ColumnKey (Text; Field/Constant): Table Column | RangeLookup (Numeric; Field/Constant; optional, default 0=Find closest match, 1=find exact match or return 0, 4=Previous non-zero match, 5 Next non-zero match If not specified 0 by default for numeric, 1 by default for text): Table Column
Returns: Text - Table value corresponding to row and column
Summary: Look up a value in a table based on row and column keys. If a row or column does not exist, pad with zero or blank. If only one key is specified, select from the dimension that has multiple items.
Keywords: lookup, matrix, two-dimensional, INDEX, retrieve
Examples: `'RATING' table 'AAA+' 'MOODY'`

### take (Text)
Syntax: `NumChar take TextField`
Left args: NumChar (Numeric; Field/Constant): Number of characters to take
Right args: TextField (Text; Field/Constant): Field to Round
Returns: Text
Summary: Take characters from the beginning (or end) of a field.
Keywords: substring, extract, left, right, chars
Examples: `3 take 'ABCDE'` => `'ABC'`; `(-2) take 'ABCDE'` => `'DE'`; `5 take ZIPPLUS`

### takeleft (Text)
Syntax: `NumChar takeleft TextField`
Left args: NumChar (Numeric; Field/Constant): Number of characters to take
Right args: TextField (Text; Field/Constant): Field or constant to take characters from.
Returns: Text
Summary: Take characters from beginning of a field. Leading and trailing blanks will be omitted.
Keywords: left, right
Examples: `3 takeleft 'ABCDE'` => `'ABC'`; `(-2) takeleft 'ABCDE'` => `'DE'`; `5 takeleft ZIPPLUS`

### takeright (Text)
Syntax: `NumChar takeright TextField`
Left args: NumChar (Numeric; Field/Constant): Number of characters to take
Right args: TextField (Text; Field/Constant): Field or constant to take characters from.
Returns: Text
Summary: Take characters from end of a field. Trailing and leading blanks will be omitted.
Keywords: right, left
Examples: `3 takeright 'ABCDE'` => `'CDE'`; `3 takeright 'ABCDE '` => `'CDE'`; `(-2) takeright 'ABCDE'` => `'AB'`

### tbilleq (Financial)
Syntax: `tbillyield SettlementDate MaturityDate Price`
Right args: SettlementDate (Date; Field/Constant): T-Bill Settlement Date | MaturityDate (Date; Field/Constant): T-Bill Maturity Date | Discount (Text; Field/Constant): T-Bill Discount per $100 Face Value
Returns: Numeric - Bond Equivalent Yield
Summary: Return Bond-Equivalent yield on a treasury bill
Keywords: treasury, bill, yield, TBILLEQ, bond
Examples: `tbilleq 19990331 19990601 9.14` => `9.415`

### tbillprice (Financial)
Syntax: `tbillprice SettlementDate MaturityDate Price`
Right args: SettlementDate (Date; Field/Constant): T-Bill Settlement Date | MaturityDate (Date; Field/Constant): T-Bill Maturity Date | Price (Numeric; Field/Constant): T-Bill Discount per $100 Face Value
Returns: Numeric
Summary: Compute yield on a treasury bill
Keywords: treasury, bill, price, TBILLPRICE, bond
Examples: `tbillyield 20061115 20070223 97.569` => `8.97`

### tbillyield (Financial)
Syntax: `tbillyield SettlementDate MaturityDate Price`
Left args: SettlementDate (Date; Field): T-Bill Settlement Date | MaturityDate (Date; Field): T-Bill Maturity Date
Right args: ResultColumn (Text; Field): Result Column
Returns: Numeric - Bond Equivalent Yield
Summary: Compute yield on a treasury bill
Keywords: treasury, bill, yield, TBILLYIELD, bond
Examples: `tbillyield 20061115 20070223 97.569` => `8.97`

### tc (Text)
Syntax: `tc`
Returns: Text
Summary: Returns backspace, newline, linefeed and horizontal tab
Keywords: tab, newline, linefeed, backspace, control, character
Examples: `tc`

### times (Arithmetic)
Syntax: `NumField1 times NumField2`
Left args: NumField1 (Numeric; Field/Constant): Factor
Right args: NumField2 (Numeric; Field/Constant): Factor
Returns: Numeric
Summary: Multiplication. If dyadic, performs multiplication If monadic, returns the sign of the right argument If argument is positive, returns 1, if zero, returns 0, and if negative returns -1.
Keywords: multiply, product, sign, math, arithmetic
Examples: `2 times 3` => `6`

### timestamp (Date)
Syntax: `timestamp FormatString`
Right args: FormatString (Text; Constant): Numeric data field.
Returns: Text
Summary: Returns current date/time according to user specified format.
Notes: d -> 6/15/2008 D -> Sunday, June 15, 2008 f -> Sunday, June 15, 2008 9:15 PM F -> Sunday, June 15, 2008 9:15:07 PM g -> 6/15/2008 21:15 G -> 6/15/2008 21:15 m -> 15-Jun o -> 2008-06-15T21:15:07.0000000 R -> Sun, 15 Jun 2008 21:15:07 GMT s -> 2008-06-15T21:15:07 t -> 9:15 PM T -> 9:15:07 PM u -> 2008-06-15 21:15:07Z U -> Monday, June 16, 2008 4:15:07 AM y -> June, 2008 -> h:mm:ss.ff t -> 15:07.0 d MMM yyyy -> 15-Jun-08 HH:mm:ss.f -> 15:07.0 dd MMM HH:mm:ss -> 6/15/2018 21:15 \Mon\t\h\: M -> Month: 6 HH:mm:ss.ffffzzz -> 21:15:07.0000-07:00
Keywords: date, time, current, NOW, datetime
Examples: `timestamp 'd'`; `timestamp 'HH:mm:ss'`

### tochar (Miscellaneous)
Syntax: `(FormatString) tochar NumField`
Left args: FormatString (Text; Constant; optional): Format String
Right args: NumField (Numeric; Field/Constant): Data
Returns: Text - Formatted data
Summary: Convert a numeric field to a text field
Notes: Note that supplying a left argument will first make the field numeric. This might cause some values to be zeros,
Keywords: convert, text, string, character, format
Examples: `tochar LOANID`; `'I10' tochar LOANID`

### todate (Date)
Syntax: `DateFormat todate Field`
Left args: DateFormat (Text; Constant): One or more date format strings separated by commas. Fixed formats use YYYY, YY, MM, MMM, DD. Variable formats use Y, M, D. Use 'Excel' for serial numbers.
Right args: Field (Text/Numeric; Field/Constant)
Returns: Date
Summary: Convert text or numeric data to dates.
Notes: The todate function converts text or numeric columns to dates using one or more format strings. Each format is applied in succession and the first valid date that results is returned. Date formats may be fixed, variable, or Excel serial numbers. Fixed formats have fixed positions for the date elements year, month and day. A fixed format string may contain the elements YYYY, YY, MM, MMM and DD. The year element is required. The month and day elements are optional, and default to 1. If a day element is provided the month element must be provided as well. Fixed formats may be delimited or undelimited. Undelimited formats may be used on character or numeric columns. All characters other than Y, M, and D in the format are simply placeholders. Variable formats may include Y, M, and D in any order, to specify the relative positions of the date elements. Variable formatted dates must be delimited; there must be at least one non-alphanumeric character between each date element. Use the Excel format to convert Microsoft Excel serial numbers to dates. Multiple formats can be provided separated by commas. For performance, list formats in order of most common occurrence. Example: 'MDY,YYYYMMDD,Excel' todate FIELD
Keywords: date, datetime, makedate, convert, excel, serial
Examples: `Y/M/D todate FIELD`; `'MDY' todate 'January 31 2012,July 4 2020'` => `2012/01/31, 2020/07/04`; `'Excel' todate '35000,40000'` => `1995/10/28, 2009/07/06`

### today (Date)
Syntax: `today`
Returns: Date - yyyymmdd
Summary: Returns today's date.
Keywords: date, current, now, TODAY
Examples: `tochar LOANID`

### tokenmatch (Text)
Syntax: `(Token) tokenmatch TextField1 TextField2`
Left args: Token (Text; Constant; optional): Character that separates a field string into multiple parts.
Right args: TextField1 (Text; Constant/Field): Text data field. | TextField2 (Text; Constant/Field): Text data field.
Returns: Text
Summary: Returns a comma-separated list of matching tokens from field 1 found in field 2.
Keywords: find, search, token, match
Examples: `',' tokenmatch SEARCHTERMS SEARCHFIELD`; `tokenmatch 'seve,one,four' 'one,two,three,four'`

### top (Summary)
Syntax: `ResultType top Count TextField (Weight) ((SelectionStatement))`
Left args: ResultType (Numeric; Constant): See help below.
Left arg values: Input -> Description -> Type: 1 = Returns percentage text: e.g. 'NY(20%),NJ(15%),CT(11%)' = Numeric Constant Integer; 1.1 = Returns percentage text (1 decimal place): e.g. 'NY(20.1%),NJ(15.2%),CT(10.7%)' = Numeric Constant; 2 = Returns text: e.g. 'NY,NJ,CT' = Numeric Constant Integer; 3 = Returns top N items as numeric cumulative percentage: e.g. 46.234 = ; 4 = Returns top N items as text (whole numbers only): e.g. '23,42' = ; 4.1 = Returns top N items as text with specified decimal places: e.g. '23.1,43.3' = 
Right args: Count (Numeric; Constant) | TextField (Text; Field) | Weight (Numeric; Field; optional, default 1) | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Text/Numeric - Listing of the top values.
Summary: Returns statistics on the most frequently occurring records.
Keywords: frequency, most, common, popular, ranking
Examples: `1 top 3 STATE CURBAL`; `1 top 3 STATE`; `1 top 3 STATE CURBAL (LIENPOS in '2')`

### toprange (Summary)
Syntax: `ResultType toprange LowIndex HighIndex TextField (Weight) ((SelectionStatement))`
Left args: ResultType (Numeric; Constant): See help below.
Left arg values: Input -> Description -> Type: 1 = Returns percentage text: e.g. 'TX(25%),NY(18%),FL(12%)' = Numeric Constant Integer; 1.1 = Returns percentage text (1 decimal place): e.g. 'TX(25.0%),NY(18.0%),FL(12.0%)' = Numeric Constant; 2 = Returns text: e.g. 'TX,NY,FL' = Numeric Constant Integer; 3 = Returns numeric cumulative percentage for range: e.g. 55 = Numeric Constant Integer
Right args: LowIndex (Numeric; Constant): Lower bound of range (positive integer). | HighIndex (Numeric; Constant): Upper bound of range (positive integer). | TextField (Text; Field): Text field to analyze for frequency. | Weight (Numeric; Field; optional, default 1): Weight for each record (default 1). | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Text - Listing of values in the specified range.
Summary: Returns statistics on the most frequently occurring records for a range of positions.
Notes: Returns statistics on a range of the most frequently occurring values, from position LowIndex to HighIndex. If the range exceeds the unique count, it caps at the maximum available (like top).
Keywords: frequency, most, common, popular, ranking, range, subset
Examples: `2 toprange 2 4 STATE`; `1 toprange 2 4 STATE`; `3 toprange 2 4 STATE`

### toprangeselect (Relational)
Syntax: `toprangeselect LowIndex HighIndex TextField (Weight) ((SelectionStatement))`
Right args: LowIndex (Numeric; Constant): Lower bound of range (positive integer). | HighIndex (Numeric; Constant): Upper bound of range (positive integer). | TextField (Text; Field): Field to analyze for frequency. | Weight (Numeric; Field; optional, default 1): Weight for each record (default 1). | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Boolean - Boolean selection of records matching values in the specified range.
Summary: Returns a boolean selection of records matching a range of most frequently occurring values.
Notes: Returns a boolean selection of records matching a range of most frequently occurring values, from position LowIndex to HighIndex. If the range exceeds the unique count, it selects up to the maximum available (like topselect).
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean, range, subset
Examples: `toprangeselect 2 5 STATE`; `toprangeselect 2 5 STATE CURBAL`; `toprangeselect 2 5 STATE CURBAL (LIENPOS in '2')`

### topselect (Relational)
Syntax: `topselect Count TextField (Weight) ((SelectionStatement))`
Right args: Count (Numeric; Constant): Number of top values to select. Negative for bottom (least frequent). | TextField (Text; Field): Field to analyze for frequency. | Weight (Numeric; Field; optional, default 1): Weight for each record (default 1). | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Boolean - Boolean selection of records matching the top N values.
Summary: Returns a boolean selection of records matching the top N most frequently occurring values.
Notes: Returns a boolean selection of records matching the top N most frequently occurring values. Use negative Count to select bottom (least frequent) values. This function is useful for filtering records to include only those matching the most (or least) common values in a field.
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean
Examples: `topselect 3 STATE`; `topselect 3 STATE CURBAL`; `topselect 3 STATE CURBAL (LIENPOS in '2')`

### topx (Summary)
Syntax: `ResultType topx Count TextField (Weight) ((SelectionStatement))`
Left args: ResultType (Numeric; Constant): See help below.
Left arg values: Input -> Description -> Type: 1 = Returns the Nth item as percentage text: e.g. 'NY(20%)' = Numeric Constant Integer; 1.1 = Returns the Nth item as percentage text (1 decimal place): e.g. 'NY(20.1%)' = Numeric Constant; 2 = Returns the Nth item as text: e.g. 'NY' = Numeric Constant Integer; 3 = Returns the Nth item as numeric percentage: e.g. 39.31 = Numeric Constant; 4 = Returns the Nth item as text (whole numbers only): e.g. '23' = Numeric Constant; 4.1 = Returns the Nth item as text with specified decimal places: e.g. '23.1' = Numeric Constant
Right args: Count (Numeric; Constant) | TextField (Text; Field) | Weight (Numeric; Field; optional, default 1) | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Text/Numeric - Returns the top Nth values.
Summary: Returns the top Nth of the most frequently occurring records.
Notes: An error is raised if the index is out of bounds. This is intentional because returning a default value would make it impossible to distinguish between a valid Nth item and a default placeholder. All outputs, except for option 3, return text results. Use the makenum function if numeric output is required. E.g. makenum 3 topx 3 STATE CURBAL
Keywords: frequency, most, common, top, ranking
Examples: `1 topx 3 STATE CURBAL`; `1 topx 3 STATE`; `1 topx 3 STATE CURBAL (LIENPOS in '2')`

### topxselect (Relational)
Syntax: `topxselect Index TextField (Weight) ((SelectionStatement))`
Right args: Index (Numeric; Constant): Position in the frequency ranking. Negative for bottom (least frequent). | TextField (Text; Field): Field to analyze for frequency. | Weight (Numeric; Field; optional, default 1): Weight for each record (default 1). | SelectionStatement (Boolean; Field; optional, default 1): Selection statement to filter records.
Returns: Boolean - Boolean selection of records matching the Nth value. Returns all-false if index exceeds unique count.
Summary: Returns a boolean selection of records matching the Nth most frequently occurring value.
Notes: Returns a boolean selection of records matching the Nth most frequently occurring value. Use negative Index to select from the bottom (least frequent) values. Unlike topx, this function returns all-false (no records selected) if the index exceeds the unique count, rather than raising an error. This is useful for conditional filtering.
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean, nth
Examples: `topxselect 3 STATE`; `topxselect 3 STATE CURBAL`; `topxselect 3 STATE CURBAL (LIENPOS in '2')`

### total (Summary)
Syntax: `total Field (SelectionStatement)`
Right args: Field (Numeric; Field/Constant): Numeric field to be summed. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Total (sum) of the field.
Summary: Sum the values in a field or expression.
Keywords: SUM, SUMIF
Examples: `total CURBAL`; `total PRINCIPAL plus INTEREST`; `total CURBAL (PROPTYPE in 'SF')`

### trim (Text)
Syntax: `trim TextField`
Right args: TextField (Text; Field/Constant): TextField
Returns: Text
Summary: Delete extraneous blanks from a character field.
Notes: Remove extraneous blanks from a text field, including leading and trailing spaces. Calculated fields may still contain trailing spaces because columns are padded to the width of the longest row in the field.
Keywords: delete, blanks, whitespace, trim, clean, deb
Examples: `trim ' Paul Smith '` => `Paul Smith`

### uligenerate (Miscellaneous)
Syntax: `uligenerate LEIID`
Right args: LEIID (Text; Field/Constant): Combination of LEI and financial institution assigned ID
Returns: Text - Original LEIID with a two-character check digit appended.
Summary: Generates a ULI with a check digit.
Notes: Click here to see govinfo.gov for details.
Keywords: ULI, generate, identifier
Examples: `uligenerate LEIANDIDFIELD`

### ulivalidate (Miscellaneous)
Syntax: `ulivalidate LEIIDCD`
Right args: LEIIDCD (Text; Field/Constant): Character field containing an LEI+ID+CHECKDIGIT
Returns: Boolean - 1 = Valid, 0 = Invalid
Summary: Checks if a ULI with a check digit is valid.
Notes: Click here to see govinfo.gov for details.
Keywords: ULI, identifier
Examples: `validzip '18510' 'PA'` => `1`

### uniqpct (Group)
Syntax: `uniqpct AnyField`
Right args: AnyField (Text/Numeric; Field): Data
Returns: Text - String
Summary: Calculate the percentage of total unique items in each group.
Keywords: unique, percent, percentage, distinct, ratio
Examples: `uniqpct LESSEE`

### unique (Summary)
Syntax: `unique Field (SelectionStatement)`
Right args: Field (Text; Field): Field to evaluate unique count. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric - Number of unique items in the field.
Summary: Number of unique items in a field.
Keywords: distinct, unrepeated, count
Examples: `unique NAME`; `unique LOANID (STATUS in 'R')`

### uniquevals (Summary)
Syntax: `(MaxCount) uniquevals TextField (SortFlag)(Selection)`
Left args: MaxCount (Numeric; Field/Constant; optional): Maximum number of values to display
Right args: AnyField (Text; Field/Constant): Raw Data | SortFlag (Boolean; Constant; optional, default 0): Sort Flag 0=No sort; 1=Sort ascending; 2=Sort descending | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Text - List of unique values separated by commas.
Summary: Lists all (or some) unique values.
Keywords: distinct, list, values, enumerate
Examples: `uniquevals PROPTYPE` => `'C,2F,SFD,PUD,4F,3F,OTH'`; `3 uniquevals PROPTYPE` => `'C,2F,SFD,(More...)'`

### uppercase (Text)
Syntax: `uppercase TextField`
Right args: TextField (Text; Field/Constant): Mixed case field
Returns: Text - Uppercase field.
Summary: Convert all lowercase characters to uppercase.
Keywords: upper, case, text, UPPER
Examples: `uppercase NAME`; `uppercase 'Steve Smith'` => `'STEVE SMITH'`

### validdate (Date)
Syntax: `validdate DateField`
Right args: DateField (Date; Field/Constant): Date value to validate
Returns: Boolean - 1 = Date valid; 0 = Date not valid
Summary: Check for a valid date. Must be between 1900/01/01 and 2099/12/31.
Notes: The validdate function checks if a date value is valid. A valid date must be between 1900/01/01 and 2099/12/31. It returns 1 for valid dates and 0 for invalid dates. This function replaces the need to use 'not invaliddate' or 'not okdate'. This function replaces the informal `okdate` function
Keywords: date, okdate
Examples: `validdate 20010315` => `1`; `validdate 0` => `0`; `validdate 18991231` => `0`

### validzip (Miscellaneous)
Syntax: `validzip ZipCode State`
Right args: ZipCode (Text; Field/Constant): 5-character Zip Code | State (Text; Field/Constant): 2-character standard postal state abbreviation
Returns: Boolean - 1 = Zip Code correct, 0 = Zip Code not correct
Summary: Tests for ZIP code and state consistency.
Notes: Data sourced from zip-codes.com, current as of 12/01/2026 for CAS 7.0.508.
Keywords: ZIP, validate, postal, state
Examples: `validzip ZIP STATE`

### vlookup (Miscellaneous)
Syntax: `'TableArray' vlookup LookupValue 'IndexColumn' 'ResultColumn' (RangeLookup)`
Left args: TableArray (Text; Field/Constant): Name of User Defined Table
Right args: LookupValue (Text; Field/Constant): Lookup value | IndexColumn (Text; Field/Constant): Index Column | ResultColumn (Text; Field/Constant): Result Column | RangeLookup (Numeric; Field/Constant; optional, default 0 for Numeric or 1 for Text): See help below...
Right arg values: Value -> Description: 0 = Find the closest match. First item greater than or equal to value. Use the first item for anything less or the last item for anything greater than an existing value.; 1 = Find exact match or return 0.; 2 = Interpolate; 3 = Select; 4 = Previous non-zero match.; 5 = Next non-zero match.
Returns: Text - Interpolated value from the result column.
Summary: Searches for a value in one column of a table, then returns a value in the same row from another column.
Notes: By default, the table must be sorted in ascending order.
Keywords: search, find, retrieve, VLOOKUP, vertical
Examples: `'DivScore' vlookup 1.5 'EUS' 'DIVSCORE'`

### wa (Summary)
Syntax: `wa Field WeightField (SelectionStatement)`
Right args: Field (Numeric; Field/Constant): Numeric field to be averaged. | WeightField (Numeric; Field/Constant): Numeric weight field. | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Numeric
Summary: Weighted average of a field or expression.
Notes: Negative weight values are not allowed and will result in an error. A weighted average without a weight returns an average. Click here for more details...
Keywords: negative, negative weight, weighted, average, mean, balance, SUMPRODUCT, statistical
Examples: `wa RATE CURBAL`; `wa ORIGRATE ORIGBAL`; `wa ORIGRATE ORIGBAL (ORIGBAL gt 0)`

### wadate (Summary, Date)
Syntax: `(Option) wadate DateField Weight (SelectionStatement)`
Left args: Option (Numeric; Constant; optional): 0 - Include days in calculation; 1 - Disregard days in calculation
Right args: DateField (Date; Field) | Weight (Numeric; Field; optional) | SelectionStatement (Boolean; Field; optional, default 1): Expression to select records that will be applied to the calculation.
Returns: Date - yyyymmdd
Summary: Calculate a weighted average date.
Notes: Note: Negative values are not permitted in the weighting field. The result will be rounded to the nearest whole day.
Keywords: weighted, average, date, balance, mean, maturity
Examples: `wadate MATDATE CURBAL`; `wadate (ORIGDATE mplus 360) CURBAL`; `wadate NRADATE CURBAL (RATETYPE in 'A')`

### wal (Financial)
Syntax: `(CPR) wal IntRate Term (AmTerm) (Freq)`
Left args: CPR (Numeric; Field/Constant; optional, default 0): Constant Prepayment Rate
Right args: IntRate (Numeric; Field/Constant): Interest rate | Term (Numeric; Field/Constant): Stated term | AmTerm (Numeric; Field/Constant; optional, default Term): Amortization Term | Frequency (Numeric; Field/Constant; optional, default 12)
Returns: Numeric
Summary: Calculates the weighted average life of a fixed-rate mortgage or bond.
Keywords: weighted, average, life, mortgage, bond
Examples: `wal 9.5 360` => `21.33763311`; `wal 9.5 180 360` => `13.88189664`

### weekday (Date)
Syntax: `(Option) weekday Date`
Left args: Option (Numeric; Constant; optional, default 1): 1 - Sunday=1 through Saturday=7 (default); 2 - Monday=1 through Sunday=7; 3 - Monday=0 through Sunday=6
Right args: Date (Date; Field/Constant)
Returns: Numeric - Day of week as determined by left argument
Summary: Return a number identifying the day of the week.
Keywords: date, day, week, WEEKDAY, calendar
Examples: `weekday 20000331` => `6`; `2 weekday 20000331 20000401 20000402` => `5 6 7`; `3 weekday 20000331 20000401 20000402` => `4 5 6`

### weekdayname (Date)
Syntax: `weekdayname Date`
Right args: Date (Date; Field/Constant)
Returns: Text - Day name
Summary: Return the day name.
Notes: Return the day name for a date. Invalid dates return a blank.
Keywords: Date
Examples: `weekdayname 20210601` => `Tuesday`; `weekdayname Date`

### word (Text)
Syntax: `(Option) word TextField Delimiter Position`
Left args: Option (Numeric; Constant; optional, default 2): 0 - Treat Consecutive Delimiters separately; 1 - Treat Consecutive Delimiters as one, 2 - Treat only blanks as consecutive delimiters (default);
Right args: TextField (Text; Field/Constant): Raw data | Delimiter (Text; Constant) | Position (Numeric; Constant)
Returns: Text
Summary: Extract a word or string from a character field.
Notes: NOTE: If the delimiter is blank (i.e., ' '), then consecutive delimiters are treated as one unless overridden by the left argument.
Keywords: extract, parse, token, split
Examples: `word ADDRESS ',' N`; `word ADDRESS ',' (-N)`

### wordcount (Text)
Syntax: `(Delimiter) word TextField`
Left args: Delimiter (Text; Field/Constant; optional): T1 Delimiter character
Right args: TextField (Text; Field/Constant): Data
Returns: Numeric - Number of 'words' in each record
Summary: Count the number of words in a text field.
Notes: NOTE: The delimiter defaults to a blank if it is not specified and If the delimiter is a blank (i.e., ' '), then consecutive delimiters are treated as one.
Keywords: count, words, tokens, parse
Examples: `wordcount ADDRESS`; `'#' wordcount ADDRESS`

### wordsearch (Text)
Syntax: `TextField wordsearch SearchString`
Left args: TextField (Text; Field/Constant): Search field
Right args: SearchString (Text; Field/Constant): Search words delimited by commas
Returns: Boolean - 1 = String found; 0 = String not found
Summary: Search for occurrences of any of the words in any of the items of the right argument. Case is ignored.
Keywords: find, search, contains, match, words
Examples: `NAME wordsearch 'Adam Smith,Gram Parsons'`

### xirr (Financial)
Syntax: `(Guess) xirr CashFlows Dates`
Left args: Guess (Numeric; Field/Constant; optional): Guess
Right args: Dates (Numeric; Field): Frequency | CashFlows (Numeric; Field): Cash Flows
Returns: Numeric - Rate of return
Summary: Calculate the internal rate of return for a series of cash flows with dates.
Keywords: internal, rate, XIRR, cashflow
Examples: `20080101 20080301 20081030 20090215 20090401` => `DATES`; `(-10000) 2750 4250 3250 2750` => `CF`; `xirr CF DATES` => `37.34`

### xwal (Financial)
Syntax: `wal IntRate Term (AmTerm) (Freq) (AvgLife)`
Right args: IntRate (Numeric; Field/Constant): Interest Rate | Term (Numeric; Field/Constant): Stated Term | AmTerm (Numeric; Field/Constant; optional): Amortization Terms | Frequency (Numeric; Field/Constant; optional, default 12): Frequency per year | AvgLife (Numeric; Field/Constant; optional): Average Life in years
Returns: Numeric
Summary: Calculate the weighted average life of a fixed-rate mortgage or bond.
Keywords: weighted, average, life, mortgage, bond, dates
Examples: `wal 9.5 360`; `21.33763311`; `wal 9.5 180 360` => `13.88189664`

### year (Date)
Syntax: `year DateField`
Right args: DateField (Date; Field/Constant): Date field
Returns: Numeric - Year
Summary: Return the year from a date.
Keywords: date, extract, YEAR, calendar
Examples: `year 20010314` => `2001`; `year ORIGDATE`

### yearmonth (Date)
Syntax: `yearmonth DateField`
Right args: DateField (Numeric; Field/Constant)
Returns: Numeric - Six digit integer containing YYYYMM
Summary: Return the year and month (as a six digit integer) from a date
Keywords: date, YYYYMM, convert
Examples: `yearmonth ORIGDATE`; `yearmonth 20010314` => `200103`

### yesno (Miscellaneous)
Syntax: `yesno BoolField`
Right args: BoolField (Boolean; Field/Constant; optional): Field containing 1s and 0s
Returns: Text - 'Y' or 'N'
Summary: Convert a boolean field of 1s and 0s to 'Y's and 'N's.
Examples: `yesno MATCH`; `yesno ORIGBAL>202300`

### yield (Financial)
Syntax: `yield Price Cpr Rate Term`
Right args: Price (Numeric; Field/Constant): Bond Price | Cpr (Numeric; Field/Constant): Constant Prepayment rate as annual percentage | Rate (Numeric; Field/Constant): Interest Rate | Term (Numeric; Field/Constant): Remaining Term in months
Returns: Numeric - Cash flow yield
Summary: Calculate yield at the loan level.
Keywords: bond, security, YIELD, price
Examples: `yield 107.88 6 9.5 360` => `8.249366621`

### ymd (Date)
Syntax: `ResultCode ymd Date|(Year Month Day)`
Left args: ResultCode (Numeric; Constant): 1=Year, 2=Month, 3=Day, 4=Date
Right args: Date (Date; Field/Constant) | Year (Numeric; Field/Constant) | Month (Numeric; Field/Constant) | Day (Numeric; Field/Constant)
Returns: Date/Numeric - Year, Month, Day or Date; Date Field Integer
Summary: Extract the year, month, or day from a date, or combine year, month, and day into a single date field.
Keywords: date, parse, extract, convert
Examples: `1 ymd ORIGDATE`; `4 ymd ORIGYEAR ORIGMONTH ORIGDAY`; `1 ymd 19891231` => `1989`

### zdrop (Text)
Syntax: `zdrop TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Data with leading zeros removed.
Summary: Replace leading zeros with blanks.
Keywords: zfill
Examples: `zdrop LOANID`; `zdrop '0001234567'` => `1234567`

### zfill (Text)
Syntax: `zfill TextField`
Right args: TextField (Text; Field/Constant)
Returns: Text - Data with zeros replacing blanks.
Summary: Zero fill text fields by replacing all blanks with 0's.
Notes: Usually used in conjunction with 'rjust' and 'take' to make loan numbers match in two separate files.
Keywords: zdrop
Examples: `zfill LOANID`; `zfill ' 1234567'` => `0001234567`

### zipdistance (Miscellaneous)
Syntax: `zipdistance ZipCode StartRadius EndRadius`
Right args: ZipCode (Text; Field): Zip field | StartRadius (Numeric; Constant): Start radius | EndRadius (Numeric; Constant): Finish radius
Returns: Text - ZIP codes in the file strictly between the two distances in miles, nearest first, separated by commas. Blank if there are no matches.
Summary: Find ZIP codes (in this file) within a distance of this ZIP code.
Keywords: distance, proximity
Examples: `zipdistance ZIP 5 20`

### ziplookup (Miscellaneous)
Syntax: `ziplookup ZipCode 'LookUpField'`
Right args: ZipCode (Text; Field/Constant): 5-character Zip Code | LookUpField (Text; Constant): Name of the field to retrieve (e.g., 'POPULATION', 'CITY', 'INCOMEPERHOUSEHOLD', 'STATE'). See table for all available fields.
Returns: Text/Numeric - The requested value for the ZIP code. Returns Text or Numeric depending on the field chosen. Returns blank if ZIP code not found.
Summary: Look up details about a ZIP code.
Notes: Returns demographic, geographic, and statistical information for U.S. ZIP codes. Data includes population, household income, coordinates, city/state, and Census statistical areas. Choose from 45+ available fields listed in the table below. Data sourced from zip-codes.com, current as of 12/01/2026 for CAS 7.0.508.
Keywords: ZIP, code, lookup, postal, state, POPULATION, HOUSEHOLDSPERZIPCODE, WHITEPOPULATION, BLACKPOPULATION, HISPANICPOPULATION, ASIANPOPULATION, HAWAIIANPOPULATION, INDIANPOPULATION, OTHERPOPULATION, MALEPOPULATION, FEMALEPOPULATION, PERSONSPERHOUSEHOLD, AVERAGEHOUSEVALUE, INCOMEPERHOUSEHOLD, LATITUDE, LONGITUDE, ELEVATION, STATE, STATEFULLNAME, AREACODE, CITY, CITYALIASNAME, COUNTY, COUNTYFIPS, STATEFIPS, TIMEZONE, DAYLIGHTSAVING, MSA, PMSA, CSA, CBSA, CBSADIV, CBSATYPE, CBSANAME, MSANAME, PMSANAME, REGION, DIVISION, CSANAME, STATEANSI, COUNTYANSI, STATECOFIPS, MULTICOUNTY
Examples: `ziplookup ZIPFIELD 'POPULATION'`; `ziplookup '10001' 'CITY'`; `ziplookup PROPERTYZIP 'INCOMEPERHOUSEHOLD'`
<<<<< END FILE: reference/function-catalog.md >>>>>

<<<<< BEGIN FILE: reference/Content/HelpTopics/CAS-Cheat-Sheet.md >>>>>
# CAS Cheat Sheet

### Launch the CAS Expression Builder with the F3 key anywhere that calls for an Expression or Selection Statement.

#### CAS Expressions often consist of a lowercase function and UPPERCASE FIELDNAME.

#### 3 CAS Expression Types with Examples:

- <u>Selection Statements (Boolean)</u> – These are logical statements that are either True (1) or False (0), and are used in Selection Criteria, Partitions, and Edit Sets.

    `RATE gt 3.75`

- <u>Summary Expressions</u> – These summarize data into one result and are often used in reports as Column Stats and Summary Stats.

    `total UPB`

- <u>Record Level Expressions</u> – These create a result for every record in the file, often used in Calculation Sets to create new fields or overwrite existing ones.

    `.125 round RATE`

#### These expressions can often be combined. You can use Selection Statements within Summary Expressions to calculate a summary for a subset of data (the records where the Selection Statement is True):

`total UPB (RATE gt 3.75)`

#### You can also use Selection Statements within Record Level expressions, using an if statement.

`if (MARGIN gt 0)('ARM')('FRM')`

#### Selection Statements can be combined together with the operators and/or.

```
(IOTERM eq 0) or (IOFLAG in 'N')
(IOTERM eq 0) and (IOFLAG in 'Y')
```

### The most common and useful functions in the Expression Builder.

### Summary Functions

Used in column and summary stats

Function|Description|Example
--|--|--
count|count|`count LOANID`
total|sum|`total UPB`
wa|wtd avg|`wa RATE UPB`
nzwa|non zero wtd avg|`nzwa RATE UPB`
avg|average|`avg UPB`
high|highest|`high RATE`
low|lowest|`low RATE`
pct/percentacross|pct across|`pct UPB (LTV gt 80)`
top|top values|`1 top 3 STATE UPB`

### Group Functions

Used in column stats

Function|Description|Example
--|--|--
percent/percentdown|percent down in column stats|`percent BALANCE`
percentbycount|percent down based on count|`percentbycount LOANID`
percentbybalance|percent down based on balance|`percentbybalance BALANCE`
cumulative|running total down|`cumulative BALANCE`

### Relational Functions

Used in selection statements

Function|Description|Example
--|--|--
eq|equals|`RATE eq 5`
in|in a list|`PROPTYPE in 'CONDO'`
gt|greater than|`RATE gt 5.5`
lt|less than|`RATE lt 10`
le|less than or equal|`RATE le 10`
ge|greater than or equal|`RATE ge 5`
firstoccur|flags first occurrence of each value in field|`firstoccur LOANID`
between|flag number between bounds|`RATE between 2 5`
rcc/rco/roc/roo|range closed/open|`RATE rcc 2 5` same as `(RATE ge 2) and (RATE le 5)`

### Arithmetic Functions

Often used in record level expressions
Function|Description|Example
--|--|--
plus/minus/times/div|+ - x /|`RATE plus MARGIN`
ceiling/roundup|round up| `.5 ceiling RATE`
floor/rounddown|round down|`floor RATE`
round|round to the nearest|`round MARGIN`
power/*|power|`3 power 2`
min|lesser of two numbers|`PROPVAL min APPRAISAL`
max|greater of two numbers|`FICO1 max FICO2`

### Text Functions

Used on text fields
Function|Description|Example
--|--|--
takeright|take n from the right|`3 takeright PAYHIST`
blank|flags an all blank value|`blank BORROWERNAME`
sumchars|count up certain values in a string|`PAYHIST sumchars '3'`
fstrip|return everything up to first occurrence of a specified character|`',' fstrip TEXT`
remchar|remove specified characters|`'X' remchar PAYHIST`
uppercase|make uppercase|`uppercase BORROWER`
word|get the nth word|`word TEXT ' ' 5`
ss|search string for occurrence of text|`NAME ss 'CORP'`
length|returns the length of a string|`length PAYHIST`
cat|& - combine strings together|`TERM cat ' months'`

#### Date Functions

Used on Date fields
Function|Description|Example
--|--|--
mdiff|months difference, excluding days|`MTDATE mdiff FPDATE`
mplus|add months to a date|`PTDATE mplus REMTERM`
eom|end of month|`eom NOTEDATE`
ddrop|first of month|`ddrop NOTEDATE`
today|today’s date|`MATURITYDATE lt today`
dtoq|converts date to quarterly value|`dtoq ORIGDATE`

#### Financial Functions

Function|Description|Example
--|--|--
isjumbo|flags conforming vs Jumbo|`isjumbo ORIGBAL ZIP UNITS`
isfha|flags FHA eligible|`isfha BALANCE ZIP UNITS`
pmt|calculate monthly payment|`pmt RATE TERM ORIGBAL`
rollbal|rolls balance forward to given date|`rollbal UPB RATE PMT PTDATE ROLLTODATE`
fv|calculate future value|`fv RATE TERM PMT ORIGBAL`
payhist|several functions analyze payment histories for computing delinquency|`payhisttimes30 PAYHIST`

#### Miscellaneous Functions
Function|Description|Example
--|--|--
calctable|takes a calculation table name as an input and executes conditional calculations to bypass nested if statements|`calctable 'ProductNames'`
default|creates a new field with a default constant value ONLY IF there is not already a field within a comma separated list of options|`default 'RATE,APR,RATECURR,INT_RATE' 0`
dupes|flag duplicates|`dupes LOANID`
rectotal|sums up the values of all records belonging to a group|`rectotal SQ_FT PROP_ID` `rectotal UPB LOANID`
rec|works with any summary function to summarize data by group|`(PORT_ID rec uniquevals) PROPTYPE`
statetoname|converts state abbr to full name|`statetoname STATE`
validzip|tests whether the zip code is valid for the state|`validzip ZIP STATE`
ziplookup|returns census and geo data based on zip code|`ziplookup ZIP 'COUNTY'`

#### Sequential Functions
Function|Description|Example
--|--|--
next|returns the next value for a record based on key and date|`next UPB REPORTDATE LOANID`
previous|returns the previous value for a record based on key and date|`previous DELQ_STATUS REPORTDATE LOANID`
rank|numerically ranks a number column from high to low or low to high|`rank FICO`
sequence|numerically orders items within a group|`sequence PROPERTYKEY`
<<<<< END FILE: reference/Content/HelpTopics/CAS-Cheat-Sheet.md >>>>>

<<<<< BEGIN FILE: reference/Content/HelpTopics/User-Function-Cheat-Sheet.md >>>>>

# User Function Cheat Sheet

Launch the CAS Expression Builder with the F3 key anywhere that calls for an Expression or Selection Statement.

The file must contain data to use the Expression Builder.

CAS Expressions consist of lowercase function names and UPPERCASE FIELDNAMEs.

Do not use arithmetic symbols; use equivalent functions instead.

## Expression Types

**CAS has 3 types of expressions:**

- **Selection Statements (Boolean):** Logical statements that are either True (1) or False (0), used in Selection Criteria, Partitions, and Edit Sets.
  - Example: `RATE gt 3.75`
- **Summary Expressions:** Summarize data into a single result, often used in reports as Column Stats and Summary Stats.
  - Example: `total UPB`
- **Record Level Expressions:** Create a result for every record in the file, often used in Calculation Sets to create new fields or overwrite existing ones.
  - Example: `.125 round RATE`

### Combining Expressions

- Use Selection Statements within Summary Expressions to calculate a summary for a subset of data:
  `total UPB (RATE gt 3.75)`
- Use Selection Statements within Record Level expressions, using an if statement:
  `if (MARGIN gt 0)('ARM')('FRM')`
- Combine Selection Statements with `and`/`or`:
  `(IOTERM eq 0) or (IOFLAG in 'N')`

---

## Most Common and Useful Functions

### Summary Functions

Used in column and summary stats

Function|Description|Example
--|--|--
[count](#Content/UserFunctions/count)|count records|`count LOANID`
[total](#Content/UserFunctions/total)|sum|`total UPB`
[wa](#Content/UserFunctions/wa)|weighted average|`wa RATE UPB`
[nzwa](#Content/UserFunctions/nzwa)|non-zero weighted average|`nzwa RATE UPB`
[avg](#Content/UserFunctions/avg)|average|`avg UPB`
[high](#Content/UserFunctions/high)|highest value|`high RATE`
[low](#Content/UserFunctions/low)|lowest value|`low RATE`
[pct](#Content/UserFunctions/pct)/[percentacross](#Content/UserFunctions/percentacross)|percent across|`pct UPB (LTV gt 80)`
[top](#Content/UserFunctions/top)|top values|`1 top 3 STATE UPB`

### Group Functions

Used in column stats

Function|Description|Example
--|--|--
[percent](#Content/UserFunctions/percent)/[percentdown](#Content/UserFunctions/percentdown)|percent down in column stats|`percent BALANCE`
[percentbycount](#Content/UserFunctions/percentbycount)|percent down based on count|`percentbycount LOANID`
[percentbybalance](#Content/UserFunctions/percentbybalance)|percent down based on balance|`percentbybalance BALANCE`
[cumulative](#Content/UserFunctions/cumulative)|running total down|`cumulative BALANCE`

### Relational Functions

Used in selection statements

Function|Description|Example
--|--|--
[eq](#Content/UserFunctions/eq)|equals|`RATE eq 5`
[in](#Content/UserFunctions/in)|in a list|`PROPTYPE in 'CONDO'`
[gt](#Content/UserFunctions/gt)|greater than|`RATE gt 5.5`
[lt](#Content/UserFunctions/lt)|less than|`RATE lt 10`
[le](#Content/UserFunctions/le)|less than or equal|`RATE le 10`
[ge](#Content/UserFunctions/ge)|greater than or equal|`RATE ge 5`
[firstoccur](#Content/UserFunctions/firstoccur)|flags first occurrence of each value in field|`firstoccur LOANID`
[between](#Content/UserFunctions/between)|flag number between bounds|`RATE between 2 5`
[rcc](#Content/UserFunctions/rcc)/[rco](#Content/UserFunctions/rco)/[roc](#Content/UserFunctions/roc)/[roo](#Content/UserFunctions/roo)|range closed/open|`RATE rcc 2 5` same as `(RATE ge 2) and (RATE le 5)`

### Arithmetic Functions

Often used in record level expressions

Function|Description|Example
--|--|--
[plus](#Content/UserFunctions/plus)/[minus](#Content/UserFunctions/minus)/[times](#Content/UserFunctions/times)/[div](#Content/UserFunctions/div)|+ - x /|`RATE plus MARGIN`
[ceiling](#Content/UserFunctions/ceiling)/[roundup](#Content/UserFunctions/roundup)|round up|`.5 ceiling RATE`
[floor](#Content/UserFunctions/floor)/[rounddown](#Content/UserFunctions/rounddown)|round down|`floor RATE`
[round](#Content/UserFunctions/round)|round to the nearest|`round MARGIN`
[power](#Content/UserFunctions/power)/*|power|`3 power 2`
[min](#Content/UserFunctions/min)|lesser of two numbers|`PROPVAL min APPRAISAL`
[max](#Content/UserFunctions/max)|greater of two numbers|`FICO1 max FICO2`

### Text Functions

Used on text fields

Function|Description|Example
--|--|--
[takeright](#Content/UserFunctions/takeright)|take n from the right|`3 takeright PAYHIST`
[blank](#Content/UserFunctions/blank)|flags an all blank value|`blank BORROWERNAME`
[sumchars](#Content/UserFunctions/sumchars)|count up certain values in a string|`PAYHIST sumchars '3'`
[fstrip](#Content/UserFunctions/fstrip)|return everything up to first occurrence of a specified character|`',' fstrip TEXT`
[remchar](#Content/UserFunctions/remchar)|remove specified characters|`'X' remchar PAYHIST`
[uppercase](#Content/UserFunctions/uppercase)|make uppercase|`uppercase BORROWER`
[word](#Content/UserFunctions/word)|get the nth word|`word TEXT ' ' 5`
[ss](#Content/UserFunctions/ss)|search string for occurrence of text|`NAME ss 'CORP'`
[length](#Content/UserFunctions/length)|returns the length of a string|`length PAYHIST`
[cat](#Content/UserFunctions/cat)|& - combine strings together|`TERM cat ' months'`

### Date Functions

Used on date fields

Function|Description|Example
--|--|--
[mdiff](#Content/UserFunctions/mdiff)|months difference, excluding days|`MTDATE mdiff FPDATE`
[mplus](#Content/UserFunctions/mplus)|add months to a date|`PTDATE mplus REMTERM`
[eom](#Content/UserFunctions/eom)|end of month|`eom NOTEDATE`
[ddrop](#Content/UserFunctions/ddrop)|first of month|`ddrop NOTEDATE`
[today](#Content/UserFunctions/today)|today's date|`MATURITYDATE lt today`
[dtoq](#Content/UserFunctions/dtoq)|converts date to quarterly value|`dtoq ORIGDATE`

### Financial Functions

Function|Description|Example
--|--|--
[isjumbo](#Content/UserFunctions/isjumbo)|flags conforming vs Jumbo|`isjumbo ORIGBAL ZIP UNITS`
[isfha](#Content/UserFunctions/isfha)|flags FHA eligible|`isfha BALANCE ZIP UNITS`
[pmt](#Content/UserFunctions/pmt)|calculate monthly payment|`pmt RATE TERM ORIGBAL`
[rollbal](#Content/UserFunctions/rollbal)|rolls balance forward to given date|`rollbal UPB RATE PMT PTDATE ROLLTODATE`
[fv](#Content/UserFunctions/fv)|calculate future value|`fv RATE TERM PMT ORIGBAL`
payhist*|several functions analyze payment histories for computing delinquency|`payhisttimes30 PAYHIST`

### Miscellaneous Functions

Function|Description|Example
--|--|--
[calctable](#Content/UserFunctions/calctable)|takes a calculation table name as an input and executes conditional calculations to bypass nested if statements|`calctable 'ProductNames'`
[default](#Content/UserFunctions/default)|creates a new field with a default constant value ONLY IF there is not already a field within a comma separated list of options|`default 'RATE,APR,RATECURR,INT_RATE' 0`
[dupes](#Content/UserFunctions/dupes)|flag duplicates|`dupes LOANID`
[occurrences](#Content/UserFunctions/occurrences)|number of times a particular value occurs in a field|`occurrences PROPTYPE`
[rectotal](#Content/UserFunctions/rectotal)|sums up the values of all records belonging to a group|`rectotal SQ_FT PROP_ID`
[rec](#Content/UserFunctions/rec)|works with any summary function to summarize data by group|`(PORT_ID rec uniquevals) PROPTYPE`
[statetoname](#Content/UserFunctions/statetoname)|converts state abbr to full name|`statetoname STATE`
[validzip](#Content/UserFunctions/validzip)|tests whether the zip code is valid for the state|`validzip ZIP STATE`
[ziplookup](#Content/UserFunctions/ziplookup)|returns census and geo data based on zip code|`ziplookup ZIP 'COUNTY'`

### Sequential Functions

Function|Description|Example
--|--|--
[next](#Content/UserFunctions/next)|returns the next value for a record based on key and date|`next UPB REPORTDATE LOANID`
[previous](#Content/UserFunctions/previous)|returns the previous value for a record based on key and date|`previous DELQ_STATUS REPORTDATE LOANID`
[rank](#Content/UserFunctions/rank)|numerically ranks a number column from high to low or low to high|`rank FICO`
[sequence](#Content/UserFunctions/sequence)|numerically orders items within a group|`sequence PROPERTYKEY`
<<<<< END FILE: reference/Content/HelpTopics/User-Function-Cheat-Sheet.md >>>>>
