import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CINEMATIC_EASE,
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryImage,
} from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '@/data/gallery';
import type { GalleryCategory } from '@/data/gallery';
import { useAnimationContext } from '@/providers';

const Lightbox = lazy(() => import('@/components/Lightbox'));

export default function GallerySection() {
  const { gallery } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems = useMemo(
    () =>
      activeCategory === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const handleSelectCategory = useCallback((category: GalleryCategory) => {
    setActiveCategory(category);
    setActiveIndex(null);
  }, []);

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
              {gallery.heading}
            </h2>
          </CinematicReveal>

          {/* Elegant Filter Row (text links with hairline underline) */}
          <CinematicReveal delay={0.1} className="mt-8 sm:mt-10">
            <nav
              aria-label="Gallery categories"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-8"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`min-h-[44px] cursor-pointer border-b pb-1 font-sans text-[11px] font-light tracking-[0.24em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary ${
                      isActive
                        ? 'border-accent-primary text-text-primary'
                        : 'border-transparent text-text-muted hover:text-text-secondary'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </nav>
          </CinematicReveal>

          {/* Editorial Masonry with soft cross-fade on filter change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: CINEMATIC_EASE }}
              className="mt-12 w-full columns-1 gap-8 sm:mt-14 sm:columns-2 sm:gap-9 lg:columns-3 lg:gap-10"
            >
              {visibleItems.map((item, index) => (
                <CinematicReveal
                  key={item.id}
                  delay={0.06 * (index % 3)}
                  className="mb-8 break-inside-avoid sm:mb-9 lg:mb-10"
                >
                  <button
                    type="button"
                    onClick={(event) => handleOpen(index, event.currentTarget)}
                    aria-label={`Open ${item.alt} in gallery viewer`}
                    className="block w-full cursor-pointer rounded-xl text-left transition-opacity duration-300 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
                  >
                    <LuxuryImage
                      src={item.src}
                      srcSet={item.srcSet}
                      webpSrcSet={item.webpSrcSet}
                      avifSrcSet={item.avifSrcSet}
                      sizes={item.sizes}
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      caption={item.caption}
                      fallbackLabel={item.fallbackLabel}
                      aspectRatio={`${item.width} / ${item.height}`}
                    />
                  </button>
                </CinematicReveal>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </CinematicSectionFlow>

      {/* Lazy-Loaded Fullscreen Lightbox */}
      <Suspense fallback={null}>
        <AnimatePresence>
          {activeIndex !== null && (
            <Lightbox
              items={visibleItems}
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
