import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { CINEMATIC_EASE, LuxuryButton } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext, useAudio, useSmoothScroll } from '@/providers';

const smoothEaseOutQuart = (t: number): number => 1 - Math.pow(1 - t, 3.6);

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();
  const { play } = useAudio();

  const [hasOpened, setHasOpened] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const hasLockedInitiallyRef = useRef(false);

  useEffect(() => {
    if (!hasLockedInitiallyRef.current && !hasOpened) {
      hasLockedInitiallyRef.current = true;
      stop();
    }
  }, [hasOpened, stop]);

  // Subtle scroll-linked upward drift & fade once unlocked
  useEffect(() => {
    if (!hasOpened || prefersReducedMotion) return;
    const sectionEl = sectionRef.current;
    const contentEl = contentRef.current;
    if (!sectionEl || !contentEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentEl,
        { y: 0, opacity: 1 },
        {
          y: -42,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [hasOpened, prefersReducedMotion]);

  const handleOpenInvitation = () => {
    if (isTransitioning || hasOpened) return;

    setIsTransitioning(true);
    setHasOpened(true);

    // Start audio inside direct user gesture with 2s fade-in
    void play(2000);

    // Permanently unlock scrolling — never lock again
    start();

    if (prefersReducedMotion) {
      scrollTo('#invitation', { immediate: true });
      setIsTransitioning(false);
      return;
    }

    scrollTo('#invitation', {
      duration: 2.0,
      easing: smoothEaseOutQuart,
      onComplete: () => {
        setIsTransitioning(false);
      },
    });
  };

  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const dur = (seconds: number) => (prefersReducedMotion ? 0.01 : seconds);

  const { couple, opening } = SITE_CONTENT;

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label={opening.ariaLabel}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden px-6 py-12 sm:px-10 sm:py-16"
    >
      {/* Minimal champagne-gold hairline frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: dur(1.8), delay: d(0.4), ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute inset-4 border border-accent-primary/20 sm:inset-8 md:inset-10"
      />

      {/* Opening Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[34rem] flex-col items-center text-center will-change-transform"
      >
        {/* Small elegant heading */}
        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(1.1), delay: d(0.65), ease: CINEMATIC_EASE }}
          className="font-sans text-[11px] font-light tracking-[0.26em] text-text-secondary uppercase sm:text-xs sm:tracking-[0.3em]"
        >
          {opening.heading}
        </motion.p>

        {/* Tiny ornamental divider */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: dur(1.0), delay: d(1.05), ease: CINEMATIC_EASE }}
          className="my-7 h-px w-10 origin-center bg-accent-primary/40 sm:my-8"
        />

        {/* Large editorial names */}
        <h1 className="flex flex-col items-center font-display font-normal text-text-primary">
          <motion.span
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(1.2), delay: d(1.35), ease: CINEMATIC_EASE }}
            className="text-[clamp(2.65rem,11vw,5.5rem)] leading-[1.02] tracking-[0.06em]"
          >
            {couple.groomShort}
          </motion.span>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: dur(1.0), delay: d(1.95), ease: CINEMATIC_EASE }}
            className="my-3 text-lg leading-none font-light text-accent-primary sm:my-4 sm:text-xl"
          >
            {couple.heartSymbol}
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(1.2), delay: d(2.45), ease: CINEMATIC_EASE }}
            className="text-[clamp(2.65rem,11vw,5.5rem)] leading-[1.02] tracking-[0.06em]"
          >
            {couple.brideShort}
          </motion.span>
        </h1>

        {/* Small subtitle */}
        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(1.1), delay: d(3.25), ease: CINEMATIC_EASE }}
          className="mt-8 font-display text-base font-normal italic tracking-[0.08em] text-text-secondary sm:mt-10 sm:text-lg"
        >
          {opening.subtitle}
        </motion.p>

        {/* Open Invitation Button — revealed after text finishes appearing */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur(1.1), delay: d(4.15), ease: CINEMATIC_EASE }}
          className="mt-12 sm:mt-14"
        >
          <LuxuryButton
            label={opening.ctaLabel}
            onClick={handleOpenInvitation}
            disabled={isTransitioning}
          />
        </motion.div>
      </div>
    </section>
  );
}
