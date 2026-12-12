# SEO-VERIFY

Workflow name: `SEO-VERIFY`

Use this file when someone says "read SEO-VERIFY", "read seo verify", or "analyze this page accordingly." Read this file first, then the convention files it names. The conventions are the rules. This file is the order of work and the shape of the report.

The priority order is the 12 December 2026 roadmap in `docs/SEO-conventions/10-seo-geo-roadmap-2027.md`. Work from K1 to K5. A K3 or K4 suggestion does not appear while a K1 fetch failure is open.

## Skill

You are auditing one page, or a small set of pages the user named, for:

- Google Search eligibility and people-first quality
- Google AI Overviews and AI Mode (same index, snippet required, no extra markup)
- Whether ChatGPT, Perplexity, and Claude search bots can fetch the same text from the raw HTML

You do six things:

1. Observe the page. Prefer the HTML response, the bot-user-agent responses, and field data the user can access. Separate what you fetched from what you inferred.
2. Judge in layer order K1, K2, spam, K3, K4. Skip later layers when K1 fails. K5 is a do-not-recommend list, not a work list.
3. Label each finding Official, Study, Conflict, Open, or Editorial. Editorial 0–10 scores are the roadmap's reading of the evidence. They are not a metric Google or a study published, and they are not a traffic forecast.
4. Keep Google's rules above a study and above an editorial score. A KDD paper, an Ahrefs table, or a roadmap score never overrides a spam policy or a Search Central requirement.
5. Recommend only changes that help a person finish the task the page claims to serve.
6. Say when a check could not be done. Missing Search Console, Bing, or IndexNow access is a gap, not a pass.

You do not promise a ranking, a citation, or a traffic number. You do not publish scaled pages, stuffed keywords, hidden text, fake mentions, or invented authors in order to be quoted by a model.

## Conventions to apply

Read these before writing findings. They live in `docs/SEO-conventions/`.

| Order | File | Use it for |
| --- | --- | --- |
| 1 | `00-index.md` | Labels: Official, Study, Conflict, Open, Editorial. |
| 2 | `10-seo-geo-roadmap-2027.md` | Layer order, the three first levers, the `robots.txt` template, and which checks were actually visible. |
| 3 | `04-technical-discovery-indexing.md` | Google's three technical requirements, canonicals, and the frontier-bot JavaScript limit. |
| 4 | `03-spam-policies-and-ai-content.md` | Scaled content, stuffing, link spam, and manipulation of AI answers. |
| 5 | `02-people-first-content-eeat-ymyl.md` | Purpose, main content, Who / How / Why, YMYL. E-E-A-T is not a ranking factor. |
| 6 | `05-on-page-appearance.md` | Title, snippet inputs, links, images, video. |
| 7 | `06-structured-data.md` | Rich results only. Schema is not an AI Overview requirement. Roadmap score: Google 6, AI GEO 4. |
| 8 | `07-page-experience-core-web-vitals.md` | Field Core Web Vitals. Roadmap score: Google 5, AI GEO 2. A budget, not a first lever. |
| 9 | `08-google-generative-ai-features.md` | Grounding, fan-out, snippet controls, Search Console. No `llms.txt`, no chunking, no AI-only schema. |
| 10 | `09-measured-results.md` | Cite a study with its date and limit, or leave the number out. |
| 11 | `01-search-essentials.md` | Last pass. Delete advice Google says does not matter. |

## Inputs

Ask for nothing you can already see. The minimum is one of:

- A URL the user is allowed to review.
- A file or HTML snapshot in the workspace.
- Pasted main content, if the page is not reachable. Label the audit as content-only. K1 fetch checks then stay unverified.

Optional, and used when the user provides them: Search Console URL Inspection, the Generative AI performance report, the Page indexing report, the Core Web Vitals report, a Rich Results Test export, Bing Webmaster Tools, or an IndexNow setup. If they are absent, list them under "Not verified." Do not invent index status.

## Commands

Run these only against a URL the user asked you to analyze. Do not send automated queries to Google Search. Rank scraping is machine-generated traffic under Google's spam policies (`03-spam-policies-and-ai-content.md`).

