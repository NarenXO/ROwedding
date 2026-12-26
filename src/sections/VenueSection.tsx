import { SITE_CONTENT } from '@/data/content';

/**
 * Distinct fresh champagne-gold South Indian temple-arch & lotus L-shaped corners
 * crafted specifically for the dark maroon (#3D181A) Venue folio.
 */
function VenueGoldCorners() {
  const corners = [
    { key: 'tl', pos: 'top-0 left-0 m-2 sm:m-3.5', flip: '' },
    { key: 'tr', pos: 'top-0 right-0 m-2 sm:m-3.5', flip: '-scale-x-100' },
    { key: 'bl', pos: 'bottom-0 left-0 m-2 sm:m-3.5', flip: '-scale-y-100' },
    { key: 'br', pos: 'bottom-0 right-0 m-2 sm:m-3.5', flip: '-scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((corner) => (
        <picture
          key={corner.key}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[2] block w-[74px] sm:w-[116px] md:w-[138px] ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/venue-gold-corner.avif" />
          <img
            src="/images/art/venue-gold-corner.webp"
            alt=""
            width={520}
            height={500}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain opacity-92"
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Slender antique-gold dotted meridian edge borders with diamond medallions.
 */
function VenueGoldRails() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-3.5 z-[1] hidden flex-col items-center gap-2 sm:inset-y-32 sm:left-5 sm:flex"
      >
        <span className="h-full w-px border-l border-dashed border-[#F9CE8A]/45" />
        <span className="h-2 w-2 rotate-45 border border-[#FCD497]/75 bg-[#3D181A]" />
        <span className="h-full w-px border-l border-dashed border-[#F9CE8A]/45" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-3.5 z-[1] hidden flex-col items-center gap-2 sm:inset-y-32 sm:right-5 sm:flex"
      >
        <span className="h-full w-px border-l border-dashed border-[#F9CE8A]/45" />
        <span className="h-2 w-2 rotate-45 border border-[#FCD497]/75 bg-[#3D181A]" />
        <span className="h-full w-px border-l border-dashed border-[#F9CE8A]/45" />
      </div>
    </>
  );
}

/**
 * Corner brackets matching each contrastive Venue card theme.
 */
function VenueCardBrackets({ color }: { color: string }) {
  const corners = [
    'top-2.5 left-2.5',
    'top-2.5 right-2.5 -scale-x-100',
    'bottom-2.5 left-2.5 -scale-y-100',
    'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
  ] as const;

  return (
    <>
      {corners.map((cls) => (
        <svg
          key={cls}
          aria-hidden="true"
          viewBox="0 0 32 32"
          className={`pointer-events-none absolute h-6 w-6 sm:h-7 sm:w-7 ${cls}`}
          fill="none"
        >
          <path d="M2 28V7a5 5 0 0 1 5-5h21" stroke={color} strokeWidth="1.25" strokeOpacity="0.72" />
          <path d="M7.5 4.5l3 3-3 3-3-3 3-3Z" fill={color} fillOpacity="0.82" />
        </svg>
      ))}
    </>
  );
}

/**
 * Pure-SVG subtle lotus-diamond geometric watermark background inside each Venue card.
 */
function VenueInnerPattern({ id, color }: { id: string; color: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M23 2L44 23L23 44L2 23Z" fill="none" stroke={color} strokeWidth="0.9" />
          <path d="M23 11L35 23L23 35L11 23Z" fill="none" stroke={color} strokeWidth="0.6" strokeOpacity="0.8" />
          <circle cx="23" cy="23" r="1.9" fill={color} />
          <circle cx="0" cy="0" r="1.3" fill={color} />
          <circle cx="46" cy="0" r="1.3" fill={color} />
          <circle cx="0" cy="46" r="1.3" fill={color} />
          <circle cx="46" cy="46" r="1.3" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Rich delicate pure-SVG lotus & kolam mandala divider filling the open vertical space
 * inside the single-event Reception card so both Venue cards feel equally ornate and balanced.
 */
function ReceptionLotusMedallion({ color }: { color: string }) {
  return (
    <div aria-hidden="true" className="my-2 flex flex-col items-center justify-center py-2">
      <svg viewBox="0 0 180 78" className="h-[68px] w-[160px]" fill="none">
        <path d="M8 39h46M126 39h46" stroke={color} strokeWidth="0.95" strokeOpacity="0.55" strokeDasharray="3 4" />
        <circle cx="90" cy="39" r="30" stroke={color} strokeWidth="0.9" strokeOpacity="0.48" strokeDasharray="2 3.5" />
        <circle cx="90" cy="39" r="22" stroke={color} strokeWidth="1" strokeOpacity="0.68" />
        {/* 8-petal blooming lotus mandala */}
        <path
          d="M90 13c5 8 7 15 0 26-7-11-5-18 0-26ZM90 65c5-8 7-15 0-26-7 11-5 18 0 26ZM64 39c8-5 15-7 26 0-11 7-18 5-26 0ZM116 39c-8-5-15-7-26 0 11 7 18 5 26 0Z"
          stroke={color}
          strokeWidth="1.05"
          fill={color}
          fillOpacity="0.14"
        />
        <path
          d="M72 21c7 4 12 9 18 18-9-6-14-11-18-18ZM108 21c-7 4-12 9-18 18 9-6 14-11 18-18ZM72 57c7-4 12-9 18-18-9 6-14 11-18 18ZM108 57c-7-4-12-9-18-18 9 6 14 11 18 18Z"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.72"
        />
        <circle cx="90" cy="39" r="4.5" fill={color} fillOpacity="0.82" />
        <circle cx="90" cy="39" r="2" fill="#193A34" />
        <circle cx="52" cy="39" r="2" fill={color} fillOpacity="0.75" />
        <circle cx="128" cy="39" r="2" fill={color} fillOpacity="0.75" />
      </svg>
    </div>
  );
}

/**
 * Subtle ornate inner corner dot & hairline pattern placed inside every venue event sub-box
 * so the boxes under Sam Mahal and Reception never feel plain or empty.
 */
function EventBoxOrnament({ color }: { color: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[4px] rounded-[8px] border border-dashed"
        style={{ borderColor: color, opacity: 0.34 }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.11]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={`veb-${color.replace('#', '')}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path d="M14 2L26 14L14 26L2 14Z" fill="none" stroke={color} strokeWidth="0.7" />
            <circle cx="14" cy="14" r="1.2" fill={color} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#veb-${color.replace('#', '')})`} />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: color, opacity: 0.65 }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: color, opacity: 0.65 }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: color, opacity: 0.65 }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rotate-45"
        style={{ backgroundColor: color, opacity: 0.65 }}
      />
    </>
  );
}

