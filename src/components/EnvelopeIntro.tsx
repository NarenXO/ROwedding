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
  '/images/art/journey-corner.webp',
  '/images/art/journey-border.webp',
  '/images/art/journey-bg-heritage.webp',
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

const GOLDEN_MOTES = [
  { top: '16%', left: '14%', size: 4, delay: '0s', duration: '7.2s' },
  { top: '24%', left: '82%', size: 3, delay: '1.1s', duration: '8.4s' },
  { top: '38%', left: '10%', size: 3, delay: '2.3s', duration: '6.8s' },
  { top: '48%', left: '89%', size: 4, delay: '0.6s', duration: '8.0s' },
  { top: '66%', left: '13%', size: 3, delay: '1.8s', duration: '7.6s' },
  { top: '72%', left: '85%', size: 3, delay: '3.0s', duration: '8.8s' },
  { top: '82%', left: '22%', size: 4, delay: '1.4s', duration: '7.4s' },
  { top: '19%', left: '66%', size: 2.5, delay: '2.6s', duration: '9.0s' },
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
  const sanctuaryRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const expandSheetRef = useRef<HTMLDivElement | null>(null);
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

    // Decode all images off the main thread before interaction so opening has zero decode jank
    LAYER_URLS.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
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
    const sanctuary = sanctuaryRef.current;
    const envelope = envelopeRef.current;
    const flap = flapRef.current;
    const card = cardRef.current;
    const expandSheet = expandSheetRef.current;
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
      !sanctuary ||
      !envelope ||
      !flap ||
      !card ||
      !expandSheet ||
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

    // Step 1 — Gentle tactile press on the shiny gold initials & hint fades
    tl.to(hint, { opacity: 0, y: 8, duration: 0.28, ease: 'power2.out' }, 0)
      .to(seal, { scale: 0.94, duration: 0.14, ease: 'power2.in' }, 0)
      .to(seal, { scale: 1, duration: 0.14, ease: 'power2.out' }, 0.14)

      // Step 2 — Radiant gold aura blooms (zero blur-filter repaint) & shine sweeps across R&O
      .to(
        sealGlow,
        { opacity: 0.92, scale: 1.32, duration: 0.42, ease: 'power2.out' },
        0.28,
      )
      .fromTo(
        sealBurst,
        { backgroundPosition: '150% 50%', opacity: 0 },
        { backgroundPosition: '-50% 50%', opacity: 1, duration: 0.56, ease: 'power2.inOut' },
        0.28,
      )
      .to(sealGlow, { opacity: 0.42, duration: 0.28, ease: 'power2.inOut' }, 0.65)

      // Step 3 — Gold initials dissolve gracefully
      .to(seal, { opacity: 0, duration: 0.42, ease: 'power2.inOut' }, 0.85)

      // Step 4 — Upper temple flap hinges smoothly 0° -> -165° on GPU 3D layer (no drop-shadow filter!)
      .to(
        flap,
        {
          rotationX: -165,
          duration: 1.1,
          ease: 'power2.inOut',
        },
        1.25,
      )
      .set(card, { visibility: 'visible' }, 1.45)
      .set(flap, { zIndex: 15 }, 1.8)

      // Step 5 — Invitation card glides upward smoothly out of the pocket
      .to(
        card,
        {
          yPercent: -110,
          duration: 1.5,
          ease: 'power4.out',
        },
        2.65,
      )

      // Step 6 — Pure GPU-transform handoff to expanding full-screen ivory sheet
      // ZERO left/top/width/height layout thrashing!
      .call(
        () => {
          const rect = card.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          gsap.set(expandSheet, {
            display: 'block',
            transformOrigin: '0 0',
            x: rect.left,
            y: rect.top,
            scaleX: rect.width / Math.max(1, vw),
            scaleY: rect.height / Math.max(1, vh),
            opacity: 1,
          });
          gsap.set(card, { opacity: 0 });
        },
        [],
        4.12,
      )

      // Step 7 — GPU-only scale expansion + opacity crossfade of dark velvet sanctuary over static ivory base
      .to(
        envelope,
        {
          y: 72,
          opacity: 0.16,
          duration: 0.82,
          ease: 'power2.inOut',
        },
        4.14,
      )
      .to(sanctuary, { opacity: 0, duration: 0.78, ease: 'power2.inOut' }, 4.14)
      .to(field, { opacity: 0, duration: 0.82, ease: 'power2.inOut' }, 4.14)
      .to(
        expandSheet,
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.82,
          ease: 'power3.inOut',
        },
        4.14,
      )
      .set(heroPaper, { display: 'block', opacity: 1 }, 4.52)
      .to(expandSheet, { opacity: 0, duration: 0.3, ease: 'power2.out' }, 4.65)
      // Fade in pre-decoded temple side borders, mandapam, gopurams, garlands, and brass lamps
      .fromTo(
        decor,
        { opacity: 0, scale: 1.025 },
        { opacity: 1, scale: 1, duration: 1.0, ease: 'power2.out' },
        4.55,
      )

      // Step 8 — Unhurried cursive handwriting write-on animation: "Rahul Weds Oviya"
      .fromTo(
        eyebrow,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        5.0,
      )
      .fromTo(
        rahul,
        { clipPath: 'inset(-18% 100% -24% -6%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -8% -24% -6%)', opacity: 1, duration: 1.1, ease: 'power1.inOut' },
        5.3,
      )
      .set(wedsWrap, { opacity: 1 }, 6.47)
      .fromTo(
        [wedsRuleLeft, wedsRuleRight],
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.65, ease: 'power2.out' },
        6.49,
      )
      .fromTo(
        weds,
        { clipPath: 'inset(-18% 100% -24% -8%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -10% -24% -8%)', opacity: 1, duration: 0.7, ease: 'power1.inOut' },
        6.5,
      )
      .fromTo(
        oviya,
        { clipPath: 'inset(-18% 100% -24% -6%)', opacity: 0.92 },
        { clipPath: 'inset(-18% -8% -24% -6%)', opacity: 1, duration: 1.1, ease: 'power1.inOut' },
        7.3,
      )
      .fromTo(
        meta,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        8.4,
      )

      // Step 9 — Generous calm reading hold, then unhurried crossfade into HeroSection
      .call(() => document.dispatchEvent(new CustomEvent('ro-wedding-hero-reveal')), [], 10.45)
      .to(envelope, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 10.25)
      .to(heroPaper, { opacity: 0, duration: 0.95, ease: 'power2.inOut' }, 10.48)
      .to(overlay, { opacity: 0, duration: 0.95, ease: 'power2.inOut' }, 10.52);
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
      className="fixed inset-0 overflow-hidden bg-[#FBF4E4] select-none"
      style={{ zIndex: 'var(--z-modal)' }}
    >
      {/* Pure GPU-opacity velvet spotlight field sitting over static warm ivory base */}
      <div
        ref={fieldRef}
        aria-hidden="true"
        className="envelope-intro-field pointer-events-none absolute inset-0 will-change-[opacity]"
      />

      {/* Rich royal champagne-ivory silk sanctuary framing ALL 4 visible open margins around the envelope */}
      <div
        ref={sanctuaryRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-[opacity]"
      >
        {/* Subtle fine gold & burgundy frame around the viewport */}
        <div className="absolute inset-2.5 border border-[#9E7432]/40 sm:inset-4" />
        <div className="absolute inset-3.5 border border-[#502325]/18 sm:inset-5.5" />

        {/* Carved burgundy-and-gold temple pillar corners cleanly visible on all 4 sides */}
        <picture className="absolute top-2 left-2 block w-[74px] opacity-90 sm:top-3.5 sm:left-3.5 sm:w-[122px]">
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
        <picture className="absolute top-2 right-2 block w-[74px] -scale-x-100 opacity-90 sm:top-3.5 sm:right-3.5 sm:w-[122px]">
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
        <picture className="absolute bottom-2 left-2 block w-[74px] -scale-y-100 opacity-90 sm:bottom-3.5 sm:left-3.5 sm:w-[122px]">
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
        <picture className="absolute right-2 bottom-2 block w-[74px] -scale-x-100 -scale-y-100 opacity-90 sm:right-3.5 sm:bottom-3.5 sm:w-[122px]">
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>

        {/* Slender repeating vertical kalasam temple borders along the left & right edges */}
        <span
          className="absolute inset-y-0 left-0 mx-2 my-20 w-[13px] opacity-45 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[20px]"
          style={{
            backgroundImage: 'url(/images/art/journey-border.webp)',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'center top',
            backgroundSize: '100% auto',
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          }}
        />
        <span
          className="absolute inset-y-0 right-0 mx-2 my-20 w-[13px] -scale-x-100 opacity-45 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[20px]"
          style={{
            backgroundImage: 'url(/images/art/journey-border.webp)',
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'center top',
            backgroundSize: '100% auto',
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          }}
        />

        {/* Top margin royal eyebrow sitting visibly above the floating envelope */}
        <div className="absolute inset-x-0 top-[6.5%] flex flex-col items-center text-center sm:top-[6%]">
          <p className="font-sans text-[10px] font-semibold tracking-[0.34em] text-[#7A5421] uppercase sm:text-[11px]">
            With the blessings of our families
          </p>
          <div className="mt-2 flex items-center gap-2.5 text-[#9E7432]">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9E7432]/70 sm:w-14" />
            <span className="font-display text-sm italic tracking-[0.14em] text-[#502325]">
              Rahul &amp; Oviya
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#9E7432]/70 sm:w-14" />
          </div>
        </div>

        {/* Sprawling delicate Dravidian temple skyline reflected on water anchoring the visible bottom margin */}
        <div className="absolute inset-x-0 bottom-2 flex justify-center px-4 opacity-50 mix-blend-multiply sm:bottom-3 sm:px-10">
          <picture className="block w-full max-w-[1160px]">
            <source type="image/avif" srcSet="/images/art/journey-bg-heritage.avif" />
            <img
              src="/images/art/journey-bg-heritage.webp"
              alt=""
              width={1100}
              height={412}
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </picture>
        </div>

        {/* Visible floating warm-rose & antique-gold dust sparkles in the open side margins */}
        {GOLDEN_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="envelope-mote absolute rounded-full bg-[#B47E38]"
            style={{
              top: mote.top,
              left: mote.left,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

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
            {/* Static soft ground halo behind envelope (zero drop-shadow filter repaint!) */}
            <div
              aria-hidden="true"
              className="envelope-ground-shadow pointer-events-none absolute -inset-x-[12%] -inset-y-[7%] z-0"
            />

            {/* 1. Deep velvet envelope interior cavity */}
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

            {/* 3. Intact lower envelope pocket wall (zero filter:drop-shadow for silky 60fps!) */}
            <img
              src="/images/envelope/pocket-hinged.webp"
              alt=""
              onError={() => setLayerError(true)}
              draggable={false}
              className="pointer-events-none absolute inset-0 z-30 h-full w-full object-fill"
            />

            {/* 4. Hinged top temple flap (smooth GPU 3D rotateX, zero filter repaint!) */}
            <div
              ref={flapRef}
              className="envelope-hinged-flap pointer-events-none absolute inset-x-0 top-0 z-40 h-[23.479%] will-change-transform"
            >
              <img
                src="/images/envelope/flap-hinged.webp"
                alt=""
                onError={() => setLayerError(true)}
                draggable={false}
                className="envelope-flap-face absolute inset-0 h-full w-full object-fill"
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

      {/* GPU-transform-only expanding ivory card sheet (eliminates left/top/width/height reflow lag!) */}
      <div
        ref={expandSheetRef}
        aria-hidden="true"
        className="envelope-hero-paper pointer-events-none fixed inset-0 hidden z-[54] will-change-[transform,opacity]"
      />

      {/* Full-viewport temple-framed invitation sheet (static inset-0 — zero layout passes!) */}
      <div
        ref={heroPaperRef}
        aria-hidden="true"
        className="envelope-hero-paper pointer-events-none fixed inset-0 hidden z-[55] overflow-hidden will-change-[opacity]"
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

      {/* Tap hint positioned cleanly below the envelope frame (crisp burgundy on warm ivory silk) */}
      <p
        ref={hintRef}
        className="envelope-tap-hint fixed left-1/2 z-40 -translate-x-1/2 animate-pulse whitespace-nowrap font-sans text-[10.5px] font-semibold tracking-[0.3em] text-[#502325] uppercase motion-reduce:animate-none"
      >
        Tap the initials to open
      </p>

      {/* Skip link after 1.2s */}
      {showSkip && !isAnimating && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 cursor-pointer px-4 py-2 font-sans text-[10px] font-medium tracking-[0.26em] text-[#7A5421] uppercase transition-colors hover:text-[#502325] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7432]"
        >
          Skip
        </button>
      )}
    </div>
  );
}
