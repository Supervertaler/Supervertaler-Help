---
title: "SuperMemory"
description: ">-"
---

**SuperMemory** is where you write down the things about a client that you cannot look up: which term they insist on, which wording they rejected last time, how they want dates written, what the previous reviewer changed and why. A translation memory gives the AI your previous wordings and a termbase gives it approved pairs; SuperMemory gives it the *reasoning* – and reasoning is exactly what an AI cannot derive from the source text, so getting it wrong is a real error rather than a stylistic difference.

Knowledge lives in **memory banks**: one folder per client, domain, or job, which you switch between from the Supervertaler Assistant toolbar. SuperMemory is one of several [context layers](/trados/context-layers/) the assistant consults, alongside termbases, translation memories, document content and segment metadata.

## A bank is three files

Every bank contains the same three Markdown files, plus a folder for source material:

| File | What goes in it |
| --- | --- |
| `brief.md` | Who the client is and anything standing: language pair, register, house preferences, how far to trust the rest |
| `terminology.md` | Term decisions, **one table**, one row each |
| `style.md` | Prose rules and approved boilerplate – how things are phrased, rather than which term is used |
| `reference/` | Source material, unmodified: style guides, PDFs, glossaries. Never sent to the AI |

That is the whole structure. You are meant to open these files and edit them by hand – the **Open folder** button in the toolbar is there for exactly that, and **Settings → Library** shows every bank's files without leaving Trados (see [Seeing, renaming and deleting](#seeing-renaming-and-deleting)).

Any other Markdown file you put at the top of a bank – `figures.md`, say – is read too, under its own filename (from v18/19.20.183).

### Files for one target language

*From v18/19.20.206.* A bank can hold files written for one target language. Put the language code in the file's name, before `.md`:

| File | Sent with |
| --- | --- |
| `style.md` | Every job, as before |
| `style.nl.md` | Jobs into Dutch, whatever the variant |
| `style.nl-BE.md` | Jobs into Dutch (Belgium) only |
| `style.en-GB.md` | Jobs into English (United Kingdom) only |

So a bank – or `_shared` – can keep house conventions for several languages without every request carrying all of them.

- **A job into Dutch (Belgium) gets both** `style.nl.md` and `style.nl-BE.md`. Where the two disagree, the Belgian one wins.
- **With no document open** – in the chat, say – every language file is sent.
- **The code starts with a two-letter language code**, which may be followed by a region or script: `nl`, `nl-BE`, `en-GB` and `sr-Latn-RS` all work. Anything else, such as `notes.may.md`, stays an ordinary file and is sent with every job.
- **A code names one target language, not a pair.** `terminology.fr-nl.md` is read as French (Netherlands), so it is left out of jobs into Dutch. Language pairs are not added yet.
- **A bank without such files** works exactly as before.

The bank's [Report](#the-report-button) says which language files go with the open document and which are left out.

### Notes for the assistants only

*From v18/19.20.198.* A note about how to work a job rather than how to translate it – what to check before delivery, how to verify a termbase – can be kept out of translation. Put this at the very top of the file:

```
---
audience: assistant
---
```

