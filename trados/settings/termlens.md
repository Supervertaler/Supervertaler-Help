---
title: "Termlens"
---

Configure how TermLens loads and displays terminology in Trados Studio.

## Accessing TermLens settings

Click the **gear icon** in the TermLens panel, or open the plugin **Settings** dialogue and switch to the **TermLens** tab.

## Database path

The path to your Supervertaler termbase `.db` file. Click **Browse** to select a database, or **Create New** to start with an empty one.

:::note
**Auto-detect:** If Supervertaler Workbench is installed on the same machine, the plugin can automatically detect its default database location. Click **Auto-detect** to find and use it.
:::

## Termbase toggles

Each Supervertaler termbase in the database has three toggles. See [Termbase Management](/trados/termbase-management/) for full details.

*From v18/19.20.200* the list opens in alphabetical order, so a termbase you have just added appears in its place rather than at the bottom.

| Toggle | Purpose |
|--------|---------|
| **Read** | Load terms for matching –only termbases with Read enabled appear in TermLens |
| **Write** | Receive new terms added via the [quick-add shortcuts](/trados/termlens/adding-terms/) |
| **Project** | Mark as the project termbase (shown in pink, prioritised) |

### Confirm dialog for non-matching termbases

When you tick **Write** or **Project** on a termbase whose declared language pair does not match the active project (for example, ticking an EN→NL termbase as Write while you have a DE→FR project open), a confirmation dialog appears:

> *"&lt;termbase&gt;" is a EN → NL termbase, but the active project's source language is German. Setting it as a Write termbase means new terms added during this project will be written into a termbase whose language pair doesn't match.*
>
> *This is occasionally intentional (multilingual or global termbases, bootstrapping a new direction) – tick "Yes" to continue. The plugin will remember this choice for this termbase and won't ask again until you untick the box.*

Click **Yes** to keep the tick, or **No** to revert it.

The plugin remembers each "Yes" answer per termbase, so once you have explicitly confirmed a non-matching termbase you are not asked again on subsequent ticks. **Unticking the box clears that confirmation** – a future re-tick will re-ask. This is intentional: an untick is taken as a clear signal that you are reconsidering, so the next tick deserves a fresh look.

The header **tick-all** on the Write column also respects this guard – non-matching termbases that haven't been individually confirmed are skipped during a bulk tick, so a quick "tick everything" can't accidentally enable unrelated termbases for write.

