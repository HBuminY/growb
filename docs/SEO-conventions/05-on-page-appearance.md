# Titles, snippets, links, images, and video

Official. Sources retrieved 12 December 2026.

Google generates the title link and the snippet automatically. You influence the inputs. You do not choose the final string for a given query.

## Title links

The title link is the headline of the result and a main reason people click. Sources Google lists, in [Influencing title links](https://developers.google.com/search/docs/appearance/title-link) (updated 10 December 2025):

- The `title` element.
- The main visual title on the page.
- Heading elements, such as `h1`.
- `og:title`.
- Other text made large and prominent with styling.
- Other text on the page.
- Anchor text on the page.
- Text of links that point to the page.
- `WebSite` structured data.

Write a title that is unique to the page, clear, concise, and accurate. Include the site or business name, and location when location is part of the offer. Avoid:

- Vague titles such as "Home" or "Profile".
- Keyword stuffing. A few descriptive terms help. Repeating the same phrase does not, and it can look spammy.
- Boilerplate that is identical across pages, or that changes only one token ("Cheap products in {city}").

There is no documented character limit. Google truncates the title link to the device width. Changes to these sources are noticed after recrawl and reprocessing, which can take days to weeks. URL Inspection can request recrawling. Google does not accept manual title-link edits for a site.

The starter guide (1 December 2026) says a CMS usually maps the title you write into the `title` element. The writing is the work.

## Snippets

A snippet is the description under the title. Google builds it mainly from page content, and it can differ by query, because the snippet is meant to preview the part of the page that matches that search.

Google sometimes uses the meta description when that text describes the page more accurately than a passage from the body. A useful meta description is short, unique to the page, and covers the points that matter.

Source: [Snippets](https://developers.google.com/search/docs/appearance/snippet), documentation index date 20 April 2026, and the starter guide.

Controls, which also apply to AI Overviews and AI Mode:

| Control | Effect |
| --- | --- |
| `nosnippet` | No text snippet. Also an option to prevent the content being used as a direct input for AI Overviews and AI Mode. |
| `max-snippet:N` | Maximum snippet length. Same AI-input option as `nosnippet` when used to limit what can be taken. |
| `data-nosnippet` | Excludes a specific element from the snippet. |

These are preview controls. They are the wrong tool if the goal is to be cited. Use them when a passage should not be shown.

## Links

Links are how Google finds most new pages, and they corroborate what the page claims.

- Anchor text names the destination in words a person understands.
- Link when the destination adds context the reader needs.
- Untrusted destinations get `nofollow` or a similar annotation, so the site is not associated with them.
- User-generated links get that annotation from the CMS, without a manual step.

Link spam — buying ranking credit, excessive exchanges, automated links — is covered in [spam policies](03-spam-policies-and-ai-content.md).

## Images

People search visually, and an image can be the first contact with the site. Google's starter-guide rules:

- Use sharp, clear images, placed next to the text they illustrate. Nearby text is a clue to what the image means on that page.
- Write alt text that states the relationship between the image and the content. The `alt` attribute on `img` is the HTML. Decorative images can have empty alt. Keyword lists in alt text are stuffing.

The same image practices feed generative AI features on Search, which can surface images as well as page links. There is a separate image SEO guide for sites where images are the product. Follow it when images are a primary result type. There is no extra image format required for AI Overviews.

## Video

When a page is primarily about one video, that page can be eligible for video results.

- Use a high-quality video on its own page, next to text about that video.
- Write a descriptive title and description on the video itself. Title rules are the same rules as page titles.

Sites that are mainly video should follow the video SEO documentation. YouTube and other platforms can also be added as Search Console properties so their generative-AI performance is visible. That measurement step is in [generative AI features](08-google-generative-ai-features.md).

## Ads

Ads are expected. They become a problem when they distract from the content or block it, including interstitials that make the site hard to use. Page experience treats this as part of whether a visitor can tell main content from everything else. See [page experience](07-page-experience-core-web-vitals.md).

## Promotion

Google lists social, community participation, online and offline advertising, and word of mouth as ways new content gets found. Word of mouth is described as one of the most lasting. Offline materials (cards, letterhead, posters) and newsletters people asked for are part of the same idea.

Promotion can be overdone. Audiences fatigue, and some tactics are treated as manipulation of results. The spam policies are the boundary, especially link schemes dressed up as promotion.
