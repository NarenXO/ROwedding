import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { INVITATION_ASSETS } from '@/data/assets';
import { useAnimationContext, useAudio, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';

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

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const patternGoldRef = useRef<HTMLDivElement | null>(null);
  const topFlapRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const burstRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    stop();

    [INVITATION_ASSETS.templeArchFrame.src, INVITATION_ASSETS.mandapam.src].forEach((src) => {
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
    const patternGold = patternGoldRef.current;
    const topFlap = topFlapRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const bottomPanel = bottomPanelRef.current;
    const seal = sealRef.current;
    const burst = burstRef.current;
    const hint = hintRef.current;

    if (
      prefersReducedMotion ||
      !overlay ||
      !field ||
      !envelope ||
      !patternGold ||
      !topFlap ||
      !leftPanel ||
      !rightPanel ||
      !bottomPanel ||
      !seal ||
      !burst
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

    // 0.0s: Seal glows, lifts 4px, fades to 0 (0.8s)
    tl.to(hint, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0)
      .to(
        seal,
        {
          y: -4,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        0,
      )
      // 0.4s: Gold light traces the pattern (1.0s)
      .fromTo(
        patternGold,
        { opacity: 0.15 },
        { opacity: 0.85, duration: 1.0, ease: 'power2.inOut' },
        0.4,
      )
      // 0.9s: Top flap rotates up (rotateX, 1.3s)
      .to(
        topFlap,
        {
          rotateX: 180,
          duration: 1.3,
          ease: 'power2.inOut',
        },
        0.9,
      )
      // 1.2s: Side & bottom panels slide outward 22% and fade
      .to(leftPanel, { xPercent: -22, opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 1.2)
      .to(rightPanel, { xPercent: 22, opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 1.2)
      .to(bottomPanel, { yPercent: 22, opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 1.2)
      // 1.4s: Warm golden light bursts from centre (scale 0.2 -> 3, opacity 0 -> 1 -> 0)
      .fromTo(
        burst,
        { scale: 0.2, opacity: 0 },
        { scale: 1.8, opacity: 1, duration: 1.0, ease: 'power2.out' },
        1.4,
      )
      .to(burst, { scale: 3, opacity: 0, duration: 1.1, ease: 'power2.in' }, 2.4)
      // 2.4s: Light washes the screen to warm ivory
      .to(
        field,
        {
          backgroundColor: '#FBF4E4',
          duration: 1.0,
          ease: 'power2.inOut',
        },
        2.4,
      )
      .to(envelope, { opacity: 0, duration: 0.7, ease: 'power2.out' }, 2.4)
      // 3.0s -> 4.5s: Hero fades up from the light
      .to(
        overlay,
        {
          opacity: 0,
          duration: 1.5,
          ease: 'power2.out',
        },
        3.0,
      );
  }, [finishIntro, isAnimating, play, prefersReducedMotion]);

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
      {/* Deep burgundy-brown field + top warm light + vignette */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#2A080F]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(75% 55% at 50% 15%, rgba(232, 197, 71, 0.16) 0%, transparent 65%), radial-gradient(90% 90% at 50% 50%, transparent 45%, rgba(16, 2, 5, 0.65) 100%)',
        }}
      />

      {/* Warm golden centre light burst */}
      <div
        ref={burstRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-0 will-change-transform"
        style={{
          zIndex: 35,
          background:
            'radial-gradient(circle, rgba(251, 244, 228, 0.95) 0%, rgba(232, 197, 71, 0.65) 38%, transparent 72%)',
        }}
      />

      {/* Tall Portrait Burgundy Envelope (~92% width, max 420px) */}
      <div
        ref={envelopeRef}
        role="button"
        tabIndex={0}
        aria-label="Open invitation"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        className="relative z-20 aspect-[3/4] w-[92%] max-w-[420px] cursor-pointer overflow-hidden rounded-lg border border-[#C59B38]/45 bg-[#3B0D16] shadow-[0_24px_60px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#E8C547]"
        style={{ perspective: '1200px' }}
      >
        {/* Lighter gold-lined inner liner */}
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded border border-[#C59B38]/35 bg-[#F5E8CE]/15"
        />

        {/* Embossed floral relief pattern overlay */}
        <div
          ref={patternGoldRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-screen"
          style={{
            backgroundImage: "url('/images/envelope/pattern.webp')",
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* Left X-fold panel */}
        <div
          ref={leftPanelRef}
          aria-hidden="true"
          className="absolute inset-0 z-10 border-r border-[#C59B38]/40 bg-[#3B0D16]/95 will-change-transform"
          style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
        />

        {/* Right X-fold panel */}
        <div
          ref={rightPanelRef}
          aria-hidden="true"
          className="absolute inset-0 z-10 border-l border-[#C59B38]/40 bg-[#3B0D16]/95 will-change-transform"
          style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}
        />

        {/* Bottom X-fold panel */}
        <div
          ref={bottomPanelRef}
          aria-hidden="true"
          className="absolute inset-0 z-20 border-t border-[#C59B38]/45 bg-[#42101A]/95 will-change-transform"
          style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }}
        />

        {/* Top X-fold flap (rotates up on rotateX) */}
        <div
          ref={topFlapRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-30 h-1/2 origin-top will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="h-full w-full border-b border-[#C59B38]/55 bg-[#4A121D]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          />
        </div>

        {/* Rose-gold / blush wax seal at centre */}
        <div
          ref={sealRef}
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2CEC9]/70 bg-gradient-to-br from-[#E2B2AC] via-[#D8A39D] to-[#B77B75] shadow-[0_8px_22px_rgba(0,0,0,0.45)] will-change-transform"
        >
          <span className="font-display text-xs font-semibold tracking-[0.08em] text-[#4A121D]">
            R &amp; O
          </span>
        </div>
      </div>

      {/* Tap to open hint */}
      <p
        ref={hintRef}
        className="relative z-20 mt-6 animate-pulse font-sans text-[10px] font-light tracking-[0.28em] text-[#FBF4E4]/80 uppercase motion-reduce:animate-none"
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
