import { HairlineDivider, SectionCorners, SectionEmbellishment } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function VenueSection() {
  const { venue } = SITE_CONTENT;

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="relative w-full overflow-x-clip bg-[#F3E9D7] px-4 py-9 sm:px-8 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-2 zari-rail opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-accent-primary/20 sm:inset-5"
      />
      <SectionCorners tone="gold" />
      <SectionEmbellishment theme="compass" tone="gold" />

      <div className="relative z-10 mx-auto w-full max-w-[820px]">
        <div className="flex flex-col items-center text-center">
          <h2
            id="venues-heading"
            className="font-display text-[clamp(2.4rem,6.2vw,3.6rem)] leading-tight font-semibold tracking-[-0.02em] text-text-primary"
          >
            Venue Details
          </h2>
          <HairlineDivider variant="ornament" className="mt-5" />
        </div>

        <div className="mt-6 divide-y divide-accent-primary/25 border-y border-accent-primary/25 sm:mt-8">
          {venue.destinations.map((destination) => (
            <article
              key={destination.id}
              className="grid grid-cols-1 items-center gap-5 py-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-9 sm:py-7"
            >
              <div className="mx-auto h-[156px] w-[156px] shrink-0 overflow-hidden rounded-2xl border border-accent-primary/40 bg-[#FFFCF5] p-1 shadow-[var(--shadow-soft)] [contain:layout_paint] sm:mx-0 sm:h-[200px] sm:w-[200px]">
                <iframe
                  title={`Google Map showing ${destination.name}, ${destination.location}`}
                  src={destination.embedUrl}
                  width={200}
                  height={200}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full rounded-[12px] border-0"
                />
              </div>

              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <h3 className="font-display text-[clamp(1.85rem,5.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.02em] text-text-primary">
                  {destination.name}
                </h3>
                <p className="mt-1 font-sans text-base font-medium tracking-[0.1em] text-text-secondary uppercase sm:text-[1.0625rem]">
                  {destination.location}
                </p>

                <div className="mt-3.5 w-full space-y-2.5 border-t border-accent-primary/20 pt-3">
                  {destination.events.map((event) => (
                    <div
                      key={event.title}
                      className="flex flex-col items-center gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <p className="font-display text-xl font-semibold text-maroon-primary sm:text-[1.375rem]">
                        {event.title}
                      </p>
                      <p className="font-sans text-base font-medium tracking-[0.04em] text-text-primary sm:text-[1.0625rem]">
                        {event.date}{' '}
                        <span aria-hidden="true" className="mx-1.5 text-accent-primary">
                          ·
                        </span>{' '}
                        <span className="font-time text-text-secondary">{event.time}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
