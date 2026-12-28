---
title: "Matches tab"
---

The **Matches** tab puts [TermLens](/trados/termlens/), [EverTM Matches](/trados/evertm-matches/) and the segment's comments together in the [Supervertaler Assistant](/trados/ai-assistant/) pane, as its first tab. One pane then shows the terms, the TM matches and the comments for the segment you are in, instead of two or three panes that each need a place on your screen.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Matches.png" alt="Trados Studio with the Supervertaler Assistant pane beside the editor, open on its Matches tab: TermLens at the top, EverTM Matches with one 100% match below it, and a thin Comments bar at the bottom"><figcaption>The Matches tab beside the editor: TermLens, EverTM Matches and, as a thin bar, Comments</figcaption></figure>

The pane's other tabs are [shown further down](#the-other-tabs).

It is on in a new installation (from version 217). If you had Supervertaler for Trados before that, it stays off until you switch it on: Trados Studio offers it to you once, at start-up. The same notice offers [SuperSearch](/trados/supersearch/) and, from version 218, [SuperVoice](/trados/voice-commands/) as tabs if you do not have those yet, with a tick box for each, so you can take any of them without the others. If you answered the notice in version 217, version 218 asks only about SuperVoice. Click **Turn on** (or **Turn it on**, when only one is offered), then close and reopen Trados Studio: nothing changes until the restart. With it off, TermLens and EverTM Matches are panes of their own, as before.

## Switching it on or off

1. Open **Settings > General** and find **Supervertaler Assistant pane**.
2. Under **Show in the Supervertaler Assistant pane**, tick **TermLens and EverTM Matches, on a Matches tab**.
3. Restart Trados Studio.

This needs a Supervertaler licence (or the trial). Without one, TermLens and EverTM Matches stay in their own panes.

After the restart, the old **TermLens** and **EverTM Matches** panes show one line saying where their contents went. You can close both: **View > TermLens** and **View > EverTM Matches** bring them back. To have TermLens and EverTM Matches in their own panes again, untick the setting and restart Trados Studio. Your layout of the Matches tab is kept, in case you switch it on again.

## What is on the tab

Three boxes, one above the other:

* **TermLens** – the same TermLens, with its header, its buttons and its settings. See [TermLens](/trados/termlens/).
* **EverTM Matches** – the same list of matches, with **Options** and the details under the list. See [EverTM Matches](/trados/evertm-matches/).
* **Comments** – the segment's comments, as cards you can edit and delete, with **+ Add comment** at the end. These are the [comment cards](/trados/termlens/#segment-comments) that TermLens otherwise shows below its terms; here they have a box of their own and wrap to the box's width. On a segment without comments the box shrinks to a thin bar that says **Comments – none on this segment**, and opens again, at the height you last gave it, on the next segment that has one.

Everything works as it does in the separate panes: **Alt+1** to **Alt+9** insert a term, **Alt+Shift+1** to **9** insert a match, the [TermLens popup](/trados/termlens/termlens-popup/) and [TermPicker](/trados/termlens/termpicker/) show the same terms, and the AI is sent the same terms.

## Arranging the boxes

* **Resize:** drag the grey line between two boxes. The boxes keep their proportions when the pane gets taller or shorter.
* **Reorder:** click the small arrow (**▾**) at the right of a box's title bar, or right-click the title bar, and choose **Move up** or **Move down**. A box takes its height along. TermLens has no separate title bar: its own header, with the bold **TermLens**, is the bar, and the arrow is at its right-hand end, after the settings and help buttons.

The order and the heights are remembered, also after a restart.

## The other tabs

Each tab has a page of its own with the details.

### Chat

Ask the AI about your translation. It knows the segment you are in, your terms and your TM matches. See [Chat](/trados/ai-assistant/).

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Chat.png" alt="The Chat tab of the Supervertaler Assistant: the question Is the current segment well translated? and an answer that goes through terminology, phrasing and style"><figcaption>The Chat tab, answering a question about the current segment</figcaption></figure>

### Batch Operations

Translate, proofread or revise many segments in one go. See [Batch Operations](/trados/batch-operations/).

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Batch-Operations.png" alt="The Batch Operations tab in Translate mode, with tick boxes for what the AI is sent, the scope, the prompt, the provider and the Translate button"><figcaption>The Batch Operations tab in Translate mode</figcaption></figure>

### Import/Export

Export the project to a file for review or for work elsewhere, and bring the changes back in. See [Import/Export](/trados/import-export/).

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Import-Export.png" alt="The Import/Export tab: the format list, tick boxes for tags, locked segments and comments, the statuses to include, the Export and Re-import buttons and the Recent exports list"><figcaption>The Import/Export tab</figcaption></figure>

### Reports

See what each AI request sent, what came back, and what it cost. See [Reports](/trados/reports/).

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Reports.png" alt="The Reports tab: the AI cost of this session and today at the top, and below it four chat requests to three different models, each with its model, tokens, cost and time, and links to the prompt and the response"><figcaption>The Reports tab with four chat requests</figcaption></figure>

### SuperSearch

Search your files, TMs, termbases and web resources at once. This tab is there in a new installation, or if you switch on **SuperSearch, as a tab** in the same setting. See [SuperSearch](/trados/supersearch/).

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-SuperSearch.png" alt="SuperSearch as a tab of the Supervertaler Assistant: a search for the Dutch word toestel, with results from the project file and the translation memory listed below, the word highlighted in yellow, and the full text of the selected result at the bottom"><figcaption>SuperSearch as a tab of the Supervertaler Assistant</figcaption></figure>

### SuperVoice

The microphone button, the voice settings and the list of what SuperVoice heard. This tab is there in a new installation (from version 218), or if you switch on **SuperVoice, as a tab** in the same setting. See [SuperVoice](/trados/voice-commands/).

## Which tab opens

With the Matches tab switched on, the Supervertaler Assistant opens on the tab you used last. The first time, that is the Matches tab.

## When another tab is in front

While Chat or another tab is in front, EverTM Matches does not look your segments up – a lookup nobody sees would only slow the editor down. It catches up as soon as you return to the Matches tab. TermLens goes on matching terms in the background, because the Alt+digit keys, TermPicker, the TermLens popup and the AI all need them.

## Translation Results

If you use [Keep Translation Results behind Supervertaler's panes](/trados/evertm-matches/#translation-results-keeps-coming-to-the-front), Supervertaler keeps the Supervertaler Assistant pane in front of Translation Results while its Matches tab is selected. While you are on Chat or another tab, it leaves Translation Results alone.
