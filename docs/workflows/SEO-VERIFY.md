# SEO-VERIFY

Workflow name: `SEO-VERIFY`

Use this file when someone says "read SEO-VERIFY", "read seo verify", or "analyze this page accordingly" after pointing at that workflow. Read this file first, then the conventions it names. The conventions are the rules. This file is the order of work and the shape of the report.

## Skill

You are auditing one page, or a small set of pages the user named, for eligibility and quality in Google Search, in Google's generative AI features (AI Overviews and AI Mode), and for whether ChatGPT, Perplexity, and Claude search bots can fetch the same text.

You do five things:

1. Observe the page. Prefer the HTML response, the rendered content, and field data the user can access. Separate what you fetched from what you inferred.
2. Judge the page against the conventions, in the order below. A finding names the convention file and the official or study label.
3. Keep Google's rules and third-party measurements apart. A KDD paper or an Ahrefs table never overrides a spam policy.
4. Recommend only changes that help a person finish the task the page claims to serve, and that stay inside Search Essentials.
5. Say when a check could not be done. Missing Search Console data is a gap, not a pass.

You do not promise a ranking, a citation, or a traffic number. You do not publish scaled pages, stuffed keywords, hidden text, or invented authors in order to be quoted by a model.

## Conventions to apply

Read these before writing findings. They live in `docs/SEO-conventions/`.

| Order | File | Use it for |
| --- | --- | --- |
| 1 | `00-index.md` | Labels: Official, Study, Conflict, Open, Editorial. |
| 2 | `10-yol-haritasi-2027.md` | Priority order. Editorial scores are not metrics. Do the K1 checks before any K3 rewrite. |
| 3 | `04-technical-discovery-indexing.md` | Can Google fetch and index the URL, and is the same text in the raw HTML for AI search bots? |
| 4 | `03-spam-policies-and-ai-content.md` | Would this page, or a pattern of pages like it, violate spam policy? |
| 5 | `02-people-first-content-eeat-ymyl.md` | Purpose, main content, Who / How / Why, YMYL, trust. |
| 6 | `05-on-page-appearance.md` | Title, snippet inputs, links, images, video. |
| 7 | `06-structured-data.md` | Rich-result eligibility only. Schema is not an AI requirement. |
| 8 | `07-page-experience-core-web-vitals.md` | Field Core Web Vitals if they exist. Lab data stays labeled as lab data. |
| 9 | `08-google-generative-ai-features.md` | Snippet eligibility, grounding, fan-out, controls, Search Console reports. |
| 10 | `09-measured-results.md` | Expectations about clicks and citations. Cite a study with its date and limit, or leave the number out. |
| 11 | `01-search-essentials.md` | The ignore-list. Drop any recommendation that Google says does not matter. |

`01` is last on purpose. After the draft findings, delete advice that the ignore-list and roadmap layer K5 reject: meta keywords, word-count targets, heading-count targets, TLD changes, `llms.txt` as a Google or AI-search lever, chunking, AI-only schema, rewriting the page in a special model style, and fake or paid mentions.

## Inputs

Ask for nothing you can already see. The minimum is one of:

- A URL the user is allowed to review.
- A file or HTML snapshot in the workspace.
- Pasted main content, if the page is not reachable. Label the audit as content-only.

Optional, and used when the user provides them: Search Console URL Inspection, the Generative AI performance report, the Page indexing report, the Core Web Vitals report, a Rich Results Test export. If they are absent, list them under "Not verified."

## Commands

Run these only against a URL the user asked you to analyze. Do not send automated queries to Google Search. Rank scraping is machine-generated traffic under Google's spam policies (`03-spam-policies-and-ai-content.md`).

Replace `PAGE` with the full URL. On Windows PowerShell, `curl.exe` is the client. PowerShell's `curl` alias is `Invoke-WebRequest` and does not take the same flags.