The **Read** column is intentionally exempt from the dialog – there is no harm in *reading* a non-matching termbase (its terms simply won't match anything in your segments), only in writing into it.

:::note
**No project loaded.** If you open the Settings dialog without an active project (for example by clicking the gear from the QuickLauncher header), the plugin has no source language to compare against, so the confirmation is suppressed and ticks behave normally.
:::

## MultiTerm termbases

If your Trados project has MultiTerm termbases (`.sdltb` files) attached, they appear at the bottom of the termbase list with a **[MultiTerm]** label and a light green row background. The **Read** toggle controls visibility in TermLens; **Write** and **Project** are always disabled because MultiTerm termbases are read-only.

To add or remove MultiTerm termbases, use Trados Studio's **Project Settings > Language Pairs > Termbases**. See [MultiTerm Support](/trados/multiterm-support/) for full details.

## Auto-load on startup

When enabled, the plugin automatically loads the termbase database when Trados Studio opens. This means terms are available immediately when you start translating, without needing to open the settings first.

If disabled, the termbase loads the first time you open the TermLens settings or click the TermLens panel.

## Case-sensitive matching

By default, TermLens matches terms regardless of letter case – "polymer", "Polymer", and "POLYMER" all match the same term entry. Enable **"Enable case-sensitive matching globally"** to require exact case matching across all termbases.

You can also control case sensitivity per termbase using the **CS** checkbox in the termbase grid. When the CS checkbox is ticked for a termbase, that termbase always matches case-sensitively; when unticked, it matches case-insensitively.

:::note
**Tip:** The CS checkbox is useful when you have one termbase with abbreviations that must match exactly (e.g., "GC" should not match "gc") while other termbases should remain case-insensitive.
:::

## Adapt term capitalisation

**Adapt term capitalisation to the segment** (on by default) makes TermLens display and insert target terms with the capitalisation of the source occurrence in the segment rather than the capitalisation stored in the termbase:

* A term stored as "More preferably" shows and inserts as **"more preferably"** when the segment contains it lower-case mid-sentence
* A term stored lower-case is **capitalised** when the occurrence starts the sentence
* An **ALL-CAPS** occurrence (e.g. in a heading) upper-cases the whole inserted term

The adaptation applies everywhere a term is displayed or inserted: the TermLens chips, Alt+digit shortcuts, the TermLens popup and TermPicker.

:::note
The rules are deliberately conservative. Acronyms and mixed-case terms (MRI, pH, MultiTerm) are never altered, abbreviation matches keep their stored casing, and suffix-tolerant Korean/Japanese matches are left untouched. Untick the option to always show and insert terms exactly as stored.
:::

## Panel font size

Adjust the font size used in the TermLens display panel. Valid range: **7 pt** to **16 pt**.

Increase the font size if TermLens text is hard to read; decrease it to fit more terms on screen.

## Term shortcuts

Choose how Alt+digit shortcuts work when a segment has more than 9 matched terms:

* **Sequential** (default) – type the term number digit by digit. Alt+45 inserts term 45. Badges show clean sequential numbers (10, 11, 12, ...). There is a brief delay after each digit while the system waits for a possible next digit.
* **Repeated digit** – press the same digit key multiple times. Alt+55 inserts term 14 (the 5th term in the second tier). Badges show repeated digits (11, 22, 333, ...). No delay, but the badges are less intuitive.

Both modes behave identically when a segment has 9 or fewer matches – pressing Alt+N inserts immediately with no delay.

## Shortcut delay

Controls how long the system waits for the next digit in **Sequential** mode (in milliseconds). Default: **1100 ms**. Valid range: **300 ms** to **3000 ms**.

Increase the delay if you need more time between keystrokes. Decrease it if you find the pause too long when inserting single-digit terms in segments with 10+ matches. This setting has no effect in Repeated digit mode.

## TermLens popup key

*From v18/19.20.211.* Which key opens the floating [TermLens popup](/trados/termlens/termlens-popup/):

* **Alt+L** (default) – press Alt+L.
* **Ctrl tap** – press and release **Ctrl** on its own, as in memoQ and Supervertaler Workbench. Alt+L then does nothing.
* **Both** – either one.

:::caution
**Running a macro or text-expander tool? Choose Alt+L.** Tools such as AutoHotkey, PhraseExpress, Wispr Flow or other dictation and keyboard tools often use Ctrl shortcuts. When such a tool catches its shortcut, it can swallow the letter, and what is left looks to Studio like a Ctrl tap. Supervertaler filters out most of these (see below), but it cannot see everything another program does, so with such a tool running the popup could still open by itself now and then. Alt+L never does.
:::

A Ctrl press only counts as a tap when:

* it is short: Ctrl is held for 0.3 seconds at most;
* nothing else happens with it: no other key (Shift and Alt included), no mouse click or scroll wheel, and no mouse button held down. Ctrl+C, Ctrl+click and Ctrl+wheel are therefore never a tap;
* it comes from your keyboard: keys that a program types for you (a text expander, a macro, Supervertaler's own voice commands) are ignored, and so is a tap during or just after such typing;
* it is not right after typing or clicking: a Ctrl press within a quarter of a second of another key, or half a second of a click, is ignored;
* nothing follows it for 0.15 seconds, and Studio's editor window is still the one in front. That short wait is why the popup opens a moment after you let go of Ctrl, not at once.

The tap only works with Studio's editor in front: not in a dialog, and never while you are typing in another program. A second tap closes the popup again, as Alt+L does, and **Escape** closes it as always.

The **Alt+L** shortcut stays registered in Studio whichever option you choose. You can change it in **File → Options → Keyboard Shortcuts**.

See [Keyboard Shortcuts](/trados/keyboard-shortcuts/) for the full reference.

---

## See Also

- [Termbase Management](/trados/termbase-management/)
- [MultiTerm Support](/trados/multiterm-support/)
- [AI Settings](/trados/settings/ai-settings/)
- [TermLens overview](/trados/termlens/)
