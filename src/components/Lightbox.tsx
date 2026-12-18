import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components/CinematicSection';
import { LuxuryImage } from '@/components/LuxuryImage';
import type { GalleryItem } from '@/data/gallery';
import { useAnimationContext, useAudio, useSmoothScroll } from '@/providers';

export interface LightboxProps {
  items: readonly GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  returnFocusTo?: HTMLElement | null;
}

const formatCounter = (index: number, total: number): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(index + 1)} / ${pad(total)}`;
};

export default function Lightbox({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
  returnFocusTo,
}: LightboxProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();
  const { duck, unduck } = useAudio();

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const total = items.length;
  const currentItem = items[currentIndex];

  const handlePrev = useCallback(() => {
    onChangeIndex((currentIndex - 1 + total) % total);
  }, [currentIndex, onChangeIndex, total]);

  const handleNext = useCallback(() => {
    onChangeIndex((currentIndex + 1) % total);
  }, [currentIndex, onChangeIndex, total]);

  // Lock Lenis smooth scroll & duck audio while open, return focus on close
  useEffect(() => {
    stop();
    duck(0.35, 450);
    const previouslyFocused = returnFocusTo ?? (document.activeElement as HTMLElement | null);
    closeButtonRef.current?.focus();

    return () => {
      start();
      unduck(600);
      previouslyFocused?.focus();
    };
  }, [duck, returnFocusTo, start, stop, unduck]);

  // Preload previous and next images when src is available
  useEffect(() => {
    const prevItem = items[(currentIndex - 1 + total) % total];
    const nextItem = items[(currentIndex + 1) % total];

    [prevItem, nextItem].forEach((item) => {
      if (item?.src) {
        const img = new Image();
        img.src = item.src;
      }
    });
  }, [currentIndex, items, total]);

  // Keyboard navigation + focus trap
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  if (!currentItem) return null;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer, ${formatCounter(currentIndex, total)}`}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: CINEMATIC_EASE }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 flex flex-col items-center justify-between bg-[#08080A]/96 px-4 py-6 sm:px-8 sm:py-8"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      {/* Top Bar: Counter + Close */}
      <div className="flex w-full max-w-5xl items-center justify-between">
        <span className="font-sans text-[11px] font-light tracking-[0.28em] text-text-secondary tabular-nums uppercase">
          {formatCounter(currentIndex, total)}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="min-h-[44px] min-w-[44px] cursor-pointer border border-accent-primary/30 bg-transparent px-4 py-2 font-sans text-[11px] font-normal tracking-[0.24em] text-text-primary uppercase transition-colors duration-300 hover:border-accent-hover hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
        >
          Close
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex w-full max-w-4xl flex-1 items-center justify-center py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: CINEMATIC_EASE }}
            className="w-full max-w-[min(82vw,28rem)] sm:max-w-[min(70vw,32rem)]"
          >
            <LuxuryImage
              src={currentItem.src}
              srcSet={currentItem.srcSet}
              webpSrcSet={currentItem.webpSrcSet}
              avifSrcSet={currentItem.avifSrcSet}
              sizes="80vw"
              width={currentItem.width}
              height={currentItem.height}
              alt={currentItem.alt}
              caption={currentItem.caption}
              fallbackLabel={currentItem.fallbackLabel}
              aspectRatio={`${currentItem.width} / ${currentItem.height}`}
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls: Prev / Next */}
      <div className="flex w-full max-w-5xl items-center justify-center gap-6">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="min-h-[44px] min-w-[44px] cursor-pointer border border-accent-primary/30 bg-transparent px-6 py-2.5 font-sans text-[11px] font-normal tracking-[0.24em] text-text-primary uppercase transition-colors duration-300 hover:border-accent-hover hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
        >
          Prev
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="min-h-[44px] min-w-[44px] cursor-pointer border border-accent-primary/30 bg-transparent px-6 py-2.5 font-sans text-[11px] font-normal tracking-[0.24em] text-text-primary uppercase transition-colors duration-300 hover:border-accent-hover hover:bg-accent-subtle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}
