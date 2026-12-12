# Roadmap

Do not skip ahead. A later phase is not done while an earlier one is open. The theme is in place. The four pages that exist are Turkish. The service catalog, prices, and legal pages are not built yet.

## Phase 0. Rules and theme

Done when the brand, voice, current-site, and goal files are under `docs/`, `globals.css` uses the guide's hex colors, headings are Montserrat, body is Source Sans 3 with `latin-ext`, and the spelling is GrowB.

This phase is the visual frame. It is done.

## Phase 1. URL map

Decide the addresses. Do not write the pages yet.

- Home, services, each service, prices, about, contact, and the four legal pages.
- City URLs either close, or open only when that city has work of its own. Do not open five doorway copies.
- A blog opens only when there is a real piece to publish. Do not open an empty blog URL.
- Each address has one job, one title, and an `updated` date, wired the way `src/content/pages.ts` already is.

Done when the address list is a table in this file, and phase 2 writes only to those addresses.

## Phase 2. Copy

Apply the [voice rules](../content/00-voice.md) and the [brand voice](../brand/03-voice.md).

- Home: the motto, who the work is for, three lines of work, and a plain path to prices and contact.
- Service pages: what is done, what is not, the time, and a link to the price page. No unmeasured percentage.
- Prices: the public amount, VAT, time, and condition. A "kazanç" row stays only when the sum is shown.
- About: Nevşehir / Cappadocia, GrowB as the publisher, and the founder's name only from what is already public.
- Contact: phone, email, hours. Do not invent an address.

Done when every page's title, opening sentence, and body are Turkish, and an owner can tell what they would be buying.

## Phase 3. Build the pages

Put that copy on server-rendered pages. If a new component is needed, check shadcn first. Color and type come from the theme variables. `className` is for layout.

The home page is not a card grid. Wide space, one idea, one button to the next step.

Done when every phase 1 address returns 200, no English placeholder remains, and `curl` shows the title and the main text.

## Phase 4. Enquiries and legal text

- A call form: service, sector, phone, time. A link to the KVKK text and a consent control.
- WhatsApp goes to the real line.
- The four legal pages move after the existing text is read. Do not add an invented clause.
- The form does not live only in browser state. Submission happens on the server.

Done when a form without consent does not send, the thank-you page is not indexed, and the legal pages are in the sitemap without a sales claim.

## Phase 5. Search audit

Run [SEO-VERIFY](../workflows/SEO-VERIFY.md) on the live URLs. Raw HTML, `robots.txt`, sitemap, canonicals, JSON-LD. JSON-LD says only what the page shows. The Organization name is GrowB. `sameAs` lists only profiles that exist: the site and Instagram.

If a city doorway is closed, record a 404 or a 301 in Search Console. A 301 is allowed only when the target is that city's real page.

Done when the audit note is under `docs/workflows`, no K1 failure is open, production is allowed to be indexed, and `NEXT_PUBLIC_SITE_URL` is growbdijital.com.

## Phase 6. Portal

The transparency promise: the client sees spend, enquiries, and the result. That does not get squeezed into the marketing site. It is a separate app and a separate phase. The site does not show a "live portal" screenshot before that phase exists.

Done when a client sees their own data, cannot see anyone else's, and a figure in the report comes from the ad account.
