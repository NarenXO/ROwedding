import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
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

const playPaperRustle = (): void => {
  if (typeof window === 'undefined') return;
  try {
    const rustle = new Audio('/audio/paper.mp3');
    rustle.volume = 0.35;
    void rustle.play().catch(() => {
      // Skip silently if /audio/paper.mp3 is not present
    });
  } catch {
    // Ignore audio errors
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
  const envelopeGroupRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Lock Lenis scroll while intro is active & preload hero art
  useEffect(() => {
    if (!isVisible) return;
    stop();

    [INVITATION_ASSETS.templeArchFrame.src, INVITATION_ASSETS.mandapam.src].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const skipTimer = window.setTimeout(() => {
      setShowSkip(true);
    }, 1500);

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
    const envelopeGroup = envelopeGroupRef.current;
    const flap = flapRef.current;
    const seal = sealRef.current;
    const card = cardRef.current;
    const hint = hintRef.current;
    const eyebrow = eyebrowRef.current;

    if (prefersReducedMotion || !overlay || !field || !envelopeGroup || !flap || !seal || !card) {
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

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    // t0.0: Hint, eyebrow & wax seal soften and fade
    tl.to([hint, eyebrow], { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .to(seal, { opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.out' }, 0)
      // t0.4: Flap rotates open (rotateX 0 -> 180deg, 1.1s) + soft paper rustle
      .call(playPaperRustle, undefined, 0.4)
      .to(
        flap,
        {
          rotateX: 180,
          duration: 1.1,
          ease: 'power2.inOut',
        },
        0.4,
      )
      // t1.4: Card slides up out of pocket (translateY -60%)
      .to(
        card,
        {
          yPercent: -60,
          duration: 0.9,
          ease: 'power3.out',
        },
        1.4,
      )
      // t2.2: Card scales up toward camera, envelope drops away (+12vh), field shifts to ivory
      .to(
        envelopeGroup,
        {
          y: '12vh',
          opacity: 0,
          duration: 0.95,
          ease: 'power2.in',
        },
        2.2,
      )
      .to(
        card,
        {
          scale: 2.2,
          yPercent: -25,
          duration: 1.0,
          ease: 'power2.inOut',
        },
        2.2,
      )
      .to(
        field,
        {
          backgroundColor: '#FBF6EA',
          duration: 1.0,
          ease: 'power2.inOut',
        },
        2.2,
      )
      // t3.2: Cross-fade into Hero already mounted beneath
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        3.2,
      );
  }, [finishIntro, isAnimating, play, prefersReducedMotion]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  };

  if (!isVisible) return null;

  const { couple, hero } = SITE_CONTENT;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      {/* Maroon field with soft gold lamp glow */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#5A0F1C]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 50% at 50% 45%, rgba(232, 197, 71, 0.2) 0%, rgba(197, 155, 56, 0.05) 50%, transparent 78%)',
        }}
      />

      {/* Eyebrow above envelope */}
      <p
        ref={eyebrowRef}
        className="relative z-10 mb-7 font-sans text-[10px] font-medium tracking-[0.28em] text-[#E8C547] uppercase"
      >
        YOU ARE INVITED
      </p>

      {/* Interactive Envelope */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Open invitation"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        className="relative z-10 flex w-[78%] max-w-[360px] cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E8C547]"
        style={{ perspective: '1000px' }}
      >
        {/* Card inside pocket (scales independently on t2.2) */}
        <div
          ref={cardRef}
          className="relative z-10 flex aspect-[4/3] w-[90%] flex-col items-center justify-center rounded-[4px] border border-[#C59B38]/40 bg-[#FBF6EA] px-4 text-center shadow-[0_12px_32px_rgba(0,0,0,0.28)] will-change-transform"
        >
          <p className="font-display text-xl leading-tight font-medium text-[#3D161E]">
            {couple.groomFull}
          </p>
          <span className="my-1 font-script text-xl text-[#C59B38]">{hero.scriptWord}</span>
          <p className="font-display text-xl leading-tight font-medium text-[#3D161E]">
            {couple.brideFull}
          </p>
        </div>

        {/* Envelope Body + 3D Flap + Wax Seal */}
        <div
          ref={envelopeGroupRef}
          className="relative -mt-[68%] aspect-[4/3] w-full will-change-transform"
        >
          {/* Back face / patterned ivory liner */}
          <div className="absolute inset-0 rounded-md border border-[#C59B38]/45 bg-[#F3E9D2] shadow-[0_20px_50px_rgba(0,0,0,0.45)]" />

          {/* Pocket front */}
          <div
            className="absolute inset-0 z-20 rounded-md border border-[#C59B38]/40 bg-[#FBF6EA]"
            style={{
              clipPath: 'polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)',
            }}
          />

          {/* Top Flap (3D rotateX) */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 z-30 h-[56%] origin-top will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="h-full w-full border-t border-[#C59B38]/50 bg-[#F7EEDB]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />
          </div>

          {/* Gold Wax Seal with R & O monogram */}
          <div
            ref={sealRef}
            className="absolute top-[48%] left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8C547]/80 bg-[#C59B38] shadow-[0_6px_16px_rgba(0,0,0,0.35)] will-change-transform"
          >
            <span className="font-display text-[11px] font-semibold tracking-[0.06em] text-[#5A0F1C]">
              R &amp; O
            </span>
          </div>
        </div>
      </div>

      {/* Tap to open hint */}
      <p
        ref={hintRef}
        className="relative z-10 mt-7 animate-pulse font-sans text-[10px] font-light tracking-[0.26em] text-[#FBF6EA]/85 uppercase motion-reduce:animate-none"
      >
        Tap to open
      </p>

      {/* Skip link after 1.5s */}
      {showSkip && !isAnimating && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 cursor-pointer px-4 py-2 font-sans text-[10px] tracking-[0.24em] text-[#FBF6EA]/70 uppercase transition-colors hover:text-[#E8C547] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C547]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
