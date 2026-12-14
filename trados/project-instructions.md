---
title: "Project Instructions"
description: "A file in the Studio project folder with the client's instructions or a brief, sent with every AI task in the project and ranked above the memory bank."
---

*From v18/19.20.214.* Project instructions are a Markdown file you keep in the Studio project folder, written before the work starts: the client's instructions for this job, or a short brief on its purpose, its audience and anything sensitive. Every AI task in the project sends them, and they take precedence over the memory bank.

## Where the file goes

Put a file called `supervertaler-instructions.md` at the top of the Studio project folder, beside the `.sdlproj` file:

```
C:\Users\<username>\Documents\Studio 2024\Projects\PROJ-001\
├── PROJ-001.sdlproj
├── supervertaler-instructions.md
└── nl-BE\
```

Nothing needs the file to exist. Without it, no instructions are sent and nothing else changes.

Because the file lives in the project folder, it goes wherever the project goes: it is archived with the project, it travels when you copy or move the folder, and other tools can read and write it too. A project manager can write it before the job is handed out, with whatever tool the agency uses.

:::note
**Not the same as the bank's project notes.** A memory bank can also hold a file for one project, `projects\<project>.md` inside the bank (see [A file for one project](/trados/ai-assistant/super-memory/#a-file-for-one-project)). That file holds what was decided *during* the work, by you or a reviser, and lives with the client's bank. Project instructions are written *before* the work, live with the Studio project, and are managed outside the bank.
:::

## Instructions for one target language

A project into several languages can have a file per language beside the general one, named the way [memory bank language files](/trados/ai-assistant/super-memory/#files-for-one-target-language) are:

| File | Sent with work into |
| --- | --- |
| `supervertaler-instructions.md` | Every target language |
| `supervertaler-instructions.nl.md` | Any Dutch: nl-NL, nl-BE |
| `supervertaler-instructions.nl-BE.md` | Dutch (Belgium) only |

A job into nl-BE gets all three, in that order, and where they disagree the file for the variant wins over the file for the language, which wins over the general file. Files for other languages are not opened at all, so a folder can hold a file for every language of the project. When the target language is not known (the AI Assistant chat with no document open), only the general file is sent.

## What sends them

Every AI task that sends the memory bank also sends the project instructions:

* [Batch Translate](/trados/batch-translate/) and Translate active segment (Alt+T)
* [Proofread](/trados/ai-proofreader/), including Proofread active segment
* [Revise](/trados/revise/)
* [FuzzyFixer](/trados/fuzzyfixer/)
* The [AI Assistant chat](/trados/ai-assistant/chat/)
* [AutoPrompt](/trados/generate-prompt/)
* [Clipboard Mode](/trados/clipboard-mode/), in all three modes. Clipboard Mode leaves out the memory bank, but not the project instructions.

They are sent even when the memory bank is switched off in [AI Settings](/trados/settings/ai-settings/), or when the project has no bank: they belong to the project, not to your bank. **👁 Preview prompt** on the Batch Operations tab shows them where the AI sees them, and the Batch log names the file each time a batch starts or a Clipboard Mode text is copied.

**☰ Report** on the SuperMemory toolbar ends with a paragraph on them: which file goes with this project's AI tasks, or why none does (no file yet, a project folder that has moved, a file that is not UTF-8), and which files are for other languages and left out. See [The Report button](/trados/ai-assistant/super-memory/#the-report-button).

An AI assistant connected through the [MCP server](/trados/mcp-server/) gets them in two places:

* **`get_supermemory_context`** returns them where the prompts put them, with the file's path among the sources. With SuperMemory switched off it returns the instructions alone, since they are still sent.
* **`get_prompt_context`**, which an assistant uses to write a translation prompt for you, returns them as `projectInstructions`, so the prompt it writes does not repeat or contradict them.

## Where they rank

The instructions are written for this project, so they rank above the client's memory bank. The bank's project notes were recorded during the work, so they are newer and rank above the instructions. When two sources disagree, the AI follows the one higher in this list:

| Order | Source |
| --- | --- |
| 1 | **The bank's project notes** (`projects\<project>.md`) |
| 2 | **Project instructions** (`supervertaler-instructions.md`) |
| 3 | **The client's bank** – the active bank |
| 4 | **Your termbase** |
| 5 | **`_shared`** – your house defaults |
| 6 | **Translation memory matches** – references only |

In the prompt, the instructions have a heading of their own, **Project instructions**, with a short introduction saying what they are and that they take precedence over the memory bank. They come after the client's bank and before the project notes, so the prompt reads in the same order as the list, from least to most specific. Without a memory bank they stand on their own, under **PROJECT INSTRUCTIONS**.

## Editing them in Supervertaler

Click **Instructions** on the SuperMemory toolbar, at the top of the AI Assistant panel. The window shows:

* **File** – the general file and the file for this document's target language, plus any other instruction files in the folder. Each says whether it exists yet and which language it is for.
* **Path** – where the file is, so you can find it in File Explorer.
* What happens to the file: sent with every AI task, sent with this document's language, not sent because it is for another language, or not created yet.

**Create** makes a file that does not exist yet, with a heading and a short note to start from. The note is never sent, and a file left as Create made it sends nothing. **Save** writes your changes. **Open folder** opens the project folder.

The file is written the same way as memory bank files: its own line endings and encoding are kept, so an edit to one line changes one line, and the previous version is kept in your [data folder](/trados/data-folder/) under `backups\project-instructions`, never in the project folder. If the file was changed by someone or something else while you had it open, Supervertaler says so and asks before saving over it.

## Read fresh every time

Supervertaler reads the file again for every batch, every Alt+T, every chat message and every preview. An edit made in another editor while Studio is open is used by the next AI task; there is nothing to reload. If the project has moved, the file is looked for in the project's new folder the next time it is opened.

## Limits and problems

* **Size.** Up to 32,000 characters are sent, about 8,000 tokens, all instruction files together. A longer file is cut at the end of a line, and both the prompt and the Batch log say so, so the AI knows it has not seen everything. When several files share the limit, the most specific file is given room first.
* **Encoding.** The file must be UTF-8 (or UTF-16 with a byte-order mark, which Notepad calls "Unicode"). A file in another encoding is not sent; the Batch log and the Instructions window say why, so it can be saved as UTF-8.
* **A locked file.** A file that another program holds locked is not sent, and the Batch log says so. A file that is merely open in an editor is read normally.
* **No project folder.** A document opened without a project, or a server project with no local copy on this computer, has nowhere to keep the file, so nothing is sent.

## See also

* [Context layers](/trados/context-layers/) – everything that goes into a prompt, in order
* [SuperMemory](/trados/ai-assistant/super-memory/) – memory banks and the bank's project notes
* [Per-Project Settings](/trados/settings/project-settings/)
