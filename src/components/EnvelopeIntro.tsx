import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';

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

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [isAnimating, setIsAnimating] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [layerError, setLayerError] = useState(false);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const backRef = useRef<HTMLImageElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const linerRef = useRef<HTMLImageElement | null>(null);
  const leftRef = useRef<HTMLImageElement | null>(null);
  const rightRef = useRef<HTMLImageElement | null>(null);
  const bottomRef = useRef<HTMLImageElement | null>(null);
  const sealRef = useRef<HTMLImageElement | null>(null);
  const cardRef = useRef<HTMLImageElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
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
    document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal'));
    start();
    setIsVisible(false);
    onComplete?.();
  }, [onComplete, start]);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();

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
  }, [finishIntro, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    const overlay = overlayRef.current;
    const field = fieldRef.current;
    const envelope = envelopeRef.current;
    const back = backRef.current;
    const flap = flapRef.current;
    const liner = linerRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const bottom = bottomRef.current;
    const seal = sealRef.current;
    const card = cardRef.current;
    const hint = hintRef.current;
    const glow = glowRef.current;

    if (
      prefersReducedMotion ||
      layerError ||
      !overlay ||
      !field ||
      !envelope ||
      !back ||
      !flap ||
      !liner ||
      !left ||
      !right ||
      !bottom ||
      !seal ||
      !card ||
      !glow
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

    // Completely different reveal: hold the envelope flat, burst the seal, dissolve the layers, then hand the card to the hero.
    tl.to(hint, { opacity: 0, y: 10, duration: 0.28, ease: 'power2.out' }, 0)
      .to(seal, { scale: 1.12, duration: 0.34, ease: 'sine.inOut' }, 0.06)
      .to(seal, { scale: 0.78, opacity: 0, duration: 0.32, ease: 'power2.in' }, 0.4)
      .to(glow, { opacity: 0.95, scale: 1.35, duration: 0.58, ease: 'power3.out' }, 0.34)
      .to(glow, { opacity: 0, scale: 2.2, duration: 0.72, ease: 'power2.in' }, 0.92)
      .to([back, liner, left, right, bottom, flap], { opacity: 0, duration: 0.48, ease: 'power2.inOut' }, 0.78)
      .set(card, { zIndex: 60 }, 0.8)
      .fromTo(
        card,
        { yPercent: 2, scale: 0.88, opacity: 0.58, rotation: 0 },
        { yPercent: -2, scale: 1.08, opacity: 1, rotation: 0, duration: 0.9, ease: 'power3.out' },
        0.82,
      )
      .call(() => document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal')), [], 1.62)
      .to(card, { y: '-9vh', scale: 1.48, opacity: 0, duration: 0.82, ease: 'power3.in' }, 1.7)
      .to(envelope, { scale: 1.05, duration: 0.82, ease: 'power2.out' }, 1.7)
      .to(field, { backgroundColor: '#38111B', duration: 0.7, ease: 'power2.out' }, 1.7)
      .to(overlay, { opacity: 0, duration: 0.72, ease: 'power2.out' }, 2.08);
  }, [finishIntro, isAnimating, layerError, prefersReducedMotion]);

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
        className="envelope-intro-field pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-12"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: 'min(100vw, 780px) auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1D080E]/20"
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
              ref={backRef}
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
              className="envelope-layer envelope-seal pointer-events-none absolute inset-0 z-[60] h-full w-full will-change-transform"
            />
          </div>
        </div>
      )}

      <div ref={glowRef} aria-hidden="true" className="envelope-reveal-glow pointer-events-none absolute inset-0 z-20" />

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
