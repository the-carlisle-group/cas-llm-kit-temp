# Using the CAS kit in an online chat (Gemini, Claude, ChatGPT)

This guide is for people who use a web or app chat and do not use VS Code. You upload one file, then ask for CAS help in plain English. You do not need to know CAS function names.

Menu names and limits change often, and they differ between free and paid plans and between company accounts. The steps below are the general path. If a button has a different name in your tool, look for the same idea.

## Before you start

1. Get the files from whoever manages the CAS kit. You need one bundle file:

   | File | Use it when |
   |------|-------------|
   | `CAS-LLM-Bundle-Lite.md` | You write expressions and the chat tool has a small context window, or the larger files are refused. |
   | `CAS-LLM-Bundle-Expressions.md` | You write expressions. |
   | `CAS-LLM-Bundle-Complete.md` | You also write scripts, and the tool can take a very large file. |

   Expressions help with the selection, summary and record formulas. Scripts are the CAS scripting language. If you are not sure, start with Lite.

2. Check your company policy. Do not paste confidential customer data into a public AI tool. Use made-up sample values.

3. If the tool refuses a `.md` file, make a copy and rename the copy to end in `.txt`. The content is the same.

## Claude (claude.ai)

Option A: one chat
1. Start a new chat.
2. Attach the bundle file with the attach (paperclip or plus) button.
3. Paste the start prompt from "Start prompt" below and send it.
4. Ask your question.

Option B: a Project (if your plan has Projects), best for repeated use
1. Create a Project, for example "CAS help".
2. Add the bundle file to the project's files (project knowledge).
3. In the project's instructions, paste the start prompt below.
4. Open a new chat inside the project each time you need CAS help. The file and instructions are already loaded.

Option C: a Skill (if your plan and settings offer Skills)
1. Ask whoever manages the kit for the `cas-language` skill as a zip file.
2. In Settings, look for Skills (it may be under Capabilities) and upload the zip.
3. Turn it on, then ask your CAS question in a normal chat.

## ChatGPT (chatgpt.com)

Option A: one chat
1. Start a new chat.
2. Attach the bundle file with the plus button.
3. Paste the start prompt from "Start prompt" below and send it.
4. Ask your question.

Option B: a Project, or a custom GPT (if your plan offers them), best for repeated use
1. Create a Project, or create a GPT, for example "CAS helper".
2. Add the bundle file as a project file, or as the GPT's knowledge file.
3. Paste the start prompt below into the project instructions, or the GPT's instructions.
4. Use that project or GPT each time you need CAS help.

Note: ChatGPT may search a large uploaded file for matching parts instead of reading all of it. This can miss the right function. If you get a wrong or invented function, use the Lite bundle, and ask: "Search the function catalog again and quote the entry you used."

## Gemini (gemini.google.com)

Option A: one chat
1. Start a new chat.
2. Add the bundle file with the plus or upload button.
3. Paste the start prompt from "Start prompt" below and send it.
4. Ask your question.

Option B: a Gem (if your account offers Gems), best for repeated use
1. Create a new Gem, for example "CAS helper".
2. Paste the start prompt below into the Gem's instructions.
3. Add the bundle file to the Gem's knowledge or files.
4. Open the Gem each time you need CAS help.

Gemini accepts very large inputs, so the Complete bundle is usually fine there. Limits depend on your plan.

## Start prompt

Paste this in the first message, or in the project, GPT or Gem instructions:

```
Use ONLY the attached CAS file. Read its first section, CAS-LLM-Instructions.md, and follow it for the whole conversation. Do not use syntax or functions from Python, Excel, SQL, JavaScript, R or any other language. Do not invent function, method, object or field names. If something is not in the attached file, say "not in the documentation" and ask me instead of guessing. I may not know the CAS function names: find the right function in the function catalog, and tell me which section of the file it came from. I cannot run CAS in this chat, so do not say the result was tested.
```

## Check that it loaded the file

Before you ask a real question, send:

```
How many functions does the function catalog in the attached file say it contains? Name the first section of the file.
```

A correct answer gives the number from the catalog heading and the first section name, `CAS-LLM-Instructions.md`. If the tool cannot answer, or answers with a general description, it did not read the file. Try the Lite bundle, a `.txt` copy, or start a new chat.

## Ask your question

Give your field names and a few sample values. Describe the result you want in plain English. For example:

```
In CAS, how do I get the top 5 states by total sales? My fields are STATE (text) and SALES (number).
```

More prompts are in `prompts/starter-prompts.md`.

## Check every answer

- The answer should name the CAS function it chose and the section it came from. If it does not, ask: "Which section of the file is this function from?"
- Watch for Python, SQL or Excel syntax: `>`, `=`, `IF(`, `VLOOKUP`, `for` loops, double quotes around text. CAS uses named functions such as `gt` and `eq` and single quotes. If you see these, say: "Use only CAS functions from the attached file."
- Test the result in CAS. The chat cannot run CAS. If it fails, paste back the exact error message and the expression, and ask for a fix.
- In a long chat the model can forget the rules. Start a new chat and attach the file again, or paste the start prompt again.
