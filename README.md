# CAS LLM Kit

Files that let an AI assistant write, explain and fix CAS expressions and scripts using the official CAS help, instead of guessing or using Python, SQL or Excel syntax.

You do not need to know CAS function names. Describe what you want in plain English, and the assistant searches a catalog of every CAS function to find the right one.

Built from CAS version <version> help, on <date>.

## What is in this repo

| Folder or file | What it is |
|----------------|------------|
| `bundles/` | One file to upload to an online chat. Three sizes: Lite, Expressions and Complete. Each holds the instructions, the guide and the function catalog. |
| `skill/cas-language/` | An Agent Skill for tools that support skills. Self-contained: it holds the instructions and a copy of the CAS documentation. |
| `skill/cas-column-stats/` | An Agent Skill that builds a table of column statistics you can paste into the Column Stats grid of a CAS report. See "Column statistics table". |
| `skill/cas-report/` | An Agent Skill that builds a complete CAS Report as JSON. Needs CAS 7.0.508 or later. See "Complete CAS Report (JSON)". |
| `rag/cas-help-chunks.jsonl` | The whole help split into chunks, for a vector store or search index. |
| `update-skills.cmd` | Windows script: double-click to update the installed skills in your user `.copilot\skills` folder. See "Updating the skills". |
| `online-chat-guide.md` | Step-by-step instructions for Claude, ChatGPT and Gemini in a browser. |
| `prompts/starter-prompts.md` | Copy-and-paste starter prompts. |
| `CAS-LLM-Instructions.md` | The standing instructions: use only the CAS documentation, do not use Python, Excel or SQL syntax, do not invent names. Already included in the bundles and the skill. |
| `instructions/` | Extra rules for expressions, scripting, debugging, column statistics and CAS Report JSON. Already included in the bundles and the skills. |

The bundles, skill and RAG file are generated from the CAS help. Do not edit them by hand.

## How to use it

Pick the option that matches your tool.

### Online chat (Claude, ChatGPT, Gemini)

Upload one bundle and ask in plain English. You do not need to know which functions or pages to use.

1. Download one file from `bundles/`. Use Lite if you are unsure.
2. Create a project or start a chat. If the tool has custom or project instructions, paste `CAS-LLM-Instructions.md` there.
3. Attach the bundle file. The first section of every bundle tells the assistant to follow the instructions.
4. Ask in plain English and include your field names and a few sample values. Example: "In CAS, how do I get the top 5 states by total sales? My fields are STATE and SALES."

Step-by-step instructions for each tool are in `online-chat-guide.md`. Starter prompts are in `prompts/starter-prompts.md`.

### Agent Skill (VS Code and other tools that support skills)

The tool reads only the skill's name and description until a CAS task comes up, then loads `SKILL.md` and opens the catalogs and help pages it needs. You do not paste instructions or pick files.

1. Download or clone this repo, then copy the whole skill folder (including `references/`) to where your tool looks for skills: `skill/cas-language` for general CAS help, and `skill/cas-column-stats` if you also want the column statistics table builder, and `skill/cas-report` if you also want the report builder. VS Code does not load skills from anywhere else, and it does not install them for you.
2. Where a tool takes an uploaded skill, zip the skill folder so that `SKILL.md` is inside it, and upload the zip.
3. Ask for CAS work in plain English.

Each skill folder is about 1.5 MB, mostly the help pages. Which tools load skills, and the install location and size limits for each, vary, so check your tool's documentation.

**VS Code: where to put the skill**

