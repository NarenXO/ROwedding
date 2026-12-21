import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useAudio, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';

const LAYER_URLS = [
  '/images/envelope/back.png',
  '/images/envelope/liner.png',
  '/images/envelope/flap.png',
  '/images/envelope/left.png',
  '/images/envelope/right.png',
  '/images/envelope/bottom.png',
  '/images/envelope/seal.png',
  '/images/envelope/card.png',
  '/images/illustrations/hero-temple.webp',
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

export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();
  const { play } = useAudio();

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [layerError, setLayerError] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const linerRef = useRef<HTMLImageElement | null>(null);
  const leftRef = useRef<HTMLImageElement | null>(null);
  const rightRef = useRef<HTMLImageElement | null>(null);
  const bottomRef = useRef<HTMLImageElement | null>(null);
  const sealRef = useRef<HTMLImageElement | null>(null);
  const sealMonogramRef = useRef<SVGSVGElement | null>(null);
  const cardRef = useRef<HTMLImageElement | null>(null);
  const warmLightRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    stop();

    LAYER_URLS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const skipTimer = window.setTimeout(() => setShowSkip(true), 1500);
    return () => {
      window.clearTimeout(skipTimer);
      timelineRef.current?.kill();
    };
  }, [isVisible, stop]);

  const finishIntro = useCallback(() => {
    markOpenedInSession();
    start();
    setIsVisible(false);
    onComplete?.();
  }, [onComplete, start]);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();
    void play(2000);

    const overlay = overlayRef.current;
    if (!overlay || prefersReducedMotion) {
      finishIntro();
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      onComplete: finishIntro,
    });
  }, [finishIntro, play, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    void play(2000);

    const overlay = overlayRef.current;
    const field = fieldRef.current;
    const envelope = envelopeRef.current;
    const flap = flapRef.current;
    const liner = linerRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const bottom = bottomRef.current;
    const seal = sealRef.current;
    const sealMonogram = sealMonogramRef.current;
    const card = cardRef.current;
    const warmLight = warmLightRef.current;
    const hint = hintRef.current;

    if (
      prefersReducedMotion ||
      layerError ||
      !overlay ||
      !field ||
      !envelope ||
      !flap ||
      !liner ||
      !left ||
      !right ||
      !bottom ||
      !seal ||
      !sealMonogram ||
      !card ||
      !warmLight
    ) {
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: finishIntro,
        });
      } else {
        finishIntro();
      }
      return;
    }

    const tl = gsap.timeline({ onComplete: finishIntro });
    timelineRef.current = tl;

    // Let the seal release first, then open the envelope as one held object.
    tl.to(hint, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .to(seal, { y: -10, scale: 0.94, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0)
      .to(sealMonogram, { y: -10, scale: 0.94, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0)
      .to(flap, { rotateX: -168, y: -8, duration: 1.25, ease: 'power3.inOut' }, 0.38)
      .to(liner, { opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.72)
      .to(warmLight, { opacity: 0.72, duration: 1.15, ease: 'power2.out' }, 0.75)
      .to(left, { rotateY: -24, xPercent: -8, duration: 0.95, ease: 'power2.inOut' }, 0.92)
      .to(right, { rotateY: 24, xPercent: 8, duration: 0.95, ease: 'power2.inOut' }, 0.98)
      .to(bottom, { rotateX: 18, yPercent: 10, duration: 0.9, ease: 'power2.inOut' }, 1.02)
      .fromTo(
        card,
        { yPercent: 14, scale: 0.92, opacity: 0.72 },
        { yPercent: -8, scale: 1.04, opacity: 1, duration: 1.15, ease: 'power3.out' },
        1.18,
      )
      .to(
        card,
        {
          scale: 1.35,
          yPercent: -1,
          duration: 1.05,
          ease: 'power2.inOut',
        },
        2.35,
      )
      .to(envelope, { y: '5vh', scale: 0.985, opacity: 0, duration: 0.85, ease: 'power2.in' }, 2.52)
      .to(field, { backgroundColor: '#FBF4E4', duration: 0.9, ease: 'power2.inOut' }, 2.55)
      .to(overlay, { opacity: 0, duration: 1.1, ease: 'power2.out' }, 3.15);
  }, [finishIntro, isAnimating, layerError, play, prefersReducedMotion]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      {/* Deep burgundy field */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#230D09]"
      />

      {/* Soft warm CSS radial light behind card */}
      <div
        ref={warmLightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 48%, rgba(251, 244, 228, 0.85) 0%, rgba(232, 197, 71, 0.35) 48%, transparent 78%)',
        }}
      />

      {layerError ? (
        <button
          type="button"
          onClick={handleOpen}
          className="relative z-20 min-h-[44px] cursor-pointer rounded-full border border-[#E8C547] px-8 py-3 font-sans text-xs tracking-[0.22em] text-[#FBF4E4] uppercase"
        >
          Tap to open invitation
        </button>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label="Open invitation"
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          className="relative z-20 aspect-[9/16] w-[88%] max-w-[390px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#E8C547]"
          style={{ perspective: '1500px' }}
        >
          {/* Card rising from inside */}
          <img
            ref={cardRef}
            src="/images/envelope/card.png"
            alt=""
            onError={() => setLayerError(true)}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain will-change-transform"
          />

          {/* Layered Envelope */}
          <div ref={envelopeRef} className="relative z-30 h-full w-full will-change-transform">
            <img
              src="/images/envelope/back.png"
              alt=""
              onError={() => setLayerError(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />
            <img
              ref={linerRef}
              src="/images/envelope/liner.png"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0"
            />
            <img
              ref={leftRef}
              src="/images/envelope/left.png"
              alt=""
              className="pointer-events-none absolute inset-0 z-10 h-full w-full object-contain will-change-transform"
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            />
            <img
              ref={rightRef}
              src="/images/envelope/right.png"
              alt=""
              className="pointer-events-none absolute inset-0 z-10 h-full w-full object-contain will-change-transform"
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
            />
            <img
              ref={bottomRef}
              src="/images/envelope/bottom.png"
              alt=""
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain will-change-transform"
              style={{ transformOrigin: 'bottom center', transformStyle: 'preserve-3d' }}
            />
            <div
              ref={flapRef}
              className="pointer-events-none absolute inset-0 z-30 origin-top will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src="/images/envelope/flap.png"
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
            <img
              ref={sealRef}
              src="/images/envelope/seal.png"
              alt=""
              className="pointer-events-none absolute inset-0 z-40 h-full w-full object-contain will-change-transform"
            />
            <svg
              ref={sealMonogramRef}
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute top-1/2 left-1/2 z-50 h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2"
            >
              <defs>
                <radialGradient id="seal-face" cx="38%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#F7DF9C" />
                  <stop offset="58%" stopColor="#C9A24B" />
                  <stop offset="100%" stopColor="#A47A28" />
                </radialGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="url(#seal-face)"
                stroke="#F5E4B2"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="50"
                r="39"
                fill="none"
                stroke="#5A3E0C"
                strokeOpacity=".38"
              />
              <text
                x="50"
                y="39"
                textAnchor="middle"
                fill="#3B2406"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="23"
              >
                R
              </text>
              <text
                x="50"
                y="56"
                textAnchor="middle"
                fill="#3B2406"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="15"
              >
                &amp;
              </text>
              <text
                x="50"
                y="77"
                textAnchor="middle"
                fill="#3B2406"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontSize="23"
              >
                O
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* Tap to open hint */}
      <p
        ref={hintRef}
        className="relative z-20 mt-4 animate-pulse font-sans text-[10px] font-light tracking-[0.28em] text-[#FBF4E4]/80 uppercase motion-reduce:animate-none"
      >
        Tap to open
      </p>

      {/* Skip link after 1.5s */}
      {showSkip && !isAnimating && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 cursor-pointer px-4 py-2 font-sans text-[10px] tracking-[0.24em] text-[#FBF4E4]/70 uppercase transition-colors hover:text-[#E8C547] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C547]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
