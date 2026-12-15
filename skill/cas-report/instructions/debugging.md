# Instruction set: fixing CAS errors

Apply the rules in `instructions/rules.md` first. This set adds the rules for fixing an expression or script that fails or gives a wrong result.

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
