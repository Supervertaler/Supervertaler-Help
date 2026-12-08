---
title: "Looking inside a Trados package"
description: "What Supervertaler Tulip shows of a Trados Studio package (.sdlppx, .sdlrpx): its exact languages, translation memories, termbases and files, without opening it in Trados."
---

A Trados Studio package arrives as one file, and what matters is inside it: is it for en-GB or en-US, does it come with a translation memory, is there a termbase? Tulip shows all of that on one screen, before you set anything up in Trados.

Tulip opens both kinds of package:

| File | What it is |
| --- | --- |
| Project package (`.sdlppx`) | What a client or agency sends you to work on |
| Return package (`.sdlrpx`) | What goes back when the work is done |

Trados Studio does not need to be installed. Tulip only reads a package and never changes it.

### Four ways to open a package

- Right-click it in Windows and choose **View in Tulip**. In Windows 11 this is under **Show more options** (or hold `Shift` while you right-click).
- Right-click it and choose **Open with > Tulip**.
- **File > Open** in Tulip (`Ctrl+O`).
- Drag the package onto Tulip's window.

The right-click entries are added by the installer – see [Installation](/tulip/installation/). A double-click on a package still opens it in Trados Studio, as before.

### What you see

From top to bottom, in the order the questions usually come:

**The languages**, in large text, each with its name and its exact code: *English (United Kingdom) – en-GB*, *Dutch (Netherlands) – nl-NL*. A package for several target languages lists them all, with their number. With more than eight, they are written one after the other in normal text, so that the rest of the overview still fits on the screen.

**The translation memories**, by file name. Beside each one:

| Column | What it tells you |
| --- | --- |
| The language pair | Which pair the memory is for, for example *en-GB → nl-NL*. Empty when the package does not tie it to one pair |
| *In the package* | The memory's file is in the package. Double-click it to look inside |
| *In the package (the project's own memory)* | The same, for a project memory: one made for this project and filled as it is translated |
| *Not in the package: the project only refers to it* | The project uses this memory, but whoever made the package did not put the file in. Only its name is known, so there is nothing to open. This is usual for a return package |
| *Not a file: on a server, or machine translation* | A memory on a server, or a machine translation service. Only its kind and the server's name are shown |

When none of the memories is in the package, the heading says so: *Translation memories (1) – none of them is in the package*.

**The termbases**, by name, each marked *In the package* or *Not in the package*.

**The files**, with the folder each is in and what it is for: *To translate*, *Reference* or *To localise*. This list scrolls on its own, so the languages, memories and termbases stay in view however many files there are. Double-click a file to see its source and target text – see *Looking inside a file* below.

**The package's kind, the project's name and where the package is**, in grey at the bottom.

When a package has no translation memories or no termbases, the overview says so in words – *No translation memories*, *No termbases* – so an empty heading never leaves you guessing.

### Looking inside a translation memory

Double-click a memory that is in the package, or select it and press `Enter`. It opens in the grid, where you can read and filter it like any other Trados translation memory – see [Opening a translation memory](/tulip/opening/) and [Filtering](/tulip/filtering/). Like every Trados translation memory in Tulip, it is read-only.

The button above the grid, **← Back to the overview of** followed by the package's name, takes you back.

A memory that is not in the package, or that is on a server, cannot be opened: Tulip tells you why.

### Looking inside a file

Double-click a file to translate, or select it and press `Enter`. Its bilingual version – the source text in segments, with the translation beside it – opens in the grid, where you can read and filter it. See [Opening a translation memory](/tulip/opening/) for what is and is not shown. It is read-only.

The button above the grid, **← Back to the overview of** followed by the package's name, takes you back.

- In a package for several target languages, the file opens for the first target language that has it. The title says which.
- A reference file, such as a PDF, has no bilingual version, so there is nothing to show in the grid: Tulip says so. To get at the file itself, unpack the package.

### Unpacking a package to a folder

A package is a zip file under another name. To get at everything in it – the bilingual files, the memories, the termbases, the reference files – Tulip unpacks it into an ordinary folder, with all its folders and subfolders. There are three ways:

- **Unpack to a folder**, the button at the top right of the overview.
- **File > Unpack the package to a folder**.
- Right-click the package in Windows and choose **Unpack with Tulip**. In Windows 11 this is under **Show more options** (or hold `Shift` while you right-click). Tulip's window does not open for this.

The folder is made beside the package and gets the package's name. When a file or folder of that name is there already, the new one is called *Name (2)*, then *Name (3)*: nothing that exists is ever written over. When it is done, the folder opens in Explorer.

If the package cannot be unpacked – it is damaged, the disk is full, or the folder may not be written to – Tulip says so and leaves nothing half-unpacked behind.

A very large package takes a moment. From the right-click menu there is nothing to see until the folder opens.

### What happens to the package

Nothing: it is only read, also when you unpack it. For the overview, Tulip reads the package's list of contents and the project's own description inside it, and unpacks nothing. When you open a memory, that one memory is copied to the Windows temporary folder, read, and the copy is deleted straight away. A large memory therefore needs free disk space there for a moment.

Opening a package takes well under a second, also when it holds thousands of files or a very large memory.

### Packages that cannot be read in full

**A file that is not a package, or one that is damaged or cut off,** is not opened. Tulip says what is wrong with it.

**A package whose project description is damaged** opens as far as it can be read, with a warning at the top. What is listed is correct, but the list may be incomplete.

### Not added yet

- Opening a termbase from the overview.
- Choosing which target language a file is opened for.
- A preview of the original documents, such as a Word file.
- Word counts, and how far each file has been translated.