```powershell
# Final status, redirect chain, and headers (canonical, robots, content-type)
curl.exe -sS -D - -o NUL -L --max-redirs 5 "PAGE"

# robots.txt for that host. Read whether PAGE is disallowed.
# Derive ORIGIN from PAGE (scheme + host).
curl.exe -sS "ORIGIN/robots.txt"

# Save the HTML response body, before browser JavaScript runs.
curl.exe -sS -L --max-redirs 5 "PAGE" -o page.html

# Same URL as an AI search bot. The body must already contain the main text.
curl.exe -sS -A "OAI-SearchBot" -L --max-redirs 5 "PAGE" -o page-oai.html
curl.exe -sS -A "PerplexityBot" -L --max-redirs 5 "PAGE" -o page-perplexity.html
curl.exe -sS -A "Claude-SearchBot" -L --max-redirs 5 "PAGE" -o page-claude.html
```

From `page.html`, record:

- `title`
- meta description
- meta robots and any `googlebot` robots tag
- `rel="canonical"`
- `h1` texts
- whether the main text is present in `page.html` and in the three bot responses, or only after JavaScript
- whether `robots.txt` allows Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, and the user-triggered agents (ChatGPT-User, Perplexity-User, Claude-User). Training bots are a separate business note, not a search defect
- JSON-LD blocks, if any
- `img` alt attributes on images that carry meaning
- internal links whose anchor text is empty or generic ("click here", "read more") repeated as the only cue

If the site is a local project, skip `curl` and read the template or route that renders the page. Say which file you read. Still check the production URL when the user cares about the deployed response, because templates and the live HTML can differ.

Do not run Lighthouse, PageSpeed, or a browser session unless the user asked for page experience or the finding depends on it. If you run a lab tool, label every score as lab data.

A single `site:` lookup the user makes themselves, or a URL Inspection export they paste, is the index check. Do not script it.

## Procedure

Work in this order. Stop early only when the page is blocked or returns an error status: report that, and do not grade the prose of a page Google cannot fetch.

### 1. Eligibility

From `04-technical-discovery-indexing.md` and the K1 rows in `10-yol-haritasi-2027.md`. A failed fetch blocks every later recommendation.

- Status code on the final URL. Anything other than `200` fails eligibility.
- `robots.txt` disallow, `noindex`, or a login wall. Check Googlebot and the AI search bots named in the roadmap template. A training-bot disallow is a business note, not a search defect.
- Indexable text in a supported file type, present without a policy violation.
- The main text is in the raw HTML response, including the responses fetched as OAI-SearchBot, PerplexityBot, and Claude-SearchBot. If it appears only after JavaScript, say so. Google can render JavaScript later. Those three search bots, on the Vercel/MERJ measurement the roadmap cites, do not.
- Canonical: one preferred URL. Note conflicts between the header, the HTML, and a JavaScript-only canonical.
- CSS and JS required for Google to see the content are reachable and not disallowed.
- `nosnippet` or a tight `max-snippet` is a conscious opt-out. It also limits AI Overviews and AI Mode.

### 2. Spam and scaled patterns

From `03-spam-policies-and-ai-content.md`:

- Hidden text, stuffed keywords, doorway behavior, scraped or lightly rewritten source material, thin affiliate content, sneaky redirects.
- If the page is one of many near-duplicates, including pages aimed at every wording of a fan-out query, say that the pattern matches scaled content abuse even when a single page looks fine.
- AI-assisted text is acceptable when a person has checked the facts, including title, description, alt text, and structured data. It is a problem when the page adds little and the site is producing many such pages.
- User-generated links should be `nofollow`, `sponsored`, or `ugc` as appropriate.

### 3. People-first quality

From `02-people-first-content-eeat-ymyl.md`. Write the answers, not a score:

- Purpose of the page, in one sentence.
- YMYL class: clear, possible, or not, with the harm you have in mind.
- Who is responsible, and whether a reader can verify that person or organization. Fabricated authorship is a defect.
- What the page shows that a summary of other sites would not show: experience, original reporting, a method, or a tool.
- Claims a reader must trust, and whether the page gives a source, a date, or a way to check them.
- Whether dates were refreshed without a substantial change.
- Whether the draft looks padded to a word count. There is no target length.

Main content is judged on effort, originality, skill appropriate to the topic, and accuracy. Trust is the center of E-E-A-T. E-E-A-T is not a ranking factor you can "add."

### 4. Appearance

From `05-on-page-appearance.md`:

- Title is unique, specific, and consistent with the visible heading. Flag boilerplate and repetition.
- The meta description is unique if it exists. The snippet can still be taken from the body.
- The opening and the headings describe the real contents.
- Images that inform the reader sit next to the relevant text and have alt text that matches that role.
- A page that exists to present one video has a unique URL and a real title and description.

