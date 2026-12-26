import { SITE_CONTENT } from '@/data/content';

/**
 * Pure inline SVG ornate L-shaped lotus-diamond corner brackets for the ivory Contacts page.
 * Zero <img> tags anywhere in ContactSection for crispness, speed, and user directive compliance.
 */
function IvoryCornerOrnaments() {
  const corners = [
    { key: 'tl', cls: 'top-2.5 left-2.5 sm:top-4 sm:left-4' },
    { key: 'tr', cls: 'top-2.5 right-2.5 sm:top-4 sm:right-4 -scale-x-100' },
    { key: 'bl', cls: 'bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 -scale-y-100' },
    { key: 'br', cls: 'bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 -scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((c) => (
        <svg
          key={c.key}
          aria-hidden="true"
          viewBox="0 0 88 88"
          className={`pointer-events-none absolute z-[2] h-14 w-14 sm:h-20 sm:w-20 ${c.cls}`}
          fill="none"
        >
          <path d="M4 82V14A10 10 0 0 1 14 4h68" stroke="#9E7432" strokeWidth="1.4" strokeOpacity="0.68" />
          <path d="M10 74V18a8 8 0 0 1 8-8h56" stroke="#502325" strokeWidth="0.9" strokeOpacity="0.34" />
          {/* Lotus corner jewel */}
          <path
            d="M16 16c4 0 9 2 11 7-5-2-7-7-7-11 0 4-2 9-7 11 2-5 7-7 11-7Z"
            fill="#9E7432"
            fillOpacity="0.32"
            stroke="#9E7432"
            strokeWidth="1"
          />
          <circle cx="16" cy="16" r="2.2" fill="#7B1F18" fillOpacity="0.82" />
          <path d="M36 4l4 4-4 4-4-4 4-4Z" fill="#9E7432" fillOpacity="0.58" />
          <path d="M4 36l4 4-4 4-4-4 4-4Z" fill="#9E7432" fillOpacity="0.58" />
        </svg>
      ))}
    </>
  );
}

/**
 * Pure-SVG repeating subtle lotus-diamond geometric background lattice across the Contacts cards.
 */
