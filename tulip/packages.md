---
title: "Looking inside a Trados package"
description: "What Supervertaler Tulip shows of a Trados Studio package (.sdlppx, .sdlrpx): its exact languages, translation memories, termbases and files, and the documents themselves, without opening it in Trados."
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

At the top: the project's name, what kind of package it is (*Project package* or *Return package*) and where the package is, with **Unpack to a folder** and **Help** at the right. Under that, four boxes, always the same four in the same order, in the order the questions usually come. Each box has its title, how many things are in it, and a hint such as *Double-click one to look inside*. A box with nothing in it stays and says so, for example *There are no termbases in this package.*

![The overview of an invented Trados package: the project's name and path at the top, then four outlined boxes for the languages, the translation memories, the termbases and the files](/.gitbook/assets/Tulip-package-overview.png)

**The languages**, in large text, each with its name and its exact code: *English (United Kingdom) – en-GB*, *Dutch (Netherlands) – nl-NL*. A package for several target languages lists them all, with their number. With more than eight, they are written one after the other in normal text, so that the rest of the overview still fits on the screen.

**The translation memories**, by file name. Beside each one:

| Column | What it tells you |
| --- | --- |
| The language pair | Which pair the memory is for, for example *en-GB → nl-NL*. Empty when the package does not tie it to one pair |
| *In the package* | The memory's file is in the package. Double-click it to look inside |
| *In the package (the project's own memory)* | The same, for a project memory: one made for this project and filled as it is translated |
| *Not in the package: the project only refers to it* | The project uses this memory, but whoever made the package did not put the file in. Only its name is known, so there is nothing to open. This is usual for a return package |
| *Not a file: on a server, or machine translation* | A memory on a server, or a machine translation service. Only its kind and the server's name are shown |

A dot in front of the words means the memory is in the package; a ring means it is not. When none of the memories is in the package, the box says so: *None of them is in the package*.

**The termbases**, by name, each marked *In the package* or *Not in the package*, again with a dot or a ring.

**The files**, with the folder each is in and what it is for: *To translate*, *Reference* or *To localise*. A long list of memories or termbases scrolls within its box, and the list of files keeps room for at least a few rows. In a window too small for it all, the overview scrolls as a whole. Double-click a file to see its source and target text, or the document itself – see *Looking inside a file* below.

**A−** and **A+** at the right of the menu bar (or `Ctrl` with `+` or `-`) make the overview's text larger or smaller, together with the rows of the grid.

### Looking inside a translation memory

Double-click a memory that is in the package, or select it and press `Enter`. It opens in the grid, where you can read and filter it like any other Trados translation memory – see [Opening a translation memory](/tulip/opening/) and [Filtering](/tulip/filtering/). Like every Trados translation memory in Tulip, it is read-only.

The button above the grid, **← Back to the overview of** followed by the package's name, takes you back.

A memory that is not in the package, or that is on a server, cannot be opened: Tulip tells you why.

### Looking inside a file

Double-click a file to translate, or select it and press `Enter`. Its bilingual version – the source text in segments, with the translation beside it – opens in the grid, where you can read and filter it. See [Opening a translation memory](/tulip/opening/) for what is and is not shown. It is read-only.

The button above the grid, **← Back to the overview of** followed by the package's name, takes you back.

- In a package for several target languages, the file opens for the first target language that has it. The title says which.
- A reference file, such as a PDF, has no bilingual version, so there is nothing to show in the grid. Tulip shows the document instead where it can (see below), and otherwise says so. To get at the file itself, unpack the package.

### Seeing the document itself

Instead of the source and target text, a double-click on a file can show the original document, as it looks: the Word file the client sent, with its layout, tables and pictures. Choose which in the **View** menu:

| In the View menu | A double-click on a file shows |
| --- | --- |
| **Package files open as source and target** | its source and target text, segment by segment, in the grid. This is how Tulip starts |
| **Package files open as a document preview** | the document itself |

Tulip remembers the choice. Whichever you chose, a button beside **← Back to the overview** switches to the other: **Show the document** or **Show source and target**.

The document is shown by the preview that Windows itself has for its kind of file, the same one as in the preview pane of Windows Explorer:

- Word files (`.docx`, `.doc`, `.rtf`) are shown by Word's own preview, so Microsoft Word must be installed.
- PDFs and other kinds of file can be shown wherever Windows has a preview for them. So reference files can now be looked at too.
- Where a document cannot be shown – it is not in the package, or Windows has no preview for its kind – the file opens as source and target instead, and the button's tooltip says why. A reference file, which has no source and target, gets a message.

Tulip shows the original, from the source language's folder of the package (for example `en-GB`). It does not show the translation as a document: a project package does not contain one.

A very long document can take a few seconds to appear.

### Unpacking a package to a folder

A package is a zip file under another name. To get at everything in it – the bilingual files, the memories, the termbases, the reference files – Tulip unpacks it into an ordinary folder, with all its folders and subfolders. There are three ways:

- **Unpack to a folder**, the button at the top right of the overview.
- **File > Unpack the package to a folder**.
- Right-click the package in Windows and choose **Unpack with Tulip**. In Windows 11 this is under **Show more options** (or hold `Shift` while you right-click). Tulip's window does not open for this.

The folder is made beside the package and gets the package's name. When a file or folder of that name is there already, the new one is called *Name (2)*, then *Name (3)*: nothing that exists is ever written over. When it is done, the folder opens in Explorer.

If the package cannot be unpacked – it is damaged, the disk is full, or the folder may not be written to – Tulip says so and leaves nothing half-unpacked behind.

A very large package takes a moment. From the right-click menu there is nothing to see until the folder opens.

### What happens to the package

Nothing: it is only read, also when you unpack it. For the overview, Tulip reads the package's list of contents and the project's own description inside it, and unpacks nothing. When you open a memory, that one memory is copied to the Windows temporary folder, read, and the copy is deleted straight away. A document you look at is copied there in the same way, and the copy is deleted when you leave it. A large memory therefore needs free disk space there for a moment.

Opening a package takes well under a second, also when it holds thousands of files or a very large memory.

### Packages that cannot be read in full

**A file that is not a package, or one that is damaged or cut off,** is not opened. Tulip says what is wrong with it.

**A package whose project description is damaged** opens as far as it can be read, with a warning at the top. What is listed is correct, but the list may be incomplete.

### Not added yet

- Opening a termbase from the overview.
- Choosing which target language a file is opened for.
- Searching inside a document shown as a preview.
- Word counts, and how far each file has been translated.