| Use | Folder |
|-----|--------|
| One project | `.github/skills/cas-language/` in the project |
| All projects | `.copilot/skills/cas-language/` in your user folder (Windows: `C:\Users\<you>\.copilot\skills\cas-language\`) |

The folder must be named `cas-language` (or `cas-column-stats` or `cas-report`), and `SKILL.md` must be directly inside it.

Windows Command Prompt (all projects). Replace the first path in each `xcopy` line with where you saved this repo. Run the second and third `xcopy` lines only if you want the column statistics and report skills:

```
mkdir "%USERPROFILE%\.copilot\skills"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-language" "%USERPROFILE%\.copilot\skills\cas-language"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-column-stats" "%USERPROFILE%\.copilot\skills\cas-column-stats"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-report" "%USERPROFILE%\.copilot\skills\cas-report"
dir "%USERPROFILE%\.copilot\skills\cas-language\SKILL.md"
```

`mkdir` reports an error if the folder already exists; that is harmless. The last line should list `SKILL.md`.

Then:
1. Start a new chat in VS Code (agent mode).
2. Type `/` and check that `cas-language` is in the list. If it is not, run **Chat: Open Customizations** and look under Skills, or run **Developer: Reload Window**.
3. Ask a CAS question, or start with `/cas-language`. Example: `/cas-language In CAS, how do I get the top 5 states by total sales? My fields are STATE and SALES.`

Instead of copying by hand, you can ask your own agent to do it. In agent mode, paste: "Clone https://github.com/the-carlisle-group/cas-llm-kit to a temporary folder, copy skill/cas-language to .github/skills/cas-language in this project, then delete the temporary clone."

### Column statistics table

The `cas-column-stats` skill writes a table of column statistics (Description, Format and Expression for each column) as tab-separated text with no header row. Copy it from the chat and paste it into the Column Stats grid of a CAS report.

With the skill installed, start with `/cas-column-stats`. Example:

```
/cas-column-stats By state, show the loan count, total current balance, weighted average rate and LTV by balance, average FICO score, and the share of balance that is 3 or more months delinquent.
```

The answer is a block like this (the fields are separated by tab characters):

```
Loan/Count	CI12	count LOANID
Current/Balance	CF16.2	total CURBAL
WA/Rate	F7.3	wa RATE CURBAL
WA/LTV	F7.2	wa LTV CURBAL
Avg/FICO	I5	avg FICO1
Pct/Delinquent	Q<%>F7.2	pct CURBAL (DELQ ge 3)
```

A slash in a Description starts a new heading line.

**Give it your fields.** You do not need to know field names. Paste your CAS data dictionary into the chat (one field per line: name, type, format, description, column heading) and the skill uses only the fields in it, and picks formats from it. If you do not paste it, the skill asks for the field names.

To copy the dictionary in CAS: open the **File** menu and click **Dictionary**. Click a column header to select the whole column, right-click and choose **Copy**, then paste it into the chat. The field names are the minimum. Copy the format, description and heading columns as well if you can, so the skill can pick the right formats and headings. See the Data Dictionary topic in the CAS help.

**In an online chat without skills,** the Expressions and Complete bundles include the same column statistics rules. Upload a bundle and ask for a column statistics table.

If the pasted table lands in one cell instead of filling the grid columns, your chat tool has turned the tabs into spaces. Use the code block's Copy button rather than selecting the text by hand. Always run the report in CAS to check the results.

### Complete CAS Report (JSON)

The `cas-report` skill writes a whole CAS Report as one block of JSON: title and output type, the column statistics shared by every item, and one Report Item for each field you want to break by. It follows the structure of a report saved by CAS. **It needs CAS 7.0.508 or later.** Older versions cannot read the JSON.

Start with `/cas-report`. The skill first asks which kind of report you want (CAS Report, standalone Cross Tab or standalone Multilevel Pooling) and describes each. Example:

```
/cas-report Excel report on my loans. Report-level columns: loan count, total current balance, weighted average rate, and LTV by balance. Break by STATE, by FICO score in 20 point steps, and by the top 10 zip codes. For STATE, also show the average age.
```

How column statistics work in the report:

- The columns you describe for every item are written once, at report level. Items use them without copying them.
- An item can add columns before or after the shared ones. In the example, STATE gets the average age as an extra column.
- An item can instead replace the shared columns with its own list.

The same skill also writes a standalone Cross Tab or Multilevel Pooling report as JSON (a report saved on its own, outside a CAS Report), for example `/cas-report standalone Cross Tab of STATE by DELQ with loan count and total balance`. A Cross Tab or Multilevel Pooling item in a CAS Report can run a saved one, if you give its name. A standalone report does not carry selection criteria, so set them in CAS.

Give the skill your data dictionary (see "Column statistics table") so it uses only your fields. A named Column Statistics object, Edit Set, Field Range or Page Layout in your CAS file is used only if you give its exact name. The skill does not run CAS; test the report before relying on it.

### Updating the skills

Skills are not updated automatically. To update, replace the installed folders with the new ones from this repo.

**Windows script (easiest).** Download `update-skills.cmd` from this repo and double-click it. It downloads the latest kit from GitHub and replaces `cas-language`, `cas-column-stats` and `cas-report` in `%USERPROFILE%\.copilot\skills` (the all-projects folder). It needs no git and no agent. If Windows shows a security warning, choose to run it anyway after checking the file contents, or open the file in a text editor to read it first. To use a repo you already have instead of downloading, run it from a command prompt: `update-skills.cmd "C:\path\to\cas-llm-kit"`. Then start a new chat or run **Developer: Reload Window**. It does not touch skills installed inside a project.

**By hand.** Get the latest repo (run `git pull` if you cloned it, or download it again). Delete the installed skill folders first, then copy the new ones, so that files removed in the new version do not stay behind. Then start a new chat or run **Developer: Reload Window**.

```
rmdir /S /Q "%USERPROFILE%\.copilot\skills\cas-language"
rmdir /S /Q "%USERPROFILE%\.copilot\skills\cas-column-stats"
rmdir /S /Q "%USERPROFILE%\.copilot\skills\cas-report"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-language" "%USERPROFILE%\.copilot\skills\cas-language"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-column-stats" "%USERPROFILE%\.copilot\skills\cas-column-stats"
xcopy /E /I /Y "C:\path\to\cas-llm-kit\skill\cas-report" "%USERPROFILE%\.copilot\skills\cas-report"
```

For a skill installed in a project, do the same in `.github/skills/` in that project.

**With your agent.** In agent mode, paste:

```
Update my installed CAS skills from https://github.com/the-carlisle-group/cas-llm-kit.
Clone it to a temporary folder. For each of skill/cas-language, skill/cas-column-stats and skill/cas-report:
delete the installed copy first (check .github/skills/ in this project and
~/.copilot/skills/), then copy the new folder to the same place. Then delete the
temporary clone and tell me which folders you replaced.
```

The agent needs permission to run terminal commands and may ask you to approve each one. Check the list of replaced folders at the end.

### Coding tools without skill support

Put a bundle in your project and add a line to your instructions file (for example `.github/copilot-instructions.md`, `AGENTS.md` or `CLAUDE.md`): "For anything about CAS, follow the instructions at the start of `CAS-LLM-Bundle-Expressions.md`." Use the Complete bundle if you also need scripts.

### Retrieval (RAG) and custom setups

Load `rag/cas-help-chunks.jsonl` into a vector store or search index. Each line is one JSON object with `id`, `type` (`guide`, `function`, `object`, `member`, `howto`, `help-topic`, `kb`), `title`, `source` and `text`. Function lines also carry `category` and `keywords`. Chunks are at most about 6,000 characters and each starts with its title and source, so they make sense on their own.

Use `CAS-LLM-Instructions.md` as the system prompt. Always include the guide and the function catalog in the prompt, because users do not know function names, and use retrieval for the detailed pages. For API use, send the instructions as the system prompt and add the guide and the relevant help pages to the request.

## Which bundle

| File | Use it for | Approx. size |
|------|------------|--------------|
| `CAS-LLM-Bundle-Lite.md` | Expressions, small context windows | 46K tokens |
| `CAS-LLM-Bundle-Expressions.md` | Expressions, with full function details | 75K tokens |
| `CAS-LLM-Bundle-Complete.md` | Expressions and scripts, very large context windows | 121K tokens |

Token counts are estimates. Pick the largest bundle your model's context window can hold with room left for the conversation.

## Rules for good results

- Give real field names, data types and a few sample values.
- Ask for one thing at a time.
- Ask the model to name the source file for each function it uses. Anything it cannot source is a guess.
- Test every result in CAS and paste back the exact error message if it fails. The model cannot run CAS.
- Start a new chat when the context gets long, and load the instructions again.

## Limits

- The assistant cannot run CAS. Always test the result in CAS.
- Results depend on the model and the tool. Some tools search a large file instead of reading all of it, which can miss the right function.
- Do not put confidential customer data in a public AI tool. Use made-up sample values.
- The kit is a snapshot of the CAS help. Use the latest release.

## Documentation

The CAS help is at https://www.carlislegroup.com/help/.

## License and support

<license, and the support contact>
