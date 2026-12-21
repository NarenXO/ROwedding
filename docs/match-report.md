# Invitation Experience Update

The reference frames below informed the existing visual direction. The current page keeps that palette and artwork while updating the opening, event, and venue experience.

| Section | Reference Frame | Alignment & Fixes Applied |
| :--- | :--- | :--- |
| **Envelope Intro** | `env_01` – `env_08` | Full-screen burgundy-and-antique-gold textile treatment around the existing layered envelope. The seal releases, flap and folds open with perspective, the invitation rises, and a restrained flower-and-petal bloom accompanies the reveal. |
| **Hero** | `site_01`, `site_02` | Editorial split composition on desktop and a clear stacked layout on mobile. Quote and names sit apart from the temple artwork; the countdown is below the image. |
| **Open Card** | `site_03`, `site_04` | Invitation content and couple photo are absent until OPEN is activated. The closed ivory cover flips away to reveal the invitation card. |
| **Our Families** | `site_05` | Full-bleed Kolam artwork with a dark textile overlay. Groom family: Mr. Ramesh & Mrs. Preetha Ramesh, Coimbatore. Bride family: Mr. Sivakumar & Mrs. Chitra, Chennai. |
| **Wedding Journey** | `site_06`, `site_07` | Scroll-linked three-event timeline in engagement, marriage, reception order, with an active event marker and a progressing ornamental rail. |
| **Venue Details** | — | Two venue cards follow the timeline, each with a Google Maps embed, directions link, event schedule, and QR code. Destinations use the supplied venue and city names rather than unverified street addresses or coordinates. |
| **Guest Guide** | `site_09`, `site_10` | Clear two-city travel guide. Chennai stations and existing rail/metro routes are retained; Coimbatore includes train, flight and road guidance, current-schedule disclaimer, reception venue and the supplied directions link. |
| **Family Contacts** | — | Responsive Groom's Side and Bride's Side contact cards with the supplied names and clickable telephone links. |
| **Our Moments & Gallery** | `site_11`, `site_12` | Removed from the page flow, with their section components, navigation references, data and lightbox removed. |
| **Thank You** | `site_13` | Light textile-inspired embroidery motif behind the existing closing message, with a restrained warm-gold palette for contrast. |

## Validation
- `npm run build` passes (TypeScript and Vite production build).
- `git diff --check` passes.
- Vite local smoke checks return HTTP 200 for the home page, envelope artwork, embroidery pattern, contacts module, and travel module.
- A browser viewport/console run remains unverified: the temporary Chromium runner could not start because this environment lacks its required system libraries.
