---
title: "Revise"
---

*From v18/19.20.213.*

**Revise** makes a change you describe to translations that already exist. It is the third mode on the **Batch Operations** tab, beside Translate and Proofread. Typical uses:

* a different form of address: *vous* to *tu*, *du* to *Sie*, *je* to *u*
* a spelling convention: US to British English, or the other way round
* a client style rule that changed after the job was translated
* gender-neutral wording
* a term change that also changes the grammar around it, which Find and Replace cannot do

Revise is not a proofread. It does not look for errors and does not improve anything you did not ask for. Your prompt says what to change; the AI changes only that, and only where it applies.

## Starting a Revise run

1. Open the **Supervertaler Assistant** panel (View > Supervertaler Assistant).
2. Switch to the **Batch Operations** tab and select **Revise**.
3. Choose a **prompt** that describes the change (see [Writing a Revise prompt](#writing-a-revise-prompt)).
4. Choose a **scope**. Revise starts on **Translated + approved/signed-off**.
5. Click **Revise**.

When the run ends, the **Reports** tab shows one card per proposed change. **Nothing is written to your document until you apply it.**

## Writing a Revise prompt

Revise has no instructions of its own beyond the reply format, so the prompt is the whole task. Revise prompts live in the **Revise** folder of the Library (**Settings > Library**), and only prompts from that folder are listed in Revise mode.

Supervertaler comes with a **Default Revise Prompt**. It is a template, and like every built-in prompt it cannot be edited itself: in the Library, right-click it and choose **Clone**, then edit your copy (**Default Revise Prompt (2)**, in the **Revise** folder) and replace the paragraph under *The change to make* with your own description. A run with the template's example text still in it is refused, and nothing is sent. Clone it again to keep one prompt per kind of change.

Describe the change plainly and say where it applies, for example:

> Address the reader as *tu* instead of *vous*. Change the verbs, pronouns and possessives that go with it. Leave quoted text and product names as they are.

Your termbase terms are sent as usual and are kept, unless the change you describe is about one of them.

## What is sent

* **Your prompt**, as the task.
* **Each segment's source and translation.** Tick **Translation only (no source)** to send the translation alone, for a change such as spelling that does not need the source. No termbase entries are sent then either.
* **The termbase, your memory bank and the document**, as for a proofreading run (*Include full document content in AI context* decides about the document). When one request holds every translated segment of the document – in Clipboard Mode, or a short document through the API – the document is not sent a second time; the request says instead that its segments are all the translated segments of the document *(from v18/19.20.214)*.
* **The reply format**, which Supervertaler adds at the end and your prompt cannot override. For every segment the AI answers either *UNCHANGED*, or *REVISED* with a short reason and the whole revised translation, with its tags.

**Locked segments and segments without a translation are never sent.** Revise uses the same scope options as the [AI Proofreader](/trados/ai-proofreader/#scope).

## Reviewing and applying the changes

Each card on the **Reports** tab shows the reason the AI gave and the revised translation. Click a card to go to the segment.

* **Apply** writes the revised translation into that segment. **Apply all** writes every proposal you have not ticked off.
* With **Track Changes** on, only the words that changed are marked, so you can review them in Studio as usual.
* **A segment that is changed is set to Draft**, also one that was Translated, Approved or Signed off. Confirm it again once you have checked the change. Apply all says so before it starts.
* A proposal is not written when the segment has changed since the run, is locked, or when the revised translation lost a formatting tag or a line break. Its card says why.
* Tick a card off to leave that segment as it is.

These are the same safeguards as for [applying the AI Proofreader's fixes](/trados/ai-proofreader/#applying-fixes-from-v181920200).

Tick **Add reasons as Trados comments** to have the reason for each change added to its segment as a Trados comment when you apply it. The comment starts *AI revision (model name):*. Nothing is added for a proposal you do not apply.

Each segment carries the number Studio shows for it, in the request, in the reply and on the Reports tab: after a merge the numbers have a gap, and a split segment is *331 a* and *331 b*, as in the Editor *(from v18/19.20.214; before, Revise numbered the segments of a run 1, 2, 3 …)*.

## Segments with no answer

When the AI leaves a segment out of its reply, gives an answer Supervertaler cannot read, or a request fails, that segment is **not answered**. It is not counted as unchanged: it was not revised. The Reports tab lists the numbers of these segments at the bottom, the log says how many there were, and the saved report lists them too. Run Revise on them again (a display filter and the **Filtered segments** scope help), or try another model.

## Clipboard Mode

Revise works in [Clipboard Mode](/trados/clipboard-mode/): **Copy to Clipboard** copies the whole request, you paste it into a chat window, copy the reply and click **Paste from Clipboard**. The changes then appear on the Reports tab, exactly as after a run.

One request holds the whole scope, so in a document merged from several files (where each file numbers its segments from 1) Clipboard Mode is refused. Filter the document to one file, or run Revise without Clipboard Mode.

## The saved report

Like a proofreading report, every run is saved as a Markdown file in your reports folder. Its name ends in *revision.md*, and it lists each proposed change with its reason, the translation and the revised translation, and the segments that were not answered.

## See also

* [Batch Operations](/trados/batch-operations/)
* [AI Proofreader](/trados/ai-proofreader/)
* [Reports](/trados/reports/)
* [Clipboard Mode](/trados/clipboard-mode/)
