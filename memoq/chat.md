---
title: "Supervertaler Chat"
---

*From version 0.1.34.*

**Supervertaler Chat** is a chat with the AI, in the [Supervertaler editor](/memoq/prompt-editor/) window: talk through a term choice, ask whether a sentence reads naturally, paste a screenshot of the source layout, attach the client's style guide or a reference PDF. With memoQ open it knows which project and segment you are on, and which of your terms occur in it, so *"is this term right here?"* just works.

It runs on your own API key and the model you choose, like the rest of Supervertaler. Nothing goes through Claude Desktop or ChatGPT: for those, see [AI assistants](/memoq/mcp-server/).

memoQ gives an add-in no pane of its own, which is why the chat is in the Supervertaler window rather than inside memoQ. **⧉ Pop out** puts it in a small window you can keep beside the memoQ grid.

## Opening it

- **Start menu → Supervertaler Chat** opens the Supervertaler window on the chat. If the window is already open, it is brought forward on the chat.
- In the Supervertaler window: **memoQ → Chat with the AI**.

## Where it sits

The window arranges itself by the space it has:

- **On a wide screen** the chat sits beside the prompt, so you see both, each taking half the space. Drag the divider between them to make the chat wider or narrower; that width is remembered.
- **On a narrower window**, such as a laptop screen, the prompt and the chat become two tabs, **Prompt** and **Chat**. Choosing a prompt in the tree shows the prompt; the chat is one click away.

The window switches between the two by itself as you resize it or move it to another screen, and nothing you were typing is lost.

**⧉ Pop out** puts the chat in a small window of its own, with **Keep on top**, to keep beside the memoQ grid while the Supervertaler window is out of the way. Close it, or click **Put back**, to return it. Closing the Supervertaler window closes it too.

## Asking a question

Type in the box and press **Enter** to send; **Shift+Enter** starts a new line. Replies are formatted (bold, lists, tables) and each has **Copy** and **Copy as plain text** links.

- **The model** is chosen above the conversation, from the same list as Translation settings. Each conversation talks to the model chosen there, on your own API key, and the choice is saved with the conversation.
- **Stop** (or **Esc**) ends a reply. A question that was stopped or failed stays saved with a **Retry** link, so you never have to type it again.
- **The cost** of each reply is shown on the line under the box.
- **The conversation so far** goes with each new question: the AI sees your last 12 messages, so you can say *"and the second one?"* and be understood.

### Text size

Hold **Ctrl** and turn the mouse wheel over the chat, press **Ctrl+plus** or **Ctrl+minus** (**Ctrl+0** for normal size), or click **A−** / **A+**. The size (70% to 250%) applies to the conversation and the box you type in, and is remembered.

## Your memoQ project

With memoQ open, each question goes with what the AI needs to answer it about *your* text. Tick boxes under the chat choose what is sent:

| Tick box | What goes with your question |
|---|---|
| **Segment** | The segment you are on, source and target, with the rows around it |
| **Terms** | The terms your Supervertaler termbases find in that segment, forbidden ones marked as forbidden |
| **SuperMemory** | Your [memory bank](/memoq/prompt-editor/#what-memoq-is-using) for the project: the client's brief, terminology and style notes, and your shared house rules |
| **Whole document** | The document, so the AI can see what kind of text it is and what the rest says. A very long one is cut to 500 rows, from its beginning and its end |

Your choice is remembered. The line beside the boxes says what the last question was sent with – for example *Segment 3 of 10 in report.docx · 3 terms · SuperMemory (Engineering)* – or why memoQ could not be read.

Each question remembers the segment it was asked on, so *"this segment"* in an earlier question still means that one after you have moved on.

**Knowing the segment needs the [live document link](/memoq/mcp-server/#the-live-document-link)**, which uses memoQ's free PDF Preview tool – the same thing the AI assistants need. The installer sets it up. Without it the chat still answers, with your memory bank, and the line under the chat says the segment is unknown because the link is not connected.

**With memoQ closed** the chat still works, without your project: *Not connected to memoQ: answers won't know your project.*

What the chat cannot see: memoQ's own translation memories and term bases. memoQ does not let a plugin read them. Supervertaler's own termbases are what the **Terms** box sends; see [Terminology](/memoq/terminology/).

## Pictures

Paste a screenshot or any copied picture with **Ctrl+V**, paste picture files copied in Explorer, drop them on the chat, or click **📎 Attach**.

- Up to **10 pictures** go with a message. They are shown as thumbnails under the box until you send (**✕ remove** takes one off), and in your message afterwards; click one to open it full size.
- **Large pictures are shrunk** to 1,600 pixels on the long side first, so a 4K screenshot becomes a small file. The AI sees them just as well.
- Pictures go with the next questions too, while they are among the last 12 messages.
- **WebP and HEIC pictures cannot be read.** Save them as PNG or JPEG first.

## Documents

Attach, paste or drop up to **5 documents** per message: PDF, Word, Excel, PowerPoint, text, RTF, HTML, TMX, XLIFF, memoQ XLIFF (`.mqxliff`) and TBX. Each shows under the box with its pages or length, and in your message afterwards (click a PDF to open it).

### PDFs: as PDF, or as text only

Each PDF can go two ways, chosen on its chip under the box:

- **as PDF** (the default): the AI sees the PDF itself – layout, tables, drawings and scanned pages. This works with Anthropic (Claude), OpenAI and Google models, and the PDFs in one message can be 20 MB together.
- **as text only**: only the text is sent. Cheaper, and it works with every model.

Hover over a PDF's name to see roughly what each way costs. A model that cannot read PDFs is sent the text.

A **scanned PDF** has no text, so its chip says so and it can only go as a PDF. A PDF with some scanned pages says how many. Your message in the chat says how each PDF went: *as PDF* or *as text*.

Other documents are always read as text, which works with every model.

### How long a document keeps being sent

A document goes with its own question and the next two. After that the AI is only told it was attached earlier, so a long chat does not pay for a big PDF again and again. Attach it again to ask more about it.

While a document is still going with your questions, a line above the box names it and counts down, for example *Still sent with your next questions: spec.pdf as text (2 more)*. A new chat empties it. Attach the same file again while its earlier copy is still going, and only the newest copy is sent, not both.

### Before a large send

Before large attachments go out, the chat says roughly how many tokens they are and what that costs, and sends on the second click.

## Saved conversations

Each conversation is saved as you go and is there the next time you open the window. **☰ Chats** lists them, newest first; open one to carry on, rename it, or move it to the Recycle Bin.

They are kept in the `chats` folder inside your Supervertaler data folder, usually:

```
C:\Users\<you>\Supervertaler\memoq\chats\
```

One folder per conversation, holding the conversation and its pictures and documents as ordinary files.

## Privacy

What you type, the pictures and documents you attach, and the project context you leave ticked are sent to the AI provider you chose, as with Supervertaler's translations – nothing else, and nowhere else. Untick **Segment**, **Terms**, **SuperMemory** or **Whole document** to keep them out of a conversation. Conversations are stored only on your computer, in the folder above.
