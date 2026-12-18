import { useState } from 'react';
import { CinematicReveal } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function PlacesToExploreSection() {
  const { places } = SITE_CONTENT;
  const items = INVITATION_ASSETS.places;
  const [index, setIndex] = useState(0);

  const current = items[index];
  const total = items.length;
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="places"
      aria-labelledby="places-heading"
      className="relative flex w-full justify-center px-4 py-12"
    >
      <div className="mx-auto flex w-full max-w-[478px] flex-col items-center rounded-3xl border border-accent-primary/30 bg-bg-elevated px-6 py-12 text-center shadow-[var(--shadow-soft)]">
        <CinematicReveal>
          <p className="font-sans text-[11px] font-medium tracking-[0.28em] text-accent-hover uppercase">
            {places.eyebrow}
          </p>
          <h2
            id="places-heading"
            className="mt-2 font-display text-3xl font-medium text-text-primary"
          >
            {places.title}
          </h2>
        </CinematicReveal>

        {/* Carousel Card */}
        <CinematicReveal delay={0.08} className="mt-7 w-full">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-accent-primary/35 bg-bg-surface shadow-[var(--shadow-medium)]">
            {current.src ? (
              <img
                src={current.src}
                alt={current.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center px-6">
                <span className="font-sans text-[11px] tracking-[0.24em] text-text-muted uppercase">
                  {current.label}
                </span>
              </div>
            )}

            {/* Counter badge */}
            <span className="absolute top-3 right-3 rounded-full bg-maroon-deep/85 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.2em] text-bg-primary tabular-nums">
              {counter}
            </span>
          </div>

          {/* Category + Title under card */}
          <p className="mt-5 font-sans text-[10px] font-semibold tracking-[0.24em] text-accent-hover uppercase">
            {current.category}
          </p>
          <h3 className="mt-1 font-display text-2xl font-medium text-text-primary">
            {current.title}
          </h3>
          <p className="mt-1 font-sans text-xs text-text-secondary">{current.subtitle}</p>

          {/* Left / Right Arrows */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous place"
              className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-accent-primary/40 bg-bg-primary text-maroon-primary transition-colors hover:bg-bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
            >
              ←
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next place"
              className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-accent-primary/40 bg-bg-primary text-maroon-primary transition-colors hover:bg-bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
            >
              →
            </button>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
