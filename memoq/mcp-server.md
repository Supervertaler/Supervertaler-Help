---
title: "Supervertaler MCP Server (Claude Desktop, ChatGPT)"
---

Supervertaler for memoQ can connect **Claude Desktop** or **ChatGPT desktop** – or any AI app that runs a local MCP server – to your live memoQ project. You chat in the assistant's window; it reads the document you are translating, your confirmed segments and your termbases, and translates for you. The tokens are billed to your Claude or ChatGPT subscription, not to an API key.

Setting either one up is a button in the editor: see [Setting it up](#setting-it-up).

It is the same [Supervertaler MCP Server](/trados/mcp-server/) the Trados plugin uses. What differs is what memoQ lets a plugin do – which is a good deal less than Trados – so read [What it can and cannot do](#what-it-can-and-cannot-do) before you expect Trados behaviour.

> **Which AI apps work?** The same answer as for Trados: any app that runs a **local (STDIO) MCP server on your own machine** – Claude Desktop, ChatGPT's desktop app, Claude Code. Cloud-hosted clients (the claude.ai and chatgpt.com websites) have no route to a bridge that lives on your PC.
>
> One exception: a **Claude conversation linked to your computer through the Claude desktop app** *(confirmed October 2026)*. The conversation itself runs in the cloud, but the desktop app relays the Supervertaler server installed on your PC, so it can read the project and stage translations like Claude Desktop itself. The server still runs on your PC, and the desktop app must be open.
>
> The switch and the setting are labelled *Claude Desktop*, but they work the same for every one of these apps.

## The one thing to understand first

**memoQ never lets a plugin write into the grid.** A plugin cannot move your cursor, edit a segment or confirm anything. It can only *answer when memoQ asks it for a translation*.

So Claude does not write translations into memoQ. It **stages** them. They wait inside the plugin until you run **Pre-translate** (or land on the segment), at which point memoQ asks Supervertaler for a translation and receives Claude's. Every write into your document goes through your own hands – which is not a limitation so much as a built-in review step.

The other half: a plugin only *sees* what memoQ sends it. Claude cannot read your document until Supervertaler has been shown it. One Pre-translate pass does that.

## The workflow

With everything set up (below), a chat-driven job looks like this:

1. **Open the project** in memoQ and tick **Pre-translate via Claude Desktop (MCP)** in Supervertaler's settings (see [The checkbox](#the-checkbox)).
2. **Pre-translate** with Supervertaler as the MT engine. It is instant and free: nothing is written into the grid, but Supervertaler now holds every source segment. memoQ shows *No staged translation for this segment* under the grid for each row – that is expected, and the row is left exactly as it was.
3. **In Claude Desktop or ChatGPT:** *"Read my memoQ project and translate it into Dutch."* The assistant reads the segments, checks your termbases, and stages translations. Nothing has changed in memoQ yet.
4. **Pre-translate again.** The grid fills. Each row is marked `Claude (staged via Supervertaler MCP)` in Translation results.
5. **Confirm as you go.** If [Self-learning](/memoq/self-learning/) is on, each confirmation is visible to Claude too – *"what have I confirmed so far?"* – so a mid-job conversation about terminology is grounded in your actual choices.

Rows Claude has not staged still get a live suggestion from the model as you land on them, exactly as before. The checkbox only changes what **Pre-translate** does.

## The checkbox

Either in the [prompt editor](/memoq/prompt-editor/), on the **Settings** menu, which needs no project open and no memoQ running, or in memoQ under **Resource console → MT settings → Supervertaler → Configure plugin**:

> ☐ **Pre-translate via Claude Desktop (MCP) instead of the API key above**
> *Pre-translate then only hands the segments to the chat and inserts the translations it sends back; nothing is charged to the API key. Suggestions as you move through segments still use the API key.*

Both paths call an AI model. The checkbox decides **which one pays and who drives**: unticked, this plugin translates through the API key you entered; ticked, Pre-translate leaves the translating to the chat app, billed to that subscription.

"Hands the segments to the chat" does not mean memoQ sends anything to Claude and waits for an answer. The assistant has to have staged its translations already. Pre-translate records each row's source text, so the assistant can read it, and inserts whatever is staged.

| | Pre-translate | Landing on a segment |
|---|---|---|
| **Unticked** (default) | Staged translations first. Every other row is translated through your API key. | Staged translation first if there is one; otherwise a live suggestion from the model, through your API key. |
| **Ticked** | Staged translations only. A row with nothing staged is **left exactly as it was** – an existing fuzzy match or your own text is never cleared – and memoQ shows *No staged translation for this segment* under the grid. Nothing is charged to the API key. | Same as unticked: staged first, otherwise a live suggestion through your API key. |

Three things worth knowing:

- **You never have to toggle it mid-job.** Ticked is right for the whole of a chat-driven job: the capture pass is free, the delivery pass is free, and walking the document afterwards still gives you live suggestions for anything Claude did not cover.
- **It is one switch for the whole installation, not a project setting.** It says how you are working at this moment, so the editor and memoQ show the same state and either can change it.
- **Staged translations come through in either state.** Ticking the box is never a way to lose Claude's work; unticking it is never a way to block it. It only decides whether *Pre-translate* spends API money on rows nothing was staged for.

Leave it unticked if you use Supervertaler as an ordinary MT engine with no chat involved. That is the default, and it is what most memoQ users will want.

## Setting it up

Open **Supervertaler for memoQ** from the Start menu and choose **Settings → Connect AI assistant…**. Set up either assistant, or both.

### ChatGPT desktop

Press **Set up ChatGPT desktop**. Supervertaler fetches the server ChatGPT needs, keeps it in your Supervertaler folder, and adds one entry to ChatGPT's own settings file – leaving everything else in that file alone, and keeping a dated copy of it first. Restart ChatGPT desktop afterwards.

The same entry is read by Codex CLI and the Codex extension for VS Code, since they share ChatGPT's settings file. If you also use Supervertaler for Trados, the two register side by side and each reaches its own CAT tool.

To stop ChatGPT (and Codex) using particular Supervertaler tools, open `C:\Users\<you>\.codex\config.toml` and add a `disabled_tools` line inside the `[mcp_servers.supervertaler_memoq]` block, before the next `[...]` heading. For example, to let the assistant read the project and check it but not stage translations or add terms:

```toml
disabled_tools = ["stage_translations", "add_term"]
```

Restart ChatGPT desktop afterwards. For now, pressing **Set up ChatGPT desktop** again rewrites the block and removes the line, so add it again after that. Keeping the line (as Supervertaler for Trados does from version 215) has not been added to Supervertaler for memoQ yet.

### Claude Desktop

Claude Desktop installs extensions from inside its own settings, so this is two steps rather than one:

1. Press **Show me the extension**. It opens the folder with `Supervertaler-for-memoQ-MCP-Server.mcpb` selected and puts the file's location on the clipboard. Nothing is downloaded: the installer put it there.
2. In Claude Desktop, open **Settings → Desktop app**, scroll down to **Extensions** and click **Manage**. On the Extensions page, click **Advanced settings → Install extension** and paste the location when it asks for a file. (In Claude Desktop before late 2026 the same page was directly under **Settings → Extensions**.)

Double-clicking the `.mcpb` file works on some computers and not on others, for reasons inside Windows rather than Supervertaler; the route above works everywhere. Dragging the file onto Claude does not work.

If you also use the Trados plugin, both extensions coexist – Claude shows them as two servers – and they are in fact the same server: the memoQ one carries a single setting, `SUPERVERTALER_HOST=memoq`, which tells it to look for memoQ's connection instead of Trados's.

### Checking it works

In memoQ, open a project and click into any segment with Supervertaler selected as the MT engine – that is what starts the plugin's side of the connection. Then ask the assistant: *"What's in my memoQ project?"* If it answers with your language pair and segment count, you are connected.

### If ChatGPT talks about Trados, or finds no memoQ tools

Ask ChatGPT, in a new chat: *"List the exact names of the tools you have from the supervertaler_memoq MCP server. Don't run any commands."*

- **The list includes `list_trados_instances`:** ChatGPT started the server without the setting that tells it to serve memoQ, so it behaved as the Trados server. This is fixed since 26 November 2026 (Supervertaler for memoQ 0.1.33): the server recognises memoQ from the folder it is installed in. Press **Set up ChatGPT desktop** again to get the current server, then quit ChatGPT from the notification area and start it again.
- **The list is empty, or has only `help` and `get_project`:** the server has not reached memoQ yet. Open memoQ, click into a segment, and ask again.
- **ChatGPT says the server failed to start with "Windows error 267" ("The directory name is invalid"):** the chat belongs to a ChatGPT project whose folder no longer exists, for example because you renamed or moved the job folder after creating the project. ChatGPT starts the server in that folder, and Windows refuses to start a program in a folder that is not there. Ask in a new chat outside the project, or point the project at the folder's new location.

Two more things that can mislead:

- **ChatGPT remembers earlier chats.** If you once connected it to Supervertaler for Trados, it may describe that Trados project from memory, even with Trados closed. Start a new chat outside any ChatGPT project, and check **Settings → Personalization → Memory**.
- **ChatGPT may work around a missing connection.** It can run a command and read the project name from memoQ's window title. That is not the Supervertaler connection, and it cannot read or translate your segments.

### Other MCP clients

Claude Code, or anything else that runs a local STDIO server: set up ChatGPT desktop once as above, which puts the server at `C:\Users\<you>\Supervertaler\memoq\mcp\SupervertalerMcpServer.exe`, and register that with the one environment variable set:

```json
"supervertaler-memoq": {
  "command": "C:\\Users\\<you>\\Supervertaler\\memoq\\mcp\\SupervertalerMcpServer.exe",
  "args": [],
  "env": { "SUPERVERTALER_HOST": "memoq" }
}
```

If your client has no place for environment variables, use `"args": ["--host", "memoq"]` instead. A server kept in the `memoq\mcp` folder where the setup puts it recognises memoQ even without either.

The server finds memoQ's connection file in your Supervertaler data folder (`C:\Users\<you>\Supervertaler\memoq\runtime\bridge.json`, or wherever you moved that folder). If you ever need to point it somewhere else, `SUPERVERTALER_BRIDGE_FILE` with a full path overrides it.

## The live document link

memoQ's MT plugin interface never shows a plugin the target text, the row you are on, or even the document's name. memoQ's **Preview SDK** – the interface its own PDF and video preview tools use – shows all three, live. So Supervertaler ships a small preview tool, `Supervertaler.MemoQ.Preview.exe`, which registers with memoQ exactly as the PDF preview does and forwards what memoQ sends it to the plugin.

It needs memoQ's own **PDF Preview tool** installed – a free download from memoQ – because that is where the interface it talks to lives, and Supervertaler ships none of memoQ's code. The installer tells you at the end if it is missing. Nothing else in Supervertaler needs it.

With it running, Claude sees your document as it actually is: every row's current target, memoQ's own row order, the document's real name, and the row your cursor is on – and it can ask memoQ to **jump to a segment**.

**Setting it up (once):** there is nothing to start by hand. The first time memoQ loads Supervertaler after installing, Supervertaler starts the link itself, as long as memoQ's PDF Preview tool is installed. A tray icon appears, and:

1. memoQ asks, once, whether to accept the **Preview tool connection request** for *Supervertaler*. Accept it, leaving *Auto-start with memoQ* ticked. From then on memoQ starts the tool itself.
2. The tray icon reads *memoQ: connected · plugin: connected* once you click into a segment (that is what starts the plugin's bridge).

Supervertaler starts it only that once, so if you decline the request you are not asked again at every start. To set it up later – or if you installed the PDF Preview tool afterwards and the link has not appeared – start `C:\Program Files\Supervertaler for memoQ\Supervertaler.MemoQ.Preview.exe` once yourself with memoQ running.

It appears under **Options → External preview tools** alongside any other preview tools; it can be disabled there like any of them. It draws nothing on screen – it is a link, not a preview.

One thing to know: memoQ's Preview SDK works in **paragraphs**, not segments. A paragraph that memoQ splits into three grid rows arrives as one unit with the whole paragraph's source and target. The active-segment tool still reports the exact sentence your cursor is on, and jumps can target a sentence within a paragraph. Without the tool running, the tools below fall back to what the plugin captured from translation requests, and the two cursor tools say so rather than guessing.

## What it can and cannot do

Everything the Trados server can do that memoQ *cannot* comes down to one fact: memoQ has no project API and no editor API for plugins. The live document link recovers the reading half of that; writing into the document still goes through you. The table is the honest map.

| Tool | memoQ | Notes |
| --- | :---: | --- |
| `help` | ✓ | A menu of what you can ask, memoQ edition |
| `get_project` | ✓ | Language pair, client/domain/subject, captured and live documents, what is staged. The live document your cursor is in is marked `isActive`, and a document you close in memoQ drops out within about 45 seconds |
| `get_segments` | ✓ | With the live link: rows in memoQ's order with source, **target**, and the active row marked – plus, for rows memoQ has already asked about, each row's own source with its inline tags, so Claude can put bold, italics and other tags in the right places. A paragraph that memoQ splits into several rows lists its sentences, each with its own tags. Without the live link, or when Claude asks for the requests view: the source segments captured from translation requests, row by row |
| `get_active_segment` | ✓ | The row your cursor is on, with what is selected – needs the live link |
| `go_to_segment` | ✓ | Asks memoQ to select a row – needs the live link |
| `get_confirmed_pairs` | ✓ | Segments you have confirmed, via [Self-learning](/memoq/self-learning/) |
| `lookup_term` / `add_term` | ✓ | Your Supervertaler [termbases](/memoq/terminology/), not memoQ's term bases. `add_term` writes to the project termbase. `lookup_term` hits name their termbase and give the entry's number, so an entry added twice shows up *(from 0.1.34)* |
| `list_terms` | ✓ | Reads a whole Supervertaler termbase, a page at a time, and changes nothing: every entry with its number, all its source and target terms (synonyms included), definition, notes and dates. Lets the assistant find entries whose form in your text differs from the termbase – inflected, split, or with another preposition – which looking terms up misses. Not memoQ's term bases *(from 0.1.34)* |
| `stage_translations` | ✓ | **The write channel.** Translations wait until you Pre-translate. Each row gets its translation in its own tags, also when two rows have the same words |
| `get_staged` / `clear_staged` | ✓ | Inspect and reset the staging area |
| `compare_staged_to_grid` | ✓ | Did the staged translations land? Compares the words in the grid with what was staged, and lists separately the rows where the tags could not be placed – needs the live link |
| `list_prompts` / `get_prompt` / `save_prompt` | ✓ | The shared [prompt library](/memoq/prompt-editor/). A prompt Claude saves is recorded as drafted by the chat and marked for memoQ, so it does not appear in Trados’s list and the runtime treats its terminology the way it treats [AutoPrompt’s](/memoq/prompt-editor/#a-drafted-prompt-is-the-only-source-of-terminology) |
| `list_supermemory_banks` | ✓ | Your [memory banks](#memory-banks), and how many articles each holds |
| `get_supermemory_context` | ✓ | One bank’s brief, terminology and style, formatted for the model |
| `search_supermemory` | ✓ | Full-text search inside a bank |
| `update_segments`, `insert_into_active_segment` | ✗ | No write access to the editor – use `stage_translations` + Pre-translate |
| `merge_segments`, `split_segment` | ✗ | memoQ lets no plugin join or split rows. When two short sentences would read better as one in your target language, Claude suggests joining them and asks you to do it (select both rows, **Ctrl+J**), then reads the rows again |
| `search_tm`, `search_studio_tm`, `compare_document_to_tm` | ✗ | memoQ's TMs are not readable by plugins; confirmed pairs are the substitute |
| `check_numbers`, `check_tags`, `check_nbsp`, `check_terminology` | ✓ | QA over the live document, paragraph by paragraph – needs the live link. `check_tags` compares memoQ's own tags in the translations Supervertaler delivered; rows filled from a translation memory or edited afterwards it cannot check, and it says how many those are – memoQ's own QA covers them. `check_terminology` runs against the termbases ticked Read, so give it a project one: [Termbase from this prompt's terms](/memoq/prompt-editor/#termbase-from-this-prompts-terms) from an AutoPrompt draft |
| `find_inconsistencies` | ✓ | Repeated source paragraphs translated differently – needs the live link |
| `run_verification` | ✗ | memoQ's own QA cannot be run by a plugin; use memoQ's Run QA |
| `get_files`, `get_project_statistics`, `export_target` | ✗ | No project or file API |
| `pretranslate` | ✗ | You press Pre-translate; that is the design |

**Which document a tool works on.** Every tool that takes a document accepts the same things: the key or GUID that `get_project` gives, or the document's name, capitals or not. When Claude names no document, the tool uses the one your cursor is in. A document that cannot be found is an error that lists the open documents, never a quiet switch to another one. Two open documents with the same name are refused by name; Claude then uses the key.

For the differences outside the AI assistant – proofreading, QuickLauncher, TMs, SuperSearch – see [memoQ and Trados compared](/memoq/memoq-vs-trados/).

**Reading is complete with the live link; writing goes through you.** What you give up compared with Trados is Claude editing rows in place – and in memoQ the alternative, staging plus one Pre-translate, is a review step rather than a loss.

## Two channels for seeing the document

Supervertaler captures segments in two ways, and it helps to know which is which when Claude reports what it can see:

- **Translation requests** – every segment memoQ sends to Supervertaler as the MT engine. One Pre-translate captures the whole document, with its identity and metadata. This is the normal route.
- **Terminology lookups** – every row your cursor lands on, through the [terminology plugin](/memoq/terminology/), *regardless of which MT engine is selected*. So a document you pre-translated with Google or from TM alone still becomes visible to Claude one visited row at a time. memoQ does not tell the terminology plugin which document a row belongs to, so these land in a per-language-pair bucket rather than under the document.

`get_project` labels each captured document with its origin, and marks the live document your cursor is in `isActive`.

## Memory banks

If you keep [SuperMemory](/trados/ai-assistant/super-memory/) banks – a folder per client, holding the brief, the terminology and the style rules you have settled on with them – Claude can read them here too. They live in one place for every Supervertaler product:

```
C:\Users\<you>\Supervertaler\memory-banks\
```

Ask for what you want and Claude picks the tool: *“list my memory banks”*, *“read the Acme bank before you translate this”*, *“search the Acme bank for how we render ‘Vorrichtung’”*.

Four things behave differently from the Trados plugin, and they are worth knowing before you rely on this:

- **Claude is not told which bank is active.** You choose one in the [editor’s context bar](/memoq/prompt-editor/#what-memoq-is-using), and it is remembered per project – but that is what the plugin sends with its own translation requests. Over MCP the bank is named in the request instead, so say which one you mean. Claude will ask, or list them and let you choose.
- **A name that does not exist is an error**, not a fall back to something else. Falling back would look exactly like success while feeding the model another client’s terminology, and nothing in the answer would say so.
- **`_shared` is always underneath, and travels alone.** It is not a bank you select: whatever you do select is layered over it and wins wherever the two disagree – and when you select no client bank, `_shared` still goes on its own. Choosing "no client bank" is not the same as sending nothing.
- **The answer is trimmed to about 6,000 tokens**, and whatever did not fit is listed under `trimmed` in the reply rather than dropped in silence. A tool result stays in the conversation and is re-sent on every following turn, so it is kept deliberately small – ask for a larger budget, or for one article by name, when you need the rest.

Reading is all this does: Claude cannot change a bank through memoQ. You edit the files yourself – in the [Supervertaler editor](/memoq/prompt-editor/#the-editor), in Obsidian or in any text editor.

## Troubleshooting

**"Handshake file not found."** memoQ has not created a Supervertaler engine yet in this session. Open a project and click into a segment with Supervertaler selected as the MT engine.

**Claude says the project is empty.** Nothing has been captured yet. Run Pre-translate once, or visit some segments.

**Staged translations do not appear after Pre-translate.** They are matched by source text. A row that has tags gets the translation staged for that row; one staged without tags still reaches it. If you edited a source segment after Claude read it, the match fails – ask Claude to re-read and re-stage that segment. Also check that Supervertaler is the selected MT engine for the Pre-translate run.

**Pre-translate reports "No staged translation for this segment" on many rows.** That is the [checkbox](#the-checkbox) ticked, doing its job: nothing was staged for those rows, so Supervertaler tells memoQ it has no result and memoQ leaves them as they were. On the capture pass it appears on every row. Stage translations for the rows you want filled and run Pre-translate again, or untick the checkbox to have the rest translated through your API key.

**A staged row says "inline tags not placed".** Claude's translation reached the row, but without the tags the source has, so memoQ's tag check will flag it. Ask Claude to read the segments again – it can see each row's tags once memoQ has asked about it – and re-stage those rows with the tags in place, then Pre-translate again.

**A row stays empty and memoQ says a translation is staged "for a row with different tags".** The same words occur elsewhere in the document with other tags, for example in the table of contents and as a heading, and the staged translation was written for the other row. Supervertaler writes nothing rather than a translation without its tags. Ask Claude to stage that row again with its own tags, then Pre-translate again; `compare_staged_to_grid` lists these rows.

**Staged translations are gone after restarting memoQ.** The staging area lives in memoQ's memory and is emptied when memoQ closes. Pre-translate before closing memoQ, or ask Claude to stage them again.

**`get_confirmed_pairs` is always empty.** Self-learning is not on. See [Self-learning translation](/memoq/self-learning/).

**A term with an accent is not found, although memoQ shows it.** Before version 0.1.30, a lookup for a term such as *sovranità digitale*, or any term in Polish, Greek, Russian or Japanese, found nothing; so did a document or memory bank with an accent in its name. Update to 0.1.30 or later.

**Claude still lists a document you closed.** Before version 0.1.30, a closed document stayed listed until memoQ was restarted. From 0.1.30 it leaves within about 45 seconds of its tab closing.

**A check says "No document has been seen yet" although a document is open.** Before version 0.1.30, `check_numbers`, `check_tags`, `check_nbsp`, `check_terminology` and `find_inconsistencies` refused the document key that `get_project` gives. Update to 0.1.30 or later.
