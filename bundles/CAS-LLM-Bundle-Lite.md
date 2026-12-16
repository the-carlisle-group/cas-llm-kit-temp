CAS LLM BUNDLE: expressions, column tables and report JSON, short form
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
# CAS function catalog (short form)

Every CAS user function (322). Each entry gives the syntax, result, summary, keywords and an example. Search the summaries and keywords to find the function for a task. Arguments in parentheses in the syntax are optional.

### absval (Arithmetic)
Syntax: `absval NumericInput`
Returns: Numeric
Summary: Return the absolute (unsigned) value of a field.
Keywords: ABS, Absolute value
Examples: `absval (-3)` => `3`

### accrint (Financial)
Syntax: `accrint IssueDate FirstInterestDate SettlementDate Rate Par Frequency DayCount`
Returns: Numeric
Summary: Calculate accrued interest for a security that pays periodic interest.
Keywords: Interest
Examples: `accrint 19980228 19980831 19980501 10 1000 2 0` => `16.94444`

### across (Miscellaneous)
Syntax: `SumFn across FIELD1 FIELD2`
Returns: Numeric
Summary: Apply a summary function across rows.
Keywords: row, each
Examples: `total across FIELD1 FIELD2 FIELD3`

### all (Relational)
Syntax: `all`
Returns: Boolean
Summary: Return 1 for all records in the file.
Keywords: every, each, entire, whole, complete
Examples: `all`

### allfalse (Summary)
Syntax: `allfalse Field`
Returns: Boolean
Summary: Check if all values are 0 or false.
Keywords: Boolean, True, False
Examples: `allfalse blank LOANID`

### alltrue (Summary)
Syntax: `alltrue Field`
Returns: Boolean
Summary: Check if all values are 1 or true.
Keywords: Boolean, True, False
Examples: `alltrue blank LOANID`

### and (Logical)
Syntax: `BoolLeft and BoolRight`
Returns: Boolean
Summary: The logical "and" returns the Boolean value 1 when both arguments are true and returns 0 otherwise.
Keywords: boolean, logical, both, intersection
Examples: `(LTV gt 80) and (PMICODE in ',00')`

### any (Summary)
Syntax: `any Field`
Returns: Boolean/Date/Text/Numeric
Summary: Select any value from each category. Note: If all values are the same, this is equivalent to low, high, mode, etc.
Keywords: some, exists, at least one
Examples: `any PROPTYPE`

### anyfalse (Summary)
Syntax: `anyfalse Field`
Returns: Boolean
Summary: Check if any value is 0 or false.
Keywords: Boolean, True, False
Examples: `anyfalse blank LOANID`

### anytrue (Summary)
Syntax: `anytrue Field`
Returns: Boolean
Summary: Check if any value is 1 or true.
Keywords: Boolean, True, False
Examples: `anytrue blank LOANID`

### avg (Summary, Statistical)
Syntax: `avg Field (SelectionStatement)`
Returns: Numeric
Summary: Average value of a field or expression (statistical mean).
Keywords: AVERAGE, MEAN
Examples: `avg RATE`

### avglife (Financial)
Syntax: `(Frequency) avglife Principal1 Principal2 (Principal3) (Principal4)`
Returns: Numeric
Summary: Calculate average life from a series of principal payments.
Keywords: average, life, weighted, mortgage, prepayment
Examples: `avglife 150 90 100 200` => `0.2206790123`

### badcodes (Text)
Syntax: `badcodes 'FieldCodeTableName'`
Returns: Boolean
Summary: Flag 'bad' code values. Check if values in a field are invalid codes (as defined in the 'Field Codes' table).
Keywords: validate, check codes, valid codes, ok codes, codes
Examples: `badcodes 'PROPTYPE'`

### bcomma (Text)
Syntax: `bcomma TextField`
Returns: Text
Summary: Extract the first part of a field up to the first comma.
Keywords: before, comma, extract, parse, split
Examples: `bcomma 'Smith, John'` => `Smith`

### bdrop (Text)
Syntax: `SearchString bdrop TextField`
Returns: Text
Summary: If the last characters of a field match the text string, replace them with blanks.
Keywords: before, drop, remove, strip, trim, suffix
Examples: `'999' bdrop '999234'` => `'234 '`

### between (Relational)
Syntax: `NumField between Bound1 Bound2`
Returns: Numeric
Summary: Select values within an interval, not including the bounds. Order of bounds makes no difference.
Keywords: include, roo, roc, rco, rcc
Examples: `RATE between 5 10`

### blank (Text)
Syntax: `blank TextField`
Returns: Boolean
Summary: Determine if a field is all blank.
Keywords: empty, whitespace, null
Examples: `blank ' '`

### bottom (Summary)
Syntax: `ResultType bottom Count TextField (Weight)`
Returns: Text
Summary: Return statistics on the most frequently occurring records.
Keywords: frequency, least, rare, ranking
Examples: `1 bottom 3 STATE CURBAL`

### bstrip (Text)
Syntax: `SingleChar bstrip TextField`
Returns: Text
Summary: Extract the last part of a field after the last occurrence of a particular character. Useful for extracting the last name in a 'last name last' field.
Keywords: lname, lnf
Examples: `',' bstrip NAME`

### calctable (Miscellaneous)
Syntax: `calctable CalcTableName`
Returns: Text/Date/Numeric
Summary: Run a calculation table. Similar to a 'case' statement.
Keywords: lookup, calculation, case, switch, choose
Examples: `calctable 'Calculate Dates'`

### cat (Text)
Syntax: `LeftInput cat RightInput`
Returns: Text
Summary: Concatenate two character fields or strings together.
Keywords: CONCATENATE
Examples: `'CAT' cat 'FISH'` => `CATFISH`

### ceiling (Arithmetic)
Syntax: `(Multiple) ceiling NumericField`
Returns: Numeric
Summary: Round up a number to the next highest integer or to the nearest multiple of some factor.
Keywords: CEILING.MATH
Examples: `ceiling RATE`

### charfromcode (Text)
Syntax: `charfromcode CodePoints`
Returns: Text
Summary: Convert Unicode code points or UTF-8 byte sequences to character strings.
Keywords: unicode, utf-8, code point, character, hex, byte, decode, convert, chr, ucs
Examples: `charfromcode 8364`

### codecheck (Text)
Syntax: `codecheck FieldName Field`
Returns: Boolean
Summary: Check if values in a field are valid codes as defined in the 'Field Codes' table. Note that you must use quotes around the field name.
Keywords: badcodes
Examples: `codecheck 'PROPTYPE' PROPTYPE`

### codemap (Text)
Syntax: `codemap FieldName Field`
Returns: Text
Summary: Convert values to descriptions based on Field Code Descriptions in the 'Field Codes' table. Note that you must use quotes around the Field Code Key. This function will NOT map values if "Code Descriptions" are disabled under File Options
Keywords: badcodes, codecheck
Examples: `codemap 'PROPTYPE' PROPTYPE`

### combine (Text, Miscellaneous)
Syntax: `(Options) combine Field1 Field2 (Field3) ...`
Returns: Text
Summary: The combine function concatenates one or more fields or strings together.
Keywords: CONCATENATE
Examples: `combine 'CAT' 'FISH'` => `CATFISH`

### combinedate (Date)
Syntax: `combinedate YearField MonthField DayField`
Returns: Date
Summary: Combine separate year, month, and day fields into a single date field.
Keywords: date, create, construct, combine, DATE
Examples: `combinedate ORIGYY ORIGMM ORIGDD`

### confidence (Summary)
Syntax: `(Alpha) confidence NumField (SelectionStatement)`
Returns: Numeric
Summary: Confidence interval for a population mean.
Keywords: interval, statistical, CONFIDENCE, margin
Examples: `confidence RATE (STATE in 'VA')`

### constant (Miscellaneous)
Syntax: `constant Value`
Returns: Text/Numeric/Date/Boolean
Summary: Replicate value as a field.
Keywords: repeat, replicate, fill, same
Examples: `constant 123`

### corp (Text)
Syntax: `corp TextField`
Returns: Boolean
Summary: Find "corporate sounding" names.
Keywords: corporate, business, company, firm, identify
Examples: `corp 'The Carlisle Group, Inc.'`

### correl (Summary, Statistical)
Syntax: `Sample1 correl Sample2`
Returns: Numeric
Summary: Correlation coefficient between two fields (-1 <= r <= 1)
Keywords: correlation, relationship, statistical, CORREL, PEARSON
Examples: `FICO correl LTV`

### count (Summary, Statistical)
Syntax: `count Field (SelectionStatement)`
Returns: Numeric
Summary: Count number of records.
Keywords: records, rows, number, COUNT, COUNTA
Examples: `count LOANID`

### covar (Summary, Statistical)
Syntax: `Sample1 covar Sample2`
Returns: Numeric
Summary: Covariance between two fields (may be negative)
Keywords: covariance, statistical, relationship, COVAR
Examples: `FICO covar LTV`

### cpr (Financial)
Syntax: `(Flag) cpr OrigBal CurBal Rate Age Term (PandI)`
Returns: Numeric
Summary: Calculate average prepayment rate for a pool of loans.
Keywords: prepayment, rate, CPR, mortgage, constant
Examples: `cpr ORIGBAL CURBAL RATE AGE TERM`

### cprgen (Financial)
Syntax: `(StartMonth) (EndMonth) cprgen OrigBal FPDate PayoffDate (Rate) (PandI) (AsofDate) (PrePayRate)`
Returns: Numeric
Summary: Generate constant prepayment rate over a range.
Keywords: prepayment, rate, CPR, generate, mortgage
Examples: `1 12 cprgen ORIGBAL FPDATE PAYOFFDATE RATE PANDI`

### crossvalue (Miscellaneous)
Syntax: `crossvalue Key_1 Key_2 Value (SelectionStatement)`
Returns: Text/Numeric/Date
Summary: Get value from another record.
Keywords: lookup, cross, reference
Examples: `crossvalue CROSSEDNUM LOANID ORIGBAL`

### cumproduct (Sequential)
Syntax: `cumproduct TimeSeries`
Returns: Numeric
Summary: Calculate cumulative product, ignoring leading zeros.
Keywords: cumulative, product, multiply, running, sequential
Examples: `cumproduct .9 .8 .5` => `0.9 0.72 0.36`

### cumrnd (Arithmetic)
Syntax: `(RoundingMultiple) cumrnd NumField`
Returns: Numeric
Summary: Round a field to the nearest multiple of the left argument so that the cumulative sums of the rounded values equal the rounded value of the cumulative sums.
Keywords: cumulative, round
Examples: `1 cumrnd .1 .4 .7 .4 .2 .1 .6 .3` => `0 1 0 1 0 0 1 0`

### cumtotal (Sequential)
Syntax: `cumtotal NumField (Selection|Order (Grouping[Selection))`
Returns: Numeric
Summary: Calculate cumulative total subject to ordering and grouping.
Keywords: cumulative, total, sum, running, sequential
Examples: `cumtotal PRINC`

