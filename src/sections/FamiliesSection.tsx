import { useRef } from 'react';
import { CinematicReveal, HairlineDivider, useScrubParallax } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function FamiliesSection() {
  const { couple, families } = SITE_CONTENT;
  const rangoliRef = useRef<HTMLImageElement | null>(null);
  useScrubParallax(rangoliRef, { yPercent: -5 });

  return (
    <section
      id="families"
      aria-labelledby="families-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#F5E8CE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden px-8 pt-16 pb-8 text-center">
        {/* Thin gold garland strips on both sides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-3 w-px bg-accent-primary/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-3 bottom-0 w-px bg-accent-primary/35"
        />

        <CinematicReveal>
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] text-accent-hover uppercase">
            {families.eyebrow}
          </p>
          <h2
            id="families-heading"
            className="mt-2 font-display text-3xl font-medium text-text-primary"
          >
            {families.heading}
          </h2>
        </CinematicReveal>

        <HairlineDivider variant="ornament" className="my-6" />

        {/* Groom Block */}
        <CinematicReveal delay={0.08}>
          <p className="font-sans text-[9px] font-semibold tracking-[0.28em] text-accent-hover uppercase">
            {families.groomLabel}
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-text-primary">
            {couple.groomFull}
          </p>
          <p className="mt-1.5 font-display text-xs italic text-text-secondary">
            {families.groom.role}
          </p>
          <p className="mt-1 font-sans text-xs font-semibold text-text-primary">
            {families.groom.parents}
          </p>
          <p className="mt-0.5 font-sans text-[11px] text-text-muted">{families.groom.place}</p>
        </CinematicReveal>

        {/* — And — */}
        <CinematicReveal delay={0.14} className="my-6 flex items-center gap-3">
          <span className="h-px w-8 bg-accent-primary/40" />
          <span className="font-script text-2xl text-maroon-primary">{families.connector}</span>
          <span className="h-px w-8 bg-accent-primary/40" />
        </CinematicReveal>

        {/* Bride Block */}
        <CinematicReveal delay={0.18}>
          <p className="font-sans text-[9px] font-semibold tracking-[0.28em] text-accent-hover uppercase">
            {families.brideLabel}
          </p>
          <p className="mt-2 font-display text-3xl font-medium text-text-primary">
            {couple.brideFull}
          </p>
          <p className="mt-1.5 font-display text-xs italic text-text-secondary">
            {families.bride.role}
          </p>
          <p className="mt-1 font-sans text-xs font-semibold text-text-primary">
            {families.bride.parents}
          </p>
          <p className="mt-0.5 font-sans text-[11px] text-text-muted">{families.bride.place}</p>
        </CinematicReveal>

        {/* Rangoli across the bottom */}
        <div className="relative mt-8 w-full">
          <img
            ref={rangoliRef}
            src={INVITATION_ASSETS.rangoli.src}
            alt={INVITATION_ASSETS.rangoli.alt}
            loading="lazy"
            className="mx-auto h-36 w-full object-cover object-center will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-bg-primary to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-bg-primary to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
