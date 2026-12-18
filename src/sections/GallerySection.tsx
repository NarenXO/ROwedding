import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CinematicReveal } from '@/components';
import { COUPLE_CROPS, GOUACHE_ART } from '@/data/assets';
import { GALLERY_ITEMS } from '@/data/gallery';

const Lightbox = lazy(() => import('@/components/Lightbox'));

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback((index: number, button: HTMLButtonElement) => {
    triggerButtonRef.current = button;
    setActiveIndex(index % GALLERY_ITEMS.length);
  }, []);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <>
      <section
        id="gallery"
        aria-labelledby="gallery-section-heading"
        className="relative flex w-full justify-center overflow-hidden bg-[#8A2B2B] px-6 py-20"
        style={{
          backgroundImage: "url('/images/art/paper.webp')",
          backgroundRepeat: 'repeat',
          backgroundSize: '512px 512px',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#6E1F22] to-transparent"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
          <CinematicReveal>
            <h2
              id="gallery-section-heading"
              className="font-sans text-[11px] font-medium tracking-[0.28em] text-[#C9A24B] uppercase"
            >
              Our Moments
            </h2>
          </CinematicReveal>

          {/* 8 arched windows in 2 rows (4x2) */}
          <div className="mt-10 grid w-full grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }, (_, index) => {
              const crop = COUPLE_CROPS[index % COUPLE_CROPS.length];
              return (
                <CinematicReveal key={index} delay={0.04 * (index % 4)}>
                  <button
                    type="button"
                    onClick={(event) => handleOpen(index, event.currentTarget)}
                    aria-label={`Open ${crop.alt} in gallery viewer`}
                    className="group flex min-h-[44px] w-full cursor-pointer flex-col items-center rounded-2xl p-1 transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
                  >
                    <img
                      src={GOUACHE_ART.arches.webp}
                      alt={GOUACHE_ART.arches.alt}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </button>
                </CinematicReveal>
              );
            })}
          </div>
        </div>
      </section>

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
