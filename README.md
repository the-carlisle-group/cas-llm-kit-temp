# CAS LLM Kit

Files that let an AI assistant write, explain and fix CAS expressions and scripts using the official CAS help, instead of guessing or using Python, SQL or Excel syntax.

You do not need to know CAS function names. Describe what you want in plain English, and the assistant searches a catalog of every CAS function to find the right one.

## What is in this repo

| Folder or file | What it is |
|----------------|------------|
| `bundles/` | One file to upload to an online chat. Three sizes: Lite, Expressions and Complete. |
| `skill/cas-language/` | An Agent Skill for tools that support skills. |
| `rag/cas-help-chunks.jsonl` | The whole help split into chunks, for a vector store or search index. |
| `online-chat-guide.md` | Step-by-step instructions for Claude, ChatGPT and Gemini in a browser. |
| `prompts/` | Copy-and-paste starter prompts. |

Built from CAS version <version> help, on <date>.

## Quick start

**Online chat (Claude, ChatGPT, Gemini)**
1. Download one file from `bundles/`. Use Lite if you are unsure.
2. Start a chat and attach the file.
3. Paste the start prompt from `online-chat-guide.md`.
4. Ask in plain English and include your field names. Example: "In CAS, how do I get the top 5 states by total sales? My fields are STATE and SALES."

**VS Code or another coding tool**
1. Copy `skill/cas-language` to `.github/skills/cas-language` in your project, or to your user skills folder.
2. Ask your CAS question in the chat.

**Custom setups**
Load `rag/cas-help-chunks.jsonl` into your vector store. Keep the instructions from `skill/cas-language/SKILL.md` in the system prompt.

## Which bundle

| File | Use it for | Approx. size |
|------|------------|--------------|
| `CAS-LLM-Bundle-Lite.md` | Expressions, small context windows | 46K tokens |
| `CAS-LLM-Bundle-Expressions.md` | Expressions, with full function details | 75K tokens |
| `CAS-LLM-Bundle-Complete.md` | Expressions and scripts, very large context windows | 121K tokens |

Token counts are estimates.

## Limits

- The assistant cannot run CAS. Always test the result in CAS, and paste back the exact error if it fails.
- Results depend on the model and the tool. Some tools search a large file instead of reading all of it, which can miss the right function.
- Do not put confidential customer data in a public AI tool. Use made-up sample values.
- The kit is a snapshot of the CAS help. Use the latest release.

## Documentation

The CAS help is at https://www.carlislegroup.com/help/.

## License and support

<license, and the support contact>
