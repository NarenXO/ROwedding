import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RoyalRevealStage } from '@/components/RoyalRevealStage';
import type { RoyalRevealStageRefs } from '@/components/RoyalRevealStage';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
// Balanced sweet spot between too-short (1.8s) and too-long (5.0s) after calligraphy finishes
const REVEAL_HOLD_MS = 3800;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/art/leaves.webp',
  '/images/art/lamp-kolam.webp',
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
 * - Warm ivory (#FBF4E4 -> #F3E8D1) visible inside BOTH top lace V-arch AND bottom curved triangle
 * - Exact #572A2C woven cotton paper texture with bespoke NON-REPEATING organic gold-foil botanical vines
 * - Smoothly dissolving sculpted ivory RO wax seal stamp (no bow tie, no rope)
 * - "TAP THE SEAL TO OPEN" anchored at the very bottom ivory triangle — tap ANYWHERE to open
 * - Real-world 3D hinged doors swing outward directly onto the brand-new richly animated <RoyalRevealStage />
 * - Balanced 3.8s hold after calligraphy finishes (or tap to skip ahead), then smooth fade into live HeroSection
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [stage, setStage] = useState<IntroStage>('closed');

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const revealSheetRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const laceWrapRef = useRef<HTMLDivElement | null>(null);
  const sealWrapRef = useRef<HTMLDivElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  // Refs for the brand-new richly animated RoyalRevealStage
  const sunburstRef = useRef<SVGSVGElement | null>(null);
  const lotusRingRef = useRef<SVGSVGElement | null>(null);
  const innerHaloRef = useRef<SVGSVGElement | null>(null);
  const archFrameRef = useRef<SVGPathElement | null>(null);
  const archInnerRef = useRef<SVGPathElement | null>(null);
  const sunSweepRef = useRef<HTMLDivElement | null>(null);
  const cornerRefs = useRef<(SVGSVGElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const groomRef = useRef<HTMLSpanElement | null>(null);
  const wedsWrapRef = useRef<HTMLDivElement | null>(null);
  const wedsRef = useRef<HTMLSpanElement | null>(null);
  const brideRef = useRef<HTMLSpanElement | null>(null);
  const footerMetaRef = useRef<HTMLDivElement | null>(null);
  const bottomCrestRef = useRef<HTMLDivElement | null>(null);

  const stageRefs = useMemo<RoyalRevealStageRefs>(
    () => ({
      sunburstRef,
      lotusRingRef,
      innerHaloRef,
      archFrameRef,
      archInnerRef,
      sunSweepRef,
      cornerRefs,
      eyebrowRef,
      groomRef,
      wedsWrapRef,
      wedsRef,
      brideRef,
      footerMetaRef,
      bottomCrestRef,
    }),
    [],
  );

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const ambientTweensRef = useRef<gsap.core.Tween[]>([]);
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

  const killAmbientTweens = useCallback(() => {
    ambientTweensRef.current.forEach((tw) => tw.kill());
    ambientTweensRef.current = [];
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
      killAmbientTweens();
      clearTimers();
    };
  }, [clearTimers, killAmbientTweens]);

  const finishAll = useCallback(() => {
    clearTimers();
    killAmbientTweens();
    markOpenedInSession();
    emitHeroReveal();
    start();
    setIsVisible(false);
    setStage('closed');
    onComplete?.();
  }, [clearTimers, killAmbientTweens, onComplete, start]);

  const transitionToHeroPage = useCallback(() => {
    if (stageRef.current === 'exiting' || !isVisible) return;
    clearTimers();
    setStage('exiting');

    emitHeroReveal();

    if (prefersReducedMotion || !overlayRef.current) {
      finishAll();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishAll,
    });
    exitTlRef.current = tl;

    tl.to(overlayRef.current, { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 0);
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

    // Prepare self-drawing gold-foil arch path lengths
    if (archFrameRef.current) {
      const len = archFrameRef.current.getTotalLength();
      gsap.set(archFrameRef.current, { strokeDasharray: len, strokeDashoffset: len });
    }
    if (archInnerRef.current) {
      const len = archInnerRef.current.getTotalLength();
      gsap.set(archInnerRef.current, { strokeDasharray: len, strokeDashoffset: len });
    }

    // Start continuous counter-rotating sunburst & sacred lotus mandala right away
    ambientTweensRef.current = [];
    if (sunburstRef.current) {
      ambientTweensRef.current.push(
        gsap.to(sunburstRef.current, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        }),
      );
    }
    if (lotusRingRef.current) {
      ambientTweensRef.current.push(
        gsap.to(lotusRingRef.current, {
          rotation: -360,
          duration: 40,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        }),
      );
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('sheet');
        // Balanced 3.8s hold after writing completes so every living animation shines
        holdTimerRef.current = window.setTimeout(() => {
          transitionToHeroPage();
        }, REVEAL_HOLD_MS);
      },
    });
    openTlRef.current = tl;

    // ── Beat 1 (0.00–0.68s): Hint fades; sculpted ivory RO wax seal smoothly dissolves away ──
    if (hintRef.current) {
      tl.to(hintRef.current, { opacity: 0, y: 8, duration: 0.24, ease: 'power2.out' }, 0);
    }
    if (sealGlowRef.current) {
      tl.fromTo(
        sealGlowRef.current,
        { opacity: 0, scale: 0.76 },
        { opacity: 0.72, scale: 1.32, duration: 0.28, ease: 'power2.out' },
        0.02,
      ).to(sealGlowRef.current, { opacity: 0, scale: 1.56, duration: 0.36, ease: 'power2.in' }, 0.3);
    }
    gsap.set(sealBtn, { pointerEvents: 'none' });
    tl.to(sealBtn, { scale: 0.94, duration: 0.12, ease: 'power2.out' }, 0).to(
      sealBtn,
      { opacity: 0, scale: 1.05, y: -10, duration: 0.56, ease: 'power2.inOut' },
      0.12,
    );
    if (sealWrapRef.current) {
      tl.to(sealWrapRef.current, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 0.52);
    }

    // ── Beat 2 (0.40–2.05s): Real-world 3D hinged petal doors swing outward onto RoyalRevealStage ──
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -14, duration: 0.5, ease: 'power2.out' }, 0.38);
    }
    if (revealSheetRef.current) {
      tl.fromTo(
        revealSheetRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out' },
        0.4,
      );
    }
    tl.to(
      leftDoor,
      {
        rotateY: -112,
        duration: 1.65,
        ease: 'power2.inOut',
      },
      0.4,
    ).to(
      rightDoor,
      {
        rotateY: 112,
        duration: 1.65,
        ease: 'power2.inOut',
      },
      0.4,
    );
    if (leftShadeRef.current) {
      tl.to(leftShadeRef.current, { opacity: 0.54, duration: 1.35, ease: 'power2.in' }, 0.44);
    }
    if (rightShadeRef.current) {
      tl.to(rightShadeRef.current, { opacity: 0.54, duration: 1.35, ease: 'power2.in' }, 0.44);
    }

    // ── Beat 3 (0.58–2.10s): Gold-foil scalloped arches draw themselves & 4 corner medallions bloom ──
    if (archFrameRef.current) {
      tl.to(archFrameRef.current, { strokeDashoffset: 0, duration: 1.45, ease: 'power2.inOut' }, 0.58);
    }
    if (archInnerRef.current) {
      tl.to(archInnerRef.current, { strokeDashoffset: 0, duration: 1.35, ease: 'power2.inOut' }, 0.72);
    }
    const validCorners = cornerRefs.current.filter((el): el is SVGSVGElement => el !== null);
    if (validCorners.length > 0) {
      tl.fromTo(
        validCorners,
        { opacity: 0, scale: 0.65 },
        { opacity: 1, scale: 1, duration: 0.75, stagger: 0.08, ease: 'back.out(1.4)' },
        0.95,
      );
    }

    // Warm sunlit golden shimmer ray sweeping diagonally across the ivory silk card
    if (sunSweepRef.current) {
      tl.fromTo(
        sunSweepRef.current,
        { xPercent: -120, opacity: 0 },
        { xPercent: 140, opacity: 0.6, duration: 1.8, ease: 'power1.inOut' },
        0.85,
      ).to(sunSweepRef.current, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 2.35);
    }

    // ── Beat 4 (0.85–2.75s): Handwritten calligraphy sweep for "Rahul / Weds / Oviya" ──
    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0.85,
      );
    }
    if (groomRef.current) {
      tl.to(
        groomRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.95, ease: 'power2.inOut' },
        0.98,
      );
    }
    if (wedsWrapRef.current) {
      tl.fromTo(wedsWrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 1.48);
    }
    if (wedsRef.current) {
      tl.to(
        wedsRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.65, ease: 'power2.inOut' },
        1.52,
      );
    }
    if (brideRef.current) {
      tl.to(
        brideRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.95, ease: 'power2.inOut' },
        1.78,
      );
    }
    if (footerMetaRef.current) {
      tl.fromTo(
        footerMetaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        2.15,
      );
    }
    if (bottomCrestRef.current) {
      tl.fromTo(
        bottomCrestRef.current,
        { opacity: 0, scale: 0.78 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
        2.3,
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
      {/* ── Warm Ivory Backing — visible in BOTH top lace V-arch AND bottom curved triangle ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FBF4E4 0%, #FBF4E4 62%, #F3E8D1 100%)',
        }}
      />

      {/* ── Brand-New Richly Animated Royal Reveal Stage ── */}
      <div
        ref={revealSheetRef}
        className="pointer-events-none fixed inset-0 z-[4] overflow-hidden opacity-0 will-change-[transform,opacity]"
      >
        <RoyalRevealStage refs={stageRefs} prefersReducedMotion={prefersReducedMotion} />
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
          filter: 'drop-shadow(7px 2px 14px rgba(18,4,6,0.44))',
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
          filter: 'drop-shadow(-7px 2px 14px rgba(18,4,6,0.44))',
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
      {/* IVORY-CREAM SCULPTED RO WAX SEAL (smooth silky dissolve, zero ghost!)    */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={sealWrapRef}
        className="pointer-events-none fixed inset-x-0 top-[54%] z-30 flex -translate-y-1/2 items-center justify-center will-change-[opacity]"
      >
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
              className="h-full w-full object-contain"
            />
          </picture>
        </button>
      </div>

      {/* Crisp royal-burgundy 2-line tap hint centered cleanly inside the very bottom ivory triangle */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[2.2%] z-30 flex justify-center sm:bottom-[3%]">
        <p
          ref={hintRef}
          className="animate-pulse text-center font-sans text-[8.5px] leading-[1.35] font-semibold tracking-[0.18em] text-[#4A121D] uppercase motion-reduce:animate-none sm:text-[9.5px]"
        >
          Tap the seal
          <br />
          to open
        </p>
      </div>
    </div>
  );
}
