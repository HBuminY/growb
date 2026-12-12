# Measured results: clicks, citations, and the GEO paper

Study notes. Retrieved 12 December 2026.

These numbers are not Google ranking factors. Each figure is tied to the sample and the date in its row. Several careful studies disagree with each other. An audit may cite a figure only with its source, date, and limit. An audit may not blend them into a single "AI Overviews reduce traffic by X" claim.

Google's own product description is in [generative AI features](08-google-generative-ai-features.md). Implement that. Use this file to set expectations about clicks and to avoid repeating tactics the evidence does not support.

## 1. People click less often when an AI summary is on the page

### Pew Research Center, 22 July 2025

Source: [Google users are less likely to click on links when an AI summary appears](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/).

| Item | Figure |
| --- | --- |
| Panel | 900 U.S. adults in KnowledgePanel Digital, browsing observed 1–31 March 2025 |
| Searches | 68,879 unique Google searches. Other engines were excluded |
| Searches with an AI summary | 12,593. Summaries were scraped 7–17 April 2025, after the browsing month, so the summary on record can differ from the one the person saw |
| Click on a traditional result | 8% of visits that had an AI summary, versus 15% of visits that did not |
| Click on a link inside the summary | 1% of visits that had a summary. Only the first three source URLs in the summary were captured. If a URL was both in the summary and in the classic results, the click was counted as a summary click |
| Session ended on that page | 26% of pages with a summary, versus 16% without |
| No click, and the person stayed on Google or left without using a result link | About two-thirds of searches, with or without a summary |

This is observed browsing of real people, not Search Console. It is U.S.-only, March 2025, and the summary text was collected later.

### Ahrefs, desktop Search Console aggregates