### cumulative (Group)
Syntax: `cum SumFn {Fields}`
Returns: Numeric
Summary: Convert summary function to cumulative function.
Keywords: cumulative, running, sequential, progressive
Examples: `cumulative total CURBAL`

### day (Date)
Syntax: `day DateField`
Returns: Numeric
Summary: Return the day from the date.
Keywords: date, extract, DAY, calendar
Examples: `day 20010314` => `14`

### dayfix (Date)
Syntax: `dayfix DateField`
Returns: Date
Summary: Reset the days in a date to the last day of the month if too high or to the first day of the month if too low.
Keywords: date, adjust, correct, end of month, fix
Examples: `dayfix MTDATE`

### daysdiffbusinessbond (Date)
Syntax: `daysdiffbusinessbond StartDate EndDate`
Returns: Integer
Summary: Subtract business days using the US Bond Market calendar.
Keywords: date, holiday, business
Examples: `daysdiffbusinessbond DATE_FIELD 20210112`

### daysdiffbusinessfederal (Date)
Syntax: `daysdiffbusinessfederal StartDate EndDate`
Returns: Integer
Summary: Subtract business days using the US federal Market calendar.
Keywords: date, holiday, business
Examples: `daysdiffbusinessfederal DATE_FIELD 20210112`

### daysminusbusinessbond (Date)
Syntax: `daysminusbusinessbond Date DayCount`
Returns: Date
Summary: Subtract business days using the US Bond Market calendar.
Keywords: date, holiday, business
Examples: `daysminusbusinessbond DATE_FIELD 5`

### daysminusbusinessfederal (Date)
Syntax: `daysminusbusinessfederal Date DayCount`
Returns: Date
Summary: Subtract business days using the US Federal Holiday calendar.
Keywords: date, holiday, business
Examples: `daysminusbusinessfederal DATE_FIELD 5`

### daysplusbusinessbond (Date)
Syntax: `daysplusbusinessbond Date DayCount`
Returns: Date
Summary: Add business days using the US Bond Market calendar.
Keywords: date, holiday, business
Examples: `daysplusbusinessbond DATE_FIELD 5`

### daysplusbusinessfederal (Date)
Syntax: `daysplusbusinessfederal Date DayCount`
Returns: Date
Summary: Add business days using the US Federal Holiday calendar.
Keywords: date, holiday, business
Examples: `daysplusbusinessfederal DATE_FIELD 5`

### db (Financial)
Syntax: `db Cost Salvage Life Period (Month)`
Returns: Numeric
Summary: Compute declining balance depreciation on an asset.
Keywords: depreciation, declining, balance, DB, asset
Examples: `db 1000000 100000 6 1 7` => `186083`

### ddb (Financial)
Syntax: `ddb Cost Salvage Life Period (Month)`
Returns: Numeric
Summary: Compute double declining balance depreciation on an asset.
Keywords: depreciation, double, declining, DDB, asset
Examples: `ddb 2400 300 10 1 2` => `480`

### ddiff (Date)
Syntax: `Date2 ddiff Date1`
Returns: Numeric
Summary: Actual days difference between two dates.
Keywords: DAYS
Examples: `CLOSEDATE ddiff PTDATE`

### ddiff360 (Date)
Syntax: `Date2 ddiff360 Date1`
Returns: Numeric
Summary: Number of days difference between two dates on a 30/360 basis. Calendar basis day count calculations according to Bond Market Association Uniform Practices/Standard Formulas (SF-44). This function does not distinguish between business days, holidays, and weekends.
Keywords: date, difference, days, 360, DAYS360
Examples: `FPDATE ddiff360 ORIGDATE`

### ddiffbus (Date)
Syntax: `Date2 ddiffbus Date1`
Returns: Numeric
Summary: Business days difference between two dates.
Keywords: date, difference, business, days, NETWORKDAYS
Examples: `20080216 ddiffbus 20080209` => `5`

### ddrop (Date)
Syntax: `ddrop DateField`
Returns: Date
Summary: Resets the days in a date to 01, makes the date a First of month date
Keywords: day, date, first, month, reset
Examples: `ddrop MTDATE`

### deb (Text)
Syntax: `deb TextField`
Returns: Text
Summary: Delete extraneous blanks from a character field.
Keywords: delete, blanks, whitespace, trim, clean
Examples: `deb ' Paul Smith '` => `Paul Smith`

### default (Miscellaneous)
Syntax: `default 'FieldNames' Expression`
Returns: Text/Numeric/Date/Boolean
Summary: Default the value of the entire field if the field(s) do not exist. The field list is evaluated from left to right.
Keywords: coalesce, fallback, first, non-blank
Examples: `default 'ORIGTERM' 360`

### defaultident (Miscellaneous)
Syntax: `defaultident 'FIELD1,FIELD2,FIELD3,...'`
Returns: Text
Summary: Return which field the default function will use.
Keywords: validate, field, exists, check, dictionary
Examples: `defaultident 'ABC,STATE1,CURBAL,MTD,RATE'` => `CURBAL`

### div (Arithmetic)
Syntax: `NumField1 div NumField2`
Returns: Numeric
Summary: Divide. If denominator is 0, result is zero (tolerant divide). Same as function 'divide' and 'zdiv'.
Keywords: divide, division, quotient, math, arithmetic
Examples: `RATE div 1200`

### dminus (Date)
Syntax: `Date1 dminus DaysCount`
Returns: Date
Summary: Subtract days from a date on an actual day count basis. If Date1 is not a legal date, result is 0.
Keywords: date, subtract, days, difference, math
Examples: `PTDATE dminus 10`

### dollarde (Financial)
Syntax: `Fraction dollarde FractionPrice`
Returns: Numeric
Summary: Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.
Keywords: dollar, decimal, fraction, DOLLARDE, convert
Examples: `32 dollarde 99.03` => `99.09375`

### dollarfr (Financial)
Syntax: `Fraction dollarde FractionPrice`
Returns: Numeric
Summary: Convert a dollar price, expressed as a fraction, into a dollar price expressed as a decimal number.
Keywords: dollar, fraction, decimal, DOLLARFR, convert
Examples: `32 dollarde 99.03` => `99.09375`

### dplus (Date)
Syntax: `Date1 dplus Days`
Returns: Date
Summary: Add days to a date on an actual day count basis. If Date1 is not a legal date, result is 0.
Keywords: date, add, days, increment, math
Examples: `ASOFDATE dplus 15`

### drop (Text)
Syntax: `NumChar drop Field1`
Returns: Text
Summary: Drop characters from the beginning (or end) of a field.
Keywords: RIGHT
Examples: `3 drop 'ABCDE'` => `'DE'`

### dropleft (Text)
Syntax: `NumChar dropleft TextField`
Returns: Text
Summary: Drop characters from the beginning of a field. Leading blanks will be omitted.
Keywords: left, right, replace
Examples: `3 dropleft 'ABCDE'` => `'DE'`

### dropright (Text)
Syntax: `NumChar dropright TextField`
Returns: Text
Summary: Drop characters from the end of a field. Trailing blanks will be omitted.
Keywords: left, right, replace
Examples: `3 dropright 'ABCDE'` => `'AB'`

### dtb (Text)
Syntax: `dtb TextField`
Returns: Text
Summary: Delete trailing blanks from a character field. Note: this function essentially minimizes the width of a character field.
Keywords: delete, trailing, blanks, trim, right
Examples: `dtb Name`

### dtm (Date)
Syntax: `dtm DateField`
Returns: Numeric
Summary: Convert a date to a 'month' serial number for date arithmetic. The result is the number of months since time 0.
Keywords: date, convert, months, serial, number
Examples: `(dtm PTDATE) minus (dtm FPDATE)`

### dtoq (Date)
Syntax: `dtoq DateField`
Returns: Text
Summary: Convert a date field to a character field showing the quarter.
Keywords: date, quarter, convert, format
Examples: `dtoq ORIGDATE`

### dupes (Miscellaneous)
Syntax: `(NumOccur) dupes AnyField`
Returns: Boolean
Summary: Flag multiple occurrences (duplicates). Note: This does not take into account any selection criteria or omitted loans.
Keywords: duplicates, duplicate, repeated, multiple, occurrence
Examples: `2 dupes LOANID`

### element (Text)
Syntax: `TextField element 'TextStr'`
Returns: Boolean
Summary: Check for existence of character(s) in a text string. Return 1 if true.
Keywords: contains, character, find, search
Examples: `PAYHIST element '345'`

### eom (Date)
Syntax: `eom DateField`
Returns: Date
Summary: Compute end of month from a date. Also handles leap years.
Keywords: EOMONTH
Examples: `eom PTDATE`

### eq (Relational)
Syntax: `LeftInput eq RightInput`
Returns: Boolean
Summary: Test if two values are exactly equal. Case-sensitive for text.
Keywords: equal, equals, same, match, compare, comparison
Examples: `RATE eq ORIGRATE`

### everyitem (Summary)
Syntax: `[MaxCount] everyitem AnyField`
Returns: Text
Summary: Return every item from a field
Keywords: all, each, list, enumerate
Examples: `everyitem STATE` => `'CA,VA,TX,PA,NY,MD,IL'`

### exist (Summary)
Syntax: `[ResultDesc] exist TextField SearchValues`
Returns: Boolean
Summary: Determine if a value exists within the whole field. 1 will be returned if any value in a comma separated list is found.
Keywords: exists, contains, find, search, present
Examples: `exist DEFCODE 'A1'`

### fdrop (Text)
Syntax: `SearchString fdrop TextField`
Returns: Text
Summary: If the first characters of the field match the text string, replace with blanks.
Keywords: first, drop, remove, strip, trim, prefix
Examples: `'999' fdrop '999234'` => `' 234'`

### fieldexists (Summary)
Syntax: `fieldexists 'FieldName'`
Returns: Boolean
Summary: Determine if a field exists.
Keywords: exists, present, available
Examples: `fieldexists 'CURBAL'` => `'Boolean'`

### fieldtype (Summary)
Syntax: `[ResultIfNotField|_'N/A'] fieldtype 'FieldName'`
Returns: Text
Summary: Determine field type; if field doesn't exist indicate what it is.
Keywords: type, data, inspect
Examples: `fieldtype 'CURBAL'` => `'Numeric'`

### first (Miscellaneous)
Syntax: `first TakeCount (TextField)`
Returns: Boolean
Summary: Flag, or select, first X number of loans in the database. Currently, this ignores the OMIT statements.
Keywords: top, initial, beginning, select, limit
Examples: `first 10`

### firstoccur (Relational)
Syntax: `firstoccur AnyField`
Returns: Boolean
Summary: Flag first occurrence of each item in a field.
Keywords: first, initial, occurrence, duplicate, unique
Examples: `firstoccur LOANID`

### floor (Arithmetic)
Syntax: `(Multiple) floor NumericField`
Returns: Numeric
Summary: Round down (truncate) a numeric field or round down to the nearest multiple of some factor.
Keywords: FLOOR.MATH
Examples: `floor 5.73` => `5`

### fmt (Miscellaneous)
Syntax: `FormatStr fmt NumField`
Returns: Text
Summary: Convert a numeric field to text. If the field is already text, nothing is done.
Keywords: format, convert, text, string, TEXT
Examples: `'I20' fmt LOANID`