/**
 * Contrastive complementary silk card themes on the dark maroon (#3D181A) Venue background:
 * - Sam Mahal: Luminous Sandalwood Ivory (#FCF6E9)
 * - Sri Rama Kalyana Mandapam: Royal Peacock Emerald (#193A34)
 */
const VENUE_CARD_THEMES = [
  {
    id: 'ivory',
    cardBg: 'bg-[#FCF6E9]',
    outerBorder: 'border-[#F9CE8A]/75',
    innerBorder: 'border-[#9E7432]/30',
    bracketColor: '#9E7432',
    patternColor: '#8B6225',
    crestAvif: '/images/art/journey-card-filigree.avif',
    crestWebp: '/images/art/journey-card-filigree.webp',
    crestOpacity: 'opacity-[0.28]',
    title: 'text-[#502325]',
    location: 'text-[#8B6225]',
    dividerLine: 'bg-[#9E7432]/50',
    dividerStar: 'text-[#7B1F18]',
    eventBox: 'border-[#9E7432]/32 bg-[#F3E6CC]/72',
    eventTitle: 'text-[#502325]',
    eventDate: 'text-[#8B6225]',
    timeLabel: 'text-[#502325]',
    timeDot: 'text-[#9E7432]',
    timeText: 'text-[#7B1F18]',
    mapFrame: 'border-[#9E7432]/55 bg-[#EFE4CF]',
    button:
      'border-[#3D181A] bg-[#3D181A] text-[#FBF4E4] hover:border-[#7B1F18] hover:bg-[#7B1F18] focus-visible:outline-[#9E7432]',
  },
  {
    id: 'emerald',
    cardBg: 'bg-[#193A34]',
    outerBorder: 'border-[#F9CE8A]/62',
    innerBorder: 'border-[#F9CE8A]/24',
    bracketColor: '#F9CE8A',
    patternColor: '#F9CE8A',
    crestAvif: '/images/art/venue-card-crest.avif',
    crestWebp: '/images/art/venue-card-crest.webp',
    crestOpacity: 'opacity-[0.32]',
    title: 'text-[#FCD497]',
    location: 'text-[#F9CE8A]/88',
    dividerLine: 'bg-[#F9CE8A]/45',
    dividerStar: 'text-[#FCD497]',
    eventBox: 'border-[#F9CE8A]/28 bg-[#122B27]/80',
    eventTitle: 'text-[#FBF4E4]',
    eventDate: 'text-[#F9CE8A]/90',
    timeLabel: 'text-[#FBF4E4]/92',
    timeDot: 'text-[#F9CE8A]/65',
    timeText: 'text-[#FCD497]',
    mapFrame: 'border-[#F9CE8A]/50 bg-[#0F2421]',
    button:
      'border-[#FCD497] bg-[#FCD497] text-[#193A34] hover:border-[#FBF4E4] hover:bg-[#FBF4E4] focus-visible:outline-[#F9CE8A]',
  },
] as const;

