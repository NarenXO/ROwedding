import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryImage,
} from '@/components';
import { GALLERY_ITEMS } from '@/data/gallery';

const Lightbox = lazy(() => import('@/components/Lightbox'));

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback((index: number, button: HTMLButtonElement) => {
    triggerButtonRef.current = button;
    setActiveIndex(index);
  }, []);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <>
      <CinematicSectionFlow
        id="gallery"
        ariaLabelledBy="gallery-section-heading"
        parallaxOffset={16}
        className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
      >
        <div className="mx-auto flex w-full max-w-[64rem] flex-col items-center">
          {/* Top Hairline Divider */}
          <CinematicReveal className="w-full">
            <HairlineDivider variant="wide" />
          </CinematicReveal>

          {/* Small Eyebrow Title */}
          <CinematicReveal delay={0.06} className="mt-12 text-center sm:mt-14">
            <h2
              id="gallery-section-heading"
              className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs"
            >
              Gallery
            </h2>
          </CinematicReveal>

          {/* Editorial Masonry */}
          <div className="mt-14 w-full columns-1 gap-8 sm:mt-16 sm:columns-2 sm:gap-9 lg:columns-3 lg:gap-10">
            {GALLERY_ITEMS.map((item, index) => (
              <CinematicReveal
                key={item.id}
                delay={0.06 * (index % 3)}
                className="mb-8 break-inside-avoid sm:mb-9 lg:mb-10"
              >
                <button
                  type="button"
                  onClick={(event) => handleOpen(index, event.currentTarget)}
                  aria-label={`Open ${item.alt} in gallery viewer`}
                  className="block w-full cursor-pointer rounded-xl text-left transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
                >
                  <LuxuryImage
                    src={item.src}
                    alt={item.alt}
                    caption={item.caption}
                    fallbackLabel={item.fallbackLabel}
                    aspectRatio={`${item.width} / ${item.height}`}
                  />
                </button>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </CinematicSectionFlow>

      {/* Lazy-Loaded Fullscreen Lightbox */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {activeIndex !== null && (
            <Lightbox
              items={GALLERY_ITEMS}
              currentIndex={activeIndex}
              onClose={handleClose}
              onChangeIndex={setActiveIndex}
              returnFocusTo={triggerButtonRef.current}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </>
  );
}
