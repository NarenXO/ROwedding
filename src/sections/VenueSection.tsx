import { useCallback, useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryButton,
} from '@/components';

const VENUE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sam+Mahal,+Ambattur,+Chennai';
const VENUE_EMBED_URL = 'https://www.google.com/maps?q=Sam+Mahal+Ambattur+Chennai&output=embed';

const buildGoogleCalendarUrl = (): string => {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Rahul R & Oviya S — Wedding',
    dates: '20270218T043000Z/20270218T063000Z',
    location: 'Sam Mahal, Ambattur, Chennai',
    details: 'Together with our families, we warmly invite you to celebrate our wedding.',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export default function VenueSection() {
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
    window.open(VENUE_MAPS_URL, '_blank', 'noopener,noreferrer');
  }, []);

  const handleAddToCalendar = useCallback(() => {
    window.open(buildGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
  }, []);

  const handleShareInvitation = useCallback(async () => {
    const shareUrl = window.location.href;
    const shareData: ShareData = {
      title: 'Rahul R & Oviya S — Wedding Invitation',
      text: 'Join us in celebrating the wedding of Rahul R & Oviya S on 18 February 2027 at Sam Mahal, Ambattur, Chennai.',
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
        showShareFeedback('Invitation link copied to clipboard.');
        return;
      } catch {
        // Fall through to gentle fallback message
      }
    }

    showShareFeedback('Copy this page link from your browser address bar to share.');
  }, [showShareFeedback]);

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
            Join Us
          </h2>
          <p className="mt-5 font-display text-base leading-[1.75] font-normal italic tracking-[0.04em] text-text-secondary sm:text-lg">
            We look forward to celebrating with you.
          </p>
        </CinematicReveal>

        {/* Venue Address */}
        <CinematicReveal delay={0.12} className="mt-14 flex flex-col items-center sm:mt-16">
          <h3 className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs">
            Venue
          </h3>
          <address className="mt-5 flex flex-col items-center space-y-1.5 font-display text-xl leading-relaxed font-normal not-italic tracking-[0.04em] text-text-primary sm:text-2xl">
            <span>Sam Mahal</span>
            <span className="text-text-secondary">Ambattur</span>
            <span className="text-text-secondary">Chennai</span>
          </address>
        </CinematicReveal>

        {/* Subtle Hairline Divider */}
        <CinematicReveal delay={0.14} className="my-10 w-full sm:my-12">
          <HairlineDivider variant="short" />
        </CinematicReveal>

        {/* Wedding Date & Time */}
        <CinematicReveal delay={0.16} className="flex flex-col items-center">
          <h3 className="font-display text-2xl font-normal tracking-[0.08em] text-accent-hover sm:text-[1.75rem]">
            Wedding
          </h3>
          <p className="mt-4 font-sans text-xs font-light tracking-[0.22em] text-text-primary uppercase sm:text-[13px]">
            18 February 2027
          </p>
          <p className="mt-2 font-sans text-xs font-light tracking-[0.16em] text-text-secondary sm:text-[13px]">
            10:00 AM – 12:00 PM
          </p>
        </CinematicReveal>

        {/* 2. Action Buttons */}
        <CinematicReveal
          delay={0.2}
          className="mt-12 flex w-full flex-col items-center justify-center gap-4 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-5"
        >
          <LuxuryButton label="Get Directions" onClick={handleGetDirections} fullWidthOnMobile />
          <LuxuryButton label="Add to Calendar" onClick={handleAddToCalendar} fullWidthOnMobile />
          <LuxuryButton
            label="Share Invitation"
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
              title="Google Map showing Sam Mahal, Ambattur, Chennai"
              src={VENUE_EMBED_URL}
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
            aria-label="QR code to open Sam Mahal, Ambattur, Chennai on Google Maps"
            className="relative flex h-36 w-36 items-center justify-center rounded-xl border border-accent-primary/25 bg-bg-elevated p-3 shadow-[var(--shadow-soft)] sm:h-40 sm:w-40"
          >
            <div className="flex h-full w-full items-center justify-center rounded-lg border border-accent-primary/15 bg-bg-surface/50 p-2.5 shadow-[var(--shadow-inner)]">
              <QRCodeSVG
                value={VENUE_MAPS_URL}
                size={112}
                bgColor="transparent"
                fgColor="#F4EFE6"
                level="M"
                title="Scan for Google Maps directions to Sam Mahal, Ambattur, Chennai"
                className="h-full w-full"
              />
            </div>
          </div>
          <p className="mt-4 font-sans text-[10px] font-light tracking-[0.26em] text-text-muted uppercase">
            Scan for Directions
          </p>
        </CinematicReveal>
      </div>
    </CinematicSectionFlow>
  );
}
