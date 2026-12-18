import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CINEMATIC_EASE } from '@/components/CinematicSection';
import { useAnimationContext } from '@/providers';

export interface LoadingScreenProps {
  minimumDurationMs?: number;
}

const waitForAssets = async (): Promise<void> => {
  if (typeof document === 'undefined') return;

  const domReady =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.addEventListener('load', () => resolve(), { once: true });
        });

  const fontsReady = document.fonts?.ready ?? Promise.resolve();

  await Promise.race([
    Promise.all([domReady, fontsReady]),
    new Promise<void>((resolve) => window.setTimeout(resolve, 2500)),
  ]);
};

export function LoadingScreen({ minimumDurationMs = 1200 }: LoadingScreenProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [isVisible, setIsVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    let isMounted = true;
    const minTimer = new Promise<void>((resolve) => {
      window.setTimeout(resolve, minimumDurationMs);
    });

    void Promise.all([minTimer, waitForAssets()]).then(() => {
      if (isMounted) {
        setIsVisible(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [minimumDurationMs, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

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
              duration: 0.75,
              ease: CINEMATIC_EASE,
            },
          }}
          className="fixed inset-0 flex flex-col items-center justify-center bg-bg-primary"
          style={{ zIndex: 'var(--z-preloader)' }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 180 64"
            className="h-14 w-40 overflow-visible sm:h-16 sm:w-44"
          >
            {/* Hairline frame */}
            <motion.rect
              x="2"
              y="2"
              width="176"
              height="60"
              rx="2"
              fill="none"
              stroke="#C9A96E"
              strokeOpacity="0.35"
              strokeWidth="0.75"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
            />
            {/* Hairline R & O Monogram */}
            <motion.text
              x="90"
              y="41"
              textAnchor="middle"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="26"
              letterSpacing="6"
              fill="none"
              stroke="#C9A96E"
              strokeWidth="0.8"
              initial={{ strokeDasharray: 180, strokeDashoffset: 180, opacity: 0.3 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
            >
              R &amp; O
            </motion.text>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
