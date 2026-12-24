---
title: "Keyboard Shortcuts"
---

All keyboard shortcuts available in Supervertaler for Trados, with Mac equivalents for users running Trados in Parallels.

:::note
**Mac users (Parallels):** Ctrl = Control, Alt = Option on Mac keyboards. Check **Parallels → Preferences → Shortcuts** if your modifier key mapping differs.
:::

## First-time setup: free up Trados shortcuts

Trados Studio ships with its own default bindings on several of the key combinations Supervertaler uses – and the Trados binding wins. If a Supervertaler shortcut does nothing, this is almost always why. Go to **File → Options → Keyboard Shortcuts**, search for the Trados action named below, and delete (or reassign) its binding:

| Shortcut | Trados default action (delete its binding) | Supervertaler action that needs it |
|---|---|---|
| `Ctrl+Alt+T` | Insert TM Symbol (™) | Add term entry (full editor) |
| `Ctrl+Alt+N` | New Cloud Project | Quick-add non-translatable term |
| `Ctrl+Alt+G` | Open GroupShare Project | Auto-tag active segment (AutoTagger) |
| `Ctrl+Shift+Down` | Select Next Row Content | Quick-add term to write termbases |
| `Ctrl+Shift+Up` | Select Previous Row Content | Quick-add term to project termbase |
| `Alt+Q` | Tell me what you want to do | Open QuickLauncher |
| `Alt+T` | Toggle between Source and Target in Translation Results View | Translate active segment |

:::note
The same applies to any other Supervertaler shortcut that appears dead: search **File → Options → Keyboard Shortcuts** for that key combination and clear the Trados binding. You only need to do this once per Trados installation – but repeat it after reinstalling or resetting Trados Studio.
:::

:::note
**Also running Supervertaler Workbench?** The two products share several shortcuts deliberately – `Ctrl+Alt+T`, `Alt+1`…`Alt+9` do the same job in each – and that is safe, because whichever window you are working in responds. The exception is Workbench's handful of **global** hotkeys, which fire whatever application is in front, Trados included. None of them clash with the shortcuts below; see [Workbench global hotkeys](/workbench/settings/shortcuts/) if you rebind one.
:::

