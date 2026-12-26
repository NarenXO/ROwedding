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
 * Zero CSS masks or blend modes so scrolling remains silky smooth on mobile.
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
 * Champagne-gold L-shaped corner brackets decorating each separated Venue card.
 */
function VenueCardBrackets() {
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
          <path d="M2 28V7a5 5 0 0 1 5-5h21" stroke="#F9CE8A" strokeWidth="1.2" strokeOpacity="0.68" />
          <path d="M7.5 4.5l3 3-3 3-3-3 3-3Z" fill="#FCD497" fillOpacity="0.8" />
        </svg>
      ))}
    </>
  );
}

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
        className="pointer-events-none absolute inset-x-0 top-8 z-[1] flex justify-center px-3 opacity-[0.18] sm:top-10 sm:px-8 sm:opacity-[0.21]"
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
        {/* Editorial Heading (clean, no Destination/route labels) */}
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

        {/* Two Distinct Ornate Framed Dark-Maroon Text Boxes Separating Both Venues */}
        <div className="mt-11 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-10">
          {venue.destinations.map((destination) => (
            <article
              key={destination.id}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F9CE8A]/55 bg-[#321215] px-6 pt-8 pb-7 text-center shadow-[0_14px_34px_rgba(18,4,6,0.34)] sm:px-8 sm:pt-10 sm:pb-8"
            >
              {/* Double inner antique-gold hairline border */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[7px] rounded-[11px] border border-[#F9CE8A]/24"
              />

              {/* Ornate champagne-gold L-shaped corner flourishes */}
              <VenueCardBrackets />

              {/* Delicate gold lotus-temple crest inside top of each card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-2 flex justify-center px-8 opacity-[0.32]"
              >
                <picture className="block w-full max-w-[260px] sm:max-w-[300px]">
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

              {/* Card Body */}
              <div className="relative z-10 flex flex-col items-center">
                <h3 className="mt-2 font-display text-[clamp(1.7rem,4.6vw,2.28rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#FCD497]">
                  {destination.name}
                </h3>
                <p className="mt-1.5 font-sans text-[0.84rem] font-medium tracking-[0.2em] text-[#F9CE8A]/85 uppercase sm:text-[0.9rem]">
                  {destination.location}
                </p>

                <div aria-hidden="true" className="my-5 flex items-center gap-2.5">
                  <span className="h-px w-12 bg-[#F9CE8A]/45" />
                  <span className="text-[10px] text-[#FCD497]">✦</span>
                  <span className="h-px w-12 bg-[#F9CE8A]/45" />
                </div>

                {/* Event Schedule & Dual Timings (Engagement + Reception) */}
                <div className="w-full space-y-4">
                  {destination.events.map((event) => (
                    <div
                      key={event.title}
                      className="rounded-xl border border-[#F9CE8A]/24 bg-[#3D181A]/65 px-4 py-3.5"
                    >
                      <p className="font-display text-[1.35rem] leading-snug font-semibold text-[#FBF4E4]">
                        {event.title}
                      </p>
                      <p className="mt-1 font-sans text-[0.78rem] font-semibold tracking-[0.16em] text-[#F9CE8A]/85 uppercase">
                        {event.date}
                      </p>

                      {'timings' in event && event.timings ? (
                        <div className="mt-2.5 flex flex-col items-center gap-1">
                          {event.timings.map((item) => (
                            <p
                              key={item.label ?? item.time}
                              className="font-time text-[1.04rem] font-semibold tracking-[0.02em] text-[#FCD497] sm:text-[1.12rem]"
                            >
                              {item.label ? (
                                <>
                                  <span className="font-sans text-[0.68rem] font-semibold tracking-[0.18em] text-[#FBF4E4]/90 uppercase">
                                    {item.label}
                                  </span>
                                  <span className="mx-2 text-[#F9CE8A]/65">·</span>
                                </>
                              ) : null}
                              {item.time}
                            </p>
                          ))}
                        </div>
                      ) : (
                        'time' in event &&
                        event.time && (
                          <p className="mt-2 font-time text-[1.06rem] font-semibold tracking-[0.02em] text-[#FCD497] sm:text-[1.14rem]">
                            {event.time}
                          </p>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Gilded Map Frame + Luminous Gold Get Directions CTA */}
              <div className="relative z-10 mt-6 flex flex-col items-center gap-4 pt-1">
                <div className="h-[168px] w-full max-w-[340px] overflow-hidden rounded-xl border border-[#F9CE8A]/48 bg-[#250C0E] p-1 shadow-[0_8px_22px_rgba(0,0,0,0.28)] [contain:layout_paint]">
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
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#FCD497] bg-[#FCD497] px-7 py-2.5 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#3D181A] uppercase shadow-[0_6px_18px_rgba(12,3,5,0.32)] transition-colors duration-200 hover:border-[#FBF4E4] hover:bg-[#FBF4E4] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#F9CE8A]"
                >
                  <span>{venue.actions.directions}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
