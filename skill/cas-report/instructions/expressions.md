# Instruction set: CAS expressions

Apply the rules in `instructions/rules.md` first. This set adds the rules for writing CAS expressions (user functions).

## Method

1. Identify the intent: filter records, summarize, or calculate a value per record.
2. Identify the expression type: Selection (returns true/false per record), Summary (returns an aggregate), or Record (returns a value per record). The guide describes each type.
3. Find the function in `references/function-catalog.md` (search the summaries and keywords), then read its entry for the exact syntax, argument types and examples.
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
