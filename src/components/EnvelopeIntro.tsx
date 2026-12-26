import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const AUTO_ADVANCE_MS = 5000;

const PRELOAD_URLS = [
  '/images/gatefold/door-left.webp',
  '/images/gatefold/door-right.webp',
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
 * Crisp scalloped cream-gold lace trim peeking across the top between the rounded-arch shoulders.
 */
function TopLaceTrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-10 overflow-hidden bg-[#FBF4E4]"
    >
      <div className="h-2.5 w-full bg-[#EDE0C6]" />
      <svg viewBox="0 0 400 20" preserveAspectRatio="none" className="h-5 w-full" fill="none">
        <path
          d={Array.from({ length: 25 }, (_, i) => {
            const x = i * 16;
            return `M${x} 0 Q${x + 8} 15 ${x + 16} 0`;
          }).join(' ')}
          fill="#F3E7CE"
          stroke="#9E7432"
          strokeOpacity="0.52"
          strokeWidth="1.15"
        />
        <path
          d={Array.from({ length: 25 }, (_, i) => {
            const x = i * 16;
            return `M${x + 4} 0 Q${x + 8} 8 ${x + 12} 0`;
          }).join(' ')}
          stroke="#B58A44"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

/**
 * Realistic braided ivory-cream cotton rope SVG tassel fan tip.
 */
function TasselTip({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`}>
      {/* Wrapped collar */}
      <rect
        x="-6.5"
        y="-2"
        width="13"
        height="11"
        rx="2.5"
        fill="#EFE4CE"
        stroke="#C3AE8B"
        strokeWidth="1"
      />
      <line x1="-6" y1="2" x2="6" y2="2" stroke="#C3AE8B" strokeWidth="0.7" />
      <line x1="-6" y1="5.5" x2="6" y2="5.5" stroke="#C3AE8B" strokeWidth="0.7" />
      {/* Fringed cotton tassel fan */}
      <path d="M-5.5 9 L-12 31 L12 31 L5.5 9 Z" fill="#F6EEDD" stroke="#C8B493" strokeWidth="0.85" />
      {[-8, -5, -2, 1, 4, 7].map((dx) => (
        <line
          key={dx}
          x1={dx * 0.45}
          y1="9"
          x2={dx}
          y2="31"
          stroke="#BFA985"
          strokeWidth="0.75"
        />
      ))}
    </g>
  );
}

/**
 * Clean, slightly zoomed-out burgundy velvet gatefold envelope:
 * - Exact #502325 woven velvet & gold lotus filigree borders from back.png
 * - NO temple gopuram, NO side floral vines, NO bottom pointed triangle flap
 * - Only the delicate symmetrical ivory baby's breath bouquet behind the bow
 * - Actual live braided-rope untying animation (zero image-swap transitions!)
 * - Dispatches 'ro-wedding-hero-reveal' so HeroSection ALWAYS wakes up alive on first visit!
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start, scrollTo } = useSmoothScroll();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isAnimating, setIsAnimating] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);
  const laceRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);

  // Live SVG braided-rope untying refs
  const leftLoopRef = useRef<SVGGElement | null>(null);
  const rightLoopRef = useRef<SVGGElement | null>(null);
  const knotRef = useRef<SVGGElement | null>(null);
  const leftTailRef = useRef<SVGGElement | null>(null);
  const rightTailRef = useRef<SVGGElement | null>(null);
  const leftStrandRef = useRef<SVGGElement | null>(null);
  const rightStrandRef = useRef<SVGGElement | null>(null);
  const ropeSvgRef = useRef<SVGSVGElement | null>(null);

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
    const backdrop = backdropRef.current;
    const lace = laceRef.current;
    const sealBtn = sealBtnRef.current;
    const hint = hintRef.current;
    const overlay = overlayRef.current;
    const cardStage = cardStageRef.current;

    if (!leftDoor || !rightDoor || !sealBtn || !overlay) {
      finishOpening();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishOpening,
    });
    timelineRef.current = tl;

    // Step 1 -> 2: Tap hint vanishes; RO wax seal presses softly, lifts & dissolves revealing tied bow
    if (hint) {
      tl.to(hint, { opacity: 0, y: 6, duration: 0.25, ease: 'power2.out' }, 0);
    }
    tl.to(sealBtn, { scale: 0.92, duration: 0.14, ease: 'power2.out' }, 0).to(
      sealBtn,
      { opacity: 0, scale: 1.08, y: -8, duration: 0.62, ease: 'power2.inOut' },
      0.14,
    );

    // Step 2 -> 3: REAL LIVE BRAIDED ROPE UNTYING ANIMATION (zero image swap!)
    // Both bow loops pull & shrink smoothly inward through the knot as tails drop straight down
    if (leftLoopRef.current) {
      tl.to(
        leftLoopRef.current,
        {
          scaleX: 0.14,
          scaleY: 0.35,
          x: 18,
          rotation: -18,
          opacity: 0,
          transformOrigin: '100% 60%',
          duration: 0.92,
          ease: 'power2.inOut',
        },
        0.95,
      );
    }
    if (rightLoopRef.current) {
      tl.to(
        rightLoopRef.current,
        {
          scaleX: 0.14,
          scaleY: 0.35,
          x: -18,
          rotation: 18,
          opacity: 0,
          transformOrigin: '0% 60%',
          duration: 0.92,
          ease: 'power2.inOut',
        },
        0.95,
      );
    }
    if (leftTailRef.current) {
      tl.to(
        leftTailRef.current,
        {
          rotation: -16,
          y: 26,
          x: -6,
          transformOrigin: 'top right',
          duration: 0.95,
          ease: 'power2.out',
        },
        0.98,
      );
    }
    if (rightTailRef.current) {
      tl.to(
        rightTailRef.current,
        {
          rotation: 16,
          y: 26,
          x: 6,
          transformOrigin: 'top left',
          duration: 0.95,
          ease: 'power2.out',
        },
        0.98,
      );
    }
    if (knotRef.current) {
      tl.to(
        knotRef.current,
        {
          scaleX: 1.25,
          scaleY: 0.65,
          opacity: 0,
          transformOrigin: 'center center',
          duration: 0.55,
          ease: 'power2.in',
        },
        1.48,
      );
    }

    // Untied left & right braided rope halves smoothly pull outward off the envelope edges!
    if (leftStrandRef.current) {
      tl.to(
        leftStrandRef.current,
        { x: -240, opacity: 0, duration: 0.72, ease: 'power2.in' },
        1.78,
      );
    }
    if (leftTailRef.current) {
      tl.to(
        leftTailRef.current,
        { x: -240, opacity: 0, duration: 0.72, ease: 'power2.in' },
        1.78,
      );
    }
    if (rightStrandRef.current) {
      tl.to(
        rightStrandRef.current,
        { x: 240, opacity: 0, duration: 0.72, ease: 'power2.in' },
        1.78,
      );
    }
    if (rightTailRef.current) {
      tl.to(
        rightTailRef.current,
        { x: 240, opacity: 0, duration: 0.72, ease: 'power2.in' },
        1.78,
      );
    }
    if (ropeSvgRef.current) {
      tl.to(ropeSvgRef.current, { opacity: 0, duration: 0.2 }, 2.38);
    }

    // Step 3 -> 4: Wake up live HeroSection IMMEDIATELY before doors open so it is NEVER blank!
    tl.call(emitHeroReveal, [], 2.25);

    // Slight gentle zoom-in as the soft outer mat dissolves and both velvet doors sweep wide open
    if (backdrop) {
      tl.to(backdrop, { opacity: 0, duration: 1.15, ease: 'power2.out' }, 2.45);
    }
    if (cardStage) {
      tl.to(cardStage, { scale: 1.06, duration: 1.9, ease: 'power2.inOut' }, 2.4);
    }
    tl.to(
      leftDoor,
      {
        xPercent: -112,
        rotateY: 14,
        duration: 1.95,
        ease: 'power3.inOut',
      },
      2.4,
    ).to(
      rightDoor,
      {
        xPercent: 112,
        rotateY: -14,
        duration: 1.95,
        ease: 'power3.inOut',
      },
      2.4,
    );

    if (lace) {
      tl.to(lace, { opacity: 0, y: -12, duration: 0.6, ease: 'power2.out' }, 3.45);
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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Soft warm ivory-cream silk mat framing the slightly zoomed-out envelope silhouette */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#F4ECDC] will-change-[opacity]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 42%, #FAF4E8 0%, #F2E7D3 65%, #E7D8BE 100%)',
        }}
      />

      {/* Slightly zoomed-out full vertical rounded-arch envelope frame */}
      <div
        ref={cardStageRef}
        className="relative h-[min(86dvh,760px)] w-[min(88vw,420px)] overflow-hidden rounded-[6px] shadow-[0_26px_64px_rgba(61,24,26,0.28)] will-change-transform"
        style={{ aspectRatio: '768 / 1342', perspective: '1600px' }}
      >
        {/* Top cream-gold scalloped lace trim peeking between curved arch shoulders */}
        <div ref={laceRef} className="pointer-events-none absolute inset-x-0 top-0 z-[1]">
          <TopLaceTrim />
        </div>

        {/* Left Clean Burgundy Velvet Door (gold border + left half baby's breath, NO gopuram, NO side flowers) */}
        <div
          ref={leftDoorRef}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden will-change-transform"
          style={{ transformOrigin: '0% 50%' }}
        >
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/door-left.avif" />
            <img
              src="/images/gatefold/door-left.webp"
              alt=""
              width={383}
              height={1342}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-fill"
            />
          </picture>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-px bg-black/35"
          />
        </div>

        {/* Right Clean Burgundy Velvet Door (gold border + right half baby's breath, NO gopuram, NO side flowers) */}
        <div
          ref={rightDoorRef}
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden will-change-transform"
          style={{ transformOrigin: '100% 50%' }}
        >
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/door-right.avif" />
            <img
              src="/images/gatefold/door-right.webp"
              alt=""
              width={385}
              height={1342}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-fill"
            />
          </picture>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[#F9CE8A]/16"
          />
        </div>

        {/* ── Live Animated Braided Ivory Cotton Rope & Bow (real kinetic untying — ZERO image swaps!) ── */}
        <svg
          ref={ropeSvgRef}
          aria-hidden="true"
          viewBox="0 0 420 156"
          className="pointer-events-none absolute inset-x-0 top-[56%] z-20 w-full -translate-y-1/2 overflow-visible will-change-[opacity]"
          fill="none"
        >
          <defs>
            {/* Subtle woven diagonal twist texture simulating real braided cotton cord */}
            <pattern
              id="braided-cord-tex"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(38)"
            >
              <rect width="10" height="10" fill="#F5ECD9" />
              <line x1="0" y1="0" x2="0" y2="10" stroke="#CBB592" strokeWidth="2.4" />
              <line x1="5" y1="0" x2="5" y2="10" stroke="#FFFDF6" strokeWidth="1.6" />
            </pattern>
            <filter id="rope-soft-shadow" x="-10%" y="-15%" width="120%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#1E080A" floodOpacity="0.46" />
            </filter>
          </defs>

          <g filter="url(#rope-soft-shadow)">
            {/* Left horizontal twin braided cords */}
            <g ref={leftStrandRef} className="will-change-transform">
              <path d="M-10 74 L210 74" stroke="url(#braided-cord-tex)" strokeWidth="7.5" />
              <path d="M-10 83 L210 83" stroke="url(#braided-cord-tex)" strokeWidth="7.5" />
              <path d="M-10 74 L210 74" stroke="#B69E7A" strokeWidth="0.9" strokeOpacity="0.45" />
              <path d="M-10 83 L210 83" stroke="#B69E7A" strokeWidth="0.9" strokeOpacity="0.45" />
            </g>

            {/* Right horizontal twin braided cords */}
            <g ref={rightStrandRef} className="will-change-transform">
              <path d="M210 74 L430 74" stroke="url(#braided-cord-tex)" strokeWidth="7.5" />
              <path d="M210 83 L430 83" stroke="url(#braided-cord-tex)" strokeWidth="7.5" />
              <path d="M210 74 L430 74" stroke="#B69E7A" strokeWidth="0.9" strokeOpacity="0.45" />
              <path d="M210 83 L430 83" stroke="#B69E7A" strokeWidth="0.9" strokeOpacity="0.45" />
            </g>

            {/* Left braided bow loop (pulls smoothly inward into knot during untying!) */}
            <g ref={leftLoopRef} className="will-change-transform">
              <path
                d="M204 78 C154 28, 102 44, 126 76 C140 94, 178 88, 204 78 Z"
                stroke="url(#braided-cord-tex)"
                strokeWidth="9.5"
                strokeLinejoin="round"
              />
              <path
                d="M204 78 C154 28, 102 44, 126 76 C140 94, 178 88, 204 78 Z"
                stroke="#B69E7A"
                strokeWidth="0.95"
                strokeOpacity="0.55"
              />
            </g>

            {/* Right braided bow loop (pulls smoothly inward into knot during untying!) */}
            <g ref={rightLoopRef} className="will-change-transform">
              <path
                d="M216 78 C266 28, 318 44, 294 76 C280 94, 242 88, 216 78 Z"
                stroke="url(#braided-cord-tex)"
                strokeWidth="9.5"
                strokeLinejoin="round"
              />
              <path
                d="M216 78 C266 28, 318 44, 294 76 C280 94, 242 88, 216 78 Z"
                stroke="#B69E7A"
                strokeWidth="0.95"
                strokeOpacity="0.55"
              />
            </g>

            {/* Left drooping braided tassel tail */}
            <g ref={leftTailRef} className="will-change-transform">
              <path
                d="M204 82 C192 108, 168 128, 154 156"
                stroke="url(#braided-cord-tex)"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <path
                d="M204 82 C192 108, 168 128, 154 156"
                stroke="#B69E7A"
                strokeWidth="0.85"
                strokeOpacity="0.5"
              />
              <TasselTip x={153} y={154} rotate={24} />
            </g>

            {/* Right drooping braided tassel tail */}
            <g ref={rightTailRef} className="will-change-transform">
              <path
                d="M216 82 C228 108, 252 128, 266 156"
                stroke="url(#braided-cord-tex)"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              <path
                d="M216 82 C228 108, 252 128, 266 156"
                stroke="#B69E7A"
                strokeWidth="0.85"
                strokeOpacity="0.5"
              />
              <TasselTip x={267} y={154} rotate={-24} />
            </g>

            {/* Sculpted center wrapped knot */}
            <g ref={knotRef} className="will-change-transform">
              <rect
                x="198"
                y="65"
                width="24"
                height="28"
                rx="9"
                fill="url(#braided-cord-tex)"
                stroke="#B69E7A"
                strokeWidth="1.2"
              />
              <line x1="205" y1="67" x2="205" y2="91" stroke="#C8B28F" strokeWidth="1" />
              <line x1="215" y1="67" x2="215" y2="91" stroke="#C8B28F" strokeWidth="1" />
            </g>
          </g>
        </svg>

        {/* ── Ivory-Cream Sculpted RO Wax Seal Stamp (interactive tap target right over knot) ── */}
        <div className="pointer-events-none absolute inset-x-0 top-[56%] z-30 flex -translate-y-1/2 justify-center">
          <button
            ref={sealBtnRef}
            type="button"
            onClick={handleOpen}
            aria-label="Tap RO wax seal to open wedding invitation"
            className="pointer-events-auto flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FCD497] will-change-[transform,opacity]"
            style={{ width: 'clamp(92px, 24vw, 118px)', height: 'clamp(92px, 24vw, 118px)' }}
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

        {/* Subtle champagne-gold pulsing tap hint neatly in the clean velvet zone below tassels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[19%] z-30 flex justify-center">
          <p
            ref={hintRef}
            className="animate-pulse whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.3em] text-[#FCD497] uppercase motion-reduce:animate-none sm:text-[10.5px]"
          >
            Tap the seal to open
          </p>
        </div>
      </div>
    </div>
  );
}
