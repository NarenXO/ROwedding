import { useRef } from 'react';
import { CinematicReveal, useScrubParallax } from '@/components';
import { GOUACHE_ART, INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function GuestGuideSection() {
  const { guestGuide } = SITE_CONTENT;
  const stairsRef = useRef<HTMLImageElement | null>(null);
  useScrubParallax(stairsRef, { scaleFrom: 1.06 });

  return (
    <section
      id="guest-guide"
      aria-labelledby="guest-guide-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#FBF4E4]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[14vh] bg-gradient-to-b from-[#5C101E] to-transparent"
      />
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden pb-14 text-center">
        {/* Small corner banana leaf & jasmine accent */}
        <img
          src={GOUACHE_ART.leaves.webp}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute right-2 bottom-2 z-10 h-24 w-auto object-contain opacity-45"
        />
        {/* couple-stairs hero image */}
        <div className="relative w-full">
          <img
            ref={stairsRef}
            src={INVITATION_ASSETS.coupleStairs.src}
            alt={INVITATION_ASSETS.coupleStairs.alt}
            loading="lazy"
            className="h-56 w-full object-cover will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-primary to-transparent"
          />
        </div>

        <div className="w-full px-6">
          <CinematicReveal className="-mt-6">
            <h2
              id="guest-guide-heading"
              className="font-display text-3xl font-medium text-text-primary"
            >
              {guestGuide.title}
            </h2>
            <p className="mt-1.5 font-sans text-xs text-text-secondary">{guestGuide.subtitle}</p>
          </CinematicReveal>

          <CinematicReveal delay={0.08} className="mt-8 text-left">
            <p className="font-sans text-[9px] font-semibold tracking-[0.28em] text-accent-hover uppercase">
              {guestGuide.eyebrow}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-text-primary">
              {guestGuide.travelTitle}
            </h3>
          </CinematicReveal>

          {/* 3-column nearby stations card */}
          <CinematicReveal delay={0.12} className="mt-5 w-full">
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-accent-primary/25 bg-bg-elevated p-4 text-center shadow-[var(--shadow-soft)]">
              {guestGuide.stations.map((station) => (
                <div key={station.name} className="px-1">
                  <p className="font-display text-base font-medium text-text-primary">
                    {station.name}
                  </p>
                  <p className="mt-1 font-sans text-[10px] text-text-muted">{station.distance}</p>
                </div>
              ))}
            </div>
          </CinematicReveal>

          {/* Train options list: FROM label left, route right with arrow */}
          <CinematicReveal delay={0.16} className="mt-4 w-full">
            <div className="divide-y divide-border-subtle rounded-2xl border border-accent-primary/25 bg-bg-elevated px-4 py-2 text-left shadow-[var(--shadow-soft)]">
              {guestGuide.trains.map((item) => (
                <div key={item.from} className="flex items-center justify-between py-3">
                  <span className="font-sans text-[9px] font-semibold tracking-[0.22em] text-accent-hover uppercase">
                    FROM {item.from}
                  </span>
                  <span className="font-sans text-xs text-text-secondary">{item.route}</span>
                </div>
              ))}
            </div>
          </CinematicReveal>

          {/* Need help planning? maroon icon circle + line */}
          <CinematicReveal delay={0.2} className="mt-6 w-full">
            <a
              href={guestGuide.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center gap-3.5 rounded-2xl border border-accent-primary/30 bg-bg-elevated px-4 py-3 text-left shadow-[var(--shadow-soft)] transition-colors duration-300 hover:bg-bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon-primary text-xs text-bg-primary"
              >
                💬
              </span>
              <div className="flex-1">
                <p className="font-sans text-[10px] font-medium tracking-[0.18em] text-text-muted uppercase">
                  {guestGuide.helpLabel}
                </p>
                <p className="font-display text-base font-medium text-maroon-primary">
                  {guestGuide.whatsappLabel}
                </p>
              </div>
              <span aria-hidden="true" className="text-sm text-maroon-primary">
                →
              </span>
            </a>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
}
