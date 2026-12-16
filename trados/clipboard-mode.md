---
title: "Clipboard Mode"
---

Clipboard Mode lets you translate, proofread or [revise](/trados/revise/) segments, and run [AutoPrompt](#autoprompt-in-clipboard-mode), using **any web-based AI** – ChatGPT, Claude, Gemini, DeepSeek, or any other LLM with a chat interface – without needing an API key. Instead of sending segments to an AI provider via API, Supervertaler builds a ready-to-use prompt and copies it to your clipboard. You paste it into the AI of your choice, copy the response, and paste it back.

:::tip
**No API key? No problem.** Clipboard Mode is the fastest way to start using AI translation in Supervertaler for Trados. If you already have access to a web-based AI chat – and most people do these days – you can start translating immediately after installing the plugin. No API keys, no provider configuration, no per-token billing. Just tick Clipboard Mode, copy, paste, and translate.
:::

Clipboard Mode is also ideal if you want to use a model that is not available via API, if you prefer a pay-as-you-go chat subscription, or if you want to try different AI models before committing to a specific provider's API.

## How It Works

Clipboard Mode is available in all three modes on the Batch Operations tab: **Translate**, **Proofread** and **Revise** (Revise from v18/19.20.213). For Revise, the proposed changes appear on the Reports tab, as after a normal run; in a document merged from several files each segment names its file, see [Revise](/trados/revise/#clipboard-mode) *(from v18/19.20.214; before, it was refused there)*.

### Translating with Clipboard Mode

1. Open the **Supervertaler Assistant** panel and switch to the **Batch Operations** tab
2. Set the mode to **Translate**
3. Tick the **Clipboard Mode** checkbox
4. Choose a **scope** (Empty Segments Only, All Segments, etc.)
5. Optionally select a **prompt** to customise the translation instructions
6. Click **Copy to Clipboard**
7. Open your preferred web-based AI (ChatGPT, Claude, Gemini, etc.)
8. Paste the prompt into the chat and send it
9. Copy the AI's full response
10. Switch back to Trados and click **Paste from Clipboard**

The translations are written into the target segments automatically, with full tag reconstruction and validation.

### Proofreading with Clipboard Mode

1. Set the mode to **Proofread** and tick **Clipboard Mode**
2. Click **Copy to Clipboard** – the prompt includes both source and target text for each segment
3. Paste into your AI, copy the response, and click **Paste from Clipboard**

## What Gets Copied

When you click **Copy to Clipboard**, Supervertaler builds a comprehensive prompt that includes:

* **System instructions** – the same translation or proofreading instructions used by the API-based batch modes
* **Custom prompt** – your selected prompt from the Prompt Manager, if any
* **Terminology** – terms from your enabled termbases, including definitions and domains (when term metadata is enabled in AI Settings)
* **Document context** – source segments from the document, when **Include full document content in AI context** is ticked on the [Batch Operations tab](/trados/batch-operations/#include-full-document-content-in-ai-context-from-v181920208) *(from v18/19.20.208; before, this was a tick box in AI Settings)*, so the AI understands the document type and domain. For Proofread and Revise the document is left out when the copied segments already are the whole document (for Revise, and Proofread with Translation only: all its translated segments); the request then says so in one line instead of sending every segment twice *(from v18/19.20.214)*
* **Translation memory matches** – the closest match from the project's TMs for each segment that has one, as a reference for the AI to check, with the source sentence it was made for *(from v18/19.20.198)*; see [Translation memory matches](#translation-memory-matches) below
* **[Project instructions](/trados/project-instructions/)** – the project's `supervertaler-instructions.md`, when it has one, under its own heading *(from v18/19.20.214)*
* **[SuperMemory](/trados/ai-assistant/super-memory/)** – the active memory bank and `_shared`, when **Include SuperMemory knowledge base in AI context** is on in [AI Settings](/trados/settings/ai-settings/#supermemory-context), in the same place and with the same rules as a run in API Mode *(from v18/19.20.214)*; see [The memory bank](#the-memory-bank) below
* **Numbered bilingual segments** – each segment is numbered and formatted with status annotations

This is not just a list of segments – it is a fully self-contained prompt ready to paste into any LLM chat window.

### The memory bank

*From v18/19.20.214; before, Clipboard Mode left the memory bank out.* Translate, Proofread and Revise copy the active bank and `_shared` exactly as a run in API Mode sends them, in **Copy to Clipboard** and in **Preview prompt**. Untick **Include SuperMemory knowledge base in AI context** in AI Settings to leave them out; the project instructions are still copied.

Clipboard Mode makes no AI call, so a bank of more than about 8,000 tokens is narrowed differently from a run ([how a run does it](/trados/ai-assistant/super-memory/ai-integration/#a-large-bank-sends-only-what-each-document-needs)):

* **If a run in API Mode has already made the selection for this document**, and no bank file has changed since, Clipboard Mode copies that selection.
* **Otherwise** only the terminology is narrowed: the table rows whose term occurs in the document. No other note is chosen away, so every note goes in, as when a run's question fails, and the usual budget still applies. What was copied is written to a file in `trados\bank-extracts\`, its name ending in *(Clipboard Mode)*.

The Batch log says which bank was copied and how many tokens of it, for example:

```
SuperMemory (bank 'acme'): 1,840 tokens in the request, the whole bank.
```

### Segment Format

Each segment is formatted as a numbered bilingual block:

```
Segment 175 [new]:
Dutch: Polyvision breidt de mogelijkheden uit.
English:

Segment 176 [fuzzy, 85%]:
Dutch: Nieuwe toepassingen in onderwijs.
English: New applications in education.

Segment 177 [translated, 100%]:
Dutch: Doelstelling lange termijn.
English: Long-term objective.
```

Each segment carries the number Studio shows for it in the editor, the same number the document content above uses and the [MCP tools](/trados/mcp-server/) use, so you and the AI can refer to "segment 176" and mean the same segment. The numbers need not start at 1: the second file of a project may start at 175. In a document made of several files Studio numbers each file from 1, so each segment also names its file – `Segment 12, file 2 [new]:` – and the copied text lists which file is which. *(From v18/19.20.214. Before, the segments were numbered 1, 2, 3 down the copied list whatever Studio showed, and a document of several files ran on without a break.)*

The AI is asked to repeat only the first few words of each source sentence in its reply *(from v18/19.20.214)*. That is enough for **Paste from Clipboard** to check that each translation goes back to the right segment, and it keeps a long reply short enough for one chat answer. A reply that repeats whole sentences is read the same way.

The per-segment labels use short language names (e.g. "Dutch", "English") to save tokens. The full language names with regional variants (e.g. "Dutch (Netherlands)", "English (United Kingdom)") are stated once in the system prompt at the top.

### Status Annotations

Each segment header includes a status annotation in square brackets:

| Status | Meaning |
|--------|---------|
| **[new]** | No target text – needs translation |
| **[fuzzy, N%]** | TM fuzzy match at N% – may need revision |
| **[translated, 100%]** | 100% TM match – likely correct |
| **[translated]** | Human-edited translation |
| **[machine translated]** | Machine translation output |
| **[draft]** | Has target text but origin is unclear |

These annotations help the AI understand the state of each segment and respond appropriately – for example, a fuzzy match may only need minor adjustments rather than a full retranslation.

### Translation memory matches

*(From v18/19.20.198.)* When **Send TM matches to the AI** is ticked on the Batch Operations tab, **Copy to Clipboard** first searches the project's translation memories for every segment in scope – the same search **▶ Translate** runs – and lists the matches in a block ahead of the segments:

```
**TRANSLATION MEMORY MATCHES – REFERENCE ONLY**

These are earlier translations of similar sentences, found in the project's translation memory. A memory can hold translations made for other documents, products or clients, and they can be wrong, even at 100% … Where a match does not fit, or you are in doubt, translate from the source. …

Segment 176 – 85% match
  this segment:          Nieuwe toepassingen in onderwijs.
  source in memory:      Nieuwe toepassingen in het onderwijs.
  translation in memory: New applications in education.
```

A match always comes with the source sentence it was made for, so the AI can compare the two. It is a reference, not wording to follow: the AI reuses a match only where it is correct for the segment in this document, lets the termbase and the document take precedence, and translates from the source when in doubt. Only matches at or above **Lowest TM match to send** in [AI Settings](/trados/settings/ai-settings/#lowest-tm-match-to-send) are included – 70% by default. It works on empty segments too, which is where it helps most: a `[new]` segment can still have a close match in the memory.

The segments are listed below the block exactly as before, and **Paste from Clipboard** reads the reply the same way. The search runs in the background: the progress bar moves while it does, and the log says how many segments got a match. On a long document it can take a few minutes; while it runs, the **Copy to Clipboard** button reads **■ Stop TM search**. Click it and the search ends within a moment, with nothing copied *(from v18/19.20.214)*. **👁 Preview prompt** shows the same block. Untick **Send TM matches to the AI** for a job whose memory you do not trust.

From v18/19.20.208 the search covers only the memories that are **Enabled** and have **Lookup** ticked in Project Settings, as in Batch Translate; see [Which translation memories are searched](/trados/batch-translate/#which-translation-memories-are-searched-from-v181920208).

From v18/19.20.214, Proofread and Revise copy the matches too, together with each segment's origin, in the words those modes use; see [Adapting fuzzy matches](/trados/revise/#adapting-fuzzy-matches-from-v181920214).

:::note
Before v18/19.20.198, Copy to Clipboard did not search the memory. The only matches in the clipboard text were those Trados had already put into a segment – shown as `[fuzzy, N%]`, with the match on the target line – so the file had to be pre-translated first (**Batch Tasks → Pre-translate Files**), or each segment opened in the editor. On those versions, use the **All unfinished segments** or **Filtered segments** scope after pre-translating: **Empty segments only** skips segments that hold a match.
:::

## Tag Handling

Inline tags (bold, italic, hyperlinks, field codes, etc.) are serialised as numbered placeholders before being sent to the AI:

| Tag type | Placeholder |
|----------|-------------|
| Opening tag | `<t1>`, `<t2>`, etc. |
| Closing tag | `</t1>`, `</t2>`, etc. |
| Self-closing tag | `<t1/>`, `<t2/>`, etc. |

For example, a segment like "Click **here** for details" becomes:

```
Click <t1>here</t1> for details
```

The AI is instructed to preserve these placeholders exactly as they appear. When you paste the response back, Supervertaler reconstructs the original Trados tags from the placeholders – the same tag reconstruction pipeline used by API-based Batch Translate.

:::caution
If a tag is missing or malformed in the AI's response, Supervertaler reports a warning but still writes the translation. Check the log for any tag validation messages.
:::

## What is checked when you paste

*(From v18/19.20.198.)* The copied instructions tell the AI to return each translation and nothing else, with one exception: where something must be brought to your attention – a defect in the source, a real ambiguity – it may end that segment's translation with a single `[[TC: …]]` marker, 5 to 20 words written as your comment to the client.

When you click **Paste from Clipboard**, each translation is checked the way an API run checks it (see [What the AI may send back](/trados/batch-translate/#what-the-ai-may-send-back)). A translation that carries more than that – a note after it, the model explaining its own choices, markdown or a line break the source does not have – is **not imported**: its segment is left as it was, and the log names it by the number the AI chat shows, with the reason. Nobody can be asked again from here, so ask the AI for those segments again, or translate them by hand. The summary line counts them as *not imported*.

*(From v18/19.20.214.)* Each translation goes only to the segment whose number heads it in the reply, and only if the source words the reply repeats belong to that segment. A translation whose number is not one of the copied segments, which comes twice, or whose source words are another segment's is left out, and the log names it. If half the reply or more does not match – the AI renumbered the segments, or dropped the file from the headers of a document of several files – nothing is written at all, and the request stays waiting: ask the AI to give the reply again with every `Segment` header as it was given, and paste that.

A `[[TC: …]]` marker is kept at the end of the target, or added as a Trados comment if you have ticked **Add the AI's [[TC: …]] notes as Trados comments** in [AI Settings](/trados/settings/ai-settings/).

## Choosing an AI Model

Any web-based LLM with a chat interface works with Clipboard Mode. Some recommendations:

* **Claude** (claude.ai) – excellent at following the bilingual format precisely and preserving tags
* **ChatGPT** (chatgpt.com) – widely available, works well with the structured format
* **Gemini** (gemini.google.com) – large context window, good for bigger batches
* **DeepSeek** (chat.deepseek.com) – strong multilingual capabilities

For best results, use the most capable model available in your subscription (e.g., Claude Opus, GPT-4o, Gemini Pro).

:::note
Most web-based AI chat interfaces have a context limit that determines how many segments you can process at once. If you have a large number of segments, consider using a smaller scope (e.g., Filtered Segments) or processing in multiple rounds.
:::

## Clipboard Mode vs API Mode

| | Clipboard Mode | API Mode |
|---|---|---|
| **API key required** | No | Yes |
| **Setup time** | None – works immediately | Requires provider account and API key |
| **Cost** | Included in your AI chat subscription | Pay-per-token via API |
| **Automation** | Manual copy/paste | Fully automatic |
| **Model choice** | Any web-based LLM | OpenAI, Anthropic, Google, Ollama |
| **Best for** | Getting started, quick jobs, trying new models | Large projects, automation, batch processing |

Both modes use the same prompts, terminology, document context, project instructions, memory bank and tag handling *(the memory bank from v18/19.20.214)*. The one difference in what is sent: Clipboard Mode makes no AI call, so it cannot ask the AI which notes of a large memory bank a document needs (see [The memory bank](#the-memory-bank)).

:::note
Many users start with Clipboard Mode to explore AI translation with zero setup, then move to API Mode later for larger projects where full automation is more efficient. The two modes complement each other – you can switch between them at any time by ticking or unticking the Clipboard Mode checkbox.
:::

## AutoPrompt in Clipboard Mode

*(From v18/19.20.213.)* [AutoPrompt](/trados/generate-prompt/) follows the **Clipboard Mode** tick box too. With it ticked, AutoPrompt sends nothing to an API: it copies its request, and you pass it through a chat window yourself. No API key is needed.

1. Tick **Clipboard Mode** on the Batch Operations tab, in **Translate** mode.
2. Click **AutoPrompt…**. Check the domain in the dialogue (in Clipboard Mode it is guessed from the document's wording, not read by an AI), add a briefing if you like, and click **Copy request**.
3. Paste the request into a new chat in claude.ai, Gemini, ChatGPT or another chat window, and send it.
4. When the reply is complete, copy it with the chat's own **Copy** button.
5. Back in Trados, click **Paste prompt from Clipboard**. While an AutoPrompt request is waiting, the paste button carries this name.
6. Name the prompt. It is saved in the Translate category and becomes the prompt Batch Translate uses, as it does after AutoPrompt through the API.

The pasted reply gets the same checks as a reply from the API, and a reply that fails any of them is refused whole, with nothing saved:

* **An empty clipboard**, or **text that is not an AutoPrompt reply** (no `===PROMPT_START===` line): copy the reply again and paste.
* **A reply that stops part-way** (no `===PROMPT_END===` line), or that is missing its last sections. A long prompt is a long reply, and a chat window may stop before the end. Run AutoPrompt again in a new chat rather than asking the chat to continue: the two halves do not join up reliably.
* **A reply selected by hand** can lose its headings and fail the checks. Use the chat's **Copy** button.

The request stays waiting after a refused paste, so you can copy the reply again and click **Paste prompt from Clipboard** once more. Copying a batch with **Copy to Clipboard**, or running AutoPrompt again, replaces it.

**How big the request is.** AutoPrompt reads the whole document, so the request is long: on a 276-segment patent it was about 155,000 characters. claude.ai turns a paste that long into an attachment and accepts it, and Gemini takes it easily; what ChatGPT accepts depends on your plan and model. From about 100,000 tokens, AutoPrompt asks before copying.

**What is left out.** Two small API calls AutoPrompt makes in API mode are skipped: the AI's reading of the domain (you confirm it in the dialogue instead), and the gloss register, which settles how bracketed glosses in the source are handled. The log says when the gloss register was left out.

To generate the prompt through your API instead, untick **Clipboard Mode** before clicking **AutoPrompt…**, and tick it again afterwards for the batch.

## Tips

### Use the Best Model Available

Since you are not paying per token in Clipboard Mode, there is no cost difference between models. Use the most capable model your subscription offers.

### Check the Response Format

Before clicking Paste from Clipboard, glance at the AI's response to make sure it followed the numbered bilingual format. Most modern LLMs handle this correctly, but if the format is off, you can ask the AI to reformat its response. Segments the paste leaves out because their translation carried a note are named in the log; see [What is checked when you paste](#what-is-checked-when-you-paste).

### Combine with Terminology

Clipboard Mode includes your termbase terms in the prompt, just like API mode. Make sure your termbases are set up and enabled in AI Settings for the best results.

### Name Prompts After Your Projects

If you save a custom prompt with the same name as your Trados project (e.g. "PROJ-001" for a project called PROJ-001), the prompt dropdown will auto-select it whenever you open that project. This works for both Translate and Proofread modes and saves you from having to reselect the correct prompt each time.

### Process in Batches

For large documents, use the scope dropdown to work through segments in manageable batches – for example, use display filters to select a section at a time, then use the **Filtered Segments** scope.

---

## See Also

* [Batch Translate](/trados/batch-translate/)
* [AI Proofreader](/trados/ai-proofreader/)
* [Batch Operations](/trados/batch-operations/)
* [AI Settings](/trados/settings/ai-settings/)
* [Prompts](/trados/settings/prompts/)
