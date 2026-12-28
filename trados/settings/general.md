---
title: "General settings"
---

The **General** tab is the first tab of Supervertaler's settings. To open it, click the gear icon in the Supervertaler Assistant panel.

From v18/19.20.216, each section heading in the Settings dialogue has a **? Help** link at its right-hand end. It opens the part of this documentation that explains that section.

## Appearance

**UI scale** is here. A change takes effect after you restart Trados Studio.

## Privacy

**Share anonymous usage statistics (no personal data)** switches the anonymous ping at startup on or off. The change takes effect the next time you start Trados Studio. See [Usage Statistics](/trados/settings/usage-statistics/) for exactly what is sent and what is not.

<a id="panels"></a>

## Supervertaler Assistant pane

Three tick boxes under **Show in the Supervertaler Assistant pane (restart required):** decide what else that pane shows. Each takes effect after you restart Trados Studio, and each needs a Supervertaler licence; without one, nothing moves.

* **SuperSearch, as a tab** – [SuperSearch](/trados/supersearch/) becomes a tab in the Supervertaler Assistant pane instead of a pane of its own. On in a new installation; if you had the plugin before version 217, your choice is kept, and Trados Studio offers you the tab once at start-up.
* **SuperVoice, as a tab** *(from v18/19.20.218)* – [SuperVoice](/trados/voice-commands/) becomes a tab in the Supervertaler Assistant pane instead of a pane of its own. On in a new installation; if you had the plugin before version 218, it is off until you tick it, and Trados Studio offers it to you once at start-up.
* **TermLens and EverTM Matches, on a Matches tab** – TermLens, EverTM Matches and the segment's comments are together on the first tab of that pane, the [Matches tab](/trados/matches-tab/), instead of in panes of their own. On in a new installation; if you had the plugin before version 217, it is off until you tick it, and Trados Studio offers it to you once at start-up.

Until version 217 this section was headed **Panels**, and the SuperSearch tick box was called **Show SuperSearch as a tab in the Supervertaler Assistant panel**.

## Studio translation memories

Studio can add a value – the project's name, say – to every translation unit it stores in a TM. It does so only if the TM has a field for that value and you typed the value in the project's TM settings. That is easy to forget. Supervertaler can fill in the project's name and its client for you, each time you open a project.

### Switching it on

There are two tick boxes:

- **Stamp the project's name on every unit Studio adds to the project's TMs**
- **Stamp the project's client (its Customer) too**

Both are unticked until you tick them.

### What it fills in

When you open a project, or a document in it, Supervertaler fills in the project's field values. In Studio you find them under **Project Settings > Language Pairs > All Language Pairs > Translation Memory and Automated Translation > Update**, in the **Field values** list.

| Value | Goes into a field called |
| --- | --- |
| The project's name, for example *PROJ-001* | **Project** (also Projekt, Job) |
| The project's customer, for example *Acme* | **Client** (also Customer, Kunde) |

Studio then adds these values to every translation unit it stores: each segment you confirm, and the batch task **Update Main Translation Memories**. This works for file TMs and GroupShare TMs alike. A language pair that has its own list of TMs gets the values in its own settings too.

The values stay in the project's settings, where you can see them, change them or remove them. A project you rename keeps its old name there until you clear it.

### A TM stores only the fields it has

A TM made with Studio's default settings has no Project or Client field, so there is nowhere for the value to go. Click **This project's TMs...**, under the two tick boxes, to see how things stand. The window lists the project's TMs, with a **Project field** and a **Client field** column. Each says one of these:

| The column says | Meaning |
| --- | --- |
| **yes**, with the field's exact name, for example *yes ("Project")* or *yes ("client")* | The TM has the field. |
| **no** | The TM has no such field. |
| **clash: see below** | Two of the project's TMs define the field differently. The window explains below the list. |
| **not text** | The TM has the field, but not as a text field, so it is not filled in. |

From that window you can add a missing Project or Client field to a file TM of your own:

- **One TM at a time, after a warning**, because adding a field changes the TM.
- **The field gets the same name and type as the project's other TMs already use**, so Studio sees one field. The button shows the exact name it will add, for example **Add field "client"...**. If no other TM has the field, it adds "Project" or "Client".
- **Sometimes nothing is added, and the window says why.** That is so when the other TMs already define the field in different ways, when they use a picklist, or when the TM already has the field under another name.
- **Translation units already in the TM are not changed.** Only those added from then on carry the field.
- **The new field is used straight away.** You do not need to close the document or reopen the project: the next segment you confirm is stored with the value.
- **Never for a GroupShare TM, a read-only TM, or a project that came in a package or from GroupShare.**

