---
title: "Supervertaler MCP Server"
---

The Supervertaler MCP Server connects **Claude Desktop** directly to your live Trados Studio session. You chat in Claude's own window, and it answers from your real project data: the document open in the editor, your translation memories, and your termbases. It can also make changes for you, always under your supervision.

> **Which AI apps work?** Any app that can run a **local (STDIO) MCP server on your own machine**. Claude Desktop is the easiest, because the plugin ships a one-click extension for it. **ChatGPT's desktop app works too** *(confirmed August 2026)*, as do **Google Antigravity** *(confirmed September 2026)*, Claude Code, Gemini CLI and **Mistral Vibe CLI** *(confirmed August 2026)* – see [Setting it up](#setting-it-up) for each. Antigravity is the Google-side equivalent of Claude Desktop, and the way to drive Trados from Gemini. What cannot work is anything that runs the server in the cloud rather than on your PC. That rules out the claude.ai and chatgpt.com **websites**, and also Mistral's **Vibe web app**, whose custom MCP connectors accept only a remote `https://` URL. The Supervertaler bridge is local by design, so your project never leaves your machine, and a cloud-hosted client has no route to it.
>
> *Earlier versions of this page said ChatGPT desktop could not be used. That was true when written and is no longer: the desktop app has since added support for local STDIO servers.*