### fname (Text)
Syntax: `fname TextField`
Returns: Text
Summary: Extract the first name from a field containing first name first and last name last.
Keywords: first, name, parse, extract, person
Examples: `fname BORROWER`

### fnb (Text)
Syntax: `fnb TextFld1 TextFld2 (TextFld3) ]`
Returns: Text
Summary: First non-blank item from a list of fields.
Keywords: first, non-blank, coalesce, default, fallback
Examples: `fnb LOANID ALTLOANID`

### fnf (Text)
Syntax: `fnf NameField`
Returns: Text
Summary: Put first name first.
Keywords: first, name, format, reorder, person
Examples: `fnf ',' remchar 'Smith, Steve'` => `'Steve Smith'`

### fntriv (Summary)
Syntax: `fntriv Field (SelectionStatement)`
Returns: Numeric
Summary: First non-blank or non-zero item in a field.
Keywords: first, non-blank, non-zero, coalesce
Examples: `fntriv LIEN2AMOUNT` => `0`

### fnz (Arithmetic)
Syntax: `fnz Field1 Field2 Field3`
Returns: Numeric
Summary: Return first non-zero value from a list of fields or expressions.
Keywords: first, non-zero, coalesce, default, fallback
Examples: `fnz 0 3 4` => `3`

### formatdate (Date)
Syntax: `'DateFmt' formatdate DateField`
Returns: Text/Numeric
Summary: Format a date as a character field, with the exception of converting to serial. Serial result will be numeric.
Keywords: date, format
Examples: `1 formatdate MTDATE`

### formatdate2 (Date)
Syntax: `'DateFmt' formatdate2 DateField`
Returns: Text/Numeric
Summary: Format a date by specification. Result is text and invalid dates return blank.
Keywords: date, format
Examples: `'d' formatdate2 MTDATE`

### fstrip (Text)
Syntax: `SingleChar fstrip TextField`
Returns: Text
Summary: Extract the first part of a field up to the first occurrence of a particular character. Useful for extracting the first name from a field.
Keywords: fname, bstrip, lnf
Examples: `',' fstrip NAME`

### fv (Financial)
Syntax: `(Freq) fv Rate Term Pmt OrigBal (Type)`
Returns: Numeric
Summary: Return the future value of periodic payments and a constant interest rate.
Keywords: future, value, FV, investment, annuity
Examples: `fv 9.5 180 840.86 100000` => `80521.97`

### ge (Relational)
Syntax: `NumField1 ge NumField2`
Returns: Boolean
Summary: Test whether the left argument is greater than or equal to the right argument.
Keywords: greater, equal, compare, comparison, at least, minimum
Examples: `RATE ge 8`

### getfield (Text)
Syntax: `'FileName' getField 'FieldName'`
Returns: Numeric/Date/Text
Summary: Get a field from another CAS file. The function does not test for key or row count.
Keywords: lookup, retrieve, field, external, file
Examples: `'c:\folder\filename.cas' getfield 'LOANID'`

### getlimitsjumbo (Financial)
Syntax: `(OrigDate) getlimitsjumbo ZipCode Units`
Returns: Numeric
Summary: Return the jumbo limit for a ZIP code.
Keywords: jumbo, conforming, limit, mortgage, ZIP
Examples: `getlimitsjumbo ZIPCODE UNITS`

### getlist (Text)
Syntax: `getlist ListName ColumnName [Delimiter]`
Returns: Text/Numeric
Summary: Extract values from a Data Table column and return as a delimited text string.
Keywords: list, data table, lookup, join, concatenate, delimiter, column
Examples: `getlist 'StateList' 'STATE'`

### grand (Summary)
Syntax: `(SelectionStatement) grand 'SummaryExpr'`
Returns: Numeric
Summary: Calculate the overall summary of all records. For use in frequency/tables reports. All grouping statements are ignored.
Keywords: total, overall, aggregate, summary, all
Examples: `grand 'total CURBAL'`

### gt (Relational)
Syntax: `NumField1 gt NumField2`
Returns: Boolean
Summary: Test whether the left argument is greater than the right argument.
Keywords: greater, larger, more, bigger, compare, comparison
Examples: `RATE gt 8`

### hash (Text)
Syntax: `(HashType) hash TextField1`
Returns: Text
Summary: Return a base64 hash representation of a text field.
Keywords: encrypt, encode, checksum, digest, security
Examples: `hash STATE`

### hasroundingerror (Numeric)
Syntax: `(MaxLevels) hasroundingerror NumericField`
Returns: Numeric
Summary: Check if a numeric field contains any floating-point rounding errors.
Keywords: precision, floating-point, rounding, error, accuracy, numeric, quality, isclose, allclose, numpy, python, excel, float, decimal
Examples: `hasroundingerror AMOUNT` => `1`

### high (Summary, Statistical)
Syntax: `high Field (SelectionStatement)`
Returns: Numeric
Summary: Return the highest / maximum / greatest value in a field or expression.
Keywords: maximum, max, greatest, largest, MAX
Examples: `high RATE`

### ibmstate (Miscellaneous)
Syntax: `ibmstate StateCode`
Returns: Text
Summary: Convert IBM State Codes ('01', '02', etc.) to standard 2-character postal codes.
Examples: `ibmstate '02'` => `'AZ'`

### ident (Summary)
Syntax: `ident TextFld`
Returns: Boolean
Summary: Test if all values in the field are the same.
Keywords: identical, same, constant, uniform, consistent
Examples: `ident STATE`

### if (Logical)
Syntax: `if (ConditionExp) (ThenExp) (ElseExp)`
Returns: Text/Numeric/Boolean/Date
Summary: Returns one value if a condition is true and another value if it is false.
Keywords: conditional, ternary, then, else, condition, IIF, case
Examples: `if (ORIGINATOR in 'BANKA') (ORIGDATE mplus 360) (MATURITY)`

### in (Relational)
Syntax: `LeftInput in RightInput`
Returns: Boolean
Summary: Test if a value exactly matches any item in a list. Case-sensitive.
Keywords: EXACT, list, match, case sensitive, contains
Examples: `STATE in 'NY,CT,NJ'`

### include (Relational)
Syntax: `NumField include Bound1 Bound2`
Returns: Numeric
Summary: Select values in an interval, including the bounds. The order of bounds makes no difference.
Keywords: between, roo, roc, rco, rcc
Examples: `RATE include 5 10`

### index (Text)
Syntax: `CharIndex index TextField`
Returns: Text
Summary: Extract characters from a text field by position.
Keywords: position, substring, extract, MID, chars
Examples: `1 2 7 8 9 index 'ABCDEFGHIJ'` => `'ABGHI'`

### invaliddate (Date)
Syntax: `invaliddate DateField`
Returns: Boolean
Summary: Check for an invalid date. Returns 1 if date is 0, blank, or outside the range 1900/01/01 to 2099/12/31.
Keywords: date, bad
Examples: `invaliddate 20010315` => `0`

### invalidzip (Miscellaneous)
Syntax: `invalidzip ZipCode State`
Returns: Boolean
Summary: Check if ZIP code and state are inconsistent. Returns 1 if invalid.
Keywords: ZIP, postal, state
Examples: `invalidzip '18704' 'PA'` => `0`

### ipmt (Financial)
Syntax: `ipmt Rate Period Nper OrigBal (Balloon)`
Returns: Numeric
Summary: Compute the interest payment for a particular period.
Keywords: interest, payment, IPMT, loan, mortgage
Examples: `ipmt 9.5 180 360 100000` => `639.08`

### irrcf (Financial)
Syntax: `(Freq|Guess) irrcf Flows`
Returns: Numeric
Summary: Calculate the internal rate of return of a series of cashflows. The first cashflow is typically negative as it represents the initial cost. The left argument defaults to 12, which indicates monthly cashflows. For annual cashflows, use 1.
Keywords: internal, rate, IRR, cashflow
Examples: `1 irrcf (-10) 11` => `10`

### isbusinessdaybond (Date)
Syntax: `isbusinessdaybond Date`
Returns: Boolean
Summary: Return 1 if the date is a holiday or holiday observance.
Keywords: date, holiday, business
Examples: `isbusinessdaybond 20211225` => `0`

### isbusinessdayfederal (Date)
Syntax: `isbusinessdayfederal Date`
Returns: Boolean
Summary: Return 1 if the date is a holiday or holiday observance.
Keywords: date, holiday, business
Examples: `isbusinessdayfederal 20211225` => `0`

### isfha (Financial)
Syntax: `(OrigDate) isfha Balance ZipCode Units`
Returns: Text
Summary: Determine whether a loan falls within the 2026 or 2027 FHA limits.
Keywords: FHA, conforming, limit, mortgage, loan
Examples: `isfha BALANCE ZIPCODE UNITS`

### isholiday (Date)
Syntax: `isholiday Date`
Returns: Text
Summary: Return the name of the US federal holiday.
Keywords: date, holiday, business
Examples: `isholiday 20211225` => `Christmas Day`

### isjumbo (Financial)
Syntax: `(OrigDate) isjumbo Balance ZipCode Units`
Returns: Text
Summary: Determine whether a mortgage conforms to the 2026 or 2027 limits according to Fannie Mae and Freddie Mac guidelines.
Keywords: jumbo, conforming, limit, mortgage, loan
Examples: `isjumbo BALANCE ZIPCODE UNITS` => `1st mortgage; current year`

### isroundingerror (Numeric)
Syntax: `(MaxLevels) isroundingerror NumericField`
Returns: Numeric
Summary: Identify which values in a numeric field have floating-point rounding errors.
Keywords: precision, floating-point, rounding, error, accuracy, numeric, quality, flag, isclose, allclose, numpy, python, excel, float, decimal
Examples: `isroundingerror AMOUNT` => `0 1 0 0 1 0`

### kurt (Statistical, Summary)
Syntax: `kurt NumField (SelectionStatement)`
Returns: Numeric
Summary: Kurtosis of a sample distribution.
Keywords: kurtosis, statistical, distribution, KURT
Examples: `kurt RATE`

### largest (Relational)
Syntax: `largest Count NumField (Category) (SelectionStatement)`
Returns: Boolean
Summary: Find the largest records in each category
Keywords: biggest, maximum, top, highest, greatest
Examples: `largest 10 CURBAL` => `Largest 10 loans in the database`

### lastoccur (Relational)
Syntax: `lastoccur AnyField`
Returns: Boolean
Summary: Flag the last occurrence of each item in a field. When a field value repeats two or more times, flags the last occurrence.
Keywords: last, final, occurrence, duplicate, unique
Examples: `lastoccur LOANID`

### le (Relational)
Syntax: `NumField1 le NumField2`
Returns: Boolean
Summary: Test whether the left argument is less than or equal to the right argument.
Keywords: less, equal, compare, comparison, at most, maximum
Examples: `RATE le 8.5`

### length (Text)
Syntax: `length TextField`
Returns: Numeric
Summary: Find the length of a string up to the last non-blank character
Keywords: LEN
Examples: `length 'ABC'` => `3`

