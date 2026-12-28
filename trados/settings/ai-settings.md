---
title: "Ai Settings"
---

Configure the AI provider, model, and context options used by the Supervertaler for Trados plugin.

## Accessing AI settings

Open the plugin **Settings** dialogue and switch to the **AI** tab.

## Provider selection

Choose one of the supported AI providers:

| Provider | Models | Where to get a key |
|----------|--------|--------------------|
| **OpenAI** | GPT-6.3 Astra, GPT-6.2 Sol (the default), GPT-6 Luna | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| **Claude (Anthropic)** | Claude Haiku 5.5, Claude Sonnet 5.6 (the default), Claude Opus 5.6, Claude Fable 5.2 | [console.anthropic.com](https://console.anthropic.com) |
| **Gemini (Google)** | Gemini 3.8 Flash (the default), Gemini 3.5 Flash-Lite, Gemini 4 Carbon | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| **Grok (xAI)** | Grok 4.3 | [console.x.ai](https://console.x.ai) |
| **Mistral AI** | Mistral Large, Mistral Small | [console.mistral.ai](https://console.mistral.ai) |
| **DeepSeek** | DeepSeek V4 Pro, DeepSeek Flash (V4.1) | [platform.deepseek.com](https://platform.deepseek.com) |
| **[OpenRouter](#openrouter)** | 200+ models from all major providers, one key | [openrouter.ai/keys](https://openrouter.ai/keys) |
| **Ollama (Local)** | Runs models on your own machine | No key needed |
| **Custom (OpenAI-compatible)** | Any OpenAI-compatible API | From whoever runs the endpoint |

:::note
You only need one provider to get started. If you would rather not manage several accounts, **OpenRouter** gives you access to models from all of the above with a single key.
:::

**The OpenAI models** (from v18/19.20.213) are the three OpenAI names as its starting points, most capable first: GPT-6.3 Astra ($8 / $40 per million tokens), GPT-6.2 Sol ($2 / $10) and GPT-6 Luna ($0.10 / $0.50), all with a 1M-token context. GPT-6.2 Sol is the default for a new installation. Versions 199 to 212 list GPT-6 Astra and GPT-6.1 Sol instead, and earlier versions GPT-5.6 Sol, Terra and Luna and GPT-5.4 Mini; if you have one of those selected, it keeps working and is still costed. GPT-5 and GPT-5 Mini, which OpenAI shut down on 11 December 2026, move to OpenAI's own replacements, GPT-6.2 Sol and GPT-6.1 Terra. In the AI Assistant chat, GPT-6.3 Astra and GPT-6.2 Sol can use the [Studio Tools](/trados/ai-assistant/studio-tools/) lookups with your own OpenAI key or through OpenRouter. GPT-6.1 Sol can use the [Studio Tools](/trados/ai-assistant/studio-tools/) lookups from v18/19.20.201, with your own OpenAI key: OpenAI lets it use tools only through its newer Responses API, which Supervertaler now uses for this model's chat. Supervertaler asks OpenAI not to store those conversations, and the chat shows the tokens OpenAI reports, its reasoning included. Through OpenRouter, and in v18/19.20.199 and 200, it answers without the lookups, while the current segment, its terms and its TM matches still go with every message.

**The Gemini models** (from v18/19.20.213) are Gemini 3.8 Flash, Gemini 3.5 Flash-Lite ($0.30 / $2.50 per million tokens) and Gemini 4 Carbon, Google's strongest reasoning model ($4 / $20), all with a 1M-token context. Gemini 3.8 Flash is the default. It costs $0.75 / $3.75 until 31 December 2026 and $1.50 / $7.50 from 1 January 2027; Supervertaler already counts it at the January price, so until then the cost it shows is twice what Google charges. Gemini 4 Argon, listed from v18/19.20.203 to 212, is retired: from 15 December 2026 Google sends its requests to Carbon at the same price, and Supervertaler moves a saved Argon to Carbon. Gemini 2.5 Pro and 2.5 Flash, which Google shut down on 1 December 2026, move to Gemini 3.8 Flash and 3.5 Flash-Lite. Gemini 3.1 Pro (Preview), listed before v18/19.20.203, keeps working and is still costed.

**The Claude models** (from v18/19.20.209) are Anthropic's four current models, cheapest first: Claude Haiku 5.5 ($0.10 / $0.50 per million tokens), Claude Sonnet 5.6 ($2 / $10), Claude Opus 5.6 ($4 / $20) and Claude Fable 5.2 ($8 / $40). Sonnet 5.6 is the default for a new installation. Up to v18/19.20.216 the list has Sonnet 5.5 and Opus 5.5, at the same prices; if you chose one of those, it stays chosen and keeps working. Anthropic keeps what you send to Opus 5.6 and Fable 5.2 for 30 days, unless your organisation has an arrangement with Anthropic that says otherwise. Haiku 5.5 is new in this list: it is meant for the **Light tasks** list below, not for translating whole documents. On a request whose prompt is over 100,000 tokens, Haiku 5.5 costs five times as much, and Supervertaler's cost figures do not yet take that into account: for such a request they show too little. A light task never comes near that size. Earlier versions list Sonnet, Opus and Fable only.

## A model per kind of task (from v18/19.20.209)

Under **Provider** there are three model lists, in order of how powerful a model the work needs:

| List | What uses it |
|------|--------------|
| **Light tasks** | Small mechanical requests: [FuzzyFixer](/trados/fuzzyfixer/), [AutoTagger](/trados/autotagger/), Add term with abbreviation, choosing articles from a large memory bank, and AutoPrompt's two short helper questions |
| **Translation** | Batch Translate, Translate active segment (Alt+T), Chat, QuickLauncher prompts, the AI Proofreader and FigureLens. This is the list that was called **Model** until v18/19.20.208 |
| **AutoPrompt** | Writing your project prompt with [AutoPrompt](/trados/generate-prompt/) |

So you can translate with a strong model, repair fuzzy matches with a cheap one, and let the strongest write the prompt that every segment is then translated with.

* **Nothing changes until you choose.** Light tasks and AutoPrompt start on their first entry, **Follow Translation**, with your Translation model in brackets. While a list stands on that entry, it uses whatever Translation is set to: change Translation and it changes with it. To keep a list on one model whatever Translation does, pick that model from the entries below it.
* **The lists offer the models of the provider you have selected.** One API key, and your text goes to one company.
* **Each provider remembers its own three choices.** Switch from Claude to Gemini and back, and Claude's choices are as you left them.
* **The model menus on the Batch Operations tab and under the chat change Translation only.**
* **Fetch list**, **Show all models** and **Model ID** belong to Translation, as before. A model you fetched also appears in the other two lists when Show all models is ticked.
* **With Ollama or a custom OpenAI-compatible endpoint** the Light tasks and AutoPrompt lists are greyed out: one server, one model.
* **If a model you chose is later withdrawn by the provider**, those requests use your Translation model, and the list shows Follow Translation again.

### When a cheap model for Light tasks pays

A provider's prompt cache belongs to one model. FuzzyFixer on the same model as Alt+T reuses the memory bank that Alt+T has just cached. On another model its first repair pays for the bank once, and the following ones are cheap. As a rule of thumb from list prices: if you translate with Opus or Fable, a small model for Light tasks pays from the second or third repair; if you translate with Sonnet, from about the eighth repair within an hour. The other light tasks share no cache with anything, so a cheaper model there only saves.

### How good is a small model at repairs

In a test of 30 invented English-Dutch fuzzy repairs (November 2026: word changes, numbers, added and removed clauses, and six cases with tags), Claude Haiku 4.5 matched Sonnet 5.5 and Opus 5.5 for a third of Sonnet's cost. Claude Haiku 5.5 got 27 of the 30 like the expected repair, with all tag cases right, for less than one cent; it made two slips the larger models did not (an article left out, an informal *je* where the sentence used *u*). Short technical sentences only, with no memory bank or termbase. You see every repair in the FuzzyFixer window before it is written.

### Getting your first key

1. Pick a provider from the table above and follow its link.
2. Create an account and generate an API key. Most providers require billing details before a key will return anything; the free tiers that do exist are usually rate-limited rather than free-forever.
3. Copy the key **immediately** – most providers show it only once.
4. Paste it into the **API key** field below, then use **Test Connection** to confirm it works before you rely on it mid-job.

Keys are stored locally in your Supervertaler data folder and are only ever sent to the provider's own API endpoint. See [Privacy](/trados/privacy/) for what does and does not leave your machine.

:::caution
An API key is a billing credential. Anyone who has it can spend money on your account. Do not paste one into a shared prompt, a support ticket, or a screenshot – and if you think one has leaked, revoke it from the provider's console rather than just replacing it here.
:::

## API key

Enter the provider's API key here. **Test Connection** checks it with a small call. **Copy**, next to the box, copies the key as it is without showing it *(from v18/19.20.210)*; a hidden key can't be copied with Ctrl+C.

### One key file for every product (from v18.20.187)

Keys are kept in one file shared by Supervertaler for Trados, Supervertaler for memoQ and Supervertaler Sidekick: `settings\api-keys.json` in your Supervertaler data folder, one line per provider, in plain text. Whatever you type here is written to that file, and the other products read it, so a key pasted once works everywhere. The file is filled from the plugin's existing keys the first time it is missing, so nothing needs retyping after the update. You can also edit it in Notepad.

The key box says so when a key plainly belongs to another service. Each provider's keys have a recognisable start: Anthropic `sk-ant-`, OpenAI `sk-` or `sk-proj-`, Gemini `AIza`, xAI `xai-`, OpenRouter `sk-or-`.

### Keys locked to this computer (from v18.20.204)

Each key is now also kept in your Windows profile, in `%APPDATA%\Supervertaler\api-keys.locked.json`, locked by Windows so that it opens only for your Windows account. The data folder's `api-keys.json` is still written as before, so Supervertaler for memoQ, Sidekick and older versions keep working; a later version will stop keeping keys in the data folder. There is nothing to do: your existing keys, including those of your custom endpoints, are locked when Trados Studio starts, and renaming an endpoint takes its key with it.

### "Can't be read on this computer"

A key that Windows will not unlock for you – one saved under another Windows sign-in, or one stored before an administrator reset your Windows password – is never shown as an empty box or sent to the provider. AI Settings says so under that provider's key box (or the endpoint's):

> Your Anthropic key can't be read on this computer – it was saved under another Windows sign-in, or your Windows password was reset. Paste the key in again; nothing else is affected.

An AI action that needs the key stops with "Can't use your Anthropic key – it can't be read on this computer…" instead of calling the provider. Paste the key in again and click **OK**. Until you do, the unreadable copy is kept: some causes pass by themselves, such as a company network that cannot be reached yet after a password reset.

If the file holding the locked keys is ever damaged, Supervertaler keeps a copy of it beside the original (`api-keys.locked.damaged-…json`) and says so under the key box, asking you to paste your keys in again. While this version still keeps your keys in the data folder as well, they are locked again from there by themselves, so in practice only a key that an AI action reports as missing needs pasting.

## Model selection

A dropdown showing a curated list of recommended models for the selected provider.

### The short list, and all models (from v18.20.187)

By default the dropdown is a short list: the few models worth recommending for translation work, each with a one-line verdict. It is kept current with every release, and a model that has been superseded is removed from it rather than left in with a warning.

Tick **Show all models** beside the dropdown to see everything the provider offers as well. Click **Fetch list** to ask the provider for its current list, using the API key in the box (it need not be saved yet) – Anthropic, OpenAI, Gemini, Mistral, DeepSeek, xAI, OpenRouter, Ollama and custom OpenAI-compatible endpoints all publish one. Fetching switches **Show all models** on. Models not in the short list appear with the provider's own name for them; dated snapshots and models that are not for translating text (speech, image, transcription, embeddings) are left out. The fetched list and the tick box are remembered across restarts, and the Batch Operations and chat model menus and [SuperBench](/trados/superbench/) follow them.

This is the way to use a model released after your plugin build: click **Fetch list**, pick it, OK.

### Model ID

Below the dropdown is an optional **Model ID** field. To use a model that isn't in the curated list – a brand-new release, a preview model, or an OpenRouter router such as `openrouter/free` – type its exact model ID here. When filled, it overrides the dropdown selection; leave it blank to use the model picked from the dropdown.

The field is available for every cloud provider. If you reopen Settings and a saved model isn't in the curated list, it is shown back in the Model ID field.

## Ollama endpoint

When using Ollama as the provider, this field sets the local endpoint URL. Defaults to:

```
http://localhost:11434
```

Change this only if you are running Ollama on a different port or a remote machine.

## DeepSeek

[DeepSeek](https://platform.deepseek.com) is a Chinese AI lab offering high-quality models with competitive pricing.

To use DeepSeek directly:

1. Create an account at [platform.deepseek.com](https://platform.deepseek.com)
2. Go to **API Keys** and create a key
3. In Supervertaler, select **DeepSeek** as the provider and paste your key

From v18/19.20.213 the list offers **DeepSeek Flash (V4.1)**, DeepSeek's current Flash model, in place of DeepSeek V4 Flash, which DeepSeek has retired; a saved V4 Flash moves to it. Supervertaler counts DeepSeek at its peak-hour price, so outside peak hours, when DeepSeek charges half, the cost it shows is twice the bill.

DeepSeek models are also available via [OpenRouter](#openrouter) if you prefer a single-key setup.

## Custom OpenAI-compatible provider

For providers that expose an OpenAI-compatible API (e.g., Azure OpenAI, together.ai, internal LLM gateways, local inference servers), configure these fields:

| Field | Description |
|-------|-------------|
| **Endpoint** | The base URL for the API (e.g., `https://your-server.com/v1`) |
| **Model** | The model identifier to use (e.g., `llama-3-70b`) |
| **API Key** | The authentication key for this endpoint |

### Claude through a custom provider: prompt caching

*From v18/19.20.212.* Some providers that offer an OpenAI-compatible API pass requests on to Claude: Cortecs, for example, an EU-based service that lets you choose where Claude runs. When the **Model** contains `claude` (such as `claude-sonnet-5:latest` on Cortecs), Supervertaler marks the shared part of each prompt for Claude's cache, as it does for Claude directly and through OpenRouter. Batch Translate, Translate active segment (Alt+T) and the AI Assistant chat then pay a fraction of the normal price for it from the second request on. See [Prompt caching](/trados/ai-cost-guide/#prompt-caching).

For Cortecs, set **Endpoint** to `https://api.cortecs.ai/v1`. Whether caching works also depends on where the provider sends Claude: on Cortecs it works through Amazon Bedrock, so if the provider can be chosen, choose that one.

* **A provider that does not accept the marking** answers the first request with an error. Supervertaler then sends the same request again without it, and sends the rest of that run or chat without it too, so nothing fails.
* **Models whose name does not contain `claude`** are sent no marking. Providers that cache by themselves still give their discount.
* **Costs.** Supervertaler does not know a custom provider's prices, so the Reports tab shows an upper limit, with the cached tokens counted at Claude's reduced rate. The provider's own dashboard has the exact amount.

### Managing multiple endpoints

You can configure more than one custom endpoint and switch between them without re-entering credentials. Each endpoint is stored as a named **profile** in the **Profile** dropdown.

| Button | Action |
|--------|--------|
| **+** | Add a new endpoint (starts as "New Endpoint 1", "New Endpoint 2", etc.) |
| **−** | Remove the currently selected endpoint |
| **✎** | Rename the currently selected endpoint |

Names are free-form labels – use whatever makes sense for your workflow (e.g. `Azure Production`, `Internal gateway – Mistral Large`, `Local Ollama`). Names must be unique within the list. Renaming is a UI-only change: the endpoint URL, model, and API key all stay attached to the same profile.

## OpenRouter

[OpenRouter](https://openrouter.ai) is an API gateway that gives you access to 200+ models from OpenAI, Anthropic, Google, Mistral, Meta, and many others – all through a single API key. Instead of managing separate keys for each provider, you sign up once at OpenRouter and use one key for everything.

### Getting started

1. Create a free account at [openrouter.ai](https://openrouter.ai)
2. Go to **Keys** and create an API key
3. In Supervertaler, select **OpenRouter** as the provider and paste your key

### Curated model list

The model dropdown includes a curated selection of the best models for translation (as of v18/19.20.199; earlier versions show older models):

| Model | Description |
|-------|-------------|
| **Claude Sonnet 5.6** | Recommended – newest Sonnet, near-Opus quality at Sonnet cost, 1M context |
| **Claude Opus 5.6** | Premium – Anthropic's newest Opus, 1M context. Top choice for hard legal/technical work |
| **Claude Fable 5.2** | Maximum capability – Anthropic's most capable model, at double Opus pricing |
| **GPT-6.3 Astra** | OpenAI's most capable model, 1M context. For the hardest work when cost is secondary |
| **GPT-6.2 Sol** | OpenAI's balance of quality and cost, 1M context |
| **GPT-6 Luna** | OpenAI's cheapest – for high-volume work |
| **Gemini 3.8 Flash** | Google's newest Flash – strong quality at low cost, 1M context |
| **Gemini 4 Carbon** | Google's strongest reasoning model, 1M context (from v18/19.20.213; Gemini 4 Argon from v18/19.20.203, Gemini 3.1 Pro before that) |
| **Gemma 4 31B** | Open-source – strong multilingual quality, 256K context |
| **Gemma 4 26B MoE** | Open-source – near-31B quality at a fraction of the cost |
| **Mistral Small 4** | Very fast and cheap – good multilingual support |
| **DeepSeek V4 Pro** | DeepSeek flagship – strong multilingual, competitive pricing |
| **DeepSeek V4.1 Flash** | DeepSeek fast – great for high-volume translation |

Qwen 3.8 27B (Free) left the list in v18/19.20.213: OpenRouter has withdrawn its free route. If you had it selected, Supervertaler moves you to the same model at its paid price ($0.06 / $1.96 per million tokens, charged by OpenRouter) and says so once, in the AI Assistant chat, the next time the AI Assistant opens. To use a different model, choose one here.

### Using any OpenRouter model

OpenRouter exposes far more models than the curated list above. There are two ways to use one that isn't listed:

- **Pick it from the full list.** Click **Fetch list** beside the model dropdown: every model OpenRouter offers is added to the dropdown, and to the model lists in Batch Operations, the chat and [SuperBench](/trados/superbench/). This is the way to test an OpenRouter model in SuperBench.
- **Type its ID.** Enter its exact model ID in the **Model ID** field (see [Model selection](#model-selection)) – for example, `deepseek/deepseek-r1`, or a router such as `openrouter/free`. This sets the model for Batch Translate and the chat, but SuperBench does not read it.

Browse all available models at [openrouter.ai/models](https://openrouter.ai/models).

### Pricing

OpenRouter adds a **5.5% platform fee** on top of the underlying provider's token price. For example, if Claude Sonnet 5.6 costs $2/$10 per million tokens at Anthropic, it costs approximately $2.11/$10.55 through OpenRouter. For a typical 5,000-word translation costing $0.50, the OpenRouter fee adds less than 3 cents.

:::note
OpenRouter also offers some **free models** (marked with "Free" in the dropdown). These have no API cost at all – they are rate-limited but perfectly usable for testing or light workloads.
:::

## Context layer options

These options control what additional context is included in AI prompts. The settings are split into two groups depending on which features they apply to.

### Which settings apply where

| Setting | Chat & QuickLauncher | Batch Operations |
|---------|:--------------------:|:----------------:|
| Termbases in AI prompts | Yes | Yes |
| Include full document content *(from v18/19.20.208 a tick box on each tab, not in AI Settings; see below)* | Chat tab | Batch Operations tab |
| Max segments | Yes | Yes |
| Include term definitions and domains | Yes | Yes |
| Log prompts to Reports | Yes | Yes |
| Include TM matches | Yes | AutoPrompt only |
| Surrounding segments | Yes | No |

### Context layers (Batch operations, Chat and QuickLauncher)

These settings apply to **all** AI features – Chat, QuickLauncher, Batch Translate, and Batch Proofread.

#### Include full document content

*(From v18/19.20.208 this is no longer a tick box in AI Settings.)* There are now two tick boxes, both labelled **Include full document content in AI context**, each on the tab where you use it:

| Where the tick box is | What follows it |
|-----------------------|-----------------|
| On the **Chat** tab of the Supervertaler Assistant, in a strip just above the box you type in ([Chat](/trados/ai-assistant/chat/#include-full-document-content-in-ai-context-from-v181920208)) | Chat and QuickLauncher |
| On the **Batch Operations** tab, directly under **Send TM matches to the AI** ([Batch Operations](/trados/batch-operations/#include-full-document-content-in-ai-context-from-v181920208)) | Batch Translate, Batch Proofread, Translate active segment (`Alt+T`), Clipboard Mode, **👁 Preview prompt** and SuperBench |

Both start with the value your one setting had, so nothing changes until you untick one of them. After that, each keeps its own value. AI Settings shows a note saying that the tick box is now on the two tabs. [AutoPrompt](/trados/generate-prompt/) follows neither tick box: it always reads the whole source text to write its prompt.

Why two: sending the whole document with every request costs input tokens. In Chat you ask many small questions, and the document goes along with each of them; a batch run benefits from it. Each can now be set for what you use it for.

Before v18/19.20.208 this was one tick box here in AI Settings, and it decided for all of these features at once.

When enabled, all source segments in the current document are sent to the AI so it can determine the document type (legal, medical, technical, marketing, etc.) and provide context-appropriate assistance. This uses more tokens but greatly improves response quality – the AI can tailor its terminology and style to the specific type of document you are translating.

For very large documents, the content is automatically truncated to the configured maximum. The truncation preserves the beginning and end of the document (first 80% + last 20%).

For Batch Operations, the document content is included once in the system prompt (shared across all batches), so the AI knows what kind of document it is translating even when processing individual batches of segments.

#### Max segments

The maximum number of source segments to include in the AI prompt when document content is enabled. Default: **500**. Range: 100–2000.

Increase this for very large documents where you want the AI to see more content. Decrease it if you want to reduce token usage.

:::note
From v18/19.20.208 this setting is always available, and it applies to both **Include full document content in AI context** tick boxes: the one on the Chat tab and the one on the Batch Operations tab. One exception, as before: [Batch Proofread](/trados/ai-proofreader/) sends the whole document, source and translation, without this limit, because checking consistency needs all of it. Before v18/19.20.208 it was greyed out while the tick box in AI Settings was unticked.
:::

#### List numbering as structure context (from v18.20.188; always on from v18.20.189)

Word numbers claims, letters steps and bullets lists as paragraph properties, not as text. The segment grid never contains the `a)` or the `9.`, and until v18.20.188 neither did anything the AI received. On a patent, that means the model reads six unlettered steps and can conclude the source forgot to letter them – on a real document it translated "steps a. to f." faithfully and then flagged it as a possible source defect, a note that would have reached the client.

Batch Translate, Translate Segment, Clipboard Mode and SuperBench prefix the first segment of every numbered paragraph with the marker Word renders, inside a sentinel: `[#e)]het fixeren…`, `[#9.]Werkwijze…`, `[#•]een behuizing…`. A rule in the plugin's own preamble tells the model that this is structure – use it to resolve cross-references and keep list items parallel, never translate it, never include it in the output. The rule ships with every request, including prompts you wrote yourself and AutoPrompt's, because it lives in the plugin and not in a prompt template. **Preview prompt** shows exactly what goes out.

The markers come from the original Word file that Studio keeps inside the sdlxliff, and are computed for the whole document at once, so a list that restarts at claim 11 reads `11.` and lettered steps that continue from one claim into the next keep counting – exactly as Word shows them. The batch log says how many markers were found and how many segments in the run carry one.

Two safety nets: anything the model echoes back in a target is removed before the segment is written and logged in the batch log, and the TMX backup records the segment as Studio has it, without the sentinel. Files that are not Word documents, and Word files without any lists, get a one-line fallback rule instead: the numbering exists, is not in the text, and its absence is not a defect.

v18.20.188 shipped this behind a checkbox so the first real runs could be checked; they showed no marker reaching a target, so from v18.20.189 it is simply on and the checkbox is gone. If you ever need it off – say, to compare prompts – add `"structureContext": false` to the `aiSettings` block of `settings.json` in `<data folder>\trados\settings\` (by default `C:\Users\<username>\Supervertaler\trados\settings\`) while Studio is closed.

#### Include term definitions and domains

When enabled, term definitions, domains, and usage notes from your termbases are included alongside matched terminology in the AI prompt. This gives the AI deeper understanding of your terminology – for example, knowing that a term belongs to the legal domain or has a specific definition helps the AI use it correctly in both chat responses and batch translations.

#### Include termbases in AI prompt

Select which termbases are included in AI prompts. Terminology matches from enabled termbases are injected into the prompt to help the AI use the correct, approved terminology.

For [AutoPrompt](/trados/generate-prompt/), **TermScan** automatically filters the termbase to only terms that appear in the document's source text, keeping the prompt focused and within token limits.

:::caution
**Only enable termbases you trust.** The AI will follow your termbase entries even when they are wrong. If a termbase contains inaccurate, outdated, or low-quality translations, the AI will be forced to use them – producing worse results than if no termbase were enabled at all. Modern LLMs are remarkably good at choosing correct terminology on their own. When in doubt, disable termbases and add terms incrementally as you review the AI's output.
:::

### Context layers (mostly Chat and QuickLauncher)

These settings apply primarily to the **Supervertaler** chat window and **QuickLauncher** prompts. The exception is **Include TM matches**, which also feeds AutoPrompt – see the per-setting notes below.

#### Include TM matches

The behaviour of this checkbox depends on which feature is asking for context:

- **Chat and QuickLauncher (live TM lookups).** When enabled, the AI gets translation memory matches – fuzzy and exact – for the active segment. This gives the AI reference translations from your project TMs to improve consistency.
- **AutoPrompt (Batch Operations).** When enabled, [AutoPrompt](/trados/generate-prompt/) samples up to 50 already-translated, human-confirmed segment pairs evenly from the active document and includes them in the meta-prompt as in-project reference translations. This includes 100% / exact matches that have been applied and confirmed, fuzzy-and-edited segments, and segments translated from scratch – any segment with a Translated, Approved, or Signed-off confirmation level qualifies. AutoPrompt does **not** do live TM lookups; it samples confirmed segments straight from the document.
- **Other Batch Operations (Translate, Proofread).** Unaffected by this checkbox. Batch Translate and Clipboard Mode have their own setting, **Send TM matches to the AI** on the Batch Operations tab, with the threshold below under [Lowest TM match to send](#lowest-tm-match-to-send). Batch Proofread works without TM reference pairs.

:::tip
**Tip for AutoPrompt users:** confirm a handful of segments you are happy with before clicking AutoPrompt. Even 10–20 confirmed segments give the AI meaningful style anchors to work from. Without any confirmed segments to sample, the generated prompt won't have in-project reference translations.
:::

#### Surrounding segments

The number of segments before and after the active segment to include as context. Default: **5** (five segments on each side). Range: 1–20.

This provides the AI with local context around the segment you are working on. It is also used for the `{{SURROUNDING_SEGMENTS}}` variable in [QuickLauncher prompts](/trados/settings/prompts/prompt-variables/).

:::note
Batch Operations do not use this setting because each batch already contains a group of segments that provide context for each other.
:::

:::tip
**Tip:** For the best results, enable all context options. The more information the AI has about your project, document, terminology, and previous translations, the more accurate and consistent its suggestions will be.
:::

### SuperMemory context

These two toggles control whether [SuperMemory](/trados/ai-assistant/super-memory/) content is included in the AI context.

#### Include SuperMemory knowledge base in AI context

When enabled, the AI reads the active bank's `brief.md`, `terminology.md` and `style.md` - plus the `_shared` bank of house defaults - before every translation, proofreading run and chat message. This gives it the _reasoning_ behind your decisions, not just the terms themselves. From v18/19.20.208 a project with no bank of its own gets the `_shared` bank on its own, and Translate active segment (Alt+T) sends the memory bank whether or not the Supervertaler Assistant pane has been opened.

:::caution
**Off by default.** SuperMemory is a power-user feature that most translators should opt into deliberately. The simpler workflow – TermLens termbases + the AI context options above – covers the majority of needs. Enable this toggle once you have a populated memory bank and want the AI to consult it.
:::

#### Use knowledge base when generating prompts (AutoPrompt)

When enabled, SuperMemory content is included in the [AutoPrompt](/trados/generate-prompt/) meta-prompt so that generated translation prompts reflect your established client conventions, terminology reasoning, and style guides. Only effective when "Include SuperMemory knowledge base in AI context" is also enabled.

## Prompt logging

### Log prompts and responses to Reports tab

When enabled, AI operations are logged to the **Reports** tab in the Supervertaler Assistant panel. Each log entry shows:

* The **feature and prompt name** (e.g. "QuickLauncher · Explain in Context")
* The **model used**, estimated **token counts**, **cost**, and **duration**
* Expandable sections for the **system prompt**, **messages**, and **response**

:::note
**Batch Translate** operations appear as a single consolidated entry showing the combined token count, cost, and total duration for the entire operation – regardless of how many sub-batches were processed.
:::

From v18/19.20.208 the entries are listed oldest first, with the newest at the bottom, and a request made with Translate active segment (Alt+T) is headed **Translate active segment**. See [Reports](/trados/reports/#the-order-of-the-cards-from-v181920208).

Click "Show system prompt...", "Show messages...", or "Show response..." to expand a section. Press **Escape** to collapse it. Use **Copy** to copy a single section, or **Copy all** to copy the full prompt details to your clipboard.

This is useful for:

* **Monitoring costs** – see exactly how many tokens each operation uses
* **Debugging prompts** – inspect the full text sent to the AI to understand its behaviour
* **Comparing models** – run the same prompt with different models and compare token usage

:::note
Prompt logging is off by default to keep the Reports tab clean. Enable it when you want to inspect or audit your AI usage. The entries in the Reports tab are cleared when Trados restarts. While the setting is on, each request and reply, with the text you sent, is also written to a daily file in `trados\logs\prompts` in your [Supervertaler data folder](/trados/data-folder/); files older than seven days are removed automatically.
:::

## Batch settings

Configure the **batch size** for the [Batch Translate](/trados/batch-translate/) feature. This determines how many segments are sent to the AI provider in a single request.

- A larger batch size is faster but uses more tokens per request
- A smaller batch size is more granular and easier to review

From v18.20.207 the same setting is also on the **Batch Operations** tab, as the **Batch size** box beside **Limit**, so you can choose it for a run without opening Settings. Changing it in one place changes it in the other. In Trados Studio 2024 and 2022 the box stops at 10, the most those versions take. The same goes for the box in Settings there. The setting is shared by all your Trados Studio versions: Studio 2024 or 2022 showing 10 does not lower a larger number you use in Studio 2026, unless you change the box yourself. A run's first log line gives the batch size it really uses.

### Lowest TM match to send

Batch Translate searches the project's translation memories and sends each segment's closest match to the AI as a reference to check, always together with the source sentence it was made for (see [Batch Translate](/trados/batch-translate/#ai-context-in-batch-translate)). This is the lowest match percentage worth sending. Default: **70%**, where Studio's own fuzzy band starts; below that a "match" agrees with the segment largely by accident and competes with your termbase for the AI's attention. Set it to 100 for exact matches only: a match for the same sentence with different numbers is then not sent either *(from v18/19.20.206)*. Clipboard Mode uses the same threshold from v18/19.20.198. **Send TM matches to the AI** on the Batch Operations tab turns the search off altogether. From v18/19.20.208 only memories that are **Enabled** and have **Lookup** ticked in Project Settings are searched; see [Which translation memories are searched](/trados/batch-translate/#which-translation-memories-are-searched-from-v181920208).

### Keep repetitions consistent in Batch Translate (from v18/19.20.201)

The AI translates every segment separately, so the same sentence can come back worded differently each time it occurs.

- **Ticked (the default):** every later occurrence of a sentence gets the translation of its first, across all the files in the run. A segment the run does not overwrite – a TM match, a locked segment – keeps its translation, and that is the one its empty repetitions get. If two such segments already disagree, nothing is changed and the log lists them. Nothing sent to the AI changes.
- **Unticked:** every segment keeps the AI's own translation.

A repetition is the same text exactly – same capitals, spaces (a non-breaking space is not an ordinary one) and tags. See [Repetitions get one translation](/trados/batch-translate/#repetitions-get-one-translation-from-v181920201). Segments that are similar but not the same are handled by [short-term memory](/trados/batch-translate/#short-term-memory-repeated-passages-across-batches-from-v181920207) *(from v18/19.20.207)*, which is always on and has no setting.

### Add the AI's [[TC: …]] notes as Trados comments (from v18/19.20.198)

When the AI needs to flag something in a segment – a defect in the source, a real ambiguity, an error it corrected in a 100% TM match, a deliberate departure from the termbase – it adds one short note at the end of that segment's translation, written as your comment to the client: `[[TC: …]]`. See [Translator comments](/trados/batch-translate/#translator-comments).

- **Unticked (the default):** the note stays at the end of the target, where you see it while you review. Remove it before you confirm the segment, or turn it into a comment yourself.
- **Ticked:** the note is taken out of the target and added to the segment as a Trados comment instead.

Applies to Batch Translate, Translate active segment (Alt+T) and Paste from Clipboard.

### Start Proofread comments with "AI proofreader (model):" (from v18/19.20.201)

With **Also add issues as Trados comments** ticked on Batch Operations, each issue the [AI Proofreader](/trados/ai-proofreader/#adding-issues-as-trados-comments-from-v181920201) finds is added to its segment as a Trados comment.

- **Ticked (the default):** the comment starts with "AI proofreader" and the model that found the issue, for example `AI proofreader (Claude Opus 5.6):`, so whoever gets the file can tell it from a colleague's comment.
- **Unticked:** the comment holds only the issue and the suggestion. Supervertaler then cannot tell its own comments from anyone else's, so a later proofreading run can add a second comment to a segment if it words the issue differently.

## Machine translation (SuperBench) (from v18/19.20.204)

The keys for the machine-translation engines that [SuperBench](/trados/superbench/#deepl-and-google-translate-from-v181920204) can set against your AI models. Each box has **Show** and **Test**.

| Engine | Key | Where to get one |
|---|---|---|
| **DeepL** | **DeepL key** | [deepl.com/pro-api](https://www.deepl.com/en/pro-api) – the free **Developer** plan comes with 1 million characters, once. Copy the key from your account's **API Keys** page. A key from DeepL's free plan ends in `:fx`. |
| **Google Translate** | **Google Translate key** | A Google Cloud API key with the **Cloud Translation API** turned on in its project. |

- **Shared with Sidekick.** The keys go into the same key file as every other provider's, under their own names, so a key entered in Sidekick appears here and the other way round. They are locked to your Windows sign-in like every other key.
- **Test** checks the key in its box without saving it. For DeepL it asks how much of your allowance is used, which costs nothing; for Google it translates one word. With an empty box, Test asks for a key instead of sending none.
- **A key that can't be read on this computer** – saved under another Windows sign-in, or after your Windows password was reset by an administrator – leaves its box empty with a note under it saying so. Paste the key in again. **OK** with the box left empty keeps the stored key.

---

## See Also

- [Prompts](/trados/settings/prompts/)
- [AI Cost Guide](/trados/ai-cost-guide/)
- [TermLens Settings](/trados/settings/termlens/)
- [Token Usage & Costs](/trados/usage-costs/)
