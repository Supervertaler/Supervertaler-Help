---
title: "Supervertaler Tulip"
description: "A small Windows program for looking around in translation memories: double-click a TMX file or a Trados translation memory and see it at once."
---

Supervertaler Tulip is a small Windows program with one job: double-click a translation memory and look around in it at once. It opens TMX files, Trados Studio translation memories (`.sdltm`), and the bilingual files of Trados Studio (`.sdlxliff`), Phrase (`.mxliff`) and memoQ (`.mqxlz`, `.mqxliff`), filters them on text, users and dates, and lets you correct a TMX in place.

![Tulip with a translation memory of 162,047 units open: English source and Dutch target side by side, a filter box above each column, and the lists and date boxes at the top](/.gitbook/assets/Supervertaler-Tulip.png)

It is a program of its own. It does not need Trados Studio, memoQ or any other Supervertaler product, and it does not use AI or the internet: your translation memories stay on your computer.

:::note
Tulip cannot be downloaded yet. It is being built and tested now, and these pages are written as it grows, so that they are ready when it is released.
:::

### What it does

**Opens at once, whatever the size.** The first rows are on screen straight away, and the rest of the file loads behind them while you scroll. A file of a million units loads in 5 to 20 seconds and uses about 80 MB of memory. See [Opening a translation memory](/tulip/opening/).

**Shows what is in a Trados package.** Right-click a package and see its exact languages, its translation memories, its termbases and its files on one screen, without opening it in Trados. Double-click a file to see its source and target text, or the document itself as it looks in Word. See [Looking inside a Trados package](/tulip/packages/).

**Filters without typing.** Lists and date boxes under the filter box narrow the rows down: text in the source, the target or both, who changed or created a unit, and when. The same can be typed as short keywords. See [Filtering](/tulip/filtering/).

**Edits a TMX in the grid.** Double-click a cell, type, press Enter. Saving changes only the segments you edited and leaves everything else in the file as it was. See [Editing and saving](/tulip/editing/).

**Careful with your files.** A Trados translation memory is opened read-only and is never changed. A save keeps the previous version beside the file, and Tulip refuses to save over a file that another program has changed in the meantime.

### What is not added yet

- Editing a Trados translation memory: for now these can be looked at and filtered, not changed.
- Adding and deleting units, find and replace, and sorting.
- Custom fields: the properties and notes of a TMX and the custom fields of a Trados translation memory are not shown yet.
- Termbases and glossaries.

### Where to start

- [Installation](/tulip/installation/) – the installer, and opening files with a double-click
- [Opening a translation memory](/tulip/opening/) – what Tulip opens and what you see
- [Looking inside a Trados package](/tulip/packages/) – languages, memories, termbases and files at a glance
- [Filtering](/tulip/filtering/) – the lists, the dates and the keywords
- [Editing and saving](/tulip/editing/) – correcting a TMX