### listin (Relational)
Syntax: `TextField listin TextStr1`
Returns: Boolean
Summary: 'listin' is similar to 'in', except 'listin' expects the left argument to be a text field with multiple values separated by commas. If the left argument contains only a single value, then 'listin' is equivalent to 'in'.
Keywords: contains, search, find, match, list, comma-separated
Examples: `ERRORLIST listin 'E1'`

### ljust (Text)
Syntax: `ljust TextField`
Returns: Text
Summary: Move text to the leftmost position. Leading blanks are moved to the end of the field.
Keywords: left, justify, align, pad
Examples: `ljust ' Steve '` => `'Steve '`

### lname (Text)
Syntax: `fname TextField`
Returns: Text
Summary: Extract the last name from a field that has the first name first and the last name last. Suffixes (JR, SR, II, III, IV, MD) are stripped out.
Keywords: last, name, surname, parse, extract, person
Examples: `lname BORROWER`

### lnf (Text)
Syntax: `lnf NameField`
Returns: Text
Summary: Put the last name first.
Keywords: last, name, first, format, reorder, person
Examples: `lnf 'Steve Smith' cat ','` => `'Smith, Steve'`

### log (Arithmetic)
Syntax: `(Base) log NumField`
Returns: Numeric
Summary: Return the logarithm of the argument.
Keywords: logarithm, natural, LOG, LN, LOG10, math
Examples: `log 1 plus RATE divide 1200`

### lookup (Miscellaneous)
Syntax: `(CurrentKey) lookup 'SourceName' ('KeyField') 'ReturnValue'`
Returns: Text
Summary: Populate a field by looking up values in another CAS file (the 'Lookup file') or data table (the 'Lookup table').
Keywords: search, find, retrieve, join, VLOOKUP, match
Examples: `PENALTY gt (STATE lookup 'c:\subdir\file.cas' 'STATE' 'MAXPENALTY')`

### lookupdatatable (Miscellaneous)
Syntax: `lookupdatatable TableName ColumnValues RowValues TableRowSource`
Returns: Text/Numeric
Summary: Look up a value in a 2D Data Table by matching column and row criteria
Keywords: lookup, table, two-dimensional, search, find, range, matrix
Examples: `lookupdatatable 'RateTable' TERM LTV 0`

### lookupdatatablecheck (Miscellaneous)
Syntax: `lookupdatatablecheck TableName ColumnValues RowValues TableRowSource`
Returns: Numeric
Summary: Check whether each pair of column and row values has a matching entry in a 2D Data Table
Keywords: lookup, table, two-dimensional, validate, check, range, match
Examples: `lookupdatatablecheck 'RateTable' TERM LTV 0`

### low (Summary, Statistical)
Syntax: `low Field (SelectionStatement)`
Returns: Numeric
Summary: Return the lowest, minimum, or smallest value in a field or expression.
Keywords: range, rangenz, high, lownz
Examples: `low (2 3 5 1 2)` => `1`

### lowercase (Text)
Syntax: `lowercase TextField`
Returns: Text
Summary: Convert all uppercase characters in a text field to lowercase.
Keywords: lower, case, text, convert, LOWER
Examples: `lowercase NAME`

### lownz (Summary, Statistical)
Syntax: `lownz NumField (SelectionStatement)`
Returns: Numeric
Summary: Smallest value of a field or expression that is greater than zero.
Keywords: range, rangenz, low, high
Examples: `lownz (2 3 0 5 1 2)` => `1`

### lt (Relational)
Syntax: `NumField1 lt NumField2`
Returns: Boolean
Summary: Test whether left argument is less than the right argument.
Keywords: less, smaller, fewer, lower, compare, comparison
Examples: `RATE lt 8.5`

### makebusinessdaybond (Date)
Syntax: `{NextOrPrev} makebusinessdaybond Date`
Returns: Date
Summary: Return the current or first US Bond Market business day.
Keywords: date, holiday, business
Examples: `makebusinessdaybond 20211225` => `20211227 (Monday)`

### makebusinessdayfederal (Date)
Syntax: `{NextOrPrev} makebusinessdayfederal Date`
Returns: Date
Summary: Return the current or first US federal business day.
Keywords: date, holiday, business
Examples: `makebusinessdayfederal 20211225` => `20211227 (Monday)`

### makechar (Miscellaneous)
Syntax: `('FmtStr') makechar NumField`
Returns: Text
Summary: Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.
Keywords: convert, text, string, character, format
Examples: `makechar LOANID`

### makedate (Date)
Syntax: `(DateFormat) makedate Field`
Returns: Date
Summary: Convert a text or numeric field to a date field using a specified date format. Any character except '1234567890' may be used as a delimiter. If a date format is not specified, CAS will make an intelligent guess.
Keywords: date, convert, parse, DATEVALUE, format
Examples: `makedate FIELD` => `Let CAS figure out the format`

### makenum (Miscellaneous)
Syntax: `(EuropeanFlag) makenum TextField`
Returns: Numeric
Summary: Convert a field from text to numeric, ignoring various symbols such as $ and %. If the field is already numeric, leave it alone. If the field contains erroneous data, make it 0. The makenum function will always default to US currency. For European currency, set the optional left argument to 1.
Keywords: convert, numeric, number, parse, VALUE
Examples: `makenum LOANID`

### maketext (Miscellaneous)
Syntax: `('FmtStr') maketext NumField`
Returns: Text
Summary: Convert a numeric field to a text field. Supplying a left argument will first make the field numeric. This might cause some values to be zero.
Keywords: convert, text, string, format, TEXT
Examples: `maketext LOANID`

### makeunique (Miscellaneous)
Syntax: `makeunique TextField`
Returns: Text
Summary: Make values in a field unique by appending 1, 2,3 ...etc.
Keywords: unique, distinct
Examples: `makeunique LOANID`

### makezip (Miscellaneous)
Syntax: `makezip ZipField`
Returns: Text
Summary: Convert a text or numeric field to a well-formatted 5 character ZIP code, adding leading zeros where necessary.
Keywords: ZIP, code, format, postal, pad
Examples: `makezip 5501` => `'05501'`

### map (Text)
Syntax: `TextField map MapValue [ToValues [Delimiter]]`
Returns: Text
Summary: Map field values to new values using one of three syntax forms.
Keywords: translate, convert, substitute, recode, switch, remap, replace, code, field codes, fieldcode
Examples: `OWNOCC map '1/P;2/S;3/S'`

### mapcount (Text)
Syntax: `mapcount TextField CountChar`
Returns: Numeric
Summary: Count character maps within a string. A 'map' is a consecutive string of the same character. For example, the string '011122210011' contains three '1' maps and one '2' map.
Keywords: count, consecutive, runs, pattern
Examples: `mapcount '01112221011' '1'` => `3`

### max (Arithmetic)
Syntax: `NumField1 max NumField2`
Returns: Numeric
Summary: Choose the greater of two values.
Keywords: high
Examples: `FLOOR max RATE plus MARGIN`

### maxfield (Summary, Statistical)
Syntax: `maxfield Field (SelectionStatement)`
Returns: Numeric
Summary: Alias for high. Return the largest value in a field or expression.
Keywords: high, max, maximum, field, largest
Examples: `maxfield RATE`

### mdiff (Date)
Syntax: `Date2 mdiff Date1`
Returns: Numeric
Summary: Months difference between two dates, ignoring days.
Keywords: DATEDIF
Examples: `1 plus MTDATE mdiff FPDATE`

### median (Summary, Statistical)
Syntax: `median NumField (Weight|SelectionStatement)`
Returns: Numeric
Summary: The middle value when the number of records is odd; the mean of the two middle values when the number of records is even.
Keywords: middle, statistical, central, MEDIAN, percentile
Examples: `median APPVAL`

### mersmin (Miscellaneous)
Syntax: `'OriganizationId' mersmin LoanID`
Returns: Text
Summary: Create a MERS System Mortgage Identification Number (MIN) as described in the MERS Procedures Manual - Release 11.0 - 5/23/05.
Keywords: MERS, MIN, mortgage, identifier, generate
Examples: `'9494567-' mersmin '012456789'` => `'9494567-0123456789-8'`

### middle (Miscellaneous)
Syntax: `middle NumField1 NumField2 NumField3`
Returns: Numeric
Summary: Get the middle value of three fields.
Keywords: mid, center, median, between, choose
Examples: `middle TERM RTERM 0`

### min (Arithmetic)
Syntax: `NumField1 min NumField2`
Returns: Numeric
Summary: Choose the lesser of two values.
Keywords: low
Examples: `ORIGBAL min CURBAL`

### minfield (Summary, Statistical)
Syntax: `minfield Field (SelectionStatement)`
Returns: Numeric
Summary: Alias for low. Return the smallest value in a field or expression.
Keywords: low, min, minimum, field
Examples: `minfield RATE`

### minus (Arithmetic)
Syntax: `NumField1 minus NumField2`
Returns: Numeric
Summary: Subtract one value from another.
Keywords: subtract, difference, math, arithmetic
Examples: `2 minus 2`

### mminus (Date)
Syntax: `Date1 mminus Term`
Returns: Date
Summary: Subtract months from a date. If DATE1 = 0, the result is 0.
Keywords: date, subtract, months, difference, EDATE
Examples: `MTDATE mminus ORIGTERM`

### mod (Arithmetic)
Syntax: `NumField1 mod NumField2`
Returns: Numeric
Summary: Return the remainder when the right argument is divided by the left argument.
Keywords: modulo, remainder, MOD, divide, residue, math
Examples: `3 mod 11` => `2`

### mode (Summary, Statistical)
Syntax: `mode AnyField (Weight) (SelectionStatement)`
Returns: Numeric
Summary: Return the most frequently occurring value (statistic). If more than one, choose the value which occurs first.
Keywords: most, frequent, common, MODE, statistical
Examples: `mode STATE`

### month (Date)
Syntax: `month DateField`
Returns: Numeric
Summary: Return the month from a date.
Keywords: date, extract, MONTH, calendar
Examples: `month ORIGDATE` => `3`

### monthname (Date)
Syntax: `monthname Date`
Returns: Text
Summary: Return the month name.
Keywords: Date
Examples: `monthname 20210601` => `June`

### mplus (Date)
Syntax: `Date1 mplus Term`
Returns: Date
Summary: Add a specified number of months to a date. If Date1 is not a legal date, the result is 0.
Keywords: date, add, months, increment, EDATE
Examples: `ORIDATE mplus ORIGTERM`

### mtd (Date)
Syntax: `mtd IntField`
Returns: Date
Summary: Convert months since time 0 to a date.
Keywords: date, convert, months, serial, number
Examples: `mtd MONTHS`

### ne (Relational)
Syntax: `LeftInputs ne RightInput`
Returns: Boolean
Summary: Flag unequal values.
Keywords: eq, in
Examples: `2 ne 1 2 3` => `1 0 1`

### next (Sequential)
Syntax: `(ItemNumber) next TimeSeries (Order) (Group|SelectionStatement)`
Returns: Numeric
Summary: Get the next (nth) ordered item. If ordering is not specified, get from the next physical record. If last item in group, result is 0 or blank.
Keywords: lag, lead
Examples: `next LOANBAL DATE LOANID`

