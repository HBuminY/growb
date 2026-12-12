# Color, type, and logo

Hex values and shares come from the guide's color page. The shares are the guide's own approximations.

| Guide name | Hex | Share | Role |
| --- | --- | --- | --- |
| Gece mavisi | `#1A1A2E` | ~50% | Main dark ground, and dark text when the ground is light |
| Koyu lacivert | `#16213E` | ~25% | Secondary surface, cards |
| Derin kraliyet mavisi | `#0F3460` | ~15% | Headings and structural emphasis |
| Sıcak bal altını | `#EFC07B` | ~10% | Honeycomb, buttons, short emphasis |
| Krem / Beyaz | `#F8F7F4` | supporting | Body text that has to stay readable |

Gold is not a body color. Body text is cream on navy. Gold is only the button, a short emphasis, and the honeycomb line.

## Theme mapping

The shadcn theme lives in `src/app/globals.css`. The style stays `base-nova`: hairline borders, compact controls, a small radius. The luxury look comes from space, the navy ground, and one gold action, not from a stack of rounded cards.

| Guide role | Variable |
| --- | --- |
| Night-navy ground | `--background` |
| Cream text | `--foreground` |
| Dark-navy card | `--card`, `--popover`, `--muted` |
| Gold button | `--primary` |
| Navy text on that button | `--primary-foreground` |
| Deep blue secondary surface | `--secondary`, `--accent` |
| Cream, slightly quieter | `--muted-foreground` (`#C9C3B6`) |
| Divider | `--border` (`#31405F`) |
| Focus ring | `--ring` (`#EFC07B`) |

`#C9C3B6` and `#31405F` are not in the guide. One keeps secondary text in the cream family. The other separates a card from the ground. They are not new brand colors. Pressed gold `#E2B06A` is also not in the guide. It is the same gold, darker, for the pressed button.

Radius steps are 4, 6, 8, 12, and 16 px. Badges may stay pills. Shadows are effectively off. Separation is a line.

Headings are Montserrat 700 and 600. Body is Source Sans 3. `latin-ext` is on, because Turkish needs ğ, ş, ı, İ, ö, ü, and ç. Page titles use `type-display`, section titles use `type-title`, and the opening paragraph uses `type-lede`.

The honeycomb stays a thin gold line. A scrolling bee, a pollen counter, and a "fill the hive" game are not part of this identity.