MCP ([Model Context Protocol](https://modelcontextprotocol.io/)) is the open standard that lets AI applications securely call tools exposed by other programs. The Supervertaler MCP Server is the first MCP server that talks to a **live** Trados Studio editor session – other Trados-related MCP servers work on project files on disk, not the document you are working on.

**Prefer to watch?** The [MCP Server screencast](https://www.youtube.com/watch?v=hKQ62_IU0fk) (9 min) shows it in use: Trados Studio 2026 driven from Claude's chat window.

<iframe width="100%" height="400" src="https://www.youtube.com/embed/hKQ62_IU0fk" title="Supervertaler MCP Server – controlling Trados Studio 2026 from Claude Chat" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<figure><img src="/.gitbook/assets/Supervertaler_MCP_Server.png" alt="Claude Code asked to read the project open in Trados Studio and produce an English-Dutch glossary, answering with a term table grounded in the live document and the user's termbase"><figcaption><strong>Claude Code.</strong> Asking for a glossary drawn from the live Trados Studio project – it reads the open document and checks the user's termbase, then answers in chat.</figcaption></figure>

<figure><img src="/.gitbook/assets/Supervertaler_MCP_Server_Android.png" alt="Claude's Android app showing the first segment of a Trados project translated into Dutch and written back to the grid as Draft" width="320"><figcaption><strong>And from a phone.</strong> The same project, asked from Claude's Android app: the conversation is attached to Claude Desktop on the PC, where the MCP server runs, so the tools reach Trados Studio just as they do on the desktop. The PC has to stay on with Studio open – but you do not have to be at it.</figcaption></figure>

## What you can ask

With Trados Studio open and a document in the editor, you can ask your AI assistant things like:

* "What's the status of my Trados project? How many segments are left?"
* "How many times does the word *doekrol* appear in my project, and did I translate it consistently?"
* "Find all Draft segments containing *flange* and show me the translations."
* "How did I translate this phrase before?" (searches your Supervertaler TMs)
* "What does my termbase say for *sluitkracht*?"
* "Draft translations for the untranslated segments and set them to Draft so I can review them."
* "We agreed *draagarm* = *support arm* – add it to my termbase."
* "Work with the 2026 one." (when you have two versions of Trados Studio open – see [Two Studios open at once](#two-studios-open-at-once-from-v1820184))

Unlike the [AI-friendly bilingual export](/trados/import-export/) workflow, there is no export/re-import cycle: the AI reads the live document on demand, and changes it makes appear in Studio while you chat.

## What the AI can do

The server exposes these tools to the AI app:

| Tool | What it does |
| --- | --- |
| `help` | A curated menu of what you can ask – shown when you say *"what can I do?"* *(v18.20.106)* |
| `session_report` | How many bytes of tool results this session has sent the AI, per tool, biggest first – so you can see which tools are filling (and re-billing) the conversation *(v18.20.158)* |
| `list_trados_instances` | Which Trados Studios are running, the project open in each, and which one the AI is talking to – for when you have more than one open *(v18.20.184)* |
| `select_trados_instance` | Tell the AI which of several running Studios to work with, by Studio version or project name *(v18.20.184)*. From v18/19.20.208, choosing another Studio also works when the one chosen before has been closed; this is in the MCP server itself, so it needs the assistant extension from that release |
| `find_files` | Find files and folders by name on your computer, inside the folders you have allowed – names, sizes and dates only, never what is in a file. Off until you switch it on; needs the program Everything. See [Finding files by name](#finding-files-by-name-from-v181920217) *(v18/19.20.217)* |
| `get_active_project` | Project name, language pair, active file, segment counts per confirmation status – and warnings about problems that quietly cost quality, such as source text outside any segment *(that warning from v18/19.20.205)* – and the active translation and proofreading prompts *(v18/19.20.210)*, and the active [Revise](/trados/revise/) prompt *(v18/19.20.213)* |
| `get_segments` | List segments, with filters (status, contains-text, file) and paging; to search for a non-breaking space, the AI writes it as `&nbsp;` with `decodeEntities` *(from v18/19.20.214)* – or fetch exact segments by the grid number(s) you see in Studio (`fromNumber`/`toNumber`) *(grid numbers v18.20.114)*. Segments that hold only tags – email links, a field, an image – are listed and marked as such; a segment whose source is completely empty is not listed, but the reply names it *(from v18/19.20.205; before, segments of tags only were silently left out)* |
| `get_files` | The files of a merged multi-file document, with per-file segment counts *(v18.20.95)* |
| `get_active_segment` | The segment you are editing right now, with TM matches and termbase hits |
| `get_project_statistics` | Analysis bands and per-file confirmation statistics – word counts, progress *(v18.20.95)* |
| `search_studio_tm` | Concordance-search the Trados TMs attached to the project (.sdltm and GroupShare) *(v18.20.95)* |
| `lookup_term` | Look up a term in your termbases (exact first – against source and target terms alike – then substring matching); hits report which column matched and are never reoriented *(v18.20.153)*. Hits show the entry's abbreviations, and an abbreviation on its own finds its entry *(from v18/19.20.205)*. Each hit gives the entry's number, so an entry added twice shows as two hits with different numbers *(from v18/19.20.210)* |
| `list_terms` | Read a whole termbase, a page at a time: every entry with its number, all its source and target terms (synonyms included), definition, notes and other fields, and who created and last changed it and when. Works for Supervertaler termbases and the Trados project's own (`.ttb` and `.sdltb`), and only ever reads them. Lets the AI find entries whose form in your text differs from the termbase – inflected, split, or with another preposition – which looking terms up one by one misses. It can also keep only entries containing a word *(from v18/19.20.210)* |
| `find_inconsistencies` | Repeated source segments whose translations differ *(v18.20.95)* |
| `compare_document_to_tm` | Every segment where your translation differs from what the TM already holds for the same source – the pre-delivery consistency check *(v18.20.148)* |
| `check_numbers` | Translated segments whose numbers differ between source and target *(v18.20.95)* |
| `check_tags` | Translated segments with missing or extra inline tags – compares underlying tag ids as well as counts, so two tags sharing one id are caught *(ids from v18.20.157)*. Tags in text struck out with Track Changes are not counted *(from v18/19.20.200)*. Segments that hold only tags are checked too *(from v18/19.20.205)* |
| `check_terminology` | Translated segments that don't use the termbase's expected translation – longest-match-wins, ranked by signal rather than raw count, restrictable to a curated termbase *(overhauled v18.20.157)*. A translation that uses the entry's target abbreviation counts as correct *(from v18/19.20.205)*. Restricting it to a termbase name that does not exist is now an error that names the closest matches, and the result names the termbases it checked *(from v18/19.20.210; before, a Trados termbase's name as `list_resources` gave it matched nothing and the check reported no problems)* |
| `check_nbsp` | Translated segments that lost a non-breaking space the source had – invisible on screen, so nothing else catches it *(v18.20.148)* |
| `check_unsegmented_text` | Source text that Trados left outside every segment – invisible in the editor, skipped by QA and the word count, and exported untranslated – with the segments it sits between and its text. Paragraphs with no segment at all are listed separately, since they are usually deliberate. See [Source text outside any segment](/trados/troubleshooting/#source-text-outside-any-segment) *(from v18/19.20.205)* |
| `get_coverage` | Which segments have been neither written nor explicitly reviewed this session, per TM match band – so "the fuzzy band was read" becomes checkable instead of remembered *(v18.20.157)* |
| `mark_reviewed` | Record that segments were read source-against-target and deliberately left unchanged – session-scoped, never written to the file *(v18.20.157)* |
| `get_tracked_changes` | The document's tracked changes as (before, after) pairs per segment – how you corrected the drafts – optionally saved into the active SuperMemory bank's reference folder for future projects *(v18.20.158)*; with no project bank chosen, saving is refused and the answer says to choose one in the SuperMemory dropdown *(from v18/19.20.211)* |
| `list_resources` | The TMs and termbases attached to your project and Supervertaler setup – per termbase with its Read/Write ticks and whether it is the Project termbase *(roles from v18.20.159)*. Each termbase has one name and an id that every termbase tool reports and accepts, and its size in entries (an entry with synonyms counts once); a Trados termbase is named as in your project settings and also gives its file, and one you switched off in Supervertaler's settings is listed and says so *(from v18/19.20.210)* |
| `list_projects` | Every project registered in Trados Studio – across Studio 2026/2024/2022 – with status and paths *(v18.20.111)* |
| `get_project` | Details of any registered project by name, without opening it *(v18.20.111)* |
| `list_tms` | The file TMs on this machine (Studio folders + project references) *(v18.20.111)* |
| `list_project_templates` | Your Trados project templates *(v18.20.111)*: every template Studio offers under **New Project** → **Use Settings from**, wherever the file is stored, with its Studio version and whether Studio lists it *(templates outside the `Project Templates` folders from v18/19.20.199)* |
| `create_project` | Create a new Trados Studio project from your source files, optionally from one of your project templates, and add it to the Projects list *(v18/19.20.206)* |
| `open_project` | Open a project from Studio's Projects list – by its name, or by its project file (`.sdlproj`) – as double-clicking it in the Projects view does. Ask, and it also opens the project's files in the Editor: all of them, or the ones you name *(v18/19.20.206)*. From v18/19.20.213 it can also add a project that is not in the list yet, and open the files each in its own tab |
| `list_open_documents` | The documents open in Studio's Editor, one per tab: project, language, files, whether it has unsaved changes and which one is active *(from v18/19.20.213)* |
| `activate_document` | Switch to another open document, so the assistant works on that one *(from v18/19.20.213)* |
| `close_document` | Close an open document. One with unsaved changes is closed only if you say to save it first *(from v18/19.20.213)* |
| `close_project` | Close all of a project's open documents in the Editor. The project stays in the Projects list, unchanged *(from v18/19.20.213)* |
| `update_segments` | Write translations and/or set confirmation statuses (see safety rails below). *From v18/19.20.198* it can also update the project's main translation memory as it goes, for the segments it confirms – only when you ask. *From v18/19.20.205* it can also fill a segment with a copy of its source, as Ctrl+Insert does – the way it fills a segment that holds only tags |
| `merge_segments` | Merge neighbouring segments of one paragraph into one, as Studio's **Merge Segments** (Ctrl+Alt+S) does – when two short sentences read better as one in your target language. The AI suggests it and waits for your yes *(v18/19.20.210; see [Merging and splitting segments](#merging-and-splitting-segments-from-v181920210))* |
| `split_segment` | Split a segment in two before the words you name, as Studio's **Split Segment** (Alt+Shift+T) does – also the way to undo a merge *(v18/19.20.210)* |
| `add_term` | Add a term pair to your Write termbases – direction-aware per termbase, with optional definition/domain/notes and source/target abbreviations *(abbreviations from v18/19.20.205)*, termbase targeting by name or by role (project vs background – see below), and a per-termbase echo of exactly what was stored; duplicates echo the existing entry they matched *(scope + duplicate echo v18.20.159)* |
| `update_term` | Fix an existing entry in your Write termbases – exact-match; can change the term pair and, from v18.20.159, also the entry's notes, definition and domain, and from v18/19.20.205 its abbreviations – only the fields you name change, everything else is preserved |
| `delete_term` | Remove an entry from your Write termbases – destructive, so the AI confirms first *(v18.20.113)* |
| `import_project_termbase` | Copy the Trados termbase attached to the open project (`.sdltb` / `.ttb`) into a Supervertaler termbase in one step – the same job as the *Import .sdltb/.ttb…* button. Ask for a dry run first and it reports the entry count, language pair and field mapping before writing anything; running it twice adds nothing the second time. An existing destination must be Write-enabled, a new name is created for you, and your Trados termbase is only ever read *(v18.20.175)*. Abbreviation fields, and the abbreviation columns of a CSV or TSV glossary, go into the entries' abbreviation fields *(from v18/19.20.205)* |
| `insert_into_active_segment` | Insert text into the active segment's target (like Apply-to-target) |
| `save_document` | Save the open document (Ctrl+S) – only when you ask or approve *(v18.20.115)*. From v18/19.20.213 it answers only once the file on disk was written, and never leaves a Save As window waiting |
| `go_to_segment` | Move the Studio editor to a specific segment (by grid number or id) |
| `find_and_replace` | Find & replace across the target text – tag-safe, with a preview before applying |
| `get_comments` | Read the Trados comments on a segment – author, date, severity, text, and *(from v18.20.191)* which side each is on, whether it covers the whole segment or a range, and for a range the exact words |
| `add_comment` | Add a Trados comment to a segment, or *(from v18.20.191)* to a **range of words** inside its target – give `on: "the words"` and the note sits exactly where it belongs, as with the editor's Add Comment on a selection |
| `update_comment` | Edit an existing Trados comment – its text, its severity, or both *(severity from v18.20.159)* |
| `delete_comment` | Remove a Trados comment (or all of a segment's) – destructive, so the AI confirms first *(v18.20.116)* |
| `run_verification` | Run Studio's Verify Files (QA Checker) and return the findings per segment – flagged as stale if the AI has unsaved edits *(stale flag v18.20.148)* |
| `analyze_files` | Run **Analyse Files** – computes the perfect/exact/fuzzy/new/repetition leverage breakdown *(v18.20.106)* |
| `pretranslate` | Run **Pre-translate Files** – fill untranslated segments with their TM matches |
| `update_tm` | Run **Update Main Translation Memories** – write confirmed segments to the project TM |
| `export_target` | Run **Generate Target Translations** – write out the translated target files. From v18/19.20.213 the project's documents must be closed first |
| `get_task_status` | Check a background batch task's progress (analyse, pre-translate, …) *(v18.20.104)* |
| `list_prompts` | Browse your Supervertaler prompt library, optionally filtered by folder or search term *(v18.20.101)* |
| `get_prompt` | Read the full text of one of your prompts *(v18.20.101)* |
| `save_prompt` | Create a new prompt, or update one of your own – built-in defaults are protected *(v18.20.101)*. Saving does not make a prompt active: that is `set_active_prompt` *(said from v18/19.20.210)* |
| `get_active_prompt` | Which translation and proofreading prompt the next Batch Translate or Proofread run in the open project sends – including, when you never chose one, that the default prompt runs *(v18/19.20.210)*. From v18/19.20.213 also the [Revise](/trados/revise/) prompt, and whether a Revise run with it would be refused (no Revise prompt, or the Default Revise Prompt with its example text still in it) |
| `set_active_prompt` | Switch the open project to another prompt from your library, the same as picking it under **Batch Operations → Prompt**: the list, the project's settings and the next run change together. The AI tells you which prompt is now active and which it replaced *(v18/19.20.210)*. From v18/19.20.213 it can also switch the [Revise](/trados/revise/) prompt; a prompt from another folder is refused for each mode (Proofread folder: proofreading, Revise folder: Revise, any other: translation) |
| `get_prompt_context` | Everything the AI needs to write a translation prompt tailored to your open project – source text, domain, terms, TM examples *(v18.20.109)*. In a document made of several files, the source text is numbered per file, as Studio numbers it *(v18.20.201)*. With the project's [project instructions](/trados/project-instructions/), so the prompt it writes does not repeat them *(from v18/19.20.214)* |
| `get_supermemory_context` | The active [SuperMemory](/trados/ai-assistant/super-memory/) bank for this project – its brief, terminology table and style rules, plus the `_shared` bank of house defaults that the client bank overrides *(three-file banks from v18.20.169)*. For a project with no bank of its own it gives `_shared` alone *(from v18/19.20.208; before, it said there was no memory bank)*. With the project's [project instructions](/trados/project-instructions/), also when SuperMemory is switched off *(from v18/19.20.214)* |
| `search_supermemory` | Search your active memory bank **and `_shared`** by keyword – *"what did I decide about this term, and why?"*. Each hit says which bank it came from *(v18.20.146; `_shared` included from v18.20.172)* |
| `list_supermemory_banks` | Your memory banks and which one is active. `_shared` is labelled as the always-loaded layer rather than listed as an ordinary bank *(v18.20.146; roles from v18.20.172)* |
| `read_supermemory_file` | Read one file of a memory bank in full, with the version stamp the AI has to hand back when it changes that file *(v18/19.20.199)* |
| `append_terminology_row` | Record a terminology decision as a new row in a bank's `terminology.md`, with its scope (project, client or domain) and the reason. Refused when the term already has a row, so one term never ends up with two answers *(v18/19.20.199)* |
| `update_supermemory_section` | Rewrite one `##` section of a bank file and leave the rest of the file exactly as it was *(v18/19.20.199)* |
| `write_supermemory_file` | Create a new bank file, or replace one in full *(v18/19.20.199)* |

> The four batch tasks (`analyze_files`, `pretranslate`, `update_tm`, `export_target`) run in the **background** and return immediately – the AI polls `get_task_status` and tells you when they finish, so a long analysis never stalls the chat.
>
> By default a batch task works on the project of the document open in the Editor. From v18/19.20.214 each of the four takes `project` (a project's name or the full path of its .sdlproj file), so the AI can run it on another project in Studio's Projects list – for example a job whose documents it has just closed while you still have another job open. If it refuses, the message names the project it looked at.
>
> This list grows over time. For the current set on your installed version, just ask the AI *"what can I do?"* (the `help` tool).

### Safety rails on write actions

* Translations written by the AI are set to **Draft** status unless it explicitly sets another status – so you can filter for them in Studio and review everything.
* **With Track Changes on, only what the AI changed shows as a revision** *(from v18/19.20.197)*. A rewritten segment is recorded word by word, the way Studio records your own typing – and so, *from v18/19.20.201*, is a `find_and_replace`: a changed word shows as that word struck through and its replacement inserted, not as the whole sentence retyped. *From v18/19.20.200*, a segment where only the tags change – Studio's own bold tag replaced by the one the source uses, say, or a stray tag pair removed from text the source does not format – shows no revision at all: the tags are corrected without one, since a tag change on its own would show you nothing to review. A tag correction plus a changed word shows just that word. *From v18/19.20.208*, a segment that already carries tracked changes is recorded word by word too, so the AI can write to the same segment more than once: only the words that differ get new marks, an insertion the same author made earlier is corrected in place, putting the original wording back removes the earlier marks, and another author's changes are left as they are. Where a segment cannot be shown word by word – a tag moves to other words, say, or tags are added or removed while the text changes too – it is recorded as one whole-segment change, and the report gives the reason. Until v18/19.20.207, a segment that already carried tracked changes was always recorded as one whole-segment change. The AI's report says, for each segment, which way it was recorded and, for a rewrite, how many tags were corrected. Until v18/19.20.200, `find_and_replace` recorded even a one-word replace as the whole sentence struck through and retyped.
* **A comment is not a tracked change** *(from v18/19.20.208)*. With Track Changes on, a comment the AI adds to a few words, changes or deletes no longer shows the segment as changed. Until v18/19.20.207, Studio recorded such a comment as the whole segment struck through and typed again. The comment is now added without any tracked change, as when you add one yourself, and tracked changes already in the segment stay as they were.
* **The AI can see whether Track Changes is on** *(from v18/19.20.208)*. The answers of `update_segments` and `find_and_replace` carry a field `trackChanges`, `on` or `off`. An assistant asked to deliver its edits as tracked changes can then stop and tell you when Track Changes is off, before it writes edits that are not recorded: an edit made with Track Changes off cannot be turned into a tracked change afterwards.
* **Locked segments are never touched.**
* **Guessed tags are refused, and segments of tags only are copied, not retyped** *(from v18/19.20.205)*. Each segment the AI reads carries a short fingerprint of its source. If the AI writes a segment without that fingerprint – so it may never have read the segment – and the tags in its translation would not match the source's, nothing is written: not the text, the status or the lock. The AI is told to read the segment first. A segment that holds only tags – email links, a field, an image – is filled with a copy of its source, exactly as Ctrl+Insert does it, so its tags cannot come out wrong. Until v18/19.20.204 the AI did not see such segments at all, and a translation it wrote to one was reported as written while the segment was left empty or with the wrong tags.
* **Tracked changes nobody has reviewed are not written over** *(from v18/19.20.201)*. With Track Changes off, Trados Studio protects the tracked changes in a segment that have not been accepted or rejected yet, and declines any edit that would replace them. `update_segments`, `find_and_replace` and the comment tools report such a segment as not written, with that reason: accept or reject its tracked changes (Review tab), or switch Track Changes on, and ask again. Until v18/19.20.200 the AI was told the segment had been written while it stayed as it was. With Track Changes on, the write goes in as a tracked change.
* **Find & replace reads each segment as you read it** *(from v18/19.20.201)*. `find_and_replace` searches and changes a segment as it would be with its tracked changes accepted: text a tracked change has deleted is not searched or changed, and the preview's before and after show the corrected wording. A match that runs across a tracked change is skipped and reported, as one across a tag is, for you to edit by hand. Until v18/19.20.200 deleted words could be found and changed, and the preview ran the old and new wording together.
* **Find & replace keeps each segment's confirmation status** *(from v18.20.148)*. Editing a segment's content normally demotes it to Draft, which meant a single consistency sweep over a finished file could quietly leave thousands of segments unconfirmed. The AI can still ask for a specific status when you want one.
* Updates are limited to 40 segments per call; larger jobs are processed in reported batches. *(Lowered from 200 in v18.20.148: bigger batches could outlast the connection timeout, and because the write had already gone through, the AI couldn't tell success from failure.)*
* Changes land in the open document but are **not saved automatically** – saving stays your decision. From v18.20.115 the AI can run the save for you (`save_document`, same as Ctrl+S), but only when you ask or approve – *"save and run the analysis"* is one instruction, silent saving is not allowed.
* **The translation memory is updated only when you ask** *(from v18/19.20.198)*. Asked to (*"…and update the TM as you go"*), `update_segments` also writes each segment it leaves **Translated**, **Translation Approved** or **Signed Off** to the project's main translation memories – the ones with **Update** ticked in Project Settings – exactly as Studio does when you confirm a segment yourself. A segment the AI rewrites updates the unit it wrote before rather than adding a second one, and translations stored for the same sentence in other places are left alone. **Drafts are never sent**, so nothing reaches the memory unreviewed. The AI's report says, for each segment, whether each memory took it (added, updated, merged or unchanged) or why it was skipped.
* **A TM update takes effect at once.** Unlike the document edits, it is not undone by closing the document without saving. Save the document afterwards all the same: the link between each segment and its unit in the memory is kept in the document, and it is what lets a later rewrite update that unit instead of adding a duplicate. *(The `update_tm` batch task below does the same for every confirmed segment in a document at once.)*
* The AI is instructed to only make changes you asked for, and to report exactly what it changed.

### Merging and splitting segments *(from v18/19.20.210)*

Studio cuts the source into segments by the source language's sentence rules, not by what reads well in your target language. Two short sentences often make one better sentence in translation. In this Dutch example, a question and its answer:

> *Gaat jouw pensioen over naar het nieuwe pensioen? Dan krijg je een persoonlijke pensioenpot.*
> → *If your pension is moving to the new pension system, you will get a personal pension pot.*

The AI knows this, for any language pair and any kind of document. When it sees such a pair it **suggests** the merge and waits for your yes. It does not merge on its own unless you have told it to merge wherever it helps. Once the segments are merged, it writes the translation of the whole sentence into the merged segment. It never fakes a merge by putting the whole translation in one segment and leaving the other empty.

`merge_segments` and `split_segment` run Studio's own **Merge Segments** and **Split Segment** commands, so the result is exactly what you get when you do it by hand. Studio doesn't have to be the window in front.

* **What is refused, with nothing changed:** segments in different paragraphs (a paragraph break is part of the document), segments that are not next to each other, locked segments, and segments that are already **Translated**, **Translation Approved** or **Signed Off**. Studio would stop to ask about those; if you do want them merged, have the AI set them to Draft first. Also refused: two segments whose targets carry the same tag number, a split inside a tag pair (bold or a link that runs across the split point) unless you ask for that, and anything Studio's own command is not available for.
* **Not where one-to-one alignment matters.** The AI is told not to merge in TM-sensitive jobs, legal or patent text, subtitles, or strings with length limits, and never across headings, list items or table cells.
* **Undo:** Studio cannot undo a merge with Ctrl+Z, so split the segment again. A split can be undone with Ctrl+Z.
* **Segment numbers change.** The merged segment keeps one number, and the halves of a split get new ones. The AI reads the segments again before it writes to them.
* **The TM gets the merged sentence**, as when you merge yourself. Studio may also apply a better TM match to the merged segment if you have that option on (**File → Options → Editor → Automation**).
* Studio 2024 and 2026 only. In Studio 2022 the tools say they are not available. In memoQ, plugins cannot join or split rows, so the AI asks you to join them (**Ctrl+J**) and then reads them again.

### Two Studios open at once *(from v18.20.184)*

Trados Studio 2022, 2024 and 2026 can run side by side, each with its own project and its own connection. Two AI apps can then work on **two different projects at the same time** – ChatGPT drafting one job while Claude Desktop drafts the other, in two Studio windows, on one machine.

Each Studio announces itself with its version and the project it has open, so an AI app can tell them apart and say which one it is working in.

**Reading is always answered**, and the reply says which Studio and project it came from – so an answer about the wrong project is obvious rather than silent.

**Changing anything is refused until you say which Studio you mean.** Anything that edits segments, terms, comments or files stops and lists the Studios that are open, instead of picking one. This is the point of the feature: writing into the wrong project is the one mistake you cannot see happening.

**Say which one you want** and editing is enabled again for the rest of the chat:

* *"Work with the 2026 one."*
* *"Use the Acme project."*
* *"Which Trados instances are running, and which are you using?"* – if you want to see the list first.

The choice follows **the project, not the process**, so it survives that Studio being closed and reopened. You do not have to say it again after a restart. Closing the other Studio works just as well: the remaining one is unambiguous immediately, with nothing to restart.

#### Translating two projects at once

1. Open both Studios, each with its project.
2. In the first AI app: *"Use the 2024 one"*, then set it going.
3. In the second AI app: *"Use the 2026 one"*, then set it going.

Each app now edits only its own project and cannot touch the other's document. Both can work at the same time.

One assistant still works in **one** project at a time – this is two conversations running in parallel, not one assistant spanning both.

#### Pinning an app to one Studio permanently

If you always pair the same app with the same Studio, set it once in that app's own MCP configuration instead of saying it each time. Add `--instance` to the server's `args`:

```json
"args": ["--instance", "2024"]
```

or set the environment variable `SUPERVERTALER_TRADOS_INSTANCE` to `2022`, `2024`, `2026`, or part of a project name. A pinned app never asks – and if the Studio it wants is not running, it says so rather than quietly using the other one.

#### Two chats in the same app – read this before switching windows

The recipe above uses **two different AI apps** for a reason. One app runs **one** Supervertaler server, and *"Use the 2026 one"* is remembered **by that server** – not by the chat you said it in. So if you open two Claude Desktop chats, tell one *"use 2026"* and the other *"use 2024"*, and then switch between them, **both are now pointed at whichever Studio you named last.** Switching windows does not switch Studios, and the refusal above will not catch it: it only fires when *nothing* has been chosen, not when the choice is stale. This is exactly how a translation could land in the wrong project.

**Give each chat one line that names its Studio, and it works only in that one.** In Claude Desktop, *Projects → Project instructions*, put in the 2026 chat's project:

> This project works only with Trados Studio 2026. Pass `instance: "2026"` on **every** Supervertaler tool call – reads as well as writes. Do **not** call `select_trados_instance`; the `instance` argument replaces it.

and `"2024"` in the other. From v18.20.190 every Supervertaler tool takes an optional `instance` – `"2022"` (from v17.20.199), `"2024"`, `"2026"`, or part of the project name – resolved against the Studios actually running. A call scoped to 2026 is answered by, or written to, the 2026 Studio and no other; one that names a Studio which is not running is **refused by name**, nothing touched. Because each call carries its own answer, the two chats never share a setting and never need `select_trados_instance` – which is the trap to avoid, since that command sets one selection shared by *every* chat, so two chats using it just overwrite each other. Pass `instance` on every call and that whole problem disappears. This is the reliable way, and it needs no second server and no file to edit.

Every write also now **says which Studio and project it landed in**, in its reply, so even without the `instance` line a translation that went to the wrong place is visible at once rather than discovered later.

**If you would rather it be impossible than declared** – a second server, pinned, so the two can never even see each other. Keep the extension for one Studio and add a second server for the other in `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "supervertaler-2024": {
      "command": "C:\\Users\\<you>\\Supervertaler\\mcp\\SupervertalerMcpServer.exe",
      "args": ["--instance", "2024"]
    }
  }
}
```

Each chat's instructions then name the server to use. Every tool appears twice, prefixed by server name; here that is the point, not a mistake. For most people the `instance` line above is simpler and just as safe.

> The Connect dialog warns when a second Studio is running and names its project, since there is no way to tell from inside the first one.

### Direction-aware termbase writes *(from v18.20.153)*

Termbases have a declared language direction, and yours don't all point the same way – a main termbase might be en→nl while a project termbase is nl→en. From v18.20.153 `add_term` handles this per termbase:

* **The AI states which language each side of the pair is in** (`sourceLang`/`targetLang`), and every termbase written to stores the pair according to **its own** declared direction. One request fills an en→nl and an nl→en termbase correctly at the same time – each entry the mirror of the other.
* **Ambiguity refuses instead of guessing.** If the languages can't be established – no document open, or a termbase whose language pair doesn't match – the write is refused with an explanation rather than performed silently. There is deliberately no language detection: technical term pairs are routinely identical in both languages (*radar*, *transponder*), so a detector would guess, and a wrong entry that *looks* fine is worse than a refusal.
* **The response proves what happened.** Every targeted termbase reports back individually: added (echoing exactly what was stored, in stored order, with a flag when the pair was reoriented), already present, or refused with the reason. `lookup_term` returns entries exactly as stored – never reoriented – and says which column your query matched, so a write can always be independently verified.
* **Entries can carry their context.** `add_term` accepts a definition, domain and notes alongside the pair, and can be told to write to specific termbases only instead of all Write-enabled ones.

### Project vs background termbases *(from v18.20.159)*

A common setup is two Write-enabled termbases with different roles: a large personal **background** termbase that accumulates terminology across all clients, and a per-job **project** termbase (the one with the **Project** tick in the Supervertaler Termbases settings – the same tick that renders its hits pink in TermLens). Before v18.20.159 a plain "add this term" wrote to both, indiscriminately. Now the roles are first-class:

* **The AI can target a role instead of a name.** *"Add this to my project termbase"* writes only to the Project-ticked termbase; *"add this to my background termbase"* writes only to the Write-enabled ones without the tick. Job-specific decisions no longer silently pollute your general glossary. Asking for the project termbase when none is ticked is refused with an explanation, never silently redirected.
* **Every result names its role.** Each termbase in an `add_term` response reports whether it is `project` or `background`, and `lookup_term` hits carry the flag too – so the AI can weight your curated project decisions above general-glossary entries when they conflict.
* **Duplicates show what they matched.** When a termbase refuses a pair as already present, the response now includes the existing entry (its id and exact stored pair) instead of a bare "duplicate" – no more guessing what it collided with.
* **Stale project termbases are flagged.** If the Project-ticked termbase's name shares no word with the open project's name – the classic sign of a tick left over from a previous job – the `add_term` response says so, before weeks of terms land in the wrong client's termbase.

### Abbreviations *(from v18/19.20.205)*

A Supervertaler termbase entry has a source abbreviation and a target abbreviation beside its two terms – the fields **Add term with abbreviation** (Ctrl+Alt+A) fills. The AI can now use them too, instead of putting abbreviations in the notes or adding them as separate entries:

* **Adding.** *"Add gaschromatografie (GC) = gas chromatography (GC)"* stores both abbreviations with the pair. Each abbreviation stays beside its own term, so in a termbase that runs the other way the abbreviations swap sides with the terms, and the response shows where each one was stored.
* **Finding.** `lookup_term` shows an entry's abbreviations, and an abbreviation on its own finds its entry – *GC* finds *gas chromatography*. Only the whole abbreviation counts, so *GC* is not found inside a longer word. TermLens already shows the entry when the source abbreviation alone appears in a segment.
* **Changing and removing.** `update_term` changes an abbreviation, or removes it when the AI sends an empty one; the fields it is not asked about stay as they are.
* **Importing.** `import_project_termbase` puts a Trados termbase's *Abbreviation* fields into the abbreviation fields, each on the side of its own language. In a CSV or TSV glossary, a column whose heading names its language or side – *Dutch abbreviation*, *Abbr. (EN)*, *Source abbreviation* – is used in the same way. A column headed just *Abbreviation* is left out until you say which language it is in; the dry run says so.
* **Checking.** `check_terminology` accepts a translation that uses the entry's target abbreviation as a whole word, in the same letter case. Abbreviations of one or two letters are not checked there, like any other term that short.

Abbreviations are optional: an entry without them works exactly as before.

### Creating a project *(from v18/19.20.206)*

Ask your assistant to set up a project – *"Create a project for the Acme files in Downloads, Dutch to English, with my Acme template"*. It finds your templates with `list_project_templates`, shows you the plan (name, languages, template, where the project goes, the files) and asks before it creates anything. It then creates the project the way **New Project** does: your files are copied into it and converted for every target language, and a template brings its TMs, termbases and settings. Files in subfolders keep their subfolders. The project gets its own new folder – by default in Studio's Projects folder – and appears in the Projects view; your original files are only read.

It refuses, creating nothing, when the project name is already in use, a file is missing, empty or open in another program (close it in Word and ask again), a file is not a document Studio can translate (a .zip, say), a language code is unknown, or the template can't be read. A template with more than one language pair is not guessed at: the assistant is told the pairs and asks you which one. If the template points to a TM or termbase that no longer exists, you are told before the project is made.

Creating runs in the background, so Studio stays usable even with hundreds of files. If Studio can't convert one of the files, or anything else goes wrong on the way, the project is not created, the files concerned are named, and nothing is left behind – no folder and no entry in the Projects view. The new project is not analysed or pre-translated yet. Ask the assistant to open it, and it does so with `open_project` (see below).

From v18/19.20.215 the assistant also runs **Translation Count** on the new files, so the Files view can show each file's progress. If the Progress (Segments) column is empty, select the files and run **Batch Tasks > Translation Count**. That is also the fix for a project made with an earlier version, where the column stays empty and Confirmation Statistics can show a negative Not Translated count.

It works with the regular Studio licence as well as Professional: it uses Studio's own project API from inside Studio. Tested in Studio 2022, 2024 and 2026.

### Opening a project *(from v18/19.20.206)*

Ask your assistant to open a project – *"Open the PROJ-001 project"*, or *"Open PROJ-001 and its files in the Editor"*. It opens a project from Studio's Projects list, by its name or by the project file that `create_project` made, as double-clicking it in the Projects view does. From v18/19.20.208 the path of the project file (`.sdlproj`) that `create_project` returned also works straight after creating; before, only the name worked then in some cases.

Ask, and it also opens the project's files in the Editor: all of them, or the ones you name. Several files open together as one document, as **Open for Translation** does when you select several files. If the project has several target languages, the assistant asks which one.

It opens at most 50 files at once, because Studio loads them as one document and can't be used while it does. For a bigger project the assistant asks which files you want.

It refuses, opening nothing, when:

* the name fits several projects – it lists them;
* a file you named isn't in the project;
* the project isn't in this Studio's Projects list – if it is in another Studio version's list, it says which.

If Studio shows a message while opening – asking to upgrade an older project, say – the assistant tells you to answer it in Studio. From v18/19.20.213 it says so at once, quoting the message, rather than after half a minute of waiting.

**From v18/19.20.213:**

* **A project that is not in the Projects list yet.** Give the assistant the full path of its project file and ask it to add the project – *"Open C:\Projects\PROJ-001\PROJ-001.sdlproj, and add it to the list"*. It adds the project to this Studio's Projects list, as **File** → **Open** → **Open Project** does, and opens it. Without that request it still refuses, because adding a project changes your Projects list.
* **Each file in its own tab.** Ask for the files to be opened separately – *"Open all the files of PROJ-001, each in its own tab"* – instead of as one document. The assistant works on the active tab and can switch between them (see [Switching and closing documents](#switching-and-closing-documents-from-v181920213)).
* **It answers once Studio shows the files.** The reply lists what is open afterwards, so the assistant can check it is in the right document before it writes anything.

### Switching and closing documents *(from v18/19.20.213)*

Your assistant can see which documents are open in the Editor and move between them – *"Which documents are open?"*, *"Switch to claims.docx"*, *"Close spec.docx"*. It names a document by the name of one of its files, or by the id that `list_open_documents` gives it. If a file name fits two open documents, it asks which.

**Unsaved work is never thrown away.** A document with unsaved changes is closed only when you ask for it to be saved first (*"Save and close spec.docx"*): the assistant saves it, waits until Studio has finished saving, then closes it. Asked to close it without saving, it refuses, because Studio would have to ask you whether to save, and the assistant never leaves a question open in Studio. Close it yourself in Studio if you want to discard the changes.

**Closing a project** (*"Close PROJ-001"*) closes all of its open documents, as clicking the **X** on each of their tabs would, with the same rule about unsaved changes. Nothing else changes: the project stays in the Projects list with the same status (it is not archived), and its folder and files are not touched. If none of its documents is open, there is nothing to close and the assistant says so.

Every reply says what is open afterwards: the current project and the documents in the Editor.

### Running Studio with no one at the keyboard *(from v18/19.20.213)*

Some setups drive Studio from a script or an AI agent with nobody watching – for example, a folder watcher that creates a project for each file that arrives. The assistant never clicks anything in Studio's own windows, so none of these tools may wait for a person:

* **If Studio shows a window that waits for an answer** – a question about saving, an upgrade prompt, an error message – the tool stops within a few seconds and replies with an error that quotes the window's title and text. The step that raised it is still waiting inside Studio, and finishes if someone answers the window.
* **While such a window is open, the tools that change documents refuse to start**, and `list_open_documents` says the window is there. Studio cannot do anything else until it is answered.
* **Only one of these operations runs at a time**, and none runs while a batch task (pre-translate, analysis, creating a project) is still going.
* **Saving never asks where to save.** `save_document` (and closing with save) answers only once Studio has written the file to disk. If Studio would ask where to save the document, it refuses and saves nothing, so no Save As window appears.
* **Export with the documents closed.** Studio's **Generate Target Translations** records each exported file as the newest version of its file in the project. A document left open during the export then has no SDLXLIFF to save to, and Studio would ask where to save it. So `export_target` refuses while a document of the project is open: save and close them first (`close_project` with save), then export. Closing the documents makes Studio switch to whatever document is still open, so from v18/19.20.214 the export names its project: `export_target` with `project`.
* **"Not a bilingual file" after an export.** Once an export has recorded the native file as the newest version, Studio will not open that file in the Editor again: `open_project` fails with Studio's message *The translatable file … is not a bilingual file*. To work on it again, go to Studio's **Files** view, select the file and choose **Revert to SDLXLIFF** (Home > File Actions). Supervertaler does not do this for you.
* Every tool takes `instance`, so a pipeline that works with one Studio version never acts on another (see [Two Studios open at once](#two-studios-open-at-once-from-v1820184)).

A typical run: `list_open_documents` → `close_document` (with save) → `open_project` with the new project's file (adding it to the list) → translate and check → `close_project` (with save) → `export_target` with the new project → `activate_document` to go back to the previous job.

### Finding files by name *(from v18/19.20.217)*

Earlier work is usually found by its name: a job code, a client code, a file type. With file search switched on, your assistant can look up files and folders by name – *"Have I had a job with PROJ-001 in its name before?"*, *"Find the TMX files for Acme"*, *"Where is the termbase I used for the pump manuals?"* – and use what it finds, for example to attach the right translation memory when it creates a project. It works without Trados Studio running.

It is **off until you switch it on**, and it only ever looks in **folders you have listed**:

1. Open Supervertaler's **Settings > AI Settings** and scroll to **External AI assistants (MCP)**.
2. Tick **Allow file search**.
3. Click **Add folder…** for each folder the AI may search, and click **OK**. Folders inside a listed folder are included.

Be clear about what this does:

* **File and folder names are sent to the AI provider you are using.** When the assistant searches, the names it finds – with their full paths, sizes and dates – become part of your conversation, exactly as if you had typed them. If your folder names contain client names, they are sent too. List only folders whose names you are content to share with that provider.
* **What is in the files is not sent.** The tool finds names. It cannot read a file, and it cannot search for text inside files.
* **Nothing can be opened, changed, moved or deleted** through this tool.
* **Nothing outside the listed folders is ever returned**, whatever the assistant asks for.

**It needs the program Everything.** The search is done by [Everything](https://www.voidtools.com), a free program by voidtools that keeps an index of the file names on your disks and searches it instantly. Supervertaler does not install it. You need:

* **Everything**, installed and running (it normally starts with Windows and sits in the notification area).
* **The assistant extension from release 217 or later.** This tool is in the MCP server itself, so if you set your assistant up with an earlier version, set it up again as described in [Setting it up](#setting-it-up).
* **`es.exe`**, Everything's command line tool. It is a separate download on the [same site](https://www.voidtools.com/downloads/) (*Download Everything Command-line Interface*); put `es.exe` in the same folder as `Everything.exe`, normally `C:\Program Files\Everything`.

If either is missing, or Everything is not running, the assistant tells you so instead of searching. Supervertaler never falls back to walking through your folders itself: on a large disk that would take minutes.

**How to ask.** Every word you give must be in the name, in any order. Put an exact phrase in double quotes. Part of Everything's own search syntax works too: `*.tmx` or `ext:sdltm` for a file type, `a|b` for either of two words, `!draft` to leave out names containing *draft*, `size:` for the size, and `dm:` and `dc:` for the date a file was changed or created. Everything's other search functions are refused, including the ones that look inside files. A search returns 50 results unless you ask for more (500 at most) and always says how many matches there are in all, so the assistant knows when to narrow it down. You can ask for files only or folders only, and for the newest first.

Things to know:

* A word may not start with `-` or `/`, and a double quote may only go around a whole phrase. Everything's command line tool would read anything else as a command, so the search is refused and the assistant is told why.
* The list of folders is stored in your Supervertaler data folder (`settings\file-search.json`). If you sync that folder between two computers, the tick and the list travel with it; a listed folder that does not exist on the other computer simply finds nothing there.
* A folder on a mapped network drive is only found if Everything indexes that drive. List the folder by the path Everything shows for it.
* Everything 1.5 (the alpha version) on its own is not supported yet.

## Prompt cookbook

You talk to the AI in plain language – there are no commands to memorise. The AI decides which tools to call from what you say. This section lists, per task, the kinds of things you can say, so you know the full range of what's possible. Mix and combine freely ("find X, then fix Y").

> **Not sure where to start? Just ask *"What can I do?"*** (or *"what can you do?"*) and the assistant shows a grouped menu of everything below – so you don't have to read this page first.

<figure><img src="/.gitbook/assets/Supervertaler_MCP_what_can_I_do.png" alt="Claude Desktop showing the answer to 'What can I do?' – a grouped, bulleted menu of example phrasings under headings such as Project &#38; progress, Find &#38; read segments, and Translation memory &#38; terminology"><figcaption><strong>Claude Desktop.</strong> Ask <em>"What can I do?"</em> and the assistant lists what you can ask it, grouped by task.</figcaption></figure>

### Project status and progress

* "What's the status of my Trados project?"
* "How many segments are left to translate?"
* "Which file am I working on, and what's the language pair?"
* "How many words are still untranslated?" / "Give me the analysis statistics – fuzzies, repetitions, new words." *(from v18.20.95)*
* "How far along is each file in this project?" *(from v18.20.95)*
* "What projects do I have?" / "When did I create the ACME job, and where is it on disk?" *(all Studio versions' registries – from v18.20.111)*
* "Which TMs and project templates are on this machine?" *(from v18.20.111)*

### Finding and reading segments

* "Show me all untranslated segments."
* "Show me the Draft segments so I can see what the AI wrote earlier."
* "Find all segments containing *flange*."
* "How many times does *doekrol* appear in this project? Is it translated consistently?"
* "Show me segments 50 to 100." (paging)
* "List the files in this merged document." / "Only show me segments from the contract file." *(from v18.20.95)*

### Terminology

* "What does my termbase say for *sluitkracht*?"
* "Look up *support arm* – do I have an established translation?"
* "Go through the project and make me a glossary of the key terms."
* "We agreed *draagarm* = *support arm* – add it to my termbase."
* "Extract the recurring technical terms from this document and add the ones I approve to my termbase."
* "That pair is outdated – replace it with the official MDR term in both termbases." *(update, exact-match, audited in chat – from v18.20.113)*
* "Delete that junk entry the QA keeps flagging." *(Write-enabled termbases only; the AI confirms before deleting – from v18.20.113)*
* "Only consult my **active** termbases for this lookup." *(restricts to termbases with Read ticked; otherwise inactive hits are flagged – from v18.20.113)*
* "Add *commandovoering* = *command and control* to my termbases – with the NATO definition and a usage note." *(direction-aware per termbase, with definition/domain/notes – from v18.20.153)*
* "Add this pair to the Acme termbase only." *(write to named termbases instead of all Write-enabled ones – from v18.20.153)*
* "Add this to my **project** termbase only." / "Put that one in my **background** termbase, it's not client-specific." *(role-based targeting via the Project tick – from v18.20.159)*
* "Add *gaschromatografie* (GC) = *gas chromatography* (GC), with both abbreviations." / "What does *GC* stand for in my termbase?" / "Remove the English abbreviation from that entry." *(abbreviation fields – from v18/19.20.205)*
* "Extend the usage note on *eenzelfde* with a warning about the split spelling." *(edit an entry's notes, definition or domain in place, without touching the pair – from v18.20.159)*

### Translation memory

* "How did I translate this sentence before?" *(searches the Trados TMs attached to your project – from v18.20.95)*
* "Search my TM for *scherminrichting*."
* "Search only the target side of my TMs for *roller blind*." *(from v18.20.95)*
* "Before translating, check my TM and termbase. Follow the termbase; treat TM matches as references to check, not wording to follow – they may come from other documents or products, and they can be wrong."

### The segment I'm working on

* "Translate this segment." / "Explain this sentence."
* "What do my TM and termbase say about the current segment?"
* "Give me three alternative translations for this segment, then insert the one I pick."

### Writing translations (always reviewable)

* "Draft translations for all untranslated segments – I'll review them in Studio."
* "Translate the segments containing *warranty*, use my termbase, set them to Draft."
* "Redo segment 14 – too literal, make it flow better, then update it."
* "Set all my Draft segments to Translated." (status-only changes work too)
* "Translate segments 20 to 40, set them to Translated and update the TM as you go." *(from v18/19.20.198)*
* "Segments 3 and 4 would read better as one English sentence – merge them and translate them together." *(from v18/19.20.210)*
* "Split segment 12 before *Then you get*." *(from v18/19.20.210)*

Everything the AI writes lands as **Draft** unless you say otherwise, locked segments are never touched, and nothing is saved until you save in Studio – except a TM update you asked for, which is written at once.

### Quality and consistency

* "Find segments where the source and target numbers don't match." *(from v18.20.95)*
* "Check my tags – any segments missing formatting?" *(from v18.20.95)*
* "Check my translated segments against the termbase and list violations." *(from v18.20.95)*
* "Find all repeated sentences that I translated differently." *(from v18.20.95)*
* "Check whether I've lost any non-breaking spaces." *(from v18.20.148)*
* "Is there any source text outside segments that will export untranslated?" *(from v18/19.20.205)*
* "Put a non-breaking space between every value and its unit." *(from v18.20.148)*
* "Where does my translation differ from the client's reference TM?" *(from v18.20.148)*
* "Run all your QA checks and give me a report."
* "…then align them all to the best version." (pairs with the write tools)

Comparing against the TM is worth a note of its own, because it answers a different question from concordance search. Searching the TM tells you whether a phrase *you already suspect* was translated before – one query at a time, for things you thought to look up. `compare_document_to_tm` goes the other way: it reads the attached TMs once and checks **every** segment whose source appears in them, then reports only where your wording differs. That surfaces the cases you had no reason to check, which is exactly where an established client rendering gets missed.

Two things to keep in mind. A difference is not automatically a mistake – on a real job most of them are deliberate improvements, and an improvement is indistinguishable from an error here, so the assistant is instructed to present the list for you to judge rather than align anything itself. And only segments whose source matches the TM word for word are compared, so a clean result means "nothing contradicts the TM", not "the whole document agrees with it".

Non-breaking spaces deserve a note of their own. They are invisible everywhere – in Studio, in the AI's view of your segments, in any report – so a lost one usually surfaces only when the client rejects the file. That matters if your style guide asks for one between a value and its unit (230 V, 3,5 mm, 50 %) or before a figure reference. `check_nbsp` compares each translated segment against its source and lists the ones that came out with fewer.

Inserting them used to be the harder half. A non-breaking space typed straight into a tool call survives the trip only sometimes: depending on the AI client and the individual call, it either arrives intact or is normalised to an ordinary space on the way, and because the write itself succeeds, nothing tells you which happened. Escape codes don't help either – the AI client decodes them into the character first, and then the character is what gets flattened. Being intermittent makes it worse rather than better: it works when you try it, and fails on the job.

From v18.20.148 the AI can write the character as the HTML entity `&nbsp;`, which Supervertaler turns into a real non-breaking space at the Trados end. Plain ASCII travels intact, so nothing en route can mangle it. This works for both writing translations and find & replace, and searching, so *"put a non-breaking space between every value and its unit"* fixes a whole document in one pass – and because find & replace preserves confirmation status, doing that to a finished file leaves it finished. It is deliberately opt-in, so a document that genuinely contains the text `&nbsp;` (an HTML manual, say) is never silently rewritten.

### Resources

* "Which TMs and termbases is this project using?" *(from v18.20.95)*
* "Are any of my termbases actually switched on for this project?" *(from v18.20.148)* – termbases are enabled per project, so a project with all of them off looks exactly like one with no terminology at all. The AI is now warned when nothing is read-enabled instead of silently finding no terms.

### Your memory bank *(from v18.20.146)*

Your [SuperMemory](/trados/ai-assistant/super-memory/) memory bank holds the reasoning behind your decisions – why a term was chosen, what a client insists on, what you rejected last time – which is exactly what a TM or termbase cannot tell an AI. From this version the AI can read it over MCP, not just inside the Supervertaler chat panel:

* "Read my memory bank for this project before we start."
* "What did I decide about *inrichting* for this client, and why?"
* "Check this translation against my style guide and terminology notes."
* "Which memory bank are you using?"

The AI cites the articles it drew from by path, so you can open them in Obsidian and check its reasoning. If you have turned memory-bank context off under Settings → AI Settings, these tools stay quiet too.

A large bank will not fit into one answer, so some of it is left out – and **the AI is now told which files those were** *(from v18.20.183)*. It used to be trimmed silently, which is the worse failure: two of your three articles look exactly like all three, so a rule you had written down could be absent from the answer with nothing to say so. If the AI mentions that something was left out, ask it to read the bank again with a larger budget, or ask about that file by name.

### Keeping your memory bank up to date *(from v18/19.20.199)*

The AI can also write to a memory bank, so a decision the two of you reach during a job goes into the bank instead of staying behind in the chat:

* "Add *hellingmeter* → *inclinometer* to this client's terminology, scope client, and note why."
* "Update the Numbers section of my style guide with what we just agreed."
* "Read the tracked-changes harvest in reference/ and add the recurring decisions to terminology.md."

The AI writes to a bank only when you ask or agree. What protects the bank:

* **The bank is named every time.** A write never goes to the active bank by default, and a bank name that does not exist is an error, not a new bank.
* **Nothing is overwritten unseen.** The AI reads a file before changing it and hands back the version it read. If the file has changed in the meantime – you edited it in Obsidian, a colleague did in the team folder, Supervertaler for memoQ did – nothing is written, and the AI is given the file as it now stands.
* **`reference/` is never written**, and the `_shared` bank of house defaults only when you have agreed to it.
* **One row per term.** A term that already has a row is refused, and the AI is shown that row to change instead. A new row goes into the first table with a *Scope* column, never into a table of rejected variants further down.
* **Your files keep their shape.** Each file keeps its own line endings, so a one-row change shows as one row in Obsidian's or Git's history, not as a change to every line.
* **The previous version is kept** in your own data folder, under `backups\memory-banks\<bank>\` – one copy per file, replaced by the next change. Backups never go into the bank folder, so they do not show up in Obsidian, in Git or in a shared team folder.
* **When the team folder could not be reached as Trados started**, the AI cannot change banks at all that session: it would be changing your own copy, which your colleagues never see.

### Your prompt library *(from v18.20.101)*

The AI can read and improve the Markdown prompts in your Supervertaler prompt library – the same ones you use in the QuickLauncher and Batch Translate. From v18/19.20.210 that is Supervertaler for Trados's own library, `prompt_library_Trados`; Supervertaler for memoQ no longer shares it:

* "List my prompts." / "Show me the prompts in my Translate folder."
* "Show me my Default Translation Prompt."
* "Look at my Default Translation Prompt and suggest improvements for patent work, then save it as a new prompt."
* "Turn what we just worked out into a prompt and save it as *Client X house style*."
* "Look at my open project and write me a translation prompt tailored to it." *(from v18.20.109 – the AI reads the source text, detected domain, relevant terms, and TM examples via `get_prompt_context`, then drafts and saves the prompt. How much source it sees is set under Settings → AI Settings → "Prompt context – source segments"; 0 = the whole document.)*

Built-in default prompts are protected – the AI saves your version under a new name rather than overwriting them.

### Working across sources

Because the AI has all tools in one conversation, the most powerful prompts combine them:

* "Compare how I translated *closing force* in this project vs my TM – if they differ, tell me which is more common and align the project."
* "Draft the remaining segments, but first build a glossary from the segments I already translated and stick to it."
* "Review my Draft segments against the source: flag mistranslations, fix typos directly, and list anything you weren't sure about."

Given a long enough task, an assistant will keep going on its own:

<figure><img src="/.gitbook/assets/Supervertaler_MCP_ChatGPT_desktop.jpg" alt="ChatGPT desktop reporting on a finished Trados Studio job: 1,064 of 1,064 segments translated, the entire file proofread including pre-existing translations, no tag, non-breaking-space or consistency errors, Trados verification clean, and the bilingual document saved"><figcaption><strong>ChatGPT desktop.</strong> Asked to carry on unattended, reporting back on a 1,064-segment file it translated, proofread and saved through the MCP server. Everything it did landed in Trados Studio, where it can be reviewed segment by segment like any other work.</figcaption></figure>

Worth knowing before trying it: the assistant writes into your project as it goes, so review the result as you would a colleague's draft – the confirmation status it leaves, and Trados's own verification, are what make that practical. An unattended run also spends tokens without you watching, so set a budget you are comfortable with first.


Version tags like *(from v18.20.111)* show the plugin version a capability first shipped in – if the AI doesn't offer it, update the plugin. New tools appear in your AI app automatically after a plugin update; no extension reinstall is needed.

## Setting it up

<figure><img src="/.gitbook/assets/Supervertaler_MCP_Server_settings.png" alt="The Supervertaler Settings dialog, AI Settings tab, with the External AI assistants (MCP) section and its Connect AI assistant button highlighted at the bottom"><figcaption>The External AI assistants (MCP) section at the bottom of the AI Settings tab.</figcaption></figure>

1. In Trados Studio, open **Supervertaler Settings → AI Settings** and click **Connect AI assistant…** at the bottom. The dialog shows your current connection status.
2. **Claude Desktop** (easiest): click **Download extension (.mcpb)** to get `Supervertaler-MCP-Server.mcpb`. Then in Claude Desktop open **Settings → Desktop app**, scroll down to **Extensions** and click **Manage**. That opens the Extensions page: **drag the `.mcpb` file onto it** – it shows a *"Drag .MCPB or .DXT files here to install"* target. (In Claude Desktop before late 2026 the same page was directly under **Settings → Extensions**.) (Prefer a file picker? Scroll to **Advanced settings** and use the **Install extension** button instead.) Confirm the install. Double-clicking the `.mcpb` only works if your system has associated that file type with Claude Desktop; many don't and will ask which app to use – just cancel and drag-and-drop instead.
3. **ChatGPT desktop** *(Windows)*: ChatGPT desktop can run the server, but it has no drag-and-drop installer. The quick way is the **Set up ChatGPT desktop** button in the **Connect AI assistant…** dialog. It downloads the server, keeps it in your Supervertaler folder (`trados\mcp\SupervertalerMcpServer.exe`), and adds one entry to ChatGPT's own settings file, `C:\Users\<you>\.codex\config.toml`. Everything else in that file is left alone, and a dated copy of it is made first. Then restart ChatGPT desktop (step d) and check the connection (step e). Once it is set up, the button reads **Re-run setup**: press it after a plugin update to fetch the current server.

    To do it by hand instead, for example to keep the server somewhere else, follow steps a to c. It takes about two minutes.

    **a. Get the server.** In the **Connect AI assistant…** dialog click **Download server (.zip)** (or take `Supervertaler-MCP-Server-exe.zip` from any [GitHub release](https://github.com/Supervertaler/Supervertaler-for-Trados/releases/latest)). Unzip it and move `SupervertalerMcpServer.exe` somewhere **permanent** – for example `C:\Users\<you>\Supervertaler\mcp\`. Do not leave it in Downloads: the path goes into a config file, and moving or clearing the file later breaks the connection.

    **b. Open the config file.** ChatGPT desktop reads its MCP servers from the same file as Codex CLI:

    ```
    %UserProfile%\.codex\config.toml
    ```

    Paste that path into File Explorer's address bar to jump straight to the folder. If the file or the `.codex` folder does not exist yet, create them – a config with only the block below in it is perfectly valid.

    **c. Add the server.** Append this to the end of the file, replacing the path with where you actually put the exe:

    ```toml
    [mcp_servers.supervertaler]
    command = 'C:\Users\<you>\Supervertaler\mcp\SupervertalerMcpServer.exe'
    args = []
    enabled = true
    ```

    Use **single quotes** around the path, as shown. In TOML that makes it a literal string, so Windows backslashes are taken exactly as typed. With double quotes you would have to write every backslash twice.

    **d. Restart ChatGPT desktop properly.** Closing the window is not enough – it keeps running in the notification area. Right-click its icon there and quit, then start it again.

    **e. Check it.** With Trados Studio running, ask ChatGPT: *"What Trados project is open?"* It should name your project, and `SupervertalerMcpServer` should appear under **Sources** in the reply.

    > **If nothing happens**, work through these in order: is Trados Studio actually running? Does the path in `config.toml` point at a file that exists? Did you fully quit ChatGPT from the notification area? And is the rest of the file still valid TOML – a stray character anywhere in it can stop *every* server loading, not just this one.

    **f. Optional: keep some tools away from ChatGPT.** To stop ChatGPT (and Codex) using particular Supervertaler tools, add a `disabled_tools` line inside the server's block, listing the tool names from the table at the top of this page. For example, a firm that wants the assistant to stay with the project that is already open, rather than browse every project and translation memory on the machine, could use:

    ```toml
    [mcp_servers.supervertaler]
    command = 'C:\Users\<you>\Supervertaler\mcp\SupervertalerMcpServer.exe'
    args = []
    enabled = true
    disabled_tools = ["open_project", "list_projects", "list_tms"]
    ```

    The line must sit inside the `[mcp_servers.supervertaler]` block, before the next `[...]` heading. Restart ChatGPT desktop as in step d; the listed tools are then no longer offered to it. The setting belongs to ChatGPT and Codex, not to Supervertaler: other AI apps ignore it, and anyone who can edit `config.toml` can take it out again. From version 215 on, **Set up ChatGPT desktop** in the **Connect AI assistant…** dialog keeps a `disabled_tools` line (and an `enabled_tools` line) exactly as written when it rewrites this block. Earlier versions drop it, so with an older version, add it again afterwards.

4. **Mistral Vibe CLI** *(Windows)*: Vibe is Mistral's terminal coding agent – the CLI half of the product that used to be called le Chat. It runs local STDIO servers, so it can drive Trados just as Claude Code does. Worth knowing about if you need an EU-based, GDPR-compliant provider, or want to work on Mistral's free tier. You chat in a terminal window rather than a polished desktop app; there is no Mistral desktop client, and Vibe's *web* connectors are remote-only, so the CLI (or Vibe inside VS Code, JetBrains or Zed) is the only route to a local server.

    **a. Get the server.** Exactly as in step 3a above – **Download server (.zip)**, unzip it, and put `SupervertalerMcpServer.exe` somewhere permanent.

    **b. Add it to `config.toml`.** Vibe keeps its settings in:

    ```
    %UserProfile%\.vibe\config.toml
    ```

    Append this, replacing the path with your own:

    ```toml
    [[mcp_servers]]
    name = "supervertaler"
    transport = "stdio"
    command = ['C:\Users\<you>\Supervertaler\mcp\SupervertalerMcpServer.exe']
    args = []
    startup_timeout_sec = 30.0
    tool_timeout_sec = 300.0
    ```

    Note the shape of `command`: **square brackets around a single-quoted path**. This one detail is what most Windows setups get wrong, and it fails in a confusing way – see the box below. Note also the double square brackets on `[[mcp_servers]]`; Vibe's server list is a TOML array of tables, not a single table like ChatGPT's.

    > **Why the brackets matter.** If you give `command` as a plain string, Vibe splits it with POSIX shell rules, which treat `\` as an escape character – so `C:\Users\you\...` silently becomes `C:Usersyou...`, a path that doesn't exist. The server then never starts, and Vibe shows a connection error that does not go away. Wrapping the path in `[ ]` makes it a ready-made argument list that skips the splitting entirely. Writing the path with forward slashes (`C:/Users/you/...`) works too, and Windows accepts it.
    >
    > The same applies to `vibe mcp add … --command …`, which stores the path as a string: on Windows, prefer editing `config.toml` by hand.

    **c. Why the two timeouts.** Vibe defaults to a 10-second server start-up limit and a 60-second cap per tool call. Trados can take longer than that to answer while a project is loading, and the long-running tools (pre-translation, verification, comparing a document against a TM) routinely exceed a minute. The values above give them room; the bridge's own limit is 5 minutes.

    **d. Check it.** Start Trados Studio **first**, then run `vibe` and type `/mcp` (or `/connectors`). Your server should be listed; `/mcp supervertaler` lists the tools it exposes. Then ask: *"What Trados project is open?"*

5. **Google Antigravity** *(confirmed September 2026)*: Antigravity is Google's agentic desktop app – the Google-side counterpart to Claude Desktop and ChatGPT desktop, and the route to driving Trados from Gemini with a real interface rather than a terminal.

    > **Not Gemini Code Assist in VS Code.** Google has retired the free Gemini Code Assist tier for individuals in the VS Code extension. Signing in now returns *"This client is no longer supported for Gemini Code Assist for individuals"* and points you at Antigravity. Don't spend time on that route.

    **a. Get Antigravity.** Download it from [antigravity.google/download](https://antigravity.google/download) and sign in with a **personal Google account**. A paid Google **Workspace** account – your own domain – is refused: Google restricts the free tier to consumer accounts, and a Workspace sign-in fails with a licence error. (During onboarding you're offered "Build with Google" plugins for Firebase, Flutter, Maps and so on. None are relevant to translation work; leave them all unticked, as each adds its own tools alongside Supervertaler's.)

    **b. Set it up.** In Trados, open **Supervertaler Settings → AI Settings → Connect AI assistant…**, scroll to **Google Antigravity**, and click **Set up Antigravity**. (From v18/19.20.217. Earlier versions have **Install Antigravity skill** there, which does the last of these three things only – follow *By hand* below for the rest.) It:

    - downloads the server and keeps it in your Supervertaler data folder;
    - registers it in Antigravity's configuration file, `%UserProfile%\.gemini\config\mcp_config.json`, under the name `supervertaler`. Other servers in that file are kept, and the file is backed up beside itself first. A file that is not valid JSON is left alone, and the message says so;
    - installs the skill that tells Antigravity to use the Supervertaler tools (see *e* below for why that matters).

    Then quit Antigravity and start it again, start a **new conversation**, and with Trados Studio running ask: *"What Trados project is open?"* That is all; the rest of this step is for checking, and for doing it by hand.

    **By hand: get the server.** Exactly as in step 3a – **Download server (.zip)**, unzip it, and put `SupervertalerMcpServer.exe` somewhere permanent.

    > **Where Antigravity keeps this.** Skills and MCP servers are under **Plugins** in the left sidebar (below **Automations**), on its **Installed** tab – not in **Settings**. Earlier 2.x versions called that page **Customizations**. In the **Knowledge Work** layout the Installed tab lists plugins only: skills and MCP servers keep working, but you cannot see or add them there. To see them, choose **Settings → General → Interface Layout → Software Engineering**. That only changes which controls are shown (it adds Git, terminal and code-review controls); you can switch back at any time.

    **c. By hand: add the server.** Open **Plugins → Installed** and click **MCP Servers** to expand it (each section there is collapsed until you click it). Click the **+** icon at the right of that heading. Or edit the config file directly – the copy icon next to the **+** gives you its location:

    ```
    %UserProfile%\.gemini\config\mcp_config.json
    ```

    ```json
    {
      "mcpServers": {
        "supervertaler": {
          "command": "C:\\Users\\<you>\\Supervertaler\\mcp\\SupervertalerMcpServer.exe",
          "args": []
        }
      }
    }
    ```

    JSON requires every backslash to be doubled, as shown – or write the path with forward slashes, which Windows also accepts. Quit Antigravity completely afterwards and start it again; the file is read at startup.

    A freshly installed Antigravity creates this file empty; paste the whole block above into it.

    **d. Check it.** **Plugins → Installed → MCP Servers** (Software Engineering layout) should list `supervertaler` with a green dot and a tool count – *"51 tools enabled"* at the time of writing, more as the plugin gains tools. Expand it to see the tool names. Then, with Trados Studio running, ask: *"What Trados project is open?"*

    > **Don't test it by asking the AI to list its MCP tools.** It will tell you, confidently, that it has none – even with every tool connected and working. Models are unreliable about their own toolset. Trust the Settings panel and a real question instead.

    **e. Teach it to use the tools.** This step matters more here than with any other client. Antigravity's agent has a shell and a file browser, and left to itself it will try to answer Trados questions by digging through `projects.xml` and your project folder – slowly, and from stale data, because neither reflects what Studio currently has open. On one 675-segment project that meant eight minutes, thirteen shell commands and no answer; the same question with the tools named took fourteen seconds.

    Supervertaler ships the instruction file that fixes this, and **Set up Antigravity** (step b) installs it. It writes:

    ```
    %UserProfile%\.gemini\config\skills\supervertaler-trados\SKILL.md
    ```

    After restarting Antigravity, check **Plugins → Installed → Skills & Rules** (Software Engineering layout) – it appears as `/supervertaler-trados` with a `Global` badge, among Antigravity's own `Built In` skills. Start a **new conversation**; one already running keeps the instructions it began with. The Gemini CLI reads the same folder, so it is covered by the same click.

    The skill tells the agent to load your recorded decisions first, then run the `check_*` tools, then read the bilingual text – and not to write scripts to do any of it. Because it ships with the plugin it stays current: it names specific tools and rules, and a copy pasted by hand would slowly start describing a toolset that no longer matches. If you have edited your own copy, the button backs it up before replacing it.

    > **Gemini CLI** (terminal, no interface) reads a *different* file. Register the server with `gemini mcp add supervertaler --scope user "C:\Users\<you>\Supervertaler\mcp\SupervertalerMcpServer.exe"`, which writes to `%UserProfile%\.gemini\settings.json`. Watch for its folder-trust gate: in a folder you haven't trusted it disables every MCP server – including user-scope ones – and says so when you run `gemini mcp list`.

6. **Other MCP clients (Claude Code, etc.)**: click **Copy config snippet** and paste it into the app's MCP configuration, adjusting the path to where you saved `SupervertalerMcpServer.exe`. The snippet is in Claude's JSON format; clients that use a different format need the same two facts – the transport is STDIO, and the command is the path to that exe.

Then open a project document in the Trados editor, and ask your AI app: *"What's the status of my Trados project?"*

> **Tip.** The connection starts automatically **as soon as Trados Studio is running** – no document or panel needed, so machine-wide questions ("what projects do I have?") work straight from the Projects view, with no project open. From v18/19.20.206 this holds in Studio 2022 too, and the connection starts together with Studio. Tools that need a document open in the Editor say so plainly, and the assistant can open one with `open_project`. (History: before v18/19.20.206, Studio 2022 started the connection only once you had opened a document, so until then every tool failed with "handshake file not found" – even listing your projects or templates; in Studio 2024 and 2026 it was there with no project open, but only about 15 seconds after Studio's window appeared. Earlier still, on 18.20.99–18.20.111 the connection started when you opened a document in the editor; before 18.20.99 you had to click the Supervertaler Assistant panel once per session.)

Install the extension **or** use a manual config entry – not both, or every tool will appear twice in the AI app. The Connect dialog warns you if it detects this.

## Privacy and security

Everything stays on your computer:

* The connection between the AI app and Trados runs over **localhost only** – nothing is exposed to your network or the internet.
* Every Trados session uses a **fresh access token**; only programs on your own machine that hold the token can connect.
* Your project data goes to an AI model only when *you* ask the AI a question about it, through the AI app you chose – exactly as if you had pasted the text yourself. The MCP server itself sends nothing anywhere.
* File search is off unless you switch it on. When it is on, the names of files and folders in the folders you listed go to the AI model in the same way; what is in the files does not. See [Finding files by name](#finding-files-by-name-from-v181920217).

## Requirements

* Supervertaler for Trados with an active licence or trial (the bridge is part of the AI Assistant).
* An MCP client that runs local STDIO servers on your own machine: Claude Desktop (recommended, one-click install), ChatGPT desktop, Google Antigravity, Claude Code, Gemini CLI, Mistral Vibe CLI, or similar. This means an app that executes the server **on your PC** – the claude.ai and chatgpt.com *websites*, and Mistral's Vibe web app, all run servers in the cloud and cannot reach a local one.
* Windows (the MCP server is a self-contained exe; no additional runtimes needed).

## Keeping it up to date

**The MCP server is a separate component and does not update with the plugin.** Updating Supervertaler for Trados through the App Store updates the half that lives inside Studio; the `.mcpb` extension (or the unzipped exe) is installed in your AI app and stays exactly as it was until you replace it. The two halves talking to each other across a version gap is the single most common source of odd behaviour.

After a plugin update that mentions the MCP server in its release notes, reinstall the extension: download the current `.mcpb` from the [latest release](https://github.com/Supervertaler/Supervertaler-for-Trados/releases/latest), install it the same way you did the first time, and restart your AI app. Installing over the existing extension is enough; there is nothing to uninstall first.

Good news first: **the list of tools is not baked into it.** The server asks Studio for the current tool list every time it starts, so tools and options added by a plugin update work with an older server – provided Studio was running when your AI app started. What *is* fixed at install time is the server's own behaviour, and the one symptom worth recognising is:

* **Errors mentioning a timeout of 30 seconds.** That limit was raised to 5 minutes in v18.20.148, so if you still see it, the installed server predates that release and should be replaced.

## Troubleshooting

* **The AI doesn't know about a tool or option the release notes describe** – this is almost never a stale download. The tool list is read from Studio once, when your AI app starts, and kept for that whole session, so an option added by a plugin update is missing simply because the AI app was already running (or started while Studio was closed) – a new option is then dropped from the call silently rather than reported as an error. The fix is order, not reinstallation: **start Trados Studio first, then start (or fully restart) your AI app.**
* **Double-clicking the `.mcpb` file asks which app to open it with** – your system has no `.mcpb` association. Cancel the dialog and instead either **drag the `.mcpb` onto the Extensions page**, or use the **Advanced settings → Install extension** button on that page (**Settings → Desktop app → Extensions → Manage**). (Drag-and-drop works once the Extensions page has finished loading – if it's stuck on "Loading extensions…", see the next point first.)
* **The Extensions page is stuck on "Loading extensions…"** – the page needs to reach Anthropic's extension directory once before it renders; we've seen it hang on the Microsoft Store build of Claude Desktop. Fully quit Claude Desktop (including the system tray icon) and reopen it; check your internet connection. If it keeps hanging, there's a universal fallback that skips the Extensions page entirely: download `Supervertaler-MCP-Server-exe.zip` instead, unzip it somewhere permanent, and use the **Copy config snippet** button in the plugin's Connect dialog to add the server manually to `claude_desktop_config.json` (Claude Desktop → Settings → Desktop app → Extensions → Manage, then **Edit config** under **Local MCP servers**; in older versions: Settings → Developer → Edit Config).
* **The AI says it can't reach Trados** – make sure Trados Studio is running; from v18.20.112 the connection starts with Studio itself (on 18.20.99–18.20.111 you additionally needed a document open in the editor, and before that a click on the Supervertaler Assistant panel – updating the plugin removes those steps). From v18/19.20.206 it starts together with Studio, with no project open, in Studio 2022 too; before that, Studio 2022 needed a document open first. The message itself now says whether Studio isn't running or is still starting ("try again in about 20 seconds"). The Connect dialog's status lines show whether the connection is up. Tools that read the open document still need one open, and will say so; the assistant can open one with `open_project`.
* **ChatGPT says the server failed to start with "Windows error 267" ("The directory name is invalid")** – the chat belongs to a ChatGPT project whose folder no longer exists, for example because you renamed or moved the job folder after creating the project. ChatGPT starts the server in that folder, and Windows refuses to start a program in a folder that is not there. Ask in a new chat outside the project, or point the project at the folder's new location.
* **Tools appear twice in Claude Desktop** – you have both the extension and a manual config entry; remove one (see above).
* **Mistral Vibe CLI shows a permanent "cannot connect" message, but `/mcp` lists the server as enabled** – `/mcp` reports what is *configured*, not what is *connected*, so the two are not in conflict: the banner is right and the server really did fail to start. On Windows the usual cause is the path in `command` being written as a plain string, which Vibe splits with POSIX rules and strips the backslashes from. Put the path in square brackets, or use forward slashes – see step 4 of [Setting it up](#setting-it-up). A second, milder cause is Vibe's 10-second start-up limit expiring while Studio is still busy; raise `startup_timeout_sec`.
* **The AI refuses to change segments and mentions two instances** – you have both Studio 2024 and Studio 2026 open, and it will not guess which one you mean. Tell it (*"use the 2026 one"*), or close the Studio you are not working in. Reading still works throughout. See [Two Studios open at once](#two-studios-open-at-once-from-v1820184).
* **The AI says file search is off, or that Everything is missing or not running** – see [Finding files by name](#finding-files-by-name-from-v181920217): tick **Allow file search** and list at least one folder, install Everything and `es.exe`, and make sure Everything is running.
* **Term lookups return nothing** – check that your termbase/database path is set correctly in the Supervertaler settings (the same path TermLens uses).
* The bridge writes a diagnostic log to `<your data folder>\trados\runtime\bridge.log`.

Development of this feature is tracked publicly in [issue #44](https://github.com/Supervertaler/Supervertaler-for-Trados/issues/44) – feedback and use-case ideas are very welcome.
