import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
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
      initial={{ opacity: 0, y: 16, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={CINEMATIC_VIEWPORT}
      transition={{
        duration: 1.25,
        delay,
        ease: CINEMATIC_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CinematicSectionFlowProps {
  id: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  children: ReactNode;
  parallaxOffset?: number;
}

/**
 * Applies a subtle, scrubbed GSAP parallax drift and gentle edge opacity blend
 * so sections flow into one another without visible boundaries.
 */
export function CinematicSectionFlow({
  id,
  ariaLabel,
  ariaLabelledBy,
  className,
  children,
  parallaxOffset = 18,
}: CinematicSectionFlowProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const innerEl = innerRef.current;
    if (!sectionEl || !innerEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      tl.fromTo(
        innerEl,
        { y: parallaxOffset, opacity: 0.82 },
        { y: 0, opacity: 1, duration: 0.25, ease: 'none' },
      )
        .to(innerEl, { y: -parallaxOffset * 0.4, opacity: 1, duration: 0.5, ease: 'none' })
        .to(innerEl, {
          y: -parallaxOffset,
          opacity: 0.45,
          duration: 0.25,
          ease: 'none',
        });
    }, sectionRef);

    // Ensure ScrollTrigger recalculates after lazy section mounts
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
