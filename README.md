# Growb

Next.js site with server-rendered pages, shadcn/ui, and the technical setup from `docs/SEO-conventions/`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Local and preview builds send `noindex`. Set `SITE_ENV=production`, or deploy to Vercel production, before the site should be indexed. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the public origin first.

## Before a public launch

- Put a real address in `NEXT_PUBLIC_CONTACT_EMAIL`.
- Replace the starter sentences in `src/app` when the site has its own subject. Keep the title, the `h1`, and the lede in agreement, and update `updated` in `src/content/pages.ts` only when the content has substantially changed.
- Add a byline only for a real person. `articleJsonLd` in `src/lib/structured-data.ts` is unused until that page exists.
- Optional: set `INDEXNOW_KEY`, then run `npm run indexnow` from the deploy hook. The same key is served at `/indexnow-key.txt`.

The audit order for a page is `docs/workflows/SEO-VERIFY.md`.

## Agent skills

Project skills live in `.agents/skills/`: shadcn, Vercel’s React performance rules, and the web interface guidelines. Next.js also writes version-matched instructions into `AGENTS.md`.
