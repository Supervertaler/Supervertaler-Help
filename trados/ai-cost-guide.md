---
title: "AI Cost Guide"
---

This page explains how AI costs work in Supervertaler for Trados and how to keep them under control. It deliberately avoids quoting exact per-model prices – those change often, and Supervertaler already shows you the **real, current cost** of every operation in the **Reports** tab. For exact figures, see [Estimates vs actual cost](#estimates-vs-actual-cost) below.

:::note
AI provider costs are **separate** from your Supervertaler licence. You pay the AI provider directly for the tokens your requests consume. Supervertaler does not add any markup.
:::

### Estimates vs actual cost

The **Reports** tab shows **real billed token counts and cost** as reported by your provider's API – with cache-hit tokens broken out (e.g. `830,000 in (720,000 cached) / 32,000 out · $1.36`). When the cost has no `~` prefix, that's the actual amount your provider will charge. **This is the single best place to see what you're actually spending** – it's live, per-operation, and provider-reported.

The number is cache-aware:

* **Anthropic (Claude) native + OpenRouter → Claude**: real usage from `usage.input_tokens` + `cache_creation_input_tokens` + `cache_read_input_tokens`. Cache reads are billed at 0.1× the input rate (0.05× on Claude Opus and Sonnet 5.5 and 5.6, 0.025× on Claude Fable 5.1 and 5.2), cache writes at 1.25×, or 2× for the one-hour cache that Translate active segment (Alt+T) and Chat use from v18/19.20.208. See [Prompt caching](#prompt-caching) below.
* **Claude through a custom OpenAI-compatible provider** such as Cortecs *(from v18/19.20.212)*: the cached and written token counts the provider reports. Supervertaler does not know such a provider's prices, so the cost shown is an upper limit; the provider's own dashboard has the exact amount.
* **OpenAI**: real `prompt_tokens` and `completion_tokens` plus `prompt_tokens_details.cached_tokens` for the auto-cache discount (90–95% off cached input on the current models).
* **DeepSeek**: real `prompt_tokens` / `completion_tokens` with auto-cache (90% off cached input).
* **Gemini 2.5+**: real `usageMetadata` with implicit cache (90% off cached input; 95% off on Gemini 4 Argon, from v18/19.20.203, and Gemini 4 Carbon).

For these providers the in-app number is the authoritative billable figure (modulo any account-level credits or monthly minimums you may have).

The chars/4 estimate is still used as a fallback when the provider didn't return usage info – this affects Ollama (local, free anyway), some provider edge cases, and any response shape we couldn't parse. In those cases the cost still appears with a `~` prefix to flag it as an estimate.

If you want to cross-check against your provider's own dashboard:

| Provider                | Where to look                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| **Anthropic (Claude)**  | [platform.claude.com – Cost](https://platform.claude.com/workspaces/default/cost)         |
| **OpenAI (GPT)**        | [platform.openai.com – Usage](https://platform.openai.com/settings/organization/usage)    |
| **Google (Gemini)**     | [console.cloud.google.com – Billing reports](https://console.cloud.google.com/billing/)   |
| **xAI (Grok)**          | [console.x.ai – Usage](https://console.x.ai/team/default/usage)                           |
| **Mistral AI**          | [console.mistral.ai – Usage](https://console.mistral.ai/usage)                            |
| **OpenRouter**          | [openrouter.ai – Activity](https://openrouter.ai/activity)                                |
| **DeepSeek**            | [platform.deepseek.com – Usage](https://platform.deepseek.com/usage)                      |
| **Ollama**              | Free – local execution, no provider console.                                              |

The in-app number and the provider dashboard should agree to within rounding for any given run. If you see a meaningful gap, the most likely causes (in order) are: a provider-side credit or volume discount the in-app calculator can't see; the in-app pricing table being a little behind a recent rate change; or, for fallback (estimate) cases, the chars/4 heuristic over- or under-counting tokens for that particular language and content type.

### How costs are calculated

AI providers charge per **token** – a unit of text roughly equal to ¾ of a word. Costs depend on:

* **Input tokens** – the text you send (source segment, system prompt, terminology context)
* **Output tokens** – the text the model returns (translated segment, proofread text, generated prompt)

**Batch Translate** sends the segments in batches, 20 at a time unless you change the batch size, and the instructions, terminology and document text go with every batch. For a typical 5,000-word document (\~250 segments), the token usage works out roughly like this:

| Task                | Input tokens | Output tokens |
| ------------------- | ------------ | ------------- |
| **Batch Translate** | \~125,000    | \~8,000       |
| **AI Proofreader**  | \~140,000    | \~8,000       |
| **AutoPrompt**      | \~10,000     | \~2,000       |

These are estimates for a representative document – actual usage varies with segment length, terminology context size, and prompt complexity. Token counts like these are fairly stable; what changes is the **price per token**, which is why this guide points you to live figures rather than quoting them. Most of those input tokens are the same in every request, which is what [prompt caching](#prompt-caching) makes cheaper.

### Prompt caching

Most of what Supervertaler sends with each request is the same every time: the instructions, your custom prompt, your SuperMemory context, the terminology and the document context. Only the segments change. **Prompt caching** lets the AI provider keep that shared part after the first request and charge much less for it in the requests that follow.

**Where it's used.** Batch Translate, the AI Proofreader, Translate active segment (Alt+T) and, from v18/19.20.205, chat in the AI Assistant. All of them keep the shared part of the prompt exactly the same from one request to the next, so it can be cached. AutoPrompt and QuickLauncher prompts are one-off requests and are sent without caching.

**In the AI Assistant chat** (from v18/19.20.205), every message you send goes to the AI together with the instructions, your SuperMemory context, the document and the conversation so far. From the second message on, all of that is read from the cache, and only your new message and the details of the active segment – its position, the segments around it, its TM matches and its terms – are paid in full. When you move to another segment, those details and the conversation are sent again in full, but they are short; the document part is still read from the cache. When the AI uses a tool to answer, each step reads the one before it from the cache too.

**With Claude** (directly, through OpenRouter, or from v18/19.20.212 through a [custom OpenAI-compatible provider](/trados/settings/ai-settings/#claude-through-a-custom-provider-prompt-caching) such as Cortecs), Supervertaler marks the shared part of the prompt for Claude's cache:

* The **first** request pays extra on that part, to store it: 25% extra for the five-minute cache, and twice the normal input price for the one-hour cache.
* **Every request after that** reads it back for a tenth of the normal input price, or less: a twentieth on Claude Opus and Sonnet 5.5 and 5.6, and a fortieth on Claude Fable 5.1 and 5.2.
* **How long the cache lasts depends on the feature** *(from v18/19.20.208)*:

| Feature | Kept for | Storing it costs |
| --- | --- | --- |
| Translate active segment (Alt+T) | **One hour** after the last use | 2× the input price |
| Chat in the AI Assistant | **One hour** after the last use | 2× the input price |
| Batch Translate runs of more than one segment, Batch Proofread, SuperBench | **Five minutes** after the last use | 1.25× the input price |

Every request that reads from the cache starts the hour, or the five minutes, again. As long as you keep working, it stays available. Before v18/19.20.208 every feature used the five-minute cache.

A prompt shorter than Claude's minimum is simply not cached, and costs nothing extra.

**OpenAI, DeepSeek and Gemini (2.5 and later)** cache automatically, with no marker needed. Because Supervertaler keeps the shared part of the prompt the same, they give their cache discount too – see [Estimates vs actual cost](#estimates-vs-actual-cost) for the rates.

**Why an hour for Alt+T and Chat** *(from v18/19.20.208)*. When you translate segment by segment or ask questions in the chat, the next request often comes after a pause of more than five minutes: you were reading, checking a term, answering an email. With the five-minute cache, that next request paid the full price for everything again. With the one-hour cache the first request costs a little more (storing the shared part costs twice the normal input price instead of 1.25×), and every request after a pause of five minutes to an hour costs far less. In a batch run, a proofreading run and SuperBench the requests follow each other within seconds, so they keep the shorter, cheaper cache. This applies to Claude directly, to Claude models through OpenRouter and, from v18/19.20.212, to Claude through a custom OpenAI-compatible provider; other providers are unchanged.

:::note
**What Anthropic keeps, and for how long.** With the one-hour cache, Anthropic holds the cached part of your request – your document and memory bank among it – for up to an hour after the last use, instead of five minutes. It is kept for your account only and is not shared with anyone else. Through a gateway such as Cortecs, the cache is held by the service that runs Claude for the gateway (Amazon Bedrock, for example), in the region the gateway uses.
:::

**What makes it start over.** The cache only helps when the shared part is exactly the same. The next request pays the full price again (plus the cost of storing it, with Claude) after:

* a pause of more than an hour with Translate active segment (Alt+T) and Chat on Claude *(from v18/19.20.208)*, and of more than five minutes otherwise;
* a change of model, prompt or AI settings, or a switch to another SuperMemory bank;
* moving to another document, or starting a new batch run over different segments (each run sends only the terminology its own segments need).

**Seeing it work.** In the **Reports** tab, the number of tokens read from the cache appears next to the input count, e.g. `830,000 in (720,000 cached) / 32,000 out · $1.36`, and the cost already includes the discount. The [Token Usage & Costs](/trados/usage-costs/) log keeps cache reads and cache writes in separate columns, and from v18/19.20.208 the one-hour cache writes in a column of their own.

### How much will it cost?

There's a wide spread between models. As a rough mental model:

* **Local models (Ollama)** are **free** – they run on your own computer, with no API charges at all. The trade-off is that quality depends on your hardware, and they're generally less capable than cloud-hosted models. If you have a computer with 8+ GB of RAM, TranslateGemma 12B delivers surprisingly good results for free.
* **Budget cloud models** – the cheapest tier from each provider (e.g. GPT-6 Luna, Gemini 3.5 Flash-Lite, Mistral Small, DeepSeek Flash) – typically cost a small fraction of a cent per segment. They're excellent for routine, high-volume translation.
* **Flagship models** – Claude Opus 5.6, GPT-6.3 Astra, Gemini 4 Carbon and the like – can run roughly 10–100× the price of the budget tier. Reserve them for specialised content where the quality difference earns its keep.

To see what a model **actually** costs for your work, run one operation and check the **Reports** tab – it shows the real billed cost. For OpenRouter, expect the underlying provider's rate plus a small platform fee.

### Our recommendation

:::tip
**If you could only pick one model for everything – translation, proofreading, and chat – we would recommend Claude Sonnet 5.6.** It follows translation instructions precisely, handles terminology constraints well, is fast enough for batch operations, and delivers consistently high quality across legal, technical, and general content – at a cost that works out to a small fraction of a cent per segment.
:::

For budget-conscious batch work, **GPT-6 Luna** or **Gemini 3.5 Flash-Lite** offer excellent quality at a fraction of the price. For the absolute highest quality on specialised content, **Claude Opus 5.6** or **GPT-6.3 Astra** are worth the premium.

### Token pricing

Supervertaler's in-app cost figures come from a built-in per-token pricing table. Because provider prices change regularly, that table is occasionally a little behind a recent rate change – the **Reports** tab's provider-reported figures are always the authoritative ones. For the definitive current rates, check the provider's own pricing page:

[OpenAI](https://openai.com/api/pricing/) · [Anthropic](https://www.anthropic.com/pricing#anthropic-api) · [Google Gemini](https://ai.google.dev/gemini-api/docs/pricing) · [xAI](https://docs.x.ai/developers/models) · [Mistral](https://mistral.ai/technology/) · [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) · [OpenRouter](https://openrouter.ai/models)

### Tips for managing costs

* **Start with a budget model** – GPT-6 Luna, Gemini 3.5 Flash-Lite, or Mistral Small are excellent for routine translation at a fraction of the cost of a flagship.
* **Use premium models selectively** – reserve GPT-6.3 Astra, Claude Opus 5.6, or Gemini 4 Carbon for specialised content (legal, medical, patents) where the quality difference justifies the cost.
* **Try Ollama for zero cost** – if you have a computer with 8+ GB of RAM, TranslateGemma 12B delivers surprisingly good results for free.
* **Check your usage** – the **Reports** tab lists every AI call live with its token count and cost; the **[Token Usage & Costs](/trados/usage-costs/)** report totals your spend over time (by project, client, model or month) and exports it to CSV/Excel; and your provider's own console (see the [Estimates vs actual cost](#estimates-vs-actual-cost) table above) shows the authoritative billable figure.
* **Set a monthly budget** – give Supervertaler a soft monthly limit (Settings → AI Settings) and it will warn you before a batch once you've reached it. See [Token Usage & Costs](/trados/usage-costs/#monthly-budget).
* **Send the whole document only where it pays** – when **Include full document content in AI context** is ticked, the document goes along with every request, and that costs input tokens each time. From v18/19.20.208 there are two tick boxes: one on the **Chat** tab, just above the box you type in, for Chat and QuickLauncher, and one on the **Batch Operations** tab, under **Send TM matches to the AI**, for Batch Translate, Batch Proofread, Translate active segment (Alt+T), Clipboard Mode and SuperBench. Chat means many small questions, where the document is expensive; a batch run benefits from it. **Max segments** in [AI Settings](/trados/settings/ai-settings/#max-segments) limits how much of a long document is sent, for both. Before v18/19.20.208 there was one tick box for everything, in AI Settings.
* **Keep going when translating segment by segment** – from v18/19.20.198, Translate active segment (Alt+T) sends the same shared prompt every time, so a provider that caches prompts charges a tenth for it, or less, from the second segment on. With Claude, from v18/19.20.208, that holds as long as each segment follows within an hour (within five minutes before); a pause longer than that means the next segment pays full price again. See [Prompt caching](#prompt-caching) and [Translate Active Segment](/trados/batch-translate/#translate-active-segment-altt).

### Built-in cost protection

Supervertaler includes several safeguards to help you avoid unexpected costs:

#### QuickLauncher prompts are standalone

When you run a prompt from the QuickLauncher menu (Alt+Q), the prompt is sent on its own – **without the chat history**. This means a simple terminology query does not pay for a long conversation in the chat window. It does still carry the same background as a Chat message, including the whole document when **Include full document content in AI context** is ticked on the Chat tab; untick that box *(from v18/19.20.208)* if your QuickLauncher prompts do not need it.

#### Chat token budget

Regular chat messages include recent conversation history so the AI can follow your discussion: your last 10 to 13 messages. From v18/19.20.205 the oldest ones are dropped two exchanges at a time rather than one with every message, so the conversation keeps the same beginning for several messages and can be read from the [cache](#prompt-caching). Supervertaler also trims older messages when the history grows too large (\~50,000 tokens). This prevents costs from spiralling when previous messages contained large context blocks (e.g. full document content).

From v18/19.20.208, Supervertaler's own notices in the chat – the memory bank report, "Switched to memory bank …", "Prompt saved as …", the result of Harvest changes – are no longer sent to the AI and no longer count among those 10 to 13 messages. Before, each was sent with every later message and paid for as input tokens. See [Chat](/trados/ai-assistant/chat/#supervertalers-own-notices-are-not-sent-to-the-ai-from-v181920208).

#### Cost warning

If a Chat or QuickLauncher request is estimated to cost more than $0.50 in input tokens, a confirmation dialogue appears showing the estimated token count and cost. Batch Translate does not show this warning; for that, set a [monthly budget](/trados/usage-costs/#monthly-budget). You can cancel before the expensive request is sent.

<figure><img src="/.gitbook/assets/image (9).png" alt=""><figcaption></figcaption></figure>

:::note
**Keep an eye on the cost indicators.** Every AI response in the chat shows the estimated token count and cost. You can also review all prompts and their costs in the **Reports** tab.
:::

#### Choosing the right model

For everyday work – chat queries, terminology questions, QuickLauncher prompts – use **GPT-6 Luna** or another budget model. Reserve premium models like **GPT-6.3 Astra** or **Claude Opus 5.6** for AutoPrompt and complex tasks where the quality difference justifies the cost.

### See also

* [Token Usage & Costs](/trados/usage-costs/) – the persistent usage log, the Usage & Costs report, CSV/Excel export, and the monthly budget
* [AI Settings](/trados/settings/ai-settings/) – configure your API keys and choose a model
* [Batch Translate](/trados/batch-translate/) – translate segments in bulk
* [AI Proofreader](/trados/ai-proofreader/) – proofread translated segments
* [AutoPrompt](/trados/generate-prompt/) – generate translation prompts
* [Licensing & Pricing](/trados/licensing/) – Supervertaler subscription plans
