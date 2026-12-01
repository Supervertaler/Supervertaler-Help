---
title: "File Attachments"
---

The Supervertaler Assistant supports attaching both images and documents to your messages. Use the **paperclip button** next to the chat input, or drag and drop files directly onto the chat area.

## Images

Attach images for visual context – for example, a screenshot of the source document layout, a reference image, or a table that is hard to describe in text. Images are sent to the AI using each provider's native vision API.

| Method        | How                                                 |
| ------------- | --------------------------------------------------- |
| Paste         | Press **Ctrl+V** with an image on the clipboard     |
| Drag and drop | Drag an image file into the chat input area         |
| Browse        | Click the paperclip button and select an image file |

Supported image formats: PNG, JPEG, GIF, WebP, BMP. Up to **5 images** per message, **10 MB** maximum per image.

## Documents

Attach documents to provide the AI with additional reference material – for example, a client style guide, a termbase in spreadsheet form, a reference PDF, or a translation memory export. The text of a Word file, spreadsheet, presentation, text file or translation file is extracted and sent with your message. A PDF can go as the file itself: see [PDFs](#pdfs) below.

| Method        | How                                                    |
| ------------- | ------------------------------------------------------ |
| Drag and drop | Drag a document file into the chat input area          |
| Browse        | Click the paperclip button and select a document file  |

The chat bubble shows a compact summary (file name and size) instead of the full extracted text, keeping the conversation readable.

### Supported Document Formats

| Category           | Formats                            |
| ------------------ | ---------------------------------- |
| Documents          | DOCX, DOC, RTF; PDF (see below)    |
| Presentations      | PPTX, PPT                         |
| Spreadsheets       | XLSX, XLS, CSV, TSV                |
| Translation files  | TMX, SDLXLIFF, XLIFF/XLF, TBX     |
| Text and markup    | TXT, Markdown, HTML, JSON, XML     |

:::note
Up to **5 documents** per message, **20 MB** maximum per file (the PDFs in one message can be 20 MB together). Very large documents are automatically truncated to avoid exceeding AI context limits. Legacy binary formats (DOC, XLS, PPT) use best-effort text extraction – for best results, save as the modern format (DOCX, XLSX, PPTX) first.
:::

## PDFs

:::note[Coming in v18/19.20.211]
Until then, a PDF is always sent as the text extracted from it, and a scanned PDF cannot be attached.
:::

A PDF can go to the AI in two ways. Click the PDF under the chat input to choose; the label on it shows the choice, and its **▾** means it opens this menu. After you send, your message in the chat says how each PDF went, for example *(1.1 MB, as PDF)* or *(1.1 MB, as text)*.

| Choice | What the AI gets | Good for |
| --- | --- | --- |
| **Send as PDF** (the default, label **PDF ▾**) | The file itself, page by page: text, layout, tables, drawings and scanned pages | Drawings, tables, forms, scans, anything where the layout matters |
| **Send as text only** (label **TEXT ▾**) | Only the text in the PDF | Long documents where only the words matter; much cheaper |

Hover over the PDF to see roughly how many tokens each way is, and what that costs with your model.

- **Which models read PDFs:** Claude, OpenAI, Gemini and OpenRouter. Grok, Mistral, DeepSeek, Ollama and custom (OpenAI-compatible) servers cannot, so they always get the text.
- **Scanned PDFs** have no text. They can go as a PDF (the AI reads the page images), but not to a model that cannot read PDFs: the label says **CAN'T SEND**, and the chat tells you why when you send. A PDF with some scanned pages shows how many in its tooltip; as text only, the AI does not see those pages.
- **Cost:** sent as a PDF, each page counts as roughly 1,500 to 3,000 tokens with Claude and OpenAI, and 258 with Gemini. As text only, a page of plain text is usually a few hundred. If the attachments in a question are large, Supervertaler shows the estimate and asks before sending.

### How long attachments stay in the chat

A document (PDF or any other) goes to the AI with the question you attached it to and the **next two questions**. After that, the AI is told it was attached earlier, and its earlier answers about it stay in the conversation. Attach the document again to ask more about it. This keeps a long chat from paying for a large PDF again with every question.

While a document is still going with your questions, a line above the chat input names it and counts down, for example *Still sent with your next questions: spec.pdf as text (2 more)*. It disappears when the count reaches zero, and **Clear** empties it.

If you attach the same file again while its earlier copy is still going (first as PDF, then as text only, say), only the newest copy is sent, not both. If that question is not sent (you choose **No** at the cost warning, or the request fails), nothing is lost: the newest copy goes with your next question.

The saved chat keeps each PDF's name, not the file itself. After Trados Studio restarts, the AI is told that a PDF from before is no longer available; attach it again if you need it.

:::tip
**Tip:** Attaching a client style guide or reference document alongside your translation question gives the AI much better context for providing accurate, style-consistent suggestions.
:::

## See Also

* [Supervertaler](/trados/ai-assistant/) – Overview
* [Context layers](/trados/context-layers/) – What context is sent automatically
