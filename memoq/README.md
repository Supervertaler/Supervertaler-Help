---
title: "Supervertaler for memoQ"
---

Supervertaler for memoQ brings AI translation and your own terminology into **memoQ 11 and 12**, as two add-ins that work together.

Unlike the Trados plugin, which docks its own panels into the editor, memoQ gives an add-in no window of its own. Supervertaler therefore works through memoQ's existing surfaces – the machine-translation engine and the terminology pane – rather than adding new ones. In practice that turns out to suit it: the results appear exactly where you already look for them.

![memoQ with the Supervertaler editor open beside the translation grid. Termbase terms are highlighted in the source, and Translation results shows the AI's suggestion followed by the term hits.](/.gitbook/assets/Supervertaler-for-memoQ-with-editor.jpg)

### What it does

**AI translation.** An LLM machine-translation engine using Anthropic, OpenAI or Google with your own API key, or a model on your own computer through Ollama or an OpenAI-compatible server (see [Local models](/memoq/local-models/)), with your own instructions. It works segment by segment as you translate, and in bulk through **Pre-translate**. Inline tags survive the round trip.

**It learns as you work.** Every segment you confirm is remembered, and the most relevant ones are shown to the model when it translates later segments in the same document. Settle on a term once and the rest of the document follows it – no configuration, no retraining, just your own approved choices fed forward. See [Self-learning translation](/memoq/self-learning/).

**Your terminology, twice over.** Your Supervertaler termbases – shared with Supervertaler for Trados, or made in memoQ from scratch – appear as a memoQ terminology provider, matched terms highlighted in the source and entries listed in Translation results, *and* the ones you tick for it are sent to the model as required or forbidden terminology. Forbidden terms are enforced, not merely displayed. See [Terminology](/memoq/terminology/).

**Translate with Claude Desktop or ChatGPT.** Connect an [AI assistant](/memoq/mcp-server/) with one button in the editor, and it reads the document you are translating, your confirmed segments and your termbases, and stages translations that flow into the grid when you press Pre-translate. Tokens are billed to your Claude or ChatGPT subscription rather than an API key, and every write into your document goes through your own hands.

**Chat with the AI about your work.** [Supervertaler Chat](/memoq/chat/) knows the segment you are on, the terms in it and your memory bank, so you can ask whether a term is right *here*. Paste a screenshot, attach a reference PDF or a style guide, and keep your conversations. It runs on your own API key and pops out to sit beside the memoQ grid.

**A companion editor.** Translation instructions come from the same prompt library the Trados plugin uses, chosen and edited in the [Supervertaler editor](/memoq/prompt-editor/) – which is also where you pick the memory bank and termbases for a job, draft a prompt with AutoPrompt and watch what the plugin is doing.

**One licence for both products.** The Supervertaler licence covers Supervertaler for Trados and Supervertaler for memoQ, with a 14-day free trial. See [Licensing](/memoq/licensing/).

### What it does not do

memoQ does not let a plugin read its own term bases or translation memories, so terms defined in a memoQ term base are not visible to the AI. Supervertaler reads its own termbases instead, which it also displays alongside memoQ's own term base hits.

There is no panel and no document-wide search inside memoQ itself: a plugin can answer when asked for a translation, and that is all. So the chat lives in the Supervertaler window (or in Claude Desktop or ChatGPT), the prompt library lives in the same window, and an assistant's translations reach the grid only when you Pre-translate. [memoQ and Trados compared](/memoq/memoq-vs-trados/) lists every difference from the Trados plugin in one table, with what to do in memoQ instead.

### Where to start

- [Installation](/memoq/installation/) – the installer, and switching it on in memoQ
- [Getting started](/memoq/getting-started/) – a first translation
- [Licensing](/memoq/licensing/) – the trial, and one licence for both products
- [Terminology](/memoq/terminology/) – termbases, shared with Supervertaler for Trados
- [Supervertaler Chat](/memoq/chat/) – asking the AI about your segment, with pictures and documents
- [AI assistants](/memoq/mcp-server/) – translating with Claude Desktop or ChatGPT
- [memoQ and Trados compared](/memoq/memoq-vs-trados/) – what each plugin can and cannot do
- [The Supervertaler editor](/memoq/prompt-editor/) – prompts, memory banks, AutoPrompt and FigureLens
