# SEO and GEO conventions

Researched 12 December 2026. These notes summarize Google's own Search documentation and a small set of published studies. They are a working reference for this project, not a copy of those sources.

Re-check the linked Google pages before treating a tactic as current. Google updates Search Central without notice, and third-party measurements of AI Overviews move faster than the documentation.

## How to read a claim in this folder

| Label | Meaning |
| --- | --- |
| Official | Stated by Google on Search Central, Search Console Help, web.dev, or the Search Quality Rater Guidelines. |
| Study | A named dataset with a date and a method. The number applies only inside that method. |
| Conflict | Two credible measurements disagree. Do not average them into one figure. |
| Open | Google has not published a number, and no study here measures it cleanly. |

Google's position, as of the 2 December 2026 optimization guide, is that visibility in AI Overviews and AI Mode is still SEO. "GEO" and "AEO" are industry names. They are not a second ranking system with its own markup.

## Files

1. [Search Essentials and what Google says to ignore](01-search-essentials.md) — eligibility, discovery, and the practices Google says have little or no effect.
2. [People-first content, E-E-A-T, and YMYL](02-people-first-content-eeat-ymyl.md) — helpful-content questions, Who / How / Why, and the 10 December 2026 rater guidelines.
3. [Spam policies and generative AI on your site](03-spam-policies-and-ai-content.md) — what can remove or demote a page, including scaled AI content.
4. [Technical discovery, indexing, and canonicals](04-technical-discovery-indexing.md) — the three technical requirements, JavaScript, duplicates, and sitemaps.
5. [Titles, snippets, links, images, and video](05-on-page-appearance.md) — what actually influences the result the user sees.
6. [Structured data](06-structured-data.md) — rich-result eligibility, and why schema is not an AI Overview requirement.
7. [Page experience and Core Web Vitals](07-page-experience-core-web-vitals.md) — current thresholds and what Google says ranks.
8. [Generative AI features on Google Search](08-google-generative-ai-features.md) — official selection, controls, measurement, and rejected shortcuts.
9. [Measured results: clicks, citations, and the GEO paper](09-measured-results.md) — Pew, Ahrefs, Seer, citation-overlap studies, and the KDD 2024 GEO paper, with methods and limits.

The audit procedure that applies these files to a single page is [SEO-VERIFY](../workflows/SEO-VERIFY.md).

## Primary sources

- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), updated 1 December 2026.
- [Google Search Essentials](https://developers.google.com/search/docs/essentials), updated 10 December 2025.
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
- [Spam policies for Google Web Search](https://developers.google.com/search/docs/essentials/spam-policies).
- [Guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), updated 2 December 2026.
- [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality).
- [Search Quality Rater Guidelines](https://static.googleusercontent.com/media/guidelines.raterhub.com/en/en/searchqualityevaluatorguidelines.pdf), General Guidelines, 10 December 2026.
- Aggarwal et al., [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), KDD 2024.
