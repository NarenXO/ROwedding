import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const VENUE_ART = {
  'sam-mahal': {
    avif: '/images/art/venue-sam-mahal.avif',
    webp: '/images/art/venue-sam-mahal.webp',
    width: 800,
    height: 470,
    alt: 'Hand-drawn watercolor entrance sketch of Sam Mahal in Ambattur, Chennai with banana trees and mango-leaf garlands',
    label: 'Destination I · Chennai',
    coordinates: '13.11° N · 80.16° E',
  },
  'sri-rama-kalyana-mandapam': {
    avif: '/images/art/venue-coimbatore-mandapam.avif',
    webp: '/images/art/venue-coimbatore-mandapam.webp',
    width: 800,
    height: 410,
    alt: 'Hand-drawn watercolor facade sketch of Sri Rama Kalyana Mandapam in Coimbatore with temple pillars and distant hills',
    label: 'Destination II · Coimbatore',
    coordinates: '11.02° N · 76.95° E',
  },
} as const;

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Distinct ornate vintage brass compass-star & jasmine scroll L-shaped corners unique to Venues.
 */
function VenueCompassCorners() {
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
          <source type="image/avif" srcSet="/images/art/venue-corner.avif" />
          <img
            src="/images/art/venue-corner.webp"
            alt=""
            width={520}
            height={528}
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
 * Slender antique-gold & burgundy dotted meridian edge borders unique to the Venue atlas page.
 */
function VenueMeridianRails() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-3.5 z-[1] hidden flex-col items-center gap-2 sm:inset-y-32 sm:left-5 sm:flex"
      >
        <span className="h-full w-px border-l border-dashed border-[#8E6526]/45" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#502325]/55 bg-[#EFE4CF]" />
        <span className="h-full w-px border-l border-dashed border-[#8E6526]/45" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-3.5 z-[1] hidden flex-col items-center gap-2 sm:inset-y-32 sm:right-5 sm:flex"
      >
        <span className="h-full w-px border-l border-dashed border-[#8E6526]/45" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#502325]/55 bg-[#EFE4CF]" />
        <span className="h-full w-px border-l border-dashed border-[#8E6526]/45" />
      </div>
    </>
  );
}

/**
 * Animated vintage compass-pin badge placed along the venue route divider.
 */
function DestinationPin({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8E6526]/65 bg-[#FBF4E4] text-[#502325] shadow-[0_3px_10px_rgba(80,35,37,0.16)]"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="M12 21s-6.5-5.6-6.5-10.8A6.5 6.5 0 0 1 12 3.7a6.5 6.5 0 0 1 6.5 6.5C18.5 15.4 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill={active ? 'rgba(156,28,40,0.14)' : 'none'}
        />
        <circle cx="12" cy="10.2" r="2.2" fill={active ? '#9C1C28' : '#8E6526'} />
      </svg>
    </span>
  );
}

