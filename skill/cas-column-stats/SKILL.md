---
name: cas-column-stats
description: "Build a table of CAS column statistics (Description, Format, Expression) as tab-separated text that can be pasted straight into the Column Stats grid of a CAS report. Use when the user asks for column statistics, column stats, report columns or measures per bucket or break in a CAS report, Frequency or Edit Set. Use for adding columns to an existing report from a supplied dictionary. Not for full reports, JSON or individual formula questions."
---

Kit version: 2026-12-15-78c9340129

CAS documentation: 7.0 snapshot 4e40aab600. Build date (UTC): 2026-12-15.

Report JSON requires CAS 7.0.508 or later.

# CAS column statistics table

Read `instructions/rules.md` first. It holds the general CAS rules: use only the documentation, never guess. Then apply `instructions/expressions.md` to every expression. This set adds the rules for producing a table of column statistics that the user can copy and paste into the Column Stats grid in CAS.

## What column statistics are

A CAS report groups records into buckets (for example by STATE). Each column statistic is one measure calculated for every bucket. Each one needs three things: a Description (the column heading), a Format (how the number is displayed) and an Expression (a CAS summary expression). See `references/Content/HelpTopics/Column-Statistics.md`.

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

- Use formats documented below or in `references/Content/HelpTopics/Format-Strings.md` when available. Do not invent codes.
- Counts and whole numbers: `CI12` (integer with commas).
- Money totals: `CF16.2` (commas, two decimals). Make a total at least as wide as the field's own format, because a sum is larger than one value.
- Rates and ratios: use the field's own format, for example `F7.3`.
- Interest rates and coupons (fields such as `RATE`, coupon or WAC, and any `wa`, `avg`, `high`, `low` or `range` of them): default to three decimal places, for example `F7.3`, so 6.375 is not shown as 6.38. If the user's example or dictionary shows only two decimals for a rate, ask whether to follow that or use three. If you cannot ask, use three and say so in the assumptions.
- Percent from `pct`: `Q<%>F7.2` shows 45.12 as 45.12%.
- If a dictionary is available, start from the Format of the field and adjust as above.

## Expression

- Use only summary expressions from `references/function-catalog.md`. Read the entry for each function before you use it.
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
- If field names are missing, ask for a dictionary or the relevant names, types and formats. See `references/Content/HelpTopics/Data-Dictionary.md` for background.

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
