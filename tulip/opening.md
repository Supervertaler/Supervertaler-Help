---
title: "Opening a translation memory"
description: "Which files Supervertaler Tulip opens, what the window shows, and what happens with very large, damaged or locked files."
---

Tulip opens two kinds of translation memory:

| File | What you can do |
| --- | --- |
| TMX (`.tmx`) | Look, filter, edit and save |
| Trados Studio translation memory (`.sdltm`) | Look and filter. It is opened read-only and is never changed |

Trados Studio does not need to be installed to open a `.sdltm` file.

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
