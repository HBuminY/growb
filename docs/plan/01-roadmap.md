# Roadmap

Do not skip ahead. A later phase is not done while an earlier one is open. The public site uses alternating crisp white `#FFFFFF` and warm paper `#F4F3EB` editorial bands, onyx text and dark footer `#0C090D`, sunlit clay `#EFC07B` primary buttons, and autumn leaf `#E67333` micro-accents. The header logo is `public/brand/growb_logo.svg`. Home, services, each service, prices, about, contact, the editorial rules, and the four legal pages are Turkish and server-rendered. City doorway URLs were not opened. Server-side validation for the `/iletisim` call-request form is built, while enquiry delivery/persistence and the client portal remain open.

## Phase 0. Rules and theme

Done when the brand, voice, current-site, and goal files are under `docs/`, `globals.css` sets the white/warm-paper/onyx editorial palette with sunlit clay CTAs and autumn leaf accents, headings pair Montserrat with italic Newsreader, body is Source Sans 3 with `latin-ext`, the spelling is GrowB, and the header logo is the supplied file.

This phase is done.

## Phase 1. URL map

Decide the addresses. Do not write the pages yet.

- Home, services, each service, prices, about, contact, and the four legal pages.
- City URLs either close, or open only when that city has work of its own. Do not open five doorway copies.
- A blog opens only when there is a real piece to publish. Do not open an empty blog URL.
- Each address has one job, one title, and an `updated` date, wired the way `src/content/pages.ts` already is.

The addresses that are open:

| Path | Page |
| --- | --- |
| `/` | Home |
| `/hizmetler` | Service index |
| `/hizmetler/[slug]` | The thirteen services |
| `/fiyatlar` | Prices |
| `/hakkimizda` | About |
| `/iletisim` | Contact |
| `/yayin-ilkeleri` | Editorial rules |
| `/kvkk-aydinlatma-metni` | KVKK notice |
| `/gizlilik-politikasi` | Privacy |
| `/cerez-politikasi` | Cookies |
| `/mesafeli-hizmet-sozlesmesi` | Distance-service contract |

City URLs from the old site stay closed. There is no blog. This phase is done for that map.

## Phase 2. Copy

Apply the [voice rules](../content/00-voice.md) and the [brand voice](../brand/03-voice.md).

- Home: the motto, who the work is for, three lines of work, and a plain path to prices and contact.
- Service pages: what is done, what is not, the time, and a link to the price page. No unmeasured percentage.
- Prices: the public amount, VAT, time, and condition. A "kazanç" row stays only when the sum is shown.
- About: Nevşehir / Cappadocia, GrowB as the publisher, and the founder's name only from what is already public.
- Contact: phone, email, hours. Do not invent an address.

Done for the addresses in phase 1. The copy is Turkish, the prices and conditions are the public ones, and unmeasured rank, speed, and return figures were left out.

## Phase 3. Build the pages

Put that copy on server-rendered pages using shadcn/ui primitives (`card`, `badge`, `separator`, `accordion`, `alert`, `button`, `input`, `checkbox`, `field`, `navigation-menu`). Color and type come from the theme variables. `className` is for layout. The header navigation opens `Hizmetler` as a 3-category dropdown while keeping `/hizmetler` and all 13 service URLs linked directly in page HTML.

- **Home (`/`):** Two-column hero (motto `h1`, primary/secondary CTAs, direct phone, and scope summary card), open 4-step process row, 3 service pillars grouping the 13 services (not a 13-card grid), sectors and live client builds, interactive FAQ accordion (`keepMounted` so all answers remain in server-rendered HTML), and a closing CTA card with WhatsApp link.
- **Services (`/hizmetler` and `/hizmetler/[slug]`):** 13 services grouped under the 3 pillars with per-category numbering; each detail page pairs deliverable and step cards with links to `/fiyatlar` and `/iletisim`.
- **Prices (`/fiyatlar`):** Payment-model alert (`%50 başlangıç, %50 teslim`), 3 intro offer cards with `İlk kurulum` highlighted, 3 setup summary cards (`Temel Petek`, `Büyüme Kovanı`, `Altın Kovan`), and the comparison table with a fixed-width sticky label column on mobile.
- **About, editorial rules, contact, and legal:** Card-structured editorial pages and a 3-column footer.

Done for the addresses in phase 1. Each returns 200 from the server, `curl` shows the title and main text, and desktop (`1440x900`) and mobile (`390x844`) layouts pass visual checks without horizontal overflow.

## Phase 4. Enquiries and legal text

- A call form on `/iletisim`: service/package, sector, phone, preferred time slot, a link to `/kvkk-aydinlatma-metni`, and a required consent checkbox.
- WhatsApp links go to the real line (`+905414842426`).
- The four legal pages are published from the existing text and included in the sitemap without a sales claim.
- Form validation runs on the server (`src/app/iletisim/actions.ts`): requests without KVKK consent are rejected, entered fields and selections are preserved on error, and valid submissions display an accessible confirmation summary with a prefilled WhatsApp link.

**Remaining in Phase 4:** Connect `submitContactRequest` in `src/app/iletisim/actions.ts` to persistent storage or notification delivery (email/Telegram/CRM), and add a non-indexed thank-you route if URL-based conversion tracking is needed later.

## Phase 5. Search audit

Run [SEO-VERIFY](../workflows/SEO-VERIFY.md) on the live URLs. Raw HTML, `robots.txt`, sitemap, canonicals, JSON-LD. JSON-LD says only what the page shows. The Organization name is GrowB. `sameAs` lists only profiles that exist: the site and Instagram.

If a city doorway is closed, record a 404 or a 301 in Search Console. A 301 is allowed only when the target is that city's real page.

Done when the audit note is under `docs/workflows`, no K1 failure is open, production is allowed to be indexed, and `NEXT_PUBLIC_SITE_URL` is growbdijital.com.

## Phase 6. Portal

The transparency promise: the client sees spend, enquiries, and the result. That does not get squeezed into the marketing site. It is a separate app and a separate phase. The site does not show a "live portal" screenshot before that phase exists.

Done when a client sees their own data, cannot see anyone else's, and a figure in the report comes from the ad account.
