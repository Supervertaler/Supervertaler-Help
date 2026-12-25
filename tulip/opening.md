---
title: "Opening a translation memory"
description: "Which files Supervertaler Tulip opens, what the window shows, and what happens with very large, damaged or locked files."
---

Tulip opens two kinds of translation memory and three kinds of bilingual file:

| File | What you can do |
| --- | --- |
| TMX (`.tmx`) | Look, filter, edit and save |
| Trados Studio translation memory (`.sdltm`) | Look and filter. It is opened read-only and is never changed |
| Trados Studio bilingual file (`.sdlxliff`) | Look and filter. It is opened read-only and is never changed |
| Phrase bilingual file (`.mxliff`) | Look and filter. It is opened read-only and is never changed |
| memoQ bilingual file (`.mqxlz`, `.mqxliff`) | Look and filter. It is opened read-only and is never changed |

Trados Studio does not need to be installed to open a `.sdltm` or `.sdlxliff` file, and memoQ does not need to be installed to open a memoQ file.

### Trados bilingual files

A Trados Studio bilingual file (`.sdlxliff`) is one of the files of a project as Studio translates it: the source text cut into segments, with the translation beside it. Tulip shows one segment to a row, with the date and user where Studio recorded them, and it can be filtered like a translation memory.

- Tags are shown as small markers, as for a Trados translation memory.
- A paragraph that Studio did not cut into segments is shown as one row.
- Text deleted by a tracked change is left out, so a row reads as the text now stands.
- Comments are not marked.
- Each segment's status is shown in a column of its own – see *The Status column* below.

A bilingual file inside a Trados package can be opened straight from the package's overview – see [Looking inside a Trados package](/tulip/packages/).

### Phrase files

A Phrase file (`.mxliff`, from Phrase TMS, formerly Memsource) is shown one segment to a row, with the date and user of its creation and last change, and can be filtered like a translation memory. A file with several jobs joined shows them one after the other.

- Tags are shown the way Phrase's own editor writes them, such as `{1}` and `{b>bold<b}`, not as Tulip's small markers.
- The suggestions stored with a segment (matches from a memory or from machine translation) are not shown.
- Each segment's status is shown in a column of its own – see *The Status column* below.

### memoQ files

A memoQ bilingual file (`.mqxlz`, or the `.mqxliff` inside one) is shown one segment to a row, so a row's number is the segment's number in memoQ, with the date and user of the last change. memoQ does not record who created a segment. It can be filtered like a translation memory.

- Tags are shown as small markers, as for a Trados file.
- Text deleted by a tracked change is left out, so a row reads as the text now stands.
- Comments, the stored match and the older versions of a segment are not shown.
- Each segment's status is shown in a column of its own – see *The Status column* below.

Other kinds of XLIFF file (not from Trados, Phrase or memoQ) cannot be opened yet. Tulip says so if you try.

### The Status column

A bilingual file gets one more column than a translation memory: **Status**, between the target and the date. It says how far each segment is, and on a second line where its translation came from.

For a Trados file the status is in the words Studio's own editor uses:

| Status | Meaning |
| --- | --- |
| **Not translated** | nothing has been done with the segment yet |
| **Draft** | there is a translation, but it has not been confirmed |
| **Translated** | confirmed by the translator |
| **Translation rejected** / **Translation approved** | the reviewer's verdict |
| **Sign-off rejected** / **Signed off** | the verdict at sign-off |

For a Phrase file the status is **Confirmed** or **Not confirmed**.

For a memoQ file the status is in the words of memoQ's own editor: **Not started**, **Edited**, **Pre-translated**, **Machine translated**, **Confirmed**, **Reviewer 1 confirmed**, **Reviewer 2 confirmed** or **Rejected**.

The second line is there only when the file records something for the segment:

| Shown | Meaning |
| --- | --- |
| `TM 85%` | from a translation memory, with the match percentage |
| `94%`, `101%` | the match rate memoQ stored; `101%` is a context match (memoQ) |
| `CM` | a context match (Trados) |
| `PM` | a perfect match (Trados) |
| `MT` | machine translation |
| `AP` | auto-propagated from another segment (Trados, memoQ) |
| `NT` | non-translatable (Phrase) |
| `locked` | the segment is locked |

A paragraph that Studio did not cut into segments has no status.

To see how far along a file is, open the status list in the row at the top: it gives every status with its number of segments. Choosing one shows only those segments – see [Filtering](/tulip/filtering/).

### Trados packages

Tulip also opens Trados packages, and the translation memories inside them – see [Looking inside a Trados package](/tulip/packages/).

### Three ways to open a file

- Double-click it in Windows – see [Installation](/tulip/installation/) for setting that up.
- **File > Open** in Tulip (`Ctrl+O`).
- Drag the file onto Tulip's window.

### What you see

Each row is one translation unit, with the source on the left and the target on the right. The column headings name the two languages as the file gives them, for example *Dutch (Netherlands) (nl-NL) – source* and *English (United Kingdom) (en-GB) – target*. Rows are as tall as their text, so long segments are shown in full.

Formatting tags inside a segment are shown as small markers such as `‹bpt1›`, so you can see where they are without reading the code behind them.

Select a row and the panel at the side shows that unit's details: when it was created and last changed, by whom, and the length of the text in each language.

The status bar at the bottom shows how many units the file holds and, when a filter is on, how many of them are shown.

Tulip opens where you last closed its window: the same place, the same size, and filling the screen if it did then. The first time, or when the screen it was on is no longer connected, it opens in the middle of the screen you started it from.

### Larger or smaller text

The text in the rows can be made larger or smaller, from half the normal size to three times as large:

| To do this | Do this |
| --- | --- |
| Make the text larger or smaller | Hold `Ctrl` and turn the mouse wheel, or pinch with two fingers on a touchpad |
| Larger, one step | `Ctrl` with `+` or `=`, or click **A+** at the right of the menu bar |
| Smaller, one step | `Ctrl` with `-`, or click **A−** |
| Back to the normal size | `Ctrl+0` |

The same three commands are in the **View** menu. The rows and the column headings follow the size of the text; the filter, the details at the side and the rest of the window stay as they are.

Tulip remembers the size for the next time. While it is not the normal size, the status bar says so, for example *Text at 160%*.

### Large files

The first rows appear at once. The rest of the file loads behind them, and you can scroll and read in the meantime. A filter and the lists of users cover the whole file once loading has finished.

Measured on files of 1,000,000 units:

| | TMX (336 MB) | Trados translation memory (783 MB) |
| --- | --- | --- |
| First rows on screen | under 0.05 s | under 0.05 s |
| Whole file loaded | 5 to 8 s | 15 to 20 s |
| Filter on text | about 1 s | about 1 s |
| Filter on a user or a date | under 1 s | under 1 s |
| Memory used | about 80 MB | about 80 MB |

While a file is open, Tulip keeps a working copy of its contents in the Windows temporary folder, so a very large file needs free disk space there. The copy is deleted when you close the file.

### Files that cannot be read in full

**A damaged or cut-off TMX** opens as far as it can be read, with a message saying where it stops. You can look at it and filter it, but not edit it: saving would write a file that is missing its end.

**A Trados translation memory that Trados is writing to** cannot be read at that moment. Tulip says so and shows nothing. Try again when Trados has finished, or close the project that uses the memory.

**A TMX with several target languages** shows the first target of each unit. The other languages are not shown, but they are kept when you save.

### Not shown yet

- Properties and notes in a TMX.
- Custom fields, context information and usage counts in a Trados translation memory.
