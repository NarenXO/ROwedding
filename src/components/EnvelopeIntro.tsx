import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TempleRevealDecor } from '@/components/TempleRevealDecor';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const REVEAL_HOLD_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/art/mandapam.webp',
  '/images/art/gopuram.webp',
  '/images/art/leaves.webp',
  '/images/art/lamp-kolam.webp',
  '/images/art/palms.webp',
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

type IntroStage = 'closed' | 'opening' | 'sheet' | 'exiting';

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
 * - Exact sweeping parabolic petal door silhouette with top scalloped eyelet lace V-arch & bottom deep velvet pocket
 * - Exact #572A2C woven cotton paper texture with bespoke NON-REPEATING organic gold-foil botanical vines
 * - NO bow tie, NO rope — only the sculpted ivory RO wax seal stamp with delicate baby's breath behind it
 * - Tap ANYWHERE on screen to open
 * - Real-world 3D hinged doors swing outward directly onto the EXISTING full-screen <TempleRevealDecor />
 *   ivory sheet with handwritten "Rahul / Weds / Oviya" calligraphy (NO timer bar, NO "Tap to continue")
 * - Silently holds for 5 full seconds, then dissolves cleanly straight into the live 1st page (HeroSection)
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();
  const { couple, opening } = SITE_CONTENT;

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [stage, setStage] = useState<IntroStage>('closed');

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const revealSheetRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const laceWrapRef = useRef<HTMLDivElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  // Existing TempleRevealDecor sheet calligraphy refs
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const groomRef = useRef<HTMLSpanElement | null>(null);
  const wedsWrapRef = useRef<HTMLDivElement | null>(null);
  const wedsRef = useRef<HTMLSpanElement | null>(null);
  const brideRef = useRef<HTMLSpanElement | null>(null);
  const footerMetaRef = useRef<HTMLDivElement | null>(null);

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

    // Wake up the live 1st page (HeroSection) directly beneath before dissolving
    emitHeroReveal();

    if (prefersReducedMotion || !overlayRef.current) {
      finishAll();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishAll,
    });
    exitTlRef.current = tl;

    tl.to(overlayRef.current, { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 0);
  }, [clearTimers, finishAll, isVisible, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (!isVisible) return;

    if (stageRef.current === 'sheet') {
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
        setStage('sheet');
        // Silently hold the existing TempleRevealDecor sheet for 5 full seconds, then dissolve to HeroSection
        holdTimerRef.current = window.setTimeout(() => {
          transitionToHeroPage();
        }, REVEAL_HOLD_MS);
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

    // ── Beat 2 (0.45–2.25s): Real-world 3D hinged petal doors swing outward onto <TempleRevealDecor /> ──
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -16, duration: 0.55, ease: 'power2.out' }, 0.42);
    }
    if (revealSheetRef.current) {
      tl.fromTo(
        revealSheetRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.25, ease: 'power2.out' },
        0.45,
      );
    }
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

    // ── Beat 3 (1.15–3.15s): Original .calligraphy-write sweep for "Rahul / Weds / Oviya" ──
    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        1.1,
      );
    }
    if (groomRef.current) {
      tl.to(
        groomRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 1.05, ease: 'power2.inOut' },
        1.25,
      );
    }
    if (wedsWrapRef.current) {
      tl.fromTo(wedsWrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.8);
    }
    if (wedsRef.current) {
      tl.to(
        wedsRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.75, ease: 'power2.inOut' },
        1.85,
      );
    }
    if (brideRef.current) {
      tl.to(
        brideRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 1.05, ease: 'power2.inOut' },
        2.15,
      );
    }
    if (footerMetaRef.current) {
      tl.fromTo(
        footerMetaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        2.55,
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
      {/* ── Base Envelope Interior Backing (top ivory lace liner + bottom deep burgundy pocket) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, #FBF4E4 0%, #FBF4E4 36%, #3D171A 36%, #2F1013 78%, #43191D 100%)',
        }}
      />

      {/* ── Existing <TempleRevealDecor /> Full-Screen Ivory Heritage Sheet (NO timer, NO "Tap to continue") ── */}
      <div
        ref={revealSheetRef}
        className="pointer-events-none fixed inset-0 z-[4] flex flex-col items-center justify-center bg-[#FBF4E4] opacity-0 will-change-[transform,opacity]"
      >
        <TempleRevealDecor />

        {/* Twin subtle banana palms flanking the mandapam exactly matching the saved reveal sheet */}
        <img
          src="/images/art/palms.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute bottom-[16%] left-[21%] hidden w-[13vw] max-w-[165px] object-contain opacity-[0.22] md:block"
        />
        <img
          src="/images/art/palms.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute right-[21%] bottom-[16%] hidden w-[13vw] max-w-[165px] -scale-x-100 object-contain opacity-[0.22] md:block"
        />

        {/* Handwritten "Rahul / Weds / Oviya" calligraphy centered cleanly inside the heritage lotus halo */}
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <p
            ref={eyebrowRef}
            className="mb-2 font-sans text-[10px] font-semibold tracking-[0.28em] text-[#5B2720] uppercase opacity-0 sm:mb-3 sm:text-[11px]"
          >
            With the blessings of our families
          </p>

          <span
            ref={groomRef}
            className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16vw,7.4rem)] leading-[0.9] text-[#4A121D] opacity-0"
          >
            {couple.groomShort}
          </span>

          <div
            ref={wedsWrapRef}
            className="my-1.5 flex items-center justify-center gap-3 opacity-0 sm:my-2 sm:gap-5"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-[#9A7137]/65 sm:w-14"
            />
            <span
              ref={wedsRef}
              className="calligraphy-write block px-2 font-script text-[clamp(2rem,5.8vw,2.9rem)] leading-[1.1] text-[#9A7137] opacity-0"
            >
              Weds
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-[#9A7137]/65 sm:w-14"
            />
          </div>

          <span
            ref={brideRef}
            className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16vw,7.4rem)] leading-[0.92] text-[#4A121D] opacity-0"
          >
            {couple.brideShort}
          </span>

          <div ref={footerMetaRef} className="mt-5 flex flex-col items-center gap-1 opacity-0 sm:mt-6">
            <p className="font-sans text-[11px] font-semibold tracking-[0.26em] text-[#4A121D] uppercase sm:text-xs">
              18 February 2027
            </p>
            <p className="font-display text-[0.95rem] italic tracking-[0.03em] text-[#6E563B] sm:text-[1.1rem]">
              {opening.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Intricate scalloped cream-gold eyelet lace peeking across the top curved arch opening */}
      <div
        ref={laceWrapRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-[6] will-change-[transform,opacity]"
      >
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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 100% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(90deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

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

          <div
            ref={leftShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-l from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 0% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(270deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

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

          <div
            ref={rightShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-r from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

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
