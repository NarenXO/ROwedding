import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const AUTO_ADVANCE_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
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

const emitHeroReveal = (): void => {
  if (typeof document === 'undefined') return;
  document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal'));
};

export interface EnvelopeIntroProps {
  onComplete?: () => void;
}

/**
 * Intricate scalloped cream-gold eyelet lace band peeking across the top curved arch opening.
 */
function TopEyeletLaceTrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[34px] overflow-hidden bg-[#FBF4E4]"
    >
      <div className="h-[14px] w-full bg-[#EFE3CA]" />
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        className="block h-[20px] w-full"
        fill="none"
      >
        {Array.from({ length: 25 }, (_, i) => {
          const x = i * 16;
          return (
            <g key={i}>
              <path
                d={`M${x} 0 Q${x + 8} 17 ${x + 16} 0`}
                fill="#EFE3CA"
                stroke="#B28A47"
                strokeOpacity="0.58"
                strokeWidth="1"
              />
              <circle
                cx={x + 8}
                cy="4.8"
                r="2.2"
                fill="#FBF4E4"
                stroke="#B28A47"
                strokeOpacity="0.48"
                strokeWidth="0.75"
              />
              <circle cx={x + 3.2} cy="2.2" r="0.75" fill="#B28A47" fillOpacity="0.42" />
              <circle cx={x + 12.8} cy="2.2" r="0.75" fill="#B28A47" fillOpacity="0.42" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Full-screen sculptural double-arched burgundy velvet gatefold envelope:
 * - Exact sweeping parabolic petal door silhouette matching the user's reference (top lace V-arch & bottom deep velvet pocket)
 * - Exact #572A2C woven cotton paper colour & texture from back.png with bespoke NON-REPEATING organic gold-foil botanical vines
 * - NO bow tie, NO rope — only the sculpted ivory RO wax seal stamp with delicate baby's breath tucked behind it
 * - Tap ANYWHERE on screen to open
 * - Real-world 3D hinged outward door swing reveals the REAL, LIVE latest HeroSection directly beneath (no old plain card image, no timer bar, no "Tap to continue")
 * - Silently holds HeroSection for 5 seconds, then smoothly glides down to #open-card (unless user interacts first)
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isOpening, setIsOpening] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backGroundRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const laceWrapRef = useRef<HTMLDivElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const listenerGuardRef = useRef<number | null>(null);

  const clearAutoAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (listenerGuardRef.current !== null) {
      window.clearTimeout(listenerGuardRef.current);
      listenerGuardRef.current = null;
    }
  }, []);

  const scheduleAutoAdvance = useCallback(() => {
    clearAutoAdvance();

    const cancelOnInteract = () => {
      clearAutoAdvance();
      window.removeEventListener('wheel', cancelOnInteract);
      window.removeEventListener('touchmove', cancelOnInteract);
      window.removeEventListener('keydown', cancelOnInteract);
      window.removeEventListener('pointerdown', cancelOnInteract);
    };

    // Short grace period so the tail end of the opening tap never prematurely cancels auto-scroll
    listenerGuardRef.current = window.setTimeout(() => {
      listenerGuardRef.current = null;
      window.addEventListener('wheel', cancelOnInteract, { passive: true, once: true });
      window.addEventListener('touchmove', cancelOnInteract, { passive: true, once: true });
      window.addEventListener('keydown', cancelOnInteract, { once: true });
      window.addEventListener('pointerdown', cancelOnInteract, { passive: true, once: true });
    }, 350);

    advanceTimerRef.current = window.setTimeout(() => {
      window.removeEventListener('wheel', cancelOnInteract);
      window.removeEventListener('touchmove', cancelOnInteract);
      window.removeEventListener('keydown', cancelOnInteract);
      window.removeEventListener('pointerdown', cancelOnInteract);
      advanceTimerRef.current = null;
      const next = document.getElementById('open-card');
      if (next) {
        scrollTo(next, { duration: 1.6, offset: 0 });
      }
    }, AUTO_ADVANCE_MS);
  }, [clearAutoAdvance, scrollTo]);

  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') return;
    PRELOAD_URLS.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      void img.decode?.().catch(() => {});
    });
  }, [isVisible]);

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

  useEffect(() => {
    return () => {
      openTlRef.current?.kill();
      clearAutoAdvance();
    };
  }, [clearAutoAdvance]);

  const finishOpening = useCallback(() => {
    markOpenedInSession();
    emitHeroReveal();
    start();
    setIsVisible(false);
    setIsOpening(false);
    onComplete?.();
    scheduleAutoAdvance();
  }, [onComplete, scheduleAutoAdvance, start]);

  const handleOpen = useCallback(() => {
    if (isOpening || !isVisible) return;
    setIsOpening(true);

    if (prefersReducedMotion) {
      finishOpening();
      return;
    }

    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const sealBtn = sealBtnRef.current;
    const overlay = overlayRef.current;

    if (!leftDoor || !rightDoor || !sealBtn || !overlay) {
      finishOpening();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishOpening,
    });
    openTlRef.current = tl;

    // ── Beat 1 (0.00–0.65s): Tap hint vanishes; sculpted ivory RO wax seal pops free & dissolves ──
    if (hintRef.current) {
      tl.to(hintRef.current, { opacity: 0, y: 8, duration: 0.24, ease: 'power2.out' }, 0);
    }
    if (sealGlowRef.current) {
      tl.fromTo(
        sealGlowRef.current,
        { opacity: 0, scale: 0.72 },
        { opacity: 0.78, scale: 1.32, duration: 0.34, ease: 'power2.out' },
        0.04,
      ).to(sealGlowRef.current, { opacity: 0, scale: 1.55, duration: 0.42, ease: 'power2.in' }, 0.34);
    }
    tl.to(sealBtn, { scale: 0.92, duration: 0.13, ease: 'power2.out' }, 0)
      .to(sealBtn, { scale: 1.06, y: -10, duration: 0.24, ease: 'power2.out' }, 0.13)
      .to(sealBtn, { opacity: 0, scale: 1.14, y: -24, duration: 0.36, ease: 'power2.in' }, 0.34);

    // ── Beat 2 (0.42s): Wake up the REAL, LIVE latest HeroSection right behind the doors! ──
    tl.call(emitHeroReveal, [], 0.42);

    // Dissolve the solid top-cream/bottom-pocket envelope backing as the doors crack open so the live HeroSection shows cleanly!
    if (backGroundRef.current) {
      tl.to(backGroundRef.current, { opacity: 0, duration: 0.65, ease: 'power2.out' }, 0.42);
    }
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -16, duration: 0.65, ease: 'power2.out' }, 0.48);
    }

    // ── Beat 3 (0.45–2.30s): Real-world 3D hinged petal doors swing outward directly onto HeroSection ──
    tl.to(
      leftDoor,
      {
        rotateY: -112,
        duration: 1.85,
        ease: 'power2.inOut',
      },
      0.45,
    ).to(
      rightDoor,
      {
        rotateY: 112,
        duration: 1.85,
        ease: 'power2.inOut',
      },
      0.45,
    );

    if (leftShadeRef.current) {
      tl.to(leftShadeRef.current, { opacity: 0.56, duration: 1.5, ease: 'power2.in' }, 0.5);
    }
    if (rightShadeRef.current) {
      tl.to(rightShadeRef.current, { opacity: 0.56, duration: 1.5, ease: 'power2.in' }, 0.5);
    }

    tl.to(overlay, { opacity: 0, duration: 0.28, ease: 'power1.out' }, 2.08);
  }, [finishOpening, isOpening, isVisible, prefersReducedMotion]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    },
    [handleOpen],
  );

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden select-none focus:outline-none"
      style={{
        perspective: 'clamp(1080px, 128vw, 2200px)',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* ── Envelope Interior Backing (fades away as doors open to reveal live HeroSection!) ── */}
      <div
        ref={backGroundRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-[opacity]"
        style={{
          background:
            'linear-gradient(180deg, #FBF4E4 0%, #FBF4E4 36%, #3D171A 36%, #2F1013 78%, #43191D 100%)',
        }}
      />

      {/* Intricate scalloped cream-gold eyelet lace peeking across the top curved arch opening */}
      <div ref={laceWrapRef} className="pointer-events-none absolute inset-x-0 top-0 z-[2] will-change-[transform,opacity]">
        <TopEyeletLaceTrim />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* LEFT SCULPTURAL CURVED PETAL DOOR — pinned at x=0, swings outward (-Y)   */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={leftDoorRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '0% 50%',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(7px 2px 14px rgba(18,4,6,0.48))',
        }}
      >
        {/* Front Face: exact sweeping curved petal shape matching reference image */}
        <div
          className="absolute inset-0 overflow-hidden bg-[#572A2C]"
          style={{
            borderTopRightRadius: '72% 25%',
            borderBottomRightRadius: '72% 21%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/petal-left.avif" />
            <img
              src="/images/gatefold/petal-left.webp"
              alt=""
              width={384}
              height={1349}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-cover object-left md:w-auto md:max-w-full md:object-contain"
              style={{
                maskImage: 'linear-gradient(90deg, #000 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(90deg, #000 78%, transparent 100%)',
              }}
            />
          </picture>

          {/* Soft directional velvet candlelight sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 100% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(90deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

          {/* Delicate ivory baby's breath sprig tucked behind the RO wax seal (left half swings with door) */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[46.5%] right-0 z-[5] block w-[clamp(108px,26vw,172px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.42)]"
          >
            <source type="image/avif" srcSet="/images/gatefold/babys-breath-left.avif" />
            <img
              src="/images/gatefold/babys-breath-left.webp"
              alt=""
              width={193}
              height={460}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* Dynamic rotation lighting shade overlay */}
          <div
            ref={leftShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-l from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        {/* Inner Back Face (deep royal burgundy silk liner revealed past 90deg real-world swing) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            borderTopLeftRadius: '72% 25%',
            borderBottomLeftRadius: '72% 21%',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(90deg, #4A1B20 0%, #341216 42%, #230A0D 100%)',
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* RIGHT SCULPTURAL CURVED PETAL DOOR — pinned at x=100%, swings out (+Y)   */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={rightDoorRef}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '100% 50%',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(-7px 2px 14px rgba(18,4,6,0.48))',
        }}
      >
        {/* Front Face: exact sweeping curved petal shape matching reference image */}
        <div
          className="absolute inset-0 overflow-hidden bg-[#572A2C]"
          style={{
            borderTopLeftRadius: '72% 25%',
            borderBottomLeftRadius: '72% 21%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <picture className="flex h-full w-full justify-end">
            <source type="image/avif" srcSet="/images/gatefold/petal-right.avif" />
            <img
              src="/images/gatefold/petal-right.webp"
              alt=""
              width={384}
              height={1349}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-cover object-right md:w-auto md:max-w-full md:object-contain"
              style={{
                maskImage: 'linear-gradient(270deg, #000 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(270deg, #000 78%, transparent 100%)',
              }}
            />
          </picture>

          {/* Soft directional velvet candlelight sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 0% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(270deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

          {/* Delicate ivory baby's breath sprig tucked behind the RO wax seal (right half swings with door) */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[46.5%] left-0 z-[5] block w-[clamp(108px,26vw,172px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.42)]"
          >
            <source type="image/avif" srcSet="/images/gatefold/babys-breath-right.avif" />
            <img
              src="/images/gatefold/babys-breath-right.webp"
              alt=""
              width={200}
              height={460}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* Dynamic rotation lighting shade overlay */}
          <div
            ref={rightShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-r from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        {/* Inner Back Face (deep royal burgundy silk liner revealed past 90deg real-world swing) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            borderTopRightRadius: '72% 25%',
            borderBottomRightRadius: '72% 21%',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(270deg, #4A1B20 0%, #341216 42%, #230A0D 100%)',
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* IVORY-CREAM SCULPTED RO WAX SEAL (NO bow tie, NO rope — tap anywhere!)   */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none fixed inset-x-0 top-[54%] z-30 flex -translate-y-1/2 items-center justify-center">
        <span
          ref={sealGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-[148px] w-[148px] rounded-full opacity-0 will-change-[transform,opacity]"
          style={{
            background:
              'radial-gradient(circle, rgba(252,212,151,0.58) 0%, rgba(252,212,151,0.16) 46%, transparent 72%)',
          }}
        />
        <button
          ref={sealBtnRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          aria-label="Tap anywhere or tap RO wax seal to open wedding invitation"
          className="pointer-events-auto relative flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 will-change-[transform,opacity] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FCD497]"
          style={{ width: 'clamp(108px, 27vw, 136px)', height: 'clamp(108px, 27vw, 136px)' }}
        >
          <picture className="block h-full w-full drop-shadow-[0_10px_22px_rgba(20,5,7,0.55)]">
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

      {/* Subtle champagne-gold pulsing tap hint tucked cleanly in solid velvet just below the RO wax seal */}
      <div className="pointer-events-none fixed inset-x-0 top-[64.5%] z-30 flex justify-center">
        <p
          ref={hintRef}
          className="animate-pulse whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.22em] text-[#FCD497] uppercase drop-shadow-[0_2px_6px_rgba(18,4,6,0.65)] motion-reduce:animate-none sm:text-[10.5px]"
        >
          Tap the seal to open
        </p>
      </div>
    </div>
  );
}