The AI Assistant chat and the AI tools connected through the MCP server still read it; Batch Translate, Translate active segment, Preview prompt, SuperBench and AutoPrompt leave it out. See [AI Integration](/trados/ai-assistant/super-memory/ai-integration/#notes-for-the-assistants-only).

### A file for one project

*From v18/19.20.212.* A bank can hold notes for one Trados project only, in a `projects` folder inside the bank, named after the project:

```
acme-legal├── brief.md
├── terminology.md
├── style.md
└── projects    └── PROJ-001 Acme.md
```

- **It goes with that project's jobs only.** Other projects using the same bank never see it.
- **Where it disagrees with the rest of the bank, the project file wins.** The bank says how the client wants things done; the project file says what was decided for this job.
- **It is made the first time something is written to it** (see the next section), or you can make it yourself. Its name is the project's name as Trados shows it; characters Windows does not allow in a file name are replaced.
- **Settings → Library** lists it under the bank's **projects** folder, and the [Report](#the-report-button) says when the open project has one.
- **Instructions written before the work starts** (the client's instructions, or a brief) can instead go in the Studio project folder, where other tools can manage them and they are archived with the project. See [Project Instructions](/trados/project-instructions/) *(from v18/19.20.214)*; this file ranks above them.

### Approved banks: Supervertaler does not write to them

*From v18/19.20.212.* If a bank holds only rules your client has signed off, you may not want Quick Add or *Add segments* adding to it in the middle of a job. Mark the bank as approved by putting this at the very top of its `brief.md`:

```
---
approved: true
---
```

From then on Supervertaler does not change the bank's files:

| What | Goes to |
| --- | --- |
| [Quick Add](/trados/ai-assistant/super-memory/quick-add/) | A row in the project file, `projects\<project>.md`, with scope `project` |
| [Add segments to SuperMemory](/trados/ai-assistant/super-memory/add-segments/) | The project file, under **Reference translations** |
| Quick Add's *Save as background reference instead*, **Harvest changes**, saving a chat answer to the memory bank, FigureLens's `figures.md` | Nothing: they are refused, saying why. Choose another bank for them |

The bank is still read exactly as before, project file included. You can go on editing its files yourself, in **Settings → Library** or any editor; the mark only stops Supervertaler. Remove the lines, or write `approved: false`, to lift it. Quick Add and *Add segments* need a document of the project open, since the project's name is the file's name. `_shared` cannot be marked approved, and has no project files.

So a reviser can approve the bank once the client has signed it off, and whatever turns up during a job collects in that job's file, where it can be checked and then moved into the bank, or left behind.

### Why terminology is a table

A table is the format in which a *wrong* entry is findable. You can scan a hundred rows in half a minute and spot the one that says the wrong thing; you cannot do that with a hundred files. Since the only reason to keep notes is that you can check them, the format that makes checking possible is the one that matters.

```markdown
| Source | Target | Scope | Note |
|---|---|---|---|
| voorkeursvorm | preferred embodiment | domain | Not "preferred form" – term of art |
| drager | wearer | project | **Never** "carrier" |
```

**Scope** says how far a row travels – `project`, `client`, or `domain`. It doubles as a promotion queue: a row that turns out to hold for a *second* client belongs in the shared bank.

### `reference/` is the audit trail

Everything in the three files is *derived* from something – a style guide, a review round, a conversation. Keeping the original in `reference/` is what lets you check a rule that looks wrong and find out whether it was mis-derived or the source really does say that. Nothing reads this folder automatically, and that is deliberate.

## The `_shared` bank

Alongside whichever bank is active, Supervertaler always loads a bank called **`_shared`**. It holds the defaults that are true of *your* work rather than of any one client: house style, domain conventions, jurisdictional rules.

**Where they disagree, the active bank wins.** That is what a client bank is for – `_shared` says how you normally translate, and the client says how this one insists on it being done. The AI is told which layer is which, so it can apply the override rather than average the two.

For the full order – the bank, your termbase, `_shared` and translation memory matches – see [Which source wins](/trados/ai-assistant/super-memory/ai-integration/#which-source-wins).

A rule earns its place in `_shared` once it has held across more than one client. Until then it stays in the bank where you found it, tagged in the Scope column. Promote by *moving* the row, not copying it, or the two drift apart.

**`_shared` is made for you** *(from v18/19.20.201)*. When Trados Studio starts and there is no `_shared` bank, Supervertaler makes one – in your team folder, if you use one – with a starting `brief.md`, `terminology.md` and `style.md`, so it is in the Memory Bank dropdown and in **Settings → Library** from the start. It sends nothing to the AI until you write something in it. A `_shared` bank you already have is left exactly as it is, including any file you deleted from it. Supervertaler for memoQ makes it the same way, from v0.1.26.

The name is reserved: typing `_shared` into *+ New memory bank…* gives you the shared bank, not a client bank, and leaves the active bank as it was. Before v18/19.20.201 nothing made `_shared`, and the dialog stripped the underscore, making an ordinary bank called `shared` that does nothing – so on an earlier version, use **Open folder**, go up one level to `memory-banks\` and create a folder called `_shared` yourself.

You never have to select `_shared` to use it – it is loaded on top of whichever bank is active. Select it only when you want to edit your defaults.

**A project with no bank of its own gets `_shared` too** *(from v18/19.20.208)*. When a project has no memory bank, the Memory Bank dropdown shows **(no project bank)**, and `_shared` is sent on its own: with Batch Translate, Translate active segment (Alt+T), Proofread, the chat and AutoPrompt, and to an AI assistant asking through the [MCP server](/trados/mcp-server/) (`get_supermemory_context`). Before v18/19.20.208 the dropdown and the chat said the shared bank was in use, but on most computers nothing from it was sent for such a project. What you will notice:

- **Your house rules are followed on such projects** – terminology, style, the files for the target language – where they were not before.
- **Requests there are larger** by the size of your shared bank. A shared bank over about 8,000 tokens is narrowed to what each document needs, as any large bank is.
- **The Report says so**, where it used to say only that the bank did not exist.
- **Nothing is sent** with **Include SuperMemory knowledge base in AI context** unticked, as before.
- **Projects with a bank of their own are unchanged.**

**Nothing is written into a bank you did not choose** *(from v18/19.20.211)*. On such a project, whatever saves into the project's bank – FigureLens, **Harvest changes**, saving a chat answer to the memory bank, Quick Add and *Add segments to SuperMemory* – first asks which bank: create the one named after the project, use an existing one, or cancel. An AI assistant's `get_tracked_changes` with `save` is refused until a bank is chosen. Before, these went into a bank called `default`, which they created. A bank you named `default` yourself is an ordinary bank and works as before.

**To take a project's bank away again**, pick **(no project bank)** at the top of the Memory Bank dropdown *(from v18/19.20.211)*: only `_shared` is read from then on, and anything you save asks first. If a bank is named after the project, it is picked again the next time the project is opened; rename it if the project should stay without one. To send no SuperMemory at all, for every project, untick **Include SuperMemory knowledge base in AI context** in AI Settings.

**Quick Add says so when it is about to write to `_shared`** *(from v18/19.20.211)*: the line under the bank list reads “sent with every job, for every client”, because `_shared` goes with every project. Pick the client's bank instead for anything that is true of one client only.

## Banks

### Where they live

```
D:\Supervertaler\memory-banks\
├── _shared\          ← always loaded, alongside the active bank
│   ├── brief.md
│   ├── terminology.md
│   └── style.md
├── acme-legal\
│   ├── brief.md
│   ├── terminology.md
│   ├── style.md
│   └── reference\
└── pharma\
    └── …
```

### Switching

The **Memory Bank** dropdown lists every bank it finds. It sits in the **SuperMemory** bar at the top of the Supervertaler Assistant panel, above the tabs, so it is in view whichever tab you are on *(from v18/19.20.200; before that it was inside the Chat tab)*. Switching is immediate – the next chat turn, batch translation, proofread and Alt+T translation all use the new bank, no restart, and your chat history is preserved. The choice persists across Trados sessions.

### Creating

Pick **+ New memory bank…** at the bottom of the dropdown, give it a short name (lowercase letters, digits, hyphens, underscores), and it is created with the three files and a `reference/` folder already in place, each file carrying its headings and a line explaining what belongs in it. The new bank becomes the active one. A file is not sent to the AI until you write something of your own in it, so an empty new bank costs nothing.

You do not need to create `_shared` this way: it is made for you (see [The `_shared` bank](#the-_shared-bank)).

**A name may start or end with an underscore** *(from v18/19.20.216)*. The list of banks sorts such names after the others, so a name like `_draft-acme` keeps an unfinished bank at the end. The same goes for **Rename** in the Library tab. Earlier versions removed an underscore at the start or end of the name you typed; there, create or rename the folder in File Explorer instead. The name `_shared` stays reserved for the shared bank.

**A bank you made yourself** – a folder created in Explorer or Obsidian, or copied from a colleague – is listed under its folder's own name, whatever that name is. *From v18/19.20.215* it is also read under that name. Before that, a folder name with a leading or trailing underscore, a space, a dot or an accented letter was listed but not found when Supervertaler went to read it, so the bank was quietly left out; renaming the folder to lowercase letters, digits, hyphens and underscores, with Trados closed, works round it in earlier versions.

**If the active bank's folder is missing** – renamed, moved or deleted outside Supervertaler – *from v18/19.20.215* you are told: a line in the Batch Translate log, the amber warning in **Preview prompt**, and a notice in the chat (shown once, and not sent to the AI). Nothing from that bank is sent until you pick it again or its folder comes back.

### Seeing, renaming and deleting

**Settings → Library** lists every bank beneath your prompt folders, under **SuperMemory**, with the files in each *(from v18/19.20.184)*. `_shared` is marked *(loaded with every bank)*, the active bank *(active)*, and `reference/` *(not read into prompts)*. Select a file to read it, laid out as Markdown, and click **Edit** to change it. A file changed by Obsidian or a colleague while you have it open is not overwritten: you are told first.

Right-click a bank for **Set as active memory bank**, **Rename memory bank…**, **Delete memory bank…** and **Open bank folder**. Renaming the active bank keeps it active, and *from v18/19.20.215* renaming works for a bank whose folder you named yourself, and for a change of capitals only. Deleting does not destroy anything: the bank is moved to `memory-banks\.trash\`, under its name and the time, and you can put it back by renaming that folder. Two things are refused: deleting the bank you are using (switch to another first), and renaming or deleting `_shared`, which is loaded by that exact name.

## Filling a bank

**Write in it.** Open the folder, edit `brief.md`, add rows to the table. This is the normal way, and there is no processing step between what you write and what the AI reads.

**[Quick Add](/trados/ai-assistant/super-memory/quick-add/) (Ctrl+Alt+M)** captures a decision without leaving the segment you are on. It appends one row to `terminology.md`, or to the project's own file in an [approved bank](#approved-banks-supervertaler-does-not-write-to-them).

**[Add segments to SuperMemory](/trados/ai-assistant/super-memory/add-segments/) (Ctrl+Alt+Shift+A)** copies a range of reviewed segments into `brief.md` (in an approved bank, into the project's own file), so that the part of a document you have reviewed – the definitions of a contract, say – becomes the reference for the rest of the job.

**Drop source material into `reference/`** – a client style guide, a PDF, a glossary. Nothing happens to it automatically. When you want it in the bank, read it and write the parts that matter into the three files, or paste it into the chat and ask the assistant to draft the rows for you to check.

That last point is the design in one line: **the AI proposes, you decide what gets written.**

## The Report button

**☰ Report** tells you what the bank actually contributes: which files exist and how big, how many rows the terminology table has, **how many tokens get added to a prompt**, whether `_shared` is being applied, and warnings for things that are quietly wrong – a missing brief, a terminology file that is still prose rather than a table.

From v18/19.20.198 the figure is what a *translation* sends. For a bank over about 8,000 tokens it is the most a translation can send, because each document then gets only the part it needs (see [AI Integration](/trados/ai-assistant/super-memory/ai-integration/#a-large-bank-sends-only-what-each-document-needs)). Notes marked for the assistants only are listed separately, as kept for the chat and the MCP tools. Other files at the top of the bank are listed as read. From v18/19.20.206, a bank with [files for one target language](#files-for-one-target-language) also gets a paragraph, **Files for one language**, saying which of those files are included for the open document and which are left out; with no document open, it says that all of them are included. (Before v18/19.20.198 the report said such files were never sent to the AI. That had stopped being true in v18/19.20.183.)

From v18/19.20.214 the report ends with a paragraph on the open project's [project instructions](/trados/project-instructions/): which file goes with its AI tasks and how long it is, or why none does, such as no file yet, a project folder that has moved, or a file that is not UTF-8. It is there even when the bank does not exist yet, since the instructions are sent all the same.

It reads the files directly, so it is instant and costs nothing.

The report is written into the chat. From v18/19.20.208 the pane switches to the Chat tab and scrolls to the report, whichever tab you clicked the button from; before, the pane stayed on the tab you were on, so from the Batch Operations, Import/Export or Reports tab the button seemed to do nothing. **Harvest changes** and **(match by project name)** in the dropdown show their answer the same way. From the same version the report is not sent to the AI with your later chat messages: see [Chat](/trados/ai-assistant/chat/#supervertalers-own-notices-are-not-sent-to-the-ai-from-v181920208).

## Converting a bank from the old layout

Banks created before **v18.20.160** used a different structure: seven numbered folders and one file per fact. Those banks are **not read** by the current version – a bank with no `brief.md`, `terminology.md` or `style.md` contributes nothing to a prompt.

You will not be left guessing: when the active bank is on the old layout, an amber **⚠ Convert this bank** button appears in the toolbar. Converting folds the old articles into the three files and moves the originals to `reference/_legacy`. **Nothing is deleted.**

The conversion copies text across as-is; it does not tidy it up. Expect to read through the result and prune it – particularly the terminology, which arrives as prose and reads far better rewritten as a table. That work is yours on purpose: deciding which of a hundred old decisions still hold is judgement, and a machine that guesses confidently there is how the old system filled up with material nobody could check.

## Why this changed

Earlier versions organised a bank as a self-organising wiki: seven folders, one Markdown article per fact, YAML metadata on each, and AI features (Process Inbox, Distill, Health Check) that filed and maintained it for you.

It did not survive contact with real use. A single bank reached 136 terminology files – for what is a 136-row table – with a 97-file backlog nobody had processed. About 15% of articles had malformed metadata that silently excluded them from the very filtering the folders existed to enable: they were in the bank, and they were not reaching the AI. Nothing about that was visible from the outside, and by then the bank was far past the point where a human could read it and tell.

The lesson was not that automation is bad, but that **knowledge you cannot audit is not knowledge you can rely on**. Three files can be read start to finish in a few minutes. If a rule in there is wrong, you will see it – which is the only mechanism by which it ever gets fixed.

Process Inbox, Distill and Health Check are gone. They existed to manage complexity the new structure does not have.

## Working with a bank outside Trados

The active bank is exposed over the [Supervertaler MCP server](/trados/mcp-server/), so Claude Desktop, Claude Code or any other MCP client can read it: `get_supermemory_context` for the current picture, `search_supermemory` to look a decision up, `list_supermemory_banks` to see what exists. From v18/19.20.199 the AI can also update a bank when you ask – add a terminology row, rewrite one section of a file – with the safeguards described on the [MCP server page](/trados/mcp-server/).

Beyond that, a bank is a folder of Markdown files. Edit it in any text editor, search it with ordinary tools, version-control it with Git, keep it in a synced folder so it follows you between machines. [Obsidian](https://obsidian.md/) works nicely if you like it, though with three files per bank you no longer need it to find your way around.

Supervertaler Workbench does not use memory banks. That remains a genuine gap rather than a setting you have missed.

## Features

| Feature | Description |
| --- | --- |
| [**Quick Add**](/trados/ai-assistant/super-memory/quick-add/) | Capture a term decision while translating (Ctrl+Alt+M) |
| [**Add segments to SuperMemory**](/trados/ai-assistant/super-memory/add-segments/) | Copy a range of reviewed segments into a bank, as reference translations for the rest of the job (Ctrl+Alt+Shift+A) |
| [**Active Prompt**](/trados/ai-assistant/super-memory/active-prompt/) | Per-project prompt that Quick Add can also append terminology to |
| [**AI Integration**](/trados/ai-assistant/super-memory/ai-integration/) | What gets sent to the AI, and in what order |
| [**Obsidian Setup**](/trados/ai-assistant/super-memory/obsidian-setup/) | Optional: installing Obsidian and the Web Clipper |

## Related

* [**Context layers**](/trados/context-layers/) – the full menu of context sources, with SuperMemory as one of them
* [**AI Settings**](/trados/settings/ai-settings/) – toggles for enabling or disabling SuperMemory context
