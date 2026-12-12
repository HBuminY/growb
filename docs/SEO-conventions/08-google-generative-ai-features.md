# Generative AI features on Google Search

Official. Sources retrieved 12 December 2026.

This file is Google's account of AI Overviews, AI Mode, and related features. Measured click and citation studies are in [measured results](09-measured-results.md). Where a study and this file disagree, this file is the rule for what to implement on Google. The study is evidence about user behavior or about a different engine.

ChatGPT, Perplexity, and Claude are not covered by this Google guide. Their search bots have to be allowed in `robots.txt`, and they do not render JavaScript. That fetch rule, and the order of work across all four surfaces, is in the [2027 roadmap](10-seo-geo-roadmap-2027.md). Google's December 2026 guide still says AI Overviews and AI Mode add no extra markup requirement on top of ordinary SEO.

Primary sources:

- [Optimizing for generative AI features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2 December 2026.
- [Attribution and factuality](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality). The documentation index dated this page 10 December 2026.
- [Control how your content is used for generative AI](https://developers.google.com/search/docs/fundamentals/gen-ai-controls). The documentation index dated this page 24 November 2026.

## Google's definition of the job

Google's guide says the SEO practices still apply, because these features sit on the core Search ranking and quality systems. Two mechanisms are named:

- **Retrieval-augmented generation (grounding).** Ranking systems retrieve relevant, current pages from the index. The model uses the information on those pages to write the response, and the response shows links to pages that support it.
- **Query fan-out.** The model issues related queries to fill in parts of the original question. Google's example: "how to fix a lawn that's full of weeds" can fan out to herbicides, removing weeds without chemicals, and preventing weeds.

From Google's point of view, optimizing for generative AI search is optimizing for Search. "AEO" and "GEO" are labels used outside Google. The guide tells site owners to judge third-party AEO or GEO services against Google's page on evaluating SEO advice.

## How a supporting link is chosen

The attribution document describes four steps:

1. **Index results.** The index carries topicality, freshness, and other signals. For an AI Overview on a web search, the system starts from the ranked results that are relevant to the query, and snippets from those pages are given to the model. Discover uses web content to find fresh, relevant material for that user's interests.
2. **Fan-out.** The model may run more searches to cover parts of the question the first query did not.
3. **Grounding and corroboration.** The response is synthesized from those results. Pages that support the statements are cited and linked.
4. **Display.** Links are placed where they help someone explore the topic: inline icons, grouped source cards, or expandable carousels with site name, favicon, and title. Selection balances ranking relevance and quality with layout on desktop and mobile, and with a diverse set of sources.

Before a response is shown, Google describes these checks:

- A higher quality bar on sensitive topics. The system is designed to withhold an AI response when it would be unsafe, would violate Search policy, or lacks a reliable consensus. Examples named: sensitive YMYL topics, and breaking news with little coverage.
- Corroboration against web results, data feeds, and the Knowledge Graph.

Ongoing evaluation uses automated grounding checks, accuracy benchmarks, pre-launch A/B tests in which evaluators check that cited pages support the text, and user feedback (thumbs and the three-dot menu). Fixes include showing fewer responses, weighting retrieval toward authoritative pages, and removing responses that violate content policy.

## Eligibility

A page can be a supporting link only if:

- It is indexed.
- It is eligible to show in Search with a snippet.
- It meets the [technical requirements](04-technical-discovery-indexing.md).
- The site is included in Search generative AI features in Search Console.

Meeting the rules still does not guarantee that the page is crawled, indexed, or shown.

Important information should be in text. Clear sourcing, and background on the author or the site (an author page, an About page), are the practices Google names for being represented accurately. Keep facts current. Change a page's date only when the content has substantially changed.

## What to build

The guide treats unique, useful content as more influential over time than the other suggestions in the same document.

- **A point of view the reader cannot get from a summary.** A first-hand review is the example. A restatement of pages that already exist, or of what a model would produce from common knowledge, is the counterexample.
- **Non-commodity pages.** "7 Tips for First-Time Homebuyers" is Google's example of commodity content. "Why We Waived the Inspection & Saved Money: A Look Inside the Sewer Line" is the example of a specific, experienced account.
- **Accuracy when facts change.** This is also how attribution stays correct.
- **Structure for a human reader.** Paragraphs, sections, and headings. The audience is the reader. There is no required page length and no required "chunk" size.
- **Images and video where they genuinely help**, following the ordinary image and video guides. Generative features can show those assets, which is another way the site appears.
- **One strong page rather than a page per fan-out query.** Splitting a topic into many near-duplicate pages in order to match related searches can be scaled content abuse, and Google says the systems already match related queries without an exact keyword hit.
- **AI-assisted drafting only inside Search Essentials and the spam policies.** See [spam and AI content](03-spam-policies-and-ai-content.md).

The decision test Google offers: would a visitor who came on purpose find this satisfying?

### Technical structure

Everything in the technical file still applies. Add these AI-specific points:

- The page must be allowed to show a snippet. `nosnippet` opts the page out of being used as a direct input.
- Public, crawlable HTML is what the systems use. Blocking resources blocks understanding.
- Semantic HTML is recommended because it helps people, including screen-reader users. Google says perfect HTML is not required for Search.
- JavaScript must follow the JavaScript SEO practices.
- Page experience still matters for the people who click through: it should work on the devices they use, load without unnecessary delay, and make the main content obvious.
- Duplicate URLs waste crawl, including for these features.

### Local businesses and ecommerce

Where the response calls for products or local facts, Merchant Center feeds and a Google Business Profile are how those details enter Search, including AI responses. Google also points at Business Agent, a conversational experience on Search, and at emerging agent protocols such as the Universal Commerce Protocol. Those are additional surfaces. They do not replace an indexed, snippet-eligible page.

Browser agents may read a rendered page, the DOM, and the accessibility tree. Google's agent-friendly website guide is the reference when that traffic matters. It is not a prerequisite for AI Overviews.

## What Google says to ignore

From the same 2 December 2026 guide:

| Idea | Google's statement |
| --- | --- |
| `llms.txt` and similar AI-only files, or special Markdown for models | Google Search does not use them. Publishing one does not help or hurt Google Search visibility. Other products may use those files. That is a separate decision. |
| Chunking the page into tiny pieces | Not required. The systems can use the relevant part of a long page. Length should follow the audience. |
| Rewriting in a special style, or covering every long-tail wording | Not required. The systems handle synonyms and can match a page that does not repeat the query. |
| Inauthentic mentions | Generative features can reflect what is said on blogs, video, and forums. Manufacturing mentions is not the quality signal those systems use. Ranking focuses on high-quality content, and spam systems still apply. |
| A special schema.org type for AI answers | Not required. Structured data remains useful for rich results. See [structured data](06-structured-data.md). |

## Controls

Training and grounding are different, and the controls are different.

| Use | What it is |
| --- | --- |
| Model training | Teaching future foundation models general patterns before deployment. Google says allowing this can improve domain knowledge in the publisher's language and context. |
| Grounding | Looking up fresh pages from the index at answer time, then linking them. This is what can send a visitor to the site. It is independent of training. |

Not every discovered URL is crawled, and not every crawled URL is indexed or used.

| Control | What it changes |
| --- | --- |
| Search generative AI control, in Search Console settings | Site-wide choice about grounding and display, including links, in generative AI features on Google Search and Discover (AI Overviews, AI Mode). It does not control model training. Google says it is not a ranking or inclusion signal for the rest of Search. The site must be included here to be eligible for those features. |
| `nosnippet`, `data-nosnippet`, `max-snippet`, and `X-Robots-Tag` | Page- and passage-level preview controls for Search, including AI Overviews and AI Mode. `nosnippet` and `max-snippet` can also keep the content from being a direct input to those features. |
| Other Google generative-AI controls | Training and non-Search products such as the Gemini app are documented on the controls page. Read that page before changing them. This conventions file does not collapse them into the Search control. |

## If the citation is wrong

| Situation | Google's action |
| --- | --- |
| The AI response attributes a claim badly | Use the Feedback link under the generative response on the results page. |
| Your own page is ambiguous or wrong | Fix the page. Google picks the change up on the next crawl. URL Inspection can request a recrawl. For an urgent removal, the Removals tool drops the page from Google Search for about six months, not only from AI features. |
| A partner republishes your content and gets the citation | Ask the partner to noindex the copy. See the canonicalization troubleshooting guide. |
| Another site copies the content without permission | A DMCA request may apply. |
| A passage should not be quoted | `nosnippet`, `data-nosnippet`, or `max-snippet`. |

## How Google says to measure it

Search Console is the official source. The guide names:

- The Generative AI performance report, for clicks and impressions from AI Overviews and AI Mode.
- Pages with a relatively high click-through rate. Study why that page answers related questions, and look for a pattern you can apply to other pages you actually know.
- Compare mode, to see which pages earn impressions and clicks steadily and which spike and fade (news, seasonal).
- The Insights report. Query groups show the searches that led to an appearance. Groups trending up are a clue to what the audience is asking next.
- Impression share: how often generative AI responses for a query group included a link to the site. A low share on a topic the business is actually about is a reason to check freshness and whether the page answers the user's need.
- Platform properties (YouTube, Instagram, TikTok, X) when the same brand publishes there. A property group combines web and platform clicks and impressions.

Analytics and server logs can identify Google Search referrals. They do not, by themselves, split AI Overview clicks from classic results unless the implementation captures that. Do not invent the split.

Links shown in AI Overviews are included in the Search Console performance totals. Google's older AI Overviews appearance document says clicks, impressions, and position from those links are counted in the performance report. Use the Generative AI report when you need the AI subset. Do not add the two totals together unless you have confirmed they are disjoint for the property and date range you are reading.
