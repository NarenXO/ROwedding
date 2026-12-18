import { useRef } from 'react';
import { CinematicReveal, useScrubParallax } from '@/components';
import { GOUACHE_ART, INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function ReceptionSection() {
  const { reception, venue } = SITE_CONTENT;
  const curtainsRef = useRef<HTMLImageElement | null>(null);
  useScrubParallax(curtainsRef, { xPercent: 6 });

  return (
    <section
      id="reception"
      aria-labelledby="reception-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#280110]"
      style={{
        backgroundImage:
          'radial-gradient(90% 80% at 50% 50%, #530B19 42%, #280110 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[14vh] bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden px-6 pb-16 text-center text-bg-primary">
        {/* Curtains & hanging lanterns overlapping title */}
        <div className="relative -mx-6 w-[calc(100%+3rem)]">
          <img
            ref={curtainsRef}
            src={INVITATION_ASSETS.receptionCurtains.src}
            alt={INVITATION_ASSETS.receptionCurtains.alt}
            loading="lazy"
            className="h-60 w-full object-cover object-top will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-maroon-deep to-transparent"
          />
        </div>

        {/* White serif title overlapping lantern art with subtle 12% gopuram behind */}
        <CinematicReveal className="relative z-10 -mt-10">
          <img
            src={GOUACHE_ART.gopuram.webp}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -top-10 left-1/2 -z-10 h-36 w-auto -translate-x-1/2 object-contain opacity-12"
          />
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] text-gold-warm uppercase">
            {reception.eyebrow}
          </p>
          <h2
            id="reception-heading"
            className="mt-1.5 font-display text-3xl font-normal tracking-[0.04em] text-white"
          >
            {reception.title}
          </h2>
        </CinematicReveal>

        {/* Lavender date pill */}
        <CinematicReveal delay={0.08} className="mt-5">
          <span className="inline-block rounded-full bg-[#A797AD] px-5 py-1.5 font-sans text-[11px] font-semibold tracking-[0.18em] text-[#280110] uppercase">
            {reception.dateBadge}
          </span>
        </CinematicReveal>

        {/* Dark glass tile */}
        <CinematicReveal delay={0.12} className="mt-6 w-full">
          <div className="rounded-2xl border border-white/15 bg-[#530B19]/75 px-5 py-4 backdrop-blur-xs">
            <p className="font-display text-xl text-white">{reception.title}</p>
            <p className="mt-1 font-sans text-xs tracking-[0.16em] text-[#D2BA4F] uppercase">
              {reception.timeOnwards}
            </p>
          </div>
        </CinematicReveal>

        {/* VENUE tiny caps, venue serif large, pin + address */}
        <CinematicReveal delay={0.16} className="mt-7">
          <p className="font-sans text-[9px] font-medium tracking-[0.28em] text-gold-warm/85 uppercase">
            {reception.venueLabel}
          </p>
          <p className="mt-1.5 font-display text-2xl text-white">{reception.venueName}</p>
          <p className="mt-1 font-sans text-xs text-bg-surface/80">⌖ {reception.venueAddress}</p>
        </CinematicReveal>

        {/* Full-width gold pill button */}
        <CinematicReveal delay={0.2} className="mt-8 w-full">
          <button
            type="button"
            onClick={() => window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer')}
            className="min-h-[46px] w-full cursor-pointer rounded-full bg-[#D2BA4F] px-8 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-[#280110] uppercase shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2BA4F]"
          >
            {reception.ctaLabel} →
          </button>
        </CinematicReveal>
      </div>
    </section>
  );
}
