import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const AUTO_ADVANCE_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/velvet-tile.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/gold-vine-side.webp',
  '/images/gatefold/gold-vine-horiz.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/art/gold-lotus-corner.webp',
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

/**
 * Repeatable SVG braided cotton horizontal cord strip that spans seamlessly edge-to-edge on any screen width.
 */
function HorizontalBraidedCord({ idSuffix }: { idSuffix: string }) {
  const patId = `hbraid-${idSuffix}`;
  return (
    <svg
      aria-hidden="true"
      className="block h-[22px] w-full overflow-visible"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`${patId}-cyl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DDD0B6" />
          <stop offset="28%" stopColor="#FFFDF6" />
          <stop offset="68%" stopColor="#EEE2CA" />
          <stop offset="100%" stopColor="#B89F7A" />
        </linearGradient>
        <pattern
          id={patId}
          width="14"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="14" height="9" fill={`url(#${patId}-cyl)`} />
          <path d="M0 9 L5 0 L8 0 L3 9 Z" fill="#C2AC88" fillOpacity="0.58" />
          <path d="M7 9 L12 0 L14 0 L9 9 Z" fill="#FFFDF8" fillOpacity="0.62" />
          <path d="M0 4.5 Q3.5 1 7 4.5 T14 4.5" stroke="#9F855E" strokeOpacity="0.24" strokeWidth="0.6" />
        </pattern>
      </defs>
      {/* Twin parallel braided ivory cotton cords wrapping across the full envelope width */}
      <rect x="0" y="2" width="100%" height="8.5" rx="0" fill={`url(#${patId})`} />
      <rect x="0" y="11.5" width="100%" height="8.5" rx="0" fill={`url(#${patId})`} />
      <line x1="0" y1="10.75" x2="100%" y2="10.75" stroke="#5A3923" strokeOpacity="0.34" strokeWidth="0.9" />
      <line x1="0" y1="20.4" x2="100%" y2="20.4" stroke="#24090B" strokeOpacity="0.45" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Multi-strand realistic cotton rope tassel tip with wrapped binding collar & loose fringed threads.
 */
function TasselTip({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`}>
      {/* Sculpted wrapped cotton collar */}
      <rect
        x="-7.5"
        y="-2"
        width="15"
        height="13"
        rx="3"
        fill="url(#rope-knot-grad)"
        stroke="#B59B74"
        strokeWidth="0.9"
      />
      <line x1="-7" y1="2.2" x2="7" y2="2.2" stroke="#AD9269" strokeWidth="0.85" />
      <line x1="-7" y1="5.6" x2="7" y2="5.6" stroke="#FFFDF6" strokeOpacity="0.65" strokeWidth="0.8" />
      <line x1="-7" y1="8.4" x2="7" y2="8.4" stroke="#AD9269" strokeWidth="0.85" />
      {/* Fringed fan of individual twisted cotton strands */}
      <path d="M-6 11 L-15 39 L15 39 L6 11 Z" fill="url(#rope-tassel-grad)" />
      {[-13, -10.5, -8, -5.5, -3, -0.5, 2, 4.5, 7, 9.5, 12].map((dx, idx) => (
        <path
          key={dx}
          d={`M${dx * 0.42} 11 Q${dx * 0.72} 25 ${dx} ${38 + (idx % 3 === 0 ? 2 : 0)}`}
          stroke={idx % 2 === 0 ? '#B59B73' : '#FFFDF6'}
          strokeOpacity={idx % 2 === 0 ? '0.68' : '0.72'}
          strokeWidth={idx % 2 === 0 ? '0.95' : '0.8'}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/**
 * Full-screen burgundy velvet royal gatefold envelope:
 * - Gold lotus mandala corners & repeating lotus vine borders pinned unclipped to ALL 4 screen corners/edges
 * - Clean woven #512225 burgundy cotton velvet texture (zero gopuram, zero side floral vines)
 * - Only the delicate split ivory baby's breath sprig bouquet tucked cleanly behind the bow
 * - Hyper-realistic live braided ivory cotton rope & bow untying animation (zero image crossfades)
 * - Real-world 3D hinged double-door opening (outer screen edges stay pinned, doors swing outward toward viewer)
 * - Emits 'ro-wedding-hero-reveal' so live HeroSection always animates in cleanly on first visit
 * - Displays HeroSection for 5 full seconds, then glides smoothly to #open-card (the cream letter)
 */
export interface EnvelopeIntroProps {
  onComplete?: () => void;
}

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isAnimating, setIsAnimating] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const revealShadowRef = useRef<HTMLDivElement | null>(null);
  const seamLineRef = useRef<HTMLDivElement | null>(null);

  // Full-width horizontal braided cords (attached cleanly to left/right sides)
  const leftCordBarRef = useRef<HTMLDivElement | null>(null);
  const rightCordBarRef = useRef<HTMLDivElement | null>(null);

  // Center live braided bow SVG animation refs
  const bowWrapRef = useRef<SVGSVGElement | null>(null);
  const bowShadowRef = useRef<SVGGElement | null>(null);
  const leftLoopPathRef = useRef<SVGPathElement | null>(null);
  const leftLoopTexRef = useRef<SVGPathElement | null>(null);
  const leftLoopGroupRef = useRef<SVGGElement | null>(null);
  const rightLoopPathRef = useRef<SVGPathElement | null>(null);
  const rightLoopTexRef = useRef<SVGPathElement | null>(null);
  const rightLoopGroupRef = useRef<SVGGElement | null>(null);
  const leftTailGroupRef = useRef<SVGGElement | null>(null);
  const rightTailGroupRef = useRef<SVGGElement | null>(null);
  const leftTasselRef = useRef<SVGGElement | null>(null);
  const rightTasselRef = useRef<SVGGElement | null>(null);
  const knotGroupRef = useRef<SVGGElement | null>(null);

  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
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

    // Short grace period so the tail end of the opening tap never accidentally cancels the 5-second pause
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
      timelineRef.current?.kill();
      clearAutoAdvance();
    };
  }, [clearAutoAdvance]);

  const finishOpening = useCallback(() => {
    markOpenedInSession();
    emitHeroReveal();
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
    const sealBtn = sealBtnRef.current;
    const overlay = overlayRef.current;

    if (!leftDoor || !rightDoor || !sealBtn || !overlay) {
      finishOpening();
      return;
    }

    // Measure exact stroke lengths for physically accurate loop unraveling through the knot
    const leftLen = leftLoopPathRef.current?.getTotalLength() ?? 240;
    const rightLen = rightLoopPathRef.current?.getTotalLength() ?? 240;

    if (leftLoopPathRef.current && leftLoopTexRef.current) {
      gsap.set([leftLoopPathRef.current, leftLoopTexRef.current], {
        strokeDasharray: leftLen,
        strokeDashoffset: 0,
      });
    }
    if (rightLoopPathRef.current && rightLoopTexRef.current) {
      gsap.set([rightLoopPathRef.current, rightLoopTexRef.current], {
        strokeDasharray: rightLen,
        strokeDashoffset: 0,
      });
    }

    const tl = gsap.timeline({
      onComplete: finishOpening,
    });
    timelineRef.current = tl;

    // ── Beat 1 (0.00–0.80s): Hint fades; RO wax seal presses down softly, pops free & lifts away ──
    if (hintRef.current) {
      tl.to(hintRef.current, { opacity: 0, y: 8, duration: 0.28, ease: 'power2.out' }, 0);
    }
    if (sealGlowRef.current) {
      tl.fromTo(
        sealGlowRef.current,
        { opacity: 0, scale: 0.72 },
        { opacity: 0.75, scale: 1.28, duration: 0.34, ease: 'power2.out' },
        0.04,
      ).to(sealGlowRef.current, { opacity: 0, scale: 1.5, duration: 0.45, ease: 'power2.in' }, 0.34);
    }
    tl.to(sealBtn, { scale: 0.92, duration: 0.14, ease: 'power2.out' }, 0)
      .to(sealBtn, { scale: 1.07, y: -12, rotation: -3, duration: 0.28, ease: 'power2.out' }, 0.14)
      .to(sealBtn, { opacity: 0, scale: 1.15, y: -26, duration: 0.42, ease: 'power2.in' }, 0.38);

    // ── Beat 2 (0.76–1.18s): Natural tension tug on both tassel tails; center knot cinches tightly ──
    if (leftTailGroupRef.current) {
      tl.to(
        leftTailGroupRef.current,
        { rotation: 7, x: -5, y: 6, transformOrigin: 'top right', duration: 0.36, ease: 'power2.inOut' },
        0.78,
      );
    }
    if (rightTailGroupRef.current) {
      tl.to(
        rightTailGroupRef.current,
        { rotation: -7, x: 5, y: 6, transformOrigin: 'top left', duration: 0.36, ease: 'power2.inOut' },
        0.78,
      );
    }
    if (knotGroupRef.current) {
      tl.to(
        knotGroupRef.current,
        { scaleX: 0.91, scaleY: 1.08, transformOrigin: 'center center', duration: 0.32, ease: 'power2.inOut' },
        0.8,
      );
    }
    // Slight lifting cast shadow directly beneath bow as tension shifts
    if (bowShadowRef.current) {
      tl.to(bowShadowRef.current, { y: 4, opacity: 0.56, duration: 0.35, ease: 'power2.out' }, 0.85);
    }

    // ── Beat 3 (1.12–2.08s): TRUE LIVE UNTYING — both braided loops physically feed back through the knot ──
    if (leftLoopPathRef.current && leftLoopTexRef.current) {
      tl.to(
        [leftLoopPathRef.current, leftLoopTexRef.current],
        {
          strokeDashoffset: leftLen,
          duration: 0.94,
          ease: 'power2.inOut',
        },
        1.12,
      );
    }
    if (rightLoopPathRef.current && rightLoopTexRef.current) {
      tl.to(
        [rightLoopPathRef.current, rightLoopTexRef.current],
        {
          strokeDashoffset: rightLen,
          duration: 0.94,
          ease: 'power2.inOut',
        },
        1.12,
      );
    }
    if (leftLoopGroupRef.current) {
      tl.to(
        leftLoopGroupRef.current,
        {
          scaleX: 0.58,
          scaleY: 0.5,
          x: 16,
          y: 6,
          rotation: -14,
          opacity: 0,
          transformOrigin: '100% 60%',
          duration: 0.96,
          ease: 'power2.in',
        },
        1.12,
      );
    }
    if (rightLoopGroupRef.current) {
      tl.to(
        rightLoopGroupRef.current,
        {
          scaleX: 0.58,
          scaleY: 0.5,
          x: -16,
          y: 6,
          rotation: 14,
          opacity: 0,
          transformOrigin: '0% 60%',
          duration: 0.96,
          ease: 'power2.in',
        },
        1.12,
      );
    }
    // Tails physically elongate downward & sway outward under gravity as loops release
    if (leftTailGroupRef.current) {
      tl.to(
        leftTailGroupRef.current,
        { rotation: -22, x: -16, y: 28, duration: 0.88, ease: 'power2.out' },
        1.14,
      );
    }
    if (rightTailGroupRef.current) {
      tl.to(
        rightTailGroupRef.current,
        { rotation: 22, x: 16, y: 28, duration: 0.88, ease: 'power2.out' },
        1.14,
      );
    }
    // Pendulum trailing lag on individual tasseled tips!
    if (leftTasselRef.current) {
      tl.to(
        leftTasselRef.current,
        { rotation: -18, transformOrigin: 'top center', duration: 0.55, ease: 'sine.out' },
        1.16,
      ).to(
        leftTasselRef.current,
        { rotation: 10, duration: 0.45, ease: 'sine.inOut' },
        1.71,
      );
    }
    if (rightTasselRef.current) {
      tl.to(
        rightTasselRef.current,
        { rotation: 18, transformOrigin: 'top center', duration: 0.55, ease: 'sine.out' },
        1.16,
      ).to(
        rightTasselRef.current,
        { rotation: -10, duration: 0.45, ease: 'sine.inOut' },
        1.71,
      );
    }

    // ── Beat 4 (1.72–2.26s): Center knot loosens, turns slightly & unwraps slackly ──
    if (knotGroupRef.current) {
      tl.to(
        knotGroupRef.current,
        {
          scaleX: 1.28,
          scaleY: 0.62,
          rotation: 12,
          y: 6,
          opacity: 0,
          transformOrigin: 'center center',
          duration: 0.54,
          ease: 'power2.inOut',
        },
        1.72,
      );
    }
    if (bowShadowRef.current) {
      tl.to(bowShadowRef.current, { opacity: 0, y: 12, duration: 0.58, ease: 'power2.in' }, 1.82);
    }

    // ── Beat 5 (2.02–2.82s): Loose ivory braided cord halves slacken slightly & glide smoothly off edges ──
    if (leftCordBarRef.current) {
      tl.to(leftCordBarRef.current, { y: 10, duration: 0.28, ease: 'sine.out' }, 1.98).to(
        leftCordBarRef.current,
        { xPercent: -115, y: 16, opacity: 0, duration: 0.72, ease: 'power2.in' },
        2.12,
      );
    }
    if (rightCordBarRef.current) {
      tl.to(rightCordBarRef.current, { y: 10, duration: 0.28, ease: 'sine.out' }, 1.98).to(
        rightCordBarRef.current,
        { xPercent: 115, y: 16, opacity: 0, duration: 0.72, ease: 'power2.in' },
        2.12,
      );
    }
    if (leftTailGroupRef.current) {
      tl.to(
        leftTailGroupRef.current,
        { x: -190, y: 52, rotation: -32, opacity: 0, duration: 0.72, ease: 'power2.in' },
        2.06,
      );
    }
    if (rightTailGroupRef.current) {
      tl.to(
        rightTailGroupRef.current,
        { x: 190, y: 52, rotation: 32, opacity: 0, duration: 0.72, ease: 'power2.in' },
        2.06,
      );
    }
    if (bowWrapRef.current) {
      tl.to(bowWrapRef.current, { opacity: 0, duration: 0.24 }, 2.58);
    }
    if (seamLineRef.current) {
      tl.to(seamLineRef.current, { opacity: 0, duration: 0.28 }, 2.62);
    }

    // ── Beat 6 (2.60–4.75s): Wake up live HeroSection & SWING BOTH 3D DOORS OPEN ON REAL OUTER HINGES ──
    tl.call(emitHeroReveal, [], 2.62);

    if (revealShadowRef.current) {
      tl.fromTo(
        revealShadowRef.current,
        { opacity: 0.55 },
        { opacity: 0, duration: 1.55, ease: 'power2.out' },
        2.7,
      );
    }

    // Real-world outward hinge swing: outer screen edges stay pinned, center edges swing forward (+z) toward viewer!
    tl.to(
      leftDoor,
      {
        rotateY: -110,
        duration: 2.05,
        ease: 'power2.inOut',
      },
      2.65,
    ).to(
      rightDoor,
      {
        rotateY: 110,
        duration: 2.05,
        ease: 'power2.inOut',
      },
      2.65,
    );

    // Realistic dynamic light-and-shadow falloff across each swinging door leaf
    if (leftShadeRef.current) {
      tl.to(leftShadeRef.current, { opacity: 0.58, duration: 1.65, ease: 'power2.in' }, 2.68);
    }
    if (rightShadeRef.current) {
      tl.to(rightShadeRef.current, { opacity: 0.58, duration: 1.65, ease: 'power2.in' }, 2.68);
    }

    tl.to(overlay, { opacity: 0, duration: 0.28, ease: 'power1.out' }, 4.48);
  }, [finishOpening, isAnimating, isVisible, prefersReducedMotion]);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Gatefold"
      className="fixed inset-0 z-50 overflow-hidden select-none"
      style={{
        // Balanced responsive 3D perspective so doors swing naturally toward the viewer without ever clipping behind the camera
        perspective: 'clamp(1080px, 128vw, 2200px)',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* Subtle interior cast shadow fading smoothly as the real hinged doors swing wide open over HeroSection */}
      <div
        ref={revealShadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 will-change-[opacity]"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(28,8,10,0.06) 0%, rgba(28,8,10,0.52) 100%)',
        }}
      />

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* LEFT HINGED DOOR — outer edge pinned at x=0, swings outward (-Y)  */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div
        ref={leftDoorRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '0% 50%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Front Face: Royal Burgundy Cotton Velvet + Full Unclipped Gold Corner & Vine Borders */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundColor: '#512225',
            backgroundImage: 'url(/images/gatefold/velvet-tile.webp)',
            backgroundRepeat: 'repeat',
            backgroundSize: '384px 384px',
          }}
        >
          {/* Soft candlelight velvet sheen + gentle inward crease shadow meeting the seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 95% 75% at 100% 48%, rgba(124,54,57,0.34) 0%, rgba(81,34,37,0.05) 55%, rgba(26,7,9,0.38) 100%), linear-gradient(90deg, rgba(24,6,8,0.22) 0%, rgba(0,0,0,0) 76%, rgba(18,5,6,0.32) 100%)',
            }}
          />

          {/* Outer & inner crisp gold-foil hairline frame hugging the left edge, top, and bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2.5 right-0 left-2.5 z-[2] border-y border-l border-[#E6BE78]/72 sm:inset-y-4 sm:left-4"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3.5 right-0 left-3.5 z-[2] border-y border-l border-[#F9CE8A]/26 sm:inset-y-5 sm:left-5"
          />

          {/* Full Unclipped Left Vertical Lotus Vine Border (between TL and BL mandala corners) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[104px] bottom-[104px] left-2.5 z-[3] w-[22px] opacity-92 sm:top-[152px] sm:bottom-[152px] sm:left-4 sm:w-[28px] md:top-[178px] md:bottom-[178px] md:w-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-side.webp)',
              backgroundRepeat: 'repeat-y',
              backgroundPosition: 'left top',
              backgroundSize: '100% auto',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(180deg, transparent 0%, #000 11%, #000 89%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, #000 11%, #000 89%, transparent 100%)',
            }}
          />

          {/* Full Unclipped Top Horizontal Lotus Vine Border running seamlessly to center seam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-0 left-[118px] z-[3] h-[22px] opacity-92 sm:top-4 sm:left-[168px] sm:h-[28px] md:left-[196px] md:h-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-horiz.webp)',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'left top',
              backgroundSize: 'auto 100%',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
            }}
          />

          {/* Full Unclipped Bottom Horizontal Lotus Vine Border running seamlessly to center seam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-2.5 left-[118px] z-[3] h-[22px] -scale-y-100 opacity-92 sm:bottom-4 sm:left-[168px] sm:h-[28px] md:left-[196px] md:h-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-horiz.webp)',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'left top',
              backgroundSize: 'auto 100%',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 12%, #000 100%)',
            }}
          />

          {/* TOP-LEFT FULL UNCLIPPED Gold Lotus Mandala Corner */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 z-[4] block w-[124px] drop-shadow-[0_2px_6px_rgba(20,5,7,0.5)] sm:top-4 sm:left-4 sm:w-[178px] md:w-[208px]"
          >
            <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
            <img
              src="/images/art/gold-lotus-corner.webp"
              alt=""
              width={560}
              height={494}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* BOTTOM-LEFT FULL UNCLIPPED Gold Lotus Mandala Corner */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 z-[4] block w-[124px] -scale-y-100 drop-shadow-[0_2px_6px_rgba(20,5,7,0.5)] sm:bottom-4 sm:left-4 sm:w-[178px] md:w-[208px]"
          >
            <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
            <img
              src="/images/art/gold-lotus-corner.webp"
              alt=""
              width={560}
              height={494}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* Split Ivory Baby's Breath Sprig (Left Half — swings open attached to Left Door!) */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[48.5%] right-0 z-[5] block w-[clamp(112px,26vw,176px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.45)]"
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

          {/* Subtle gold-gilded thick cardstock bevel along the swinging center seam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-[6] w-px bg-gradient-to-b from-[#9E7432]/15 via-[#F9CE8A]/22 to-[#9E7432]/15"
          />

          {/* Dynamic rotation lighting shade overlay */}
          <div
            ref={leftShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-l from-[#120406] via-[#1C0609]/65 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        {/* Inner Back Face (deep royal burgundy silk liner revealed past 90deg real-world swing!) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(90deg, #4A1B20 0%, #341216 40%, #230A0D 100%)',
          }}
        >
          <span className="pointer-events-none absolute inset-y-3 right-3 left-3 border border-[#E8BF78]/32 sm:inset-y-5 sm:right-5 sm:left-5" />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* RIGHT HINGED DOOR — outer edge pinned at x=100%, swings outward (+Y) */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div
        ref={rightDoorRef}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '100% 50%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Front Face: Royal Burgundy Cotton Velvet + Full Unclipped Gold Corner & Vine Borders */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundColor: '#512225',
            backgroundImage: 'url(/images/gatefold/velvet-tile.webp)',
            backgroundRepeat: 'repeat',
            backgroundSize: '384px 384px',
          }}
        >
          {/* Soft candlelight velvet sheen + gentle inward crease shadow meeting the seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 95% 75% at 0% 48%, rgba(124,54,57,0.34) 0%, rgba(81,34,37,0.05) 55%, rgba(26,7,9,0.38) 100%), linear-gradient(270deg, rgba(24,6,8,0.22) 0%, rgba(0,0,0,0) 76%, rgba(18,5,6,0.32) 100%)',
            }}
          />

          {/* Outer & inner crisp gold-foil hairline frame hugging the right edge, top, and bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2.5 right-2.5 left-0 z-[2] border-y border-r border-[#E6BE78]/72 sm:inset-y-4 sm:right-4"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3.5 right-3.5 left-0 z-[2] border-y border-r border-[#F9CE8A]/26 sm:inset-y-5 sm:right-5"
          />

          {/* Full Unclipped Right Vertical Lotus Vine Border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[104px] right-2.5 bottom-[104px] z-[3] w-[22px] -scale-x-100 opacity-92 sm:top-[152px] sm:right-4 sm:bottom-[152px] sm:w-[28px] md:top-[178px] md:right-4 md:bottom-[178px] md:w-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-side.webp)',
              backgroundRepeat: 'repeat-y',
              backgroundPosition: 'left top',
              backgroundSize: '100% auto',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(180deg, transparent 0%, #000 11%, #000 89%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent 0%, #000 11%, #000 89%, transparent 100%)',
            }}
          />

          {/* Full Unclipped Top Horizontal Lotus Vine Border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-[118px] left-0 z-[3] h-[22px] opacity-92 sm:top-4 sm:right-[168px] sm:h-[28px] md:right-[196px] md:h-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-horiz.webp)',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'right top',
              backgroundSize: 'auto 100%',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(270deg, transparent 0%, #000 12%, #000 100%)',
              WebkitMaskImage: 'linear-gradient(270deg, transparent 0%, #000 12%, #000 100%)',
            }}
          />

          {/* Full Unclipped Bottom Horizontal Lotus Vine Border */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[118px] bottom-2.5 left-0 z-[3] h-[22px] -scale-y-100 opacity-92 sm:right-[168px] sm:bottom-4 sm:h-[28px] md:right-[196px] md:h-[32px]"
            style={{
              backgroundImage: 'url(/images/gatefold/gold-vine-horiz.webp)',
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'right top',
              backgroundSize: 'auto 100%',
              filter: 'drop-shadow(0 1px 2px rgba(24,5,7,0.55))',
              maskImage: 'linear-gradient(270deg, transparent 0%, #000 12%, #000 100%)',
              WebkitMaskImage: 'linear-gradient(270deg, transparent 0%, #000 12%, #000 100%)',
            }}
          />

          {/* TOP-RIGHT FULL UNCLIPPED Gold Lotus Mandala Corner */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 z-[4] block w-[124px] -scale-x-100 drop-shadow-[0_2px_6px_rgba(20,5,7,0.5)] sm:top-4 sm:right-4 sm:w-[178px] md:w-[208px]"
          >
            <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
            <img
              src="/images/art/gold-lotus-corner.webp"
              alt=""
              width={560}
              height={494}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* BOTTOM-RIGHT FULL UNCLIPPED Gold Lotus Mandala Corner */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 z-[4] block w-[124px] -scale-x-100 -scale-y-100 drop-shadow-[0_2px_6px_rgba(20,5,7,0.5)] sm:right-4 sm:bottom-4 sm:w-[178px] md:w-[208px]"
          >
            <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
            <img
              src="/images/art/gold-lotus-corner.webp"
              alt=""
              width={560}
              height={494}
              decoding="sync"
              draggable={false}
              className="h-auto w-full object-contain"
            />
          </picture>

          {/* Split Ivory Baby's Breath Sprig (Right Half — swings open attached to Right Door!) */}
          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[48.5%] left-0 z-[5] block w-[clamp(112px,26vw,176px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.45)]"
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

          {/* Subtle gold-gilded thick cardstock bevel along the swinging center seam */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[6] w-px bg-gradient-to-b from-[#9E7432]/15 via-[#F9CE8A]/22 to-[#9E7432]/15"
          />

          {/* Dynamic rotation lighting shade overlay */}
          <div
            ref={rightShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-r from-[#120406] via-[#1C0609]/65 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        {/* Inner Back Face (deep royal burgundy silk liner revealed past 90deg real-world swing!) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(270deg, #4A1B20 0%, #341216 40%, #230A0D 100%)',
          }}
        >
          <span className="pointer-events-none absolute inset-y-3 right-3 left-3 border border-[#E8BF78]/32 sm:inset-y-5 sm:right-5 sm:left-5" />
        </div>
      </div>

      {/* Crisp center seam crease that splits cleanly as the rope releases */}
      <div
        ref={seamLineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[15] w-px -translate-x-1/2 bg-black/40"
      />

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* FULL-WIDTH CONTINUOUS BRAIDED IVORY COTTON CORDS (Edge-to-Edge)   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[55%] z-20 flex -translate-y-1/2"
      >
        <div
          ref={leftCordBarRef}
          className="w-1/2 drop-shadow-[0_4px_6px_rgba(20,5,7,0.48)] will-change-transform"
        >
          <HorizontalBraidedCord idSuffix="left" />
        </div>
        <div
          ref={rightCordBarRef}
          className="w-1/2 drop-shadow-[0_4px_6px_rgba(20,5,7,0.48)] will-change-transform"
        >
          <HorizontalBraidedCord idSuffix="right" />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* CENTER SCULPTED BRAIDED BOW & LIVE UNTYING PHYSICS (SVG + GSAP)   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <svg
        ref={bowWrapRef}
        aria-hidden="true"
        viewBox="0 0 420 220"
        className="pointer-events-none absolute top-[55%] left-1/2 z-[22] w-[min(92vw,420px)] -translate-x-1/2 -translate-y-[36%] overflow-visible will-change-[opacity]"
        fill="none"
      >
        <defs>
          {/* Multi-twist diagonal braided ivory cotton pattern */}
          <pattern
            id="rope-braid-pat"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(36)"
          >
            <rect width="12" height="12" fill="#F2E6CF" />
            <line x1="0" y1="0" x2="0" y2="12" stroke="#BFA57E" strokeWidth="2.8" />
            <line x1="4" y1="0" x2="4" y2="12" stroke="#FFFDF6" strokeWidth="2.1" />
            <line x1="8" y1="0" x2="8" y2="12" stroke="#D8C4A3" strokeWidth="1.6" />
          </pattern>

          <linearGradient id="rope-knot-grad" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#C8B18D" />
            <stop offset="32%" stopColor="#FFFDF5" />
            <stop offset="68%" stopColor="#EFE2CA" />
            <stop offset="100%" stopColor="#AD926A" />
          </linearGradient>

          <linearGradient id="rope-tassel-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D8C5A5" />
            <stop offset="38%" stopColor="#FCF6E8" />
            <stop offset="72%" stopColor="#EFE2CB" />
            <stop offset="100%" stopColor="#C4AC87" />
          </linearGradient>

          <filter id="bow-shadow-blur" x="-25%" y="-25%" width="150%" height="160%">
            <feGaussianBlur stdDeviation="3.8" />
          </filter>
        </defs>

        {/* Soft independent contact shadow cast directly onto burgundy velvet (lifts & fades as knot releases!) */}
        <g
          ref={bowShadowRef}
          filter="url(#bow-shadow-blur)"
          opacity="0.46"
          transform="translate(0, 7)"
        >
          <path
            d="M204 79 C152 16, 86 38, 114 78 C132 104, 174 96, 204 79 Z"
            stroke="#140305"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M216 79 C268 16, 334 38, 306 78 C288 104, 246 96, 216 79 Z"
            stroke="#140305"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M202 84 C190 118, 160 144, 144 176"
            stroke="#140305"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M218 84 C230 118, 260 144, 276 176"
            stroke="#140305"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <rect x="195" y="62" width="30" height="34" rx="11" fill="#140305" />
        </g>

        {/* Left 3D braided bow loop — physically unravels through knot via stroke-dashoffset! */}
        <g ref={leftLoopGroupRef} className="will-change-transform">
          <path
            ref={leftLoopPathRef}
            d="M204 79 C152 16, 86 38, 114 78 C132 104, 174 96, 204 79"
            stroke="#B49870"
            strokeWidth="13.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={leftLoopTexRef}
            d="M204 79 C152 16, 86 38, 114 78 C132 104, 174 96, 204 79"
            stroke="url(#rope-braid-pat)"
            strokeWidth="10.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Right 3D braided bow loop — physically unravels through knot via stroke-dashoffset! */}
        <g ref={rightLoopGroupRef} className="will-change-transform">
          <path
            ref={rightLoopPathRef}
            d="M216 79 C268 16, 334 38, 306 78 C288 104, 246 96, 216 79"
            stroke="#B49870"
            strokeWidth="13.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={rightLoopTexRef}
            d="M216 79 C268 16, 334 38, 306 78 C288 104, 246 96, 216 79"
            stroke="url(#rope-braid-pat)"
            strokeWidth="10.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Left drooping braided tassel tail with swinging pendulum tip */}
        <g ref={leftTailGroupRef} className="will-change-transform">
          <path
            d="M203 82 C191 114, 162 140, 146 172"
            stroke="#B2966E"
            strokeWidth="11.2"
            strokeLinecap="round"
          />
          <path
            d="M203 82 C191 114, 162 140, 146 172"
            stroke="url(#rope-braid-pat)"
            strokeWidth="8.8"
            strokeLinecap="round"
          />
          <g ref={leftTasselRef}>
            <TasselTip x={146} y={169} rotate={26.5} />
          </g>
        </g>

        {/* Right drooping braided tassel tail with swinging pendulum tip */}
        <g ref={rightTailGroupRef} className="will-change-transform">
          <path
            d="M217 82 C229 114, 258 140, 274 172"
            stroke="#B2966E"
            strokeWidth="11.2"
            strokeLinecap="round"
          />
          <path
            d="M217 82 C229 114, 258 140, 274 172"
            stroke="url(#rope-braid-pat)"
            strokeWidth="8.8"
            strokeLinecap="round"
          />
          <g ref={rightTasselRef}>
            <TasselTip x={274} y={169} rotate={-26.5} />
          </g>
        </g>

        {/* Sculpted center wrapped knot */}
        <g ref={knotGroupRef} className="will-change-transform">
          <rect
            x="194"
            y="61"
            width="32"
            height="36"
            rx="11"
            fill="url(#rope-knot-grad)"
            stroke="#AD926A"
            strokeWidth="1.2"
          />
          <path d="M201 63 Q204 79 201 95" stroke="#B79D76" strokeWidth="1.4" />
          <path d="M210 62 Q212 79 210 96" stroke="#FFFDF6" strokeOpacity="0.85" strokeWidth="1.4" />
          <path d="M219 63 Q216 79 219 95" stroke="#B79D76" strokeWidth="1.4" />
        </g>
      </svg>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* IVORY-CREAM SCULPTED RO WAX SEAL STAMP (Tap target over center)   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none fixed inset-x-0 top-[55%] z-30 flex -translate-y-1/2 items-center justify-center">
        {/* Warm golden release aura that blooms briefly as the seal breaks free */}
        <span
          ref={sealGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-[144px] w-[144px] rounded-full opacity-0 will-change-[transform,opacity]"
          style={{
            background:
              'radial-gradient(circle, rgba(252,212,151,0.55) 0%, rgba(252,212,151,0.16) 45%, transparent 72%)',
          }}
        />
        <button
          ref={sealBtnRef}
          type="button"
          onClick={handleOpen}
          aria-label="Tap RO wax seal to open wedding invitation"
          className="pointer-events-auto relative flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 will-change-[transform,opacity] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FCD497]"
          style={{ width: 'clamp(104px, 26vw, 132px)', height: 'clamp(104px, 26vw, 132px)' }}
        >
          <picture className="block h-full w-full drop-shadow-[0_8px_18px_rgba(20,5,7,0.52)]">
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

      {/* Subtle champagne-gold pulsing tap hint tucked cleanly in velvet below hanging tassels */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[14%] z-30 flex justify-center sm:bottom-[15%]">
        <p
          ref={hintRef}
          className="animate-pulse whitespace-nowrap font-sans text-[10.5px] font-semibold tracking-[0.3em] text-[#FCD497] uppercase drop-shadow-[0_2px_6px_rgba(18,4,6,0.6)] motion-reduce:animate-none sm:text-[11px]"
        >
          Tap the seal to open
        </p>
      </div>
    </div>
  );
}
