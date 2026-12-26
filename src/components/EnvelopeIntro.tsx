import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const AUTO_ADVANCE_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/door-left.webp',
  '/images/gatefold/door-right.webp',
  '/images/gatefold/bow-tied.webp',
  '/images/gatefold/cord-untied.webp',
  '/images/gatefold/wax-seal-ro.webp',
] as const;

const hasOpenedInSession = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};

const markOpenedInSession = (): void => {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
};

export interface EnvelopeIntroProps {
  onComplete?: () => void;
}

/**
 * Delicate scalloped cream-gold lace trim peeking between the top rounded-arch shoulders,
 * echoing the reference gatefold envelope opening.
 */
function TopLaceTrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-14 overflow-hidden bg-[#FBF4E4]"
    >
      <div className="h-3 w-full bg-[#EDE0C6]" />
      <svg viewBox="0 0 640 28" preserveAspectRatio="none" className="h-7 w-full" fill="none">
        <path
          d={Array.from({ length: 40 }, (_, i) => {
            const x = i * 16;
            return `M${x} 0 Q${x + 8} 20 ${x + 16} 0`;
          }).join(' ')}
          fill="#F3E7CE"
          stroke="#9E7432"
          strokeOpacity="0.52"
          strokeWidth="1.2"
        />
        <path
          d={Array.from({ length: 40 }, (_, i) => {
            const x = i * 16;
            return `M${x + 4} 0 Q${x + 8} 11 ${x + 12} 0`;
          }).join(' ')}
          stroke="#B58A44"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

/**
 * Full-screen burgundy velvet gatefold envelope matching the exact 4-step opening:
 * 1. Closed doors with ivory baby's breath, gold lotus filigree borders, temple gopuram,
 *    ivory braided cord bow & sculpted ivory-cream RO wax seal.
 * 2. Tap seal -> wax seal dissolves cleanly, revealing the tied bow knot.
 * 3. Bow unties -> transitions smoothly into the loosened drooping tassel cord, then clears.
 * 4. Rounded-arch doors glide apart to both sides, directly revealing HeroSection (no intermediate card).
 * 5. After 5 seconds on HeroSection (unless user scrolls first), smoothly glides to OpenCardSection.
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isAnimating, setIsAnimating] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const laceRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const cordWrapRef = useRef<HTMLDivElement | null>(null);
  const bowTiedRef = useRef<HTMLPictureElement | null>(null);
  const cordUntiedRef = useRef<HTMLPictureElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const clearAutoAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const scheduleAutoAdvance = useCallback(() => {
    clearAutoAdvance();
    const cancelOnInteract = () => {
      clearAutoAdvance();
      window.removeEventListener('wheel', cancelOnInteract);
      window.removeEventListener('touchstart', cancelOnInteract);
      window.removeEventListener('keydown', cancelOnInteract);
      window.removeEventListener('pointerdown', cancelOnInteract);
    };
    window.addEventListener('wheel', cancelOnInteract, { passive: true, once: true });
    window.addEventListener('touchstart', cancelOnInteract, { passive: true, once: true });
    window.addEventListener('keydown', cancelOnInteract, { once: true });
    window.addEventListener('pointerdown', cancelOnInteract, { passive: true, once: true });

    advanceTimerRef.current = window.setTimeout(() => {
      window.removeEventListener('wheel', cancelOnInteract);
      window.removeEventListener('touchstart', cancelOnInteract);
      window.removeEventListener('keydown', cancelOnInteract);
      window.removeEventListener('pointerdown', cancelOnInteract);
      advanceTimerRef.current = null;
      const next = document.getElementById('open-card');
      if (next) {
        scrollTo(next, { duration: 1.5 });
      }
    }, AUTO_ADVANCE_MS);
  }, [clearAutoAdvance, scrollTo]);

  // Pre-decode all gatefold assets for zero-stutter first tap
  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') return;
    PRELOAD_URLS.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      void img.decode?.().catch(() => {});
    });
  }, [isVisible]);

  // Lock page scrolling while gatefold sits closed over HeroSection
  useEffect(() => {
    if (isVisible) {
      stop();
    } else {
      start();
    }
    return () => {
      start();
    };
  }, [isVisible, stop, start]);

  // Clean up GSAP timeline and auto-advance timer on unmount
  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      clearAutoAdvance();
    };
  }, [clearAutoAdvance]);

  const finishOpening = useCallback(() => {
    markOpenedInSession();
    start();
    setIsVisible(false);
    setIsAnimating(false);
    onComplete?.();
    scheduleAutoAdvance();
  }, [onComplete, scheduleAutoAdvance, start]);

  const handleOpen = useCallback(() => {
    if (isAnimating || !isVisible) return;
    setIsAnimating(true);

    if (prefersReducedMotion) {
      finishOpening();
      return;
    }

    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const cordWrap = cordWrapRef.current;
    const bowTied = bowTiedRef.current;
    const cordUntied = cordUntiedRef.current;
    const sealBtn = sealBtnRef.current;
    const hint = hintRef.current;
    const lace = laceRef.current;
    const overlay = overlayRef.current;

    if (!leftDoor || !rightDoor || !cordWrap || !bowTied || !cordUntied || !sealBtn || !overlay) {
      finishOpening();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishOpening,
    });
    timelineRef.current = tl;

    // Step 1 -> 2: Tap hint vanishes; RO wax seal presses softly, lifts & dissolves revealing tied bow
    if (hint) {
      tl.to(hint, { opacity: 0, y: 6, duration: 0.28, ease: 'power2.out' }, 0);
    }

    tl.to(sealBtn, { scale: 0.93, duration: 0.16, ease: 'power2.out' }, 0)
      .to(
        sealBtn,
        { opacity: 0, scale: 1.08, y: -6, duration: 0.68, ease: 'power2.inOut' },
        0.16,
      )

      // Brief appreciative beat showing the tied ivory bow knot (Frame 2)
      // Step 2 -> 3: Bow smoothly loosens into the untied drooping tassel cord (Frame 3)
      .to(bowTied, { opacity: 0, y: 6, scale: 1.02, duration: 0.58, ease: 'power2.inOut' }, 1.05)
      .fromTo(
        cordUntied,
        { opacity: 0, y: -4, scale: 0.99 },
        { opacity: 1, y: 8, scale: 1, duration: 0.62, ease: 'power2.out' },
        1.05,
      )

      // Cord gracefully slides gently down/fades clear so the seam opens unobstructed
      .to(
        cordWrap,
        { opacity: 0, y: 26, duration: 0.56, ease: 'power2.in' },
        2.0,
      )

      // Step 3 -> 4: Rounded-arch velvet doors part left & right directly onto live HeroSection (Frame 4)
      .to(
        leftDoor,
        {
          xPercent: -102,
          rotateY: 10,
          duration: 2.05,
          ease: 'power3.inOut',
        },
        2.35,
      )
      .to(
        rightDoor,
        {
          xPercent: 102,
          rotateY: -10,
          duration: 2.05,
          ease: 'power3.inOut',
        },
        2.35,
      );

    // Top cream-gold lace trim fades smoothly as the doors clear past HeroSection
    if (lace) {
      tl.to(lace, { opacity: 0, y: -14, duration: 0.65, ease: 'power2.out' }, 3.45);
    }

    tl.to(overlay, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 4.25);
  }, [finishOpening, isAnimating, isVisible, prefersReducedMotion]);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Gatefold"
      className="fixed inset-0 z-50 overflow-hidden select-none"
      style={{ perspective: '1600px' }}
    >
      {/* Delicate scalloped cream-gold lace peeking across top between curved door shoulders */}
      <div ref={laceRef} className="pointer-events-none absolute inset-x-0 top-0 z-[1]">
        <TopLaceTrim />
      </div>

      {/* ── Left Velvet Gatefold Door (exact #502325 velvet, gold lotus filigree, left flowers + baby's breath half) ── */}
      <div
        ref={leftDoorRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-1/2 justify-end overflow-hidden bg-[#502325] will-change-transform"
        style={{ transformOrigin: '0% 50%' }}
      >
        <div className="relative h-full w-full sm:w-auto sm:min-w-[260px] sm:max-w-full">
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/door-left.avif" />
            <img
              src="/images/gatefold/door-left.webp"
              alt=""
              width={383}
              height={1376}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-fill sm:w-auto sm:object-cover sm:object-right"
            />
          </picture>
          {/* Subtle inner seam bevel */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px bg-black/35"
          />
        </div>
      </div>

      {/* ── Right Velvet Gatefold Door (exact #502325 velvet, gold borders, subtle gopuram, right flowers + baby's breath half) ── */}
      <div
        ref={rightDoorRef}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-1/2 justify-start overflow-hidden bg-[#502325] will-change-transform"
        style={{ transformOrigin: '100% 50%' }}
      >
        <div className="relative h-full w-full sm:w-auto sm:min-w-[260px] sm:max-w-full">
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/door-right.avif" />
            <img
              src="/images/gatefold/door-right.webp"
              alt=""
              width={385}
              height={1376}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-fill sm:w-auto sm:object-cover sm:object-left"
            />
          </picture>
          {/* Subtle inner seam highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[#F9CE8A]/18"
          />
        </div>
      </div>

      {/* ── Ivory-Cream Braided Cord, Tied Bow & Untied Cord (sits right beneath baby's breath fan) ── */}
      <div className="pointer-events-none absolute inset-x-0 top-[56%] z-20 -translate-y-1/2">
        <div
          ref={cordWrapRef}
          className="flex w-full items-center justify-center will-change-transform"
        >
          {/* Seamless horizontal ivory braided continuation bands on wide screens */}
          <span
            aria-hidden="true"
            className="hidden h-[14px] flex-1 border-y border-[#B9A483]/50 bg-gradient-to-b from-[#FBF4E4] via-[#EFE3CC] to-[#DFCFAF] sm:block"
          />

          <div className="relative w-full shrink-0 sm:w-[540px] md:w-[600px]">
            {/* Frame 1 & 2: Tied ivory braided bow */}
            <picture
              ref={bowTiedRef}
              className="block w-full will-change-[transform,opacity]"
            >
              <source type="image/avif" srcSet="/images/gatefold/bow-tied.avif" />
              <img
                src="/images/gatefold/bow-tied.webp"
                alt=""
                width={1400}
                height={933}
                decoding="sync"
                draggable={false}
                className="h-auto w-full object-contain"
              />
            </picture>

            {/* Frame 3: Loosened untied ivory cord with drooping fringed tassels */}
            <picture
              ref={cordUntiedRef}
              className="pointer-events-none absolute inset-0 block w-full opacity-0 will-change-[transform,opacity]"
            >
              <source type="image/avif" srcSet="/images/gatefold/cord-untied.avif" />
              <img
                src="/images/gatefold/cord-untied.webp"
                alt=""
                width={1400}
                height={933}
                decoding="sync"
                draggable={false}
                className="h-auto w-full object-contain"
              />
            </picture>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-[14px] flex-1 border-y border-[#B9A483]/50 bg-gradient-to-b from-[#FBF4E4] via-[#EFE3CC] to-[#DFCFAF] sm:block"
          />
        </div>
      </div>

      {/* ── Ivory-Cream Sculpted RO Wax Seal Stamp (interactive tap target centered directly over bow knot) ── */}
      <div className="pointer-events-none absolute inset-x-0 top-[54%] z-30 flex -translate-y-1/2 justify-center">
        <button
          ref={sealBtnRef}
          type="button"
          onClick={handleOpen}
          aria-label="Tap RO wax seal to open wedding invitation"
          className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FCD497] will-change-[transform,opacity]"
          style={{ width: 'clamp(96px, 26vw, 134px)', height: 'clamp(96px, 26vw, 134px)' }}
        >
          <picture className="block h-full w-full drop-shadow-[0_6px_14px_rgba(24,6,8,0.48)]">
            <source type="image/avif" srcSet="/images/gatefold/wax-seal-ro.avif" />
            <img
              src="/images/gatefold/wax-seal-ro.webp"
              alt="RO Wax Seal"
              width={540}
              height={540}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </picture>
        </button>
      </div>

      {/* Subtle gold pulsing prompt below seal/tassels */}
      <div className="pointer-events-none absolute inset-x-0 top-[74%] z-30 flex justify-center">
        <p
          ref={hintRef}
          className="animate-pulse whitespace-nowrap font-sans text-[10.5px] font-semibold tracking-[0.32em] text-[#FCD497] uppercase motion-reduce:animate-none sm:text-[11px]"
        >
          Tap the seal to open
        </p>
      </div>
    </div>
  );
}
