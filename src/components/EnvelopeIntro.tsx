import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';
import { SITE_CONTENT } from '@/data/content';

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
  const templeRevealRef = useRef<HTMLDivElement | null>(null);
  const templeCopyRef = useRef<HTMLDivElement | null>(null);
  const templeMetaRef = useRef<HTMLDivElement | null>(null);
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
    const templeReveal = templeRevealRef.current;
    const templeCopy = templeCopyRef.current;
    const templeMeta = templeMetaRef.current;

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
      !glow ||
      !templeReveal ||
      !templeCopy ||
      !templeMeta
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

    // Full-page temple reveal: the envelope dissolves into a sacred wedding scene instead of exposing the small printed card.
    tl.to(hint, { opacity: 0, y: 10, duration: 0.28, ease: 'power2.out' }, 0)
      .to(seal, { scale: 1.12, duration: 0.34, ease: 'sine.inOut' }, 0.06)
      .to(seal, { scale: 0.78, opacity: 0, duration: 0.32, ease: 'power2.in' }, 0.4)
      .to(glow, { opacity: 0.95, scale: 1.35, duration: 0.58, ease: 'power3.out' }, 0.34)
      .to(glow, { opacity: 0, scale: 2.2, duration: 0.72, ease: 'power2.in' }, 0.92)
      .to([back, liner, left, right, bottom, flap, seal, card], { opacity: 0, duration: 0.42, ease: 'power2.inOut' }, 0.72)
      .fromTo(templeReveal, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, 0.82)
      .fromTo(templeCopy, { opacity: 0, y: 28, scale: 0.88 }, { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'back.out(1.25)' }, 1.08)
      .fromTo(templeMeta, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.72, ease: 'power2.out' }, 1.48)
      .call(() => document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal')), [], 2.68)
      .to(templeReveal, { opacity: 0, scale: 1.02, duration: 0.72, ease: 'power2.inOut' }, 3.02)
      .to(envelope, { scale: 1.02, duration: 0.72, ease: 'power2.out' }, 3.02)
      .to(field, { opacity: 0, duration: 0.72, ease: 'power2.out' }, 3.02)
      .to(overlay, { opacity: 0, duration: 0.72, ease: 'power2.out' }, 3.18);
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

      <div ref={templeRevealRef} aria-hidden="true" className="temple-wedding-reveal pointer-events-none absolute inset-0 z-[70]">
        <img
          src="/images/illustrations/hero-temple.webp"
          alt=""
          className="temple-wedding-reveal-art absolute inset-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <div ref={templeCopyRef} className="temple-wedding-reveal-copy absolute inset-x-0 top-[43%] flex -translate-y-1/2 flex-col items-center text-center">
          <p className="mb-1 font-sans text-[9px] font-medium tracking-[0.4em] text-[#8F6526] uppercase sm:text-xs">A sacred beginning</p>
          <h1 className="font-script text-[clamp(4.4rem,18vw,10rem)] leading-[0.72] text-[#4A121D] drop-shadow-[0_2px_10px_rgba(255,248,236,0.92)]">
            <span className="block">{SITE_CONTENT.couple.groomShort}</span>
            <span className="my-3 block font-display text-[clamp(1.15rem,4vw,2rem)] italic leading-none text-[#9A7137]">{SITE_CONTENT.hero.scriptWord}</span>
            <span className="block">{SITE_CONTENT.couple.brideShort}</span>
          </h1>
        </div>
        <div ref={templeMetaRef} className="temple-wedding-reveal-meta absolute inset-x-0 bottom-[9%] flex flex-col items-center text-center">
          <span className="mb-2 h-px w-16 bg-[#B99A66]/70" />
          <p className="font-sans text-[10px] font-medium tracking-[0.32em] text-[#4A121D] uppercase sm:text-xs">18 February 2027</p>
          <p className="mt-1 font-display text-sm italic text-[#8F6526] sm:text-base">With the blessings of our families</p>
        </div>
      </div>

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
