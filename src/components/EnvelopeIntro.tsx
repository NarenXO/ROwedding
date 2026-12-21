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
] as const;

const FLOWER_PETALS = [
  { x: -1, y: -0.5, rotation: -55 },
  { x: -0.72, y: -1, rotation: -28 },
  { x: -0.2, y: -1, rotation: 18 },
  { x: 0.42, y: -0.9, rotation: 45 },
  { x: 1, y: -0.42, rotation: 78 },
  { x: 0.9, y: 0.28, rotation: 118 },
  { x: 0.4, y: 0.92, rotation: 155 },
  { x: -0.32, y: 1, rotation: 204 },
  { x: -0.92, y: 0.45, rotation: 246 },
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
  const goldShimmerRef = useRef<HTMLDivElement | null>(null);
  const flowerRef = useRef<SVGSVGElement | null>(null);
  const petalRefs = useRef<Array<HTMLSpanElement | null>>([]);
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
    const goldShimmer = goldShimmerRef.current;
    const flower = flowerRef.current;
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
      !warmLight ||
      !goldShimmer ||
      !flower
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
    const petalTravel = window.innerWidth < 640 ? 72 : 116;

    // Let the seal release first, then open the envelope as one held object.
    tl.to(hint, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .to(seal, { y: -10, scale: 0.94, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0)
      .to(sealMonogram, { y: -10, scale: 0.94, opacity: 0, duration: 0.55, ease: 'power2.out' }, 0)
      .to(flap, { rotateX: -168, y: -8, duration: 1.25, ease: 'power3.inOut' }, 0.38)
      .to(liner, { opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.72)
      .to(warmLight, { opacity: 0.72, duration: 1.15, ease: 'power2.out' }, 0.75)
      .to(goldShimmer, { opacity: 0.7, duration: 0.28, ease: 'power2.out' }, 0.82)
      .to(goldShimmer, { opacity: 0, duration: 0.95, ease: 'power2.inOut' }, 1.1)
      .fromTo(
        flower,
        { opacity: 0, scale: 0.38, rotation: -18 },
        { opacity: 0.95, scale: 1, rotation: 0, duration: 0.9, ease: 'back.out(1.7)' },
        1.02,
      )
      .to(left, { rotateY: -24, xPercent: -8, duration: 0.95, ease: 'power2.inOut' }, 0.92)
      .to(right, { rotateY: 24, xPercent: 8, duration: 0.95, ease: 'power2.inOut' }, 0.98)
      .to(bottom, { rotateX: 18, yPercent: 10, duration: 0.9, ease: 'power2.inOut' }, 1.02)
      .set(card, { zIndex: 60 }, 1.18)
      .fromTo(
        card,
        { yPercent: 14, scale: 0.92, opacity: 0.72 },
        { yPercent: -8, scale: 1.04, opacity: 1, duration: 1.15, ease: 'power3.out' },
        1.18,
      )
      .to(flower, { opacity: 0, scale: 0.78, duration: 0.45, ease: 'power2.in' }, 2.02)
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

    petalRefs.current.forEach((petal, index) => {
      if (!petal) return;
      const direction = FLOWER_PETALS[index];
      tl.fromTo(
        petal,
        { opacity: 0, x: 0, y: 0, scale: 0.3, rotation: 0 },
        {
          opacity: 0.88,
          x: direction.x * petalTravel,
          y: direction.y * petalTravel,
          scale: 1,
          rotation: direction.rotation,
          duration: 1.35,
          ease: 'power2.out',
        },
        1.12 + index * 0.035,
      ).to(petal, { opacity: 0, duration: 0.38, ease: 'power1.in' }, 2.28 + index * 0.015);
    });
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
      className="fixed inset-0 overflow-hidden select-none"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#2D1017]"
      />
      <img
        src="/images/envelope/back.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: 'min(100vw, 780px) auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1D080E]/25"
      />
      <div
        ref={goldShimmerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0"
        style={{
          background:
            'linear-gradient(115deg, transparent 30%, rgba(223,204,163,0.32) 48%, transparent 66%)',
        }}
      />

      <div
        ref={warmLightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(251,244,228,0.12), rgba(216,194,151,0.18) 48%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        className="envelope-frame pointer-events-none absolute inset-[8px] z-10 sm:inset-5"
      >
        <span aria-hidden="true" className="envelope-frame-knot envelope-frame-knot--top-left" />
        <span aria-hidden="true" className="envelope-frame-knot envelope-frame-knot--top-right" />
        <span aria-hidden="true" className="envelope-frame-knot envelope-frame-knot--bottom-left" />
        <span aria-hidden="true" className="envelope-frame-knot envelope-frame-knot--bottom-right" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[13px] z-10 border border-[#D8C297]/30 sm:inset-[28px]"
      />

      {layerError ? (
        <button
          type="button"
          onClick={handleOpen}
          className="absolute top-1/2 left-1/2 z-20 min-h-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-[#C7AA73] px-8 py-3 font-sans text-xs tracking-[0.22em] text-[#FBF4E4] uppercase"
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
          className="envelope-artwork cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#C7AA73]"
        >
          <div ref={envelopeRef} className="relative z-30 h-full w-full will-change-transform">
            <img
              src="/images/envelope/back.png"
              alt=""
              onError={() => setLayerError(true)}
              className="envelope-layer pointer-events-none absolute inset-0 z-0 h-full w-full"
            />
            <img
              ref={cardRef}
              src="/images/envelope/card.png"
              alt=""
              onError={() => setLayerError(true)}
              className="envelope-layer pointer-events-none absolute inset-0 z-10 h-full w-full drop-shadow-[0_12px_18px_rgba(20,5,9,0.55)] will-change-transform"
            />
            <img
              ref={linerRef}
              src="/images/envelope/liner.png"
              alt=""
              className="envelope-layer pointer-events-none absolute inset-0 z-20 h-full w-full opacity-0"
            />
            <img
              ref={leftRef}
              src="/images/envelope/left.png"
              alt=""
              className="envelope-layer pointer-events-none absolute inset-0 z-30 h-full w-full will-change-transform"
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            />
            <img
              ref={rightRef}
              src="/images/envelope/right.png"
              alt=""
              className="envelope-layer pointer-events-none absolute inset-0 z-30 h-full w-full will-change-transform"
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
            />
            <img
              ref={bottomRef}
              src="/images/envelope/bottom.png"
              alt=""
              className="envelope-layer pointer-events-none absolute inset-0 z-40 h-full w-full will-change-transform"
              style={{ transformOrigin: 'bottom center', transformStyle: 'preserve-3d' }}
            />
            <div
              ref={flapRef}
              className="pointer-events-none absolute inset-0 z-50 origin-top will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src="/images/envelope/flap.png"
                alt=""
                className="envelope-layer h-full w-full"
              />
            </div>
            <img
              ref={sealRef}
              src="/images/envelope/seal.png"
              alt=""
              className="envelope-layer pointer-events-none absolute inset-0 z-[60] h-full w-full will-change-transform"
            />
            <svg
              ref={sealMonogramRef}
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute top-1/2 left-1/2 z-[70] h-[17%] w-[17%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_2px_2px_rgba(48,27,6,0.55)]"
            >
              <defs>
                <radialGradient id="seal-face" cx="38%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#E7D2A0" />
                  <stop offset="58%" stopColor="#B99A66" />
                  <stop offset="100%" stopColor="#80623B" />
                </radialGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="url(#seal-face)"
                stroke="#E8D8B3"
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

      <svg
        ref={flowerRef}
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute top-1/2 left-1/2 z-40 h-[clamp(76px,18vw,138px)] w-[clamp(76px,18vw,138px)] -translate-x-1/2 -translate-y-1/2 opacity-0 drop-shadow-[0_4px_12px_rgba(112,38,47,0.42)]"
      >
        <g transform="translate(60 60)" fill="#A85F62" stroke="#C7AA73" strokeWidth="1.25">
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(45)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(90)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(135)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(180)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(225)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(270)" />
          <path d="M0-10C-22-19-28-39-15-50C-2-54 8-34 0-10Z" transform="rotate(315)" />
          <circle r="11" fill="#B99A66" />
          <circle r="5" fill="#E8D8B3" stroke="none" />
        </g>
      </svg>
      {FLOWER_PETALS.map((_, index) => (
        <span
          key={index}
          ref={(element) => {
            petalRefs.current[index] = element;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-40 h-5 w-3 -translate-x-1/2 -translate-y-1/2 rounded-[85%_12%_82%_16%] border border-[#D8C297]/75 bg-[#A85F62] opacity-0 shadow-[0_2px_6px_rgba(51,11,22,0.28)]"
        />
      ))}

      <p
        ref={hintRef}
        className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 animate-pulse whitespace-nowrap font-sans text-[10px] font-light tracking-[0.28em] text-[#FBF4E4]/85 uppercase motion-reduce:animate-none"
      >
        Tap to open
      </p>

      {/* Skip link after 1.5s */}
      {showSkip && !isAnimating && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 cursor-pointer px-4 py-2 font-sans text-[10px] tracking-[0.24em] text-[#FBF4E4]/75 uppercase transition-colors hover:text-[#D8C297] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7AA73]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
