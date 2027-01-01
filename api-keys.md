---
title: "Your API keys"
description: "Where Supervertaler keeps your AI provider API keys, why they were moved out of your data folder, whether to replace them, and what the messages about keys mean."
---

An API key is what lets Supervertaler use your account at an AI or machine-translation provider such as Anthropic, OpenAI or DeepL. Anyone who has the key can use that account, and the usage is billed to you. This page says where Supervertaler keeps your keys, and what to do if you saw a notice that they were moved.

It applies to all four products: **Supervertaler for Trados**, **Supervertaler for memoQ**, **Supervertaler Sidekick** and **Supervertaler Workbench**.

:::note[For the coming versions]
This page describes the next version of each product, which will move your keys. If you have not seen the notice below, your version still keeps a readable copy of your keys in `api-keys.json`, in the `settings` folder of your Supervertaler data folder. Until you have updated, do not share that folder or sync it to a place that others can open. The advice under [Should I replace my keys?](#should-i-replace-my-keys) applies to every version.
:::

## Your keys were moved

Until now, your API keys were kept as readable text in your Supervertaler data folder, in a file called `api-keys.json` in its `settings` folder, and some products kept a copy in their own settings files as well. Anybody, and any program, that could open that folder could read the keys. That matters because a data folder travels: it gets synced to a cloud service, backed up, copied to a second computer, or shared with a colleague, and the keys went with it every time.

Supervertaler now keeps your keys in one place only: on this computer, encrypted and locked to your Windows sign-in. The first time each product starts after its update, it moves the keys it finds there, removes the readable copies, and tells you once:

> **New: your API keys are now stored more safely.**
> Until now they were also kept as readable text in your Supervertaler data folder. They are now kept only on this computer, encrypted and locked to your Windows sign-in. Your 8 keys were moved and the old file was removed. Nothing changes in how you work.

**Nothing changes in how you work.** You enter and change keys where you always did, and you do not have to type anything in again on this computer.

**The four products share the keys.** There is one key per provider for all of them, so a key you paste into one product works in the others on the same computer, and a key you change in one is changed for all.

The one thing worth a moment of your time is the second paragraph of the notice: whether to replace your keys. See [Should I replace my keys?](#should-i-replace-my-keys) below.

## Where your keys are now

On Windows, in one file in your Windows profile:

```
C:\Users\<you>\AppData\Roaming\Supervertaler\api-keys.locked.json
```

`AppData` is a hidden folder; to look, paste the path into the address bar of File Explorer with your own Windows user name in place of `<you>`. There is nothing in the file to read or edit: change your keys in a product's settings.

**"Encrypted and locked to your Windows sign-in"** means that Windows itself encrypts each key before it is written to the file, and will decrypt it only for you, signed in to Windows on this computer. You never type a password for it: signing in to Windows is what opens the lock. If the file is copied to another computer, or opened by somebody signed in under another name, the keys in it cannot be read.

The file is outside your data folder, so syncing, sharing or backing up the data folder no longer takes your keys along.

The lock protects the keys when the file leaves your computer or falls into other hands. It does not protect them from a program that you run under your own sign-in, which can ask Windows for them just as Supervertaler does.

### What was removed

Each product moved the keys from its own old places as well as from the shared file:

| Product | Where keys used to be kept as readable text |
|---|---|
| All four | `api-keys.json` in the `settings` folder of your Supervertaler data folder (`C:\Users\<you>\Supervertaler\settings\api-keys.json`, unless you moved the data folder) |
| Supervertaler for Trados | the plugin's own settings file in the data folder, `trados\settings\settings.json`, including the keys of custom OpenAI-compatible endpoints |
| Supervertaler for memoQ | `C:\Users\<you>\AppData\Local\Supervertaler.memoQ\shared.txt` |
| Supervertaler Sidekick | the `[Keys]` section of `settings.ini` in Sidekick's folder, and a `ChatGptAPI.ini` left by old versions |
| Supervertaler Workbench | `workbench\settings\settings.json` in the data folder, and an `api_keys.txt` left by old versions |

A product removes a readable copy only after it has checked that the key is safely locked and can be read back on this computer. If anything goes wrong on the way, the old copy stays where it is and keeps working, the product says so, and it tries again at its next start. A key is never removed before it has been saved somewhere else.

### On a Mac or on Linux (Workbench)

On a Mac, Workbench keeps your keys in your **Keychain**, in one item called Supervertaler. If you move between the Mac app and the version installed with pip, macOS asks once whether the other may use that item: click **Always Allow**.

On Linux, Workbench uses your desktop's own secret store (GNOME Keyring or KWallet, for example) when one is running.

If a Mac has no Keychain that Workbench can use, or a Linux computer has no secret store, nothing is moved: your keys stay in Workbench's settings file as before, and Workbench says so once.

## Should I replace my keys?

Moving the keys protects them from now on. It cannot undo copies of the old file that were made earlier, somewhere Supervertaler cannot reach.

**Replace your keys if, at any time, your Supervertaler data folder was:**

- synced to a cloud service or a network drive (OneDrive, Dropbox, Google Drive, a NAS at the office);
- shared with colleagues, or kept on a drive that other people can open;
- backed up to an online backup service, or to a backup that somebody else keeps;
- copied to another computer, including one you have since sold, returned or sent for repair;
- sent to anybody, for example zipped for a support request.

In each of these cases the old `api-keys.json`, with your keys in readable text, may still exist there, and removing it from this computer did not remove it from those places.

**There is no need to replace them if** the data folder has only ever been on your own computer and in backups that only you can reach.

If you are not sure, replace them. It takes a few minutes for each provider and costs nothing.

### How to replace a key

The order matters, so that your work is not interrupted:

1. **Make a new key** at the provider (the table below says where).
2. **Paste the new key into any Supervertaler product**, in the place where you normally enter keys, and check that it works. The other products on this computer use it from then on.
3. **Delete the old key at the provider.** This is the step that counts: once the provider no longer accepts the old key, every stray copy of it is worthless.

Most providers show a new key in full only once, at the moment you make it. Copy it straight into Supervertaler; if you also keep it somewhere, use a password manager.

| Provider | Where its keys are managed | Making a new key | Removing the old one |
|---|---|---|---|
| **Anthropic** (Claude) | Claude Console (platform.claude.com), **API keys** page | **Create key** | In the menu beside the old key: **Delete**. (**Disable** switches it off without deleting it, if you want to check first that nothing still needs it.) |
| **OpenAI** | API platform (platform.openai.com), **API keys** page. Keys belong to a project, so look in the right one. | **Create new secret key** | The bin icon beside the old key |
| **Gemini** (Google) | Google AI Studio (aistudio.google.com), **API Keys** page | **Create API key** | Delete the old key on the same page |
| **xAI** (Grok) | xAI Console (console.x.ai), **API Keys**. Keys belong to a team, so check that the right one is selected. | **Create API Key** | The three dots beside the old key, then **Delete key** |
| **Mistral** | Mistral console (console.mistral.ai), **API Keys** | **New key** | The bin icon beside the old key |
| **DeepSeek** | DeepSeek platform (platform.deepseek.com), **API keys** page | Create a new key there | Delete the old key on the same page |
| **OpenRouter** | openrouter.ai, the **API Keys** page of your account settings | Create a new key there | Delete the old key on the same page |
| **DeepL** | Your DeepL account, **API Keys & Limits** tab | **Create key** | In the menu beside the old key: **Deactivate key**. DeepL keys cannot be deleted, but a deactivated key stops working for good. |
| **Google Translate** | Google Cloud console (console.cloud.google.com), **APIs & Services → Credentials** | Open the key, click **Rotate key**, then **Create** | On the same page, once the new key works: **Delete the previous key** |
| **Microsoft Translator** | Azure portal (portal.azure.com), your Translator resource, **Keys and Endpoint** | **Regenerate Key 1** (or **Key 2**, whichever you use) | Nothing more to do: regenerating replaces the key, and the old one stops working at once. Paste the new one into Supervertaler straight away. |
| **Amazon Translate** (Workbench) | AWS console, your user name at the top right, **Security credentials**, **Access keys** | **Create access key**. It comes as a pair, an access key ID and a secret access key: replace both. | **Actions → Deactivate**, then **Actions → Delete** |
| **ModernMT** (Workbench) | ModernMT is moving to Lara (laratranslate.com), and ModernMT keys stop working after 31 December 2026 | A ModernMT key cannot be replaced any more. ModernMT's own site says a Lara key is made in Lara under **Settings → API Keys**. | Nothing to do: the old key stops working when ModernMT closes |
| **MyMemory** (Workbench) | MyMemory's key generator page (mymemory.translated.net) | Generate a new key with your user name and password | Nothing more to do: the new key takes the place of the old one |

A **custom OpenAI-compatible endpoint** gets its key from whoever runs that server: ask them for a new one. **Ollama** and other models that run on your own computer use no key.

Providers rename their menus from time to time. If a name above is no longer there, look for "API keys" in the provider's account settings; the three steps stay the same.

### Clear away old copies

Replacing a key makes old copies of it harmless. It is still tidier, and safer for any key you did not replace, to delete the old files:

- **On another computer:** look for `api-keys.json` in the `settings` folder of the Supervertaler data folder there (`C:\Users\<you>\Supervertaler\settings\`, unless the folder was moved) and delete it. Updating Supervertaler on that computer does the same by itself at the next start.
- **In a cloud service:** open the service's website and look in the same folder there, and also in its recycle bin and its version history, which often keep deleted files for weeks.
- **In backups:** an old backup still holds the file. You usually cannot take one file out of a backup, which is one more reason to replace the keys instead of hunting for copies.
- **Anywhere you sent the folder:** a zip in your sent mail, a copy on a USB stick.

## A second computer or another Windows account

Because the lock belongs to your Windows sign-in on one computer, the locked keys cannot travel. On a second computer, or under another Windows account on the same computer, **paste each key in once**, in any Supervertaler product. From then on that computer has its own locked copy, shared by the Supervertaler products on it.

This is also true when your data folder is synced between two computers: the folder no longer carries the keys, so each computer keeps its own.

Use the same key on both computers if you like; a provider does not mind. If the provider no longer shows you the key in full, make a new one there for the second computer.

If you have used a recent version of Supervertaler on the other computer before, it will usually have locked its own copy of your keys already, and you will notice nothing.

## "Can't be read on this computer"

You may see this under a key box:

> Your Anthropic key can't be read on this computer – it was saved under another Windows sign-in, or your Windows password was reset. Paste the key in again; nothing else is affected.

or this, when you start an AI action:

> Can't use your Anthropic key – it can't be read on this computer (saved under another Windows sign-in, or your Windows password was reset). Paste it in again in Settings.

It means the key is there, but Windows will not open the lock for you. The usual causes:

- **Your Windows password was reset** by an administrator or with a recovery tool. (Changing your own password in the normal way does not cause this.)
- **You are signed in under another name** than the one that saved the key.
- **The file came from somewhere else:** it was restored from a backup after Windows was reinstalled, or copied from another computer.

**What to do:** paste the key in again, in the product's settings. If you no longer have it, make a new key at the provider and delete the old one there, as in [How to replace a key](#how-to-replace-a-key). Your other keys and settings are not affected.

Supervertaler never sends a provider an empty or older key in place of one it cannot read, and it keeps the unreadable copy until you paste a new key over it, because some causes pass by themselves: a company network that cannot be reached yet after a password reset, for example.

If the locked file itself is damaged, Supervertaler does not delete it. It sets the file aside in the same folder under a name like `api-keys.locked.damaged-20261229-101500.json`, starts a new one, and asks you to paste your keys in again.

## For teams, and anyone who hands out keys in a file

A company that gives its translators a key, or anybody who would rather set keys up with a file than by pasting, can still use a plain `api-keys.json`:

1. Put the file in the `settings` folder of the Supervertaler data folder (`C:\Users\<you>\Supervertaler\settings\api-keys.json`, unless the data folder was moved).
2. Start any Supervertaler product. It takes the keys in, locks them to that computer and Windows sign-in, and removes the file.

The file is ordinary text, one line per provider:

```json
{
  "claude": "the Anthropic key goes here",
  "openai": "the OpenAI key goes here",
  "deepl": "the DeepL key goes here"
}
```

The names to use are `claude` (Anthropic), `openai`, `gemini`, `grok` (xAI), `mistral`, `deepseek`, `openrouter`, `deepl`, `google` (Google Translate, not Gemini) and `microsoft` (Microsoft Translator).

Things to know:

- **The file's key wins.** If the computer already has a different key saved for a provider, the one from the file replaces it, and the notice says which: "It replaced the Anthropic key saved on this computer with the one from the file."
- **An old file that comes back does the same.** If an `api-keys.json` from long ago returns to the data folder, because a backup was restored or a second computer synced after a long time offline, its keys replace the ones saved on this computer at the next start. The notice tells you. Paste the current key in again, and delete the stray file where it came from.
- **A read-only file** is taken in, but cannot be removed. The notice says so; delete the file yourself.
- **A file with a mistake in it** (a missing quotation mark, say) is left where it is and reported, and so is a file that gives two different keys for one provider under two names, such as `anthropic` and `claude`. Correct the file, or delete it.
- **The file is readable text for as long as it exists.** Send it by a route you trust, and delete your own copy and the message it travelled in once it has done its work.

## Messages you may see

The words are the same in all four products. The provider's name, the number of keys and the file's path (shown here as *path*) change to fit; a message about one key says "key" where these examples say "keys".

| Message | What it means, and what to do |
|---|---|
| **New: your API keys are now stored more safely.** Until now they were also kept as readable text in your Supervertaler data folder. They are now kept only on this computer, encrypted and locked to your Windows sign-in. Your 8 keys were moved and the old file was removed. Nothing changes in how you work. | The move went well. See [Your keys were moved](#your-keys-were-moved). |
| If your data folder has ever been synced, shared or copied to another computer or a cloud service, the old file may still exist there, so it is worth replacing those keys at the provider. | Shown with any notice that keys were moved. See [Should I replace my keys?](#should-i-replace-my-keys) |
| It replaced the Anthropic key saved on this computer with the one from the file. | Added to a notice when a key from an `api-keys.json` took the place of a different key already saved here. If that was not intended, paste the right key in again. See [For teams](#for-teams-and-anyone-who-hands-out-keys-in-a-file). |
| **The old API key file could not be removed.** Your 2 keys are now kept on this computer, encrypted and locked to your Windows sign-in, and are used from there. The old file, which holds them as readable text, could not be removed (*reason*): *path*. Supervertaler tries again at its next start; you can also delete the file yourself. | Your keys are safe and in use. Only the clearing up failed, usually because the file is read-only or another program has it open. Delete the file yourself. |
| **Your API key file could not be read completely.** The file *path* is not a valid API key file, so it has been left where it is. The 2 keys found in it are now kept on this computer, encrypted and locked to your Windows sign-in. Check the file, then delete it. | The `api-keys.json` has a mistake in it. The keys that could be made out were taken in. Check that none is missing in your settings, then delete the file. |
| **Your API key file could not be read completely.** The file *path* is not a valid API key file, so it has been left where it is. Correct it, or delete it if you no longer need it. | As above, but no key could be made out, so nothing was taken in. |
| **Your API key file holds two different keys for the same provider.** The file *path* holds two different keys for Anthropic (written as "anthropic" and "claude"), so it has been left where it is and neither has been moved. Take out the one you do not use. The other 2 keys in it are now kept on this computer, encrypted and locked to your Windows sign-in. | Supervertaler cannot tell which of the two you mean, so it took neither. Open the file in Notepad, delete the line you do not want, save, and start the product again. |
| **Your API keys could not be moved to safer storage.** They are still kept as readable text in *path* and are still used from there, so nothing changes for now. Supervertaler tries again at its next start. Reason: *reason*. | Nothing was lost and your keys still work, but they are not locked yet. Close the other Supervertaler products and start again. If it keeps happening, send the reason to support. |
| The file holding your locked API keys was damaged and has been set aside as *path*. Please paste your keys in again. | See ["Can't be read on this computer"](#cant-be-read-on-this-computer). |
| Your Anthropic key can't be read on this computer – it was saved under another Windows sign-in, or your Windows password was reset. Paste the key in again; nothing else is affected. | Shown under the key box. See ["Can't be read on this computer"](#cant-be-read-on-this-computer). |
| Can't use your Anthropic key – it can't be read on this computer (saved under another Windows sign-in, or your Windows password was reset). Paste it in again in Settings. | The same, shown when an AI action needs the key. Nothing was sent to the provider. |
| Can't use your Anthropic key – the API key file *path* could not be read (another program has it open, or you have no permission to read it). Try again in a moment. | An `api-keys.json` is in the data folder but cannot be opened just now, often because a sync program is busy with it. Try again shortly. |
| Your Anthropic key could not be saved, so the key used before is still in use. | The key you just entered was not saved, usually because another Supervertaler product had the key file open at that moment. Close the other products and save again. With a first key for a provider, the message ends after "saved". |
| Saved on this computer only, locked to your Windows sign-in. | Not a problem: a reminder under the key box of where the key is kept. On a Mac: "Saved in your Mac's Keychain." |
| Your Mac's Keychain isn't available to Supervertaler, so your keys stay in Supervertaler's settings file as before. | Workbench on a Mac or on Linux found no safe place for the keys, so nothing was moved. See [On a Mac or on Linux](#on-a-mac-or-on-linux-workbench). |
