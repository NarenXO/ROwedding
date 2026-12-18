# Reference Match Report (`478px` Mobile-First Column)

Comparison against `reference/site/site_01.png` – `site_13.png` and `reference/envelope/env_01.png` – `env_13.png`:

| Section | Reference Frame | Alignment & Fixes Applied |
| :--- | :--- | :--- |
| **Envelope Intro** | `env_01` – `env_08` | Replaced flat envelope with burgundy `#311316` body, symmetric embossed floral relief (`pattern.svg` / `pattern.webp`), rose-gold `#CB9674` wax seal with `R&O` script monogram, and warm `#FCD9D1` / `#EEBD99` radial burst + rays. |
| **Hero** | `site_01`, `site_02` | Full-bleed carved temple arch + garland, 3-line taupe italic quote, `Rahul R` / gold script `Weds` / `Oviya S`, boxless 4-column countdown with hairline dividers, mandapam anchored at bottom with ivory fade. |
| **Open Card** | `site_03`, `site_04` | Full-bleed `couple-full` with 18% maroon tint + top/bottom vignette, white serif `"With Grateful Hearts"`, `4px`-radius ivory `"Open"` card. |
| **Our Families** | `site_05` | `#F5E8CE` warm cream wash, thin gold side strips, `"WITH THE BLESSINGS OF"` + `"Our Families"`, `THE GROOM` / `THE BRIDE` labels, `"— And —"`, rangoli floor art at bottom. |
| **The Wedding** | `site_06` | `"The Wedding"` + `"Chennai, India"`, frosted card with left `18 / FEB` badge and right event rows, venue card with `#7B1F18` `"GET DIRECTIONS →"` pill, embedded map, and QR code. |
| **The Reception** | `site_07`, `site_08` | `#280110` crimson vignette, `#530B19` dark glass tile, `#A797AD` lavender `21 / FEB` pill, `#D2BA4F` full-width gold pill CTA. |
| **Guest Guide** | `site_09`, `site_10` | `couple-stairs` hero, `"GETTING HERE"` / `"Travel to Chennai"`, 3-column nearby stations, `FROM` train options, WhatsApp row. |
| **Our Moments & Gallery** | `site_11`, `site_12` | Carousel with `01 / 04` counter and mid-height arrows + 4-crop masonry gallery with fullscreen Lightbox. |
| **Thank You** | `site_13` | Gold heart, `"Thank You"`, `"With love, Rahul & Oviya"` in script, and small-caps footer credit. |

## Responsive QA (`320px`, `375px`, `414px`, `478px`)
- All sections use `relative overflow-hidden` with `max-w-[478px]` centered column, `overflow-x: clip` on `body`, and `14vh` top gradient feathers—zero section overlap or horizontal overflow.
- All interactive controls (`Envelope`, `Open`, `Get Directions`, `Share Invitation`, `AudioToggle`, carousel arrows) meet `44px+` tap target height.