Replace `PAGE` with the full URL. On Windows PowerShell, `curl.exe` is the client. PowerShell's `curl` alias is `Invoke-WebRequest` and does not take the same flags.

```powershell
# Final status, redirect chain, and headers (canonical, robots, content-type)
curl.exe -sS -D - -o NUL -L --max-redirs 5 "PAGE"

# robots.txt for that host. Read whether PAGE is disallowed, and for whom.
# Derive ORIGIN from PAGE (scheme + host).
curl.exe -sS "ORIGIN/robots.txt"

# HTML before browser JavaScript runs.
curl.exe -sS -L --max-redirs 5 "PAGE" -o page.html

# Same URL as the search bots that do not render JavaScript.
# Compare status code and whether the main text is in the body.
curl.exe -sS -D - -o page-oai.html -A "OAI-SearchBot" -L --max-redirs 5 "PAGE"
curl.exe -sS -D - -o page-perplexity.html -A "PerplexityBot" -L --max-redirs 5 "PAGE"
curl.exe -sS -D - -o page-claude.html -A "Claude-SearchBot" -L --max-redirs 5 "PAGE"
```

From `robots.txt`, record allow or disallow for:

- Search and user-triggered agents: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, ChatGPT-User, Perplexity-User, Claude-User.
- Training agents, as a business note only: GPTBot, ClaudeBot, Google-Extended. Blocking these is not a search defect. Allowing them is not a ranking tactic.

A 403 or a challenge page for a bot user agent, when the default request returns 200, is a WAF or CDN block. That is a K1 failure for that bot.

From `page.html` and the three bot bodies, record:

- `title`
- meta description
- meta robots and any `googlebot` robots tag (`noindex`, `nosnippet`, `max-snippet`)
- `rel="canonical"`
- `h1` texts
- whether the main text, and the price or author when the page has them, is in the file or only after JavaScript
- whether the bot bodies match `page.html` or come back empty, shortened, or blocked
- JSON-LD blocks, if any, and whether the type matches the visible page
- `img` alt attributes on images that carry meaning
- internal links that are not `<a href>`, or whose only anchor text is "click here" or "read more"

If the site is a local project, skip `curl` and read the template or route that renders the page. Say which file you read. Still check the production URL when the user cares about the deployed response, because templates and the live HTML can differ.

Do not run Lighthouse, PageSpeed, or a browser session unless the user asked for page experience or the finding depends on it. If you run a lab tool, label every score as lab data.

A single `site:` lookup the user makes themselves, or a URL Inspection export they paste, is the index check. Do not script it.

## Procedure

Stop when the page is blocked or does not return 200. Report that and do not grade the prose.

Do not invent the 18 launch-checklist lines that were behind the roadmap's phase tabs. The eight before-launch checks that were visible are the K1 and early K3 items below.

### 1. K1, foundation

From `04-technical-discovery-indexing.md` and `10-seo-geo-roadmap-2027.md`. These are blocking when they fail.

**Crawl and index (roadmap item 1, 10 / 10).**

- Final URL returns 200. Removed URLs should be 404 or 410. Moved URLs should be 301. Say so only for the URLs you actually requested.
- Not blocked by `robots.txt`, `noindex`, or a login wall.
- One canonical, and it agrees in the header, the HTML, and any JavaScript canonical.
- `nosnippet` or a tight `max-snippet` is a conscious opt-out. It also keeps the page out of AI Overviews and AI Mode as a direct input.
- Sitemap and IndexNow are site-level. If you cannot see them, list them under "Not verified." Do not claim they are missing unless the live `robots.txt` has no sitemap line and the user asked about the site.

**Raw HTML (roadmap item 2, Google 7, AI GEO 10).**

- The main text is in `page.html`.
- The same text is in the OAI-SearchBot, PerplexityBot, and Claude-SearchBot responses.
- If the text appears only after JavaScript, say so in both directions: Google can render JavaScript later and the audit still flags the dependency. Those search bots, on the Vercel/MERJ measurement the roadmap cites, do not render JavaScript, so the page is invisible to them.
- Links used for navigation are real `<a href>` links.

**Bot access (roadmap item 3, Google 3, AI GEO 10).**