export default function VenueSection() {
  const { venue } = SITE_CONTENT;

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="relative w-full overflow-x-clip bg-[#3D181A] px-4 pt-16 pb-20 text-[#FBF4E4] sm:px-10 sm:pt-20 sm:pb-24 md:pb-28"
    >
      {/* Subtle champagne-gold seam separating cleanly from Journey (#F6ECD8) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#F9CE8A]/45"
      />

      {/* Double champagne-gold hairline frame matching Families' royal border grammar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#F9CE8A]/40 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#F9CE8A]/18 sm:inset-4.5"
      />

      {/* Distinct champagne-gold temple-arch corners & meridian rails */}
      <VenueGoldCorners />
      <VenueGoldRails />

      {/* Grand symmetrical champagne-gold peacock palace-arch background engraving */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 z-[1] flex justify-center px-3 opacity-[0.20] sm:top-10 sm:px-8 sm:opacity-[0.22]"
      >
        <picture className="block w-full max-w-[1060px]">
          <source type="image/avif" srcSet="/images/art/venue-maroon-bg.avif" />
          <img
            src="/images/art/venue-maroon-bg.webp"
            alt=""
            width={1100}
            height={550}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* Subtle gold lotus-temple crest anchoring the lower margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 z-[1] flex justify-center px-10 opacity-[0.18] sm:bottom-6"
      >
        <picture className="block w-full max-w-[340px] sm:max-w-[440px]">
          <source type="image/avif" srcSet="/images/art/venue-card-crest.avif" />
          <img
            src="/images/art/venue-card-crest.webp"
            alt=""
            width={760}
            height={380}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1040px]">
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center">
          <h2
            id="venues-heading"
            className="font-display text-[clamp(2.4rem,6.6vw,3.9rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#FBF4E4]"
          >
            Venue Details
          </h2>
          <p className="mt-2.5 max-w-[40ch] font-display text-[1.1rem] leading-relaxed italic text-[#F9CE8A]/88 sm:text-[1.24rem]">
            {venue.subtitle}
          </p>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#F9CE8A]/75 sm:w-20" />
            <span className="text-[12px] text-[#FCD497]">❖</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#F9CE8A]/75 sm:w-20" />
          </div>
        </div>

        {/* Contrastive Complementary Venue Text Boxes (Ivory + Peacock Emerald on Dark Maroon) */}
        <div className="mt-11 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-10">
          {venue.destinations.map((destination, index) => {
            const theme = VENUE_CARD_THEMES[index % VENUE_CARD_THEMES.length]!;

            return (
              <article
                key={destination.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border px-6 pt-8 pb-7 text-center shadow-[0_16px_38px_rgba(18,4,6,0.34)] sm:px-8 sm:pt-10 sm:pb-8 ${theme.cardBg} ${theme.outerBorder}`}
              >
                {/* Delicate repeating geometric background pattern inside each text box */}
                <VenueInnerPattern id={`v-lat-${theme.id}`} color={theme.patternColor} />

                {/* Double inner hairline border */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[7px] rounded-[11px] border ${theme.innerBorder}`}
                />

                {/* Ornate L-shaped corner flourishes */}
                <VenueCardBrackets color={theme.bracketColor} />

                {/* Delicate lotus-temple watermark crown inside top of each card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-2 flex justify-center px-8 ${theme.crestOpacity}`}
                >
                  <picture className="block w-full max-w-[260px] sm:max-w-[300px]">
                    <source type="image/avif" srcSet={theme.crestAvif} />
                    <img
                      src={theme.crestWebp}
                      alt=""
                      width={760}
                      height={380}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-contain"
                    />
                  </picture>
                </div>

                {/* Card Body */}
                <div className="relative z-10 flex flex-col items-center">
                  <h3
                    className={`mt-2 font-display text-[clamp(1.7rem,4.6vw,2.28rem)] leading-[1.12] font-semibold tracking-[-0.02em] ${theme.title}`}
                  >
                    {destination.name}
                  </h3>
                  <p
                    className={`mt-1.5 font-sans text-[0.84rem] font-semibold tracking-[0.2em] uppercase sm:text-[0.9rem] ${theme.location}`}
                  >
                    {destination.location}
                  </p>

                  <div aria-hidden="true" className="my-5 flex items-center gap-2.5">
                    <span className={`h-px w-12 ${theme.dividerLine}`} />
                    <span className={`text-[10px] ${theme.dividerStar}`}>✦</span>
                    <span className={`h-px w-12 ${theme.dividerLine}`} />
                  </div>

                  {/* Event Schedule & Dual Timings */}
                  <div className="w-full space-y-4">
                    {destination.events.map((event) => (
                      <div
                        key={event.title}
                        className={`relative overflow-hidden rounded-xl border px-4 py-4 ${theme.eventBox}`}
                      >
                        <EventBoxOrnament color={theme.bracketColor} />
                        <div className="relative z-10">
                          <p
                            className={`font-display text-[1.35rem] leading-snug font-semibold ${theme.eventTitle}`}
                          >
                            {event.title}
                          </p>
                          <p
                            className={`mt-1 font-sans text-[0.78rem] font-semibold tracking-[0.16em] uppercase ${theme.eventDate}`}
                          >
                            {event.date}
                          </p>

                          {'timings' in event && event.timings ? (
                            <div className="mt-2.5 flex flex-col items-center gap-1">
                              {event.timings.map((item) => (
                                <p
                                  key={item.label ?? item.time}
                                  className={`font-time text-[1.04rem] font-semibold tracking-[0.02em] sm:text-[1.12rem] ${theme.timeText}`}
                                >
                                  {item.label ? (
                                    <>
                                      <span
                                        className={`font-sans text-[0.68rem] font-semibold tracking-[0.18em] uppercase ${theme.timeLabel}`}
                                      >
                                        {item.label}
                                      </span>
                                      <span className={`mx-2 ${theme.timeDot}`}>·</span>
                                    </>
                                  ) : null}
                                  {item.time}
                                </p>
                              ))}
                            </div>
                          ) : (
                            'time' in event &&
                            event.time && (
                              <p
                                className={`mt-2 font-time text-[1.06rem] font-semibold tracking-[0.02em] sm:text-[1.14rem] ${theme.timeText}`}
                              >
                                {event.time}
                              </p>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                    {destination.events.length === 1 && (
                      <ReceptionLotusMedallion color={theme.bracketColor} />
                    )}
                  </div>
                </div>

                {/* Card Footer: Gilded Map Frame + Directions CTA */}
                <div className="relative z-10 mt-6 flex flex-col items-center gap-4 pt-1">
                  <div
                    className={`h-[168px] w-full max-w-[340px] overflow-hidden rounded-xl border p-1 shadow-[0_8px_22px_rgba(0,0,0,0.22)] [contain:layout_paint] ${theme.mapFrame}`}
                  >
                    <iframe
                      title={`Google Map showing ${destination.name}, ${destination.location}`}
                      src={destination.embedUrl}
                      width={340}
                      height={168}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full rounded-[8px] border-0"
                    />
                  </div>

                  <a
                    href={destination.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full border px-7 py-2.5 font-sans text-[11px] font-semibold tracking-[0.22em] uppercase shadow-[0_6px_18px_rgba(12,3,5,0.24)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 ${theme.button}`}
                  >
                    <span>{venue.actions.directions}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
