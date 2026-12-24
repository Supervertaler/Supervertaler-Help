---
title: "Troubleshooting"
---

Solutions to common issues with the Supervertaler for Trados plugin.

---

## Plugin not loading

**Symptoms:** The TermLens panel does not appear in Trados Studio, or the plugin ribbon tab is missing.

**Solutions:**

1. **Check Trados version** – the plugin requires **Trados Studio 2022** or later (2022 from v17.20.199)
2. **Verify .NET Framework** – ensure **.NET Framework 4.8** is installed on your system
3. **Reinstall the plugin** – see [The installer finishes, but the plugin never appears](#the-installer-finishes-but-the-plugin-never-appears) below: a reinstall only helps if the old copy is removed first
4. **Check for errors** – open **Trados Plugin Management** and look for error messages next to the Supervertaler plugin entry

:::note
After installing or updating the plugin, always restart Trados Studio completely (close all windows, not just the project).
:::

---

## Trados stops at "Start extensions are being executed..."

**Symptoms:** Straight after you install Supervertaler, Trados Studio's startup screen stays on **Start extensions are being executed...** and goes no further.

**Cause:** The first time it starts, Supervertaler asks where to keep its data, and it asks while Trados is still showing its startup screen. Before v18/19.20.198 that question could open *behind* the startup screen, with no taskbar button, so Trados looked stuck when it was really waiting for your answer.

**Solutions:**

1. **Press Enter.** The hidden window normally has the keyboard, so Enter accepts the suggested data folder and Trados carries on.
2. If nothing happens, end Trados Studio in Task Manager, start it again, and press Enter once the startup screen shows that message.
3. **Update Supervertaler.** From v18/19.20.198 the question always opens in front of the startup screen, with a taskbar button, and so do the other two messages Supervertaler can show at that point.

---

## The installer finishes, but the plugin never appears

**Symptoms:** You install from the App Store, the Trados Plugin Installer runs through every step and reports success, and then Supervertaler is not in the **View** menu and not in **Plugin Management**. Reinstalling does exactly the same thing. Often the plugin was working before and disappeared on its own, for example after you updated Trados Studio or the plugin.

This is the most common installation problem, and it has one cause far more often than any other.

### First: was Trados Studio really closed?

**The installer fails silently if Studio is running.** Not with an error – it completes normally and reports success, having changed nothing that matters.

Each install location holds the plugin twice: the package, and an **unpacked** folder that Studio loads from and holds open the whole time it is running. An installer that cannot replace the unpacked folder leaves the old one in place, sometimes only half deleted. At its next start Studio unpacks the plugin again only when the package is **newer** than the unpacked folder – so once a leftover folder of the same version is in the way, **reinstalling the same version never repairs it**. The result is a successful install that changes nothing – even with the cleanup checkbox ticked, because that cleanup cannot delete files that are in use either.

So:

1. Close Trados Studio – **every** window, not just your project.
2. Open Task Manager (`Ctrl+Shift+Esc`), look under **Details** for **`SDLTradosStudio.exe`**, and end it if it is still there. Studio can take a few seconds to exit, and can occasionally linger after its windows have closed.
3. Run the installer again, leaving **"Remove this plugin from all installation folders"** ticked.
4. Start Studio.

That is the whole fix in most cases.

:::tip[Supervertaler warns you]
From version 18/19.20.210, Supervertaler checks about 30 seconds after Studio starts whether another copy of the same Studio is still running without a window. If it finds one, it tells you its process ID and how to close it in Task Manager. It never closes anything itself.
:::

:::note[Installed from the App Store inside Studio?]
Clicking **Install** in the App Store inside Trados Studio never shows the installer, so you never see the **"Remove this plugin from all installation folders"** box, and the old copy can stay where it is. Use the downloaded installer instead: close Studio, download the build for your Studio version from the [RWS App Store website](https://appstore.rws.com/plugin/432), double-click the `.sdlplugin` file and follow the steps above.
:::

### Second: is there more than one copy in the Packages folder?

Look in the folder for your Studio version (full paths further down):

```
...\Trados\Trados Studio\19\Plugins\Packages\
```

There should be **exactly one** file with Supervertaler in the name. If there are two, that is the problem, and it explains why reinstalling never helps.

Both files declare themselves as the same plugin, so Studio finds two copies of one plugin and loads neither. And because each install only ever replaces the file it is named after, a second install lands beside the first rather than on top of it – the fault repairs itself only if you delete **both** by hand and then install once.

This can happen if the plugin has reached your machine by more than one route: from the App Store, from a file sent to you directly, or from an earlier version whose file was named differently. Delete every Supervertaler file you find there, then install once from the App Store.

### Third: is your Studio version greyed out in the installer?

On the installer's first screen, the list of installed Studio versions greys out any version the plugin does not support:

> Studio versions that are not compatible with the plugin will be grayed out.

**Almost always this means you downloaded the wrong build.** Supervertaler for Trados ships as separate downloads for Studio 2022, 2024 and 2026, and the App Store page asks which you want – for example:

> Trados Studio - 2026 Release, 19.x
> Trados Studio 2024, 18.x

Each build greys out the other Studio versions – the 2024 build greys out 2022 and 2026, and so on – by design, since each is built against its own Studio. If the version you want is greyed out, go back to the [App Store page](https://appstore.rws.com/plugin/432), click **Download**, and pick the entry for your Studio from the dropdown.

If you are certain you downloaded the right build and your Studio version is *still* greyed out, email support@supervertaler.com with the version number from **Help → About**. That means your Studio is outside the range this build declares, which is a fault at our end, not yours.

### Fourth: is it installed but switched off?

Open **Help → Plugin Management** and look for Supervertaler in the list. If it is there but disabled, or shows an error beside it, that is a different problem from a failed install – the entry's error message is the thing to send us.

### Last resort: clean out every copy by hand

Only needed if the steps above do not work. Close Studio, then paste each of these paths into the address bar of a File Explorer window and delete anything with **Supervertaler** in the name – a `.sdlplugin` file in the `Packages` folders, a folder in the `Unpacked` ones.

Replace `<username>` with your own Windows user name. Use the block for your Studio version – `17` is Studio 2022, `18` is Studio 2024, `19` is Studio 2026.

Each path is one of the three choices the Trados Plugin Installer offers under "Please select the folder where the plugin will be installed", so if you remember which you picked, start with that one – but check all three, because an earlier install may have used a different one.

**Trados Studio 2022**

```
C:\Users\<username>\AppData\Roaming\Trados\Trados Studio\17\Plugins\   <- "All your domain computers" (the default)
C:\Users\<username>\AppData\Local\Trados\Trados Studio\17\Plugins\     <- "This computer for me only"
C:\ProgramData\Trados\Trados Studio\17\Plugins\                        <- "This computer for all users"
```

**Trados Studio 2024**

```
C:\Users\<username>\AppData\Roaming\Trados\Trados Studio\18\Plugins\   <- "All your domain computers" (the default)
C:\Users\<username>\AppData\Local\Trados\Trados Studio\18\Plugins\     <- "This computer for me only"
C:\ProgramData\Trados\Trados Studio\18\Plugins\                        <- "This computer for all users"
```

**Trados Studio 2026**

```
C:\Users\<username>\AppData\Roaming\Trados\Trados Studio\19\Plugins\   <- "All your domain computers" (the default)
C:\Users\<username>\AppData\Local\Trados\Trados Studio\19\Plugins\     <- "This computer for me only"
C:\ProgramData\Trados\Trados Studio\19\Plugins\                        <- "This computer for all users"
```

Inside each one there are two folders that matter, and **both** need clearing:

- `Packages` holds the installed `.sdlplugin` file.
- `Unpacked` holds the files Studio actually loads, extracted from it. This is the one people miss, and it is the one that blocks a reinstall: Studio unpacks the plugin again only when the package is newer, so a leftover folder of the same version stays in the way.

:::note
**Two things that catch people out.** `AppData` is hidden by default, so you cannot browse to it – paste the whole path into the File Explorer address bar instead and press Enter.

You may also see these written as `%AppData%` and `%LocalAppData%`. Those are just Windows shortcuts for `C:\Users\<username>\AppData\Roaming` and `C:\Users\<username>\AppData\Local`, and you can paste them into the address bar in place of the first part of the path if you prefer – they save typing your user name.
:::

Several of these will not exist, or will contain nothing from Supervertaler. That is normal – move on to the next. Delete **every** copy you find, including any that look like the current version: a leftover that looks correct is exactly the kind that wins the race against the new install.

Then start Studio once and close it again, so it writes out a plugin list with nothing from Supervertaler in it, and install once more.

:::note
Your settings, termbases, prompts, memory banks and licence key live in your Supervertaler data folder, not in these plugin folders. Deleting the plugin from all of them and reinstalling does not touch any of your work – see [Data Folder](/trados/data-folder/).
:::

:::tip
Still stuck? Email support@supervertaler.com with your Studio version from **Help → About** and a screenshot of the installer's first screen taken *before* you click Next. Those two things separate every remaining explanation.
:::

---

## A keyboard shortcut does nothing

**Symptoms:** A Supervertaler shortcut – e.g. `Alt+T` (translate segment), `Ctrl+Alt+T` (add term), `Ctrl+Alt+N` (non-translatable), `Ctrl+Alt+G` (AutoTagger), `Ctrl+Shift+Down` / `Ctrl+Shift+Up` (quick-add) or `Alt+Q` (QuickLauncher) – has no effect in the editor.

**Solutions:**

1. **Clear the conflicting Trados default** – Trados Studio ships with its own actions bound to these key combinations, and the Trados binding wins. Go to **File → Options → Keyboard Shortcuts**, search for the conflicting Trados action, and delete its binding. The full table of what to delete is in [Keyboard Shortcuts](/trados/keyboard-shortcuts/#first-time-setup-free-up-trados-shortcuts)
2. **Repeat after a reinstall** – reinstalling or resetting Trados Studio restores its default bindings, so the shortcuts stop working again until you clear them once more
3. **`Ctrl+Shift+Down` or `Ctrl+Shift+Up` does nothing** – if you closed the notice that offers to free these keys, see [If you closed the notice](/trados/keyboard-shortcuts/#if-you-closed-the-notice)

---

## "Could not load SQLite" or DLL errors

**Symptoms:** Error messages about missing DLLs or SQLite when opening settings or loading a termbase.

**Solutions:**

- **Restart Trados Studio** after the first install. The plugin pre-loads its own SQLite DLL to avoid conflicts with other plugins, but this requires a clean startup
- If the error persists, reinstall the plugin to restore any missing DLL files

---

## Database locked / "cannot open database"

**Symptoms:** Error when trying to load or write to the termbase database.

**Solutions:**

- **Close Supervertaler Workbench** if it has the same `.db` file open. Two applications writing to the same SQLite file simultaneously can cause lock conflicts
- The plugin uses **read-only mode** where possible to minimise conflicts, but write operations (adding terms) require exclusive access
- Verify the `.db` file is not on a drive that has gone offline (e.g., a disconnected network share)

:::caution
If you share the database via a cloud-sync folder, ensure the file is fully synced before opening it in the plugin. Partially synced files can appear locked or corrupt.
:::

---

## Terms not appearing

**Symptoms:** TermLens shows no matches even though you know the segment contains terms that exist in your termbase.

**Solutions:**

1. **Check the Read toggle** –open [TermLens Settings](/trados/settings/termlens/) and verify the termbase has **Read** enabled
2. **Verify the database path** –ensure the path points to the correct `.db` file
3. **Click ↻ in the TermLens panel** to force a full reload of your Supervertaler termbases from disk (it does not reload MultiTerm termbases)
4. **Reload the database** –click the **gear icon** in the TermLens panel to open settings, then close the dialogue. This forces a reload of the termbase data
5. **Check language pair** –the termbase source and target languages must match the current Trados project languages. Either direction works (the matcher handles inverted-direction termbases automatically), but the language pair itself must match.
6. **Check for reversed entries** –if a single specific term you know exists is silently not matching while other terms in the same segment do, the entry may be stored in the wrong direction in the database (e.g. Dutch text in the English column). This typically affects entries created or edited under v4.19.24 or earlier in projects whose direction was the inverse of the termbase's. Open the **Termbase Editor** (double-click the termbase in TermLens Settings), find the term, check whether the source and target columns contain text in the expected languages, and use **Reverse source/target** to fix it. See [Termbase Management](/trados/termbase-management/) for details.

---

## MultiTerm terms not appearing

**Symptoms:** Green chips from your MultiTerm termbases (`.sdltb` files) are not showing in TermLens, even though the termbases are attached to your Trados project.

**Solutions:**

1. **Check your Trados project** –verify that MultiTerm termbases are attached via **Project Settings > Language Pairs > Termbases**
2. **Check the Read toggle** –open Supervertaler Settings (gear icon) and make sure the MultiTerm termbase's Read checkbox is enabled
3. **Check languages** –the termbase's source and target languages must match the current project's language pair
4. **Navigate to another segment and back** to trigger a MultiTerm auto-refresh (the ↻ button does not reload MultiTerm termbases – only segment navigation does)

:::note
When you add terms in MultiTerm, navigate to a different segment in Trados to trigger the auto-refresh. TermLens checks for file changes on each segment change.
:::

See [MultiTerm Support](/trados/multiterm-support/) for full details.

---

## AI features not working

**Symptoms:** Batch Translate produces no output, or single-segment translation returns an error.

**Solutions:**

1. **Verify the API key** –open [AI Settings](/trados/settings/ai-settings/) and confirm the key is entered correctly with no extra spaces
2. **Check provider endpoint** –ensure the provider's API endpoint is reachable from your network (no firewall or proxy blocking it)
3. **Ollama users** –make sure the Ollama service is running locally:
   ```bash
   ollama serve
   ```
   Then verify the endpoint in AI Settings (default: `http://localhost:11434`)
4. **Custom provider** –double-check the endpoint URL and model name in the Custom OpenAI-compatible settings
5. **Check your API credits** –some providers return errors when your account balance is zero

---

## A bank called `shared` has no effect

**Symptoms:** You have a memory bank called `shared`, without the underscore, and what you wrote in it does not reach the AI as your house defaults. From v18/19.20.201 there may be an empty `_shared` beside it.

**Cause:** Before v18/19.20.201 the *+ New memory bank…* dialog removed a leading underscore, so asking it for `_shared` made an ordinary bank called `shared`. Only `_shared` is loaded under every bank; `shared` is used only while it is the active bank. Supervertaler for memoQ did the same before v0.1.26.

**Solution:**

1. Close Trados Studio, and memoQ if you use Supervertaler there too.
2. In File Explorer, open `memory-banks\` in your [data folder](/trados/data-folder/) – or in your team folder, if you use one.
3. If you have written nothing in `_shared`, delete it and rename `shared` to `_shared`. If you have, move what is in `shared` into `_shared` by hand, then delete `shared`.
4. Start Trados Studio. If `shared` was the active bank, choose your client bank in the Memory Bank dropdown, and do the same in any project that used `shared`.

---

## Database errors on Mac (Parallels)

**Symptoms:** Database locked errors, "cannot open database", or corrupt termbase data when running Trados Studio inside Parallels Desktop on a Mac.

**Cause:** Your Supervertaler data folder is on a Mac-side shared path (e.g., `\\Mac\Home\Supervertaler`). Parallels mounts Mac folders as virtual network shares, and SQLite databases do not work reliably on network filesystems – WAL mode (used by Supervertaler termbases) requires a local filesystem for correct locking.

**Solution:**

1. Move your data folder to the Windows side (e.g., `C:\Users\<username>\Supervertaler`)
2. Copy your `.db` termbase files from the Mac-side location into the new Windows-side folder
3. Point Supervertaler at the new location – see [Moving your data folder](/trados/data-folder/#moving-your-data-folder)

:::note
See [Installation – Running on a Mac (Parallels)](/trados/installation/#running-on-a-mac-parallels) for the recommended setup.
:::

---

## Source text outside any segment

*(from v18/19.20.205)*

**Symptoms:** When you open a document, a pop-up says, for example, "Trados left 2 stretches of source text in Catalogue.docx outside any segment." It appears whether or not you show the TermLens panel, and it does not take the focus, so you can keep typing. While the document is open, a yellow line across the top of the TermLens panel says the same: "2 stretches of source text are outside any segment and will export untranslated." Or a sentence came out in the source language in the exported file, although every segment in the editor is translated.

**What it means:** Trados sometimes leaves a stretch of source text in a file outside every segment. It has happened where a client's Word comments – one of them an empty point comment – ended exactly at the end of a sentence: the next sentence sat between two segments. Text like that:

- never shows in the editor, so you cannot see or translate it there;
- is skipped by every QA check and by the word count;
- is exported as it is – untranslated – and Studio does not warn you.

Whenever you open a document, Supervertaler checks its files for such text in the background, without slowing down opening, and shows the warning only when it finds some. Spaces, punctuation, numbers, tags and comment markers between segments never count.

Nor do paragraphs that have no segment at all. In files made from memoQ or other XLIFF formats, those are usually rows the other tool locked, hid or left out on purpose – often hundreds per file – so warning about them would drown out the real cases. The AI assistant's `check_unsegmented_text` lists them separately, if you want to look.

**What to do:**

1. **Click Show list** in the pop-up, or click the yellow line, to list each stretch: the segments it sits between and its first words. In a document made of several files, each line names the file too.
2. **Click a stretch** to go to the nearest segment, so you can see where the text belongs.
3. **Fix it outside the editor** – Supervertaler only warns, it does not repair anything. Either:
   - translate the stretch in the exported target file, or
   - fix the source document (for example, remove or move the comments around that sentence) and prepare the file again.
4. **Click OK** to close the pop-up, and **×** to hide the yellow line once you have dealt with it. The yellow line stays hidden for those results and comes back only when they change – after the file has been prepared again, for example. The pop-up, too, comes once per document while Studio is running, and again only when the stretches change: switching back to the document, or saving it, does not bring it back.

:::note
The check reads each file as last saved, which is also what Studio exports. If a file cannot be read – locked by another program, or still being written – you get no warning, and it is checked again the next time you open the document.
:::

The AI assistant sees the same list: [`get_active_project`](/trados/mcp-server/) reports it among its warnings, and asking *"Is there any source text outside segments?"* runs `check_unsegmented_text`, which lists every stretch for your end-of-job checks.

---

## "Trados Studio reported an internal error straight after taking segment …"

**Symptoms:** During Batch Translate, the log shows a line starting with ⚠ and saying that Trados Studio reported an internal error (often "Attempted to read or write protected memory") straight after taking a segment, and that the translation is in the document and counts as written.

**What it means:** Trados Studio sometimes reports this error just after it has put a translation into the document, mostly on long segments. The translation is there and nothing is lost. Before v18.20.207, Supervertaler took the error at its word: it logged "Failed to write segment", left the segment out of the backup TMX and sent it to the AI a second time. From v18.20.207 it looks at the segment first. If the translation is in the document, the segment counts as written, and the log says so. If it is not, the failure is reported as before. From v18.20.208 the same goes for comments: when Trados Studio reports this error straight after adding a comment to a segment, whether the AI assistant added it with the MCP tool `add_comment` or Batch Proofread added it for a finding, Supervertaler looks at the segment first. If the comment is there, it counts as added, so it is not added a second time.

**What to do:** Nothing. If you see the line often, the details (without any of your text) are in the diagnostic log, and [a report](#still-having-issues) with that log helps to find out what in Trados Studio causes it.

---

## Performance issues

**Symptoms:** The editor feels sluggish, or TermLens takes a long time to display matches.

**Solutions:**

- **Large termbases** (50,000+ terms) may take a moment to index when the database is first loaded on startup. This is a one-time cost per session
- **Close and reopen the editor** if the plugin feels unresponsive after a long session
- **Disable unused termbases** –uncheck **Read** for termbases you do not need for the current project to reduce the matching workload
- **Reduce batch size** if Batch Translate is slow, timing out, or losing batches with a reply that cannot be read: use the **Batch size** box on the Batch Operations tab (from v18.20.207), or [AI Settings](/trados/settings/ai-settings/)

---

## Still having issues?

1. Ask a question on [r/Supervertaler](https://www.reddit.com/r/Supervertaler/) – the Supervertaler community on Reddit, for all the Supervertaler products
2. Check the [GitHub Issues](https://github.com/Supervertaler/Supervertaler-for-Trados/issues) for known bugs, feature requests, and workarounds
3. Open a new issue to report a bug or request a feature, including:
   - Your Trados Studio version
   - The Supervertaler plugin version
   - Steps to reproduce the problem
   - Any error messages or screenshots

See [Support & Community](/trados/support/) for all the ways to get help.

---

## See Also

- [Support & Community](/trados/support/)
- [MultiTerm Support](/trados/multiterm-support/)
- [TermLens Settings](/trados/settings/termlens/)
- [AI Settings](/trados/settings/ai-settings/)
- [Termbase Management](/trados/termbase-management/)
- [Data Folder](/trados/data-folder/)
