import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAnimationContext } from '@/providers';

/**
 * Shared editorial motion language across the entire experience.
 * Slow, unhurried, zero bounce, zero elastic.
 */
export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const CINEMATIC_VIEWPORT = {
  once: true,
  amount: 0.12,
  margin: '0px 0px -6% 0px',
} as const;

interface CinematicRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function CinematicReveal({ children, delay = 0, className }: CinematicRevealProps) {
  const { prefersReducedMotion } = useAnimationContext();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={CINEMATIC_VIEWPORT}
      transition={{
        duration: 1.0,
        delay,
        ease: CINEMATIC_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scrubbed GSAP parallax hook for art & photo layers.
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function useScrubParallax(
  ref: RefObject<HTMLElement | null>,
  options: { yPercent?: number; scaleFrom?: number; xPercent?: number } = {},
) {
  const { prefersReducedMotion } = useAnimationContext();
  const { yPercent = 0, scaleFrom, xPercent = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          yPercent: -yPercent,
          xPercent: -xPercent,
          scale: scaleFrom ?? 1,
        },
        {
          yPercent,
          xPercent,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [prefersReducedMotion, ref, scaleFrom, xPercent, yPercent]);
}

interface CinematicSectionFlowProps {
  id: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
  parallaxOffset?: number;
}

export function CinematicSectionFlow({
  id,
  ariaLabel,
  ariaLabelledBy,
  className,
  children,
  parallaxOffset = 14,
}: CinematicSectionFlowProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const innerEl = innerRef.current;
    if (!sectionEl || !innerEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerEl,
        { y: parallaxOffset, opacity: 0.88 },
        {
          y: -parallaxOffset * 0.5,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      );
    }, sectionRef);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [parallaxOffset, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={className}
    >
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </section>
  );
}
