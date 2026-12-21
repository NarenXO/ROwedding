import { useState } from 'react';
import { CinematicReveal, HairlineDivider } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function PlacesToExploreSection() {
  const { places } = SITE_CONTENT;
  const items = INVITATION_ASSETS.moments;
  const [index, setIndex] = useState(0);

  const current = items[index];
  const total = items.length;
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="moments"
      aria-labelledby="moments-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#F5E8CE]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center px-6 py-14 text-center">
        <CinematicReveal>
          <h2
            id="moments-heading"
            className="font-display text-3xl font-medium text-text-primary"
          >
            {places.eyebrow}
          </h2>
          <HairlineDivider variant="ornament" className="my-4" />
          <p className="font-sans text-xs text-text-secondary">{places.title}</p>
        </CinematicReveal>

        {/* Single large rounded card per slide with arrows at mid-height */}
        <CinematicReveal delay={0.08} className="mt-7 w-full">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-accent-primary/35 bg-bg-surface shadow-[var(--shadow-medium)]">
            <img
              src={current.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl"
            />
            <img
              src={current.src}
              alt={current.alt}
              loading="lazy"
              className="relative h-full w-full object-contain"
            />

            {/* Counter badge top-right */}
            <span className="absolute top-3 right-3 rounded-full bg-maroon-deep/85 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.2em] text-bg-primary tabular-nums">
              {counter}
            </span>

            {/* Left / Right Arrows at card mid-height */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous moment"
              className="absolute top-1/2 left-3 flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-elevated/90 text-maroon-primary shadow-[var(--shadow-soft)] transition-colors hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-primary"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next moment"
              className="absolute top-1/2 right-3 flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-elevated/90 text-maroon-primary shadow-[var(--shadow-soft)] transition-colors hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-primary"
            >
              →
            </button>
          </div>

          {/* Category title under card */}
          <p className="mt-5 font-sans text-[10px] font-semibold tracking-[0.24em] text-accent-hover uppercase">
            {current.category}
          </p>
          <h3 className="mt-1 font-display text-2xl font-medium text-text-primary">
            {current.title}
          </h3>
          <p className="mt-1 font-sans text-xs text-text-secondary">{current.subtitle}</p>
        </CinematicReveal>
      </div>
    </section>
  );
}
