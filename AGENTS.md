<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## GrowB

Read `docs/conventions/00-language.md` before writing. Code and docs stay English. Turkish is only for text a visitor reads, and for quotes of that text. Read `docs/00-index.md` before changing the brand, the Turkish copy, the page map, or the theme. The wordmark is GrowB. Gold is the action color, not body text. Do not publish a rank guarantee, an unmeasured percentage, or a translated slogan.

## GrowB SEO and GEO

Before changing pages, metadata, robots, or the sitemap, read `docs/workflows/SEO-VERIFY.md` and the files it names in `docs/SEO-conventions/`. Those notes outrank a generic SEO or GEO skill.

- The words that matter are in server-rendered HTML. Do not load the main text with a client fetch.
- Navigation and in-content links are `<a href>`.
- One `h1` per page. Titles and descriptions are unique and match the visible page.
- Canonicals, the sitemap, and JSON-LD come from `src/content/pages.ts` and `src/config/site.ts`. Sitemap `lastModified` is the page's `updated` date, not `new Date()`.
- JSON-LD describes only what the page shows. Do not invent authors, reviews, ratings, or `sameAs` profiles. `articleJsonLd` waits for a real byline.
- Do not add `llms.txt`, a keywords meta tag, or extra URLs that only exist to match related queries.
- `src/app/robots.ts` follows the roadmap template. Training bots stay allowed unless `ROBOTS_ALLOW_TRAINING=false`.
- The site sends `noindex` unless `SITE_ENV=production` or `VERCEL_ENV=production`.

