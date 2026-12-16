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
* **Where each translation came from** *(from v18/19.20.214)*. Every segment carries its origin as Trados records it, on a line under the segment's number: *85% fuzzy match*, *100% match*, *100% context match (CM)*, *perfect match (PM)*, *machine translation*, *edited in Trados (was: 92% fuzzy match)* or *translated or edited in Trados*. A segment Trados records no origin for has no such line. So a prompt can name the segments it is about, for example "only the fuzzy matches" or "only the 100% and context matches". Supervertaler's own AI translations are recorded the way Trados records a translation typed in the editor, so they read *translated or edited in Trados*.
* **Translation memory matches** *(from v18/19.20.214)*, when **Send TM matches to the AI** is ticked on the Batch Operations tab. See [Adapting fuzzy matches](#adapting-fuzzy-matches-from-v181920214).
* **The termbase, your memory bank and the document**, as for a proofreading run (*Include full document content in AI context* decides about the document). In [Clipboard Mode](/trados/clipboard-mode/#the-memory-bank) the memory bank is copied too *(from v18/19.20.214; before, it was left out)*. When one request holds every translated segment of the document – in Clipboard Mode, or a short document through the API – the document is not sent a second time; the request says instead that its segments are all the translated segments of the document *(from v18/19.20.214)*.
* **The reply format**, which Supervertaler adds at the end and your prompt cannot override. For every segment the AI answers either *UNCHANGED*, or *REVISED* with a short reason and the whole revised translation, with its tags.

**Locked segments and segments without a translation are never sent.** Revise uses the same scope options as the [AI Proofreader](/trados/ai-proofreader/#scope).

## Adapting fuzzy matches (from v18/19.20.214)

A segment Trados pre-translated from an 85% match holds the translation of a slightly different sentence. To adapt it, the AI needs to see what is different, and the translation memory has the answer: the sentence the match was made for.

With **Send TM matches to the AI** ticked, Revise searches the project's translation memories as [Batch Translate](/trados/batch-translate/#ai-context-in-batch-translate) does and sends each match with the source it was made for, next to the segment's own source:

```
Segment 0012 – 85% match
  this segment:          The valve opens slowly.
  source in memory:      The valve opens.
  translation in memory: (the same as the segment's current translation)
```

The AI compares the two sources word by word and can see what the translation still lacks. A match is evidence, not an instruction: the AI is told that a memory can be wrong, even at 100%, that the termbase and the document take precedence, and to make no change because of a match unless your prompt asks for it.

* **Only matches that add something are sent.** A 100% match with the translation the segment already has is left out, and a segment Trados records as an unedited 100% or context match is not searched at all.
* Matches at or above **Lowest TM match to send** in [AI Settings](/trados/settings/ai-settings/#lowest-tm-match-to-send) are sent, 70% by default, from the memories that are switched on in the project, and from [EverTM](/trados/evertm/) when it is one of them.
* **Not with Translation only**: there is no source to compare the match with, so the box is greyed out.
* The log says how many segments got a match and how long the search took. It takes about a hundredth of a second for each segment searched, so ten seconds or more for a thousand segments. Stop ends a run while it searches.
* **Preview prompt** shows the matches and the origin lines of the first request, and [Clipboard Mode](/trados/clipboard-mode/) copies them.

A prompt for this could read:

> Adapt each segment whose origin is a fuzzy match to its own source. Compare the segment's source with the source in memory, and change the translation only where the two differ. Leave every other segment unchanged.

Switch on **Track Changes** before you apply the changes: each segment then shows exactly what the AI changed in the match.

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

In a document merged from several files, where Studio numbers each file's segments from 1, every segment in the copied request also names its file – `[SEGMENT 0012, FILE 2]` – and the request lists which file is which. An answer is matched to its segment by file and number, so an answer that leaves the file out is listed as not answered rather than guessed. *(From v18/19.20.214. Before, Clipboard Mode was refused in a merged document: filter it to one file, or run Revise without Clipboard Mode.)*

## The saved report

Like a proofreading report, every run is saved as a Markdown file in your reports folder. Its name ends in *revision.md*, and it lists each proposed change with its reason, the translation and the revised translation, and the segments that were not answered.

## See also

* [Batch Operations](/trados/batch-operations/)
* [AI Proofreader](/trados/ai-proofreader/)
* [Reports](/trados/reports/)
* [Clipboard Mode](/trados/clipboard-mode/)
