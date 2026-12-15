# Starter prompts

Copy a prompt, replace the text in square brackets, and send it. If your tool does not load `CAS-LLM-Instructions.md` automatically, attach it (and the guide) in the first message.

Replace the example field names with your own. Give real field names and a few sample values; the model must not guess them.

## 1. Start of a chat (paste first if instructions are not loaded)

```
Use ONLY the attached CAS documentation (CAS-LLM-Instructions.md, the CAS Expression Language Guide, and the files in reference/). Do not use syntax or functions from Python, Excel, SQL, JavaScript, R or any other language. Do not invent function, method, object or field names. If something is not in the documentation, say "not in the documentation" and ask me instead of guessing. For each function or method you use, tell me which file it came from.
```

## 2. Find the function (you do not need to know CAS function names)

```
In CAS, how do I [describe what you want, in plain English or in Excel/SQL terms]?
Search the function catalog, tell me which function fits and why, and show an example with my fields: [field list]
```

## 3. Write a selection expression

```
Write a CAS selection expression that returns records where [describe the condition].
Fields: [FIELD1 (text), FIELD2 (numeric), FIELD3 (date)]
Sample values: [FIELD1: CA, TX; FIELD2: 125000, 98000]
```

## 4. Write a summary expression

```
Write a CAS summary expression that [for example: gives the balance-weighted average of RATE for records where STATE is CA].
Fields: [BALANCE (numeric), RATE (numeric), STATE (text)]
```

## 5. Write a record expression

```
Write a CAS record expression that creates [describe the new value] for each record.
Fields: [field list with types]
Sample input and expected output: [a few rows]
```

## 6. Write a script

```
Write a CAS script that [describe the steps].
Read Scripting-Rules.md and the help pages for every object and method you use.
Inputs: [file path, field names]
List the object and method pages you used.
```

## 7. Explain an expression or script

```
Explain this CAS [expression / script] in plain English, step by step. Say what type of expression it is. Use only the documentation. If any part is not in the documentation, say so.

[paste here]
```

## 8. Fix an error

```
This CAS [expression / script] fails. Using only the documentation, tell me the cause and give the corrected version. Change only what is needed.

Expression or script:
[paste here]

Exact error message:
[paste here]

Fields (name, type, sample values):
[paste here]

Expected result:
[describe]
```

## 9. Convert from another tool

```
Here is a formula from [Excel / SQL / Python]. Restate in plain English what it calculates. Then write it as a CAS [expression / script] using only the CAS documentation. If CAS has no documented way to do part of it, say which part and why.

[paste here]
```

## 10. Check an answer before you use it

```
Check the CAS [expression / script] below against the CAS Expression Language Guide (forbidden patterns, required patterns, checklist) and the help page for each function or method used. List every problem you find and every part you could not verify from the documentation.

[paste here]
```
