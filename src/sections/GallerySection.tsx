import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryImage,
} from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { GALLERY_ITEMS } from '@/data/gallery';

const Lightbox = lazy(() => import('@/components/Lightbox'));

export default function GallerySection() {
  const { gallery } = SITE_CONTENT;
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
        parallaxOffset={12}
        className="relative flex w-full justify-center overflow-hidden bg-[#FBF4E4] px-4 py-14"
      >
        <div className="mx-auto flex w-full max-w-[478px] flex-col items-center">
          <CinematicReveal className="w-full">
            <HairlineDivider variant="wide" />
          </CinematicReveal>

          <CinematicReveal delay={0.06} className="mt-10 text-center">
            <h2
              id="gallery-section-heading"
              className="font-sans text-[11px] font-medium tracking-[0.28em] text-accent-hover uppercase"
            >
              {gallery.heading}
            </h2>
          </CinematicReveal>

          {/* 4-crop editorial grid */}
          <div className="mt-8 grid w-full grid-cols-2 gap-4">
            {GALLERY_ITEMS.map((item, index) => (
              <CinematicReveal key={item.id} delay={0.06 * index}>
                <button
                  type="button"
                  onClick={(event) => handleOpen(index, event.currentTarget)}
                  aria-label={`Open ${item.alt} in gallery viewer`}
                  className="block w-full cursor-pointer rounded-xl text-left transition-opacity duration-300 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
                >
                  <LuxuryImage
                    src={item.src}
                    webpSrcSet={item.webpSrcSet}
                    avifSrcSet={item.avifSrcSet}
                    sizes="(max-width: 478px) 45vw, 220px"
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
          </div>
        </div>
      </CinematicSectionFlow>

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