### What is never changed or filled in

- **A value that is already there** – one you typed, or one a project template brought along – is never changed. If it is not this project's name or client, **This project's TMs...** says so, and **Use this project's values...** replaces it after showing you what changes.
- **A picklist field** is not filled in: Supervertaler cannot make up a value for a list of fixed choices.
- **A field that two of the project's TMs define differently** (as text in one and as a picklist in the other, say, or as text with one value in one TM and several in another) is not filled in. Studio leaves such a field out of its own list too. **This project's TMs...** names the TMs and says how each defines the field. Make them the same in Studio's TM settings (**Fields**). A value that was already there still applies, though Studio no longer lists the field.
- **The document's name** cannot be stamped on a Studio TM: Studio's field values are for the whole project, not for one document. [EverTM](/trados/evertm/#what-is-stamped-on-a-segment-you-confirm) does store the document's name.

"client" and "Client" in two TMs show as two rows in Studio's Field values list, one of them empty. That is only how Studio lists them: both TMs get the value.

:::tip
A project made from a project template inherits the template's Field values, including an old project's name. Clear the Project value in the template once, and new projects start empty, so Supervertaler fills in each project's own name.
:::

### Projects from a package or GroupShare

A project that came in a package or from GroupShare is left alone altogether. Its TMs are usually the agency's, and your project's name should not end up in them unasked.

If you do want it for such a project, open it, click **This project's TMs...** and tick **This project came from a package or GroupShare: stamp its name and client into its TMs anyway**. That choice is kept with the project.

:::note
[EverTM](/trados/evertm/) needs none of this. It stamps the project, client, document and more on every segment you confirm, with a tick box for each in its own window. See [What is stamped on a segment you confirm](/trados/evertm/#what-is-stamped-on-a-segment-you-confirm).
:::

## Project templates

A Trados Studio project template can hold Supervertaler's project settings too: the memory bank, prompts, client and termbase choices. **Project templates...** opens a window that shows what each template holds, and applies one to the open project. **Studio customers...** edits Studio's customer list. See [Project templates](/trados/settings/project-templates/).

## Data folder

Shows where your data folder is. Click **Open** to open it in File Explorer, or **Move…** to move it. See [Data Folder and Team Folder](/trados/data-folder/).

## Team folder

Optional. A team folder lets a team share its memory banks and prompt library from a folder on a file server, while everything personal stays in each person's own data folder. Click **Browse…** to choose the folder, or **Clear** to stop using it; either takes effect the next time you start Trados Studio. See [Sharing memory banks and prompts with a team folder](/trados/data-folder/#sharing-memory-banks-and-prompts-with-a-team-folder).

**Also write my AI usage and costs to the team folder** *(from v18/19.20.216)* is each person's own choice, and unticked until you tick it. See [Collecting AI usage and costs in the team folder](/trados/data-folder/#collecting-ai-usage-and-costs-in-the-team-folder) for what colleagues can then see, where the files are and what the tick box needs.

## Diagnostics

**Enable diagnostic logging** makes Supervertaler write a detailed record of what it does to a log file. It is there for finding the cause of a problem: tick it, do again what went wrong, and send the log file with your report. Leave it unticked for normal use.

The section shows where the log file is: `diagnostic.log`, in the `trados\logs` folder of your [data folder](/trados/data-folder/).

- **Open log folder** opens that folder in File Explorer.
- **Open log file** opens the log, if there is one yet.
- **Clear log** empties it, which is useful just before you repeat a problem, so the file holds only that.

When the file reaches 8 MB it is kept once as `diagnostic.previous.log` and a new one is started, so the two together never grow much beyond 16 MB.

:::note
Read through the log before you send it to anyone. It can contain the names of your projects and files.
:::

---

## See Also

- [Per-Project Settings](/trados/settings/project-settings/)
- [Project templates](/trados/settings/project-templates/)
- [Data Folder and Team Folder](/trados/data-folder/)
- [Usage Statistics](/trados/settings/usage-statistics/)
- [EverTM](/trados/evertm/)
