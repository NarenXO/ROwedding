import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryButton,
} from '@/components';

export default function VenueSection() {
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
          <LuxuryButton label="Get Directions" fullWidthOnMobile />
          <LuxuryButton label="Add to Calendar" fullWidthOnMobile />
          <LuxuryButton label="Share Invitation" fullWidthOnMobile />
        </CinematicReveal>

        {/* 3. Interactive Map Placeholder */}
        <CinematicReveal delay={0.24} className="mt-16 w-full sm:mt-20">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-medium)] sm:aspect-[16/9] sm:p-3">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-accent-primary/15 bg-bg-surface/60 px-6 text-center shadow-[var(--shadow-inner)]">
              <p className="font-display text-xl font-normal tracking-[0.08em] text-text-primary sm:text-2xl">
                Interactive Map
              </p>
              <p className="mt-3 font-sans text-xs font-light tracking-[0.18em] text-text-muted uppercase sm:text-[13px]">
                Google Maps will be connected later.
              </p>
            </div>
          </div>
        </CinematicReveal>

        {/* 4. Premium QR Placeholder */}
        <CinematicReveal delay={0.28} className="mt-16 flex flex-col items-center sm:mt-20">
          <div
            aria-label="QR code placeholder"
            className="relative flex h-36 w-36 items-center justify-center rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-soft)] sm:h-40 sm:w-40"
          >
            <div className="flex h-full w-full items-center justify-center rounded-lg border border-accent-primary/15 bg-bg-surface/50 shadow-[var(--shadow-inner)]">
              <span className="font-sans text-[10px] font-light tracking-[0.28em] text-text-muted uppercase">
                QR Code
              </span>
            </div>
          </div>
        </CinematicReveal>
      </div>
    </CinematicSectionFlow>
  );
}
