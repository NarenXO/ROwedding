import { motion, useScroll } from 'framer-motion';
import { useAnimationContext } from '@/providers';

/**
 * 1px champagne-gold reading progress hairline fixed at the top edge.
 * Runs purely on the compositor via scaleX.
 */
export function ScrollProgressHairline() {
  const { prefersReducedMotion } = useAnimationContext();
  const { scrollYProgress } = useScroll();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 h-px origin-left bg-accent-primary/70"
      style={{
        scaleX: scrollYProgress,
        zIndex: 'var(--z-sticky)',
      }}
    />
  );
}
