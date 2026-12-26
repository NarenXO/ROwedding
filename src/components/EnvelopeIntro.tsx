import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAnimationContext, useSmoothScroll } from '@/providers';
import { RoyalGoldSeal } from '@/components/RoyalGoldSeal';
import { TempleRevealDecor } from '@/components/TempleRevealDecor';
import { SITE_CONTENT } from '@/data/content';

const SESSION_KEY = 'ro-wedding-envelope-opened';

const LAYER_URLS = [
  '/images/envelope/pocket-hinged.webp',
  '/images/envelope/flap-hinged.webp',
  '/images/envelope/flap-liner.webp',
  '/images/art/gopuram.webp',
  '/images/art/mandapam.webp',
  '/images/art/leaves.webp',
  '/images/art/lamp-kolam.webp',
  '/images/art/flourish-1.webp',
  '/images/art/hero-top-backdrop.webp',
  '/images/art/courtyard-wing.webp',
  '/images/art/bell-garland.webp',
  '/images/art/murugan-bust.webp',
  '/images/art/hero-arch-cutout.webp',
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
  const embroideryRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const heroPaperRef = useRef<HTMLDivElement | null>(null);
  const decorRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const rahulRef = useRef<HTMLSpanElement | null>(null);
  const wedsWrapRef = useRef<HTMLDivElement | null>(null);
  const wedsRef = useRef<HTMLSpanElement | null>(null);
  const wedsRuleLeftRef = useRef<HTMLSpanElement | null>(null);
  const wedsRuleRightRef = useRef<HTMLSpanElement | null>(null);
  const oviyaRef = useRef<HTMLSpanElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const sealGlowRef = useRef<HTMLDivElement | null>(null);
  const sealBurstRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    stop();

    LAYER_URLS.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const skipTimer = window.setTimeout(() => setShowSkip(true), 1200);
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

    document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal'));
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.45,
      ease: 'power2.out',
      onComplete: finishIntro,
    });
  }, [finishIntro, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    const overlay = overlayRef.current;
    const field = fieldRef.current;
    const embroidery = embroideryRef.current;
    const envelope = envelopeRef.current;
    const flap = flapRef.current;
    const card = cardRef.current;
    const heroPaper = heroPaperRef.current;
    const decor = decorRef.current;
    const eyebrow = eyebrowRef.current;
    const rahul = rahulRef.current;
    const wedsWrap = wedsWrapRef.current;
    const weds = wedsRef.current;
    const wedsRuleLeft = wedsRuleLeftRef.current;
    const wedsRuleRight = wedsRuleRightRef.current;
    const oviya = oviyaRef.current;
    const meta = metaRef.current;
    const seal = sealRef.current;
    const sealGlow = sealGlowRef.current;
    const sealBurst = sealBurstRef.current;
    const hint = hintRef.current;

    if (
      prefersReducedMotion ||
      layerError ||
      !overlay ||
      !field ||
      !embroidery ||
      !envelope ||
      !flap ||
      !card ||
      !heroPaper ||
      !decor ||
      !eyebrow ||
      !rahul ||
      !wedsWrap ||
      !weds ||
      !wedsRuleLeft ||
      !wedsRuleRight ||
      !oviya ||
      !meta ||
      !seal ||
      !sealGlow ||
      !sealBurst
    ) {
      document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal'));
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.5,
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

    // Step 1 — 0.00s -> 0.28s: Gentle tactile press on the shiny gold initials & hint fades
    tl.to(hint, { opacity: 0, y: 8, duration: 0.28, ease: 'power2.out' }, 0)
      .to(seal, { scale: 0.94, duration: 0.14, ease: 'power2.in' }, 0)
      .to(seal, { scale: 1, duration: 0.14, ease: 'power2.out' }, 0.14)

      // Step 2 — 0.28s -> 0.85s: Radiant gold aura blooms & glossy shine sweeps across R&O
      .to(
        sealGlow,
        { opacity: 0.95, scale: 1.38, duration: 0.42, ease: 'power2.out' },
        0.28,
      )
      .fromTo(
        sealBurst,
        { backgroundPosition: '150% 50%', opacity: 0 },
        { backgroundPosition: '-50% 50%', opacity: 1, duration: 0.56, ease: 'power2.inOut' },
        0.28,
      )
      .to(sealGlow, { opacity: 0.45, duration: 0.28, ease: 'power2.inOut' }, 0.65)

      // Step 3 — 0.85s -> 1.30s: Gold initials dissolve gracefully (no shrink, no explode)
      .to(seal, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 0.85)

      // Step 4 — 1.30s -> 2.45s: Upper temple flap hinges open 0° -> -165° on top edge
      // Midpoint -90° (1.875s) drops zIndex cleanly behind the emerging card.
      .to(
        flap,
        {
          rotationX: -165,
          duration: 1.15,
          ease: 'power2.inOut',
        },
        1.3,
      )
      .set(card, { visibility: 'visible' }, 1.5)
      .set(flap, { zIndex: 15 }, 1.88)

      // Step 5 — 2.80s -> 4.35s (0.35s calm pause after flap opens):
      // Invitation slides smoothly upward 110% out of the pocket while envelope stays grounded.
      .to(
        card,
        {
          yPercent: -110,
          duration: 1.55,
          ease: 'power4.out',
        },
        2.8,
      )

      // Step 6 — 4.33s: Pixel-exact handoff to viewport-level decorated reveal sheet
      // so the envelope can independently drift downward 80px and fade to opacity 0.2.
      .call(
        () => {
          const rect = card.getBoundingClientRect();
          gsap.set(heroPaper, {
            display: 'block',
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            borderRadius: 6,
            opacity: 1,
          });
          gsap.set(card, { opacity: 0 });
        },
        [],
        4.33,
      )

      // Step 7 — 4.35s -> 5.20s: Envelope settles down +80px & fades to 0.2;
      // background shifts deep maroon -> warm ivory; decorated temple reveal sheet fills viewport.
      .to(
        envelope,
        {
          y: 80,
          opacity: 0.2,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        4.35,
      )
      .to(embroidery, { opacity: 0, duration: 0.85, ease: 'power2.inOut' }, 4.35)
      .to(
        field,
        {
          backgroundColor: '#FBF4E4',
          backgroundImage: 'none',
          duration: 0.85,
          ease: 'power2.inOut',
        },
        4.35,
      )
      .to(
        heroPaper,
        {
          left: 0,
          top: 0,
          width: () => window.innerWidth,
          height: () => window.innerHeight,
          borderRadius: 0,
          duration: 0.85,
          ease: 'power3.inOut',
        },
        4.35,
      )
      // Fade in the rich temple side borders, mandapam, gopurams, garlands, and brass lamps
      .fromTo(
        decor,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.05, ease: 'power2.out' },
        4.7,
      )

      // Step 8 — Unhurried cursive handwriting write-on animation: "Rahul Weds Oviya"
      .fromTo(
        eyebrow,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        5.15,
      )
      .fromTo(
        rahul,
        { clipPath: 'inset(-18% 100% -24% -6%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -8% -24% -6%)', opacity: 1, duration: 1.1, ease: 'power1.inOut' },
        5.45,
      )
      .set(wedsWrap, { opacity: 1 }, 6.62)
      .fromTo(
        [wedsRuleLeft, wedsRuleRight],
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
        6.64,
      )
      .fromTo(
        weds,
        { clipPath: 'inset(-18% 100% -24% -8%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -10% -24% -8%)', opacity: 1, duration: 0.7, ease: 'power1.inOut' },
        6.65,
      )
      .fromTo(
        oviya,
        { clipPath: 'inset(-18% 100% -24% -6%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -8% -24% -6%)', opacity: 1, duration: 1.1, ease: 'power1.inOut' },
        7.45,
      )
      .fromTo(
        meta,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        8.55,
      )

      // Step 9 — Generous calm reading hold (1.4s), then unhurried crossfade into HeroSection
      .call(() => document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal')), [], 10.65)
      .to(envelope, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 10.45)
      .to(heroPaper, { opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 10.68)
      .to(overlay, { opacity: 0, duration: 1.0, ease: 'power2.inOut' }, 10.72);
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
      {/* Deep maroon velvet backdrop that shifts smoothly to warm ivory */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="envelope-intro-field pointer-events-none absolute inset-0"
      />
      <div
        ref={embroideryRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-12"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: 'min(100vw, 780px) auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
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
          aria-label="Open wedding invitation"
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          className="envelope-hinged-stage cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FFD86A]"
        >
          <div ref={envelopeRef} className="relative h-full w-full will-change-[transform,opacity]">
            {/* 1. Deep velvet envelope interior cavity (revealed when top flap lifts) */}
            <div
              aria-hidden="true"
              className="envelope-interior pointer-events-none absolute inset-x-0 top-0 z-10 h-[32%] overflow-hidden"
            >
              <div className="envelope-interior-liner absolute inset-[2px] border border-[#C7AA73]/30" />
            </div>

            {/* 2. Decorated warm ivory cotton invitation card tucked inside the pocket */}
            <div
              ref={cardRef}
              aria-hidden="true"
              className="envelope-invitation-card pointer-events-none invisible absolute right-[4.5%] left-[4.5%] top-[21.5%] z-20 h-[72%] overflow-hidden will-change-transform"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.18]"
                style={{
                  backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
                  backgroundSize: '180px 180px',
                  backgroundPosition: 'center',
                }}
              />
              <div className="absolute inset-[8px] border border-[#C7AA73]/55 sm:inset-[10px]" />
              <div className="absolute inset-[13px] border border-[#9A7137]/28 sm:inset-[15px]" />
              {/* Subtle hanging garland & top temple motif glimpsed as the card glides out */}
              <img
                src="/images/art/leaves.webp"
                alt=""
                draggable={false}
                className="absolute top-0 left-[-6%] w-[46%] object-contain opacity-75"
              />
              <img
                src="/images/art/leaves.webp"
                alt=""
                draggable={false}
                className="absolute top-0 right-[-6%] w-[46%] -scale-x-100 object-contain opacity-75"
              />
              <div className="relative z-10 flex flex-col items-center pt-5 sm:pt-7">
                <div className="flex items-center gap-2 text-[#9A7137]/85">
                  <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#9A7137]/65 sm:w-9" />
                  <svg width="16" height="10" viewBox="0 0 24 14" fill="none">
                    <path d="M2 7L5 4L8 7L5 10Z" stroke="currentColor" strokeWidth="1" />
                    <path
                      d="M12 1.5C13.8 4 13.8 6.5 12 8.5C10.2 6.5 10.2 4 12 1.5Z"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <path d="M16 7L19 4L22 7L19 10Z" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#9A7137]/65 sm:w-9" />
                </div>
              </div>
            </div>

            {/* 3. Intact lower envelope pocket wall (original embroidery, kolam, borders, paper texture) */}
            <img
              src="/images/envelope/pocket-hinged.webp"
              alt=""
              onError={() => setLayerError(true)}
              draggable={false}
              className="pointer-events-none absolute inset-0 z-30 h-full w-full object-fill drop-shadow-[0_26px_48px_rgba(12,3,6,0.65)]"
            />

            {/* 4. Hinged top temple flap (rotates 0° -> -165° on top edge, ivory silk liner on back face) */}
            <div
              ref={flapRef}
              className="envelope-hinged-flap pointer-events-none absolute inset-x-0 top-0 z-40 h-[23.479%] will-change-transform"
            >
              <img
                src="/images/envelope/flap-hinged.webp"
                alt=""
                onError={() => setLayerError(true)}
                draggable={false}
                className="envelope-flap-face absolute inset-0 h-full w-full object-fill drop-shadow-[0_10px_16px_rgba(10,2,5,0.45)]"
              />
              <img
                src="/images/envelope/flap-liner.webp"
                alt=""
                draggable={false}
                className="envelope-flap-back absolute inset-0 h-full w-full object-fill"
              />
            </div>

            {/* 5. Floating shiny Royal Gold cursive initials ("R & O") — NO circle */}
            <RoyalGoldSeal
              ref={sealRef}
              glowRef={sealGlowRef}
              burstShineRef={sealBurstRef}
            />
          </div>
        </div>
      )}

      {/* Viewport-level temple-framed invitation sheet with cursive handwriting animation */}
      <div
        ref={heroPaperRef}
        aria-hidden="true"
        className="envelope-hero-paper pointer-events-none fixed hidden z-[55] overflow-hidden will-change-[left,top,width,height,border-radius,opacity]"
      >
        <div ref={decorRef} className="absolute inset-0 opacity-0 will-change-[transform,opacity]">
          <TempleRevealDecor />
        </div>

        {/* Centered big cursive calligraphy: "Rahul Weds Oviya" written left-to-right */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-8 text-center">
          <p
            ref={eyebrowRef}
            className="mb-4 font-sans text-[10px] font-medium tracking-[0.34em] text-[#8F6526] uppercase opacity-0 sm:mb-5 sm:text-xs"
          >
            {SITE_CONTENT.families.eyebrow} Our Families
          </p>

          <div className="flex flex-col items-center">
            <span
              ref={rahulRef}
              className="calligraphy-write block px-5 pb-1 font-script text-[clamp(4.2rem,15.5vw,7.4rem)] leading-[0.98] text-[#4A121D] opacity-0 [text-shadow:0_2px_16px_rgba(255,250,236,0.92)]"
            >
              {SITE_CONTENT.couple.groomShort}
            </span>

            <div
              ref={wedsWrapRef}
              className="my-2 flex items-center justify-center gap-3 opacity-0 sm:my-3 sm:gap-5"
            >
              <span
                ref={wedsRuleLeftRef}
                className="h-px w-9 origin-right bg-gradient-to-l from-[#9A7137]/80 to-transparent sm:w-16"
              />
              <span
                ref={wedsRef}
                className="calligraphy-write block px-3 font-script text-[clamp(2.3rem,7.2vw,3.6rem)] leading-[1.08] text-[#9A7137] [text-shadow:0_1px_12px_rgba(255,250,236,0.92)]"
              >
                {SITE_CONTENT.hero.scriptWord}
              </span>
              <span
                ref={wedsRuleRightRef}
                className="h-px w-9 origin-left bg-gradient-to-r from-[#9A7137]/80 to-transparent sm:w-16"
              />
            </div>

            <span
              ref={oviyaRef}
              className="calligraphy-write block px-5 pb-1 font-script text-[clamp(4.2rem,15.5vw,7.4rem)] leading-[0.98] text-[#4A121D] opacity-0 [text-shadow:0_2px_16px_rgba(255,250,236,0.92)]"
            >
              {SITE_CONTENT.couple.brideShort}
            </span>
          </div>

          <div
            ref={metaRef}
            className="mt-5 flex flex-col items-center opacity-0 sm:mt-7"
          >
            <img
              src="/images/art/flourish-1.webp"
              alt=""
              draggable={false}
              className="h-7 w-auto object-contain opacity-90 sm:h-8"
            />
            <p className="mt-2 font-sans text-[11px] font-semibold tracking-[0.28em] text-[#4A121D] uppercase sm:text-xs">
              {SITE_CONTENT.venue.weddingDate}
            </p>
            <p className="mt-1 font-display text-sm italic tracking-[0.06em] text-[#765523] sm:text-base">
              {SITE_CONTENT.opening.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Tap hint positioned cleanly below the envelope frame */}
      <p
        ref={hintRef}
        className="envelope-tap-hint fixed left-1/2 z-40 -translate-x-1/2 animate-pulse whitespace-nowrap font-sans text-[10px] font-light tracking-[0.3em] text-[#FBF4E4]/85 uppercase motion-reduce:animate-none"
      >
        Tap the initials to open
      </p>

      {/* Skip link after 1.2s */}
      {showSkip && !isAnimating && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 cursor-pointer px-4 py-2 font-sans text-[10px] tracking-[0.26em] text-[#E4D1A8]/80 uppercase transition-colors hover:text-[#FFF5C6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD86A]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
