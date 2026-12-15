# GrowB Dijital — Motion & Visual Concept

## World
**Petek Baskı Atölyesi (Tactile Honeycomb Press & Editorial Workshop):** A sunlit Cappadocia workshop of warm tuff paper (`#F4F3EB`, `#EBE9DF`), deep onyx ink (`#0C090D`), sunlit clay honeycomb geometry (`#EFC07B`), and pressed autumn-leaf stamps (`#E67333`). Every interaction behaves like heavy letterpress stock, magnetic brass tooling, and interlocking hexagonal cells—never neon, glassmorphism, or generic glow/beam/shimmer.

## Feeling
Tactile, architectural, decisive.

## Signature Moment
**Multi-Plane Studio Hero + Tactile 3D Showreel Sticker:** The founder portrait floats in depth between an interactive honeycomb blueprint lattice / warm paper grain and foreground editorial typography, flanked by a spring-damped 3D perspective video card with a hard dynamic offset shadow (replacing the old spinning gradient border beam) while keeping the primary CTA, phone number, and WhatsApp paths immediately visible.

## Set Pieces (7 Brand-Adapted Effects)
1. **Band 1 — Hero:** Multi-plane studio parallax + interactive honeycomb lattice & warm paper grain (`free-gsap-effects/parallax-hero` + `magicui/hexagon-pattern` + `magicui/noise-texture`).
2. **Band 1 — Hero Video Trigger:** Tactile 3D perspective card with hard dynamic offset shadow and internal layer parallax (`react-bits/TiltedCard` + Aceternity `3D Card Effect`), replacing `.animated-border-beam`.
3. **Band 1, Highlights, Band 6 & Footer — CTAs & Inline Emphasis:** Magnetic spring pull on primary/WhatsApp buttons (`react-bits/Magnet`) + animated SVG sunlit-clay brush underlines on key phrases (`magicui/highlighter` concept, zero-dep SVG).
4. **Band 2 — Client References Marquee:** Scroll-velocity-reactive dual counter-rotating marquee (`magicui/scroll-based-velocity` + `react-bits/ScrollVelocity`) with hard offset hover stamps.
5. **Band 3 — Services:** Focus-isolated service cells with numbered honeycomb indices, sibling dimming, hard autumn-leaf offset lift, and directional row highlight (`Aceternity Focus Cards` + `Card Hover Effect`).
6. **Band 4 — Onyx Manifesto & Metrics:** Scroll-scrubbed word-by-word kinetic manifesto reveal (`free-gsap-effects/scroll-text-highlight` + Codrops `ScrollTextMotion`) paired with spring-damped mechanical metric counters (`magicui/number-ticker`).
7. **Band 6 & Header — Action Rows + Reading Progress:** Direction-aware kinetic ribbon hover marquee on the three "Nasıl ilerleyelim?" links (`react-bits/FlowingMenu` + Codrops Marquee Menu) + razor-thin `2.5px` honey/leaf scroll progress hairline under the sticky header (`free-gsap-effects/scroll-progress`).

## Motion Personality
**Snappy editorial mechanical:**
- Entrances: `cubic-bezier(0.22, 1, 0.36, 1)` (`--t-quick: 0.22s`, `--t-base: 0.55s`, `--t-epic: 1.1s`).
- Pointer physics: critically/lightly damped springs (`stiffness: 180`, `damping: 18`) for magnetic buttons, 3D video card, and kinetic ribbon.
- Scroll beats: scrubbed smoothly via GSAP `ScrollTrigger` (never traps scroll; instant static state under `prefers-reduced-motion: reduce`).

## Material
Warm tuff paper + SVG micro-grain + hairline onyx rules (`rgb(12 9 13 / 0.12)`) + `2px` sunlit clay borders + hard `3px–5px` autumn-leaf/onyx offset shadows + sharp `4px`/`6px` editorial corners.

## Preserved Guardrails
- Turkish visitor copy untouched; English code/docs.
- Phone (`0541 484 24 26`) and WhatsApp CTAs remain prominently visible across Hero, Highlights, Band 6, and Footer.
- All text remains in server-rendered HTML (one `h1`, real `<a href>` links, untouched metadata/canonical/sitemap/JSON-LD).
- Complete, readable, zero-jank static experience when `prefers-reduced-motion: reduce` is enabled.