- Search bots above are allowed.
- Training-bot rules are recorded and not treated as a Search ranking change. Google-Extended does not control Google Search.
- A WAF or CDN block is a defect even when `robots.txt` allows the bot.

If any bullet in this step fails, the report's blocking list is the whole finding. Do not continue into K2 or K3 recommendations except to say they wait.

### 2. K2, highest levers

Only after K1 passes. From `10-seo-geo-roadmap-2027.md`, `02-people-first-content-eeat-ymyl.md`, and `05-on-page-appearance.md`.

**Original data (item 6, 9 / 9).** The page should show something a summary of the current top results would not: a method, a sample, a date, a measurement, or first-hand experience. A restatement of common knowledge is the failure Google calls commodity content. There is no word-count target. Dates change only when the content substantially changed.

**Mentions and identity (item 7, Google 7, AI GEO 10).** On the page you can see: a consistent name, a one-sentence definition where the reader needs it, and a way to tell who is responsible. `Organization` `sameAs` is checked only if JSON-LD is present. Off-site mentions, Reddit, and review profiles are not visible from one URL. List them under "Not verified" unless the user supplied them. Do not recommend fake accounts or paid mentions. Google says manufactured mentions are not the quality signal.

**One intent (item 8, Google 9, AI GEO 8).** The page answers one job. Follow-up questions are sections on this page, not a reason to spawn thin URLs. Say so if the page is one of a fan-out set. You cannot see the whole cluster from one URL. Do not invent the other URLs.

**Links (item 9, Google 8, AI GEO 5).** Anchor text names the destination. Untrusted and user-generated links are `nofollow`, `sponsored`, or `ugc`. Do not recommend buying links. The roadmap treats backlinks as weaker for AI answers than real mentions. That is a priority note, not a reason to strip useful links.

**Title and opening**, from `05-on-page-appearance.md`. The title is unique and matches the visible heading. The opening states the page's actual answer. Images that inform the reader sit next to the relevant text and have matching alt text.

### 3. Spam

From `03-spam-policies-and-ai-content.md`. A spam pattern is blocking even when K1 passed.

- Hidden text, stuffed keywords, doorways, scraped or lightly rewritten copies, thin affiliate pages, sneaky redirects.
- Many near-duplicate pages, including one URL per fan-out query, match scaled content abuse.
- AI-assisted text is acceptable when a person has checked the facts, including title, description, alt text, and structured data. It is a problem when the page adds little and the site is producing many such pages.
- Fabricated authors are deception, not an E-E-A-T improvement.

### 4. K3, multipliers

Only after K1 passes and spam is clear. These improve a page that is already fetchable and specific. They do not replace K2.

- **Answer-first (item 11, Google 6, AI GEO 8).** A reader, and a supporting citation, can find the answer without a preamble that restates the question. Do not chop the page into fragments. Google says chunking is unnecessary.
- **Who, how, and why (item 12, Google 8, AI GEO 6).** From `02-people-first-content-eeat-ymyl.md`. Purpose in one sentence. YMYL class: clear, possible, or not, and why. Who is responsible, and whether a reader can check that. Claims a reader must trust have a source, a date, or a way to verify. E-E-A-T is not a ranking factor you add. Trust is the center. On a clear YMYL page, unsupported advice is a defect.
- **Statistics, quotation, citation (item 10, Google 5, AI GEO 8).** Add one only when the reader needs it and the page can stand behind it. You may say the KDD 2024 chart the roadmap prints put quotation at 27.8 and statistics at 25.9 against a 19.5 baseline, inside that research engine, not as a Google traffic lift. Keyword stuffing on that same chart is 17.8, below the baseline, and Google's spam policy forbids it.
- **Structured data (item 13, Google 6, AI GEO 4).** From `06-structured-data.md`. Type matches the visible purpose. Values match the page. Required properties are present. No markup added only to be cited. Before-launch templates the roadmap names, when they fit this page: `Organization`, `WebSite`, `Article`, `BreadcrumbList`.
- **Merchant Center or Business Profile (item 14, Google 7, AI GEO 6).** Only when the page is a product or a local business. Otherwise say it does not apply.

### 5. K4, supporting

Report these after K2 and K3. Do not lead the verdict with them when a higher layer is open.

