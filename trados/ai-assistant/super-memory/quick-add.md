---
title: "Quick Add (Ctrl+Alt+M)"
description: "Capture a term decision without leaving the segment"
---

You have just worked out how a term should be translated for this client. Quick Add records that decision without breaking your rhythm: it appends one row to the active bank's `terminology.md` and puts you back in the segment.

## How to use

1. In the Trados editor, select the source text you want to capture. (Optional – the whole source segment is used if you select nothing.)
2. Press **Ctrl+Alt+M**, or right-click and choose **Add to SuperMemory**.
3. Fill in the dialogue:
   * **Source term** – pre-filled from your selection. The label names your project's source language.
   * **Target term** – pre-filled from the target selection if you made one.
   * **Notes** – why, or when it applies. This is the part that will matter in six months.
   * **Save as background reference instead** – saves what you typed as a note in the bank's `reference/` folder instead of a row in the table, for when the decision is not settled enough to be a row. It is never read into a prompt. See [Background references](#background-references).
   * **Also append to active translation prompt** – adds the same pair to the TERMINOLOGY table in your [active prompt](/trados/ai-assistant/super-memory/active-prompt/), so it takes effect on the very next Alt+T (Translate active segment). It starts unticked every time. With a prompt that ships with Supervertaler active, such as the Default Translation Prompt, it is greyed out: those are replaced on update, so choose your own prompt to add terms to it.
4. Click **Add**.

The row lands in whichever bank is selected in the toolbar dropdown. To capture into a different bank, switch first.

## What gets written

One row, appended to the table in `terminology.md`:

```markdown
| fiche | plug | client | Only in the electrical sense; elsewhere "sheet" |
```

Successive additions accumulate in the same table rather than scattering, so the bank stays something you can read start to finish.

The **Scope** column is filled in as `client`, which is the safe default – it means "true for this client". If a decision later turns out to hold for other clients too, move the row to the `_shared` bank so every client gets it. Move rather than copy, or the two drift apart.

:::note
If the bank's `terminology.md` has no table yet – which is the case for a bank converted from the old layout, where terminology arrives as prose – Quick Add creates one under a **Quick-added terms** heading at the end of the file. Your converted content is left alone.
:::

### In an approved bank

*From v18/19.20.212.* If the bank is [marked approved](/trados/ai-assistant/super-memory/#approved-banks-supervertaler-does-not-write-to-them), the row goes to the open project's own file in it, `projects\<project>.md`, with the scope `project`, and `terminology.md` is left alone. The line under the bank list shows where it will go. The file is made with its own table the first time. With no project open, or with *Save as background reference instead* ticked, nothing is written into an approved bank, and the dialogue says why.

## Background references

Tick **Save as background reference instead** and what you typed goes to the bank's `reference/` folder instead, as a plain Markdown note of its own (`quick-add-<source term>-<date and time>.md`). The hint under the tick box says the same: unticked, a row the AI reads straight away; ticked, a note kept for you but never read into a prompt.

Use it when the knowledge is not yet a decision: *"fiche can mean either sheet or plug depending on context – check with the client"*. A table row states a rule, and a rule you are not sure about is worse than a note that says you are not sure.

With the box ticked:

* **You do not need both terms.** A source term, a target term or a note is enough. For a row, both terms are required.
* **Nothing is added to the active prompt**, even with **Also append to active translation prompt** ticked.
* **An approved bank takes no note.** The line under the bank list says so, and the dialogue says why when you click **Add**; untick the box to add the term to the project's own file, or choose another bank.

Nothing reads `reference/` into a prompt. When you have settled the question, add the row yourself (Quick Add again, without the tick), or fold the note into `brief.md`, `terminology.md` or `style.md`.

## Review what you capture

Quick Add writes what you type, with no AI step in between. That is the point – but it also means a typo in the target term becomes a rule the AI follows.

Open `terminology.md` now and again (**📂 Open folder** in the toolbar) and read down the table. That is a two-minute job for a bank of a hundred rows, and it is the whole reason terminology is kept as a table rather than as a folder of files.

## Related

* [**SuperMemory**](/trados/ai-assistant/super-memory/) – how a bank is structured
* [**Add segments to SuperMemory**](/trados/ai-assistant/super-memory/add-segments/) – a range of reviewed segments at once
* [**Active Prompt**](/trados/ai-assistant/super-memory/active-prompt/) – the prompt Quick Add can also append to
* [**Keyboard Shortcuts**](/trados/keyboard-shortcuts/) – the full list
