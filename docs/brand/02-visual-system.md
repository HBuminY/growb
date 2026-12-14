# Color, type, and logo

The live site uses a sleek editorial palette anchored around `public/brand/growb_logo.svg`: crisp white and warm paper surfaces, a warm studio hero ground, deep onyx text, manifesto/metrics band, and footer, and the logo's sunlit clay and autumn leaf accents.

| Name | Hex | Role on the site |
| --- | --- | --- |
| White | `#FFFFFF` | Primary page ground (`--background`), popover surface (`--popover`), and cards inside paper bands |
| Warm paper | `#F4F3EB` | Alternating section bands (`--paper`) and default card surface (`--card`, `--secondary`, `--muted`) |
| Studio beige | `#EBE9DF` | Soft warm hover fill (`--accent`) and full-bleed hero backdrop behind the vertical portrait |
| Onyx | `#0C090D` | Primary text (`--foreground`), button text (`--primary-foreground`), mid-page manifesto/metrics band, and dark footer ground |
| Soft ink | `#171518` | Card surfaces inside dark onyx bands (`--ink-soft`) |
| Graphite | `#66665F` | Secondary and muted text (`--muted-foreground`) |
| Sunlit clay | `#EFC07B` | Primary CTA button fill (`--primary`), 4-sided service card borders, and dark-surface highlight text/numerals |
| Autumn leaf | `#E67333` | Active nav underline, icons, inline emphasis, focus ring (`--ring`), pressed button (`--primary-active`), and primary button offset shadow |

Alternating full-bleed `#FFFFFF` and `#F4F3EB` bands separate major sections cleanly, punctuated by a mid-page `#0C090D` onyx manifesto and metrics band and anchored by a `#0C090D` onyx footer. Borders use hairline translucent onyx (`rgb(12 9 13 / 0.12)` for `--border` and `0.22` for `--input`), while homepage service cards use a full 4-sided `2px` sunlit clay border (`border-2 border-clay/80`, shifting to `border-leaf` on hover). `.dark` repeats the same tokens.

| Role | Variable |
| --- | --- |
| Crisp white ground & popover | `--background`, `--popover` |
| Warm paper section & card fill | `--paper`, `--card`, `--muted`, `--secondary` |
| Soft warm hover fill (`#EBE9DF`) | `--accent` |
| Onyx text, dark band & footer | `--foreground`, `--primary-foreground`, `--onyx` |
| Dark-band card surface (`#171518`) | `--ink-soft` |
| Graphite secondary text | `--muted-foreground` |
| Sunlit clay primary CTA & highlight | `--primary`, `--sunlit-clay` |
| Pressed button, focus ring, autumn leaf | `--primary-active`, `--ring`, `--autumn-leaf` |
| Hairline onyx divider & input border | `--border`, `--input` |

Corners are sharp editorial `4px` (`rounded-[4px]` on buttons, inputs, and badges) and `6px` (`rounded-[6px]` on cards and dropdown panels). Shadows stay minimal (`shadow-lg` only on floating dropdowns and the mobile nav panel). Decorative dotted eyebrow badges and micro status labels are intentionally omitted site-wide so headings and cards stay clean and direct.

Headings pair **Montserrat** (700/600, tight tracking) with italic **Newsreader** (`type-serif-accent`). Body copy is **Source Sans 3**. The logo subline (`Dijital Büyüme Ajansı`) loads **Syne** (`--font-brand-subline`) so the inline SVG matches `public/brand/growb_logo.svg` verbatim. All four load `latin-ext` for Turkish characters (ğ, ş, ı, İ, ö, ü, ç). Page titles use `type-display`, section titles use `type-title`, and opening paragraphs use `type-lede`.

The header and footer render the exact `public/brand/growb_logo.svg` lockup (`GrowBLogo` in `src/components/growb-logo.tsx`): the tilted 4-cell honeycomb in sunlit clay (`#EFC07B`) over an offset autumn leaf (`#E67333`) shadow, paired with the bold stroked Reem Kufi `GrowB` vector wordmark and `Syne` subline (`#0C090D` on light surfaces, `#F4F3EB` on onyx). The inline honeycomb mark (`GrowBMark`), favicon (`src/app/icon.tsx`), Open Graph image (`src/app/opengraph-image.tsx`), subtle section/footer watermarks (`GrowBHoneycombWatermark`), and the primary button's `3px` autumn-leaf offset shadow route the rest of the visual system directly around this logo. A scrolling bee, a pollen counter, a "fill the hive" game, and decorative animated glow backdrops behind buttons are not part of this identity.
