---
title: "Filtering"
description: "Finding units in Supervertaler Tulip by text, user and date: the three filter boxes, the lists and date boxes above them, and the keywords you can type."
---

A filter shows only the units you are looking for. Tulip filters as you type or choose, over the whole file, and works the same for a translation memory and a bilingual file.

### Text

There are three filter boxes, right above the rows:

| Box | Shows the units |
| --- | --- |
| The box above the **source** column | with the typed text in the source |
| The box above the **target** column | with the typed text in the target |
| **Anywhere**, the small box at the right | with the typed text in the source or in the target |

While a box is empty it says in grey what it filters, in the file's own languages: for example **Filter the Dutch** and **Filter the English**.

Click in a box and type, or press `Ctrl+F` to go to the source box; `Tab` moves on to the next box. Capitals do not matter.

Fill in more than one box and a unit must match all of them. With `klep` in the source box and `valve` in the target box, Tulip shows the units that have *klep* in the Dutch and *valve* in the English.
What the filter found is marked in yellow in the rows, so you can see at a glance where in a long segment the text is.

Tick **Regular expression** to have the text in all three boxes read as a regular expression: `valve[s]?\b`, `^The `, `\d+ mm`.

### Text that looks the same is found

The same text can be stored in a file in more than one way, and on screen you cannot tell the difference. Tulip finds it however it was stored:

| You type | Tulip also finds |
| --- | --- |
| `café` | the same word with the accent stored as a separate character after the e |
| `5 mm`, with an ordinary space | the same with a non-breaking space or a narrow non-breaking space |
| `filter` | the word written with the ligature ﬁ, or in full-width letters (ｆｉｌｔｅｒ) |
| `m2` | `m²` – and the other way round |
| `...` | the single character … – and the other way round |

The yellow marks cover the text as it is in the file. Tulip only compares this way: what is shown, edited and saved stays exactly as it is in the file.

To look for one of these characters on purpose – only the units with a non-breaking space, or only `m²` and not `m2` – tick **Regular expression**. A regular expression is compared exactly, character for character. Paste the character into a filter box, or write it by its number: `\u00A0` is a non-breaking space, `\u202F` a narrow one.

### The row above the boxes

The lists and date boxes above the filter boxes narrow the result down without typing:

| Choice | Shows the units |
| --- | --- |
| **Changed by** | last changed by the user you select |
| **Created by** | created by the user you select |
| **Any status** | with the status you select. Only there for a Trados or Phrase bilingual file |
| **Changed from** and **to** | last changed in that period, both days included. Tick the box in front of a date to use it; a date that is not ticked is greyed and does not count |

The two lists of users are filled from the file itself, and each name has its number of units behind it. They are ready a moment after the file has finished loading; until then they show only **Anyone**. A list holds at most the 300 users with the most units – any other user can still be found with the `by:` keyword below.

The list of statuses works the same way: every status that occurs in the file, with its number of segments, so it also tells you how far along the file is. What the statuses mean is in [The Status column](/tulip/opening/#the-status-column).

**Clear** empties the three filter boxes and sets the lists and dates back, so all units are shown again.

### Back to a unit among its neighbours

When the filter goes, Tulip stays on the unit you were on. So to see a unit in its context: filter until you have found it, click it, and click **Clear**. All units are shown again, with that one still selected and a few of the units before it above it. The same happens when you empty the boxes by hand.

This is only so when the filter goes altogether. While you type or choose, Tulip shows the result from the top.

### Keywords

The same, and a little more, can be typed in the **Anywhere** box as keywords. The **?** at the right of the row lists them. Keywords are read only in the Anywhere box: in the source and target boxes everything you type is text.

| Typed | Shows the units |
| --- | --- |
| `by:USER1` | last changed by that user. Part of the name is enough and capitals do not matter |
| `createdby:USER1` | created by that user |
| `changed:2025-06` | changed in that month. Also a year (`2025`) or a day (`2025-06-01`) |
| `changed>2025-06-01` | changed after that day. Also `<`, `>=` and `<=` |
| `created:2024` | the same, for the date of creation |
| `source:klep` | with that text in the source only – the same as typing it in the source box |
| `target:valve` | with that text in the target only – the same as typing it in the target box |
| `status:draft` | in a bilingual file: with a status that begins with that, or with that in the second line of the Status column (`status:tm`, `status:mt`, `status:locked`) |

Keywords can be combined with each other and with ordinary text, and a unit must pass all of them:

```
by:USER1 changed>2025 valve
```

The keywords are `source:` and `target:` for every file, whatever its languages are.

Put quotation marks round a value with a space in it: `by:"Jan Jansen"`, `status:"not translated"`.

Dates are always written year first: `2025`, `2025-06` or `2025-06-01`.

### Good to know

- **Ordinary text is compared loosely, a regular expression exactly.** See *Text that looks the same is found* above. This goes for `source:` and `target:` too.
- **Lists, boxes and keywords add up.** A unit is shown when it passes what is chosen in the row and what is typed in each of the boxes.
- **A list is exact, a keyword is not.** A user selected from a list is that exact name. `by:jan` finds every user with *jan* in the name.
- **`status:` looks at the beginning of the status.** `status:translated` shows the segments that are *Translated*, not the ones that are *Not translated*; for those, type `status:not`. In a translation memory, which has no statuses, `status:` finds nothing.
- **Other colons are ordinary text.** Only the keywords in the table are keywords: `http://example.com` or `note:` is looked for as text.
- **A keyword Tulip cannot use changes nothing.** If you type `changed:banana`, the rows stay as they were and the status bar says what is wrong.
- **A unit without a date never matches a date filter.** Some translation memories hold units with no change date. They are shown again when the date filter is off.