### nnz (Arithmetic)
Syntax: `(ItemNumber) nnz NumField1 NumField2 (NumFieldN)`
Returns: Numeric
Summary: Get the nth non-zero item.
Keywords: nth, non-zero, select, index, pick, choose
Examples: `1 nnz VALUE1 VALUE2 VALUE3 VALUE4` => `¯2 nnz VALUE1:6`

### normdist (Statistical)
Syntax: `(CumulativeFlag) (Mean) (StdDev) normdist NumField`
Returns: Numeric
Summary: Return the normal cumulative distribution for the specified mean and standard deviation. If mean and/or standard deviation are not specified, calculates the sample mean and standard deviation from the data.
Keywords: normal, distribution, NORM.DIST, cumulative, probability, statistical
Examples: `normdist FIELD`

### norminv (Statistical)
Syntax: `norminv NumField`
Returns: Numeric
Summary: Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: normal, distribution, inverse, NORM.INV, probability, statistical
Examples: `normsinv .975` => `1.95996`

### normsdist (Statistical)
Syntax: `normsdist NumField`
Returns: Numeric
Summary: Return the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: standard, normal, distribution, NORM.S.DIST, probability, statistical
Examples: `normsdist 1.96` => `0.975`

### normsinv (Statistical)
Syntax: `normsinv NumField`
Returns: Numeric
Summary: Return the inverse of the standard normal cumulative distribution (mean = 0, standard deviation = 1).
Keywords: standard, normal, distribution, inverse, NORM.S.INV, statistical
Examples: `normsinv .975` => `1.95996`

### not (Relational)
Syntax: `not SelectionStatement`
Returns: Boolean
Summary: Reverse the values of a selection statement.
Keywords: boolean, logical, negate, inverse, reverse, opposite
Examples: `not STATE in 'NY,NJ,CT'`

### notlistin (Relational)
Syntax: `TextField1 notlistin TextField2`
Returns: Boolean
Summary: Return items in the field that are not in the specified list.
Keywords: contains, search, exclude, not in, filter
Examples: `FIELD notlistin 'A,B'` => `Equivalent expression`

### nper (Financial)
Syntax: `(DateOrDayCount) nper IntRate PandI OrigBal (Balloon) (Type)`
Returns: Numeric
Summary: Return the number of periods for an investment based on periodic constant payments and a constant interest rate.
Keywords: periods, NPER, payment, loan, investment
Examples: `nper 9.5 841 100000` => `359.6466596`

### npv (Financial)
Syntax: `Rate npv CashFlow1 CashFlow2 CashFlowN)`
Returns: Numeric
Summary: Compute the present value for varying monthly cash flows.
Keywords: net, present, value, NPV, cashflow
Examples: `6.25 npv 150 90 100 200` => `532.6332342`

### nra (Financial)
Syntax: `(Adjustment) nra RateAdjDate AsOfDate Freq`
Returns: Date
Summary: Compute the next rate adjustment date given any rate adjustment date as a reference point, an 'As Of Date', and a rate adjustment period.
Keywords: next, rate, adjustment, ARM, mortgage
Examples: `nra FRADATE PTDATE RFREQ`

### number (Sequential)
Syntax: `number`
Returns: Numeric
Summary: Number the records from 1 to N.
Keywords: sequential, row, number, index, counter
Examples: `number`

### numrecs (Miscellaneous)
Syntax: `numrecs`
Returns: Numeric
Summary: Return the total number of records in the database.
Keywords: count, records, total, rows
Examples: `numrecs`

### numtotext (Text)
Syntax: `(Precision) numtotext NumField`
Returns: Text
Summary: Convert a Numeric Field to a Text Field with full precision
Keywords: convert, text, string, numeric, precision, format
Examples: `numtotext RATE`

### nzmin (Arithmetic)
Syntax: `NumField1 min NumField2`
Returns: Numeric
Summary: Choose the smaller value, ignoring zeros.
Keywords: minimum, non-zero, ignore, zero
Examples: `PRPRICE nzmin PROPVAL`

### nzwa (Summary)
Syntax: `nzwa Field WeightField (SelectionStatement)`
Returns: Numeric
Summary: Compute the weighted average of a field or expression, excluding zeros.
Keywords: wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
Examples: `nzwa RATE CURBAL` => `Equivalent expression`

### nzwadate (Summary)
Syntax: `nzwa DateField (Weight) (SelectionStatement)`
Returns: Date
Summary: Calculate an 'average' date excluding zero.
Keywords: wa, wadate, Weighted Average, Average, Non-Zero, NonZero, Non-Zero Weighted Average, Non-Zero Weighted Avg, Non-Zero Weighted Avg, Non Zero Weighted Average, Non Zero Weighted Avg, Non Zero Weighted Avg
Examples: `nzwadate MATDATE CURBAL`

### occurrences (Miscellaneous)
Syntax: `occurrences InputField`
Returns: Numeric
Summary: Number of times a particular item occurs in a field
Keywords: count, frequency, times, appears
Examples: `occurrences '10001'` => `5`

### okdate (Date)
Syntax: `okdate DateField`
Returns: Boolean
Summary: Check for a valid date. Must be between 1900/01/01 and 2099/12/31
Keywords: date, validate, valid, check
Examples: `okdate 20010315` => `1`

### okphone (Miscellaneous)
Syntax: `okphone TextField`
Returns: Boolean
Summary: Test for valid phone numbers. The phone number field should be 12 characters wide in the form of: 570-963-2036. The delimiter (-) can be any character.
Keywords: phone, telephone
Examples: `okphone PHONENUMBER`

### okstate (Miscellaneous)
Syntax: `okstate StateField`
Returns: Boolean
Summary: Check for valid 2-character postal codes.
Keywords: state, validate, postal, code
Examples: `okstate 'PA'` => `1`

### or (Logical)
Syntax: `BoolExpr1 or BoolExpr2`
Returns: Boolean
Summary: The logical 'or' returns the Boolean value 1 if either or both arguments are true, and returns 0 otherwise.
Keywords: boolean, logical, either, union
Examples: `(RATE gt 7) or (ORIGRATE gt7)`

### partition (Sequential)
Syntax: `(PartitionCount) partition Weights`
Returns: Numeric
Summary: Partition a weighted list into approximately n equal parts
Keywords: split, group, weighted
Examples: `3 partition 65 34 38 21 33 1 91 78 39 72` => `3 2 1 3 1 2 1 2 2 3`

### payhistclean (Financial)
Syntax: `payhistclean PayString`
Returns: Text
Summary: Result is a paystring forced to be valid. A worst-case scenario is assumed.
Keywords: payment history, payhist
Examples: `payhistclean'000012500000'` => `001234500000`

### payhistmax (Financial)
Syntax: `payhistmax PayString`
Returns: Numeric
Summary: Maximum numeric digit.
Keywords: payment history, payhist
Examples: `payhistmax '000012500700'` => `7`

### payhistpaymentmade (Financial)
Syntax: `payhistpaymentmade PayString`
Returns: Text
Summary: Result is a corresponding string of 0's and 1's indicating if payment was made in that period or not. An invalid payment string yields an asterisk.
Keywords: payment history, payhist
Examples: `payhistpaymentmade '000000000000'` => `111111111111`

### payhistpaymentsmade (Financial)
Syntax: `payhistpaymentsmade PayString`
Returns: Text
Summary: Return a corresponding string indicating the number of payments made in each period. An invalid payment string yields an asterisk.
Keywords: payment history, payhist
Examples: `payhistpaymentsmade '000000000000'` => `111111111111`

### payhisttimes30 (Financial)
Syntax: `(Count) payhisttimes30 PayString`
Returns: Numeric
Summary: Result is the number of times 30 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes30 '00001220000000000'` => `3`

### payhisttimes60 (Financial)
Syntax: `(Count) payhisttimes60 PayString`
Returns: Numeric
Summary: Result is the number of times 60 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes60 '00111123000000000'` => `2`

### payhisttimes90 (Financial)
Syntax: `(Count) payhisttimes90 PayString`
Returns: Numeric
Summary: Result is the number of times 90 days or more delinquent in the last
Keywords: payment history, payhist
Examples: `payhisttimes60 '001111233300000000'` => `3`

### payhistvalidate (Financial)
Syntax: `payhistvalidate PayString`
Returns: Numeric
Summary: Result is a boolean indicating if the string is a valid payment history string or not.
Keywords: payment history, payhist
Examples: `payhistvalidate '000012500000'` => `0`

