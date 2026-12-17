# CAS LLM Kit

Describe what you want in plain English. The kit gives an AI assistant CAS (Collateral Analysis System) help and examples so you do not need to know the function names.

## Start here

| What do you use? | First step |
|---|---|
| ChatGPT, Claude or Gemini in a browser | [Choose one bundle](#choose-a-bundle) and attach it to a chat. See the [online chat guide](online-chat-guide.md). |
| GitHub Copilot in VS Code on Windows | [Install or update all three skills](#copilot-on-windows) with one script. |
| Codex, Claude Code or another agent with skills | [Install skill folders](#agents-with-skill-support) for the tasks you need. |
| A coding tool without skills | [Point project instructions at one bundle](#projects-without-skills). |
| Nothing installed, just want to try it | [Open a Codespace](#try-it-online-codespaces) in your browser. |
| Enterprise search or retrieval | [Index the help chunks](#references-and-custom-setups). |

## Choose a bundle

Download one Markdown file, not the whole kit. On GitHub, open the file and choose **Download raw file**.

| Bundle | What it covers |
|---|---|
| [Quick Start](bundles/CAS-LLM-Bundle-Quick-Start.md) | Expressions only, with a compact function catalog. Start here for a formula. |
| [Lite](bundles/CAS-LLM-Bundle-Lite.md) | Expressions, Column Stats tables and report JSON. Start here for reports. |
| [Expressions](bundles/CAS-LLM-Bundle-Expressions.md) | Everything in Lite, with full function details. |
| [Complete](bundles/CAS-LLM-Bundle-Complete.md) | Everything in Expressions, plus CAS scripting. |

Attach the file and try this starter prompt:

> Follow the instructions in the attached CAS bundle. Use only documented CAS syntax. Search the catalog and cite the entry for each function. Ask rather than guess. Write a selection expression for records where CURBAL (numeric) is greater than 100000.

## Copilot on Windows

Use [update-skills.cmd](update-skills.cmd) for both first install and updates. It replaces all three CAS skills in `%USERPROFILE%\.copilot\skills` for all projects. It leaves project skills alone.

1. [Download main as a ZIP](https://github.com/the-carlisle-group/cas-llm-kit-temp/archive/refs/heads/main.zip) and extract it, or refresh your local clone.
2. Open Command Prompt in the folder containing the script. Run `update-skills.cmd "."` to use that folder, or `update-skills.cmd "C:\GitHub\cas-llm-kit-temp"` to use another local copy. Point to the repo root containing `skill`, not the ZIP.
3. Start a new chat in VS Code or run **Developer: Reload Window**. [Check the result](#verify-the-source).

Alternatively, download just the script and double-click it to install or update from `the-carlisle-group/cas-llm-kit-temp` on `main`. If that repository is not publicly accessible, use the local option above. Set `CAS_KIT_REPO` to `owner/repository` for a different source. The installer checks all three skills before replacing them and prints the installed version. Keep personal edits outside the managed folders.

## Agents with skill support

On GitHub, choose **Code > Download ZIP** and extract the repository, or use a local clone. Open [skill/](skill/) and choose one or more folders:

| Skill folder | Ask in plain English | Explicit command where available |
|---|---|---|
| [cas-language](skill/cas-language/) | Explain this CAS expression or fix my CAS script. | `/cas-language` |
| [cas-column-stats](skill/cas-column-stats/) | Build a CAS Column Stats table for loan count and total balance. | `/cas-column-stats` |
| [cas-report](skill/cas-report/) | Build CAS Report JSON with loan count and total balance by state. | `/cas-report` |

Copy each selected folder into a skills directory your agent reads. For example, use `.agents/skills/` in a Codex project, `.claude/skills/` in a Claude Code project or `.github/skills/` in a VS Code project. Keep `SKILL.md` directly inside each named folder alongside `instructions/` and `references/`.

If your tool requires a ZIP upload, compress just the selected skill folder, including its contents. On Windows, right-click the folder and choose **Compress to ZIP file**. Import that archive, not the whole repository.

Start a new session. A natural request may select the right skill automatically. To request it explicitly, use your agent's skill picker or syntax, for example `/cas-report` in Copilot or `$cas-report` in Codex, followed by your request. Command syntax varies. Neither automatic selection nor typing a command guarantees the skill was used.

## Projects without skills

Save your [chosen bundle](#choose-a-bundle) in the project. Add this to the instructions your tool reads (for example `AGENTS.md`, `CLAUDE.md` or `.github/copilot-instructions.md`). Replace the bracketed text with the actual relative path to that file:

> For every CAS task, read [path to chosen bundle] first and follow its instructions. Cite the CAS entries you use. If the file is unavailable or does not cover the task, tell me rather than guessing.

## Try it online (Codespaces)

A Codespace opens this repository in VS Code in your browser with the three skills already in place. Nothing is installed on your computer.

1. Sign in to GitHub. A free account works. Anonymous use is not possible.
2. Open this repository (`the-carlisle-group/cas-llm-kit-temp`) on GitHub and choose **Code > Codespaces > Create codespace on main**. If you start from github.com/codespaces instead, set the repository to `the-carlisle-group/cas-llm-kit-temp` and the branch to `main`.
3. Open Copilot Chat in the codespace and ask for a CAS expression or report. Copilot needs a Copilot plan, and the free plan has limits.

It uses a 2-core machine. Free GitHub accounts get a monthly allowance, and a codespace stops after 30 minutes idle. Usage counts against your own account. If the repository is private, you need access to it. A codespace cannot reach CAS on your computer, so the [Automation Listener](#automation-listener-experimental) is not available there.

## Verify the source

> Which CAS skill or bundle did you actually read? Give the kit version, documentation snapshot and build date. Quote the catalog entry for `total` and link to its online help. If you cannot access it, say so.

Compare the quote with the file. A matching quote checks access to that entry, not the correctness of an answer. Test results in CAS. If something fails, send the exact error and the input that caused it.

## Give the assistant your fields

In CAS, open **File > Dictionary**. Attach an approved dictionary file or paste the field names, types, formats, descriptions and headings. Ask the assistant to use only those fields. Follow your organization's data policy and use made-up sample values.

- **Column Stats:** Ask for tab-separated Description, Format and Expression with no header. Copy the block into the Column Stats grid. If it lands in one cell, use the block's Copy button to preserve tabs.
- **Reports:** Specify the shared columns and breakdowns. Reports default to HTML unless you request another output format. Give exact names for saved objects. CAS Report JSON requires CAS 7.0.508 or later. You can also request standalone Cross Tab or Multilevel Pooling JSON.
- **Downloads:** If your tool can create files, ask for a downloadable `.tsv` table or `.json` report. Otherwise ask for a single code block to copy.

## Automation Listener (experimental)

**Unreleased. Internal testing only.** The Automation Listener is not part of any released CAS version and may not be available in your CAS. It lets an agent that can read and write files run expressions, data pulls and reports against the file open in a live CAS session, instead of only writing them for you to test. Ignore this section unless a listener is running. See [instructions/automation-listener.md](instructions/automation-listener.md). It is installed with the skills but the assistant uses it only when you say a listener is running. A test-only demo dashboard built on it, with no validation made, is in [examples/cas-dashboard](examples/cas-dashboard/).

## References and custom setups

For new reports the assistant first asks which type you want. A CAS Report is recommended even for a single Cross Tab or Multilevel Pooling item: you can add more breakdowns later. Define shared columns once, then add or replace columns for a specific breakdown. Standalone reports are useful when run separately or referenced from several CAS Reports. Set standalone selection criteria in CAS.

> Build an Excel CAS Report with loan count and total current balance by STATE, by FICO in 20-point steps and by the top 10 ZIP codes ranked by balance. For STATE only, add average loan age.

See [starter prompts](prompts/starter-prompts.md) and [CAS help](https://www.carlislegroup.com/help/). For retrieval, index [CAS help chunks](rag/cas-help-chunks.jsonl), one JSON object per line. Use [CAS LLM Instructions](CAS-LLM-Instructions.md) as the system prompt and include the guide and function catalog alongside retrieved pages.