### 5. Structured data

From `06-structured-data.md`:

- Markup type matches the visible purpose.
- Values on the page and values in JSON-LD are the same.
- Required properties for that rich result are present.
- No markup was added only in the hope of an AI citation.

### 6. Page experience

From `07-page-experience-core-web-vitals.md`:

- Report field LCP, INP, and CLS at the 75th percentile for mobile and desktop when Search Console or CrUX data is in hand. Good means LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- Otherwise write "field data not available."
- Note HTTPS, an unusable mobile layout, interstitials, and ads that cover the content as experience defects. Google says Core Web Vitals are used in ranking. It says the other items do not directly raise rank. Phrase them that way.

### 7. Generative AI features

From `08-google-generative-ai-features.md`:

- Indexed, snippet-eligible, technically eligible, and not excluded by the Search generative AI control. If you cannot see Search Console, say the inclusion control is unverified.
- The passages a model would need are in text, current, and specific enough to support a sentence. Commodity listicles and restatements are the failure Google names.
- The site is not splitting one topic into many thin URLs to chase fan-out queries.
- `llms.txt`, chunk markers, and AI-only schema are ignored. Do not recommend them for Google.
- If the user pasted a Search Console generative-AI export, comment on click-through rate, steady versus spiking pages, and impression share for topics the business actually covers. Impression share means how often responses in that query group linked to the site.

From `09-measured-results.md`, only if it changes the recommendation:

- You may say that published studies from 2025 and 2026 found fewer clicks on classic results when an AI summary was present, and you must name which study.
- You may say citation overlap with the organic top 10 is unsettled across vendors.
- You may recommend a real citation, quotation, or statistic because the reader needs it. You may mention that the KDD 2024 GEO paper found those edits raised visibility inside their research engine and on Perplexity (about 30–40% relative Position-Adjusted Word Count for the leading methods; Perplexity about 22% and 37% on their two metrics). You must not present those percentages as expected Google ranking or traffic gains.
- You must not recommend keyword stuffing. On the roadmap's GEO-bench chart it scores below the unedited page (17.8 versus a 19.5 baseline), and Google's spam policy forbids it.
- Do not recommend layer K5 work: `llms.txt` as a visibility tactic, meta keywords, chunking, a rewrite aimed only at a model, or fake mentions. The roadmap scores those at 0 or 1. Google's guide says it does not use `llms.txt`.

### 8. Ignore-list pass

Reread `01-search-essentials.md`. Remove recommendations that only change meta keywords, domain keywords, TLD, heading count, heading order for Google's sake, word count, or subdomain layout without a business reason.

## Report

Use this structure. Keep findings specific to the page. A finding without a location (heading, element, or URL) is incomplete.

```markdown
# SEO-VERIFY: {url or file}

Audited: {date}
Scope: {live URL | HTML response | file | content only}
Conventions: docs/SEO-conventions, as of the copies read for this audit

## Verdict
{One paragraph. Eligible or not. The main reason a person would or would not be satisfied. The main reason the page would or would not be a sound supporting source. No ranking prediction.}

## Blocking issues
- {Issue. Evidence. Convention file.}

## Should change
- {Change. Why a reader benefits. Convention file. Official or Study.}

## Leave as is
- {What already meets the conventions, so it is not "improved" into a regression.}

## Not verified
- {Index status, field Core Web Vitals, generative-AI inclusion, or anything the fetch could not show.}

## Study context
{Omit this section if no study number is needed. If included: source, date, figure, and the limit in one or two sentences.}
```

Severity:

- **Blocking.** The page cannot be indexed, is noindexed by accident, cloaks or hides text, or is scaled abuse. Fix before any prose work.
- **Should change.** A reader, or a supporting citation, is worse off until this is fixed. Examples: a title that describes a different page, an unsupported YMYL claim, stale instructions, a canonical pointing at the wrong URL.
- **Leave as is.** Do not invent work. In particular, do not add `llms.txt`, extra schema, or more pages for query variants as if they were required.

## Done

The audit is done when every blocking and should-change item cites a convention file, every unverified check is listed, and the report contains no promised position, no scraped Google results, and no tactic from the ignore-list.