function ContactCardPattern({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M22 2L42 22L22 42L2 22Z" fill="none" stroke="#F9CE8A" strokeWidth="0.9" />
          <path d="M22 10L34 22L22 34L10 22Z" fill="none" stroke="#F9CE8A" strokeWidth="0.55" strokeOpacity="0.8" />
          <circle cx="22" cy="22" r="1.8" fill="#F9CE8A" />
          <circle cx="0" cy="0" r="1.3" fill="#F9CE8A" />
          <circle cx="44" cy="0" r="1.3" fill="#F9CE8A" />
          <circle cx="0" cy="44" r="1.3" fill="#F9CE8A" />
          <circle cx="44" cy="44" r="1.3" fill="#F9CE8A" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Pure-SVG delicate crown flourish placed inside the top of each Family Contacts card.
 */
function ContactCardCrest() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 26"
      className="mx-auto mb-2.5 h-5 w-44 text-[#F9CE8A]/75"
      fill="none"
    >
      <path d="M8 13h72M140 13h72" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      <path
        d="M94 13c6-7 10-7 16-7s10 0 16 7c-6 7-10 7-16 7s-10 0-16-7Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path d="M110 8.5l4.2 4.5-4.2 4.5-4.2-4.5 4.2-4.5Z" fill="#FCD497" />
      <circle cx="84" cy="13" r="1.6" fill="currentColor" />
      <circle cx="136" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

/**
 * Contrastive royal jewel-tone card pair on the warm ivory (#F6ECD8) Family Contacts section:
 * - Groom's side: Deep Royal Maroon (#3D181A)
 * - Bride's side: Deep Peacock Emerald (#193A34)
 */
const CONTACT_THEMES = [
  {
    id: 'maroon',
    bg: 'bg-[#3D181A]',
    outer: 'border-[#F9CE8A]/60',
    inner: 'border-[#F9CE8A]/24',
    divider: 'divide-[#F9CE8A]/20 border-[#F9CE8A]/28',
    label: 'text-[#F9CE8A]',
    name: 'text-[#FBF4E4]',
    phone: 'text-[#FCD497] decoration-[#FCD497]/55 hover:text-[#FBF4E4]',
    pill: 'border-[#F9CE8A]/35 bg-[#321215]/75 hover:border-[#FCD497]',
  },
  {
    id: 'emerald',
    bg: 'bg-[#193A34]',
    outer: 'border-[#F9CE8A]/60',
    inner: 'border-[#F9CE8A]/24',
    divider: 'divide-[#F9CE8A]/20 border-[#F9CE8A]/28',
    label: 'text-[#F9CE8A]',
    name: 'text-[#FBF4E4]',
    phone: 'text-[#FCD497] decoration-[#FCD497]/55 hover:text-[#FBF4E4]',
    pill: 'border-[#F9CE8A]/35 bg-[#122B27]/80 hover:border-[#FCD497]',
  },
] as const;

export default function ContactSection() {
  const { contacts } = SITE_CONTENT;

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="relative w-full overflow-x-clip bg-[#F6ECD8] px-4 py-16 text-[#502325] sm:px-10 sm:py-20 md:py-24"
    >
      {/* Subtle antique-gold top seam transitioning from dark maroon Venue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#9E7432]/55"
      />

      {/* Double antique-gold & maroon hairline borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#9E7432]/42 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#502325]/15 sm:inset-4.5"
      />

      {/* Pure-SVG faint diamond-lattice background texture (zero images, zero lag!) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-[0.045]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="contacts-bg-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M22 4L40 22L22 40L4 22Z" fill="none" stroke="#8B6225" strokeWidth="0.9" />
            <circle cx="22" cy="22" r="1.5" fill="#502325" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contacts-bg-grid)" />
      </svg>

      {/* Pure-SVG antique-gold lotus corner flourishes */}
      <IvoryCornerOrnaments />

      {/* Vertical dashed antique-gold meridian rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-4 z-[1] hidden border-l border-dashed border-[#9E7432]/40 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-4 z-[1] hidden border-l border-dashed border-[#9E7432]/40 sm:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1000px]">
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-[10.5px] font-semibold tracking-[0.3em] text-[#8B6225] uppercase sm:text-[11px]">
            {contacts.eyebrow}
          </p>
          <h2
            id="contacts-heading"
            className="mt-2 font-display text-[clamp(2.35rem,6.4vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#502325]"
          >
            {contacts.heading}
          </h2>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#9E7432]/75 sm:w-20" />
            <span className="text-[12px] text-[#7B1F18]">❖</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#9E7432]/75 sm:w-20" />
          </div>
        </div>

        {/* Two Contrastive Ornate Jewel-Tone Contact Cards (NO images!) */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:mt-12 md:grid-cols-2 md:gap-8 lg:gap-10">
          {contacts.groups.map((group, index) => {
            const theme = CONTACT_THEMES[index % CONTACT_THEMES.length]!;

            return (
              <article
                key={group.id}
                className={`relative overflow-hidden rounded-2xl border px-4 pt-8 pb-7 shadow-[0_14px_34px_rgba(61,24,26,0.18)] sm:px-8 sm:pt-9 sm:pb-8 ${theme.bg} ${theme.outer}`}
              >
                <ContactCardPattern id={`c-lat-${theme.id}`} />

                {/* Double inner champagne-gold border */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[7px] rounded-[11px] border ${theme.inner}`}
                />

                {/* Pure-SVG miniature gold corner brackets */}
                {(['top-2.5 left-2.5', 'top-2.5 right-2.5 -scale-x-100', 'bottom-2.5 left-2.5 -scale-y-100', 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100'] as const).map(
                  (cls) => (
                    <svg
                      key={cls}
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className={`pointer-events-none absolute h-5 w-5 ${cls}`}
                      fill="none"
                    >
                      <path d="M2 20V5a3 3 0 0 1 3-3h15" stroke="#F9CE8A" strokeWidth="1.15" strokeOpacity="0.72" />
                      <path d="M5.5 5.5l2.5 2.5-2.5 2.5L3 8l2.5-2.5Z" fill="#FCD497" fillOpacity="0.82" />
                    </svg>
                  ),
                )}

                <div className="relative z-10">
                  <ContactCardCrest />

                  <p
                    className={`text-center font-sans text-[11px] font-semibold tracking-[0.26em] uppercase ${theme.label}`}
                  >
                    {group.label}
                  </p>

                  <div className={`mt-5 divide-y border-y ${theme.divider}`}>
                    {group.people.map((person) => (
                      <div
                        key={person.phone}
                        className="flex flex-nowrap items-center justify-between gap-2 py-3.5 sm:gap-3 sm:py-4"
                      >
                        <p
                          className={`min-w-0 font-display text-[clamp(1.02rem,4.3vw,1.5rem)] leading-tight font-medium whitespace-nowrap ${theme.name}`}
                        >
                          {person.name}
                        </p>
                        <a
                          href={`tel:${person.phone}`}
                          aria-label={`Call ${person.name} at ${person.phone}`}
                          className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-sans text-[clamp(0.75rem,3.1vw,0.98rem)] font-medium tracking-[0.03em] whitespace-nowrap tabular-nums underline underline-offset-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9CE8A] sm:gap-2 sm:px-4 sm:py-1.5 sm:tracking-[0.06em] ${theme.pill} ${theme.phone}`}
                        >
                          <span aria-hidden="true" className="text-[0.75em] no-underline">
                            ☎
                          </span>
                          <span>{person.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
