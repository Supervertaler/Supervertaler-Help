---
title: "Supervertaler Assistant"
---

The Supervertaler Assistant is a conversational chat panel that runs inside Trados Studio as a separate dockable panel. It is context-aware: it automatically includes your current source and target text, matched terminology, and TM matches in every request, so the AI can give you informed answers about the segment you are working on.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Chat.png" alt="The Chat tab of the Supervertaler Assistant: the question Is the current segment well translated? and an answer that goes through terminology, phrasing and style"><figcaption>The Chat tab, answering a question about the current segment</figcaption></figure>

## Opening the Panel

The Supervertaler Assistant lives in its own dockable panel. To open it, go to **View > Supervertaler Assistant**.

You can dock the panel on the right side, bottom, or as a floating window. Trados remembers the panel position between sessions.

Besides **Chat**, the panel has tabs for [**Batch**](/trados/batch-operations/), [**Import/Export**](/trados/import-export/) and [**Reports**](/trados/reports/), and, if you have them switched on, [**Matches**](/trados/matches-tab/), [**SuperSearch**](/trados/supersearch/) and [**SuperVoice**](/trados/voice-commands/). See [the other tabs](/trados/matches-tab/#the-other-tabs) for a picture of most of them.

### Going there and back with Alt+A (from v18/19.20.218)

Press **Alt+A** in the Editor to bring the panel to the front, also when it is behind another tab, such as Translation Results, or tucked away at the side. It opens on the tab you used last; on the **Chat** tab the cursor goes straight to the message box.

Press **Alt+A** again to go back to the segment. If the Assistant had covered another panel, that one comes back too.

With [voice commands](/trados/voice-commands/) on, say **"assistant"** to do the same. To use another key, go to **File → Options → Keyboard Shortcuts** and look for **Show Supervertaler Assistant**.

Trados Studio itself brings Translation Results to the front when it looks up a segment, so the Assistant may be covered again when you move to the next one.

## Chat

Type a message in the input field at the bottom and press **Enter** to send. The AI will consider your current source text, target text, matched terminology from your termbases, and TM fuzzy matches when responding.

| Action                      | How                       |
| --------------------------- | ------------------------- |
| Send a message              | Press **Enter**           |
| Insert a line break         | Press **Shift+Enter**     |
| Stop a response in progress | Click the **Stop** button |

### What You Can Ask

Because the assistant has access to your current segment context, you can ask things like:

* "Translate this segment"
* "What is the difference between these two translations?"
* "Is this terminology correct in a legal context?"
* "Suggest a more formal alternative"
* "Explain this source text"

### Chat History

The conversation is saved automatically after every message and restored the next time Trados starts. Your history persists until you explicitly clear it.

To clear the history, click the **Clear** button in the chat toolbar.

Before v18/19.20.208 the saved conversation could be lost when Trados Studio started with a document already open whose project uses a different memory bank: it was replaced by the one notice about the switch. That is fixed. From the same version, notices that Supervertaler itself writes in the chat, such as "Switched to memory bank …", are no longer sent to the AI: see [Chat](/trados/ai-assistant/chat/#supervertalers-own-notices-are-not-sent-to-the-ai-from-v181920208).

:::note
Chat history is stored on your computer, in `trados\settings\chat_history.json` in your [Supervertaler data folder](/trados/data-folder/). It is a single global history – not per project or per file. When you clear the chat, a copy is kept in the `chat_archive` folder beside it; delete that copy too if you do not want to keep it.
:::

### Right-Click Menu

Right-click any assistant response bubble to access:

| Action                  | Description                                                                                                                                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Copy**                | Copies the raw Markdown to the clipboard, preserving tables and formatting                                                                                                                                                 |
| **Apply to target**     | Inserts the plain text (Markdown stripped) into the active target segment                                                                                                                                                  |
| **Save as Prompt...**   | Saves the response as a reusable prompt template                                                                                                                                                                           |
| **Save to memory bank** | Saves the question + response into the active bank's `reference/` folder so a useful answer is not lost. Nothing reads it automatically - fold anything worth keeping into `brief.md`, `terminology.md` or `style.md`. |

If you select text within a bubble before right-clicking, **Copy** and **Apply to target** operate on the selection only.

## Features

| Feature                                                    | Description                                                                                           |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [**Context layers**](/trados/context-layers/) | The ten layers of context sent with every request – project, segment, TM, terminology, SuperMemory, list numbering, figures |
| [**File Attachments**](/trados/ai-assistant/file-attachments/)   | Attach images and documents (PDF, DOCX, XLSX, TMX, etc.) for additional context                       |
| [**Studio Tools**](/trados/ai-assistant/studio-tools/)           | Query your Trados Studio projects, TMs, termbases, and statistics using natural language              |
| [**Incognito Mode**](/trados/ai-assistant/incognito-mode/)       | Anonymise project names, file paths, and personal data in AI responses for safe sharing               |
| [**Providers and Models**](/trados/ai-assistant/providers/)      | Supports nine AI providers: OpenAI, Anthropic (Claude), Google (Gemini), Grok, Mistral, DeepSeek, OpenRouter, Ollama and custom OpenAI-compatible endpoints |
| [**Supervertaler Bridge**](/trados/ai-assistant/supervertaler-bridge/)     | Localhost-only HTTP service behind the [MCP Server](/trados/mcp-server/): how Claude Desktop and other AI apps read and write your live Trados project |

## See Also

* [QuickLauncher](/trados/quicklauncher/) – One-click prompt shortcuts
* [Batch Translate](/trados/batch-translate/) – Translate multiple segments at once
* [AI Settings](/trados/settings/ai-settings/) – API keys, model selection, context options
* [Keyboard Shortcuts](/trados/keyboard-shortcuts/)
