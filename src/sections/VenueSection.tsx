import { useCallback, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CinematicReveal } from '@/components';
import { SITE_CONTENT } from '@/data/content';

const buildGoogleCalendarUrl = (): string => {
  const { calendarEvent } = SITE_CONTENT.venue;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: calendarEvent.text,
    dates: calendarEvent.dates,
    location: calendarEvent.location,
    details: calendarEvent.details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export default function VenueSection() {
  const { venue } = SITE_CONTENT;
  const [copied, setCopied] = useState(false);

  const handleDirections = useCallback(() => {
    window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer');
  }, [venue.mapsUrl]);

  const handleCalendar = useCallback(() => {
    window.open(buildGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
  }, []);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: venue.share.title, text: venue.share.text, url });
        return;
      } catch {
        // Ignore abort
      }
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }, [venue.share.text, venue.share.title]);

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#8A2B2B] px-6 py-20"
      style={{
        backgroundImage: "url('/images/art/paper.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '512px 512px',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#6E1F22] to-transparent"
      />

      {/* Cream arched card with map, QR, calendar, share buttons */}
      <CinematicReveal className="relative z-10 mx-auto w-full max-w-[478px]">
        <div className="flex flex-col items-center rounded-t-[12rem] rounded-b-2xl border border-[#C9A24B] bg-[#EADCC0] px-6 pt-16 pb-10 text-center text-[#6E1F22]">
          <p
            id="venue-heading"
            className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8A2B2B] uppercase"
          >
            {venue.venueLabel}
          </p>
          <h2 className="mt-2 font-display text-[28px] font-medium text-[#6E1F22]">
            {venue.addressLines[0]}
          </h2>
          <p className="mt-1 font-sans text-[13px] text-[#6E1F22]/80">
            {venue.addressLines.slice(1).join(', ')}
          </p>

          {/* Map */}
          <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#C9A24B]/60">
            <iframe
              title={venue.mapTitle}
              src={venue.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          {/* QR */}
          <div className="mt-6 rounded-2xl border border-[#C9A24B]/60 bg-[#F4EAD4] p-3">
            <QRCodeSVG
              value={venue.mapsUrl}
              size={96}
              bgColor="transparent"
              fgColor="#6E1F22"
              level="M"
              title={venue.qrTitle}
            />
          </div>
          <p className="mt-2 font-sans text-[11px] tracking-[0.2em] text-[#6E1F22]/75 uppercase">
            {venue.qrCaption}
          </p>

          {/* Calendar & Share & Directions */}
          <div className="mt-8 flex w-full flex-col gap-3">
            <button
              type="button"
              onClick={handleDirections}
              className="min-h-[44px] w-full cursor-pointer rounded-full bg-[#8A2B2B] px-6 py-3 font-sans text-[11px] font-medium tracking-[0.2em] text-[#EADCC0] uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1F22]"
            >
              {venue.actions.directions}
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCalendar}
                className="min-h-[44px] cursor-pointer rounded-full border border-[#6E1F22]/40 bg-transparent px-4 py-2.5 font-sans text-[11px] font-medium tracking-[0.16em] text-[#6E1F22] uppercase transition-colors hover:bg-[#6E1F22]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1F22]"
              >
                {venue.actions.calendar}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="min-h-[44px] cursor-pointer rounded-full border border-[#6E1F22]/40 bg-transparent px-4 py-2.5 font-sans text-[11px] font-medium tracking-[0.16em] text-[#6E1F22] uppercase transition-colors hover:bg-[#6E1F22]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1F22]"
              >
                {copied ? 'Copied' : venue.actions.share}
              </button>
            </div>
          </div>
        </div>
      </CinematicReveal>
    </section>
  );
}
