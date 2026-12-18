import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext, useAudio, useSmoothScroll } from '@/providers';

const smoothEaseOutQuart = (t: number): number => 1 - Math.pow(1 - t, 3.6);

export default function GateScreen() {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();
  const { play } = useAudio();

  const [hasOpened, setHasOpened] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const hasLockedInitiallyRef = useRef(false);

  useEffect(() => {
    if (!hasLockedInitiallyRef.current && !hasOpened) {
      hasLockedInitiallyRef.current = true;
      stop();
    }
  }, [hasOpened, stop]);

  const handleOpenInvitation = () => {
    if (isTransitioning || hasOpened) return;
    setIsTransitioning(true);
    setHasOpened(true);

    void play(2000);
    start();

    if (prefersReducedMotion) {
      scrollTo('#hero', { immediate: true });
      setIsTransitioning(false);
      return;
    }

    scrollTo('#hero', {
      duration: 1.8,
      easing: smoothEaseOutQuart,
      onComplete: () => setIsTransitioning(false),
    });
  };

  const { opening, couple } = SITE_CONTENT;
  const d = (s: number) => (prefersReducedMotion ? 0 : s);
  const dur = (s: number) => (prefersReducedMotion ? 0.01 : s);

  return (
    <section
      id="gate"
      aria-label={opening.ariaLabel}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-maroon-deep px-5 py-12 text-bg-primary"
    >
      {/* Warm gold temple lamp glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 50% at 50% 42%, rgba(232, 197, 71, 0.22) 0%, rgba(197, 155, 56, 0.06) 48%, transparent 78%)',
        }}
      />

      {/* Temple gate double hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold-warm/35 sm:inset-6"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(0.9), delay: d(0.3), ease: CINEMATIC_EASE }}
          className="font-sans text-[10px] font-medium tracking-[0.28em] text-gold-warm/90 uppercase"
        >
          {opening.heading}
        </motion.p>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: dur(0.9), delay: d(0.55), ease: CINEMATIC_EASE }}
          className="my-5 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-gold-warm/45" />
          <span className="text-xs text-gold-warm">❖</span>
          <span className="h-px w-10 bg-gold-warm/45" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(0.9), delay: d(0.7), ease: CINEMATIC_EASE }}
          className="font-display text-2xl italic tracking-[0.04em] text-bg-primary/95"
        >
          {opening.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(1.0), delay: d(0.9), ease: CINEMATIC_EASE }}
          className="mt-6 font-display text-[clamp(2.4rem,9vw,3.4rem)] leading-[1.12] font-normal tracking-[0.04em] text-bg-primary"
        >
          {couple.groomShort} <span className="font-script text-gold-warm">&amp;</span>{' '}
          {couple.brideShort}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: dur(0.9), delay: d(1.15), ease: CINEMATIC_EASE }}
          className="mt-4 font-sans text-[11px] font-light tracking-[0.22em] text-bg-surface/85 uppercase"
        >
          {opening.dateRow}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(0.9), delay: d(1.4), ease: CINEMATIC_EASE }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleOpenInvitation}
            disabled={isTransitioning}
            className="min-h-[46px] cursor-pointer rounded-full bg-gold-warm px-9 py-3.5 font-sans text-xs font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-warm active:scale-[0.985] disabled:cursor-default"
          >
            {opening.ctaLabel}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
