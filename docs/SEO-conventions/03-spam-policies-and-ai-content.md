# Spam policies and generative AI on your site

Official. Sources retrieved 12 December 2026.

Spam, in Google's current definition, includes techniques that deceive users or manipulate Search systems into featuring content prominently. The policy text explicitly includes attempts to manipulate rankings and attempts to manipulate generative AI responses in Google Search. Policies apply to all web search results, including Google's own properties, and they cover practices Google has not listed by name.

Detection is automated, with human review when needed. Outcomes include ranking lower or not appearing at all. A structured-data manual action is separate: it removes rich-result eligibility and does not, by itself, change ordinary web ranking. Check the Manual Actions report in Search Console.

Source: [Spam policies for Google Web Search](https://developers.google.com/search/docs/essentials/spam-policies). The documentation index dated this page 23 November 2026.

## Practices that make a page ineligible or unsafe to scale

Use the policy page for the full text. The names and the practical test:

| Policy | Practical test |
| --- | --- |
| Cloaking | The visitor and Googlebot are shown different content in order to manipulate results. |
| Doorway abuse | Pages exist to intermediate and funnel people to another destination, without their own value. |
| Expired domain abuse | An expired domain's reputation is reused for content that does not match why the domain was trusted. |
| Hacked content | Someone else has placed content on the site. |
| Hidden text and link abuse | Text or links exist to be read by Search and hidden from people: white-on-white, off-screen CSS, zero opacity, a link on a single character. Accordions, tabs, slideshows, tooltips, and screen-reader text that improve use are allowed. |
| Keyword stuffing | Keywords or numbers are repeated unnaturally to manipulate rankings, including city lists and phone-number blocks with no added value. |
| Link spam | Links are created mainly to manipulate rankings: bought links that pass credit, excessive exchanges, automated links, widget links, footer links at scale, optimized links in forums. Paid links for advertising are allowed when they use `rel="nofollow"` or `rel="sponsored"`. |
| Machine-generated traffic | Automated queries to Google, including scraping results to check ranks, without permission. This also violates the Google Terms of Service. An audit must not script Google Search. |
| Malicious practices | Malware, unwanted software, and back-button hijacking. |
| Misleading functionality | The site pretends to offer a tool or a result and then does not. |
| Scaled content abuse | Many pages are generated mainly to manipulate rankings, with little or no value, however they are produced. |
| Scraping | Other sites' content is republished, lightly rewritten, or compiled without substantial added value. |
| Site reputation policy | Third-party pages are placed on a host site mainly to borrow ranking signals the host earned with its own content. Third-party content by itself is not a violation. Editorial work, news syndication, forums, and clearly disclosed advertorials meant for readers are Google's examples of what stays in bounds. Outside the EEA, the relevant pages can get a manual action. Inside the EEA, Google may instead rank that portion on its own, separate from the host domain. |
| Sneaky redirects | A user is sent somewhere they did not expect. |
| Thin affiliation | Affiliate pages add little original value beyond what the merchant already provides. |
| User-generated spam | Forums, comments, or other UGC are left open to spam. Google's starter guide says user-submitted links should get `nofollow` or a similar annotation automatically. |

Scaled content abuse is the policy most relevant to AI writing. Google's examples include:

- Using generative AI to produce many pages without adding value for users.
- Scraping feeds, search results, or other content and transforming it (synonyms, translation, other obfuscation) into many pages.
- Stitching pages together without adding value.
- Spreading that production across multiple sites to hide the scale.
- Many pages that read as nonsense but contain search keywords.

If that content is already on the site, Google's instruction is to exclude it from Search.

## Generative AI content that can stay

Google's page on [using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), updated 1 December 2026, allows AI as a tool for research and for adding structure to original content. The same page says generating many pages without added value may violate scaled content abuse.

Rules that follow from that page:

- The page still has to meet Search Essentials and the spam policies.
- Models predict likely words. They do not retrieve facts. Every AI-assisted claim needs a human fact-check before publication.
- That review includes metadata that can appear in Search: `title`, meta description, structured data, and image alt text.
- Structured data still has to follow the general guidelines and the feature-specific policies, and it should be validated.
- Where a reader would wonder how the content was made, explain the automation.
- For Merchant Center, AI-generated product images need IPTC `DigitalSourceType` of `TrainedAlgorithmicMedia`. AI-generated product title and description attributes must be labeled as AI-generated, separately from other product data.

The rater guidelines (10 December 2026) have sections Google points to for this judgment: scaled content abuse (4.6.5) and main content with little effort, originality, or added value (4.6.6). Those sections evaluate quality. They are not a recipe for ranking.

## Manipulation of AI answers

Because the spam policies name manipulation of generative AI responses, an audit must separate two things:

- A citation, a quotation, or a statistic that a reader needs, and that the page can stand behind.
- A rewrite whose purpose is to be quoted by an AI answer, including mass pages aimed at fan-out queries.

Google's 2 December 2026 AI optimization guide says that creating separate content for every query variation, primarily to manipulate rankings or generative AI responses, violates scaled content abuse. It also says a large number of pages does not make a site higher quality, and that the systems can judge relevance without an exact keyword match.

The measured effect of citations and statistics inside non-Google generative engines is recorded in [measured results](09-measured-results.md). Those results do not override this policy.