export default function VenueSection() {
  const { venue } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const routeRef = useRef<HTMLDivElement | null>(null);
  const [routeProgress, setRouteProgress] = useState(prefersReducedMotion ? 1 : 0.15);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRouteProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = routeRef.current;
      if (!el) return;
      const vh = window.innerHeight || 720;
      const rect = el.getBoundingClientRect();
      const p = clamp01((vh * 0.72 - rect.top) / Math.max(1, rect.height));
      setRouteProgress((prev) => (Math.abs(prev - p) < 0.004 ? prev : p));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="relative w-full overflow-x-clip bg-[#EFE4CF] px-4 pt-16 pb-20 text-[#502325] sm:px-10 sm:pt-20 sm:pb-24 md:pb-28"
    >
      {/* Subtle gilded top seam transitioning smoothly from Journey (#F6ECD8) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#9E7432]/45"
      />

      {/* Double antique-gold hairline border inside brass compass corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#9E7432]/42 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#502325]/15 sm:inset-4.5"
      />

      {/* Distinct Slide 5 brass compass corners & meridian dashed rails */}
      <VenueCompassCorners />
      <VenueMeridianRails />

      {/* Subtle sprawling vintage cartographer's compass rose & dotted travel route background sketch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-[1] flex justify-center px-6 opacity-[0.26] sm:top-12 sm:opacity-[0.30]"
      >
        <picture className="block w-full max-w-[920px]">
          <source type="image/avif" srcSet="/images/art/venue-bg-compass.avif" />
          <img
            src="/images/art/venue-bg-compass.webp"
            alt=""
            width={960}
            height={398}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* Subtle repeating bottom compass echo framing transition into ContactSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 z-[1] flex justify-center px-10 opacity-[0.18]"
      >
        <picture className="block w-full max-w-[680px]">
          <source type="image/avif" srcSet="/images/art/venue-bg-compass.avif" />
          <img
            src="/images/art/venue-bg-compass.webp"
            alt=""
            width={960}
            height={398}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1020px]">
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-[10.5px] font-semibold tracking-[0.32em] text-[#8B6225] uppercase sm:text-[11px]">
            Chennai · Coimbatore
          </p>
          <h2
            id="venues-heading"
            className="mt-2 font-display text-[clamp(2.4rem,6.6vw,3.85rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#502325]"
          >
            Venue Details
          </h2>
          <p className="mt-2.5 max-w-[40ch] font-display text-[1.1rem] leading-relaxed italic text-[#6D473A] sm:text-[1.24rem]">
            {venue.subtitle}
          </p>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#9E7432]/75 sm:w-20" />
            <span className="text-[12px] text-[#502325]">✦</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#9E7432]/75 sm:w-20" />
          </div>
        </div>

        {/* Venue Atlas Destinations with Hand-Drawn Watercolor Architectural Sketches */}
        <div ref={routeRef} className="relative mt-12 space-y-14 sm:mt-16 sm:space-y-16">
          {venue.destinations.map((destination, index) => {
            const art = VENUE_ART[destination.id as keyof typeof VENUE_ART] ?? VENUE_ART['sam-mahal'];
            const isActive = index === 0 ? routeProgress > 0.05 : routeProgress > 0.55;
            const isReversed = index % 2 === 1;

            return (
              <div key={destination.id} className="relative">
                {/* Animated dotted Chennai -> Coimbatore travel bridge between destinations */}
                {index === 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-12 flex max-w-[520px] flex-col items-center gap-2 sm:mb-14"
                  >
                    <svg viewBox="0 0 360 34" className="h-8 w-full max-w-[360px]" fill="none">
                      <path
                        d="M18 17 C100 2, 260 32, 342 17"
                        stroke="rgba(142,101,38,0.34)"
                        strokeWidth="1.6"
                        strokeDasharray="4 6"
                      />
                      <path
                        d="M18 17 C100 2, 260 32, 342 17"
                        stroke="#7B1F18"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray={1}
                        strokeDashoffset={1 - clamp01((routeProgress - 0.25) / 0.45)}
                      />
                      <circle cx="18" cy="17" r="4" fill="#8E6526" />
                      <circle cx="342" cy="17" r="4" fill={isActive ? '#9C1C28' : '#8E6526'} />
                    </svg>
                    <p className="font-sans text-[10px] font-medium tracking-[0.28em] text-[#7A5421] uppercase">
                      Chennai to Coimbatore
                    </p>
                  </div>
                )}

                <article className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:gap-12">
                  {/* Hand-Drawn Watercolor Architectural Sketch of the Venue */}
                  <div
                    className={`flex flex-col items-center transition-transform duration-700 ease-out ${
                      isReversed ? 'md:order-2' : 'md:order-1'
                    }`}
                    style={{
                      opacity: prefersReducedMotion ? 1 : 0.45 + 0.55 * clamp01(index === 0 ? routeProgress / 0.25 : (routeProgress - 0.35) / 0.35),
                      transform: prefersReducedMotion
                        ? 'none'
                        : `translateY(${Math.round((1 - clamp01(index === 0 ? routeProgress / 0.25 : (routeProgress - 0.35) / 0.35)) * 18)}px)`,
                    }}
                  >
                    <div className="relative w-full max-w-[460px]">
                      <picture className="block w-full">
                        <source type="image/avif" srcSet={art.avif} />
                        <img
                          src={art.webp}
                          alt={art.alt}
                          width={art.width}
                          height={art.height}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full object-contain"
                        />
                      </picture>
                    </div>
                    <p className="mt-2 font-sans text-[10px] font-medium tracking-[0.26em] text-[#8B6225] uppercase">
                      {art.coordinates}
                    </p>
                  </div>

                  {/* Open Editorial Venue Details + Gilded Map Frame + Directions CTA */}
                  <div
                    className={`flex flex-col items-center text-center md:items-start md:text-left ${
                      isReversed ? 'md:order-1 md:items-end md:text-right' : 'md:order-2'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2.5 ${
                        isReversed ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <DestinationPin active={isActive} />
                      <span className="font-sans text-[10.5px] font-semibold tracking-[0.28em] text-[#8B6225] uppercase">
                        {art.label}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(2rem,5.6vw,2.7rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#502325]">
                      {destination.name}
                    </h3>
                    <p className="mt-1 font-sans text-[0.95rem] font-medium tracking-[0.16em] text-[#7A5421] uppercase">
                      {destination.location}
                    </p>

                    {/* Scheduled Events & Dual Timings for Engagement / Reception */}
                    <div className="mt-5 w-full space-y-3.5 border-y border-[#9E7432]/32 py-4">
                      {destination.events.map((event) => (
                        <div key={event.title} className="space-y-1">
                          <div
                            className={`flex flex-col items-center gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 ${
                              isReversed ? 'md:flex-row-reverse' : ''
                            }`}
                          >
                            <p className="font-display text-[1.35rem] font-semibold text-[#502325]">
                              {event.title}
                            </p>
                            <p className="shrink-0 font-sans text-[0.82rem] font-semibold tracking-[0.12em] text-[#7A5421] uppercase">
                              {event.date}
                            </p>
                          </div>

                          {'timings' in event && event.timings ? (
                            <div
                              className={`flex flex-col gap-1 pt-0.5 ${
                                isReversed ? 'md:items-end' : 'md:items-start'
                              }`}
                            >
                              {event.timings.map((item) => (
                                <p
                                  key={item.label ?? item.time}
                                  className="font-time text-[1.06rem] font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.16rem]"
                                >
                                  {item.label ? (
                                    <>
                                      <span className="font-sans text-[0.7rem] font-semibold tracking-[0.18em] text-[#502325] uppercase">
                                        {item.label}
                                      </span>
                                      <span className="mx-2 text-[#9E7432]">·</span>
                                    </>
                                  ) : null}
                                  {item.time}
                                </p>
                              ))}
                            </div>
                          ) : (
                            'time' in event &&
                            event.time && (
                              <p className="font-time text-[1.06rem] font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.16rem]">
                                {event.time}
                              </p>
                            )
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Gilded Interactive Map Frame + Luxury Get Directions Link */}
                    <div
                      className={`mt-5 flex w-full flex-col items-center gap-4 sm:flex-row sm:items-center ${
                        isReversed ? 'md:flex-row-reverse md:justify-start' : 'md:justify-start'
                      }`}
                    >
                      <div className="h-[138px] w-[196px] shrink-0 overflow-hidden rounded-xl border border-[#9E7432]/55 bg-[#FBF4E4] p-1 shadow-[0_8px_24px_rgba(80,35,37,0.12)] [contain:layout_paint]">
                        <iframe
                          title={`Google Map showing ${destination.name}, ${destination.location}`}
                          src={destination.embedUrl}
                          width={196}
                          height={138}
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
                        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#502325] bg-[#502325] px-6 py-2.5 font-sans text-[11px] font-semibold tracking-[0.22em] text-[#FBF4E4] uppercase shadow-[0_6px_18px_rgba(80,35,37,0.2)] transition-all duration-300 hover:border-[#7B1F18] hover:bg-[#7B1F18] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#9E7432]"
                      >
                        <span>{venue.actions.directions}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
