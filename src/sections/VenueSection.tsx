import { useCallback, useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CinematicReveal, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function VenueSection() {
  const { venue } = SITE_CONTENT;
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const messageTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current !== null) {
        window.clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  const showShareFeedback = useCallback((message: string) => {
    setShareMessage(message);
    if (messageTimeoutRef.current !== null) {
      window.clearTimeout(messageTimeoutRef.current);
    }
    messageTimeoutRef.current = window.setTimeout(() => setShareMessage(null), 3200);
  }, []);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: venue.share.title, text: venue.share.text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        showShareFeedback(venue.share.copiedFeedback);
        return;
      } catch {
        showShareFeedback(venue.share.manualFeedback);
        return;
      }
    }

    showShareFeedback(venue.share.manualFeedback);
  }, [showShareFeedback, venue.share]);

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="relative w-full overflow-hidden bg-[#F3E9D7] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '240px 240px',
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1120px]">
        <CinematicReveal className="flex flex-col items-center text-center">
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] text-accent-hover uppercase">
            Find your way to the celebrations
          </p>
          <h2
            id="venues-heading"
            className="mt-3 font-display text-[clamp(2.2rem,6vw,3.4rem)] leading-tight font-normal text-text-primary"
          >
            Venue Details
          </h2>
          <p className="mt-3 max-w-xl font-display text-base italic leading-relaxed text-text-secondary sm:text-lg">
            We look forward to welcoming you at each gathering.
          </p>
          <HairlineDivider variant="ornament" className="mt-7" />
        </CinematicReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {venue.destinations.map((destination, index) => (
            <CinematicReveal key={destination.id} delay={0.06 * index}>
              <article className="h-full border border-accent-primary/35 bg-[#FFFCF5] p-4 shadow-[var(--shadow-medium)] sm:p-6">
                <div className="flex flex-col items-center text-center">
                  <p className="font-sans text-[9px] font-medium tracking-[0.24em] text-accent-hover uppercase">
                    Venue {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-text-primary sm:text-3xl">
                    {destination.name}
                  </h3>
                  <p className="mt-1 font-sans text-xs tracking-[0.1em] text-text-secondary">
                    {destination.location}
                  </p>
                </div>

                <div className="my-5 divide-y divide-accent-primary/15 border-y border-accent-primary/20">
                  {destination.events.map((event) => (
                    <div
                      key={event.title}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3"
                    >
                      <p className="font-display text-lg text-maroon-primary">{event.title}</p>
                      <p className="font-sans text-[10px] tracking-[0.08em] text-text-secondary">
                        {event.date} · {event.time}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden border border-accent-primary/25 bg-bg-surface p-1.5">
                  <iframe
                    title={`Google Map showing ${destination.name}, ${destination.location}`}
                    src={destination.embedUrl}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="mt-5 flex flex-col items-center justify-between gap-5 sm:flex-row sm:items-center">
                  <a
                    href={destination.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center bg-maroon-primary px-6 py-3 font-sans text-[10px] font-medium tracking-[0.2em] text-[#FBF4E4] uppercase transition-colors hover:bg-maroon-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary sm:w-auto"
                  >
                    Get Directions <span aria-hidden="true" className="ml-2">↗</span>
                  </a>

                  <div className="flex flex-col items-center">
                    <div className="border border-accent-primary/35 bg-[#FFFCF5] p-2.5 shadow-[var(--shadow-soft)]">
                      <QRCodeSVG
                        value={destination.mapsUrl}
                        size={148}
                        bgColor="#FFFCF5"
                        fgColor="#4A121D"
                        level="H"
                        includeMargin
                        title={`QR code for Google Maps directions to ${destination.name}, ${destination.location}`}
                      />
                    </div>
                    <p className="mt-2 font-sans text-[9px] font-medium tracking-[0.18em] text-text-muted uppercase">
                      Scan for directions
                    </p>
                  </div>
                </div>
              </article>
            </CinematicReveal>
          ))}
        </div>

        <CinematicReveal delay={0.12} className="mt-9 flex flex-col items-center">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center border border-maroon-primary/35 px-7 py-3 font-sans text-[10px] font-medium tracking-[0.2em] text-maroon-primary uppercase transition-colors hover:bg-[#FFFCF5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
          >
            {venue.actions.share}
          </button>
          <p role="status" aria-live="polite" className="mt-3 min-h-5 font-sans text-[10px] text-text-secondary">
            {shareMessage}
          </p>
        </CinematicReveal>
      </div>
    </section>
  );
}
