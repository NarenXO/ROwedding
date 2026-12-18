import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

export default function OpenCardSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const [isOpened, setIsOpened] = useState(false);
  const { openCard } = SITE_CONTENT;

  return (
    <section
      id="open-card"
      aria-label="Open Couple Card"
      className="relative flex min-h-[88dvh] w-full justify-center px-4 py-12"
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-accent-primary/35 bg-bg-surface shadow-[var(--shadow-medium)]">
        {/* Full-bleed couple photo behind */}
        <div className="absolute inset-0 flex items-center justify-center bg-bg-surface">
          {INVITATION_ASSETS.couplePhoto.src ? (
            <img
              src={INVITATION_ASSETS.couplePhoto.src}
              alt={INVITATION_ASSETS.couplePhoto.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="font-sans text-[11px] tracking-[0.24em] text-text-muted uppercase">
              {INVITATION_ASSETS.couplePhoto.label}
            </span>
          )}
        </div>

        {/* Revealed message behind the card */}
        <CinematicReveal className="relative z-10 mx-6 rounded-2xl bg-bg-elevated/92 px-6 py-8 text-center shadow-[var(--shadow-soft)]">
          <p className="font-sans text-[10px] font-medium tracking-[0.26em] text-accent-hover uppercase">
            {openCard.subheading}
          </p>
          <h2 className="mt-3 font-display text-2xl leading-snug font-normal text-text-primary">
            {openCard.heading}
          </h2>
        </CinematicReveal>

        {/* Ivory card with maroon script "Open" — lifts away on tap */}
        <AnimatePresence>
          {!isOpened && (
            <motion.button
              type="button"
              onClick={() => setIsOpened(true)}
              aria-label="Open couple invitation card"
              initial={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -90, scale: 0.97 }
              }
              transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
              className="absolute inset-4 z-20 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-accent-primary/40 bg-bg-elevated px-6 text-center shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
            >
              <span className="font-script text-6xl text-maroon-primary">
                {openCard.scriptWord}
              </span>
              <span className="mt-4 font-sans text-[10px] font-medium tracking-[0.26em] text-text-muted uppercase">
                {openCard.tapHint}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
