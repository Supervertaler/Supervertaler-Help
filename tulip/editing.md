---
title: "Editing and saving"
description: "Correcting segments of a TMX file in Supervertaler Tulip, and what a save changes in the file and what it leaves alone."
---

A TMX can be corrected in the grid itself. A Trados translation memory (`.sdltm`) cannot be edited yet: Tulip opens it read-only.

### Editing a segment

1. Double-click a source or target cell. Or select the row and press `Enter` or `F2`.
2. Type your change.
3. Press `Enter` to keep it.

| Key | What it does |
| --- | --- |
| `Enter` | Keeps the change |
| `Esc` | Gives the change up |
| `Shift+Enter` | Makes a line break in the segment |
| `Tab` | Keeps the change and moves to the other column |
| `Ctrl+Z` | Takes back the last change. Press again for the one before, as often as you like |

A filter stays on while you edit, so you can filter on a wrong term and correct the units one by one.

### Tags

Formatting tags are shown as markers such as `‹bpt1›`. While editing you can move a marker or type round it. Deleting a marker removes that tag from the segment; the other tags keep their original content.

### Saving

**File > Save** (`Ctrl+S`) writes your changes into the file. **File > Save as** writes them to a new file and leaves the original alone.

A save changes as little as possible:

- **Only the segments you edited are changed.** Everything else in the file – the header, properties, notes and other languages – is copied as it is.
- **An edited unit gets a new change date.** Its *changed by* user stays as it was.
- **The previous version is kept.** The file that a save replaces stays beside it with `.bak` added to its name, so you can go back.

Closing Tulip or opening another file while there are unsaved changes asks first.

### If something goes wrong

**A save that fails leaves your file as it was.** Tulip writes the new version under a temporary name and puts it in the file's place only when it is complete.

**Tulip refuses to save over a file that has changed.** If another program has changed the file since Tulip opened it, saving would throw those changes away. Use **Save as** to keep your edits in a new file.

**A damaged TMX cannot be edited.** It can be opened and looked at – see [Opening a translation memory](/tulip/opening/).

### Not added yet

- Redo.
- Adding and deleting units.
- Find and replace.
