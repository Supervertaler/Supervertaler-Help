---
title: "SuperBench"
description: "Translate the same text with three models under identical settings, and have a judge say which to use for this project."
---

Which model should you use for this project? SuperBench answers that with evidence from the document in front of you rather than from a benchmark of somebody else's text. Available from v18.20.187.

## What it does

1. You pick **three models**, one per slot – any provider each. The defaults are Claude Opus 5.6 (Opus 5.5 before v18/19.20.217), GPT-6.2 Sol and Gemini 4 Carbon (both from v18/19.20.213; before that GPT-6.1 Sol and Gemini 4 Argon, with Gemini 3.1 Pro before v18/19.20.203).
2. You pick a **judge** – Claude Fable 5.2 by default – and how many segments of the open document to use. Twenty is a good start.
3. Each model translates those segments through the batch pipeline itself. The selected prompt, the termbase terms that occur in the text, the document context, SuperMemory and the batch size are exactly what a real Batch Translate would send; only the model changes. **Nothing is written to the document.** From v18/19.20.208 the document context follows the tick box **Include full document content in AI context** on the [Batch Operations tab](/trados/batch-operations/#include-full-document-content-in-ai-context-from-v181920208), as a real run does.
4. The judge reads the source and the three translations **blind** – labelled A, B and C in a shuffled order, so no brand name colours the verdict – together with the same approved terms and instructions, and writes a short report: a ranked verdict, the significant errors per candidate with segment numbers, how each handled terminology and tags, and a recommendation for this project.
5. The translations appear side by side above the report, with each model's cost and time. The whole thing is saved as Markdown in `trados\reports` inside your data folder, and **Save report…** writes a copy wherever you like.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-SuperBench.jpg" alt="The SuperBench window after a run: three model slots and a judge at the top, the source and three translations side by side in a table, and the judge's report below with its legend"><figcaption>A finished run on the inline-formatting test document: Claude Opus 5, GPT-5.6 Sol and Gemini 3.1 Pro side by side, judged by Claude Fable 5.1. The legend above the report maps the judge's letters to the models.</figcaption></figure>

## Running it

1. Open the document and set up the Batch Operations tab as you would for a real run: the prompt, and the termbases ticked for AI on the Termbases tab.
2. Click **⚖ SuperBench…** next to **Preview prompt**.
3. Choose the three models, the judge and the number of segments. The line under the segment count shows the estimated cost of the three runs and the judge's call.
4. Click **Run SuperBench**. The status line follows the runs; **Cancel** stops after the current call.

:::tip[Want to test any model on OpenRouter?]
Each slot offers the short list of recommended models at first. To try one of the hundreds of other models on [OpenRouter](https://openrouter.ai/models):

1. Close SuperBench and open **Settings → AI Settings**.
2. Choose **OpenRouter** as the provider and click **Fetch list** beside the model dropdown. **Show all models** is ticked for you.
3. Click **OK**, then open SuperBench again.

Every model OpenRouter offers is now in a slot's model list when its provider is **OpenRouter**, under the name OpenRouter gives it. The same works for the other providers that publish a list. Untick **Show all models** to go back to the short list.

Typing a model's ID into the **Model ID** box in AI Settings does not add it to SuperBench: that box sets the model for Batch Translate and the chat, and SuperBench offers only the models in the list.
:::

## Reading the report

The legend at the top of the report maps the judge's letters to the models. The judge's own text uses only the letters.

- **Verdict** – the best candidate for this text, and a ranked list.
- **Errors** – the significant errors per candidate, each with the segment number and the words in question. "None found" means the judge looked and found nothing.
- **Terminology** and **Tags** – whether the approved terms were used and the inline tags kept.
- **Recommendation** – which to use for this project, and whether the difference is worth paying for.

A judge is a model too. Treat the report as a well-informed second opinion: read the segments it names before deciding, and run it again on a different stretch of the document if the verdict is close.

## DeepL and Google Translate (from v18/19.20.204)

Any slot can hold a machine-translation engine instead of an AI model: **DeepL** or **Google Translate**. Pick it in the slot's first dropdown. This answers a question the AI models alone cannot: does an AI model with your prompt really beat DeepL on your own text?

- **What the engine is given.** The source text only. No prompt, no termbase, no SuperMemory, no TM matches. The one exception is DeepL: when **Include full document content in AI context** is ticked on the [Batch Operations tab](/trados/batch-operations/#include-full-document-content-in-ai-context-from-v181920208) *(from v18/19.20.208; before, the tick box in AI Settings)*, it also reads the neighbouring segments, which DeepL does not charge for. A line under the slots says what each engine gets.
- **How it is judged.** Blind, like the AI models – the judge does not know which candidate is the engine. It marks every candidate against your prompt and your termbase, because that is what the job needs, so an engine can lose points on terminology it was never given. The report says so plainly.
- **Tags.** The engines keep the inline tags in their own way, and Supervertaler turns them back into the same form as the AI models' before the judge reads them. If an engine drops a tag, the judge sees that, as it would for a model.
- **Errors.** Each engine fails on its own: a missing key, a key the engine refuses, an allowance used up, or a language pair it does not offer is shown in that column and in the report, and the other candidates and the judge carry on. A missing or unreadable key sends nothing.
- **Keys.** Enter them in **Settings → AI Settings → Machine translation** ([how](/trados/settings/ai-settings/#machine-translation-superbench-from-v181920204)).

## Cost

Three batches of twenty segments plus one judge call costs a few cents with the default models; the estimate is shown before you run, and the actual cost per model is in the report. Every call is logged like any other AI call, so it appears in the Reports tab and the usage ledger.

A model that is not in the price list (a custom endpoint, or an OpenRouter model outside the built-in list) is counted at the dearest rates in the list, from v18/19.20.198: the estimate then reads **"up to"**, and so does that model's cost in the report. Before, such a model was left out of the estimate and showed no cost at all.

A machine-translation engine charges by the character, not the token. The report shows the characters each engine charged and their cost at list price, for characters beyond what a plan includes:

| Engine | Price per million characters | Free allowance |
|---|---|---|
| DeepL | $27.50 (€22.00 in Europe) | a free "Developer" key comes with 1 million characters, once |
| Google Translate | $20 | the first 500,000 characters a month |

Twenty segments come to about 3,000 characters: a few cents at most. Within a free allowance, or the characters your plan includes, an engine costs you nothing extra – Supervertaler cannot see which plan you have, so it shows the list price and says so. Google charges for the tags too; DeepL charges only the text.
