# Roadmap

Do not skip ahead. A later phase is not done while an earlier one is open. The public site uses alternating crisp white `#FFFFFF` and warm paper `#F4F3EB` editorial bands, a `#EBE9DF` hero studio backdrop, onyx `#0C090D` text, mid-page manifesto/metrics band, and dark footer, sunlit clay `#EFC07B` primary buttons and service card borders, and autumn leaf `#E67333` accents. The header logo is `public/brand/growb_logo.svg`, with a collapsible mobile menu on small screens. Home, services, each service, prices, about, contact, the editorial rules, and the four legal pages are Turkish and server-rendered. City doorway URLs were not opened. Server-side validation for the `/iletisim` call-request form is built, while enquiry delivery/persistence and the client portal remain open.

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
| `/blog` | Writing index. Stays up when nothing is stored yet |
| `/blog/[slug]` | One stored post |

City URLs from the old site stay closed. `/blog` lists stored posts and says when none are stored yet. `/blog/[slug]` is one stored post. This phase is done for that map.

## Phase 2. Copy

Apply the [voice rules](../content/00-voice.md) and the [brand voice](../brand/03-voice.md).

- Home: the motto, who the work is for, three lines of work, and a plain path to prices and contact.
- Service pages: what is done, what is not, the time, and a link to the price page. No unmeasured percentage.
- Prices: the public amount, VAT, time, and condition. A "kazanç" row stays only when the sum is shown.
- About: Nevşehir / Cappadocia, GrowB as the publisher, and the founder's name only from what is already public.
- Contact: phone, email, hours. Do not invent an address.

Done for the addresses in phase 1. The copy is Turkish, the prices and conditions are the public ones, rank guarantees stay out, and the four agency-approved performance/service metrics appear in the homepage Onyx band.

## Phase 3. Build the pages

Put that copy on server-rendered pages using shadcn/ui primitives (`card`, `badge`, `separator`, `accordion`, `alert`, `button`, `input`, `checkbox`, `field`, `navigation-menu`). Color and type come from the theme variables. `className` is for layout. The sticky header (`~108px` desktop height) opens `Hizmetler` as a 3-category dropdown on desktop while keeping `/hizmetler` and all 13 service URLs linked directly in page HTML, and collapses into a toggleable mobile menu (`src/components/mobile-nav.tsx`) with an expandable `Hizmetler` submenu below `md`. Decorative dotted eyebrow badges were removed site-wide.

- **Home (`/`):**
  - Full-viewport studio hero (`#EBE9DF`) with left-aligned motto `h1` (`"İşinizi büyütecek gerçek çözüm sunan dijital ajansınız."`), compact left-aligned description, prominent `"Görüşme isteyin →"` primary CTA + `"Paket ve fiyatlar"`, large direct phone link (icon + number only), full-height vertical founder portrait (`src/assets/hero-poster.png`) centered up near the navbar, and the `"Tanıtım filmimiz"` showreel trigger (`src/components/hero-video.tsx`, portaled to `document.body` at `z-[100]` above the sticky header; on mobile, overlaid centered below the portrait's crossed arms).
  - Scope highlights card (`"Her şey şeffaf, her şey hızlı"`) with a 3× honeycomb watermark, setup/payment/ownership facts, and an `"Arayın veya yazın"` WhatsApp button with the WhatsApp logo.
  - 2-row slow counter-scrolling live client references marquee (`"İşlerini büyüttüğümüz referanslarımız."`) featuring all 7 client builds from `growbdijital.com` with local logos (`public/clients/*`), cities, and external links (pauses on hover/focus).
  - Services section (`"Bütün dijital ihtiyaçlarınız, tek çatıda."`) with a 2-column agency positioning statement above 3 full-bordered (`border-2 border-clay/80`) service category cards grouping all 13 services.
  - Deep Onyx (`#0C090D`) manifesto & metrics band pairing the uppercase agency manifesto (`"CİRONUZU ARTIRAN SATIŞ SİSTEMLERİ TESADÜFEN OLMAZ. BİZ İŞİMİZİ ASLA ŞANSA BIRAKMIYORUZ."`) with `"Rakamlarla İspatlanmış Gerçek Etki."` and 4 `--ink-soft` metric cards (`< 1.2 sn`, `10 sn`, `%84`, `1 Yıl`).
  - Sectors and live projects band, interactive FAQ accordion (`keepMounted` so all answers remain in server-rendered HTML), and closing `"Nasıl ilerleyelim?"` action rows with WhatsApp link.
- **Services (`/hizmetler` and `/hizmetler/[slug]`):** 13 services grouped under the 3 pillars with per-category numbering; each detail page pairs deliverable and step cards with links to `/fiyatlar` and `/iletisim`.
- **Prices (`/fiyatlar`):** Payment-model alert (`%50 başlangıç, %50 teslim`), 3 intro offer cards with `İlk kurulum` highlighted, 3 setup summary cards (`Temel Petek`, `Büyüme Kovanı`, `Altın Kovan`), and the comparison table with a fixed-width sticky label column on mobile.
- **About, editorial rules, contact, and legal:** Card-structured editorial pages and a 4-column directory footer with top statement and CTAs.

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
