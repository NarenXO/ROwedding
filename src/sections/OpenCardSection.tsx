import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal, useScrubParallax } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

export default function OpenCardSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const [isOpened, setIsOpened] = useState(false);
  const photoRef = useRef<HTMLImageElement | null>(null);
  useScrubParallax(photoRef, { scaleFrom: 1.06 });
  const { openCard } = SITE_CONTENT;

  return (
    <section
      id="open-card"
      aria-label="Open Couple Card"
      className="relative flex min-h-[88dvh] w-full justify-center overflow-hidden bg-[#FBF4E4]"
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center justify-between overflow-hidden bg-[#FBF4E4] py-14">
        {/* Full-bleed couple-full photo + warm maroon 18% tint + vignette */}
        <img
          ref={photoRef}
          src={INVITATION_ASSETS.coupleClose.src}
          alt={INVITATION_ASSETS.coupleClose.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_32%] will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-maroon-deep/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(61,22,30,0.58) 0%, transparent 32%, transparent 68%, rgba(61,22,30,0.58) 100%)',
          }}
        />

        {/* Top text in white serif */}
        <CinematicReveal className="relative z-10 px-6 text-center text-white">
          <p className="font-sans text-[10px] font-medium tracking-[0.26em] text-white/85 uppercase">
            {openCard.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal tracking-[0.03em] text-white">
            {openCard.heading}
          </h2>
        </CinematicReveal>

        {/* Ivory card centre: maroon script "Open", tiny caption, 4px radius */}
        <div className="relative z-20 flex w-full flex-1 items-center justify-center px-10">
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
                    : { opacity: 0, y: -70, scale: 0.97 }
                }
                transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
                className="flex w-full max-w-[16rem] cursor-pointer flex-col items-center justify-center rounded-[4px] border border-accent-primary/40 bg-bg-elevated px-6 py-12 text-center shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
              >
                <span className="font-script text-6xl text-maroon-primary">
                  {openCard.scriptWord}
                </span>
                <span className="mt-3 font-sans text-[10px] font-medium tracking-[0.24em] text-text-muted uppercase">
                  {openCard.tapHint}
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div aria-hidden="true" className="h-4" />
      </div>
    </section>
  );
}
