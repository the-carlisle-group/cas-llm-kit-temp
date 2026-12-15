# CAS LLM Kit

Files that let an AI assistant write, explain and fix CAS expressions and scripts using the official CAS help, instead of guessing or using Python, SQL or Excel syntax.

You do not need to know CAS function names. Describe what you want in plain English, and the assistant searches a catalog of every CAS function to find the right one.

Built from CAS version <version> help, on <date>.

## What is in this repo

| Folder or file | What it is |
|----------------|------------|
| `bundles/` | One file to upload to an online chat. Three sizes: Lite, Expressions and Complete. Each holds the instructions, the guide and the function catalog. |
| `skill/cas-language/` | An Agent Skill for tools that support skills. Self-contained: it holds the instructions and a copy of the CAS documentation. |
| `rag/cas-help-chunks.jsonl` | The whole help split into chunks, for a vector store or search index. |
| `online-chat-guide.md` | Step-by-step instructions for Claude, ChatGPT and Gemini in a browser. |
| `prompts/starter-prompts.md` | Copy-and-paste starter prompts. |
| `CAS-LLM-Instructions.md` | The standing instructions: use only the CAS documentation, do not use Python, Excel or SQL syntax, do not invent names. Already included in the bundles and the skill. |
| `instructions/` | Extra rules for expressions, scripting and debugging. Already included in the bundles and the skill. |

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

1. Copy the folder `skill/cas-language` to where your tool looks for skills. For VS Code, put it at `.github/skills/cas-language/` in your project, or in your user skills folder to use it everywhere.
2. Where a tool takes an uploaded skill, zip the `cas-language` folder so that `SKILL.md` is inside it, and upload the zip.
3. Ask for CAS work in plain English.

The folder is about 1.5 MB, mostly the help pages. Which tools load skills, and the install location and size limits for each, vary, so check your tool's documentation.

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