First study, 17 April 2025: [AI Overviews Reduce Clicks by 34.5%](https://ahrefs.com/blog/ai-overviews-reduce-clicks/).

- 300,000 keywords: 150,000 with an AI Overview and 150,000 informational keywords without one.
- 99.2% of the AI Overview keywords were informational, so the comparison was limited to informational intent.
- Desktop click-through rate from aggregated Google Search Console data (clicks divided by impressions), March 2024 versus March 2025.
- After accounting for the general drop in informational click-through rate, the position-1 rate on AI Overview keywords was 34.5% lower than the no-overview baseline they constructed.

Update, 4 February 2026, same method on December data: [AI Overviews Reduce Clicks by 58%](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/).

| Slice | December 2023 | December 2025 |
| --- | --- | --- |
| Position 1, informational keywords | 0.076 | 0.039 |
| Position 1, keywords that showed an AI Overview in December 2025 | 0.073 | 0.016 |

Those keywords did not show an AI Overview in December 2023. Ahrefs scaled the general informational decline onto the AI Overview cohort and got a forecast of about 0.037. The observed 0.016 is about 58% below that forecast. They publish the position-by-position gap as:

| Position | Click-through change they attribute to the overview |
| --- | --- |
| 1 | −58.0% |
| 2 | −50.8% |
| 3 | −46.4% |
| 4 | −38.8% |
| 5 | −32.6% |
| 6 | −30.5% |
| 7 | −29.7% |
| 8 | −28.8% |
| 9 | −29.7% |
| 10 | −19.4% |

Limits: observational, desktop, aggregated Search Console, informational queries, and a two-year gap chosen because December 2024 was already after the rollout. The keywords are labeled by whether an overview existed in the later month. This is not a randomized test, and it is not a measure of whether being cited recovers the click.

### Seer Interactive, 24 April 2026

Source: [AIO Impact on Google CTR: 2026 Update](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update).

| Item | Figure |
| --- | --- |
| Window | January 2025 through February 2026 |
| Sample | 53 tracked brands. 5.47 million queries, 2.43 billion organic impressions, 296.9 million paid impressions. Only queries with complete paid, organic, and SERP data in every month |
| Labeling caveat | AI Overview status is a single recent SERP snapshot, applied backward across all months. A query can be labeled "had an overview" in months before it had one |
| Organic CTR, overview present | 3.2% in January 2025, a low of 1.3% in December 2025, then 2.4% in February 2026. They describe the early-2026 move as an 85% rise off that December low |
| Organic CTR, no overview | 2.8% in January 2025 to 3.8% in February 2026 |
| Paid CTR, no overview | 26% in January 2025 to 21.8% in February 2026 |
| Paid CTR, overview present | 14.6% at the start of 2025 to 16.2% in February 2026 |
| Overview present, tracked brand not cited | Organic CTR down 67% across 2025, on 311 million organic impressions. Their translation: about 13,000 fewer organic clicks per 1 million impressions |
| Overview present, brand cited | Click-through held up better than the uncited case for much of 2025, then dropped in the fourth quarter |

Seer separates three states: no overview, overview and the brand is not cited, overview and the brand is cited. They note that a citation can be the result of stronger authority and content, so the cited-versus-uncited gap is not proof that the link itself caused the clicks. Their forward projections use ordinary least squares on 2025 with no seasonality adjustment. Treat them as directional.

### How to use the click studies together

All three sources describe fewer clicks on classic results when an AI summary is present, in the periods they measured. The size of the drop depends on the method: Pew's user panel (8% versus 15% any traditional click), Ahrefs' adjusted desktop position-1 rate (34.5% in early 2025, about 58% by December 2025), and Seer's brand panel (a fall to 1.3% and a partial rebound to 2.4%). Quote the study you mean. Do not average them.

Seer is the only one of the three that splits cited from uncited brands, and that split is not a causal estimate.

## 2. Citation overlap with organic rankings is unsettled

These vendors measure "what share of AI Overview citations also rank in the organic top 10." Their parsers, keyword sets, and definitions differ. The spread below is the finding.

| Source | Date | Sample | Top-10 overlap they report | Notes |
| --- | --- | --- | --- | --- |
| [Ahrefs](https://ahrefs.com/blog/search-rankings-ai-citations/) | 21 July 2025 | 1.9 million citations from 1 million overviews; top three most visible citations | 76.10% in the top 10. 9.50% in positions 11–100. 14.40% not in the top 100. 86% somewhere in the top 100 | Earlier parser. Not comparable line-by-line with the 2026 rerun |
| [Ahrefs update](https://ahrefs.com/blog/ai-overview-citations-top-10/) | 2 March 2026 | 863,000 keyword SERPs, 4 million overview URLs, after Gemini 3 and a parser change | All result blocks: 37.9% in the first 10 blocks, 31.2% in 11–100, 31.0% beyond 100. Blue links only: 37.10% top 10, 26.20% in 11–100, 36.70% not in the top 100 | Authors' interpretation: more of the citation set is coming from fan-out queries, so the cited URL often does not rank for the original query. The parser change also means part of the drop from 76% is measurement |
| [BrightEdge, one-year note](https://help.brightedge.com/resources/weekly-ai-search-insights/ai-overviews-one-year-presence-size-citing) | 12 February 2026 | Their Generative Parser, February 2025–February 2026 | About 16–17% top-10 overlap from February through July 2025, roughly flat. Share ranking somewhere in the top 100 rose from about 48.7% to about 53.1% in that window | Industry snapshots in the same piece vary widely. Healthcare and B2B tech near 23–24%. Restaurants near 9%. Ecommerce rose from 2.9% to 13.4% across their year-apart snapshots |
| [BrightEdge, 16-month overlap](https://www.brightedge.com/resources/weekly-ai-search-insights/rank-overlap-after-16-months-of-aio) | 18 September 2025 | Nine industries, May 2024–September 2025 | Overlap grew from 32.3% to 54.5% | Different window and, from the write-up, a different cut than the ~17% series. Do not merge it with the February 2026 note |
| [Originality.ai](https://originality.ai/blog/google-ranking-ai-citations-study) | Write-up updated 18 November 2025 | Citations compared with the top 100 organic results | 48% of overview citations appeared in the top 100. The other 52% had no rank in that top 100. Among the citations that did rank in the top 100, the cumulative share was 8.0% from position 1, 20.7% from the top 3, 31.5% from the top 5, 52.5% from the top 10, 88.7% from the top 30 | The headline "52% of citations appear in the top 10" describes the in-top-100 subset, not all citations. Of all citations, top-10 overlap is on the order of half of 48%, and the article does not publish that product as its headline |

What is safe to say: ranking in the top 10 and being cited are related, and they are not the same event. A large share of citations, in every study above, comes from URLs that are not in the top 10 for the query that was measured. Google's own description of query fan-out predicts that pattern. Publishing only to rank for the head query, or only to "be on page one," does not match either the vendor data or Google's documentation.

What is not safe to say: a single overlap percentage, or that a position guarantees a citation.

## 3. The GEO paper (KDD 2024)

Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, and Deshpande, [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), published at KDD 2024 (DOI `10.1145/3637528.3671900`).

This is the study that named GEO. It is a controlled experiment on a research generative engine, plus a Perplexity.ai run. It is not a measurement of Google's production AI Overviews, which did not work this way, and which Google later documented as ranking-plus-grounding-plus-fan-out.

### Setup

- GEO-bench: 10,000 queries, split 8,000 / 1,000 / 1,000. About 80% informational, 10% transactional, 10% navigational. Sources include real Bing and Google query sets (MS MARCO, ORCAS, Natural Questions) and harder sets (AllSouls, LIMA, and others). Category tags were assigned with GPT-4.
- Each query was paired with the cleaned text of the top five Google results.
- Visibility is an impression inside the generated answer, not a rank on a classic results page. Position-Adjusted Word Count weighs how much of the answer is attributed to a source and where that attribution sits. Subjective Impression adds human-style judgments. Improvements below are relative to an unedited baseline.

### What improved visibility in their engine

The methods that did the most, with small edits rather than a full rewrite:

| Method | What they changed | Relative improvement they report |
| --- | --- | --- |
| Cite Sources | Add citations to credible sources | Part of the leading group |
| Quotation Addition | Add quotations from credible sources | Part of the leading group |
| Statistics Addition | Replace qualitative wording with quantitative statistics where the page can support them | Part of the leading group |

Across the benchmark, those three methods were in the range of **30–40% relative improvement on Position-Adjusted Word Count** and **15–30% on Subjective Impression**. The paper's table summary says the best methods improved on the baseline by **41%** (Position-Adjusted Word Count) and **29%** (Subjective Impression).

Keyword stuffing, the classic SEO habit they tested, did not help. The paper's prose calls the gain little or none. The score table the roadmap prints puts stuffing at 17.8 against a 19.5 baseline, about 9 percent worse. On Perplexity it was often negative.

Other methods they tried — a more authoritative tone, simpler language, fluency edits, unique words, technical terms — were weaker and more dependent on the query type. The paper's best-category table, which is descriptive of their tags:

| Method | Categories where it ranked at the top of their breakdown |
| --- | --- |
| Cite Sources | Statement, facts, law and government |
| Quotation Addition | People and society, explanation, history |
| Statistics Addition | Law and government, debate, opinion |
| Authoritative tone | Debate-style questions and historical queries, in the discussion of that method |

Domain dependence is a result. A tactic that helped a factual page is not established for every page.

### When every source is optimized, lower-ranked pages gain and the top result gives share up

They then optimized all five sources at once. Relative visibility shifts by the source's classic rank (their Table 3):

| Method | Rank 1 | Rank 2 | Rank 3 | Rank 4 | Rank 5 |
| --- | --- | --- | --- | --- | --- |
| Cite Sources | −30.3% | +2.5% | +20.4% | +15.5% | +115.1% |
| Quotation Addition | −22.9% | −7.0% | +3.5% | +25.1% | +99.7% |
| Statistics Addition | −20.6% | −3.9% | +8.1% | +10.0% | +97.9% |

Inside one answer, citation space is competitive. Making every page "more citable" did not lift everyone. In their setup the fifth result gained on the order of a doubling, and the first result lost share.

### Perplexity.ai, in the same paper

On Perplexity, the best methods improved about **22%** on Position-Adjusted Word Count and **37%** on Subjective Impression. Keyword stuffing was often worse than the baseline. This is the paper's evidence that the pattern was not limited to their own engine. It is still one product, at one point in time, not Google.

### What the paper does not justify

- It does not justify adding citations, quotes, or statistics that the page cannot support. Invented precision is a factual-error problem under Google's helpful-content guidance, and on YMYL topics it is a trust failure.
- It does not justify a special writing style, `llms.txt`, or a schema.org type for AI. Google's 2 December 2026 guide says those are unnecessary for Google Search.
- It does not justify a separate page for every related query. That collides with scaled content abuse.
- The relative percentages are not expected lifts in Google rankings, impressions, or revenue.

Use the paper as evidence that, in the engines they tested, concrete and sourced statements were more likely to be carried into the answer than keyword-dense prose, and that this effect depended on the kind of question. On a Google property, those concrete statements earn their place because a reader needs them. See [people-first content](02-people-first-content-eeat-ymyl.md) and [Google's generative AI guide](08-google-generative-ai-features.md).

## 4. Figures the 12 December 2026 roadmap adds

The [roadmap](10-seo-geo-roadmap-2027.md) prints a research summary. These rows are what that page states. They do not replace the method notes above. The page itself says the Ahrefs and Seer numbers are correlations, and that the `llms.txt` count is one site over three days.

### GEO-bench scores, not only the relative range

The KDD paper's position-adjusted word score has a baseline of 19.5 on the roadmap's chart. The per-method scores it prints match the paper's table:

| Edit | Score | Change versus 19.5 |
| --- | --- | --- |
| Quotation | 27.8 | +43% |
| Statistics | 25.9 | +33% |
| Fluency | 25.1 | +29% |
| Cite sources | 24.9 | +28% |
| Technical terms | 23.1 | +18% |
| Plain language | 22.2 | +14% |
| Authoritative tone | 21.8 | +12% |
| Unique words | 20.7 | +6% |
| Keyword stuffing | 17.8 | −9% |

The 30–40 percent band in section 3 is the paper's summary of its leading methods. The table above is the same experiment, one method at a time. Keyword stuffing is below the unedited page, which is stronger than "little or no gain."

### Other measurements the roadmap names

| Claim on the page | Figure | Named source |
| --- | --- | --- |
| Organic CTR when an AI Overview is present, September 2025 | 0.61%, against 1.62% with no overview | Seer Interactive, September 2025 update |
| Organic clicks when the brand is cited in the overview | +35% | Seer Interactive |
| Cited pages are fresher than the organic results | 25.7% fresher | Ahrefs, 17 million citations, July 2025 |
| An LLM visitor versus an organic visitor | 4.4× the value | Semrush |
| An AI repeats the same brand list on a second trial | under 1 in 100 | SparkToro, 27 January 2026 |
| Verified bot requests that fetched `llms.txt` | 10 of 440 | AI Visibility Census, 1 November 2026, one site, three days |
| Spearman correlation with AI Overview visibility, 75,000 brands | branded mentions 0.664; branded anchors 0.527; branded search 0.392; Domain Rating 0.326; referring domains 0.295; backlinks 0.218; branded ad traffic 0.216 | Ahrefs |

The September 2025 Seer snapshot (0.61% versus 1.62%) is an earlier cut than the panel in section 1, which runs through February 2026 and shows a later rebound. Quote the date with the number.

Profound, 680 million citations, August 2024 through June 2025, share of all citations for the three sources the roadmap lists:

| Platform | Top three sources on the page |
| --- | --- |
| ChatGPT | Wikipedia 7.8%, Reddit 1.8%, Forbes 1.1% |
| Google AI Overviews | Reddit 2.2%, YouTube 1.9%, Quora 1.5% |
| Perplexity | Reddit 6.6%, YouTube 2.0%, Gartner 1.0% |

Those shares are of citations, not a recommendation to write for Reddit. The roadmap's own mention checks are real participation, not purchased or fake accounts. Google's guide still says manufactured mentions are not the quality signal. See [spam policies](03-spam-policies-and-ai-content.md).

Vercel/MERJ, cited for crawler behavior rather than for a traffic percentage: OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, and PerplexityBot do not render JavaScript. That claim is applied in [technical discovery](04-technical-discovery-indexing.md).

## 5. Figures this folder does not treat as established

- A universal zero-click rate for "AI search" in 2026. The studies above measure different actions (any click, position-1 CTR, brand CTR).
- A stable top-10 citation-overlap rate. The published range, under different methods, runs from the mid-teens to about three quarters.
- Any claim that `llms.txt`, content chunking, or AI-specific schema changes Google inclusion. Google says it does not use those for Search.
- Any dollar or traffic forecast for this project. None of the studies observed this site.
