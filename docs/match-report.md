# Invitation Experience Update

The reference frames below informed the existing visual direction. The current page keeps that palette and artwork while updating the opening, event, and venue experience.

| Section | Reference Frame | Alignment & Fixes Applied |
| :--- | :--- | :--- |
| **Envelope Intro** | `env_01` – `env_08` | Burgundy envelope retained; the seal releases, flap opens with perspective, side and lower folds hinge outward, and the card rises before the scene cross-fades. The seal monogram is stacked vertically. |
| **Hero** | `site_01`, `site_02` | Editorial split composition on desktop and a clear stacked layout on mobile. Quote and names sit apart from the temple artwork; the countdown is below the image. |
| **Open Card** | `site_03`, `site_04` | Invitation content and couple photo are absent until OPEN is activated. The closed ivory cover flips away to reveal the invitation card. |
| **Our Families** | `site_05` | Groom family: Mr. Ramesh & Mrs. Preetha Ramesh, Coimbatore. Bride family: Mr. Sivakumar & Mrs. Chitra, Chennai. Kolam artwork is shown uncropped in a larger portrait frame. |
| **Wedding Journey** | `site_06`, `site_07` | Scroll-linked three-event timeline in engagement, marriage, reception order, with an active event marker and a progressing ornamental rail. |
| **Venue Details** | — | Two venue cards follow the timeline, each with a Google Maps embed, directions link, event schedule, and QR code. Destinations use the supplied venue and city names rather than unverified street addresses or coordinates. |
| **Guest Guide** | `site_09`, `site_10` | `couple-stairs` hero, `"GETTING HERE"` / `"Travel to Chennai"`, 3-column nearby stations, `FROM` train options, WhatsApp row. |
| **Our Moments & Gallery** | `site_11`, `site_12` | Carousel with `01 / 04` counter and mid-height arrows + 4-crop masonry gallery with fullscreen Lightbox. |
| **Thank You** | `site_13` | Light textile-inspired embroidery motif behind the existing closing message, with a restrained warm-gold palette for contrast. |

## Validation
- `npm run build` passes (TypeScript and Vite production build).
- Server-render smoke checks pass for the initially hidden OPEN content, event order, family names, venue maps/QR codes, and final-slide pattern.
- Vite serves the root page, changed sections, and new pattern asset successfully.
- A browser viewport/console run remains unverified: the temporary Chromium runner could not start because this environment lacks its required system libraries.
