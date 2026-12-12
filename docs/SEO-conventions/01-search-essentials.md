# Search Essentials and what Google says to ignore

Official. Sources retrieved 12 December 2026.

Google Search Essentials are the core of eligibility and performance. They have three parts:

1. Technical requirements. What a page needs before it can be shown.
2. Spam policies. Behaviors that can lower a page or omit a site.
3. Key best practices. The moves Google says matter most.

Meeting all three does not guarantee crawling, indexing, or serving. Inclusion in Google Search is free.

Source: [Google Search Essentials](https://developers.google.com/search/docs/essentials), updated 10 December 2025.

## Key best practices

Google lists these as the practices with the most impact on ranking and appearance:

- Create helpful, reliable, people-first content.
- Use the words people would use to look for that content, in prominent places: the title, the main heading, alt text, and link text.
- Make links crawlable, so Google can find other pages from the links on the page.
- Tell people about the site in the communities where the audience already is.
- Follow the specific best practices for images, video, structured data, and JavaScript.
- Use search features that fit the site.
- Use the right opt-out when content should not appear.

Google's language systems can relate a page to queries that never appear verbatim on the page. Writing for readers, and covering the terms those readers actually use, is the brief. Exhaustive synonym coverage is not.

Source: [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), updated 1 December 2026.

## How long a change takes

Some changes show in hours. Others take months. Google's working advice is to wait a few weeks before judging whether a change helped, then iterate if the business can support another try. A change can also have no noticeable effect.

## What Google says not to spend time on

From the starter guide, updated 1 December 2026:

| Topic | Google's statement |
| --- | --- |
| Meta keywords | Google Search does not use the keywords meta tag. |
| Keyword stuffing | Repeating words to manipulate rankings violates the spam policies. |
| Keywords in the domain or URL path | Hardly any ranking effect beyond showing up in breadcrumbs. Pick the name for the business. |
| TLD (`.com`, `.guru`, and similar) | Matters when targeting a specific country, and even then it is usually a low-impact signal. Otherwise Google Search does not prefer one TLD over another. |
| Minimum or maximum length | Length alone does not rank a page. There is no word-count target. A page should have something to say. Natural variation in wording simply covers more of the ways people search. |
| Subdomain vs subdirectory | A business and operations choice. Google does not prescribe one. |
| PageRank | Still a fundamental link algorithm, and one signal among many. |
| Duplicate URLs | Accessing the same content at more than one URL is inefficient. It is not, by itself, a manual action. Copying other people's content is a different issue. See the spam policies. |
| Heading order and heading count | Semantic order helps screen readers. Google Search can understand pages that are not valid HTML, so heading order is not a Search ranking rule. There is no ideal number of headings. |
| E-E-A-T as a ranking factor | The starter guide's wording is that E-E-A-T is not a ranking factor. How Google still uses the idea is in [people-first content](02-people-first-content-eeat-ymyl.md). |

## Discovery, in the order Google suggests

1. Check whether the site is already indexed with a `site:` query, for example `site:example.com`.
2. If it is missing, check the technical requirements before anything else.
3. Most new pages are found from links on pages Google has already crawled. Promotion and ordinary links do that work. A sitemap is optional and is not a substitute for being linked.
4. Confirm that Google can fetch the same CSS and JavaScript a user needs. Blocking those resources can leave the page misunderstood.
5. If the page changes by the visitor's location, decide whether the version Google sees is acceptable. Google's crawler location is generally the United States. The URL Inspection tool in Search Console shows the fetched and rendered page.

To keep a URL out of results, use an indexing control such as `noindex` and still allow crawling of that URL. A `robots.txt` disallow often prevents crawling, and a blocked URL can still appear using the URL alone.

## Site organization

Reorganizing a site is optional. Search engines can understand pages without a perfect folder tree.

- Put useful words in URLs. `https://www.example.com/pets/cats.html` is easier to judge than a string of identifiers. URL words can appear as breadcrumbs.
- On sites with more than a few thousand URLs, grouping similar topics in directories helps Google learn how often those URLs change, and crawl them at different rates. Google's example is a rarely changing `/policies/` directory beside a frequently changing `/promotions/` directory.
- Prefer one URL per piece of content. If duplicates exist, a redirect to the preferred URL is the stronger signal. `rel="canonical"` is the alternative when a redirect is not possible. If you specify neither, Google chooses.

Details and signal strength are in [technical discovery](04-technical-discovery-indexing.md).
