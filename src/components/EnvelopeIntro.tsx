import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const LETTER_HOLD_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/gatefold/hero-letter.webp',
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

type IntroStage = 'closed' | 'opening' | 'letter' | 'exiting';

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
 * - Exact #502325 woven cotton paper colour & texture from back.png with bespoke NON-REPEATING organic gold-foil botanical vines
 * - NO bow tie, NO rope — only the sculpted ivory RO wax seal stamp with delicate baby's breath tucked behind it
 * - Tap ANYWHERE on screen to open
 * - Real-world 3D hinged outward door swing reveals the cream-ivory Hero Letter ("Rahul R / Weds / Oviya S") rising from the pocket
 * - Holds the Hero Letter for 5 full seconds (or tap to continue early), then transitions straight into the 1st page (HeroSection)
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [stage, setStage] = useState<IntroStage>('closed');

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const innerBackdropRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const laceWrapRef = useRef<HTMLDivElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  // Hero Letter reveal refs ("Rahul R / Weds / Oviya S" card rising out of the envelope pocket)
  const letterStageRef = useRef<HTMLDivElement | null>(null);
  const letterCardRef = useRef<HTMLDivElement | null>(null);
  const letterMetaRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const stageRef = useRef<IntroStage>('closed');

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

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
      exitTlRef.current?.kill();
      clearTimers();
    };
  }, [clearTimers]);

  const finishAll = useCallback(() => {
    clearTimers();
    markOpenedInSession();
    emitHeroReveal();
    start();
    setIsVisible(false);
    setStage('closed');
    onComplete?.();
  }, [clearTimers, onComplete, start]);

  const transitionToHeroPage = useCallback(() => {
    if (stageRef.current === 'exiting' || !isVisible) return;
    clearTimers();
    setStage('exiting');

    // Wake up the 1st page (HeroSection) right beneath so the dissolve lands seamlessly onto live content!
    emitHeroReveal();

    if (prefersReducedMotion || !overlayRef.current) {
      finishAll();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishAll,
    });
    exitTlRef.current = tl;

    if (letterMetaRef.current) {
      tl.to(letterMetaRef.current, { opacity: 0, y: 8, duration: 0.3, ease: 'power2.out' }, 0);
    }
    if (letterCardRef.current) {
      tl.to(
        letterCardRef.current,
        { y: -28, scale: 1.04, opacity: 0, duration: 0.72, ease: 'power2.inOut' },
        0.04,
      );
    }
    tl.to(
      overlayRef.current,
      { opacity: 0, duration: 0.78, ease: 'power2.inOut' },
      0.16,
    );
  }, [clearTimers, finishAll, isVisible, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (!isVisible) return;

    // If the Hero Letter is currently displayed, tapping lets the user skip right to the 1st page
    if (stageRef.current === 'letter') {
      transitionToHeroPage();
      return;
    }

    if (stageRef.current !== 'closed') return;
    setStage('opening');

    if (prefersReducedMotion) {
      finishAll();
      return;
    }

    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const sealBtn = sealBtnRef.current;
    const overlay = overlayRef.current;

    if (!leftDoor || !rightDoor || !sealBtn || !overlay) {
      finishAll();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('letter');
        // Animate the subtle 5-second antique-gold progress hairline
        if (progressBarRef.current) {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: LETTER_HOLD_MS / 1000, ease: 'none' },
          );
        }
        // Hold the Hero Letter for 5 full seconds, then transition smoothly to the 1st page (HeroSection)
        holdTimerRef.current = window.setTimeout(() => {
          transitionToHeroPage();
        }, LETTER_HOLD_MS);
      },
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

    // ── Beat 2 (0.45–2.25s): Real-world 3D hinged petal doors swing outward toward the viewer ──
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
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -14, duration: 0.65, ease: 'power2.out' }, 0.9);
    }

    // ── Beat 3 (0.68–2.18s): The cream-ivory Hero Letter rises gracefully out of the envelope pocket! ──
    if (letterStageRef.current) {
      tl.to(letterStageRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.6);
    }
    if (innerBackdropRef.current) {
      tl.to(innerBackdropRef.current, { opacity: 1, duration: 1.1, ease: 'power2.out' }, 0.75);
    }
    if (letterCardRef.current) {
      tl.fromTo(
        letterCardRef.current,
        { y: 120, scale: 0.78, opacity: 0.92 },
        { y: 0, scale: 1, opacity: 1, duration: 1.48, ease: 'power3.out' },
        0.72,
      );
    }
    if (letterMetaRef.current) {
      tl.fromTo(
        letterMetaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        1.85,
      );
    }
  }, [finishAll, isVisible, prefersReducedMotion, transitionToHeroPage]);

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
      {/* ── Base Layer: Top cream-ivory inner liner + deep burgundy inner velvet pocket ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, #FBF4E4 0%, #FBF4E4 36%, #3D171A 36%, #2F1013 78%, #43191D 100%)',
        }}
      />

      {/* Rich burgundy velvet stage behind the rising Hero Letter card */}
      <div
        ref={innerBackdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 will-change-[opacity]"
        style={{
          background:
            'radial-gradient(ellipse 80% 68% at 50% 48%, #5D2629 0%, #44191C 55%, #2B0D10 100%)',
        }}
      />

      {/* Intricate scalloped cream-gold eyelet lace peeking across the top curved arch opening */}
      <div ref={laceWrapRef} className="pointer-events-none absolute inset-x-0 top-0 z-[2]">
        <TopEyeletLaceTrim />
      </div>

      {/* ── Rising Hero Letter Card ("Rahul R / Weds / Oviya S") — held 5s after doors swing open ── */}
      <div
        ref={letterStageRef}
        className="pointer-events-none fixed inset-0 z-[5] flex flex-col items-center justify-center px-6 opacity-0 will-change-[opacity]"
      >
        <div
          ref={letterCardRef}
          className="relative w-full max-w-[min(82vw,372px)] overflow-hidden rounded-[8px] shadow-[0_28px_72px_rgba(14,3,5,0.62)] will-change-[transform,opacity]"
        >
          <picture className="block w-full">
            <source type="image/avif" srcSet="/images/gatefold/hero-letter.avif" />
            <img
              src="/images/gatefold/hero-letter.webp"
              alt="Rahul R Weds Oviya S"
              width={944}
              height={1644}
              decoding="sync"
              draggable={false}
              className="block max-h-[76dvh] w-full object-contain"
            />
          </picture>
        </div>

        {/* Subtle 5-second antique-gold progress hairline + tap-to-continue cue */}
        <div
          ref={letterMetaRef}
          className="mt-5 flex w-full max-w-[180px] flex-col items-center gap-2 opacity-0"
        >
          <div className="h-[1.5px] w-full overflow-hidden rounded-full bg-[#FCD497]/22">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#D4A761] via-[#FCD497] to-[#D4A761]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <p className="font-sans text-[10px] font-medium tracking-[0.26em] text-[#FCD497]/82 uppercase">
            Tap to continue
          </p>
        </div>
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
