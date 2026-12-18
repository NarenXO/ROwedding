import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAnimationContext } from '@/providers';

export interface LoadingScreenProps {
  minimumDurationMs?: number;
}

export function LoadingScreen({ minimumDurationMs = 500 }: LoadingScreenProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : minimumDurationMs;
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [minimumDurationMs, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 flex items-center justify-center bg-bg-primary"
          style={{ zIndex: 'var(--z-preloader)' }}
        >
          <span className="font-display text-sm tracking-[var(--tracking-widest)] text-accent-primary uppercase">
            Loading
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
