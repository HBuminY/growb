# SEO + GEO roadmap, 2027

Source: [SEO + GEO Yol Haritası 2027](https://seo-plus-geo-yol-haritasi-2027-zdbx.pages.grok.bot/), research date 12 December 2026. Read from the published page on that date.

This file records what that roadmap states. It is a synthesis of Google's guides and of 2024–2026 studies, ordered from the lever the author judges most important to the lever they judge least important. It is not a Google ranking formula.

The 0–10 scores are an editorial reading of the cited evidence. The roadmap says they are not a measured metric. Do not quote a score as if Ahrefs or Google published it.

Where a score and a Google page disagree, the Google page is the rule for Google Search. The score is the roadmap's judgment of how much the lever matters beside the others. Study numbers stay inside [measured results](09-measured-results.md).

## The order the roadmap argues for

One sentence from the page: SEO is still the base of GEO. The first three levers are content bots can see in the raw HTML, deep pages built on original data, and real brand mentions off the site. Those three decide visibility on Google and in AI answers. `llms.txt`, the keywords meta tag, and micro-tactics written only for AI come last.

Google's own guide, as the roadmap summarizes the December 2026 edition: AI Overviews and AI Mode have no extra requirement. They use the same index and the same ranking systems. The stronger emphasis in that edition is non-commodity content.

The roadmap's chart caption: the top-right of the plot is high for both Google SEO and frontier AI GEO. The top-left is mostly an AI lever. The bottom-right is mostly a Google lever.

## Scores

Google SEO score, then frontier AI GEO score. Layers: K1 critical foundations (5 items), K2 highest levers (4), K3 GEO and structural multipliers (5), K4 supporting work (5), K5 low, discarded, or harmful (5).

| # | Factor | Layer | Google | AI GEO |
| --- | --- | --- | --- | --- |
| 1 | Crawlability and indexability | K1 | 10 | 10 |
| 2 | Server rendering (SSR/SSG) and content in the raw HTML | K1 | 7 | 10 |
| 3 | `robots.txt` and WAF/CDN access for AI search bots | K1 | 3 | 10 |
| 4 | Search Console, Bing Webmaster Tools, and IndexNow | K1 | 6 | 7 |
| 5 | Information architecture and technical hygiene | K1 | 8 | 6 |
| 6 | Original data and information gain | K2 | 9 | 9 |
| 7 | Entity and brand authority: third-party mentions | K2 | 7 | 10 |
| 8 | Deep clusters matched to search intent | K2 | 9 | 8 |
| 9 | Quality backlinks and digital PR | K2 | 8 | 5 |
| 10 | Princeton GEO multipliers: statistics, quotation, citation | K3 | 5 | 8 |
| 11 | Extractable, answer-first structure | K3 | 6 | 8 |
| 12 | E-E-A-T signals: real authors, method, transparency | K3 | 8 | 6 |
| 13 | Structured data (JSON-LD) | K3 | 6 | 4 |
| 14 | Merchant Center and Business Profile, when they fit | K3 | 7 | 6 |
| 15 | Core Web Vitals (LCP, INP, CLS) | K4 | 5 | 2 |
| 16 | Internal linking | K4 | 6 | 4 |
| 17 | Freshness cycle | K4 | 4 | 6 |
| 18 | Multimedia and visual SEO | K4 | 5 | 5 |
| 19 | Measuring AI visibility and citations | K4 | 4 | 6 |
| 20 | `llms.txt` | K5 | 0 | 1 |
| 21 | Meta keywords | K5 | 0 | 0 |
| 22 | Keyword stuffing and chasing long-tail variants | K5 | 0 | 0 |
| 23 | Scaled low-quality AI content | K5 | 0 | 0 |
| 24 | Micro-tactics: chunking, rewriting only for AI, fake mentions | K5 | 1 | 1 |

Items 1–9 below include the prose and the checks that were open on the page. Items 10–24 were collapsed. Their titles and scores are in the table. Their body text was not read, so it is not reconstructed here.

## K1. What has to be true before anything else

### 1. Crawlability and indexability

Both scores are 10. The roadmap calls this a precondition, not a ranking trick.

- Google: the page must be open to Googlebot, return HTTP 200, and contain indexable content. AI Overviews and AI Mode use that same index and those same ranking systems.
- Frontier AI: ChatGPT, Perplexity, and Claude fetch with their own search bots. A page they cannot fetch cannot be cited.
- Checks: important URLs return 200; removed URLs return 404 or 410; moved URLs return 301. An XML sitemap with real `lastmod` values is declared in `robots.txt`. Canonicals are single and consistent, with no accidental `noindex`. `nosnippet` and `max-snippet` are a conscious choice, because restricting the snippet also restricts AI visibility.

### 2. Server rendering and raw HTML

Google 7, AI GEO 10.

- Google can render JavaScript. Its own documentation still calls server rendering or pre-rendering a strong idea, because it is faster and because not every bot runs JavaScript.
- Vercel/MERJ measurement, as cited: OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, and PerplexityBot do not render JavaScript. Text that appears only after a client-side fetch does not exist for those bots.
- Checks: content routes are SSG, ISR, or SSR. The main text is not loaded by a client fetch. `curl` of the URL shows the title, the main text, the price, and the author. Navigation uses real `<a href>` links, not a JavaScript `onClick` redirect. URL Inspection confirms the rendered HTML.

### 3. AI search bots, and a separate decision for training bots

Google 3, AI GEO 10. Google Search only needs Googlebot. Google-Extended is a control token for training and Gemini. The roadmap says it does not affect Google Search.

- OpenAI: a site that blocks OAI-SearchBot is not shown in ChatGPT search answers. Perplexity and Anthropic write that blocking their search bots lowers visibility. The roadmap says the change shows up in about 24 hours.
- Allow the search and user-triggered agents: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, and the user agents ChatGPT-User, Claude-User, Perplexity-User.
- Training bots (GPTBot, ClaudeBot, Google-Extended) are a separate business decision. Allowing or blocking them does not, on the roadmap's reading of those docs, change search visibility.
- Confirm the CDN or WAF is not blocking these bots, and check the published IP ranges against the logs.

### 4. Search Console, Bing, and IndexNow

Google 6, AI GEO 7.

- Search Console shows technical problems early and, for AI Overviews and AI Mode, query groups and impression share.
- The roadmap quotes Bing's Fabrice Canel: ping fresh content with IndexNow. Bing Webmaster Tools has offered an AI Performance report, since February 2026, for citations in Copilot and Bing AI summaries.
- Checks: the domain property is verified and the sitemap is submitted. Bing Webmaster Tools is set up and the sitemap is submitted there too. An IndexNow key is live, and the deploy or CMS hook pings created, updated, and deleted URLs. Review the Google generative-AI reports and Bing AI Performance monthly.

### 5. Information architecture

Google 8, AI GEO 6.

- A logical hierarchy, descriptive headings, and links are how Google crawls and understands the site. Google's AI systems follow headings and sections. Perfect semantic HTML is not required. A clear structure makes a passage easier to cite.
- Checks: the pillar, cluster, and detail hierarchy exists before launch. URLs are readable and stable, without a date or an id as the slug. One `h1`, a sensible `h2`/`h3` outline, and a unique title and meta description. Breadcrumbs and hub pages keep every piece of content within three clicks.

## K2. The levers the roadmap ranks highest after the foundation

### 6. Original data

Google 9, AI GEO 9. Layer label: highest lever.

Google's AI guide updated in December 2026, as the roadmap paraphrases it: do not restate what others have said or what a model could produce. Produce non-commodity content.

The GEO paper: adding statistics raised position-adjusted visibility by about 33 percent in their setup. Original numbers, from the site's own customers, projects, or measurements, are the kind of source a model has to cite because competitors and the model cannot invent that dataset.

Checks: at least one primary dataset a quarter (survey, benchmark, project metrics, or case analysis). Method, sample, and date are on the page. Each summary contains at least one fact that is not in the current top 10. Anonymized real figures from client work (time, cost, performance) are in scope.

### 7. Third-party mentions

Google 7, AI GEO 10.

Google weighs source reputation and what the web says, and the roadmap quotes Google as saying that chasing manufactured mentions does less than people expect.

Ahrefs, 75,000 brands: the strongest correlation with AI Overview visibility was branded web mentions (0.664). Backlink count was 0.218. Profound's citation study: Reddit and YouTube are among the most cited sources for Perplexity and AI Overviews, and Wikipedia is the most cited on ChatGPT.

Checks: the same brand name, one-sentence definition, and logo on every profile. `Organization` `sameAs` for LinkedIn, GitHub, YouTube, X, Crunchbase, and the Business Profile. At least one real mention a month in a trade publication, a podcast, or a conference. Transparent, useful participation on Reddit and forums. No fake accounts and no paid mentions. Review profiles in the relevant category (the roadmap names G2 and Clutch) are active.

### 8. Intent-matched clusters

Google 9, AI GEO 8.

Google's systems prefer content that actually helps with the longer, follow-up questions. That same content is the door into AI summaries. Ahrefs: in July 2025, 76 percent of AI Overview citations came from the top 10. After Gemini 3 in 2026, that share was 38 percent. The roadmap reads the drop as the model answering long queries and fan-out queries, so depth of coverage matters more than a single head-term rank.

Checks: one pillar and 8–15 cluster pages per core topic. Each cluster page answers one intent (information, comparison, how-to, or price). Fan-out questions are sections on that page, not separate thin URLs. Comparison and alternatives pages use criteria a reader can inspect.

### 9. Backlinks and digital PR

Google 8, AI GEO 5.

Links are still how Google discovers pages and reads authority. The spam policies forbid buying that authority. Correlation with AI Overview visibility is weaker than mentions: Domain Rating 0.326, referring domains 0.295, backlinks 0.218 (Ahrefs). The roadmap says the AI value arrives mostly through the mention and the ranking, not through the link count itself.

Checks: pitch the original data to journalists and trade press, so the outcome is a link and a mention. Customer case studies earn a referral. No purchased links and no private blog networks.

## What the open sections do not spell out

Items 10–24 were collapsed on the page. Use the scores above for priority. Do not invent their checklists. The titles already say which way the roadmap leans:

- Statistics, quotations, and citations outrank keyword stuffing for AI citation (item 10, AI 8, Google 5). They do not outrank crawlability, raw HTML, original data, or real mentions.
- Answer-first structure is an AI multiplier (8) and a moderate Google factor (6).
- Visible E-E-A-T (real authors, method, disclosures) is scored higher for Google (8) than for frontier AI (6). E-E-A-T is still not a single ranking factor. See [people-first content](02-people-first-content-eeat-ymyl.md).
- JSON-LD is supporting (6 and 4), not a requirement for AI Overviews. See [structured data](06-structured-data.md).
- Core Web Vitals are a budget (5 and 2), not a top lever, and they are the weakest of the supporting items for frontier AI. Thresholds stay in [page experience](07-page-experience-core-web-vitals.md).
- Freshness and measurement score higher for AI (6) than for classic Google SEO (4).
- Layer K5 is the discard pile: `llms.txt`, meta keywords, stuffing, scaled AI pages, chunking, rewriting only for a model, and fake mentions.

## Launch sequence

The roadmap's repeatable sequence has 26 steps. As of 12 December 2026 the page said none had been checked off for a live site. The four phases:

| Phase | Aim | Steps |
| --- | --- | --- |
| Before launch | Bots can see every page, and the base is clean | 8 |
| First 30 days | Indexing, a measurement base, and the first original piece | 6 |
| Days 30–90 | Off-site authority and depth of coverage | 6 |
| Ongoing | Monthly and quarterly maintenance | 6 |

The eight before-launch steps that were visible:

1. The framework renders on the server (SSR or SSG), and `curl` shows the main content. (K1)
2. The `robots.txt` template below is in place, and the WAF or CDN is not blocking AI search bots. (K1)
3. Sitemap, canonicals, and 200, 301, and 404 status codes have been tested. (K1)
4. The pillar-to-cluster architecture and the URL scheme are agreed. (K1)
5. `Organization`, `WebSite`, `Article`, and `BreadcrumbList` JSON-LD templates validate. (K3)
6. About, author, contact, and editorial-policy pages are published. (K3)
7. Performance budget: LCP under 2.5 seconds, INP under 200 milliseconds, CLS under 0.1. (K4)
8. The IndexNow key and the deploy hook are ready. (K1)

The other 18 steps sit behind the phase tabs and were not copied. Do not fill them in from memory.

## `robots.txt` starting template

The roadmap's template. Bot names are taken from the OpenAI, Anthropic, Perplexity, and Google documents it cites. The training block is `Allow` in the template. Change that block to `Disallow` only as a business decision. The page says that choice does not change search visibility.

```text
# Search and user-triggered AI agents: allow
User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Claude-SearchBot
User-agent: Claude-User
Allow: /

# Model training: a business decision (does not affect search visibility)
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Allow: /

User-agent: *
Disallow: /admin/

Sitemap: https://ornek.com/sitemap.xml
```

Replace the sitemap host. Do not copy `/admin/` if that path is not the one that should stay out of the index. A `robots.txt` disallow is not a `noindex`. See [technical discovery](04-technical-discovery-indexing.md).

## Evidence the roadmap puts on the page

These are the figures printed in its research summary. Methods and conflicts are in [measured results](09-measured-results.md). The page's own note: the Ahrefs and Seer studies are correlations, not proof of cause. The `llms.txt` log test is one site.

Position-adjusted word score on GEO-bench, baseline 19.5:

| Edit | Score | Versus baseline |
| --- | --- | --- |
| Quotation | 27.8 | +43% |
| Statistics | 25.9 | +33% |
| Fluency | 25.1 | +29% |
| Cite sources | 24.9 | +28% |
| Technical terms | 23.1 | +18% |
| Plain language | 22.2 | +14% |
| Authoritative tone | 21.8 | +12% |
| Unique words | 20.7 | +6% |
| No edit | 19.5 | baseline |
| Keyword stuffing | 17.8 | −9% |

Ahrefs brand correlations with AI Overview visibility, 75,000 brands, Spearman: branded web mentions 0.664, branded anchor text 0.527, branded search demand 0.392, Domain Rating 0.326, referring domains 0.295, backlink count 0.218, branded ad traffic 0.216.

| Finding | Value | Source named on the page |
| --- | --- | --- |
| Position-1 CTR when an AI Overview is present, December 2025 versus December 2023 | −58% | Ahrefs |
| Organic CTR on queries with an AI Overview, September 2025 | 0.61% (1.62% when there is no overview) | Seer Interactive |
| Organic click difference when the brand is cited in the overview | +35% | Seer Interactive |
| Share of AI Overview citations that also rank in the top 10, July 2025 | 76% | Ahrefs |
| The same share after Gemini 3, 2026 | 38% | Ahrefs |
| How much fresher cited pages are than the organic results | 25.7% fresher | Ahrefs, 17 million citations |
| Value of an LLM visitor versus an organic visitor | 4.4× | Semrush |
| Chance an AI repeats the same brand list on two trials | under 1 in 100 | SparkToro |
| Verified bot requests to `llms.txt` | 10 of 440 | AI Visibility Census, one site, 3 days |

Profound, 680 million citations, August 2024 through June 2025. Share of citations, top three sources named:

| Platform | Top sources |
| --- | --- |
| ChatGPT | Wikipedia 7.8%, Reddit 1.8%, Forbes 1.1% |
| Google AI Overviews | Reddit 2.2%, YouTube 1.9%, Quora 1.5% |
| Perplexity | Reddit 6.6%, YouTube 2.0%, Gartner 1.0% |

## How an audit uses this file

Work in the roadmap's order. A prose edit does not come before a failed fetch. A `llms.txt` file does not come before a page whose main text is missing from the HTML. A score of 10 means "do this first," not "this adds 10 percent of traffic."
