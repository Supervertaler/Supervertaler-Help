# Changelog

The documentation at [docs.supervertaler.com](https://docs.supervertaler.com).
Cloudflare Pages builds on every push to `main`, so there are no releases and no
version numbers – the headings are dates.

This file starts on 2026-09-16. Anything before the entries below is in the git
history rather than here, because reconstructing it after the fact would be
guesswork.

## 2027-01-01

- **Your API keys: a page for all four products.** A new page, *Your API keys*, at `/api-keys`, is where the products' one-time notice "New: your API keys are now stored more safely." will link to. A note at the top says that it describes the coming versions. The older pages that describe where keys are kept stay as they are until those versions are released.

## 2026-12-28

- **Say "non-translatable" (Trados 218).** *SuperVoice* lists the new command, which adds the selected words to your termbases as a non-translatable term, and says that a command with a hyphen in its name can now be heard. *Adding Terms* mentions the command too.
- **SuperVoice as a tab (Trados 218).** *SuperVoice* says where to find it now: a tab of the Supervertaler Assistant pane in a new installation, a pane of its own otherwise, and how to switch. *General settings*, *Matches tab* and *SuperSearch* cover the new tick box, and that the one-time notice at start-up can offer three tabs.
- **The Batch Operations tab is now called Batch (Trados 218).** The pages use the new name wherever they mean the tab. The feature, and its page, are still called *Batch Operations*.
- **What is sent to the AI, corrected.** *Privacy* (Trados) now says that the text of the open document goes to your AI provider by default, how to switch that off, and that chat history is saved on your computer. *Local models* and *Context layers* (memoQ) say that AutoPrompt, and the chat with **Whole document** ticked, send the document text to a local server too.
- **Smaller corrections (Trados).** Nine AI providers, not seven, and which of them can use Studio Tools. The $0.50 warning is for Chat and QuickLauncher, not Batch Translate, and the cost guide explains batches of 20. Surrounding segments: five on each side, adjustable. Where chat history and logged prompts are kept. The statistics server's code is not public.

## 2026-12-27

- **Dictate, pause, done (Trados 218).** *SuperVoice* now opens its dictation part with the simplest way: say "dictate", say your text and pause. Setting that up with Wispr Flow takes one tick. Ending a dictation with "stop now" and the ZZEND marker moved to a section of its own, for other dictation tools. The page also covers "delete" on its own and choosing an internal action from the menu.

## 2026-12-24

- **Switching on translation in memoQ, step by step.** *Installation* (memoQ) said to tick Supervertaler under **Options → Default resources → MT settings**, but that list holds memoQ's MT profiles. It now explains how to select or create a profile, tick Supervertaler on its **Services** tab and open its settings with the gear icon, and gives the recommended **Settings** tab choices. *Getting started*, *The Supervertaler editor* and *AI assistants* describe the same route.
- **When Supervertaler is missing from memoQ.** *Troubleshooting* (memoQ) covers a memoQ folder with a longer name, such as `memoQ-12-7-22`, which the installer of 0.1.34 and earlier skips, and an MT list that shows only profiles.

## 2026-12-23

- **Quick-add on Ctrl+Shift+Down and Ctrl+Shift+Up (Trados 217).** *Keyboard Shortcuts* replaces Focus Previous Row with Select Next Row Content and Select Previous Row Content in the table of Trados defaults to clear, and explains the move from Alt+Down and Alt+Up, who gets the new keys, the one-time notice that frees them, and how to free them yourself if you closed it. *Adding Terms*, *TermLens*, *Voice Commands*, *Installation* and *Troubleshooting* give the new keys.
- **One way to install the Claude Desktop extension.** The *MCP Server* pages for Trados, memoQ and Workbench now all say **Settings → Desktop app → Extensions → Manage → Advanced settings → Install extension**, and not to double-click the `.mcpb` file, which does nothing on many computers. They disagreed about double-clicking and dragging.
- **One start-up notice offers both Assistant tabs (Trados 217).** *Matches tab*, *SuperSearch* and *General settings* say that an installation from before 217 is offered the Matches tab and SuperSearch as a tab once, in one notice, that either can be taken without the other, and that the change applies after Trados Studio is closed and reopened.
- **New defaults in Trados 217: SuperSearch as a tab, and the Studio TMs in EverTM Matches.** *SuperSearch*, *General settings* and *Matches tab* say that SuperSearch is a tab of the Supervertaler Assistant pane in a new installation, and that an installation from before 217 keeps it where it was. *EverTM Matches* says that **Also show matches from the project's Studio TMs** is on to start with, and stays off for anyone who switched it off.
- **Finding files by name (Trados 217).** *Supervertaler MCP Server* (Trados) gains *Finding files by name*: the `find_files` tool, how to switch it on and list folders, what is and is not sent to the AI provider, that it needs Everything, `es.exe` and the assistant extension from 217, and which parts of Everything's search syntax it accepts.

## 2026-12-18

- **Sections for the Settings dialogue's new Help links to open (Trados 216).** From 216 each section heading in the Settings dialogue has a **? Help** link that opens the heading here that explains it. Two sections had no text yet: *General settings* gains **Diagnostics** (the diagnostic log, where it is and what the three buttons do), and *SuperSearch* gains **Searching GroupShare translation memories** (the login on the GroupShare tab). *General settings*, under *Team folder*, now mentions the usage tick box. Renaming a heading that a link opens breaks the link: the plugin's `tools\settings_help_links_test.ps1` shows which.

## 2026-12-17

- **Bank names with an underscore at the start or end (Trados 216).** *SuperMemory*, under *Creating*, says that **+ New memory bank…** and **Rename** keep such an underscore from 216, that these names sort to the end of the list, and what to do on an earlier version.
- **The Set up ChatGPT desktop button is on the Trados MCP page.** *Supervertaler MCP Server* (Trados), step 3, now starts with the button in the **Connect AI assistant…** dialog, which fetches the server and writes the entry in ChatGPT's settings file for you. The steps by hand stay, as the alternative.
- **Banks with a folder name of your own, and a missing bank (Trados 215).** *SuperMemory*, under *Creating*, says that a bank made outside Supervertaler is read under its folder's own name, why earlier versions could leave such a bank out without a word (and the rename that works round it), and that a missing active bank now gives a line in the Batch Translate log, the warning in Preview prompt and a notice in the chat. Under *Seeing, renaming and deleting*, renaming works for such banks and for a change of capitals only. Publish with Trados 215.
- **Keeping tools away from ChatGPT, and a tidier config block.** *Supervertaler MCP Server* (Trados) gains a step on `disabled_tools`: a line in the server's block in `config.toml` that stops ChatGPT and Codex using the tools it lists, with an example that keeps the assistant with the open project (`open_project`, `list_projects`, `list_tms`), and a note that **Set up ChatGPT desktop** keeps the line (and an `enabled_tools` line) from Trados 215 on. The memoQ and Workbench MCP pages cover it briefly; the memoQ page says its button still drops the line for now. The `type = "stdio"` line is gone from the ChatGPT config blocks on the Trados and Workbench pages: Codex does not use it and warns about it. Publish with Trados 215.

## 2026-12-16

- **An empty Progress (Segments) column after creating a project (Trados 215).** *MCP Server*, under *Creating a project*, says that the assistant now runs Translation Count on a new project's files, and that selecting the files and running **Batch Tasks > Translation Count** fills an empty Progress (Segments) column, also for a project made with an earlier version. Publish with Trados 215.
- **Where each translation came from, and TM matches, in Revise and the AI Proofreader (Trados 214).** *Revise* says that every segment carries its origin as Trados records it (a fuzzy or 100% match with its score, a context match, machine translation or work done in Trados), and gains a section, *Adapting fuzzy matches*: with **Send TM matches to the AI** ticked, a fuzzy match's source is shown next to the segment's own. *AI Proofreader*, *Batch Translate* and *Clipboard Mode* say the same where it applies.

## 2026-12-15

- **Clipboard Mode copies the memory bank (Trados 214).** *Clipboard Mode* lists SuperMemory among what is copied and gains a section, *The memory bank*: the same block as a run, under the same setting, and how a large bank is narrowed without an AI call (a run's earlier selection for the document, else terminology only). *Revise*, *AI Proofreader* and *Project Instructions* no longer say Clipboard Mode leaves the bank out.
- **Segment numbers, document content and stopping the TM search (Trados 214).** *Revise* and *AI Proofreader* say that segments carry the numbers Studio shows, in the request, the reply and the Reports tab, and that a request already holding the whole document (for Revise, every translated segment) does not send it again. *Clipboard Mode* says the same, and that **■ Stop TM search** ends a long TM search with nothing copied. Publish with Trados 214.

## 2026-12-14

- **Project instructions (Trados 214).** New page *Project Instructions*, under Memory: a `supervertaler-instructions.md` file in the Studio project folder, with per-language files, that every AI task sends above the memory bank; where it ranks, editing it with **Instructions** on the SuperMemory toolbar, reading it afresh, the size limit and what is not sent. *AI Integration*'s "Which source wins" list gains the bank's project notes and the instructions; *Context layers*, *Project Settings* and *SuperMemory* say where the file goes and how Preview prompt shows it; *SuperMemory* describes the Report's new paragraph on it, and *Supervertaler MCP Server* says that `get_supermemory_context` (also with SuperMemory off) and `get_prompt_context` return it. *Clipboard Mode* lists the instructions among what is copied and now says plainly that the memory bank is not copied.
- **"Not a bilingual file" after an export (Trados).** *Supervertaler MCP Server* says why Studio will not reopen a file after Generate Target Translations, and that **Revert to SDLXLIFF** in the Files view makes it editable again.
- **Batch tasks on a named project (Trados 214).** *Supervertaler MCP Server* says that `analyze_files`, `pretranslate`, `update_tm` and `export_target` take `project`, why an unattended run passes it to `export_target` after closing a job's documents, and that a refusal names the project.

## 2026-12-13

- **Clipboard Mode works for Revise too (Trados 213).** *Clipboard Mode* now names all three Batch Operations modes, Translate, Proofread and Revise, and links to the one case Revise refuses: a document merged from several files.
- **The Library's preview and folder order (Trados 213).** *Organising Prompts* says how to edit a prompt (double-click or right-click it in the list or in the read-only preview, or the toolbar's **Edit**), that a built-in prompt is copied with **Clone**, and that the main folders follow the Batch Operations order: Translate, Proofread, Revise, then QuickLauncher.

## 2026-12-12

- **Saving and exporting over MCP (Trados 213).** *Supervertaler MCP Server* says that `save_document` answers only once the file on disk was written and never leaves a Save As window waiting, and that `export_target` needs the project's documents closed first, with the reason, under *Running Studio with no one at the keyboard*.
- **Language codes in SuperMemory file names (Trados).** *SuperMemory* and *AI Integration* say what a language code in a file name must look like: a two-letter language code, optionally with a region or script (`nl-BE`, `en-GB`). The old wording, "only two-letter codes count", read as if `nl-BE` would not work. Both pages also say that a code names one target language, not a pair.
- **Project settings (Trados 213).** *Project Settings* lists the memory bank, the three prompts (translate, proofread, Revise), the client and the reference drawings folder among what is kept per project; says what a project opened for the first time starts with, where the settings are kept (in the Studio project and in a file in the data folder), and that a project's own SuperMemory file goes by the project's name. The old caution that moving a project loses its settings is replaced by *Moving or renaming a project*: since 20.198 the settings follow the project, except for a copy or a project whose old place is on a disconnected drive.
- **Quick Add's background references (Trados 213).** *Quick Add* calls the tick box by its name in the dialogue, **Save as background reference instead** (it said "Save as raw note"), and says what it changes: a note in `reference/` that is never read into a prompt, only one field needed, nothing appended to the prompt, and no note in an approved bank.
- **The free Qwen notice (Trados 213).** *AI Settings* says that the AI Assistant tells you once, in the chat, when it has moved a saved free Qwen 3.8 to the paid version.
- **AI models brought up to date (Trados 213).** *AI Settings*, *AI providers*, *AI cost guide* and *SuperBench* list GPT-6.3 Astra, GPT-6.2 Sol (the new OpenAI default), Gemini 4 Carbon and DeepSeek Flash (V4.1), say what happens to a saved model the provider has retired (Gemini 4 Argon, Gemini 2.5, GPT-5, DeepSeek V4 Flash, the free Qwen 3.8), and give Gemini 3.8 Flash's January 2027 price.
- **Revise prompts over MCP (Trados 213).** *Supervertaler MCP Server* says that `get_active_prompt`, `set_active_prompt` and `get_active_project` cover the Revise prompt too, and when a Revise run with it would be refused.
- **Revise (Trados 213).** New page *Revise*, under Batch Operations: the third Batch Operations mode, which makes a change you describe to existing translations and shows each change as a proposal on the Reports tab. It covers writing a Revise prompt, what is sent, applying the changes, segments with no answer, Clipboard Mode and the saved report. *Batch Operations* lists the mode.
- **Opening, switching and closing documents over MCP (Trados 213).** *Supervertaler MCP Server* lists `list_open_documents`, `activate_document`, `close_document` and `close_project`, and describes what is new in `open_project` (adding a project to the Projects list, one tab per file). Two new sections: *Switching and closing documents*, and *Running Studio with no one at the keyboard*, on how the tools behave when Studio shows a window that waits for an answer.
- **EverTM Settings (Trados 213).** EverTM's window is now called *EverTM Settings*: *EverTM* renames its section and the links to it, and *Browsing EverTM* describes the browser's new **EverTM Settings...** and **Removed translations...** buttons. *EverTM Matches* lists the two window items in *Options* and says where to restore a removed translation.

## 2026-12-11

- **Folding the details away in EverTM Matches (Trados 213).** *EverTM Matches* has a new section, *Folding the details away*: the ▾ Details strip, the one-line summary, the hover pop-up and what "2 older" does while they are folded.

## 2026-12-10

- **Prompt caching for Claude through a custom provider (Trados 212).** *AI Settings* has a new section, *Claude through a custom provider: prompt caching*, with Cortecs as the example; *AI cost guide* now names custom providers where it says which routes to Claude are cached, and says where a gateway's cache is held.

## 2026-12-05

- **New product section: Supervertaler Tulip.** Five pages for the translation memory viewer and editor that is being built: *Supervertaler Tulip*, *Installation*, *Opening a translation memory*, *Filtering* and *Editing and saving*. Every Tulip page carries a banner saying it is under active development and will be released soon; the home page has a card for it. Tulip is the fifth product in `src/products.ts`, with its own sidebar group, search badge and llms.txt subset.

## 2026-12-02

- **Placeholder names in examples.** *memoQ prompt editor*, *memoQ terminology* and *EverTM Matches* used a real termbase and project name in their examples; they now use Acme.
- **Trados 18/19.20.211 released.** The "Coming in 211" notes are gone from *File Attachments*, *TermLens* and *TermLens popup*.

## 2026-12-01

- **memoQ: new page, *Supervertaler Chat*.** For Supervertaler for memoQ 0.1.34: the chat in the Supervertaler window. Opening it (Start menu, **memoQ → Chat with the AI**), beside the prompt on a wide screen or as a tab on a narrow one, **⧉ Pop out** with **Keep on top**; asking, choosing the model, Stop and Retry, cost, text size; what goes with each question from the memoQ project (**Segment**, **Terms**, **SuperMemory**, **Whole document**) and what it needs (the live document link); pictures; documents, with a PDF sent as PDF or as text only, how long a document keeps being sent, and the warning before a large send; saved conversations and where they are kept; privacy. In *Features (memoQ)*, after *The Supervertaler Editor*. *Supervertaler for memoQ* (the overview), *The Supervertaler Editor* and *memoQ and Trados Compared* now point to it, and no longer say memoQ has no chat.
- **Trados: the way back to no project bank, and Quick Add on `_shared` (18/19.20.211, not released yet).** *SuperMemory*: picking **(no project bank)** in the Memory Bank dropdown takes a project's bank away; the dropdown's label is now **(no project bank)** (the longer one did not fit), also on *AI Integration* and *Batch Operations*; Quick Add's line under the bank list says when an entry goes to `_shared`.

## 2026-11-29

- **Sidekick 2026.11.29.6: inserting only the text you asked for.** *AI actions → The answer*: **Insert & close** types the part of the answer the AI marked as meant for pasting; Enter does the same; when there are several versions each has a number and that digit inserts it; a selection in the answer is inserted instead; errors cannot be inserted.
- **Sidekick 2026.11.29.6: the update notice.** *Installation → Updating*: once a day Sidekick asks GitHub for the latest release and offers a newer one in the tray menu, downloading nothing; how to switch it off. *Settings and files*: the `[Update]` section of `settings.ini`, and the two tray menu entries. The sentence saying the tray icon follows the taskbar's theme is gone: since 2026.11.19.4 there is one icon.
- **Sidekick 2026.11.29.6: empty model boxes.** *QuickTrans → Choosing models*: an empty box uses the engine's default and names it in grey; **Models** and **Show all models** have tooltips; unticking **Show all models** brings back the short list.

## 2026-11-28

- **Trados: no "default" memory bank by fallback (18/19.20.211, not released yet).** *Batch Operations*, FigureLens: with no project bank chosen, both Describe buttons ask which bank first (create the project's, use an existing one, or cancel). *SuperMemory*: new paragraph saying nothing is written into a bank you did not choose, Quick Add and Add segments included (*Add segments* page too). *Quick Add*: "Also append to active translation prompt" starts unticked and is greyed out for a shipped prompt. *MCP Server*: `get_tracked_changes` with `save` is refused until a bank is chosen. *Obsidian setup*: the example path no longer names a `default` bank.

## 2026-11-27

- **Trados: PDFs in the chat, as the PDF or as text only (coming in 18/19.20.211).** *File Attachments*: a new section, *PDFs*. A PDF goes to the AI as the file itself by default (Claude, OpenAI, Gemini, OpenRouter) or, chosen on the attachment, as its text only; the tooltip shows what each way costs. Models that cannot read PDFs get the text; a scanned PDF cannot go to them. A new subsection, *How long attachments stay in the chat*: a document goes with its question and the next two, and the saved chat keeps no PDF files. The formats table points PDF to the new section. Also: the **▾** on the PDF label, how a sent message says *as PDF* or *as text*, the line above the chat input that names the documents still being sent and counts down, and the same file attached twice going only once.

## 2026-11-26

- **Trados: the Ctrl tap for the TermLens popup is back, as an option (18/19.20.211).** *TermLens settings*: new section *TermLens popup key* (Alt+L, Ctrl tap or both; what counts as a tap; with a macro or text-expander tool, Alt+L is the safer choice). *TermLens popup* and *Keyboard shortcuts* point to it; the popup page no longer says the tap is gone for good.
- **Trados 18/19.20.210 released.** The "Coming in 210" notes are gone from *EverTM Matches*, *Try the example project* and *Removing MT Marks*; *EverTM* and *Keyboard shortcuts* say "from 210". *EverTM*, Learning as you work: units from Update Main Translation Memories now get their project and client. *AI Settings*, API key: the **Copy** button.
- **memoQ: MCP tool `list_terms`.** *Supervertaler MCP Server (Claude Desktop, ChatGPT)*, tool table: new row for `list_terms` (a whole Supervertaler termbase, page by page), and `lookup_term` hits now name their termbase and entry number, for memoQ 0.1.34.
- **Trados: MCP tool `list_terms`.** *Supervertaler MCP Server*, tool table: new row for `list_terms` (read a whole termbase a page at a time, Supervertaler and Trados `.ttb`/`.sdltb`), for 18/19.20.210. `lookup_term` gives each entry's number; `list_resources` gives each termbase one name and an id that all termbase tools accept; `check_terminology` reports an unknown termbase name as an error.
- **Trados: merging and splitting segments through the AI (18/19.20.210).** *Supervertaler MCP Server*: two new tools in the table, `merge_segments` and `split_segment`, and a new section, *Merging and splitting segments*. It covers when the AI suggests a merge (two short sentences that read better as one in the target language) and what it refuses: different paragraphs, locked or confirmed segments, a split inside a tag pair. A merge can't be undone with Ctrl+Z, and the section says Studio 2022 is not supported. Two examples in the cookbook. *memoQ → Supervertaler MCP Server*: the table says memoQ has no way to do this, so Claude asks you to join the rows (Ctrl+J).
- **memoQ 0.1.33.** *Prompt editor*, the usage statistics setting: the ping also sends the processor type and any virtual machine. *Supervertaler MCP Server*, troubleshooting: the fix for ChatGPT desktop seeing Trados instead of memoQ is available now (press **Set up ChatGPT desktop** again), not with Trados 18/19.20.210.
- **Workbench: new page, *Supervertaler MCP Server (Workbench)*.** For Workbench 1.10.382: connecting Claude Desktop (or another app that runs a local MCP server) to the project open in Workbench. What you can ask, installing the extension from the Workbench release on GitHub, the sixteen tools (reading the project, segments, the active segment, comments and prompts; going to a segment; term lookup; TM list and search; checks on numbers, tags, non-breaking spaces and inconsistencies), what it cannot do yet (it changes nothing), privacy, and troubleshooting. In *AI Translation*, after *Chat*. Its download link points at a file that release carries.
- **Usage statistics: the processor type, and the virtual machine for memoQ.** Trados *Usage statistics* (18/19.20.210): the ping reports the computer's processor type (arm64 on Windows on ARM, as on an Apple Silicon Mac), not the one Trados is emulated as; QEMU added to the list of virtual machines. memoQ *Prompt editor*, the usage statistics setting (0.1.33): the ping also sends the processor type and any virtual machine.

## 2026-11-25

- **Trados: new page, *Try the example project*.** For Supervertaler for Trados 18/19.20.210: how to make the example project (source and target language, Settings by **Ctrl+Alt+Shift+S** or the Add-Ins tab), what is in it (document, translation memory with planted exact, number-only, fuzzy and weak matches, termbase, memory bank), and a tour that names the sentences to try each feature on: TM matches, FuzzyFixer, TermLens, Alt+T and Batch Translate, Proofread, QuickLauncher and the memory bank. Linked from the plugin's closing message. In *Get Started*, after *Getting Started*.
- **Trados: the warning about a Studio running in the background** (from v18/19.20.210). *Troubleshooting → The installer finishes, but the plugin never appears* has a tip: Supervertaler now says at startup when another copy of the same Studio runs without a window. The same section and *Last resort* no longer say Studio never unpacks over an existing folder: it does when the package is newer, so what blocks a reinstall is a leftover folder of the same version (seen in Studio 2026's own code, 25 Nov 2026).

## 2026-11-24

- **Trados: a plugin that disappears after an update.** *Troubleshooting → The installer finishes, but the plugin never appears* now names updating Studio or the plugin as a typical moment for it, and has a note for people who installed from the App Store inside Studio: that route never shows the installer's **"Remove this plugin from all installation folders"** box, so download the `.sdlplugin` from the App Store website and run it with Studio closed. *Plugin not loading* points there instead of a plain "reinstall".
- **Trados: plugin folders for Studio 2022.** *Troubleshooting → Last resort: clean out every copy by hand* now lists the three Studio 2022 folders (`...\Trados Studio\17\Plugins\`) in their own block, like Studio 2024 and 2026, instead of telling you to change `18` to `17`.
- **Trados: new page *Removing MT Marks*** (coming in v18/19.20.210). The batch task **Supervertaler - Remove MT marks** takes the AT and AI marks (and the faded ones) off project files before delivery: when to use it and the contract caution, the steps, what it removes and what it leaves, locked segments, the report, large projects, how it differs from RWS's Batch Anonymizer, and questions. Listed under *More Tools*.

## 2026-11-23

- **memoQ: cleaning a Trados return package** (from v0.1.32). *Removing MT Marks* has a new section, *Trados return packages*: the editor's **memoQ → Remove MT marks from a Trados return package…** cleans the .sdlrpx itself, so Trados shows no AT, with nothing to change in memoQ. *Projects from a Trados package* points to it as the quicker route, and *Where it works* names both.
- **memoQ: the AI assistants page is now called *Supervertaler MCP Server (Claude Desktop, ChatGPT)*,** as on the Trados side, so it is found by looking for "MCP".
- **memoQ: removing MT marks from a Trados package, tested.** *Projects from a Trados package* now says we tested the route from start to finish: Trados accepted the cleaned return package, with no machine-translation origin on any row. The "Try it on a small job first" caution is replaced by a note that removing the package can't be undone, so keep the .sdlppx and the exported files until the client has accepted the job. Checking the return package's contents is now optional, and step 2 says which row to select and that the documents go with the package.
- **Trados: EverTM Matches** (from v18/19.20.210, still unreleased: publish with that release). A new page, *EverTM Matches*, under EverTM in the sidebar: opening the pane and freeing Alt+Shift+1–9 from Studio's Insert symbol actions; keeping Translation Results from coming to the front; what each match and its details show (Found in, the EverTM or Studio TM entry, Came from); inserting; Options; older translations; removing and editing a translation in EverTM, with Undo and Removed translations; matches from the project's Studio TMs (how they are marked, scores and penalties, the same translation shown once, number-only matches on wordless segments, slow or failing TMs); following EverTM's Enabled and Lookup ticks; the status line. *EverTM* lists it under *What you get* and *Coming in v18/19.20.210*, and no longer lists it as planned; *Keyboard Shortcuts* has an EverTM Matches section. EverTM itself is now in the sidebar, under Memory.

- **memoQ: removing MT marks from a Trados package.** *Removing MT Marks* has a new section, *Projects from a Trados package*: memoQ greys out **Remove** for documents that came in a Trados package (.sdlppx), so you remove the whole package in the **Packages** view, import the clean copies as new, create the return package as usual and check it contains every .sdlxliff before delivering. Step 3 points there when Remove is greyed out, and *Where it works* no longer says the documents can simply be removed.
- **Trados: the EverTM page no longer says EverTM is unreleased.** The "Not released yet – coming in 18.20.206" notice at the top is gone: EverTM has been in Supervertaler for Trados since version 18/19.20.206.

## 2026-11-22

- **Trados: F5 is no longer listed as a TermLens shortcut.** It never worked: the command was never registered with Trados Studio, and it has been removed (v18/19.20.210). *Keyboard Shortcuts* drops the F5 row, and *Troubleshooting* now says to click **↻** in the TermLens panel.

## 2026-11-21

- **Trados: each product's own prompt library** (from v18/19.20.210). *Data folder* has a new section, *Each product's own prompts*: Supervertaler for Trados keeps its prompts in `prompt_library_Trados`, next to `prompt_library` so older versions of the other products never list them twice, what the first start copies there and what it leaves, that nothing in the old folder changes, and what happens in a team folder. The folder tree, *Shared resources*, *QuickLauncher*, *Prompt File Format*, *Organising Prompts*, *QuickLauncher Shortcuts* and *MCP Server* no longer say the prompt library is shared with memoQ or Workbench.
- **Trados: FuzzyFixer's right-click menu name updated** (from v18/19.20.210). *FuzzyFixer* now names the menu entry **FuzzyFixer: repair fuzzy match**, as the plugin calls it since Supervertaler's right-click entries were grouped by what they do.
- **Trados: how a prompt is put together, corrected.** *Prompt File Format* (System prompt) said a prompt file is the user prompt, sent after a system prompt holding the termbase and TM matches. For Batch Translate, Translate active segment and Batch Proofread it goes inside the system prompt under `# CUSTOM INSTRUCTIONS`, and TM matches go in the user message; QuickLauncher prompts are the user message. *Prompt Variables* said Batch Translate adds language-specific checks: it adds number-formatting rules, and the checks (Dutch, German, French) are Batch Proofread's. *Default Prompts* named a "no full corrected translations" rule: proofreading now asks for a Corrected line, which Apply writes into the segment. *Reports* said every request has a card: a Batch Translate run has one card for the whole run.

## 2026-11-20

From v18/19.20.209, still unreleased. Publish with that release.

- **Trados: Project templates.** A new page under Settings, *Project templates*: what a Studio project template holds, Studio's and Supervertaler's; making one that carries Supervertaler's project settings; the Project templates window (what a template holds, what applying it to the open project would change, keep and add, packages and GroupShare); saving the open project as a template, updating a template from a project, and editing a template's Supervertaler project settings and customer (only templates in this Studio's list, with a backup put back on failure); Studio customers; using a template on another computer; and what a template tells someone you send it to. *General settings* and *Per-Project Settings* link to it. The plugin's Project templates window and its Settings section open it.

## 2026-11-19

From v18/19.20.209, still unreleased. Publish with that release.

- **Trados: a model per kind of task.** *AI Settings* has a new section: the three lists Light tasks, Translation (the former Model) and AutoPrompt, what each is used for, the Follow Translation entry, when a cheap model for Light tasks pays, and what a small test of 30 repairs showed. Claude Haiku 5.5 is in the Claude list, with its price and the higher price above 100,000 tokens.
- **Trados: Proofread active segment.** *AI Proofreader* has a new section, *Proofreading one segment*: Ctrl+Alt+P, what the window shows, what is sent, how a correction is written, and that no report is touched.
- **Trados: the top of the QuickLauncher menu.** *QuickLauncher* describes the three fixed entries and their keys (Alt+Q, then T, F or P), that the menu opens without prompts, and that a prompt kept twice in the library is listed once. *Keyboard Shortcuts* lists Ctrl+Alt+P and the three keys.
- **Trados: FuzzyFixer.** *FuzzyFixer* says that its window names the model, that it uses the Light tasks model, and that a repair is listed as FuzzyFixer on the Reports tab and in the usage figures.

## 2026-11-17

From v18/19.20.208, still unreleased. Publish with that release.

- **Trados: FuzzyFixer is built.** *FuzzyFixer* loses its "Planned" banner and describes the feature as it is: Ctrl+Alt+F, the window with the repair shown as red and green changes, Enter or Alt+W to write and Escape or Alt+D to discard, which memories are searched (Lookup ticked), the three segments before and after instead of the whole document, Track Changes word by word, and every reason nothing is written. It is now in the navigation under Batch Operations, in *Keyboard Shortcuts* and in *Names*.
- **Trados: three smaller Track Changes items.** *Import/Export* has a new section, *With Track Changes on*: a re-imported correction marks only the changed words. *MCP Server* says that a comment is not a tracked change, and that `update_segments` and `find_and_replace` answer with `trackChanges: on` or `off`.
- **Trados: Batch Translate and Alt+T mark only the words the AI changed.** *Batch Translate* has a new section, *With Track Changes on*: a translation written over existing text is recorded word by word, how to use that to have the AI adapt fuzzy matches, what happens to an identical translation, an empty target and a segment that already holds tracked changes, and how to accept or reject each change in Studio.
- **Trados: a segment with tracked changes can be changed again, word by word.** *MCP Server* (With Track Changes on) and *SuperSearch* (With Track Changes on) say that a second or later change to a segment that already holds tracked changes is recorded word by word, no longer as one whole-segment change; what happens to an earlier insertion by the same author, to wording that is put back, and to another author's changes; that a whole-segment change remains where word by word is not possible, with the reason given; and, on *SuperSearch*, how to accept or reject each change in Studio.

## 2026-11-16

The Workbench items are from v1.10.377, released on this day. The Trados items are all from v18/19.20.208, still unreleased: publish with that release.

- **Workbench: Phrase MXLIFF.** *Phrase (Memsource) Workflow* is rewritten around the two formats, with MXLIFF recommended: importing (languages read from the file, which Phrase statuses become which Workbench statuses, locked segments, the summary, files that are refused), Phrase's tags shown as formatting in WYSIWYG view and saved back as Phrase's own tags, and exporting (only the translation and the confirmed flag change, which segments are left alone, and why it refuses after a split or join or with a different file). The bilingual DOCX section says the project now remembers its DOCX. *CAT Tool Integration Overview*, *Supported File Formats* and *Exporting Translations* list MXLIFF.
- **Workbench: Zulu, and one list of languages.** *Your First Translation Project* has a note listing the 54 languages every language list offers, Zulu new among them, and says that codes and names such as `nl-BE`, `zu-ZA` and `zul` count as the same language.
- **Trados: the Reports tab lists AI requests oldest first.** *Reports* has a new section, *The order of the cards*: newest at the bottom, a new card scrolls the tab down to it except while a proofreading report's findings are listed, a report's findings come first with the request cards below, finishing a proofread no longer removes the request cards, only Clear empties the tab, and the last 500 requests are kept. It also says that an Alt+T request is headed "Translate active segment". *AI Proofreader* and *AI Settings* (Prompt logging) say the same in a line each.
- **Trados: Translate active segment (Alt+T) and Batch Translate runs.** *Batch Translate* has a new section under *Progress and Logging*, *The progress window, and which pane is in front*: Studio brings Translation Results to the front during a run, the Supervertaler Assistant pane comes back once at the end, the run's own progress window ("Supervertaler – Batch Translate") with its Stop button, the project saved once at the end, and a tip to put the two panes in different window groups. A new section, *What changed for Alt+T in v18/19.20.208*: the pane is no longer brought to the front, the document is no longer saved after each Alt+T, the same context is sent with or without the pane, and its requests are named apart from Batch Translate.
- **Trados: Claude keeps the cached part for an hour for Alt+T and Chat.** *AI Cost Guide* (Prompt caching) has a table of which feature uses the one-hour and which the five-minute cache and what storing costs (2× and 1.25× the input price), why, what makes the cache start over, and a note on what Anthropic keeps and for how long; *Privacy* has the same note. Corrected cache-read rates on *AI Cost Guide*: Claude Sonnet 5.5 reads at a twentieth of the input price, like Opus 5.5, and Gemini 2.5 and 3.x at a tenth (90% off, where the page said 75%). *Token Usage & Costs* describes the new `in_cache_write_1h` field and the export column `input_cache_write_1h`, and the task `Translate` for Alt+T.
- **Trados: the chat.** *Chat* has three new sections: Supervertaler's own notices (the memory bank report, "Switched to memory bank …", "Prompt saved as …", the result of Harvest changes) are no longer sent to the AI or counted among the last 10 to 13 messages; the Report button, Harvest changes and (match by project name) switch to the Chat tab to show their answer; and the saved chat is no longer lost at start-up. *Supervertaler Assistant*, *SuperMemory* (The Report button) and *AI Cost Guide* (Chat token budget) point to it.
- **Trados: a project with no memory bank gets `_shared`.** *SuperMemory* (The `_shared` bank), *AI Integration*, *Context layers*, *AI Settings*, *Batch Translate* and *MCP Server* (`get_supermemory_context`) say that `_shared` is sent also when the dropdown shows **(no project bank – shared only)**.
- **Trados: AutoPrompt asks before it sends a very long document.** *AutoPrompt* describes the "Large document – AutoPrompt" window: from about 100,000 tokens, with the document's size, the token count and the estimated cost, Yes or No, and what it says for a model without a price or on your own computer.
- **Trados: document content is two tick boxes, and other early 208 items.** *Chat* and *Batch Operations* each describe their own **Include full document content in AI context** tick box, and *AI Settings*, *Context layers*, *AI Cost Guide*, *QuickLauncher*, *SuperBench*, *Clipboard Mode*, *AI Proofreader* and *Prompt variables* are brought into line. *Batch Translate* has a new section, *Which translation memories are searched*: only memories that are enabled with Lookup ticked; *Clipboard Mode* and *EverTM* follow. *MCP Server* covers the `open_project` and `select_trados_instance` fixes, and *Troubleshooting* the comment that is no longer reported as failed.

## 2026-11-13

- **Trados: EverTM's match percentages, numbers and stamps** (from v18/19.20.206, still unreleased). *EverTM* has a new section, *Match percentages*: EverTM scores a fuzzy match the way Studio does and highlights the differences in the same places; and, under *When only a number differs*, it puts your segment's number into its proposal and shows 99%, never 100%, but only when that cannot go wrong, and Pre-translate set to 100% only does not fill those segments. *Your own TMs always come first* no longer says an identical match may be shown twice: the very same translation unit from EverTM and a Studio TM is shown as one row. A new section, *What is stamped on a segment you confirm*, lists the six tick boxes in EverTM's window (Project, Client, End client, Subject, Document, User) and what unticking one does. *Learning as you work* says that a segment you have just confirmed can take a moment to show as a fuzzy match on the very next segments.
- **Trados: a General settings page, with stamping the project's name and client on Studio TMs** (from v18/19.20.206). A new page, *General settings*, first among the settings pages, goes through the General tab: Appearance, Privacy, Panels, Studio translation memories, Data folder and Team folder. Under *Studio translation memories* it describes the two tick boxes: what Supervertaler fills in and where you see it in Studio, why a TM stores only the fields it has, the **This project's TMs...** window (what its Project field and Client field columns say, and how it adds a missing field to a file TM of your own with the name and type the project's other TMs already use), what is never changed or filled in, the **Use this project's values...** button for a value that is not this project's, a tip on project templates, and why projects from a package or GroupShare are left alone unless you say otherwise. *Per-Project Settings* and *EverTM* link to it. On *EverTM*, the export time is now the measured one (10 million translation units in about 4 minutes) and the index rebuild after updating is given as about 6 minutes with 1.5 million translation units.
- **Trados: SuperMemory files for one target language, and which source wins** (from v18/19.20.206). *SuperMemory* and *AI Integration* describe files named after a target language (`style.nl.md`, `style.nl-BE.md`): which jobs each goes with, that all are sent when no document is open, and that only two-letter language codes count. *AI Integration* has a small table, *Which source wins*: the client's bank, then the termbase, then `_shared`, then translation memory matches. *The Report button* mentions the new paragraph *Files for one language*.
- **Trados: a TM match with other numbers is no longer called 100%** (from v18/19.20.206). *Batch Translate* says that a match is called 100% only when the stored sentence is identical, that a sentence differing only in its numbers is labelled "same sentence, different numbers" with your segment's text above the memory's, and that such matches are not sent with **Lowest TM match to send** at 100; *AI Settings* says the same under that setting. *Batch Operations* says Preview prompt shows the prompt exactly as sent, with its line breaks.
- **Trados: the AI assistant can open a project** (from v18/19.20.206). *MCP Server* lists the new `open_project` tool and has a new section, *Opening a project*. *Creating a project* now says the assistant can open the new project for you. The page also says the connection starts together with Studio, with no project open, in Studio 2022 too.

## 2026-11-10

- **Trados and Workbench: Claude Fable 5.2 replaces Fable 5.1** in the model lists on *AI Settings*, the AI Assistant's *Providers*, *SuperBench* (now the default judge), Workbench's AI translation *Overview* and *Providers*, and *PDF Rescue*. *AI cost guide* gives 5.2 the same cache-read rate as 5.1 (a fortieth of the input price). Fable 5.2 is now twice Opus's price, not 2.5 times. The SuperBench screenshot caption still names Fable 5.1, as the screenshot does. Publish with the Trados and Workbench releases that ship Fable 5.2.

- **Trados: EverTM keeps where each translation came from, and when** (from v18/19.20.206, still unreleased). *EverTM* has a new opening section, *Why EverTM*, on the copies of TMs that pile up with Studio's AnyTM. *What EverTM keeps* is rewritten: EverTM now keeps Project, Client, End client, Subject, Document, Source and Note with each translation unit, and when and by whom it was created and changed; where that comes from (TMX files, Studio TMs, Workbench TM names such as `ACME_Globex`, confirmed segments); one translation per sentence, the newest, with your language variant first and older ones hidden, never deleted; how re-importing fills in metadata and dates on translation units already there; and what Studio shows in Translation Results. New sections describe EverTM's window and AI Batch Translate's use of EverTM, and *AI Batch Translate* says its TM matches now include EverTM. *Importing* explains more plainly that nothing is stored twice and quotes the new import summary, and the page says "translation units" throughout, as EverTM's window now does.

## 2026-11-09

- **Trados: SuperVault is now called EverTM.** Its page moved to *EverTM* (the old address leads there) and *Supervertaler names at a glance* uses the new name. The page gains a section on exporting to TMX, a note on the size limit in Studio 2024, and what happens to an early test build's `supervault` folder. EverTM is still not released (it comes with 18.20.206), so the page stays out of the sidebar with its "Not released yet" notice.
- **Site: the serious problems from today's docs audit are fixed.** A check of all 187 pages against the products found pages that would send a user the wrong way; these are corrected:
  - *SuperVault* is not released yet (it comes with Trados plugin 18.20.206), so it is out of the sidebar, *SuperMemory* no longer links to it, *Supervertaler names at a glance* says it is not released yet, and its page, still at its address, opens with a "Not released yet" notice.
  - Four overview pages (*Supervertaler for Trados*, and Workbench's *Quick Start*, *AI Translation Overview* and *CAT Tool Integration*) had a block of links left over from GitBook that led nowhere on this site. Each is now a plain list of working links. One more such link on *SuperVault* is fixed too.
  - **Trados:** *Getting Started* said Ctrl+T translates a segment; it is Alt+T (Ctrl+T is Trados's own Apply Translation Result), and so do *MultiTerm Support* and *Quick Add* now. *Licensing* gave an old place for API keys, and its list of what the plugin connects to left out the update check, trial registration, DeepL and Google Translate, web searches and most AI providers. *Data folder* said the API keys there are encrypted; the data folder's `api-keys.json` is plain text, and a new warning says that sharing or syncing a data folder shares your keys. *Privacy* said usage statistics are opt-in; they are on by default, with one click to turn them off. *Context layers* said SuperMemory is sent by default; it is off until you tick it. *AutoPrompt* showed the old `⟦TC: …⟧` marker and called turning the notes into Trados comments "planned"; it is `[[TC: …]]`, and the option has been there since 18/19.20.198. *Backup* and *AI Settings* gave an old path for `settings.json`. *TermPicker* said the TermLens popup opens with a Ctrl tap (it is Alt+L), and *Usage Statistics* put the switch on a TermLens tab (it is Settings → General → Privacy).
  - **memoQ:** since 0.1.26 every request to a cloud provider carries the document's source text. *Context layers* said the model never sees the document and quoted the context box by its old name; it now describes the document layer, and *What leaves your computer* (on *Local models*) and the editor's *Settings* list say so too. *Supervertaler for memoQ*, *Installation* and the home page now mention local models through Ollama or an OpenAI-compatible server, which need no API key.
  - **Sidekick:** it is free and source-available, not open source (*Supervertaler Sidekick* and the home page). Van Dale and JurLex were listed as search sources but don't come with Sidekick. *Clipboard history* said the main window and the clipboard window use the same keys; they don't, and the page now says where they differ.
  - **Workbench:** *AI Translation Overview*, *Batch Translation* and *PDF Rescue* named AI models that are no longer offered. *View* described settings that don't exist and is rewritten from the real View Settings tab. *Termbase Search* pointed to a SuperLookup settings tab removed in v1.10.168. *Common issues*, *Performance* and *Spellcheck* sent you to View Settings for spellcheck, which is the 📝 Spellcheck button above the grid. *Language* showed a screenshot that was missing.

- **Site: the community is now on Reddit.** *Support* (Trados), *Troubleshooting*, *Context layers* and two Workbench pages now point to [r/Supervertaler](https://www.reddit.com/r/Supervertaler/) instead of GitHub Discussions. Links to particular old GitHub posts are unchanged.
- **Site: a calmer sidebar where pages and folders look different.** Bold text with an arrow is always a folder, which only opens and closes; every page is plain text, wherever it sits. The page you are on is shown the same way at every level: accent-coloured text on a light tint with a bar on the left, instead of a solid block whose size depended on the entry. A page that follows an open folder (*SuperVault* after *SuperMemory*) has a little space above it, so it no longer looks like that folder's last page. This replaces a change earlier the same day that drew such pages bold, like folders.

## 2026-11-08

- **Trados: SuperVault learns as you work** (from v18/19.20.206). *SuperVault* has a new section, *Learning as you work*: tick SuperVault's Update box and every segment you confirm, and every Update Main Translation Memories, goes into it; a correction replaces what it learned, imported units are never changed, and several Studios can share one SuperVault. *Importing* says that Import from Workbench first lets you choose Workbench's TMs. A new section, *What SuperVault keeps*, says which information comes along with a unit and which is left out (TMX properties, Studio TM fields, users and dates). *Setting it up*, *Where it lives* and *Keeping the index healthy* are brought up to date: SuperVault can be added in any language pair, starts empty without complaint, and updates its index in place for confirmed segments and small imports.
- **Trados: testing any OpenRouter model in SuperBench.** *SuperBench* has a tip on picking an OpenRouter model that isn't in the short list (Fetch list in AI Settings), and *AI Settings* now says that SuperBench uses the fetched list but not the Model ID box.

- **Trados: SuperMemory and SuperVault side by side.** The Trados sidebar has a new heading, *Memory*, holding *SuperMemory* (moved from under *Supervertaler Assistant*) and *SuperVault* (which had a heading of its own with a single page under it). Both pages, and *Supervertaler names at a glance*, now open with the same line: Supervertaler remembers in two ways – SuperMemory holds what you've learned, SuperVault what you've translated. The pages' addresses are unchanged.
- **Trados: in the TermLens popup, Up edits a match and Down shows its details** (from v18/19.20.205). *TermLens popup* says that Left, Right, Tab and Shift+Tab move between the matches, that Up now does what E does and Down what I does, and quotes the key line at the bottom of the popup. A new section, *Showing a match's details*, describes I and Down; the page did not mention I before.

## 2026-11-07

- **Site: Supervertaler names at a glance.** A new page, *Supervertaler names at a glance*, says in one line what each Supervertaler name means – SuperMemory, SuperVault, SuperSearch, SuperLookup, TermLens, TermPicker, AutoPrompt, QuickTrans, FigureLens and the rest, 28 in all – which of the four products has it, and links to its page in each. A short section, *Easily confused*, sets SuperMemory against SuperVault, SuperSearch against SuperLookup, TermLens against TermPicker and QuickLauncher against QuickTrans. It is the first page in the sidebar, above the four products, and stays there on every product's pages. The sidebar now also shows *SuperVault*, which was in the table of contents but had not reached the site's menu.
- **Workbench: SuperBrowser** is now spelt with a capital B, like the other Super- names, on its page, in the sidebar and on *Data folder*. Workbench's own menu and window title change in its next release.

## 2026-11-06

- **Trados: SuperVault** (from v18/19.20.206, published ahead of the release). A new page, *SuperVault*: one memory in the Trados plugin for every language variant and in both directions; what it offers (matches with differences highlighted, Analyze and Pre-translate, concordance, formatting brought along or the project's formatting penalty); why it never lowers a project TM's match (Studio's multiple-translations penalty, and how SuperVault ranks after your TMs); setting it up; importing TMX files, Studio TMs and optionally a Workbench memory, with duplicates stored once; where the memory and its index live; keeping the index healthy; speed. Listed in the sidebar under its own heading after SuperSearch.
- **memoQ: showing your changes as tracked changes.** A new page, *Showing Your Changes as Tracked Changes*, for when a client wants to see what you changed in a translation that is already in memoQ: export the document as a Two-column RTF, edit the target column (in Word or Workbench), bring it back with **Documents → Import → Update From Bilingual**, and tick **Import edits as tracked changes**. It says why to leave **Do not update if source segment is different** ticked, and that in a memoQ server project it works in your local copy if the project manager allows checking out and exporting. *Troubleshooting* links to it from the section on MT plugins switched off in a server project.

## 2026-11-04

- **Trados: chat in the AI Assistant uses the prompt cache** (from v18/19.20.205). *AI Cost Guide* no longer says that chat with Claude does not use the cache. *Prompt caching* lists the chat among the features that use it, and a new paragraph says what a chat message reads from the cache from the second message on (the instructions, SuperMemory, the document and the conversation so far), what it still pays in full (the new message and the active segment's details), what moving to another segment changes, and that each step of a tool-using answer reads the one before it. *Chat token budget* says the chat sends your last 10 to 13 messages and now drops older ones two exchanges at a time, so the conversation can be read from the cache.
- **Trados: a warning for source text outside any segment** (from v18/19.20.205). *Troubleshooting* has a new section, *Source text outside any segment*: what the pop-up and the yellow line across the top of the TermLens panel mean, why such text is invisible in the editor, skipped by QA and the word count and exported untranslated, how to list the stretches and go to the nearest segment, how to fix it outside the editor, and why paragraphs with no segment at all are not counted. *MCP Server* lists the new `check_unsegmented_text` tool, says that `get_active_project` warns about such text, and adds a prompt for it under *Quality and consistency*.
- **Trados: the MCP termbase tools handle abbreviations** (from v18/19.20.205). *MCP server* has a new section, *Abbreviations*: `add_term` stores a source and a target abbreviation with the pair, each beside its own term; `lookup_term` shows them and finds an entry by its abbreviation alone; `update_term` changes or removes them; `import_project_termbase` puts Abbreviation fields, and abbreviation columns of a CSV or TSV glossary, into those fields; and `check_terminology` accepts a translation that uses the target abbreviation. The tool table and the example prompts follow.
- **Trados: the AI assistant and segments that hold only tags** (from v18/19.20.205). *MCP Server* says that `get_segments` now lists segments that hold only tags – email links, a field, an image – and names a segment whose source is empty instead of leaving it out silently; that `update_segments` can fill a segment with a copy of its source, as Ctrl+Insert does; and that `check_tags` checks segments of tags only. A new safety rail says that a translation written without the segment's fingerprint is refused when its tags would not match the source's, and that a segment of tags only is copied, not retyped.
- **Workbench: a termbase's terms open in their own window, and "+ Add Term" opens a dialog** (from v1.10.376). *Termbase Basics* has a new section, *The Terms Window*. The Termbases tab lists the termbases, and right-click → **📝 Edit Terms…** opens a termbase's terms in a window of their own, with the filter, page size, sort, editing in the cells, **Forbidden** and 🗑. *Your First Translation Project*, *Termbase Search* (SuperLookup's **Edit in Termbase** opens the terms window) and *Term Extraction* follow. *Adding Terms → Manually* now describes the **Add Term to Termbase** dialog:
  - its boxes are labelled with the termbase's languages
  - the new term is selected after Save
  - empty terms and duplicates are refused
  - a locked or read-only database gives a message
  - a note says how to find the empty terms the old button left behind

## 2026-11-03

- **Trados: the TermLens popup opens with Alt+L.** *Keyboard shortcuts* still said a Ctrl tap, which no longer opens it.
- **Workbench: in the TermLens popup, Up edits and Down shows details** (from v1.10.375). *TermLens popup* says that **Up** now opens the highlighted entry for editing, like **E**, and **Down** shows or hides its details, like **I**. Only **Left**, **Right**, **Tab** and **Shift+Tab** move between the chips, and the page quotes the new key line at the bottom of the popup. *TermLens* says "cycle chips with Left and Right" instead of "with arrow keys".
- **Workbench: "stop listening" works, Gemini 4 Argon, and the OpenRouter list** (from v1.10.375). *Voice* lists "stop listening" among the built-in commands again: it now switches Always-On off. *Providers* gives the current models: GPT-6 Astra, GPT-6.1 Sol and GPT-6 Luna; Claude Sonnet 5.5, Opus 5.5 and Fable 5.1; Gemini 3.5 Flash and Gemini 4 Argon added to the Gemini list. For OpenRouter it says the dropdown now matches the plugins', with Claude Sonnet 5.5 as the default, that a model that has left the list is kept, and that free models are not for confidential work.

- **Site: the Sv brand mark is purple.** The favicon and the Sidekick icon in the menu go from black to purple, the brand's new colour on supervertaler.com too. The favicon no longer inverts on a dark tab strip: a purple disc shows on both. A link to a Workbench page pasted into WhatsApp, LinkedIn, Slack or X now shows Workbench's green mark rather than the brand one.
- **Site: an enlarged screenshot is no longer cut off by the menu.** Clicking a screenshot enlarges it over the whole window. The left-hand menu and the top bar used to stay in front of it and hide its left edge.
- **Workbench: the Clipboard Manager is gone** (from v1.10.374). Its page is removed, and its address now leads to Sidekick's *Clipboard history* page, because Supervertaler Sidekick is the clipboard tool. The other Workbench pages no longer mention the Clipboard tab, Settings → Clipboard, Ctrl+Alt+C or the tray's "Open Clipboard": *Keyboard Shortcuts*, *Editor Keyboard Shortcuts*, *Your first project*, *Data folder*, *Fonts*, *Theme*, *SuperLookup*, *Voice*, the Workbench overview and the home page. *Data folder* says the snippet and text-conversion folders are left over from v1.10.373 and older.
- **Workbench: Voice is commands only** (from v1.10.374). *Voice* is rewritten for the commands-only Voice tab, with a new screenshot. It also lists the built-in commands, explains the Add Voice Command box and says where Voice keeps its files:
  - The built-in dictation (push-to-talk with Whisper), the hold-to-talk key for commands and the "pause for external dictation" key are gone; for running text the page points to a dictation tool such as Windows voice typing or Wispr Flow.
  - There is one on/off switch (Ctrl+Alt+O), commands are spoken in English, and there is a new *What I heard* list.
  - One-word commands fire only when said on their own, speech that matches no command is never typed, and Keystroke commands no longer need AutoHotkey.
  - The status line shows *Starting…* while the speech model loads.
  - The shortcut tables, *General settings*, *Termbases* (no 🎤 Voice column), *AutoCorrect*, the memoQ page and the link titles follow.
- **Workbench: safe saving, the project folder, Ctrl+Shift+O and memoQ views** (from v1.10.374). *Backup* has a new section, *Safe saving and the .svproj.bak copy*: every save is all-or-nothing, the previous save is kept as `<project>.svproj.bak`, and a damaged project offers to open that copy; the auto-backup TMX now goes into the project's `tm/` folder. *The Project Folder* shows `tm/` and the `.bak`, and says that the files a project exports back into (memoQ, Trados, CafeTran, Déjà Vu, PO) are copied into `source/` too, and when that copy is used. **Import Document** is now `Ctrl+Shift+O` in *Keyboard Shortcuts*, *Your First Project* and *DOCX Import* (Ctrl+O stays Open Project). *memoQ* says that an XLIFF of a memoQ view imports every document, how memoQ's inline codes appear as numbered tags, and what happens to statuses and locked segments.
- **Workbench: QuickTrans difference marks, glossary synonyms, SuperLookup history** (from v1.10.374). *QuickTrans* has a new section, *Where the engines disagree*: the characters where each result differs from the first one are marked, the **Δ** button switches that on or off, and a click still inserts the exact translation. *TermLens* says that a synonym gets a chip of its own where it occurs, even next to the main term, and what it suggests. *Termbases* mentions the read-only **Synonyms** column. *User Data Folder* lists `superlookup_history.json` in `workbench/settings/`.
- **Workbench: one set of API keys for all Supervertaler products, locked to the computer** (from v1.10.373). *Setting Up API Keys* says that Workbench now uses the same keys as Supervertaler for Trados, memoQ and Sidekick, and what its first start does when its own key differs; that each key is kept in the Windows profile (`C:\Users\<you>\AppData\Roaming\Supervertaler\api-keys.locked.json`), locked to the Windows account – or in the Mac's Keychain – while the data folder's copies are still written; and what "can't be read on this computer" means and what to do. *Settings* and *User Data Folder* follow.
- **Sidekick: API keys also locked to the computer, and the "can't be read" message.** *Settings and files* says that each key is also kept in the Windows profile (`C:\Users\<you>\AppData\Roaming\Supervertaler\api-keys.locked.json`), locked to the Windows account, while the data folder's `api-keys.json` is still written; what the "can't be read on this computer" note and message mean and what to do; and what happens if the locked file is damaged. *QuickTrans* says that an engine whose key can't be read shows so in its row. Publish with the Sidekick change.
- **Sidekick: choosing the AI for AI actions.** *AI actions* now says how to pick the provider and model that answer AI actions, under **AI menu actions use:** at the top of **Settings → AI providers & keys…**: the six providers, the model lists, blank for the default, that the choice applies at once, and that it is not saved while the provider has no key Sidekick can use. *Settings and files* names that window for `[AI]`. Publish with the Sidekick change.
- **Sidekick: AI answers shown formatted.** *AI actions* has a new section, *The answer*: the answer window shows headings, bold, lists, tables and code formatted instead of as Markdown marks; what **Copy** (plain text, and formatted for Word), **Insert & close** (plain text), the right-click **Copy as Markdown** and selecting part of the answer give you; and how bullets and tables look in the plain text. Publish with the Sidekick change.

## 2026-11-02

- **Trados: API keys also locked to the computer, and the "can't be read" message** (from v18/19.20.204). *AI Settings* says that from v18.20.204 each key is also kept in the Windows profile (`%APPDATA%\Supervertaler\api-keys.locked.json`), locked to the Windows account, while the data folder's `api-keys.json` is still written; what the "can't be read on this computer" note and message mean and what to do; and what happens if the locked file is damaged. Publish with the release that ships it.
- **Trados: SuperBench with DeepL and Google Translate** (from v18/19.20.204). *SuperBench* explains that any slot can hold a machine-translation engine, what it is given (the source text only; DeepL also the neighbouring segments when document context is on), how the judge marks it, and what each engine costs per million characters. *AI Settings* gets a "Machine translation (SuperBench)" section: where to get each key, the Test button, and that the keys are shared with Sidekick. Both marked "from v18/19.20.204". Publish with the release that ships it.
- **Trados: two new voice commands, "split segment" and "merge segments"** (from v18/19.20.204). *SuperVoice* lists them in the command table (Studio's Split Segment, Alt+Shift+T, and Merge Segments, Ctrl+Alt+S) and says what to change if you have rebound those shortcuts. *Customising commands* no longer says to untick a default command rather than delete it: from 18/19.20.204 a deleted or renamed default stays that way after an update.
- **memoQ: API keys also kept locked to this computer** (from v0.1.29). *The Supervertaler editor* has *API keys are shared* in place of *API keys live in one file*: every key is also kept in `C:\Users\<you>\AppData\Roaming\Supervertaler\api-keys.locked.json`, locked to your Windows sign-in, nothing changes yet in how keys are entered, and a later version will stop keeping the plain-text copy in the data folder. A new subsection says what *Can't use your Anthropic key – it can't be read on this computer* means and what to do; the paragraph calling plain text a deliberate choice is gone. *Getting Started* links to the renamed section, and *Troubleshooting* has an entry for the message.

## 2026-10-29

- **memoQ: when Check now cannot confirm the licence** (from v0.1.28). *Licensing* says what to do when **Check now** answers that the licence server no longer has this computer's activation: enter the licence key again, in the key box the window shows once AI translation has paused, or after **Deactivate this computer** before then. *Troubleshooting* says the same under "AI translation is paused".
- **Trados: Gemini 4 Argon replaces Gemini 3.1 Pro** (from v18/19.20.203). AI Settings, Providers and Models, SuperBench and the AI Cost Guide now name Gemini 4 Argon as the top Gemini model, with its prices ($2 / $10 until 30 November 2026, $4 / $20 from 1 December) and its 95% cache discount, marked "from v18/19.20.203". Publish with the release that ships it.
- **Trados: SuperSearch's Replace All keeps a backup, and regular expressions stop after 2 seconds** (from v18/19.20.203). *SuperSearch* says that Replace All copies each file it changes on disk to a backup folder first, leaves files open in the editor alone, and how to undo it from the backup; and that a regular expression taking more than 2 seconds on one segment is stopped and reported.

## 2026-10-27

- **Trados: SuperCleaner, a new page – not released yet.** SuperCleaner tidies up Word documents as Trados converts them, so you get fewer tags: it joins pieces of text Word has split for no visible reason, and removes Word's bookkeeping, with optional clean-up for documents converted from PDF. The page covers turning it on, what happens to your file (the original is never changed), what it cleans, and the check that compares every cleaned file with the original and uses the original if anything differs. It is published ahead of the feature with a notice saying so. Listed under *More Tools*.

## 2026-10-25

- **Trados: Add segments to SuperMemory, a new page** (from v18/19.20.201). How to copy a range of reviewed segments into a memory bank with Ctrl+Alt+Shift+A, so the reviewed part of a document becomes the reference for the rest: choosing the range, the bank and the size limits. Linked from *SuperMemory*, *Quick Add* and *Keyboard shortcuts*.
- **Trados: re-importing a combined export of a merged document** (from v18/19.20.201). *Import/Export* now says a row is matched by its file as well as its number, and that a row whose file cannot be told is skipped and named; step 2 also says to click an export before using its buttons.
- **Trados: Proofread on a merged document** (from v18/19.20.201). *AI Proofreader* now says each request holds one file's segments, and that the cards name the file, e.g. *Segment 3 of Acme - Text.docx*.
- **Trados: Batch Translate gives repetitions one translation** (from v18/19.20.201). *Batch Translate* has a new section, *Repetitions get one translation*: what counts as a repetition, which segments decide the translation and which are never changed, what happens when existing translations disagree, the log line, and the note the backup TMX keeps of the AI's own wording. *AI Settings* describes **Keep repetitions consistent in Batch Translate**. *Progress and Logging* says that a run now writes only into the document it was started in, so switching documents during a run is safe.

## 2026-10-23

- **Link previews have a picture.** A docs link pasted into WhatsApp, LinkedIn, Slack or X showed the touch icon stretched into a blur, because Starlight writes every Open Graph tag except the image. `Head.astro` now adds one: a Trados page gets the product site's *Supervertaler for Trados* card, a memoQ page the *for memoQ* card, and every other page the brand card. The pictures are served from supervertaler.com, so the docs and the product site share one set.
- **Trados: the `_shared` bank is made for you.** *SuperMemory* told you to create `_shared` in File Explorer, because the *+ New memory bank…* dialog stripped the underscore. It now says that from v18/19.20.201 Supervertaler makes `_shared` when Trados Studio starts and there is none, that it sends nothing until you write in it, that an existing one is left alone, and that the dialog keeps the name; the File Explorer route stays, for earlier versions. *AI Integration* says that a file still exactly as Supervertaler created it is not sent.
- **memoQ: the `_shared` bank is made for you.** *The Supervertaler Editor* and *Context layers* mentioned `_shared` without saying how it comes to exist. They now say that from v0.1.26 memoQ and the editor make it when it is missing, that it is at the top of the editor's list of memory banks marked *always sent*, and that it sends nothing until you write something in it.
- **Trados: renaming and deleting banks, as they are.** *SuperMemory* said a bank could not be renamed or deleted inside the plugin, which stopped being true in v18/19.20.184. A new section, *Seeing, renaming and deleting*, describes **Settings → Library**: every bank and its files, **Edit**, and the right-click **Set as active**, **Rename**, **Delete** (to `.trash`, restorable) and **Open bank folder**, with what is refused. *Creating* says a new bank gets a `reference/` folder, becomes the active bank and sends nothing until you write in it. *Prompts* calls the tab **Library**, as it has been since v18/19.20.184, and points to it for memory banks. *Data Folder and Team Folder* says how `_shared` comes to exist.
- **Trados and memoQ: a bank called `shared`.** Both *Troubleshooting* pages have a new entry for anyone whose New memory bank turned `_shared` into `shared`: why it has no effect, and how to make it the shared bank.
- **memoQ: the editor's tree shows your memory banks.** *The Supervertaler Editor* said the tree held folders and prompts. It now says the memory banks are below them, `_shared` first, that a bank file opens as plain text and saves with Ctrl+S, that right-click makes a bank the project's bank, and that `_shared` is not in the Bank list. *AI Assistants* and *memoQ and Trados Compared* name the editor as a place to edit bank files, where *AI Assistants* said nothing in memoQ writes to a bank.
- **memoQ: Removing MT Marks, a new page.** memoQ keeps a record of every machine translation inserted into a row and shows it in the Review tab, the edit distance report and bilingual exports, even after the row is rewritten and confirmed. The page explains the editor's new *Remove MT marks from an exported file* and the steps that make it work: export with the skeleton, clean, remove the documents, import the clean copies as new. It also says why an update does not work and where the method works. *The Supervertaler Editor* links to it, and *Troubleshooting (memoQ)* answers "The Review tab says machine translation from MT / Supervertaler".
- **memoQ: Removing MT Marks shows where the command is.** A screenshot of the editor's *memoQ* menu with *Remove MT marks from an exported file…* highlighted, at step 2.

## 2026-10-18

- **Sidekick: text size.** *QuickTrans* has a new section on the **−** and **+** at the end of the Source line and `Ctrl+=` / `Ctrl+-` / `Ctrl+0`, and the window page lists the keys. Neither page mentioned text size before.
- **Sidekick: model lists in two tiers.** *QuickTrans → Choosing models* explains the short list each dropdown opens on (the one Supervertaler for Trados shows) and **Show all models**, which replaced **Fetch all models**. *Installation* says the same in one line.
- **Sidekick: the Scratchpad tab, documented.** The window page describes the third tab, `Ctrl+3`, and the **Opens on:** choice; *Keyboard shortcuts* lists `Ctrl+Alt+N`. All three arrived on 2026-09-19 without a mention here.
- **Sidekick: the starter menu, as it now ships.** *AI actions* no longer lists the Dutch–English translation prompts, Localize or the GitHub-issue summary, and points to QuickTrans for translation; *The window* drops the Local searches section; *Web and local searches* drops LogiTerm and says every search opens in your default browser.
- **Sidekick: Reload and Search the desktop have no key by default.** *Keyboard shortcuts* shows both as none and suggests a key; *Web and local searches*, *Settings and files* and *Installation* no longer send you to `Ctrl+R` or `Ctrl+Shift+D`.
- **Sidekick: *Installation* is about the installer now.** It starts from the download, says what to do when Windows calls the installer unrecognised, and explains the folder it suggests and why your content lives there. *Updating* and *Uninstalling* describe the installer's behaviour, and running the script with your own AutoHotkey moves to *Running it from the source* at the end. The download link points at GitHub's latest release, so it always gives the newest installer.
- **Sidekick: *Settings and files* matches an installed copy.** Where the folder is, the `AutoHotkey` folder inside it, what the installer adds to Windows (it said nothing at all was written outside the folder), that `settings.ini` is written as you change settings rather than copied from the example, and where the key file is when the data folder has moved.
- **Sidekick: the character keys are in the shortcuts table.** *Keyboard shortcuts* lists the eight built-in ones – euro sign, en and em dash, single curly quotes, quotes around the selection, bullet and backtick – with their keys, and says what to do when one clashes with a program's own key.
- **Sidekick: *Installation* no longer says Sidekick asks for administrator rights.** It stopped doing so on 2026-08-30. The note now says what running without them means: its shortcuts do not reach a program started with *Run as administrator*.

## 2026-10-14

- **memoQ: a new page, *memoQ and Trados Compared*.** One table of what each plugin can and cannot do – AI translation, terminology, translation memories and AI assistants – with what to do in memoQ instead, and a short list of what memoQ would need to give plugins to close each gap. Under *Reference (memoQ)*, and linked from the memoQ overview and *AI Assistants*.

- **memoQ: the *Claude Desktop* switch, explained without the guesswork.** *AI Assistants* now says that "hands the segments to the chat" means recording them and inserting what is already staged, not sending anything to Claude; that with the switch on, a row with nothing staged is left exactly as it was and memoQ shows *No staged translation for this segment* (also a new Troubleshooting entry); and that landing on a segment serves a staged translation first in both modes, which the table had wrong for the ticked state. Three bullets are no longer introduced as "two consequences". *Getting Started* and the editor page say what the switch decides – the rows nothing was staged for – rather than only who pays.
- **memoQ: *Which AI apps work?* covers a Claude conversation linked to your computer through the Claude desktop app.** It runs in the cloud but reaches the Supervertaler server on your PC through the desktop app, so the note no longer implies every cloud-hosted Claude is ruled out. It also says the *Claude Desktop* label covers ChatGPT desktop and Claude Code too.

- **memoQ: Parallel requests, for 0.1.20.** *Getting Started* lists it, with the values to choose (4 for a cloud provider, 1 for a model on your own computer); *Local and Cloud Models* explains that it now limits cloud providers too, and that memoQ's own limit is the ceiling. *Segments per request* is called *Segments per batch*, as in the dialogs.
- **Trados: *Providers* has a section, *Local models: what to expect*.** Quality, speed, what narrows the gap (termbases and SuperMemory), SuperBench for testing on your own work, and a link to the case study on supervertaler.com. Its Ollama note now says that models ending in `-cloud` run on Ollama's servers, so the text leaves your computer.
- **memoQ: a new page, *Local and Cloud Models*.** What leaves your computer with each choice (a local model, an Ollama cloud model, an OpenAI-compatible server, the cloud providers, Claude Desktop under a Team or a personal plan); setting up Ollama; context length and a model's own limit; speed without a graphics card, with a picture of the waiting notice; the *Stop translating these segments* link for Pre-translate; the separate Parallel requests value; and what quality to expect, linking to the case study on supervertaler.com. Under *Features (memoQ)* in the menu.
- **memoQ: *Getting Started* lists local models as a provider**, and says the Endpoint is only for Ollama and OpenAI-compatible servers. It still said "Anthropic, OpenAI or Google", although Ollama and OpenAI-compatible have been supported since v0.1.12.

## 2026-10-12

- **Trados: an AI assistant can keep your memory banks up to date** (from v18/19.20.199). The MCP Server page lists the four new tools (`read_supermemory_file`, `append_terminology_row`, `update_supermemory_section`, `write_supermemory_file`) and has a new section, *Keeping your memory bank up to date*, on what it can write and what protects the bank. *SuperMemory* no longer says MCP access is read-only.
- **Trados: `list_project_templates` finds every template Studio offers** (from v18/19.20.199), not only those in the `Project Templates` folders. The MCP Server and Studio Tools pages say so.
- **memoQ: no more "early development" notice.** The banner across every memoQ page, which pointed readers to the Trados plugin as "the stable product", is gone, and the memoQ card on the docs home page says "Source-available, 14-day free trial" like the others instead of "In early development". Supervertaler for memoQ has been released since 0.1.0.
- **memoQ: a screenshot on the overview page** – memoQ with the Supervertaler editor open beside the grid, termbase terms highlighted and the AI's suggestion and term hits in Translation results.
- **memoQ: a termbase ticked with memoQ open works without a restart** (from v0.1.11). *Terminology* drops the step about ticking a termbase to clear *Not configured*, and *Troubleshooting* lists the termbase tick as its own check; both say what v0.1.10 and earlier did.

## 2026-10-09

- **Trados: Studio 2022 is supported** (from v17.20.199), in a third build beside the 2024 and 2026 ones. The overview, requirements and installation pages, the build and version tables on *Trados Studio 2026 & .ttb* (now "Three builds, one product"), Troubleshooting (the minimum Studio, the three downloads and which build greys out which Studio, and the plugin folders for `17`), the docs home page, Usage Statistics and MultiTerm Support say so. The MCP Server page lists `"2022"` among the `instance` values and three Studios side by side.

## 2026-09-30

- **Workbench is in active development again.** The banner on every Workbench page said it was no longer developed; it is gone. The docs home page lists Workbench with the other products instead of as a footnote, and its card says development has resumed.
- **Workbench: the pages catch up with v1.10.370–v1.10.372.** They were last updated for v1.10.369, and the three releases since changed a good deal.
- **Workbench: five new pages.**
  - *Segmentation Rules* – your own break and no-break rules, SRX import and export, and which imports use them.
  - *Inline Codes* – placeholders such as `{name}`, `%s` and `\n` treated like tags.
  - *QA Checks* – saved find-only checks and the tags & codes check.
  - *Check with LanguageTool* – the public service or your own server, and what is sent.
  - *TM Matches Not Appearing* – four checks, and the diagnostic script from v1.10.370–371 with its `--repair` option.
- **Workbench: Settings pages save themselves** (from v1.10.372). The General page explains it, and every "click Save" step is gone, including those for API keys, the language and the custom MT endpoint.
- **Workbench: the AI pages.**
  - *Token Usage & Costs* covers showing costs in euros, the cost of one project in **Project → 📋 Project Info…** (which also shows the AI model in use), and the estimate before a batch run.
  - The Ollama page has the request timeout and keep-warm settings.
  - Chat explains what the 💾 TMs and 📚 Termbases chips send.
  - *Batch Translation* describes the dialog as it really is.
- **Workbench: import, export and CAT tools.**
  - Updating a project by pasting bilingual text, with no file (Ctrl+Shift+V).
  - **Edit → ➕ Add Source Text…**.
  - **📦 Back Up All TMs & Termbases…**.
  - The missing-text check now covers every Okapi format.
  - How each import gets its language pair, including the CafeTran, Trados review DOCX and Déjà Vu fixes.
  - TMX import rewritten with the real steps.
- **Workbench: the editor and QA pages.**
  - Find & Replace can change your TMs too (**Also in writable TMs**).
  - The Source and Target filter boxes take regular expressions (`/pattern/`).
  - The Preview text can be made larger or smaller.
  - The custom spellcheck dictionary can be imported, exported and tidied.
  - The QA menu lists its new items.
- **Workbench: SuperLookup.**
  - Adding your own web resources.
  - Text size for TM results.
  - Exporting the concordance hits.
  - The Direction filter, which no longer exists, is gone from the pages.
- **Workbench: the Language page** says what is translated now – about 1,100 strings, not the 180 of the first pass – and which languages are complete. It also says that the choice saves itself.
- **Workbench: QuickTrans, Voice, Clipboard, termbases and tools** were checked against v1.10.372:
  - **QuickTrans:** the popup's Source row and language combos, auto-fetch for AI providers, the full provider list, and the docked panel;
  - **Voice:** the Settings section is rewritten to match the tab – Always-On is Vosk only, dictation is always faster-whisper, and hold-to-talk is the default;
  - **Clipboard Manager:** snippet and clip right-click menus;
  - **termbases:** real buttons, columns and import format (TSV, with the Non-translatable column);
  - **tools:** the PDF Rescue, TMX Editor, Statistics and Superbrowser labels.
- **Workbench: the data-folder page** lists the settings files and the folders added since it was written. *Contributing* says the help pages live in this repository.
- **Workbench: older mistakes corrected along the way:**
  - the Theme page pointed to a Settings tab that doesn't exist;
  - the UI font scale is under View Settings;
  - the TermLens page still called Alt+0 a Compare Panel key and linked the old stand-alone TermLens plugin;
  - *Setting Up API Keys* described a Test Connection button and a Grok provider that Workbench doesn't have.

## 2026-09-30

- **memoQ: which version you have.** The *Updating* section says the version is in the editor's title bar, from v0.1.5.

## 2026-09-29

- **memoQ: updating from 0.1.0 or 0.1.1.** The *Updating* section says those versions have no update check, and how to tell (no *Check for updates* under Help), so nobody waits for an offer that cannot come. *Later* is described as it behaves – offered again the next time the editor opens, not "tomorrow".
- **memoQ 11 is supported.** The memoQ front page, the installation page's requirements and install steps, *After a memoQ upgrade* and troubleshooting say memoQ 11 and 12, and that the installer installs into every memoQ it finds from 11 up. *Installing by hand* explains the zip's `for-memoQ-11` folder, and why its native file must stay in its subfolder (from v0.1.3).
- **memoQ: updates.** The installation page's *Updating* section describes the daily check for a new version, the editor's offer and **Help → Check for updates**, the notice under Supervertaler's hits in memoQ, and what **Download and install** checks before it runs the installer (from v0.1.2).
- **memoQ: anonymous usage statistics and trial registration** (from v0.1.1). The editor page describes the new *Send anonymous usage statistics* setting and the question the editor asks once; the licensing page says what the trial registration sends and why.
- **memoQ: house rules are judged rule by rule.** The editor page no longer says the style rules always go. The client bank's brief, style guide and domain notes do; each house rule in `_shared` is judged in the job's one question by its **Scope:** line, and everything goes when the question cannot be asked (from v0.1.0). The bank-extracts path is now given as `C:\Users\<you>\Supervertaler\…`, not the author's own drive.
- **memoQ: installing from the direct download.** Step 1 of the installation page links `supervertaler.com/download/memoq`, which now starts the download of the latest installer. The requirements say that versions of memoQ before 12 have not been tested.
- **Trados: a startup that stops at "Start extensions are being executed...".** Troubleshooting has a new entry: on a new installation Supervertaler's first question could open behind Trados's startup screen, so Trados looked stuck. Pressing Enter gets past it, and from v18/19.20.198 the question opens in front.
- **Trados: what the usage statistics ping sends.** The Usage Statistics page listed five items, and the notice in the plugin four, but the ping also sends the product, whether Windows runs in a virtual machine, the processor architecture, the Windows display scaling and text size, and the Supervertaler UI scale. The page now lists every item, says why the scaling figures are collected, and shows the notice as it reads from v18/19.20.198, no longer cut off at the bottom.

## 2026-09-28

- **Trados: the running AI cost.** The Reports page describes the new line under the tab's header - this session's and today's AI cost - what it counts, where today's figure comes from, and what "up to" means (from v18/19.20.198).
- **Trados: Claude Sonnet 5.5.** The AI Settings provider table lists the Claude short list as it now is: Sonnet 5.5 (the default), Opus 5.5 and Fable 5.1 (from v18/19.20.198).
- **Trados: what the AI may send back** (from v18/19.20.198). Batch Translate has a new section on the output contract every translation request now ends with, the check each reply passes before it is written, what happens to a reply that fails it twice, and the one case the check can refuse wrongly. *Translator comments* explains `[[TC: …]]` and the choice between keeping it in the target (the default) and a Trados comment; AI Settings documents the new checkbox. Clipboard Mode says what is checked on paste and why such a segment is left out. The AI Proofreader page describes the fixed answer format and how a source query is now written.
- **Trados: house defaults are judged rule by rule** (from v18/19.20.198). SuperMemory's AI Integration page explains that each rule of `_shared/style.md`, and each terminology section without a table, is now part of the once-per-document selection, and that a rule's **Scope:** line is what decides it. The brief and style guide of the active bank still always go.
- **Trados: two new voice commands** (from v18/19.20.198). The SuperVoice command table lists "super search" (SuperSearch, Alt+S) and "web search" / "search the web" (Alt+W). The keyboard shortcuts page no longer says the TermLens popup opens with a tap of `Ctrl`; it is `Alt+L`.
- **Trados: a broken path on the AI Proofreader page.** `trados\reports` had its `\r` turned into a line break, as on the Reports page before.
- **Trados: a large memory bank sends only what each document needs** (from v18/19.20.198). SuperMemory's AI Integration page explains the selection, what always goes, what it costs, and the `trados\bank-extracts\` file listing what each document got; Batch Translate, Reports, Context layers and the data folder page point to it.
- **Trados: notes for the assistants only.** The SuperMemory pages explain `audience: assistant`, which keeps a memory bank note out of translation while the chat and the MCP tools still read it (from v18/19.20.198).
- **Trados: extra files in a bank are read.** The SuperMemory page no longer implies a bank is only its three files, and the Report button's description drops the warning that such files are never sent – untrue since v18/19.20.183.

## 2026-09-24

- **memoQ: notes for the assistants only.** The editor page explains `audience: assistant`, which keeps a memory bank note out of translation while the AI assistants still read it.
- **memoQ: the live document link starts by itself** the first time memoQ loads Supervertaler; the AI assistants page no longer tells you to run it from Program Files.
- **memoQ: a large memory bank sends only what the job needs.** The editor page explains the selection, what always goes, and where the file listing each job's selection is.
- **memoQ: the memory bank can be switched off**, under Translation settings, and single rows are cached like Pre-translate. The editor page says both, and what *not sent* on the Bank row means.
- **memoQ: what the model may send back.** The editor page describes the built-in output contract – translation only, and anything worth flagging in one `[[TC: …]]` marker at the end, written to the client – the check every reply now passes before it reaches the grid, what happens to a reply that fails it twice, and that rows with nothing to translate are copied rather than sent. The Activity window's new Rows and Reply lines are explained, and Troubleshooting has an entry for a row left empty with "Supervertaler left this segment for you".

## 2026-09-23

- **memoQ: ready for the installer.** *Installation* is rewritten around it: what it puts where, the two settings that switch Supervertaler on inside memoQ, updating, reinstalling after a memoQ upgrade, installing by hand from the zip, and uninstalling from Windows Settings. It used to describe copying two DLLs into Program Files.
- **memoQ: a Licensing page.** The 14-day trial, one licence for Trados and memoQ, where the key goes, two computers with both plugins counting once, what pauses when a licence lapses (only AI translation) and the two different fixes for the two ways it lapses.
- **memoQ: the AI assistants page covers ChatGPT desktop**, and is renamed *AI Assistants (Claude Desktop, ChatGPT)*. Setting up is now the editor's **Connect AI assistant** window – a button for ChatGPT, and for Claude Desktop a button that shows the extension the installer put in place. The live document link names memoQ's PDF Preview tool as its prerequisite and the folder the installer uses.
- **memoQ: the editor page is *The Supervertaler Editor*.** It opened with "Prompt Library & Editor", which confused anyone who arrived from the editor's own Help menu, since the window does a good deal more than prompts. It now says how to open it from the Start menu and what it is for. The FigureLens section's address is `#figurelens`, which the editor's FigureLens help link has always pointed at.
- **memoQ: the sidebar lists the editor, the AI assistants and Licensing.** The first two pages existed but were reachable only through links.
- Getting started, the memoQ overview and Troubleshooting follow the above, including an entry for "AI translation is paused".

## 2026-09-19

- **memoQ: adding a term from the grid is a keyboard shortcut now.** Alt+Up, twice – once on the word, once on its translation – the same key Supervertaler for Trados uses. The Terminology page leads with it: that the order does not matter, what the note by the cursor is for, that a half-finished pair is forgotten after two minutes, where the off switch is, and that the shortcut is live only while memoQ is in front, so Alt+Up still opens the parent folder in Explorer. The right-click route through Translation results is kept as the other way in, with the reason it is not the first one offered.

## 2026-09-18

- **memoQ: terminology is termbases now, not a glossary file.** The Terminology page is rewritten around the Termbases window – Read, Project, CS and AI, and what each decides – the Terms window, and making, importing, exporting and deleting termbases from memoQ; it also records what memoQ told us in September 2026 about why a plugin cannot read memoQ's own term bases, and when that may change. *Glossary Format* becomes *Importing and exporting termbases* at the same address, describing both file shapes Import reads and Export writes and how direction and duplicates are handled. The prompt editor page describes the four rows of the context bar, including the new Termbases summary, and *Export glossary* becomes *Termbase from this prompt's terms*. Every other mention of the glossary file across the memoQ pages is updated or removed.

## 2026-09-13

### Added

- **Supervertaler Sidekick is a documented product**, alongside Trados, memoQ and
  Workbench: its own tree in the sidebar, its own search scope, its own llms.txt
  subset.
- **Language packs** – the search sources that belong to one language pair, as one
  submenu inside Web searches, named by the pair.

### Changed

- **The voice feature is SuperVoice** throughout the Trados pages.
- **Trados MCP**: `get_comments` reports its scope and `add_comment` takes a range.

## 2026-09-12

### Added

- **Dictation and voice editing** on the Trados side: what makes a good command
  word and why, the alias column, document source selection, and the hand-off
  between dictation and voice commands. Dictation is two commands now rather than
  a toggle.

## 2026-09-11

### Changed

- **FigureLens is shown in two readable screenshots** instead of one composite. The
  single image put the Batch Operations tab and the FigureLens panel side by side,
  so both were at about half the width they need to be read, and the three numbered
  markers were the only way in. Split along the seam the numbering already implies.

## 2026-09-10

### Added

- **The docs have a favicon.** Starlight had always linked `/favicon.svg` but no
  such file existed, so every docs tab showed the browser's blank-page icon. The
  product site's three icon files are carried here, including the SVG that inverts
  itself on a dark tab strip.

### Changed

- **The landing cards carry the Supervertaler mark** in each product's colour,
  where they had a puzzle-piece emoji for Trados and memoQ's own orange logo for
  memoQ – one generic, one somebody else's brand.

## 2026-09-09

### Changed

- **En dashes throughout.** 359 literal em dashes across 46 pages, and 60 more
  that were typed as `--` and turned into em dashes by Starlight's smartypants at
  build time – so the source read clean while the site did not. The one em dash
  left is on the clipboard autocorrect page, where the rule being documented is
  the one that converts em dashes to en dashes.