### pct (Summary)
Syntax: `pct InputField (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate a percentage across a row when used in a report, not up and down the column.
Keywords: pct, percent, percentacross, percentbycount, percentdown
Examples: `pct CURBAL (PROPTYPE in 'SF,SFD,SFA')` => `Percentage of owner-occupied properties`

### percent (Group)
Syntax: `percent Value (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate the percentage of the total of the current group.
Keywords: pct, percentacross, percentdown, percent, percentbycount
Examples: `percent CURBAL`

### percentacross (Summary)
Syntax: `percentacross InputField (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate a percentage across a row when used in a report, not up and down the column.
Keywords: pct, percent, percentacross, percentbycount, percentdown
Examples: `percentacross CURBAL (PROPTYPE in 'SF,SFD,SFA')` => `Percentage of owner-occupied properties`

### percentbybalance (Group)
Syntax: `percentbybalance Field (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate the percentage of the total balance of a group.
Keywords: percentbybalance, pct, percentacross, percentdown, percent, percentbycount
Examples: `percentbybalance CURBAL`

### percentbycount (Group)
Syntax: `percentbycount Field (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate the percentage of the total of the current group.
Keywords: pct, percentacross, percentdown, percent
Examples: `percentbycount CURBAL`

### percentc (Group)
Syntax: `percentc (NumField∣TextField) (BoolExpr1) (BoolExpr2)`
Returns: Numeric
Summary: Calculate the cumulative percentage of the total down a column of groups.
Keywords: percent, percentage, column, group, ratio
Examples: `percentc CURBAL`

### percentdown (Group)
Syntax: `percentdown Field (Numerator) (Denominator)`
Returns: Numeric
Summary: Calculate the percentage of the total of the current group.
Keywords: pct, percentacross, percentdown, percent, percentbycount
Examples: `percentdown CURBAL`

### phrasesearch (Text)
Syntax: `TextField phrasesearch SearchText`
Returns: Boolean
Summary: Search for an occurrence of any of the phrases in the right argument. Case will be ignored.
Keywords: find, search, contains, match, phrase
Examples: `NAME phrasesearch 'Adam A,Gram Parsons'` => `Search NAME for the phrase 'Adam A' and 'Gram Parsons'`

### plus (Arithmetic)
Syntax: `NumField1 plus NumField2`
Returns: Numeric
Summary: Function adds two values.
Keywords: add, subtract
Examples: `2 plus 2`

### pmt (Financial)
Syntax: `(Date) (DayCount) pmt Rate Term (OrigBal) (Balloon) (Type)`
Returns: Numeric
Summary: Compute principal and interest payment. Replaces pandi and pandi360.
Keywords: payment, PMT, principal, interest, loan
Examples: `pmt 9.5 360 100000` => `840.85`

### pmt1 (Financial)
Syntax: `(FreqOrDate( (DayCount) pmt Rate Term (OrigBal) (Balloon) (Type)`
Returns: Numeric
Summary: Compute principal and interest payment. Replaces pandi and pandi360.
Keywords: payment, PMT, principal, interest, loan
Examples: `pmt 9.5 360 100000` => `840.85`

### power (Arithmetic)
Syntax: `(Base) power Exponent`
Returns: Numeric
Summary: Raise a value to a power
Keywords: exponent, raise, POWER
Examples: `RATE power 2` => `Squaring function`

### ppmt (Financial)
Syntax: `ppmt Rate Period Nper OrigBal (BalloonOrType)`
Returns: Numeric
Summary: Compute principal payment for a particular period
Keywords: principal, payment, PPMT, loan, mortgage
Examples: `ppmt 9.5 180 360 100000` => `201.77`

### previous (Sequential)
Syntax: `(StepSize) previous InField (Order) (Group) (SelectStatement)`
Returns: Numeric
Summary: Get the previous (nth) ordered item. If ordering is not specified, get from the previous physical record. If first item in group, result is 0 or blank.
Keywords: lag, lead
Examples: `previous LOANBAL DATE LOANID`

### prevworkday (Date)
Syntax: `prevworkday DateField`
Returns: Date
Summary: Get the previous workday (excluding weekends and holidays).
Keywords: date, business, workday, previous, WORKDAY
Examples: `prevworkday 20050706` => `20050705`

### price (Financial)
Syntax: `price Cfy Cpr Rate Term`
Returns: Numeric
Summary: Price at loan level.
Keywords: bond, security, PRICE, yield, valuation
Examples: `price 8.25 6 9.5 360` => `107.8757204`

### propercase (Text)
Syntax: `propercase TextField`
Returns: Text
Summary: Convert to proper case. Capitalize all first letters following any non-alpha character.
Keywords: case, capitalize, text, convert, PROPER
Examples: `propercase NAME`

### ptile (Summary, Statistical)
Syntax: `ptile NumField nn (SelectionStatement∣Weight)`
Returns: Numeric
Summary: Find the nth percentile of a set of data. The 25th percentile is the first quartile; the 50th percentile is the median; the 75th percentile is the third quartile.
Keywords: percentile, decile
Examples: `ptile CURBAL 50` => `Median`

### pv (Financial)
Syntax: `(Freq) pv Rate Term PandI (Balloon) (Type)`
Returns: Numeric
Summary: Returns the present value of an investment; the total amount that a series of future payments is worth now.
Keywords: present, value, PV, investment, annuity
Examples: `pv 9.5 360 840.86` => `Standard 30 Year Mortgage Current Balance`

### ramp (Miscellaneous)
Syntax: `(Term) ramp Start (StepN|StepN|StepN) EndN`
Returns: Numeric
Summary: Ramp from starting point to ending point.
Keywords: linear, interpolate, gradient, range, scale
Examples: `ramp .2 5 1` => `0.2 0.4 0.6 0.8 1`

### randnum (Relational)
Syntax: `(Unique) randnum LowerBound UpperBound`
Returns: Numeric
Summary: Generate random numbers.
Keywords: random, number, generate, rand
Examples: `randnum 1 100` => `Random numbers from 1 to 100`

### random (Relational)
Syntax: `random TargetValue (Weight) (SelectionStatement|Grouping)`
Returns: Boolean
Summary: Generate a random sample of records.
Keywords: sample, select, rand, pick
Examples: `random 5`

### randpct (Relational)
Syntax: `randpct Proportion (Weight) (SelectionStatement∣Grouping)`
Returns: Boolean
Summary: Generate a random percentage of records.
Keywords: random, sample, percent, select
Examples: `randpct 10`

### range (Summary)
Syntax: `(Decorator) range NumField (FmtString) (Selection)`
Returns: Text
Summary: Return the formatted low and high range for a numeric field, optionally filtered by a selection vector.
Keywords: rangenz, low, lownz, high
Examples: `range NUMFIELD 'P<$>CF16.2'` => `$5.00 to $400.00`

### rangenz (Summary)
Syntax: `(Decorator) rangenz NumField (FmtString)`
Returns: Text
Summary: Returns the formatted low and high range for a numeric field. The low range will be the first value greater than zero.
Keywords: range, low, lownz, high
Examples: `rangenz NUMFIELD 'P<$>CF16.2'` => `-5.00 to 4.00`

### rank (Sequential)
Syntax: `(OrderDirection) rank Field`
Returns: Numeric
Summary: Order numeric items.
Keywords: ranking, order, sort, position, RANK
Examples: `rank FICO`

### rate (Financial)
Syntax: `rate Term PandI OrigBal (Balloon (Type))`
Returns: Numeric
Summary: Returns the interest rate per period of a loan or annuity for level cashflows (last payment may differ).
Keywords: interest, RATE, loan, payment, APR
Examples: `rate 360 841 100000` => `9.501998283`

### ratecon (Financial)
Syntax: `ratecon GivenYield GivenFrequency DesiredFrequency`
Returns: Numeric
Summary: Convert rate to bond equivalent yield, mortgage yield, or effective annual yield.
Keywords: rate, convert, yield, bond, equivalent
Examples: `ratecon MORTYIELD 12 2`

### ratio (Summary)
Syntax: `ratio (NumField∣TextField) (Numerator) (Denominator)`
Returns: Numeric
Summary: Produces the ratio of two percentages, where the numerator is the percentage:
Keywords: percentage, percent, ratio, fraction, divide, proportion
Examples: `ratio CURBAL (RATETYPE in 'A') (DELQ gt 1)` => `Expression producing ratio of numerator and denominator percentages`

### ratiototal (Group)
Syntax: `ratiototal NumField (SelectionStatement)`
Returns: Numeric
Summary: Ratio of row percentage to total percentage.
Keywords: percentage, percent, ratio, total, proportion
Examples: `ratiototal CURBAL (LTV>80)`

### rcc (Relational)
Syntax: `NumField rcc LowerBound UpperBound`
Returns: Boolean
Summary: Determines if field values fall within a numeric range, including the lower and upper bounds.
Keywords: roc, rco, roo, include, between
Examples: `RATE rcc 5 6`

### rco (Relational)
Syntax: `NumField rco LowerBound UpperBound`
Returns: Boolean
Summary: Determine if field values fall within a numeric range, excluding the upper bound.
Keywords: roo, rcc, include, between
Examples: `RATE rco 5 6`

### rec (Miscellaneous)
Syntax: `(LeftArg) ((GroupField rec SumFn)) RightArg`
Returns: Text/Boolean/Numeric/Date
Summary: Applies a summary function to each record in the group.
Keywords: record, apply, function, each, unique, key, group
Examples: `(ISSNAM rec mode) MOODID (PORT in 'D1')`

### recavg (Miscellaneous)
Syntax: `recavg NumField KeyField`
Returns: Numeric
Summary: Average for unique values of a key field.
Keywords: record, average, unique, key, mean, group, aggregate
Examples: `recavg CURBAL LOANID` => `Average for each LOANID`

### recfntriv (Miscellaneous)
Syntax: `KeyField recfntriv TextField`
Returns: Text
Summary: Combination of rec and fntriv. Get first non blank for all the records with the same key.
Keywords: first, non-blank, non-zero, record, unique
Examples: `LOANID recfntriv LOANPURP`

### recmax (Miscellaneous)
Syntax: `recmax NumField KeyField`
Returns: Numeric
Summary: Get the maximum value for all records with the same key.
Keywords: low, high
Examples: `recmax MTDATE LOANID`

### recmin (Miscellaneous)
Syntax: `recmin NumField KeyField`
Returns: Numeric
Summary: Get the minimum value for all records with the same key.
Keywords: low, high
Examples: `recmin MTDATE LOANID`

### recminnz (Miscellaneous)
Syntax: `recminnz NumField KeyField`
Returns: Numeric
Summary: Get the minimum value greater than zero for all records with the same key.
Keywords: low, high, recmin
Examples: `recminnz MTDATE LOANID`

### recnumber (Sequential)
Syntax: `(SortOption) recnumber KeyField`
Returns: Numeric
Summary: Assign group numbers to unique key values.
Keywords: number, group, sequential, count, group number
Examples: `recnumber STATE` => `1, 1, 1, 2, 2, 3 (for CT, CT, CT, FL, FL, GA)`

### record (Miscellaneous)
Syntax: `record RecordNumber`
Returns: Boolean
Summary: Select the nth Record
Keywords: select, nth, row, pick, index
Examples: `record 25`

### rectotal (Miscellaneous)
Syntax: `rectotal NumField KeyField`
Returns: Numeric
Summary: Total a field for unique values of a key field.
Keywords: record, total, sum, unique, key, group, aggregate
Examples: `rectotal CURBAL LOANID` => `Total balance for each LOANID`

### regexindex (Text)
Syntax: `(Limit) regexindex TextField SearchPhrase`
Returns: Numeric/Text
Summary: Locate the starting position(s) of one or more search matches.
Keywords: regex, regular, position, find
Examples: `regexindex EMAIL '@'`

### regexlength (Text)
Syntax: `Limit regexlength TextField SearchPhrase`
Returns: Numeric/Text
Summary: Return the length of each search match in the row.
Keywords: regex, regular, length, match
Examples: `regexlength TEXT '\b\w+\b'`

### regexmatch (Text)
Syntax: `(Limit) regexmatch TextField SearchPhrase`
Returns: Numeric
Summary: Return the number of matches for the row.
Keywords: regex, regular, match, count
Examples: `regexmatch PAYHIST '[XYZ]'`

### regexreplace (Text)
Syntax: `(Limit) regexreplace TextField SearchPhrase ReplaceWith (Parameter)`
Returns: Text
Summary: Replace search matches with replacement text. This function has special use cases that are enabled by changing the ResultRule parameter.
Keywords: regex, regular, replace, substitute
Examples: `0 regexreplace '123XXXXXXXXRRRGGG' 'X+R' 'R'` => `123RRRGGG`

### regexsearch (Text)
Syntax: `(Limit) regexsearch TextField SearchPhrase`
Returns: Text
Summary: Return string(s) that match regular expression search criteria.
Keywords: regex, regular, search, find
Examples: `0 regexsearch NAME '((?<!\w)WI\w+)|RO|ST'`

### remainingcount (Group)
Syntax: `remainingcount NumField`
Returns: Numeric
Summary: Record(s) remaining not including the current group.
Keywords: count, remaining, left
Examples: `remainingcount LOANID`

### remchar (Text)
Syntax: `(CharList) remchar TextField`
Returns: Text
Summary: Remove blanks or specified characters from a field, squeezing text to the left.
Keywords: remove, delete, strip, character, clean
Examples: `'-/%' remchar FIELDNAME`

### removenonalphanumeric (Text)
Syntax: `removenonalphanumeric TextField (code) (replaceChar) (keepChars)`
Returns: Text
Summary: Remove non-alphanumeric characters from a text field, replacing them with spaces.
Examples: `removenonalphanumeric '123-45-6789'` => `'123456789 '`

### removesinglequotes (Text)
Syntax: `removesinglequotes TextField`
Returns: Text
Summary: Remove single quotes from a text field.
Examples: `removesinglequotes ADDRESS`

### repeat (Text)
Syntax: `NumericField repeat TextField`
Returns: Text
Summary: Repeat a character or string by a specified number of times.
Keywords: REPT
Examples: `3 repeat 'X'`

### replacechar (Text)
Syntax: `replacechar TextField 'String1' 'String2'`
Returns: Text
Summary: Replace characters in a text field.
Keywords: replace, substitute, change, character, SUBSTITUTE
Examples: `replacechar LOANID '/' '-'`

### replacestring (Text)
Syntax: `replacestring FieldName SearchForString ReplaceWith`
Returns: Text
Summary: Find and replace a character string in a text field.
Keywords: replace, substitute, find, change, text
Examples: `replacestring DELQ '111' '369'`

### residue (Arithmetic)
Syntax: `NumField1 residue NumField2`
Returns: Numeric
Summary: Return the remainder when the right argument is divided by the left argument.
Keywords: remainder, modulo, MOD, divide, math
Examples: `3 residue 11` => `2`

### rjust (Text)
Syntax: `rjust TextField`
Returns: Text
Summary: Move text to the rightmost position. Trailing blanks are moved to the beginning of the field.
Keywords: right, justify, align, pad
Examples: `rjust 'Steve '` => `' Steve'`

### roc (Relational)
Syntax: `NumField roc LowerBound UpperBound`
Returns: Boolean
Summary: Determine if a field value falls within a numeric range, excluding the lower bound.
Keywords: roc, rco, roo, include, between
Examples: `RATE roc 5 6`

### rollbal (Financial)
Syntax: `rollbal CurBal Rate Pmt PayThruDate RollToDate (Code|DaysInMonth DaysInYear)`
Returns: Numeric
Summary: Roll balance forward or backward to a specified date. To round to the nearest penny on each iteration (useful for tying out with a servicer), use a left argument to specify the first roll-to dates for forward and backward rolling.
Keywords: roll, balance, forward, backward, mortgage
Examples: `rollbal 16500000 8.420 125936.42 20040701 20040801 2`

### roo (Relational)
Syntax: `NumField roo LowerBound UpperBound`
Returns: Boolean
Summary: Determine if a field value falls within a numeric range, excluding both bounds.
Keywords: roc, rco, rcc, include, between
Examples: `RATE roo 5 6`

### root (Arithmetic)
Syntax: `(RootValue) root NumField`
Returns: Numeric
Summary: Find the root of a value.
Keywords: square, cube, radical, math
Examples: `root NUMFIELD`

### rotate (Text)
Syntax: `(RotateCount) rotate TextField`
Returns: Text
Summary: Rotate or reverse the characters in a text field.
Keywords: reverse, flip, backwards, mirror
Examples: `rotate 'ABCDE'` => `'EDCBA'`

### round (Arithmetic)
Syntax: `(Multiple) round NumField`
Returns: Numeric
Summary: Rounds Y to the nearest multiple of X.
Keywords: rounding, ROUND, MROUND, nearest, math
Examples: `round 5.2 6.5 7.8` => `5 7 8`

### rounddown (Arithmetic)
Syntax: `(Multiple) rounddown NumericField`
Returns: Numeric
Summary: Round down (truncate) a numeric field or round down to the nearest multiple of some factor.
Keywords: FLOOR.MATH
Examples: `rounddown 5.73` => `5`

### roundup (Arithmetic)
Syntax: `(Multiple) roundup NumericField`
Returns: Numeric
Summary: Round up a number to the next highest integer or to the nearest multiple of some factor.
Keywords: CEILING.MATH
Examples: `roundup RATE`

### rsq (Summary)
Syntax: `Sample1 rsq Sample2`
Returns: Numeric
Summary: R-squared statistic between two fields.
Keywords: r-squared, correlation, regression, RSQ, statistical
Examples: `FICO rsq LTV`

### scale (Arithmetic)
Syntax: `MoveCount scale NumField`
Returns: Numeric
Summary: Move the decimal in a numeric field.
Keywords: multiply, decimal, adjust, math
Examples: `2 scale PANDI`

### sdev (Statistical, Summary)
Syntax: `sdev NumField (SelectionStatement)`
Returns: Numeric
Summary: Sample standard deviation from the mean.
Keywords: standard, deviation, statistical, STDEV, variance
Examples: `sdev RATE`

### sequence (Sequential)
Syntax: `sequence NumField`
Returns: Numeric
Summary: Order numeric items.
Keywords: order, sort, arrange, rank, sequential
Examples: `sequence STATE`

### skew (Statistical, Summary)
Syntax: `skew NumField (SelectionStatement)`
Returns: Numeric
Summary: Skewness of a sample distribution.
Keywords: skewness, statistical, distribution, SKEW
Examples: `skew RATE`

### sln (Financial)
Syntax: `sln Cost Salvage Life`
Returns: Numeric
Summary: Compute straight-line depreciation on an asset.
Keywords: depreciation, straight-line, SLN, asset
Examples: `sln 30000 7500 10` => `2250`

### smallest (Relational)
Syntax: `smallest RecCount NumField (Category) (SelectionStatement)`
Returns: Boolean
Summary: Find the smallest records in each category.
Keywords: minimum, bottom, lowest, least
Examples: `smallest 10 CURBAL`

### ss (Text)
Syntax: `CharField ss SearchPhrase`
Returns: Boolean
Summary: Search for partial text matches within a field. Case-insensitive.
Keywords: string, search, find, contains, locate, partial, substring, case insensitive, text, wildcard
Examples: `NAME ss 'PAUL'`

### startingcount (Group)
Syntax: `startingcount NumField`
Returns: Numeric
Summary: Records remaining, including the current group.
Keywords: count, starting, remaining, beginning
Examples: `startingcount LOANID`

### statetocode (Text)
Syntax: `statetocode State`
Returns: Text
Summary: Convert a full state name to a two-character state code.
Keywords: state, fips
Examples: `statetocode STATE`

### statetofips (Text)
Syntax: `statetofips State`
Returns: Text
Summary: Convert a two-character state code to a state FIPS code.
Keywords: state, fips
Examples: `statetofips STATE`

### statetoname (Text)
Syntax: `statetoname State`
Returns: Text
Summary: Convert a two-character state code to a full name.
Keywords: state, fips
Examples: `statetoname STATE`

### stringsort (Text)
Syntax: `(Delimiter) stringsort TextField Direction`
Returns: Text
Summary: Sorts delimited values within each row of a column. The sorting is case-insensitive.
Keywords: sort, order, arrange, alphabetize, delimited
Examples: `',' stringsort FIELD 1`

### substr (Text)
Syntax: `substr TextField StartPosition Length`
Returns: Text
Summary: Select a substring from a field. Note: if length is a field, the result will be padded with blanks.
Keywords: substring, extract, portion, MID
Examples: `substr PAYHIST 4 9`

### substrpos (Text)
Syntax: `substrpos TextField 'string' (StartPosition)`
Returns: Numeric
Summary: Locate the starting position of a substring in a field.
Keywords: position, find, locate, search, FIND, index
Examples: `substrpos 'ABC' 'BC'` => `2`

### sum (Summary)
Syntax: `sum Field (SelectionStatement)`
Returns: Numeric
Summary: Sum the values in a field or expression.
Keywords: SUM, SUMIF
Examples: `sum CURBAL`

### sumchars (Text)
Syntax: `TextField sumchars 'CharList'`
Returns: Numeric
Summary: Count the number of occurrences of particular characters in a field.
Keywords: count, character, occurrences, frequency
Examples: `PAYHIST sumchars '01'`

### sumdigits (Text, Numeric)
Syntax: `sumdigits TextField`
Returns: Numeric
Summary: Sum the individual digit characters (0-9) in a text string.
Keywords: sum, digits, total, parse, numeric, checksum
Examples: `sumdigits '01x34'` => `8`

### sumrnd (Arithmetic)
Syntax: `(RoundMultiple) sumrnd Field`
Returns: Numeric
Summary: Round values so that the sum of the rounded values equals the rounded sum. For example, this will ensure that numbers total 100%.
Keywords: sum, round, total, percentage
Examples: `sumrnd 42.35 38.45 19.20` => `42 39 19`

### table (Miscellaneous)
Syntax: `'TableName' table RowOrKey ColumnKey (RangeLookup)`
Returns: Text
Summary: Look up a value in a table based on row and column keys. If a row or column does not exist, pad with zero or blank. If only one key is specified, select from the dimension that has multiple items.
Keywords: lookup, matrix, two-dimensional, INDEX, retrieve
Examples: `'RATING' table 'AAA+' 'MOODY'`

### take (Text)
Syntax: `NumChar take TextField`
Returns: Text
Summary: Take characters from the beginning (or end) of a field.
Keywords: substring, extract, left, right, chars
Examples: `3 take 'ABCDE'` => `'ABC'`

### takeleft (Text)
Syntax: `NumChar takeleft TextField`
Returns: Text
Summary: Take characters from beginning of a field. Leading and trailing blanks will be omitted.
Keywords: left, right
Examples: `3 takeleft 'ABCDE'` => `'ABC'`

### takeright (Text)
Syntax: `NumChar takeright TextField`
Returns: Text
Summary: Take characters from end of a field. Trailing and leading blanks will be omitted.
Keywords: right, left
Examples: `3 takeright 'ABCDE'` => `'CDE'`

### tbilleq (Financial)
Syntax: `tbillyield SettlementDate MaturityDate Price`
Returns: Numeric
Summary: Return Bond-Equivalent yield on a treasury bill
Keywords: treasury, bill, yield, TBILLEQ, bond
Examples: `tbilleq 19990331 19990601 9.14` => `9.415`

### tbillprice (Financial)
Syntax: `tbillprice SettlementDate MaturityDate Price`
Returns: Numeric
Summary: Compute yield on a treasury bill
Keywords: treasury, bill, price, TBILLPRICE, bond
Examples: `tbillyield 20061115 20070223 97.569` => `8.97`

### tbillyield (Financial)
Syntax: `tbillyield SettlementDate MaturityDate Price`
Returns: Numeric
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
Returns: Numeric
Summary: Multiplication. If dyadic, performs multiplication If monadic, returns the sign of the right argument If argument is positive, returns 1, if zero, returns 0, and if negative returns -1.
Keywords: multiply, product, sign, math, arithmetic
Examples: `2 times 3` => `6`

### timestamp (Date)
Syntax: `timestamp FormatString`
Returns: Text
Summary: Returns current date/time according to user specified format.
Keywords: date, time, current, NOW, datetime
Examples: `timestamp 'd'`

### tochar (Miscellaneous)
Syntax: `(FormatString) tochar NumField`
Returns: Text
Summary: Convert a numeric field to a text field
Keywords: convert, text, string, character, format
Examples: `tochar LOANID`

### todate (Date)
Syntax: `DateFormat todate Field`
Returns: Date
Summary: Convert text or numeric data to dates.
Keywords: date, datetime, makedate, convert, excel, serial
Examples: `Y/M/D todate FIELD`

### today (Date)
Syntax: `today`
Returns: Date
Summary: Returns today's date.
Keywords: date, current, now, TODAY
Examples: `tochar LOANID`

### tokenmatch (Text)
Syntax: `(Token) tokenmatch TextField1 TextField2`
Returns: Text
Summary: Returns a comma-separated list of matching tokens from field 1 found in field 2.
Keywords: find, search, token, match
Examples: `',' tokenmatch SEARCHTERMS SEARCHFIELD`

### top (Summary)
Syntax: `ResultType top Count TextField (Weight) ((SelectionStatement))`
Returns: Text/Numeric
Summary: Returns statistics on the most frequently occurring records.
Keywords: frequency, most, common, popular, ranking
Examples: `1 top 3 STATE CURBAL`

### toprange (Summary)
Syntax: `ResultType toprange LowIndex HighIndex TextField (Weight) ((SelectionStatement))`
Returns: Text
Summary: Returns statistics on the most frequently occurring records for a range of positions.
Keywords: frequency, most, common, popular, ranking, range, subset
Examples: `2 toprange 2 4 STATE`

### toprangeselect (Relational)
Syntax: `toprangeselect LowIndex HighIndex TextField (Weight) ((SelectionStatement))`
Returns: Boolean
Summary: Returns a boolean selection of records matching a range of most frequently occurring values.
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean, range, subset
Examples: `toprangeselect 2 5 STATE`

### topselect (Relational)
Syntax: `topselect Count TextField (Weight) ((SelectionStatement))`
Returns: Boolean
Summary: Returns a boolean selection of records matching the top N most frequently occurring values.
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean
Examples: `topselect 3 STATE`

### topx (Summary)
Syntax: `ResultType topx Count TextField (Weight) ((SelectionStatement))`
Returns: Text/Numeric
Summary: Returns the top Nth of the most frequently occurring records.
Keywords: frequency, most, common, top, ranking
Examples: `1 topx 3 STATE CURBAL`

### topxselect (Relational)
Syntax: `topxselect Index TextField (Weight) ((SelectionStatement))`
Returns: Boolean
Summary: Returns a boolean selection of records matching the Nth most frequently occurring value.
Keywords: frequency, most, common, popular, ranking, selection, filter, boolean, nth
Examples: `topxselect 3 STATE`

### total (Summary)
Syntax: `total Field (SelectionStatement)`
Returns: Numeric
Summary: Sum the values in a field or expression.
Keywords: SUM, SUMIF
Examples: `total CURBAL`

### trim (Text)
Syntax: `trim TextField`
Returns: Text
Summary: Delete extraneous blanks from a character field.
Keywords: delete, blanks, whitespace, trim, clean, deb
Examples: `trim ' Paul Smith '` => `Paul Smith`

### uligenerate (Miscellaneous)
Syntax: `uligenerate LEIID`
Returns: Text
Summary: Generates a ULI with a check digit.
Keywords: ULI, generate, identifier
Examples: `uligenerate LEIANDIDFIELD`

### ulivalidate (Miscellaneous)
Syntax: `ulivalidate LEIIDCD`
Returns: Boolean
Summary: Checks if a ULI with a check digit is valid.
Keywords: ULI, identifier
Examples: `validzip '18510' 'PA'` => `1`

### uniqpct (Group)
Syntax: `uniqpct AnyField`
Returns: Text
Summary: Calculate the percentage of total unique items in each group.
Keywords: unique, percent, percentage, distinct, ratio
Examples: `uniqpct LESSEE`

### unique (Summary)
Syntax: `unique Field (SelectionStatement)`
Returns: Numeric
Summary: Number of unique items in a field.
Keywords: distinct, unrepeated, count
Examples: `unique NAME`

### uniquevals (Summary)
Syntax: `(MaxCount) uniquevals TextField (SortFlag)(Selection)`
Returns: Text
Summary: Lists all (or some) unique values.
Keywords: distinct, list, values, enumerate
Examples: `uniquevals PROPTYPE` => `'C,2F,SFD,PUD,4F,3F,OTH'`

### uppercase (Text)
Syntax: `uppercase TextField`
Returns: Text
Summary: Convert all lowercase characters to uppercase.
Keywords: upper, case, text, UPPER
Examples: `uppercase NAME`

### validdate (Date)
Syntax: `validdate DateField`
Returns: Boolean
Summary: Check for a valid date. Must be between 1900/01/01 and 2099/12/31.
Keywords: date, okdate
Examples: `validdate 20010315` => `1`

### validzip (Miscellaneous)
Syntax: `validzip ZipCode State`
Returns: Boolean
Summary: Tests for ZIP code and state consistency.
Keywords: ZIP, validate, postal, state
Examples: `validzip ZIP STATE`

### vlookup (Miscellaneous)
Syntax: `'TableArray' vlookup LookupValue 'IndexColumn' 'ResultColumn' (RangeLookup)`
Returns: Text
Summary: Searches for a value in one column of a table, then returns a value in the same row from another column.
Keywords: search, find, retrieve, VLOOKUP, vertical
Examples: `'DivScore' vlookup 1.5 'EUS' 'DIVSCORE'`

### wa (Summary)
Syntax: `wa Field WeightField (SelectionStatement)`
Returns: Numeric
Summary: Weighted average of a field or expression.
Keywords: negative, negative weight, weighted, average, mean, balance, SUMPRODUCT, statistical
Examples: `wa RATE CURBAL`

### wadate (Summary, Date)
Syntax: `(Option) wadate DateField Weight (SelectionStatement)`
Returns: Date
Summary: Calculate a weighted average date.
Keywords: weighted, average, date, balance, mean, maturity
Examples: `wadate MATDATE CURBAL`

### wal (Financial)
Syntax: `(CPR) wal IntRate Term (AmTerm) (Freq)`
Returns: Numeric
Summary: Calculates the weighted average life of a fixed-rate mortgage or bond.
Keywords: weighted, average, life, mortgage, bond
Examples: `wal 9.5 360` => `21.33763311`

### weekday (Date)
Syntax: `(Option) weekday Date`
Returns: Numeric
Summary: Return a number identifying the day of the week.
Keywords: date, day, week, WEEKDAY, calendar
Examples: `weekday 20000331` => `6`

### weekdayname (Date)
Syntax: `weekdayname Date`
Returns: Text
Summary: Return the day name.
Keywords: Date
Examples: `weekdayname 20210601` => `Tuesday`

### word (Text)
Syntax: `(Option) word TextField Delimiter Position`
Returns: Text
Summary: Extract a word or string from a character field.
Keywords: extract, parse, token, split
Examples: `word ADDRESS ',' N`

### wordcount (Text)
Syntax: `(Delimiter) word TextField`
Returns: Numeric
Summary: Count the number of words in a text field.
Keywords: count, words, tokens, parse
Examples: `wordcount ADDRESS`

### wordsearch (Text)
Syntax: `TextField wordsearch SearchString`
Returns: Boolean
Summary: Search for occurrences of any of the words in any of the items of the right argument. Case is ignored.
Keywords: find, search, contains, match, words
Examples: `NAME wordsearch 'Adam Smith,Gram Parsons'`

### xirr (Financial)
Syntax: `(Guess) xirr CashFlows Dates`
Returns: Numeric
Summary: Calculate the internal rate of return for a series of cash flows with dates.
Keywords: internal, rate, XIRR, cashflow
Examples: `20080101 20080301 20081030 20090215 20090401` => `DATES`

### xwal (Financial)
Syntax: `wal IntRate Term (AmTerm) (Freq) (AvgLife)`
Returns: Numeric
Summary: Calculate the weighted average life of a fixed-rate mortgage or bond.
Keywords: weighted, average, life, mortgage, bond, dates
Examples: `wal 9.5 360`

### year (Date)
Syntax: `year DateField`
Returns: Numeric
Summary: Return the year from a date.
Keywords: date, extract, YEAR, calendar
Examples: `year 20010314` => `2001`

### yearmonth (Date)
Syntax: `yearmonth DateField`
Returns: Numeric
Summary: Return the year and month (as a six digit integer) from a date
Keywords: date, YYYYMM, convert
Examples: `yearmonth ORIGDATE`

### yesno (Miscellaneous)
Syntax: `yesno BoolField`
Returns: Text
Summary: Convert a boolean field of 1s and 0s to 'Y's and 'N's.
Examples: `yesno MATCH`

### yield (Financial)
Syntax: `yield Price Cpr Rate Term`
Returns: Numeric
Summary: Calculate yield at the loan level.
Keywords: bond, security, YIELD, price
Examples: `yield 107.88 6 9.5 360` => `8.249366621`

### ymd (Date)
Syntax: `ResultCode ymd Date|(Year Month Day)`
Returns: Date/Numeric
Summary: Extract the year, month, or day from a date, or combine year, month, and day into a single date field.
Keywords: date, parse, extract, convert
Examples: `1 ymd ORIGDATE`

### zdrop (Text)
Syntax: `zdrop TextField`
Returns: Text
Summary: Replace leading zeros with blanks.
Keywords: zfill
Examples: `zdrop LOANID`

### zfill (Text)
Syntax: `zfill TextField`
Returns: Text
Summary: Zero fill text fields by replacing all blanks with 0's.
Keywords: zdrop
Examples: `zfill LOANID`

### zipdistance (Miscellaneous)
Syntax: `zipdistance ZipCode StartRadius EndRadius`
Returns: Text
Summary: Find ZIP codes (in this file) within a distance of this ZIP code.
Keywords: distance, proximity
Examples: `zipdistance ZIP 5 20`

### ziplookup (Miscellaneous)
Syntax: `ziplookup ZipCode 'LookUpField'`
Returns: Text/Numeric
Summary: Look up details about a ZIP code.
Keywords: ZIP, code, lookup, postal, state, POPULATION, HOUSEHOLDSPERZIPCODE, WHITEPOPULATION, BLACKPOPULATION, HISPANICPOPULATION, ASIANPOPULATION, HAWAIIANPOPULATION, INDIANPOPULATION, OTHERPOPULATION, MALEPOPULATION, FEMALEPOPULATION, PERSONSPERHOUSEHOLD, AVERAGEHOUSEVALUE, INCOMEPERHOUSEHOLD, LATITUDE, LONGITUDE, ELEVATION, STATE, STATEFULLNAME, AREACODE, CITY, CITYALIASNAME, COUNTY, COUNTYFIPS, STATEFIPS, TIMEZONE, DAYLIGHTSAVING, MSA, PMSA, CSA, CBSA, CBSADIV, CBSATYPE, CBSANAME, MSANAME, PMSANAME, REGION, DIVISION, CSANAME, STATEANSI, COUNTYANSI, STATECOFIPS, MULTICOUNTY
Examples: `ziplookup ZIPFIELD 'POPULATION'`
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
