---
title: "SuperVoice"
---

**SuperVoice** lets you translate in Trados Studio by voice, without touching the keyboard. You choose words by saying them or their number, dictate over them, pause, and confirm. It does three things, and they are one feature:

* **Commands** – "confirm", "next segment", "term three", "add term": drive Studio without touching the keyboard.
* **Selecting words** in the target or the source – by saying them, or by saying their **number** – so you can delete, replace, look up or add to a termbase whatever you just chose.
* **Handing the microphone to your dictation tool and back** – say "dictate", say your text, and pause. See [Dictating](#dictating).

What SuperVoice does *not* do is write your translation. That is what a dictation tool is for – [Wispr Flow](https://wisprflow.ai/), Dragon, Windows Voice Access – and SuperVoice is built to work alongside one: it selects, deletes, undoes, hands over, takes back, and gets out of the way.

**Two minutes of it in use:**

<div style="position:relative;width:100%;max-width:800px;aspect-ratio:16/9;margin:1rem 0"><iframe src="https://www.youtube.com/embed/bsNljeAqtrU" title="SuperVoice in use" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>

:::note[Commands are spoken in English]
Whatever languages your project is in, the commands themselves are English – "confirm", "select twelve", "source numbers" – and the recogniser is an English one. That is deliberate: one command language means one reliable command vocabulary, and the phrases are short and few. You can rename any command in SuperVoice settings, but the words you choose still have to be ones an English recogniser can hear. Command sets in other languages may follow if users ask for them.
:::

### Why a separate dictation tool

The two jobs need opposite things from a recogniser.

**Commands** need a closed vocabulary. SuperVoice's recogniser is given a short list of phrases and hears nothing else, which is what makes "confirm" fire instantly and reliably, and what stops your prose from triggering anything. It runs offline, on your machine – no audio ever leaves it.

**Prose** needs the opposite: an open vocabulary, punctuation, capitalisation, and – for most of us – a second language. That is a different kind of engine, and dictation tools already do it well.

So SuperVoice does not try to transcribe your translation. It stands on either side of the dictation: choosing what to replace before, cleaning up and confirming after.

### The SuperVoice tab or pane

SuperVoice is either a tab of the [Supervertaler Assistant](/trados/ai-assistant/) pane or a pane of its own. *(The tab: from v18/19.20.218)*

* **In a new installation** it is the last tab of the Supervertaler Assistant pane.
* **If you had the plugin before version 218**, it stays in its own pane, **View > SuperVoice**. Trados Studio offers you the tab once, at start-up; click **Turn it on** (or **Turn on**, when more tabs are offered), then close and reopen Trados Studio.

To change it later, tick or untick **SuperVoice, as a tab** under **Settings > General > Supervertaler Assistant pane** and restart Trados Studio. While it is a tab, **View > SuperVoice** shows a note saying where it went; you can close that pane. The tab needs a Supervertaler licence (or the trial); without one, SuperVoice stays in its own pane.

Either way it shows the same: the microphone button, its state, and a list of what has been heard – newest at the top, each utterance beside what happened to it.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados_SuperVoice-pane.jpg" alt="The SuperVoice pane: microphone, state, and a list of utterances with what happened to each – selections in green, refusals in amber, ordinary speech in grey"><figcaption>The SuperVoice pane: each row is one thing you said, and what happened to it.</figcaption></figure>

| Row colour | Meaning |
| ---------- | ------- |
| **Green** | A command ran, or words were selected |
| **Amber** | Understood but declined, with the reason – an ambiguous phrase, a word the model cannot hear |
| **Red** | A command that tried and failed |
| **Grey** | Ordinary speech that matched no command – not an error |

The microphone's state is also always visible in the TermLens header; SuperVoice itself holds the *history*, which you look at when something did not do what you expected. As a pane of its own, it opens on the right beside Translation Results; drag it anywhere and Studio remembers. Sized to a few rows it always shows the last thing that happened; make it taller to see more.

### Starting and stopping

Three ways to toggle SuperVoice:

* Click the **🎤 microphone button** in the SuperVoice tab or pane
* Click the **🎤 microphone button** in the TermLens panel header (next to the ↻ refresh button)
* Press **Ctrl+Alt+D** (also available in the editor right-click menu)

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados_Voice-commands-button.png" alt="The microphone button in the TermLens header, green while listening"><figcaption>The 🎤 button in the TermLens header – green while listening</figcaption></figure>

| Colour | Meaning |
| ------ | ------- |
| **Grey** | Off – click to start |
| **Orange** | Starting (or downloading the voice runtime on first use) |
| **Green** | Listening |

:::note
**First activation** downloads the offline voice engine and a small English model (~50 MB, one-time) – progress is shown in the status label. Every later activation is instant.
:::

If neither SuperVoice nor the TermLens panel is open, a small floating status strip appears instead (bottom-right). You can drag it anywhere – the position is remembered.

### Commands

:::tip[What can I say? (from v18/19.20.218)]
Say **"what can I say"** and one large window shows every command you have switched on, in two columns, in your own words where you renamed them. The cursor stays in the segment, so you can read a command and say it straight away: the window then closes by itself. "Escape", the Escape key or a click closes it too. The **?** button in SuperVoice opens the same window, also when SuperVoice is off.
:::

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados_SuperVoice-what-can-i-say.jpg" alt="The What can I say? window over the Trados Studio editor: voice commands in two columns, each phrase beside what it does"><figcaption>"What can I say?" – your voice commands at a glance</figcaption></figure>

Everything works out of the box – no configuration needed. Most commands also respond to an alias, so you can use whichever phrasing comes naturally:

| Say | Or | Action |
| --- | --- | ------ |
| "confirm" | "confirm segment" | Confirm segment and move to next unconfirmed |
| "next segment" | "go down" | Move to the next segment (without confirming) |
| "previous segment" | "go up" | Move to the previous segment |
| "go to the top" | "go to top" | Jump to the first segment (Ctrl+Home) |
| "go to the bottom" | "go to bottom" | Jump to the last segment (Ctrl+End) |
| "copy source" | "copy from source" | Copy source to target |
| "select all" | "select everything" | Select all the text in the active segment (Ctrl+A) |
| "press enter" | "hit enter" | Press Enter – the default button of an open dialog |
| "clear target" | | Clear the target segment |
| "split segment" | "split segments" | Split the segment at the cursor (Alt+Shift+T, Studio's **Split Segment**) *(from v18/19.20.204)* |
| "merge segments" | "merge segment" | Merge the segments you have selected (Ctrl+Alt+S, Studio's **Merge Segments**) *(from v18/19.20.204)* |
| "select …" | "choose …" | **Beta, off by default.** Select those words in the target – see [Selecting words](#selecting-words-by-saying-them) |
| "select source …" | "source select …" | **Beta, off by default.** Select those words in the **source** segment |
| "numbers" | "show numbers", "number words" | Number the words of the target, then say **"select 12"** or **"select 12 to 14"** – see [Select by number](#select-by-number) |
| "source numbers" | "number source words" | The same for the **source** segment |
| "delete that" | "delete", "delete this", "remove that" | Delete whatever is selected in the target. "Delete" on its own works *(from v18/19.20.218)*, but only when it is all you say |
| "undo that" | "scratch that", "undo" | Undo the last change (Ctrl+Z) |
| "dictate" | "start dictating" | Start your dictation tool. With Wispr Flow, just pause when you are done (**off by default** – see [Dictating](#dictating)) |
| "stop now" | "stop dictating" | End the dictation yourself, for other dictation tools (**off by default**) |
| "term one" … "term nine" | | Insert TermLens match 1–9 (with [capitalisation adaptation](/trados/termlens/#automatic-capitalisation)) |
| "match one" … "match nine" | | Apply Translation Results match 1–9 (Ctrl+1–9) |
| "term picker" | "pick term" | Open [TermPicker](/trados/termlens/termpicker/) |
| "term popup" | "show terms" | Open the [TermLens popup](/trados/termlens/termlens-popup/) |
| "add term" | "new term" | Quick-add the selection to your write termbases (Ctrl+Shift+Down) |
| "add project term" | "project term" | Quick-add the selection to the project termbase (Ctrl+Shift+Up) |
| "non-translatable" | "untranslatable" | Quick-add the selection to your write termbases as a [non-translatable term](/trados/termlens/adding-terms/#quick-add-non-translatable-ctrlaltn) (Ctrl+Alt+N) *(from v18/19.20.218)* |
| "translate" | "translate segment" | AI-translate the active segment |
| "repair match" | "fix match" | [FuzzyFixer](/trados/fuzzyfixer/): repair the best fuzzy TM match for the active segment with AI (Ctrl+Alt+F) *(from v18/19.20.208)* |
| "concordance" | "search memory" | Concordance search on the selection (F3) |
| "assistant" | "show assistant" | Bring the [Supervertaler Assistant](/trados/ai-assistant/) to the front; say it again to go back to the segment (Alt+A) *(from v18/19.20.218)* |
| "super search" | | [SuperSearch](/trados/supersearch/) the selection across the project's files (Alt+S). Say it naturally as "SuperSearch"; the voice model hears it as two words *(from v18/19.20.198)* |
| "web search" | "search the web" | Open the selection in your enabled SuperSearch web resources (Alt+W) *(from v18/19.20.198)* |
| "zoom in" | "bigger font" | Increase the editor font size (see setup below) |
| "zoom out" | "smaller font" | Decrease the editor font size (see setup below) |
| "escape" | "close window" | Close the focused popup or dialog (and the number popup) |
| "what can I say" | "show commands" | Show everything you can say, on one large window *(from v18/19.20.218)* |
| "stop listening" | "voice off" | Turn SuperVoice off |

#### One-time setup for "zoom in" / "zoom out"

Trados Studio's font-size actions ship **without a default keyboard shortcut**, so these two commands need a one-time binding:

1. Go to **File > Options > Keyboard Shortcuts > Editor**
2. Scroll down to the actions named simply **Increase** and **Decrease** (note: the Keyboard Shortcuts page has no search box – you have to scroll)
3. Set **Increase** to `Ctrl+Alt+PgUp` and **Decrease** to `Ctrl+Alt+PgDn`
4. Click **OK**

From then on, "zoom in" and "zoom out" control the editor font size hands-free. (Make sure **Adapt font sizes** is enabled under File > Options > Editor > Font Adaptation.)

#### "split segment" and "merge segments"

These two press Studio's own shortcuts for **Split Segment** (Alt+Shift+T) and **Merge Segments** (Ctrl+Alt+S), so they do exactly what those keys do. If you have given either action a different shortcut under **File > Options > Keyboard Shortcuts**, change the command's action to the same keys in SuperVoice settings.

### Selecting words by saying them

"select" is followed by the words you want, not by a fixed phrase: **"select the duty cycle"**, **"select sealing ring"**. While a segment is open, every word of its target is added to the recogniser's vocabulary, so it can hear the words that are actually in front of you. Then "delete that" deletes the selection, "undo that" puts it back, and "dictate" types over it.

:::caution[Selecting by saying the word is in beta]
Saying a word only works if the voice model knows the word – and in technical text, many of the words you most want are ones it does not know (on a real patent, about a third of the longer words). SuperVoice tells you when that is the case, and the fix is one step away: **[say the number](#select-by-number)**, which always works. Because of this, `select {phrase}` and `select source {phrase}` ship **switched off**; turn them on in SuperVoice settings when you want to try them.
:::

A few things worth knowing, because they explain what you will see:

* **Dropped words are tolerated.** Unstressed function words often do not survive recognition – "comprises at most" comes back as "comprises most". The selection widens to the segment's own text, so you still get *comprises at most*.
* **Whole words only.** Saying "select the" selects the standalone *the*, never the three letters inside *further*.
* **Say it again for the next one.** Where a phrase occurs more than once, the first is selected and the pane says **2 of 4 – say again for the next**. Repeating the same phrase steps to the next occurrence, and wraps round at the end. Naming more words works too.
* **"select" searches the target; "select source" searches the source.** Other segments and the termbase are never candidates.
* **When it cannot, it says why.** `"adsorbent" cannot be heard – not in the voice model's vocabulary`, or `"the" is inside another word – say more words`. A selection in a place you did not name would be worse than none, because "delete that" would act on it – so it never guesses.

:::note
"delete that" removes the space before the deleted words as well, where that is unambiguous, so deleting a word from the middle of a sentence does not leave a double space behind.
:::

#### Selecting in the source

`select source …` does the same thing in the **source** segment – useful for looking a term up, running a concordance, or adding a source/target pair to a termbase without touching the keyboard:

**"select source cockpitdisplay"** → **"select cockpit display"** → **"add term"**

It is **off by default**, because the source is usually in another language and needs a voice model for it. Tick **`select source {phrase}`** in SuperVoice settings; the first time you use it, the model for your project's source language downloads in the background (~40 MB, once) and the pane tells you when it is ready. Dutch is available today; other languages follow.

:::note
Source selection is **read-only**. "delete that" refuses a source selection, and so does starting dictation – deleting source text would damage the segment, its translation-memory match and the document's alignment. Everything genuinely useful on a source selection (lookup, concordance, add a term) reads rather than writes.
:::

**Long compounds.** In Dutch, German and other compounding languages, the word you want is often one the recogniser has never seen: these languages build words on demand, so no dictionary contains them all. SuperVoice offers the recogniser the *parts* of every long word in the segment and accepts any part as naming the whole, so **"select source bescherming"** selects `beschermingsperiode`. A word with no recognisable part at all still cannot be said – and that is what the numbers are for.

### Select by number

The words the voice model cannot hear are, in a technical text, most of the ones you want. For those you say a **number** instead of the word:

1. Say **"numbers"**. A small popup shows the target segment as it reads, each word followed by a small number – a hyphenated compound counts as one word – with the words the model cannot hear marked in yellow. **"source numbers"** does the same for the source.
2. Say **"select 12"** to select word 12, or **"select 12 to 14"** for the span from 12 to 14 – it keeps whatever lies between. The popup closes.
3. **"cancel"**, **"escape"**, the Escape key, or the × closes it without selecting.

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados_SuperVoice-select-by-number.jpg" alt="The number popup over the editor: the target segment as a sentence, each word followed by a small number"><figcaption>What "numbers" shows: the target segment, with a small number after every word. Say the number to select the word.</figcaption></figure>

The popup also opens **by itself** when a selection fails because the word is not in the model's vocabulary – the pane says *"…" cannot be heard*, and the numbers appear with that reason as their title. Say the number. (It does not open while you are dictating, or while Studio is not the active window.)

**Yellow means: say the number. Everything else: say the word or the number, as you like.** Either way the popup closes once the selection lands.

Two layouts, switched from the link in the popup's own corner and remembered: **sentence** (the segment as continuous text, numbers as footnotes – the default) and **chips** (number then word, on a grid). The popup never takes focus, so the caret stays in the editor. The number words are only in the recogniser's vocabulary while it is open. Words are numbered past 99, but only 1–99 can be said.

### Dictating

Say **"dictate"**, say your text, and **pause**. About three seconds after you stop talking, the dictation ends by itself, your text appears in the segment, and SuperVoice listens for commands again. There is nothing to press and nothing else to say.

This works with [Wispr Flow](https://wisprflow.ai/) *(from v18/19.20.218)*. With other dictation tools, you end the dictation by saying **"stop now"**: see [Ending a dictation with "stop now"](#ending-a-dictation-with-stop-now).

A correction from start to finish:

1. **"select the duty cycle"** – the words are highlighted in the target. Or say **"numbers"** and then **"select 7 to 8"**.
2. **"dictate"** – Wispr Flow starts listening.
3. *"the duty factor"* – say the new text, then pause. It replaces the selected words.
4. **"confirm"** – the segment is confirmed, and you move on to the next.

If the text comes out wrong, **"undo that"** puts the old words back.

#### Setting it up with Wispr Flow

1. In Wispr Flow, check that the hands-free shortcut is **Ctrl+Win+Space**. That is one of its defaults, so there is usually nothing to change. A push-to-talk shortcut will not do, because it has to be held down.
2. Click ⚙ in the SuperVoice tab or pane, tick **dictate**, and click **Save**.

If you use a different shortcut in Wispr Flow, change it in the **Keys or internal action** column too: the shortcut is the part after `dictate_on:`.

#### Good to know

* **You can think for a moment.** A short pause between sentences does not end the dictation, only about three seconds of silence.
* **If you say nothing at all**, the dictation ends after about 20 seconds.
* **Commands wait while you dictate.** A translation with the word "confirm" in it cannot confirm the segment. Only "stop now" and "stop listening" still work.
* **If Wispr Flow stops by itself**, or you stop it with its own shortcut, SuperVoice notices and listens for commands again.
* **For a long dictation, say "dictate" first** rather than starting your dictation tool yourself. Otherwise SuperVoice does not know that you are dictating, and a "select" or "confirm" in your text is carried out as a command.

#### Ending a dictation with "stop now"

You need this with Dragon, Windows Voice Access and other dictation tools, where SuperVoice cannot tell that you have paused. With Wispr Flow it is optional, for when you do not want to wait for the pause.

Your dictation tool is still listening when you say "stop now", so it would type those words into your text. To prevent that, have it write a marker instead, which SuperVoice then removes:

1. In your dictation tool, set the words **stop now** to be written as **ZZEND**. In Wispr Flow you do this under **Dictionary**.
2. In the SuperVoice settings, tick **stop now** as well as **dictate**.
3. If your tool uses another shortcut than Ctrl+Win+Space, change it in both commands. They read `dictate_on:ctrl+win+space:ZZEND` and `dictate_off:ctrl+win+space:ZZEND`: first the shortcut, then the marker. For a tool that listens for a middle click, use `middleclick` as the shortcut.

### Safety and privacy

* **Fully offline** – recognition runs locally on your machine (Vosk engine); no audio is ever sent anywhere.
* **Grammar-constrained** – the recogniser listens *only* for your command phrases and the words of the open segment, which is what makes commands fast and reliable. Speech that matches nothing is ignored.
* **Foreground guard** – commands only execute while Trados Studio is the active window. Speaking in another app can't trigger anything ("stop listening" is the one exception – it always works).
* **Editor guard** – a keystroke command spoken while the cursor is in one of Supervertaler's own text boxes (the Assistant's chat box, say) is refused, and the pane says *put the cursor in the editor*. Studio's own boxes are not gated: Studio dispatches its shortcuts application-wide, so "confirm" with the cursor in Concordance search confirms the segment, exactly as pressing Ctrl+Enter there would.

### Customising commands

Click ⚙ in the SuperVoice tab or pane, or right-click the 🎤 button in the TermLens header, to open the **SuperVoice settings** dialog (its own **?** in the title bar and **F1** open this help page):

<figure><img src="/.gitbook/assets/Supervertaler-for-Trados_Voice-command-settings.png" alt="The SuperVoice settings dialog with the full command grid"><figcaption>SuperVoice settings – every phrase, alias and action is editable</figcaption></figure>

* Enable/disable individual commands
* Edit spoken phrases and add aliases
* Add your own commands, mapped to either:
  * a **keystroke** chord sent to Studio (e.g. `ctrl+enter`, `alt+shift+t`, `f3`) – any Studio or Supervertaler shortcut works
  * an **internal** Supervertaler action. Click **Choose one for the selected row…** at the top of the window and pick it from the menu *(from v18/19.20.218)*. In earlier versions, type its name: `insert_term_1` … `insert_term_9`, `term_picker`, `termlens_popup`, `quick_add_term`, `quick_add_project_term`, `navigate_next`, `navigate_previous`, `stop_listening`, `select_phrase`, `select_source_phrase`, `delete_selection`, `number_words`, `number_source_words`, `dictate_on` or `dictate_off`.

A phrase containing `{phrase}` – as in `select {phrase}` – takes the words you say after it as its argument, rather than matching exactly. Only `select_phrase` and `select_source_phrase` use this.

:::note
After saving, the recogniser updates immediately – no restart needed.
:::

#### Choosing words for a command

The recogniser works from a closed vocabulary: your command phrases, plus the words of the segment you are in. It has no option to return nothing, so it always picks the best match from that list – which means **every word you add competes for that sound in every segment**, including against the words of your own translation.

The number of commands barely matters: a long list of distinctive phrases costs nothing. What costs you is a single command built from a short, everyday word.

* **Prefer distinctive words.** "insert tracked change" is free. A command called "to" or "for" is expensive, because it competes with those words wherever they appear in your text.
* **Untick what you do not use.** Disabled commands are removed from the vocabulary entirely, so turning off the "term …" or "match …" numbers you never reach makes the rest more reliable.
* **Watch for one word that will not select.** If selecting a particular word keeps failing, the cause is usually a command phrase that sounds like it.

Homophones are the trap, not spelling. The built-in "term eight" and "match eight" commands put *eight* into the vocabulary of every segment, and *eight* sounds exactly like the article *a* – so for a while, "select a further" could not be made to work at all. SuperVoice now resolves the number words that have common homophones (*a/eight*, *to/two*, *for/four*, *one/won*) back to the word your segment actually contains, but a custom command can reintroduce the problem with a different word.

Commands are stored in `trados/settings/voice_commands.json` in your Supervertaler data folder, in the same format as Supervertaler Workbench's voice commands – so you can exchange command sets between the two products.

Default commands added in plugin updates are **merged into your saved set automatically** – your customisations are never touched. An update adds only the commands that are new since your last update, so a default command you have deleted or renamed stays that way, and a new one is left out if one of your own commands already uses its words *(from v18/19.20.204; before that, every default you had deleted came back with the next update that added commands)*. **Restore defaults** replaces everything with the built-in set, discarding your customisations.

### Limitations

* **If you use "stop now", keep it distinct from your prose.** Your dictation tool is listening for those words, so do not replace them with something you dictate often.
* **A word buried in an earlier word, at the very end of a segment, cannot be selected by saying it.** There is nothing after it to tell the two apart. Say two words, or its number.
* **Selection follows the active segment.** Move to another segment and the vocabulary – and the number popup – change with it.
* **A word the recogniser has never seen cannot be selected by saying it.** Say its number.

### Troubleshooting

* **"Voice commands could not start"** – check that a microphone is available in Windows sound settings, and that the first-run download completed (an interrupted download can be retried by simply starting SuperVoice again).
* **You forgot a command** – say **"what can I say"** *(from v18/19.20.218)*.
* **A command with a hyphen in its name isn't recognised** – before v18/19.20.218, write it with a space: the voice model does not know hyphenated words. From that version on, both spellings work.
* **A command isn't recognised** – speak the phrase on its own, at normal pace. If a phrase never triggers, give it a more distinctive alias in SuperVoice settings.
* **A word won't select** – look at the pane: it says why. If it says the word cannot be heard, say **"numbers"** and its number.
* **Corrupt model** – delete the `trados/voice/models` folder in your Supervertaler data folder; the next activation re-downloads it.

### See Also

* [Keyboard Shortcuts](/trados/keyboard-shortcuts/)
* [TermLens](/trados/termlens/)
* [TermPicker](/trados/termlens/termpicker/)
