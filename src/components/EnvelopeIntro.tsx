import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { RoyalRevealStage } from '@/components/RoyalRevealStage';
import type { RoyalRevealStageRefs } from '@/components/RoyalRevealStage';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
// Smooth brief hold after slower "Oviya" writing finishes, then dissolve inside to HeroSection
const REVEAL_HOLD_MS = 2200;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/reveal/connected-suite.webp',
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

// Fired once the gatefold overlay has fully dissolved so the floating "Scroll" cue can appear
const emitIntroComplete = (): void => {
  if (typeof document === 'undefined') return;
  document.dispatchEvent(new CustomEvent('ro-wedding-intro-complete'));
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
 * - 2-line "TAP THE SEAL / TO OPEN" centered cleanly inside the bottom ivory triangle; unmounts on open
 * - Real-world 3D hinged doors swing outward directly onto our connected <RoyalRevealStage />
 *   with a live hand-drawn red line heart cradling calm usual-paced "Rahul / Weds / Oviya" calligraphy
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

  // Refs for the connected fine-art RoyalRevealStage + live red line heart
  const connectedFrameRef = useRef<HTMLDivElement | null>(null);
  const redHeartWrapRef = useRef<HTMLDivElement | null>(null);
  const redHeartRef = useRef<SVGPathElement | null>(null);
  const redHeartEchoRef = useRef<SVGPathElement | null>(null);
  const redHeartTintRef = useRef<SVGEllipseElement | null>(null);
  const paperLightRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const groomRef = useRef<HTMLSpanElement | null>(null);
  const wedsRuleLeftRef = useRef<SVGPathElement | null>(null);
  const wedsRuleRightRef = useRef<SVGPathElement | null>(null);
  const wedsRef = useRef<HTMLSpanElement | null>(null);
  const brideRef = useRef<HTMLSpanElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

  const stageRefs = useMemo<RoyalRevealStageRefs>(
    () => ({
      connectedFrameRef,
      redHeartWrapRef,
      redHeartRef,
      redHeartEchoRef,
      redHeartTintRef,
      paperLightRef,
      eyebrowRef,
      groomRef,
      wedsRuleLeftRef,
      wedsRuleRightRef,
      wedsRef,
      brideRef,
      metaRef,
    }),
    [],
  );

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
    emitIntroComplete();
    onComplete?.();
  }, [clearTimers, onComplete, start]);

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

    tl.to(overlayRef.current, { opacity: 0, duration: 0.9, ease: 'power2.inOut' }, 0);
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

    // Prepare stroke-draw lengths for the red line heart + delicate echo + Weds ink scrolls
    const strokeEls: (SVGGeometryElement | null)[] = [
      redHeartRef.current,
      redHeartEchoRef.current,
      wedsRuleLeftRef.current,
      wedsRuleRightRef.current,
    ];
    strokeEls.forEach((el) => {
      if (!el) return;
      const len = el.getTotalLength();
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('sheet');
        holdTimerRef.current = window.setTimeout(() => {
          transitionToHeroPage();
        }, REVEAL_HOLD_MS);
      },
    });
    openTlRef.current = tl;

    // ── Beat 1 (0.00–0.65s): Wax seal smoothly dissolves away (hint unmounts cleanly on stage change) ──
    if (sealGlowRef.current) {
      tl.fromTo(
        sealGlowRef.current,
        { opacity: 0, scale: 0.78 },
        { opacity: 0.65, scale: 1.28, duration: 0.26, ease: 'power2.out' },
        0.02,
      ).to(sealGlowRef.current, { opacity: 0, scale: 1.5, duration: 0.34, ease: 'power2.in' }, 0.28);
    }
    gsap.set(sealBtn, { pointerEvents: 'none' });
    tl.to(sealBtn, { scale: 0.95, duration: 0.12, ease: 'power2.out' }, 0).to(
      sealBtn,
      { opacity: 0, scale: 1.04, y: -8, duration: 0.52, ease: 'power2.inOut' },
      0.12,
    );
    if (sealWrapRef.current) {
      tl.set(sealWrapRef.current, { visibility: 'hidden' }, 0.65);
    }

    // ── Beat 2 (0.35–1.95s): Real-world 3D hinged petal doors swing outward ──
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -12, duration: 0.45, ease: 'power2.out' }, 0.34);
    }
    if (revealSheetRef.current) {
      tl.fromTo(
        revealSheetRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.75, ease: 'power2.out' },
        0.35,
      );
    }
    tl.to(leftDoor, { rotateY: -112, duration: 1.6, ease: 'power2.inOut' }, 0.35).to(
      rightDoor,
      { rotateY: 112, duration: 1.6, ease: 'power2.inOut' },
      0.35,
    );
    if (leftShadeRef.current) {
      tl.to(leftShadeRef.current, { opacity: 0.52, duration: 1.3, ease: 'power2.in' }, 0.4);
    }
    if (rightShadeRef.current) {
      tl.to(rightShadeRef.current, { opacity: 0.52, duration: 1.3, ease: 'power2.in' }, 0.4);
    }

    // ── Beat 3 (0.70–3.25s): Connected frame is already visible behind doors (no top-to-bottom slide!); draw live red heart ──
    if (redHeartRef.current) {
      tl.to(redHeartRef.current, { strokeDashoffset: 0, duration: 2.25, ease: 'power1.inOut' }, 0.72);
    }
    if (redHeartEchoRef.current) {
      tl.to(
        redHeartEchoRef.current,
        { strokeDashoffset: 0, duration: 1.95, ease: 'power1.inOut' },
        1.0,
      );
    }
    if (redHeartTintRef.current) {
      tl.to(redHeartTintRef.current, { opacity: 1, duration: 1.35, ease: 'power1.out' }, 1.9);
    }

    // Lazy diagonal afternoon light drifting gently across the cotton paper
    if (paperLightRef.current) {
      tl.fromTo(
        paperLightRef.current,
        { xPercent: -120, opacity: 0 },
        { xPercent: 180, opacity: 0.42, duration: 3.9, ease: 'sine.inOut' },
        1.1,
      ).to(paperLightRef.current, { opacity: 0, duration: 0.7, ease: 'power1.out' }, 4.3);
    }

    // ── Beat 4 (0.95–5.95s): Calm calligraphy writing — "Oviya" lingers slightly slower before transitioning inside ──
    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 7 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        0.92,
      );
    }
    if (groomRef.current) {
      tl.to(
        groomRef.current,
        {
          clipPath: 'inset(-18% -6% -24% -6%)',
          opacity: 1,
          duration: 1.5,
          ease: 'power1.inOut',
        },
        1.12,
      );
    }
    if (wedsRuleLeftRef.current) {
      tl.to(wedsRuleLeftRef.current, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }, 2.4);
    }
    if (wedsRuleRightRef.current) {
      tl.to(wedsRuleRightRef.current, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }, 2.4);
    }
    if (wedsRef.current) {
      tl.to(
        wedsRef.current,
        {
          clipPath: 'inset(-18% -6% -24% -6%)',
          opacity: 1,
          duration: 0.9,
          ease: 'power1.inOut',
        },
        2.55,
      );
    }
    if (brideRef.current) {
      // Slightly brisker graceful stroke for "Oviya" (1.75s instead of 2.25s)
      tl.to(
        brideRef.current,
        {
          clipPath: 'inset(-18% -6% -24% -6%)',
          opacity: 1,
          duration: 1.75,
          ease: 'power1.inOut',
        },
        3.45,
      );
    }

    // Warm personal invitation message settles softly below the red heart tip as Oviya completes
    if (metaRef.current) {
      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' },
        4.75,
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

      {/* ── Connected Watercolor-Pencil Wedding Frame + Red Line Heart Reveal Stage ── */}
      <div
        ref={revealSheetRef}
        className="pointer-events-none fixed inset-0 z-[4] overflow-hidden opacity-0 will-change-[opacity]"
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

      {/* Highlighted royal-burgundy "TAP THE SEAL / TO OPEN" pill button, centered in the bottom ivory triangle; unmounts cleanly on open */}
      {stage === 'closed' && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(2.2%,calc(env(safe-area-inset-bottom)+0.75rem))] z-30 flex justify-center px-4 sm:bottom-[max(3%,calc(env(safe-area-inset-bottom)+1rem))]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            aria-label="Tap the seal to open the wedding invitation"
            className="pointer-events-auto relative flex cursor-pointer flex-col items-center rounded-full border border-[#D8AE66]/85 bg-[#4A121D]/95 px-6 py-2.5 text-[#F8E9CC] shadow-[0_8px_22px_rgba(52,12,20,0.38)] transition-colors duration-300 hover:border-[#F0CE8C] hover:bg-[#5A1723] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3BE78] sm:px-7 sm:py-3"
          >
            {/* Soft breathing champagne-gold halo drawing the eye to the tap hint */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse rounded-full border border-[#E3BE78]/70 motion-reduce:animate-none"
            />
            <span className="font-sans text-[11px] leading-[1.35] font-semibold tracking-[0.2em] text-[#F8E9CC] uppercase sm:text-[12.5px] sm:tracking-[0.22em]">
              Tap the seal
            </span>
            <span className="font-sans text-[11px] leading-[1.35] font-semibold tracking-[0.2em] text-[#F3D6A2] uppercase sm:text-[12.5px] sm:tracking-[0.22em]">
              to open
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
