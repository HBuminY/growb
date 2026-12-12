# Technical discovery, indexing, and canonicals

Official. Sources retrieved 12 December 2026.

## The only technical requirements

A page is eligible to be indexed when all three are true. Eligibility is not a promise of indexing.

1. Googlebot is not blocked. The page is public. A login wall is not crawlable. `robots.txt` disallows, and other access blocks, keep the page out of normal indexing.
2. The page works. Google receives HTTP `200`. Client and server error pages are not indexed. Check the status in URL Inspection.
3. The page has indexable content. The text is in a file type Google Search supports, and the content does not violate the spam policies.

Source: [Google Search technical requirements](https://developers.google.com/search/docs/essentials/technical), updated 18 December 2025.

`robots.txt` and `noindex` do different jobs. A disallow stops the crawl, and the URL can still appear in results. `noindex` is how you tell Google not to index a URL, and Google must be allowed to crawl the URL in order to see that tag.

Search Console reports for this check: URL Inspection for one URL, plus the Page indexing report and the Crawl stats report for the site. Those two site reports do not list the same problems.

## Crawlable links and resources

Google discovers URLs in the `href` of HTML links. JavaScript may inject links, if those links are real crawlable links. `nofollow` is the mechanism for links you do not want used as discovery.

The crawler needs the CSS and JavaScript that a user needs. Blocking them can prevent Google from understanding the page.

Internal links are how both users and Google move through the site. Anchor text should say what the destination is. Links to untrusted external pages should use `nofollow` or a similar annotation. User-generated links should receive that annotation automatically.

For a very large, frequently updated site, crawl budget is a separate guide. Most sites never need to manage it.

## JavaScript

Google processes JavaScript in three phases: crawling, rendering, indexing.

- Googlebot fetches a URL only if `robots.txt` allows it. It does not render JavaScript from blocked files or blocked pages.
- It parses the HTTP response for `href` links and queues them.
- Pages with HTTP 200 are queued for rendering unless a robots meta tag or header says not to index. Rendering uses a headless Chromium and can be seconds or longer, depending on resources.
- After rendering, Google parses the rendered HTML for more links and uses that HTML for indexing.
- Non-200 responses, such as a 404, may skip rendering.

Server-side rendering or pre-rendering still helps, because the site is faster for users and for crawlers, and because not every bot executes JavaScript. Google can index client-rendered content when it is not blocked. The work is harder to debug.

Source: [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), documentation index date 4 March 2026.

### Frontier AI crawlers do not render JavaScript

Study, as cited by the [2027 roadmap](10-seo-geo-roadmap-2027.md). Vercel/MERJ's crawler measurement found that OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, and PerplexityBot do not execute JavaScript. Copy, price, and author text that exist only after a client-side fetch are invisible to those bots. The roadmap scores raw HTML 10 for frontier AI GEO and 7 for Google SEO, because Google can render and still recommends server rendering.

The practical test is `curl` of the URL, and the same request with the search bot's user agent. The title and the main text have to be in that response. Navigation has to be an `<a href>`, not a click handler that only the browser runs.

Blocking the search bot is a different failure. OpenAI's documentation says a site that disallows OAI-SearchBot is not shown in ChatGPT search answers. Perplexity and Anthropic document the same kind of loss for their search bots. The roadmap says those robots changes show up in about 24 hours. Training bots (GPTBot, ClaudeBot, Google-Extended) are a separate decision and, on those companies' docs, do not control search inclusion. Google-Extended does not control Google Search.

### Canonicals and JavaScript

Set `rel="canonical"` in the original HTML. If JavaScript also sets it, it must set the same URL, and there must be only one canonical tag. Conflicting or duplicate canonicals produce unexpected choices. If the canonical cannot be in the HTML, omit it from the HTML and set it only with JavaScript.

## Duplicates and canonical signals

Duplicate content is the same material at more than one URL. It is not a spam-policy violation. It wastes crawl and confuses users. Google will pick a canonical if you do not.

Signals, from strongest influence to weakest, in [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) (documentation index date 10 July 2026):

1. Redirects. A strong signal that the target should be canonical.
2. `rel="canonical"` link annotations. A strong signal.
3. Inclusion in a sitemap. A weak signal.

Using more than one of these together raises the chance that the preferred URL is the one shown. None of them is required.

On sites with more than a few thousand URLs, directory grouping also teaches Google which sections change often. See [Search Essentials](01-search-essentials.md).

## Sitemaps

A sitemap lists the URLs you care about. It is optional. Some CMSs emit one automatically. Google's starter guide says to put discovery and promotion ahead of the sitemap. A sitemap helps canonicalization only weakly, and only for URLs that are in it.

## What to verify on a single URL

Record, from the response itself:

- Final URL after redirects, and each status code along the way.
- `robots.txt` rule that matches the URL, if any.
- Robots meta tag and `X-Robots-Tag` header: `noindex`, `nosnippet`, `max-snippet`, `max-image-preview`, `max-video-preview`.
- Canonical link, and whether the HTML source and the rendered DOM agree.
- Whether the main text is in the HTML response or only appears after JavaScript.
- Whether CSS and JS URLs return successfully and are not disallowed.
- `hreflang` only when the site actually targets more than one language or region. Do not invent alternates.

Index status, the rendered HTML Google stored, and the declared canonical Google chose are visible in URL Inspection. They are not visible from a local fetch.