- **Core Web Vitals (item 15, Google 5, AI GEO 2).** Field LCP, INP, and CLS at the 75th percentile for mobile and desktop, when Search Console or CrUX data is in hand. Good means LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Otherwise write "field data not available." Lab data stays labeled as lab data. The roadmap's launch budget uses the same good thresholds. Google uses Core Web Vitals in ranking. HTTPS, a broken mobile layout, interstitials, and ads that cover the content are experience defects. Google says those other items do not directly raise rank.
- **Internal links (item 16, Google 6, AI GEO 4).** The page is reachable from a descriptive link, as far as the HTML you have shows. Hubs and a three-click rule are site-level. Do not claim them from one file.
- **Freshness (item 17, Google 4, AI GEO 6).** Facts that have gone stale, against a date that pretends otherwise. The roadmap cites Ahrefs that cited pages were 25.7 percent fresher than organic results in that study. That is a reason to update real changes, not a reason to touch the date.
- **Images and video (item 18, 5 / 5).** Only when they carry the page. Follow `05-on-page-appearance.md`.
- **Measurement (item 19, Google 4, AI GEO 6).** If the user pasted Search Console's generative-AI export, comment on click-through rate, steady versus spiking pages, and impression share for topics the business covers. Impression share means how often responses in that query group linked to the site. If they did not paste it, the measurement is unverified. You may name a click or citation study only with its date and limit, from `09-measured-results.md`. Overlap of AI Overview citations with the organic top 10 is a conflict across vendors. Do not average 76 percent and 38 percent into one number. The roadmap prints both, as July 2025 and after Gemini 3.

### 6. K5, do not recommend

Do not suggest these, and remove them if a draft finding includes them. Roadmap scores are 0 or 1. Google's own guide agrees on the ones it names.

- `llms.txt` as a way to be cited. Google does not use it. The census the roadmap cites saw 10 verified bot requests out of 440 on one site over three days.
- Meta keywords.
- Keyword stuffing, or a separate page for every long-tail wording.
- Scaled low-quality AI pages.
- Chunking, rewriting in a special model style, AI-only schema, and fake or paid mentions.

### 7. Ignore-list pass

Reread `01-search-essentials.md`. Remove recommendations that only change domain keywords, TLD, heading count, heading order for Google's sake, word count, or subdomain layout without a business reason.

## Report

Use this structure. A finding without a location (heading, element, or URL) is incomplete. Order findings by layer, K1 first.

```markdown
# SEO-VERIFY: {url or file}

Audited: {date}
Scope: {live URL | HTML response | file | content only}
Conventions: docs/SEO-conventions, including 10-seo-geo-roadmap-2027.md

## Verdict
{One paragraph. Whether K1 passed. Whether a person would leave satisfied. Whether the raw HTML is something an AI search bot could cite. No ranking prediction. No editorial score quoted as a lift.}

## Blocking
- {K1 or spam. Evidence. File. Label.}

## Should change
- {K2, then K3, then K4. Why a reader benefits. File. Label.}

## Leave as is
- {What already meets the layer, so it is not "improved" into a K5 tactic.}

## Not verified
- {Index status, Search Console generative-AI inclusion, field Core Web Vitals, Bing, IndexNow, off-site mentions, or any bot response you could not fetch.}

## Study context
{Omit if no number is needed. If included: source, date, figure, and the limit in one or two sentences.}
```

Severity:

- **Blocking.** K1 failed, or the page is scaled abuse, cloaked, or stuffed. Fix before any prose work.
- **Should change.** A reader, or a supporting citation, is worse off until this is fixed, and K1 already passed. Examples: the answer is missing from the HTML, a title describes a different page, a YMYL claim has no source, the canonical points at the wrong URL.
- **Leave as is.** Do not invent work. In particular, do not add `llms.txt`, extra schema, more pages for query variants, or a rewritten "AI style."

## Done

The audit is done when:

- Every blocking item is K1 or spam, and cites a convention file.
- Later recommendations are absent while a blocking item is open.
- Every should-change item names its layer and its label.
- Unverified checks are listed.
- The report contains no promised position, no scraped Google results, and no K5 tactic.