## Terminology

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Ctrl+Shift+Down` | `Control+Shift+Down` | Quick-add term to write termbases (`Alt+Down` until v18/19.20.217) |
| `Ctrl+Shift+Up` | `Control+Shift+Up` | Quick-add term to project termbase (`Alt+Up` until v18/19.20.217) |
| `Ctrl+Alt+T` | `Control+Option+T` | Add term entry (opens full editor with definition, domain, notes, URL, client, project, and synonyms) |
| `Ctrl+Alt+A` | `Control+Option+A` | [Add term with abbreviation](/trados/termlens/adding-terms/) – the AI fills in the term pair and both abbreviations from the segment, for you to confirm (from v18/19.20.157) |
| `Ctrl+Alt+N` | `Control+Option+N` | Quick-add non-translatable term |
| `Alt+L` | `Option+L` | Toggle the floating **TermLens popup** (open / close). *From v18/19.20.211* a Ctrl tap can do this too: see [TermLens popup key](/trados/settings/termlens/#termlens-popup-key) |
| `Alt+P` | `Option+P` | Open **TermPicker** (list-based) – or focus the TermPicker pane when it is docked |
| `Alt+1` ... `Alt+9` | `Option+1` ... `Option+9` | Insert term 1–9 by badge number |

:::note
**Quick-add moved from `Alt+Down` / `Alt+Up` to `Ctrl+Shift+Down` / `Ctrl+Shift+Up` in v18/19.20.217.** When you select the source and target terms with `Ctrl` and the arrow keys, your fingers are already on `Ctrl` and the arrows, so adding the term is one small step further; and some keyboards make `Alt` hard to find without looking.

Trados Studio uses the same two keys for **Select Next Row Content** and **Select Previous Row Content**, and the Trados binding wins. Its Options page does not show the clash in red, because the two actions are in different groups. So the first time each Trados Studio version starts with 217 on a computer, Supervertaler checks once. Shortcuts belong to one Trados Studio version on one computer, so Studio 2024 and Studio 2026, or a second computer sharing your Supervertaler data folder, each get their own check:

- If quick-add is on the new keys and Trados still holds them, a notice offers **Free the keys**. Click it and Supervertaler removes those two Trados shortcuts, nothing else. If Trados refuses part of the change, Supervertaler puts back what it had changed and tells you what quick-add is on.
- If you are still on `Alt+Down` and `Alt+Up`, a notice suggests the new keys. **Switch to the new keys** moves both quick-add shortcuts and frees the two Trados ones; **Keep my keys** leaves everything as it is.

The two Trados actions only extend a text selection into the next or previous row; `Alt+Shift+Down` and `Alt+Shift+Up` still select whole rows. To do any of this yourself, or to undo it, use **File → Options → Keyboard Shortcuts**.

Who gets the new keys: everyone who never changed the quick-add shortcuts, existing users included, because Trados Studio stores only the shortcuts you have changed. If you set them yourself, yours stay. To go back to `Alt+Down` and `Alt+Up`, assign them in **File → Options → Keyboard Shortcuts** and clear Trados's **Focus Next Row** and **Focus Previous Row**, which use those keys by default. The voice commands *add term* and *add project term* follow whatever keys you use.
:::

## AI Translation

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Alt+Q` | `Option+Q` | Open QuickLauncher prompt menu |
| `Alt+T` | `Option+T` | Translate the active segment (uses Batch Translate settings, incl. document + SuperMemory context from v18/19.20.149) |
| `Ctrl+Alt+F` | `Control+Option+F` | [FuzzyFixer](/trados/fuzzyfixer/): repair the best fuzzy match for the active segment with AI (from v18/19.20.208) |
| `Ctrl+Alt+P` | `Control+Option+P` | [Proofread active segment](/trados/ai-proofreader/#proofreading-one-segment-from-v181920209): have the AI check the segment you are in (from v18/19.20.209) |
| `Alt+Q`, then `T`, `F` or `P` | `Option+Q`, then `T`, `F` or `P` | With the QuickLauncher menu open: Translate active segment, FuzzyFixer, Proofread active segment (from v18/19.20.209) |

:::note
**QuickLauncher moved from `Ctrl+Q` to `Alt+Q` in v18/19.20.184.** `Ctrl+Q` is a Trados factory default ("View Internally Source") and Trados wins, so QuickLauncher did nothing on a fresh install until you went into Options and cleared that binding – with no error to tell you why. `Alt+Q` fits the `Alt`+letter family the other shortcuts use – but Trados also puts **Tell me what you want to do** on it (confirmed in Studio 2024), so it is in the table above: clear that binding once and QuickLauncher works. Tell Me is the search box at the top right of the ribbon and stays clickable without its shortcut. If you had already cleared the Trados binding to make `Ctrl+Q` work, that key will now do nothing for QuickLauncher – use `Alt+Q`, or reassign it in **File → Options → Keyboard Shortcuts**.

**Why `Alt+T` and not `Ctrl+T`?** `Ctrl+T` is a Trados factory default ("Apply Translation Result"). Binding *both* to one key made a single press fire both commands, which raced on the same segment and could freeze Studio – so the default moved to `Alt+T` (in plugin v18/19.20.119). `Alt+T` turned out to have a Trados default too, in both Studio 2024 and 2026: **Toggle between Source and Target in Translation Results View**, which moves the cursor between the two sides of a match in the Translation Results window. Trados wins, so until that binding is cleared, `Alt+T` does nothing visible in the editor. It is in the table above: clear it once and `Alt+T` translates the segment. Right-click → **Translate active segment** works either way. If you upgraded from an earlier version and still have it on `Ctrl+T`, reassign it to `Alt+T` (or any free key) in **File → Options → Keyboard Shortcuts**; Studio keeps your existing binding across updates.
:::

## Voice Commands

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Ctrl+Alt+D` | `Control+Option+D` | Toggle [voice commands](/trados/voice-commands/) on/off (same as clicking the 🎤 button in the TermLens header) |

:::note
**Why `Ctrl+Alt+D` and not `Ctrl+Alt+V`?** It was `Ctrl+Alt+V` until v18/19.20.157. Supervertaler Workbench uses that combination for its own voice-command push-to-talk, and registers it as a **global** hotkey – one that fires whichever application is in front, Trados included. If you run both, a single press started two listeners; and because the Workbench one is a *hold* while this one is a *toggle*, releasing the key stopped only Workbench's and left this one running with nothing visible having switched it on. If you upgraded and still have it on `Ctrl+Alt+V`, reassign it in **File → Options → Keyboard Shortcuts** – Studio keeps your existing binding across updates.
:::

## QuickLauncher Shortcuts

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Ctrl+Alt+1` ... `Ctrl+Alt+9` | `Control+Option+1` ... `Control+Option+9` | Run QuickLauncher prompt assigned to slot 1–9 |
| `Ctrl+Alt+0` | `Control+Option+0` | Run QuickLauncher prompt assigned to slot 10 |

:::note
Assign prompts to slots in **Settings → Prompts**. Select a QuickLauncher prompt and choose a shortcut from the dropdown in the detail pane. If no slots are assigned, the shortcuts default to menu position order.
:::

## SuperMemory

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Ctrl+Alt+M` | `Control+Option+M` | Quick Add – add a term or correction to the active memory bank |
| `Ctrl+Alt+Shift+A` | `Control+Option+Shift+A` | [Add segments to SuperMemory](/trados/ai-assistant/super-memory/add-segments/) – copy the selected rows, source and translation, into a memory bank as reference translations |

## SuperSearch

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Alt+S` | `Option+S` | Open SuperSearch – searches for the selected source/target text across all project files |
| `Alt+W` | `Option+W` | Search the web for the selected term, in your project's language pair |

## EverTM Matches (from v18/19.20.210)

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Alt+Shift+1` … `Alt+Shift+9` | `Option+Shift+1` … `Option+Shift+9` | Insert [EverTM Matches](/trados/evertm-matches/) match 1 to 9 from the editor. Studio's own **1. Insert symbol** to **9. Insert symbol** take these keys first: remove their shortcuts once in **File > Options > Keyboard Shortcuts > Editor** |
| `1` … `9`, `Enter`, double-click | same | In the pane: insert that match, or the selected one |
| `F2` | `F2` | In the pane: **Edit in EverTM...** for the selected match |
| `Delete` | `Delete` | In the pane: **Remove from EverTM** for the selected match (with Undo) |

## AutoTagger

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `Ctrl+Alt+G` | `Control+Option+G` | Auto-tag the active segment – places the source segment's inline tags in the target |

## Navigation and Display

| Shortcut (Windows) | Shortcut (Mac) | Action |
|---------------------|----------------|--------|
| `F1` | `F1` | Context-sensitive help |
| `F2` | `F2` | Expand selection to word boundaries |

## Shortcuts for Terms 10+

When a segment has more than 9 matched terms, you can still insert terms by number using Alt+digit. TermLens offers two shortcut styles – choose the one you prefer in **Settings > TermLens > Term shortcuts**.

### Sequential (default)

Type the term number digit by digit. Each badge shows the plain term number (10, 11, 12, ...).

| Shortcut (Windows) | Shortcut (Mac) | Inserts |
|---------------------|----------------|---------|
| `Alt+10` | `Option+10` | Term 10 |
| `Alt+23` | `Option+23` | Term 23 |
| `Alt+45` | `Option+45` | Term 45 |

After the first digit, TermLens waits briefly for a possible second (or third) digit. If no further digit is pressed, the single-digit term is inserted.

### Repeated digit

Press the **same digit key** multiple times. Each badge shows the repeated digit (11, 222, 3333, ...).

| Presses | Windows | Mac | Badge | Terms |
|---------|---------|-----|-------|-------|
| 1x | `Alt+1` ... `Alt+9` | `Option+1` ... `Option+9` | **1** – **9** | 1–9 |
| 2x | `Alt+11` ... `Alt+99` | `Option+11` ... `Option+99` | **11** – **99** | 10–18 |
| 3x | `Alt+111` ... `Alt+999` | `Option+111` ... `Option+999` | **111** – **999** | 19–27 |
| 4x | `Alt+1111` ... `Alt+9999` | `Option+1111` ... `Option+9999` | **1111** – **9999** | 28–36 |
| 5x | `Alt+11111` ... `Alt+99999` | `Option+11111` ... `Option+99999` | **11111** – **99999** | 37–45 |

:::note
In both modes, when a segment has 9 or fewer matches, pressing Alt+N inserts immediately with no delay.
:::

:::note
Terms beyond 45 have no keyboard shortcut. Use the **TermLens popup** (`Alt+L`) or **TermPicker** (`Alt+P`) to insert them.
:::

---

## See Also

- [TermLens](/trados/termlens/)
- [Supervertaler](/trados/ai-assistant/)
- [SuperSearch](/trados/supersearch/)
- [AutoTagger](/trados/autotagger/)
- [Batch Translate](/trados/batch-translate/)
- [SuperMemory](/trados/ai-assistant/super-memory/)
