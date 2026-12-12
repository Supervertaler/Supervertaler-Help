---
title: "Project Settings"
---

Supervertaler for Trados keeps a set of settings for each Trados project: its memory bank, its prompts, its client and its termbase choices. When you switch to another project (or to a document from another project), Supervertaler saves the settings of the project you are leaving and loads those of the one you open, so each project comes back the way you left it.

:::note
**No action needed:** per-project settings work in the background. Choose a memory bank, a prompt or your termbases as usual, and the project remembers them.
:::

## A project opened for the first time

A project Supervertaler has not seen before does **not** take over the settings of the project that was open before it. It starts with:

* **The termbase database in use now.** The database belongs to your installation, not to a job.
* **Every Supervertaler termbase switched off**, for reading, writing and the AI, until you switch on the ones this project needs.
* **No memory bank of its own**, unless a bank has exactly the same name as the project: that bank is then used and recorded for the project. Another client's bank is never carried over, because a bank feeds every prompt and the wrong one would supply the wrong terminology without anything on screen saying so.
* **The default prompts.**

A project made from a [project template](/trados/settings/project-templates/) starts with the template's memory bank, prompts, client and termbase choices instead.

## What's saved per project

| Setting | Saved per project? | Notes |
|---------|-------------------|-------|
| Memory bank | Yes | The [SuperMemory](/trados/ai-assistant/super-memory/) bank the project's prompts read, by name. Choosing a bank in the **Memory Bank** dropdown records it for the open project. `_shared` is loaded on top, whichever bank it is |
| Translate prompt | Yes | The project's [active prompt](/trados/ai-assistant/super-memory/active-prompt/), used by Alt+T, Batch Translate and Quick Add |
| Proofread prompt | Yes | Used by Batch Operations in Proofread mode |
| Revise prompt | Yes | Used by [Revise](/trados/revise/). Kept on this computer only: unlike the other two prompts, it is not stored in the Studio project, so a project template does not carry it |
| Client | Yes | The end client, recorded with each AI request in the [usage costs](/trados/usage-costs/) ledger |
| Reference drawings folder | Yes | A path on this computer, so it is not stored in the Studio project |
| Supervertaler database path | Yes | Each project can use a different `.db` file |
| Enabled/disabled termbases (Read toggle) | Yes | Different termbases active per project |
| Write targets | Yes | Different write targets per project |
| Project termbase (pink highlighting) | Yes | Different project termbase per project |
| MultiTerm visibility | Yes | Different MultiTerm termbases enabled per project |
| AI context termbase filters | Yes | Different termbases in AI prompts per project |
| API keys, providers and models | No | Shared across all projects |
| Panel font size | No | UI preference, shared |
| Term shortcut style | No | UI preference, shared |
| Dialogue sizes | No | UI layout, shared |

### The project's own SuperMemory file

A memory bank can also hold a file for one project, `projects\<project>.md` inside the bank (see [A file for one project](/trados/ai-assistant/super-memory/#a-file-for-one-project)). That file is not a project setting: it lives in the bank, and it is found by the **project's name**. Moving the project's folder does not affect it. Renaming the project in Studio does: the renamed project looks for a file with its new name, so rename the file in the bank's `projects` folder to match.

### The project's instructions file

*From v18/19.20.214.* Instructions written for the project before the work starts, such as the client's instructions or a brief, go in `supervertaler-instructions.md` at the top of the Studio project folder, beside the `.sdlproj` file. Like the bank's project file, it is not a setting in the table above: it is a file in the project folder, so it is archived with the project and travels with it when the folder is copied or moved. Renaming the project does not affect it. Open it, or create it, with **Instructions** on the SuperMemory toolbar. See [Project Instructions](/trados/project-instructions/).

## Where the settings are kept

Supervertaler keeps each project's settings in two places:

1. **In the Studio project itself**, since v18/19.20.209: the memory bank, the translate and proofread prompts, the client and the termbase choices. These go wherever the project goes, and Studio's **Create Project Template** takes them along. Where the two places disagree, the Studio project wins.
2. **In a JSON file per project in your [data folder](/trados/data-folder/)**, which holds everything in the table above. With the default data folder that is:

```
C:\Users\<username>\Supervertaler\trados\projects\
```

If you moved your data folder, look in its `trados\projects` folder instead. Each file is named with a code worked out from the project's `.sdlproj` path, followed by the project's name (for example `a1b2c3d4e5f6 - MyProject.json`). The file also records the project's path, its name and Studio's own id for the project.

## Moving or renaming a project

*From v18/19.20.198.* When you **move** a project to another folder, or **rename** it in Studio, its `.sdlproj` path changes, and with it the name of its settings file. Supervertaler recognises the project by Studio's own id for it, which a move or a rename does not change, and carries its settings over the first time you open it at the new place: the settings file is renamed to match, and nothing has to be set up again.

This happens only when the project's old `.sdlproj` is gone:

* **A copied project** has the same id, but its original still exists. The original keeps its settings, and the copy starts as a project opened for the first time (see above), apart from what the Studio project itself holds.
* **A project whose old place is on a drive that is not connected** (a USB disk, a network share that is offline) is left alone, because it may simply be offline. Its settings stay with the old path.

Either way, the memory bank, prompts, client and termbase choices stored in the Studio project itself go with it, since v18/19.20.209. So does the project's [instructions file](/trados/project-instructions/), which is read from wherever the project folder is now.

:::note
A settings file written before v18/19.20.198 does not yet record Studio's id for the project. It gains it the next time you open that project, so open a project once before moving it if you last used it with an older version.
:::

## Interaction with global settings

Settings that are always global (API keys, models, font size, shortcut preferences) are never overridden by project settings. The global settings are not a template for new projects: apart from the termbase database, a project opened for the first time starts from the defaults described above, not from whatever the previous project used.

## Project templates

Supervertaler also keeps these settings (memory bank, prompts, client and termbase choices) in the Studio project, so Studio's **Create Project Template** takes them along and every project made from that template starts with them. See [Project templates](/trados/settings/project-templates/).

## Stamping the project's name and client on Studio TMs

Supervertaler can fill in the project's name and its client in the project's TM settings each time you open a project, so that Studio stamps them on every translation unit it stores. The tick boxes for this are on the **General** tab of Supervertaler's settings. See [Studio translation memories](/trados/settings/general/#studio-translation-memories).

---

## See Also

- [General settings](/trados/settings/general/)
- [Project templates](/trados/settings/project-templates/)
- [EverTM](/trados/evertm/)
- [TermLens Settings](/trados/settings/termlens/)
- [AI Settings](/trados/settings/ai-settings/)
- [Backup & Restore](/trados/settings/backup/)
