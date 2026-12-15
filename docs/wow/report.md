# GrowB Dijital — Visual & Motion Upgrade Report

## Concept
**Petek Baskı Atölyesi (Tactile Honeycomb Press & Editorial Workshop):** Warm tuff paper (`#F4F3EB`, `#EBE9DF`), deep onyx ink (`#0C090D`), sunlit clay honeycomb geometry (`#EFC07B`), and pressed autumn-leaf stamps (`#E67333`). Sharp `4px`/`6px` corners, hard offset shadows, zero generic glow/beam/shimmer effects.

## Implemented Effects (7 Brand-Adapted Set Pieces)
1. **Band 1 — Hero (`HeroStudioStage`):** Multi-plane scroll + pointer parallax with flat-top honeycomb blueprint lattice, warm tuff paper SVG grain, and subtle giant `GrowB` typographic backdrop behind the founder portrait. *(Inspired by `free-gsap-effects/parallax-hero`, `magicui/hexagon-pattern`, `magicui/noise-texture`.)*
2. **Band 1 — Hero Video Trigger (`TactileTiltCard`):** Spring-damped 3D perspective card with a hard dynamic `#E67333` offset shadow and internal play-badge depth parallax, replacing the spinning conic-gradient `<AnimatedBorder>` beam. *(Inspired by `react-bits/TiltedCard`, Aceternity `3D Card Effect`.)*
3. **Band 1, Highlights, Footer — CTAs & Inline Emphasis (`MagneticCta` + `InkUnderline`):** Spring-damped magnetic pull (`maxOffset: 7px`, desktop mouse-only) on primary `"Görüşme isteyin"` and WhatsApp CTAs, plus SVG sunlit-clay brush underlines drawing in on viewport entry (`her zaman`, `büyüme sistemi`). *(Inspired by `react-bits/Magnet`, `magicui/highlighter`.)*
4. **Band 2 — Client References (`VelocityMarquee`):** Scroll-velocity-reactive dual counter-rotating marquee with honeycomb dot separators, hover/focus pause, and hard `#E67333` `4px` offset card lift. *(Inspired by `magicui/scroll-based-velocity`, `react-bits/ScrollVelocity`.)*
5. **Band 3 — Services (`globals.css` + `page.tsx`):** Focus-isolated service cells with numbered indices (`01`, `02`, `03`), desktop sibling dimming (`:has(:hover)`), and hard `5px` autumn-leaf offset lift. *(Inspired by Aceternity `Focus Cards`, `Card Hover Effect`.)*
6. **Band 4 — Onyx Manifesto & Metrics (`KineticManifesto` + `MetricCounter`):** Scroll-scrubbed word-by-word ink reveal with synced hairline progress bar, paired with spring-damped tabular counters (`< 1.2 sn`, `10 sn`, `%84`, `1 Yıl`) and sunlit-clay offset hover cards. *(Inspired by `free-gsap-effects/scroll-text-highlight`, `magicui/number-ticker`, Codrops `ScrollTextMotion`.)*
7. **Band 6 & Header (`KineticActionRows` + `ScrollProgressRail`):** Direction-aware sunlit-clay kinetic marquee ribbon on the three `"Nasıl ilerleyelim?"` links (preserving real `<Link>` and `<a href>`), plus a `2.5px` clay-to-leaf scroll progress hairline using native CSS `animation-timeline: scroll()` with rAF fallback. *(Inspired by `react-bits/FlowingMenu`, Codrops Marquee Menu, `free-gsap-effects/scroll-progress`.)*

## Libraries Added
- **None** (0 new npm packages; zero added third-party runtime bundle weight).

## Verification
- `npx tsc --noEmit`: passed (0 errors; excluded `_inspiration` in `tsconfig.json`).
- `npm run build`: passed (31 routes statically/partially prerendered cleanly).
- Desktop `1440×900` & Mobile `390×844` visual QA: 0 console errors, phone (`0541 484 24 26`) and WhatsApp CTAs prominently visible, mobile `h1` overflow fixed and verified.
- `prefers-reduced-motion: reduce`: handled in CSS (`globals.css`) and in every client component (`HeroStudioStage`, `TactileTiltCard`, `MagneticCta`, `InkUnderline`, `VelocityMarquee`, `KineticManifesto`, `MetricCounter`, `ScrollProgressRail`, `KineticActionRows`).

## Pre-Existing Items for Owner Attention
- `/media/hero-poster.webp` returns `404` on the current repo (video card thumbnail uses `src/assets/video_thumbnail.png` so the card renders cleanly, while `<video poster="/media/hero-poster.webp">` looks for a missing public file).
- Nothing has been committed yet per your request.
