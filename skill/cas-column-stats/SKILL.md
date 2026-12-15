---
name: cas-column-stats
description: "Build a table of CAS column statistics (Description, Format, Expression) as tab-separated text that can be pasted straight into the Column Stats grid of a CAS report. Use when the user asks for column statistics, column stats, report columns or measures per bucket or break in a CAS report, Frequency or Edit Set. Can use the CAS data dictionary the user pastes to pick fields and formats. Uses only the CAS documentation and function catalog, so it does not guess."
---

# CAS column statistics table

Read `instructions/rules.md` first. It holds the general CAS rules: use only the documentation, never guess. Then apply `instructions/expressions.md` to every expression. This set adds the rules for producing a table of column statistics that the user can copy and paste into the Column Stats grid in CAS.

## What column statistics are

A CAS report groups records into buckets (for example by STATE). Each column statistic is one measure calculated for every bucket. Each one needs three things: a Description (the column heading), a Format (how the number is displayed) and an Expression (a CAS summary expression). See `references/Content/HelpTopics/Column-Statistics.md`.

## Output: a tab-separated block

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

- Use only format strings documented in `references/Content/HelpTopics/Format-Strings.md`. Do not invent codes.
- Counts and whole numbers: `CI12` (integer with commas).
- Money totals: `CF16.2` (commas, two decimals). Make a total at least as wide as the field's own format, because a sum is larger than one value.
- Rates and ratios: use the field's own format, for example `F7.3`.
- Percent from `pct`: `Q<%>F7.2` shows 45.12 as 45.12%.
- If the user pasted a data dictionary, start from the Format of the field and adjust as above.

## Expression

- Use only summary expressions from `references/function-catalog.md`. Read the entry for each function before you use it.
- Typical ones: `count`, `total`, `avg`, `wa` (weighted average), `high`, `low`, `unique`, `median`, `pct`. Check the exact syntax in the catalog; do not rely on memory.
- A condition goes in parentheses after the field: `total CURBAL (DELQ ge 3)`.
- `pct` calculates the percentage across the row of a report, not down the column. Read its entry before you use it.
- Follow all rules in `instructions/expressions.md` (named operators, uppercase field names, single quotes, parentheses around negative constants).
- Use only field names the user gave you or that appear in their dictionary. Never invent a field.
- Code values such as owner-occupied or fixed-rate are data-specific. If you do not know which values the user's data uses, ask, or state the assumption after the block.

## The user's data dictionary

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
- If no dictionary was pasted and you need field names, ask the user for them, or ask them to paste the dictionary. The Data Dictionary topic is `references/Content/HelpTopics/Data-Dictionary.md`.

## Example

Request: "By state, show the loan count, total current balance, weighted average rate and LTV by balance, average FICO score, and the share of balance on loans 3 or more months delinquent."

Answer:

```
Loan/Count	CI12	count LOANID
Current/Balance	CF16.2	total CURBAL
WA/Rate	F7.3	wa RATE CURBAL
WA/LTV	F7.2	wa LTV CURBAL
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
- Do not use a function that is not in the catalog. If a measure cannot be built from the documented functions, leave it out of the block and say so below it.
