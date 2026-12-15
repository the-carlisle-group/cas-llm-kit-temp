# Use CAS in an online chat

## Start here

For a single question, attach one bundle to a new chat. For repeated use, add it to a project. No skill installation is required.

| Download one file | Choose it for |
|---|---|
| [Quick Start](bundles/CAS-LLM-Bundle-Quick-Start.md) | Expressions only. Includes a compact function catalog. |
| [Lite](bundles/CAS-LLM-Bundle-Lite.md) | Expressions, Column Stats tables and report JSON. |
| [Expressions](bundles/CAS-LLM-Bundle-Expressions.md) | The same tasks as Lite, with full function details. |
| [Complete](bundles/CAS-LLM-Bundle-Complete.md) | Everything in Expressions plus CAS scripting. |

On GitHub, choose **Download raw file**. If your chat rejects Markdown, rename a copy from `.md` to `.txt`. If the file is too large, try the smallest bundle that covers your task.

## Attach the bundle

Use the plus or paperclip button in Claude, ChatGPT or Gemini. For repeated use, add the bundle to Claude Project knowledge, ChatGPT Project files or custom GPT knowledge, or Gemini Gem files, if available. Put the starter prompt in the corresponding instructions.

If your chat offers skill imports instead, see [skill downloads and setup](README.md#agents-with-skill-support). Ask naturally or select the skill explicitly if the tool allows it. Do not assume a slash command activated a skill.

## Starter prompt

Paste this in your first message or saved instructions:

> Read the attached CAS bundle and follow its instructions throughout this chat. Use only CAS syntax documented there. Look up functions in the catalog and cite the entries you use. Use only fields I supply in the chat or dictionary. If information is missing, ask me instead of guessing. Do not claim you ran CAS.

## Verify the source

> Which CAS file did you read? Quote the catalog entry for `total` and name the section where you found it. If you cannot read the file, say so.

Check the quote against the bundle. If it does not match, try a new chat with the file attached directly. Some tools search only parts of a file. A correct quote does not verify the whole answer.

## Ask in plain English

Attach a data dictionary or paste the relevant rows from **File > Dictionary** in CAS. Include field names, types, formats, descriptions and headings where available. Follow your organization's sharing rules. Do not upload confidential customer data. Use made-up examples.

- **Expression:** Write a CAS selection expression for loans with CURBAL (numeric) above 100000 and STATE (text) equal to 'NY'.
- **Column Stats:** Using my dictionary, give me loan count and total current balance. Return tab-separated Description, Format and Expression with no header for the CAS Column Stats grid.
- **Report:** Using my dictionary, create CAS Report JSON for an Excel report showing loan count and total current balance by state. CAS Report JSON needs CAS 7.0.508 or later.
- **Script:** Using Complete, explain the attached CAS script and identify the statement causing this error. Include the exact error message with your request.

If your chat can create files, add: "Give me a downloadable .tsv for the table or .json for the report. Otherwise put the result in one code block." Use the block's Copy button to preserve tabs when pasting into the grid.

Test the result in CAS. If it fails, paste the exact error and the failing expression or script. See [more starter prompts](prompts/starter-prompts.md).
