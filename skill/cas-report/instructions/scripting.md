# Instruction set: CAS scripts

Apply the rules in `instructions/rules.md` first. This set adds the rules for writing CAS scripts.

## Method

1. Read `references/Content/Scripting/HowTo/Scripting-Rules.md` before writing anything.
2. Find the objects you need in `references/scripting-object-catalog.md`.
3. For each object, check its entry for the methods and properties that exist and their syntax. Where a full page is available, read it for arguments, results and notes.
4. Write the script using only objects, methods and properties that have a page in the reference.
5. Check object names against the reserved-words list in Scripting-Rules.md before naming variables.

## Rules that are easy to get wrong

- Scripts are CAS scripting, not Python or JavaScript. Loops and conditions use colon control words such as `:For ITEM :In COLLECTION` ... `:EndFor`. Read `references/Content/Scripting/HowTo/Looping.md` and `references/Content/Scripting/HowTo/Conditions.md` before writing either, and do not use Python or JavaScript loop or `if` syntax.
- Create objects with `.New` and the argument the object's help page requires. Use `0` or `''` only when the page says no argument is required.
- Assignment uses `←`. Comments use `⍝`.
- Strings use single quotes. To put a single quote inside a script string, use four single quotes (`''''`).
- Separate method arguments with spaces. Do not use commas between arguments.
- Object names are reserved and cannot be variable names. Use names like `myString`, `loans`, `totalAmount`.
- Expressions inside scripts follow the expression rules in `instructions/expressions.md`: named functions, right-to-left evaluation, UPPERCASE field names.
- Text fields in a RecordSet hold a character matrix, not a list of strings. Use the Field and StringList pages to convert; do not compare a field value directly with a list of strings.
- Files opened by a batch shortcut can be read-only, so `Save` may not work there. Check the method page for notes like this.

## Do not

- Do not use a method because it exists on a similar object. Each object has its own list of methods.
- Do not invent object, method or property names. If a method is not in the object's folder, it is not documented.
- Do not mix the application's file paths with Python or shell conventions. Use the path style shown in the help examples.

## Answer format

```
Script:
<script>

What it does:
- <step>: <object.method> (source: <file>)

Inputs you need to supply:
- <file path, field name, ...>

Assumptions / not verified:
- <item or "none">
```
