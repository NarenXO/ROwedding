import { useEffect } from 'react';
import type { ReactNode, RefObject } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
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
 * Slides decorative art in from left/right edges on scroll (max 60px, opacity + translateX, scrub 1).
 */
export function useSlideInArt(
  ref: RefObject<HTMLElement | null>,
  direction: 'left' | 'right',
  distance = 56,
) {
  const { prefersReducedMotion } = useAnimationContext();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const fromX = direction === 'left' ? -Math.min(60, distance) : Math.min(60, distance);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: fromX, opacity: 0.35 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 45%',
            scrub: 1,
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, [direction, distance, prefersReducedMotion, ref]);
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
}: CinematicSectionFlowProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`relative overflow-hidden ${className ?? ''}`}
    >
      {children}
    </section>
  );
}
