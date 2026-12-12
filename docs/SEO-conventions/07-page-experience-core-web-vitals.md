# Page experience and Core Web Vitals

Official. Sources retrieved 12 December 2026.

Google's core ranking systems look for content that provides a good page experience. There is no single "page experience signal." The systems use a variety of signals that line up with the overall experience.

Source: [Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience). The documentation index dated this page 22 September 2026.

## What is used in ranking

Core Web Vitals are used by Google's ranking systems. Google recommends good Core Web Vitals for Search and for users. A good Search Console or lab score does not mean the page will rank first. Chasing a perfect score only for SEO is called out as a poor use of time.

Other page-experience aspects — HTTPS, mobile layout, ads, interstitials — do not, in Google's FAQ wording, directly help a page rank higher. They make the site more satisfying, which is the direction the ranking systems reward. They are still worth fixing.

Search tries to show the most relevant content even when the page experience is poor. When many pages are similarly helpful, a better page experience can contribute to success.

Evaluation is generally page-specific, including page experience. Google also has some site-wide assessments.

## Self-check

Yes is the passing direction:

- Good Core Web Vitals.
- Served securely (HTTPS).
- Displays well on mobile.
- Ads do not distract from or cover the main content.
- No intrusive interstitials.
- A visitor can tell the main content apart from the rest of the page.

Tools Google names: the Core Web Vitals report, the Search Console HTTPS report, Chrome's security indicator, the intrusive-interstitials guide, Lighthouse, and experimental Chrome UX Report (CrUX) ad metrics for ad count, density, and weight.

The helpful-content guide points at this same page. Page experience is part of content quality, not a separate project that replaces it.

## The three metrics

Measured on real users (field data), at the 75th percentile, separately for mobile and desktop. A page passes a metric when at least 75 percent of page views are in the "good" band. If at least 25 percent are "poor," the metric is poor.

Thresholds, from [Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals) (updated 10 December 2025), [Search Console Help](https://support.google.com/webmasters/answer/9205520), and [web.dev](https://web.dev/articles/vitals) (thresholds article last updated 7 May 2025):

| Metric | What it measures | Good | Needs improvement | Poor |
| --- | --- | --- | --- | --- |
| LCP, Largest Contentful Paint | Loading. When the largest visible element (often an image, video, or text block) has painted. | ≤ 2.5 s | ≤ 4 s | > 4 s |
| INP, Interaction to Next Paint | Responsiveness across clicks, taps, and keyboard input for the whole visit. The reported value is the longest interaction, ignoring outliers (one worst interaction dropped per 50). | ≤ 200 ms | ≤ 500 ms | > 500 ms |
| CLS, Cumulative Layout Shift | Unexpected layout movement over the life of the page. | ≤ 0.1 | ≤ 0.25 | > 0.25 |

In the Search Console report, a URL group needs enough data for both LCP and CLS before it appears. The group's status is its worst metric. Mobile and desktop are separate: a URL can be good on mobile and needs-improvement on desktop.

INP replaced First Input Delay as a Core Web Vital. FID is not the metric to audit.

Lab tools (Lighthouse) are for debugging. They are not the field data Google’s report uses. A lab pass and a field failure can both be true.

## What an audit can honestly say

- If CrUX or Search Console field data exists for the URL or origin, report the 75th-percentile LCP, INP, and CLS, and the device split.
- If only a lab run exists, label it as lab data and do not call the page "good" on Core Web Vitals.
- If neither exists, say the field data is missing. Do not estimate a score from a screenshot.
- Note HTTPS, a broken mobile layout, interstitials, and ad overlays as page-experience defects. Do not describe them as direct ranking boosts.
