import { useCallback, useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryButton,
} from '@/components';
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
    messageTimeoutRef.current = window.setTimeout(() => {
      setShareMessage(null);
    }, 3200);
  }, []);

  const handleGetDirections = useCallback(() => {
    window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer');
  }, [venue.mapsUrl]);

  const handleAddToCalendar = useCallback(() => {
    window.open(buildGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
  }, []);

  const handleShareInvitation = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareData: ShareData = {
      title: venue.share.title,
      text: venue.share.text,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showShareFeedback(venue.share.copiedFeedback);
        return;
      } catch {
        // Fall through to gentle fallback message
      }
    }

    showShareFeedback(venue.share.manualFeedback);
  }, [showShareFeedback, venue.share]);

  return (
    <CinematicSectionFlow
      id="venue"
      ariaLabelledBy="venue-section-heading"
      parallaxOffset={16}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
        {/* Top Hairline Divider */}
        <CinematicReveal className="w-full">
          <HairlineDivider variant="wide" />
        </CinematicReveal>

        {/* 1. Typography First — Section Title & Subtitle */}
        <CinematicReveal delay={0.06} className="mt-12 sm:mt-14">
          <h2
            id="venue-section-heading"
            className="font-display text-[clamp(2rem,6vw,3rem)] leading-[1.15] font-normal tracking-[0.06em] text-text-primary"
          >
            {venue.heading}
          </h2>
          <p className="mt-5 font-display text-base leading-[1.75] font-normal italic tracking-[0.04em] text-text-secondary sm:text-lg">
            {venue.subtitle}
          </p>
        </CinematicReveal>

        {/* Venue Address */}
        <CinematicReveal delay={0.12} className="mt-14 flex flex-col items-center sm:mt-16">
          <h3 className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs">
            {venue.venueLabel}
          </h3>
          <address className="mt-5 flex flex-col items-center space-y-1.5 font-display text-xl leading-relaxed font-normal not-italic tracking-[0.04em] text-text-primary sm:text-2xl">
            {venue.addressLines.map((line, index) => (
              <span key={line} className={index === 0 ? undefined : 'text-text-secondary'}>
                {line}
              </span>
            ))}
          </address>
        </CinematicReveal>

        {/* Subtle Hairline Divider */}
        <CinematicReveal delay={0.14} className="my-10 w-full sm:my-12">
          <HairlineDivider variant="short" />
        </CinematicReveal>

        {/* Wedding Date & Time */}
        <CinematicReveal delay={0.16} className="flex flex-col items-center">
          <h3 className="font-display text-2xl font-normal tracking-[0.08em] text-accent-hover sm:text-[1.75rem]">
            {venue.weddingLabel}
          </h3>
          <p className="mt-4 font-sans text-xs font-light tracking-[0.22em] text-text-primary uppercase sm:text-[13px]">
            {venue.weddingDate}
          </p>
          <p className="mt-2 font-sans text-xs font-light tracking-[0.16em] text-text-secondary sm:text-[13px]">
            {venue.weddingTime}
          </p>
        </CinematicReveal>

        {/* 2. Action Buttons */}
        <CinematicReveal
          delay={0.2}
          className="mt-12 flex w-full flex-col items-center justify-center gap-4 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-5"
        >
          <LuxuryButton
            label={venue.actions.directions}
            onClick={handleGetDirections}
            fullWidthOnMobile
          />
          <LuxuryButton
            label={venue.actions.calendar}
            onClick={handleAddToCalendar}
            fullWidthOnMobile
          />
          <LuxuryButton
            label={venue.actions.share}
            onClick={handleShareInvitation}
            fullWidthOnMobile
          />
        </CinematicReveal>

        {/* Clipboard / Share Confirmation */}
        <div role="status" aria-live="polite" className="mt-4 min-h-5">
          {shareMessage && (
            <p className="font-sans text-[11px] font-light tracking-[0.18em] text-accent-hover">
              {shareMessage}
            </p>
          )}
        </div>

        {/* 3. Embedded Google Map */}
        <CinematicReveal delay={0.24} className="mt-12 w-full sm:mt-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-medium)] sm:aspect-[16/9] sm:p-3">
            <iframe
              title={venue.mapTitle}
              src={venue.embedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full rounded-lg border border-accent-primary/15 bg-bg-surface"
            />
          </div>
        </CinematicReveal>

        {/* 4. Venue Directions QR Code */}
        <CinematicReveal delay={0.28} className="mt-16 flex flex-col items-center sm:mt-20">
          <div
            aria-label={venue.qrAriaLabel}
            className="relative flex h-36 w-36 items-center justify-center rounded-xl border border-accent-primary/25 bg-bg-elevated p-3 shadow-[var(--shadow-soft)] sm:h-40 sm:w-40"
          >
            <div className="flex h-full w-full items-center justify-center rounded-lg border border-accent-primary/15 bg-bg-surface/50 p-2.5 shadow-[var(--shadow-inner)]">
              <QRCodeSVG
                value={venue.mapsUrl}
                size={112}
                bgColor="transparent"
                fgColor="#F4EFE6"
                level="M"
                title={venue.qrTitle}
                className="h-full w-full"
              />
            </div>
          </div>
          <p className="mt-4 font-sans text-[10px] font-light tracking-[0.26em] text-text-muted uppercase">
            {venue.qrCaption}
          </p>
        </CinematicReveal>
      </div>
    </CinematicSectionFlow>
  );
}
