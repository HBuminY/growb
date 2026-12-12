# Structured data

Official. Sources retrieved 12 December 2026.

Structured data makes a page eligible for a rich result. It does not guarantee that the rich result will show, and it is not required for AI Overviews or AI Mode.

Google's 2 December 2026 guide says this directly: there is no special schema.org markup for generative AI search. Keep using structured data as part of ordinary SEO, because it is how a page becomes eligible for rich results. Over-focusing on it for AI answers is listed among the things to ignore.

## Eligibility

To be eligible, markup must follow the [general structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (documentation index date 10 July 2026), the guide for that feature, Search Essentials, and the content policies.

Supported formats:

- JSON-LD, which Google recommends.
- Microdata.
- RDFa.

Do not block the page from Googlebot with `robots.txt`, `noindex`, or another access control if you want the rich result.

A rich result can be missing even when the Rich Results Test passes, because:

- Eligibility is not display. The result depends on the query, history, location, and device. A text result may be the better result.
- The markup does not represent the main content, or it is misleading.
- The markup is wrong in a way the test did not catch.
- The content the markup describes is hidden from the reader.
- The page fails a guideline, a feature policy, Search Essentials, or a content policy.

A structured-data manual action removes rich-result eligibility. It does not remove the page from ordinary web ranking. Check Manual Actions in Search Console.

## Quality rules

These are not fully machine-checkable. Violating them can suppress a rich result or cause a spam action.

- Follow the spam policies.
- Keep time-sensitive facts current. Stale time-sensitive content is not shown as a rich result.
- Mark up original content that you or your users created.
- Mark up only what the reader can see. If JSON-LD names a performer, the HTML body has to be about that performer.
- Do not mark up fake reviews, irrelevant content, or content that impersonates a person or organization or misstates ownership, affiliation, or purpose.
- Feature-specific policies still apply. `JobPosting` is Google's example: job markup also has to follow the job-posting content policies.
- The type has to match the page. A woodworking tutorial marked up as a recipe is the documented example of irrelevant markup.
- Include every required property for that type. Missing required properties means no eligibility.
- Recommended properties raise the quality of the result for users. Google's examples are a salary on a job posting, and real reviews on a recipe.

## What to check on a page

1. Is there a rich-result type that matches the purpose of this page? If not, do not add markup to "help AI."
2. Does every value in the markup also appear as visible content?
3. Are required properties present, and do recommended properties that the business actually knows (price, availability, author, date) match the page?
4. Does the Rich Results Test pass, and does Search Console's enhancement report agree after the page is indexed?
5. For AI-generated product data in Merchant Center, labeling rules are separate from schema.org. See [spam and AI content](03-spam-policies-and-ai-content.md).

`WebSite` structured data is one of the sources Google may use when generating a title link. It is not a general ranking boost. See [on-page appearance](05-on-page-appearance.md).
