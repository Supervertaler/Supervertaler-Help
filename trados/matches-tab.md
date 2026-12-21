---
title: "Matches tab"
---

The **Matches** tab puts [TermLens](/trados/termlens/), [EverTM Matches](/trados/evertm-matches/) and the segment's comments together in the [Supervertaler Assistant](/trados/ai-assistant/) pane, as its first tab. One pane then shows the terms, the TM matches and the comments for the segment you are in, instead of two or three panes that each need a place on your screen.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados-Assistant-Matches.png" alt="Trados Studio with the Supervertaler Assistant pane beside the editor, open on its Matches tab: TermLens at the top, EverTM Matches with one 100% match below it, and a thin Comments bar at the bottom"><figcaption>The Matches tab beside the editor: TermLens, EverTM Matches and, as a thin bar, Comments</figcaption></figure>

The other tabs have pages of their own, each with a picture: [Chat](/trados/ai-assistant/), [Batch Operations](/trados/batch-operations/), [Import/Export](/trados/import-export/), [Reports](/trados/reports/) and, if you switch it on, [SuperSearch](/trados/supersearch/).

It is on in a new installation (from version 217). If you had Supervertaler for Trados before that, it stays off until you switch it on: Trados Studio offers it to you once, at start-up, with a **Turn it on** button. With it off, TermLens and EverTM Matches are panes of their own, as before.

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

## Which tab opens

With the Matches tab switched on, the Supervertaler Assistant opens on the tab you used last. The first time, that is the Matches tab.

## When another tab is in front

While Chat or another tab is in front, EverTM Matches does not look your segments up – a lookup nobody sees would only slow the editor down. It catches up as soon as you return to the Matches tab. TermLens goes on matching terms in the background, because the Alt+digit keys, TermPicker, the TermLens popup and the AI all need them.

## Translation Results

If you use [Keep Translation Results behind Supervertaler's panes](/trados/evertm-matches/#translation-results-keeps-coming-to-the-front), Supervertaler keeps the Supervertaler Assistant pane in front of Translation Results while its Matches tab is selected. While you are on Chat or another tab, it leaves Translation Results alone.
