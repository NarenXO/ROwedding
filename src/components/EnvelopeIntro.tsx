import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TempleRevealDecor } from '@/components/TempleRevealDecor';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext, useSmoothScroll } from '@/providers';

const SESSION_KEY = 'ro-wedding-envelope-opened';
const REVEAL_HOLD_MS = 1800;

const PRELOAD_URLS = [
  '/images/gatefold/petal-left.webp',
  '/images/gatefold/petal-right.webp',
  '/images/gatefold/babys-breath-left.webp',
  '/images/gatefold/babys-breath-right.webp',
  '/images/gatefold/wax-seal-ro.webp',
  '/images/art/mandapam.webp',
  '/images/art/gopuram.webp',
  '/images/art/leaves.webp',
  '/images/art/lamp-kolam.webp',
  '/images/art/palms.webp',
] as const;

// Varied marigold, jasmine & crimson petals with negative delays so they are ALREADY mid-air as doors open!
const REVEAL_PETALS = [
  { left: '6%', size: 10, delay: '-2.1s', duration: '11s', drift: '28px', color: '#E08229', rotate: '140deg' },
  { left: '14%', size: 8, delay: '-6.4s', duration: '13s', drift: '-20px', color: '#FFF6E0', rotate: '-120deg' },
  { left: '24%', size: 9, delay: '-4.2s', duration: '12s', drift: '24px', color: '#C8483E', rotate: '165deg' },
  { left: '34%', size: 7, delay: '-8.7s', duration: '14s', drift: '-18px', color: '#E8A43C', rotate: '-150deg' },
  { left: '44%', size: 8, delay: '-1.3s', duration: '11.5s', drift: '22px', color: '#FFF8E7', rotate: '130deg' },
  { left: '54%', size: 9, delay: '-5.5s', duration: '12.5s', drift: '-26px', color: '#D4752F', rotate: '-140deg' },
  { left: '63%', size: 7, delay: '-9.1s', duration: '13.5s', drift: '18px', color: '#B4383F', rotate: '155deg' },
  { left: '72%', size: 10, delay: '-3.0s', duration: '11.8s', drift: '-24px', color: '#E89B35', rotate: '-125deg' },
  { left: '81%', size: 8, delay: '-7.3s', duration: '13.2s', drift: '20px', color: '#FFF4DA', rotate: '145deg' },
  { left: '89%', size: 9, delay: '-0.8s', duration: '12.2s', drift: '-22px', color: '#D25642', rotate: '-160deg' },
  { left: '94%', size: 7, delay: '-4.8s', duration: '14.2s', drift: '-16px', color: '#E59F3A', rotate: '135deg' },
] as const;

// Luminous antique-gold shimmer motes drifting softly around the center calligraphy halo
const REVEAL_MOTES = [
  { left: '22%', top: '26%', size: 4, delay: '-0.8s' },
  { left: '78%', top: '28%', size: 3.5, delay: '-2.4s' },
  { left: '16%', top: '54%', size: 3, delay: '-3.9s' },
  { left: '84%', top: '52%', size: 4, delay: '-1.5s' },
  { left: '30%', top: '72%', size: 3.5, delay: '-4.7s' },
  { left: '70%', top: '74%', size: 3, delay: '-2.9s' },
  { left: '42%', top: '20%', size: 3, delay: '-5.2s' },
  { left: '58%', top: '22%', size: 3.5, delay: '-1.1s' },
  { left: '28%', top: '42%', size: 3, delay: '-3.3s' },
  { left: '73%', top: '40%', size: 3, delay: '-0.4s' },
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

type IntroStage = 'closed' | 'opening' | 'sheet' | 'exiting';

/**
 * Intricate scalloped cream-gold eyelet lace band peeking across the top curved arch opening.
 */
function TopEyeletLaceTrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[34px] overflow-hidden bg-[#FBF4E4]"
    >
      <div className="h-[14px] w-full bg-[#EFE3CA]" />
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        className="block h-[20px] w-full"
        fill="none"
      >
        {Array.from({ length: 25 }, (_, i) => {
          const x = i * 16;
          return (
            <g key={i}>
              <path
                d={`M${x} 0 Q${x + 8} 17 ${x + 16} 0`}
                fill="#EFE3CA"
                stroke="#B28A47"
                strokeOpacity="0.58"
                strokeWidth="1"
              />
              <circle
                cx={x + 8}
                cy="4.8"
                r="2.2"
                fill="#FBF4E4"
                stroke="#B28A47"
                strokeOpacity="0.48"
                strokeWidth="0.75"
              />
              <circle cx={x + 3.2} cy="2.2" r="0.75" fill="#B28A47" fillOpacity="0.42" />
              <circle cx={x + 12.8} cy="2.2" r="0.75" fill="#B28A47" fillOpacity="0.42" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Full-screen sculptural double-arched burgundy velvet gatefold envelope:
 * - Warm ivory (#FBF4E4) visible inside BOTH top lace V-arch AND bottom curved V-arch triangle
 * - Exact #572A2C woven cotton paper texture with bespoke NON-REPEATING organic gold-foil botanical vines
 * - Smoothly dissolving sculpted ivory RO wax seal stamp (no bow tie, no rope) — tap ANYWHERE to open
 * - Real-world 3D hinged doors swing outward directly onto the EXISTING <TempleRevealDecor /> sheet
 *   enriched with live ambient animations (drifting petals, golden shimmer motes, rotating sacred halo,
 *   sunlit ray sweep, swaying banana palms, flickering brass lamp glows) and brisk pacing into HeroSection
 */
export function EnvelopeIntro({ onComplete }: EnvelopeIntroProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const { stop, start } = useSmoothScroll();
  const { couple, opening } = SITE_CONTENT;

  const [isVisible, setIsVisible] = useState(() => !hasOpenedInSession());
  const [stage, setStage] = useState<IntroStage>('closed');

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const revealSheetRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftShadeRef = useRef<HTMLDivElement | null>(null);
  const rightShadeRef = useRef<HTMLDivElement | null>(null);
  const laceWrapRef = useRef<HTMLDivElement | null>(null);
  const sealWrapRef = useRef<HTMLDivElement | null>(null);
  const sealBtnRef = useRef<HTMLButtonElement | null>(null);
  const sealGlowRef = useRef<HTMLSpanElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  // Ambient live background animation refs on the reveal letter sheet
  const haloSpinRef = useRef<SVGSVGElement | null>(null);
  const sunSweepRef = useRef<HTMLDivElement | null>(null);

  // Existing TempleRevealDecor sheet calligraphy refs
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const groomRef = useRef<HTMLSpanElement | null>(null);
  const wedsWrapRef = useRef<HTMLDivElement | null>(null);
  const wedsRef = useRef<HTMLSpanElement | null>(null);
  const brideRef = useRef<HTMLSpanElement | null>(null);
  const footerMetaRef = useRef<HTMLDivElement | null>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const haloTweenRef = useRef<gsap.core.Tween | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const stageRef = useRef<IntroStage>('closed');

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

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
      openTlRef.current?.kill();
      exitTlRef.current?.kill();
      haloTweenRef.current?.kill();
      clearTimers();
    };
  }, [clearTimers]);

  const finishAll = useCallback(() => {
    clearTimers();
    haloTweenRef.current?.kill();
    markOpenedInSession();
    emitHeroReveal();
    start();
    setIsVisible(false);
    setStage('closed');
    onComplete?.();
  }, [clearTimers, onComplete, start]);

  const transitionToHeroPage = useCallback(() => {
    if (stageRef.current === 'exiting' || !isVisible) return;
    clearTimers();
    setStage('exiting');

    emitHeroReveal();

    if (prefersReducedMotion || !overlayRef.current) {
      finishAll();
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishAll,
    });
    exitTlRef.current = tl;

    tl.to(overlayRef.current, { opacity: 0, duration: 0.72, ease: 'power2.inOut' }, 0);
  }, [clearTimers, finishAll, isVisible, prefersReducedMotion]);

  const handleOpen = useCallback(() => {
    if (!isVisible) return;

    if (stageRef.current === 'sheet') {
      transitionToHeroPage();
      return;
    }

    if (stageRef.current !== 'closed') return;
    setStage('opening');

    if (prefersReducedMotion) {
      finishAll();
      return;
    }

    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const sealBtn = sealBtnRef.current;
    const overlay = overlayRef.current;

    if (!leftDoor || !rightDoor || !sealBtn || !overlay) {
      finishAll();
      return;
    }

    // Immediate continuous slow rotation of the sunlit sacred lotus mandala halo
    if (haloSpinRef.current) {
      haloTweenRef.current = gsap.to(haloSpinRef.current, {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setStage('sheet');
        // Brisk, balanced hold so the guest reads the animated calligraphy without waiting around
        holdTimerRef.current = window.setTimeout(() => {
          transitionToHeroPage();
        }, REVEAL_HOLD_MS);
      },
    });
    openTlRef.current = tl;

    // ── Beat 1 (0.00–0.68s): Clean, silky-smooth wax seal fade & dissolve (zero lingering shadow!) ──
    if (hintRef.current) {
      tl.to(hintRef.current, { opacity: 0, y: 6, duration: 0.22, ease: 'power2.out' }, 0);
    }
    if (sealGlowRef.current) {
      tl.fromTo(
        sealGlowRef.current,
        { opacity: 0, scale: 0.76 },
        { opacity: 0.72, scale: 1.3, duration: 0.28, ease: 'power2.out' },
        0.02,
      ).to(sealGlowRef.current, { opacity: 0, scale: 1.55, duration: 0.36, ease: 'power2.in' }, 0.3);
    }
    gsap.set(sealBtn, { pointerEvents: 'none' });
    tl.to(sealBtn, { scale: 0.94, duration: 0.12, ease: 'power2.out' }, 0)
      .to(
        sealBtn,
        { opacity: 0, scale: 1.05, y: -10, duration: 0.56, ease: 'power2.inOut' },
        0.12,
      );
    if (sealWrapRef.current) {
      tl.to(sealWrapRef.current, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 0.52);
    }

    // ── Beat 2 (0.40–1.95s): Real-world 3D hinged curved petal doors swing outward ──
    if (laceWrapRef.current) {
      tl.to(laceWrapRef.current, { opacity: 0, y: -14, duration: 0.5, ease: 'power2.out' }, 0.38);
    }
    if (revealSheetRef.current) {
      tl.fromTo(
        revealSheetRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' },
        0.4,
      );
    }
    tl.to(
      leftDoor,
      {
        rotateY: -112,
        duration: 1.55,
        ease: 'power2.inOut',
      },
      0.4,
    ).to(
      rightDoor,
      {
        rotateY: 112,
        duration: 1.55,
        ease: 'power2.inOut',
      },
      0.4,
    );

    if (leftShadeRef.current) {
      tl.to(leftShadeRef.current, { opacity: 0.54, duration: 1.3, ease: 'power2.in' }, 0.44);
    }
    if (rightShadeRef.current) {
      tl.to(rightShadeRef.current, { opacity: 0.54, duration: 1.3, ease: 'power2.in' }, 0.44);
    }

    // Warm sunlit golden shimmer ray sweeping diagonally across the ivory sheet as doors open
    if (sunSweepRef.current) {
      tl.fromTo(
        sunSweepRef.current,
        { xPercent: -120, opacity: 0 },
        { xPercent: 140, opacity: 0.55, duration: 1.65, ease: 'power1.inOut' },
        0.72,
      ).to(sunSweepRef.current, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 2.1);
    }

    // ── Beat 3 (0.80–2.35s): Brisk .calligraphy-write sweep for "Rahul / Weds / Oviya" ──
    if (eyebrowRef.current) {
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        0.8,
      );
    }
    if (groomRef.current) {
      tl.to(
        groomRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.85, ease: 'power2.inOut' },
        0.88,
      );
    }
    if (wedsWrapRef.current) {
      tl.fromTo(wedsWrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 1.28);
    }
    if (wedsRef.current) {
      tl.to(
        wedsRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.6, ease: 'power2.inOut' },
        1.32,
      );
    }
    if (brideRef.current) {
      tl.to(
        brideRef.current,
        { clipPath: 'inset(-18% -6% -24% -6%)', opacity: 1, duration: 0.85, ease: 'power2.inOut' },
        1.5,
      );
    }
    if (footerMetaRef.current) {
      tl.fromTo(
        footerMetaRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        1.82,
      );
    }
  }, [finishAll, isVisible, prefersReducedMotion, transitionToHeroPage]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    },
    [handleOpen],
  );

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden select-none focus:outline-none"
      style={{
        perspective: 'clamp(1080px, 128vw, 2200px)',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* ── Warm Ivory Backing — visible in BOTH the top lace V-arch AND the bottom curved triangle! ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #FBF4E4 0%, #FBF4E4 62%, #F3E8D1 100%)',
        }}
      />

      {/* ── Existing <TempleRevealDecor /> Full-Screen Ivory Heritage Sheet + Rich Ambient Animations ── */}
      <div
        ref={revealSheetRef}
        className="pointer-events-none fixed inset-0 z-[4] flex flex-col items-center justify-center overflow-hidden bg-[#FBF4E4] opacity-0 will-change-[transform,opacity]"
      >
        <TempleRevealDecor />

        {/* Gently rotating concentric antique-gold mandala halo enriching the background behind calligraphy */}
        <svg
          ref={haloSpinRef}
          aria-hidden="true"
          viewBox="0 0 420 420"
          fill="none"
          className="pointer-events-none absolute h-[min(102vw,660px)] w-[min(102vw,660px)] text-[#B88F4A]/[0.16] will-change-transform"
        >
          <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 7" fill="none" />
          <circle cx="210" cy="210" r="172" stroke="currentColor" strokeWidth="0.7" fill="none" />
          {Array.from({ length: 16 }, (_, i) => {
            const angle = (i * 360) / 16;
            return (
              <path
                key={i}
                d="M210 18 Q224 62 210 92 Q196 62 210 18 Z"
                stroke="currentColor"
                strokeWidth="0.8"
                fill="none"
                transform={`rotate(${angle} 210 210)`}
              />
            );
          })}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 360) / 12 + 15;
            return (
              <circle
                key={`d-${i}`}
                cx="210"
                cy="38"
                r="2.4"
                fill="currentColor"
                transform={`rotate(${angle} 210 210)`}
              />
            );
          })}
        </svg>

        {/* Twin softly swaying banana palms flanking the mandapam */}
        <img
          src="/images/art/palms.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`pointer-events-none absolute bottom-[16%] left-[21%] hidden w-[13vw] max-w-[165px] origin-bottom object-contain opacity-[0.24] md:block ${
            prefersReducedMotion ? '' : 'temple-palm-sway-left'
          }`}
        />
        <img
          src="/images/art/palms.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`pointer-events-none absolute right-[21%] bottom-[16%] hidden w-[13vw] max-w-[165px] origin-bottom -scale-x-100 object-contain opacity-[0.24] md:block ${
            prefersReducedMotion ? '' : 'temple-palm-sway-right'
          }`}
        />

        {/* Warm flickering golden diya glows hovering over both brass kuthuvilakku temple lamps */}
        {!prefersReducedMotion && (
          <>
            <span
              aria-hidden="true"
              className="temple-lamp-glow pointer-events-none absolute bottom-[19%] left-[12.5%] h-20 w-20 rounded-full sm:bottom-[22%] sm:left-[12%] sm:h-28 sm:w-28"
              style={{ '--lamp-duration': '2.3s', '--lamp-delay': '0s' } as React.CSSProperties}
            />
            <span
              aria-hidden="true"
              className="temple-lamp-glow pointer-events-none absolute right-[12.5%] bottom-[19%] h-20 w-20 rounded-full sm:right-[12%] sm:bottom-[22%] sm:h-28 sm:w-28"
              style={{ '--lamp-duration': '2.7s', '--lamp-delay': '-0.9s' } as React.CSSProperties}
            />
          </>
        )}

        {/* Luminous floating golden dust motes & drifting flower petals (already mid-air on open!) */}
        {!prefersReducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {REVEAL_MOTES.map((mote, idx) => (
              <span
                key={`m-${idx}`}
                className="envelope-mote absolute rounded-full bg-[#D9A74A] shadow-[0_0_10px_rgba(245,204,116,0.9)]"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  animationDelay: mote.delay,
                }}
              />
            ))}
            {REVEAL_PETALS.map((petal, idx) => (
              <span
                key={`p-${idx}`}
                className="temple-petal absolute top-[-4%] rounded-full will-change-transform"
                style={
                  {
                    left: petal.left,
                    width: `${petal.size}px`,
                    height: `${Math.round(petal.size * 0.62)}px`,
                    backgroundColor: petal.color,
                    animationDelay: petal.delay,
                    animationDuration: petal.duration,
                    '--petal-drift': petal.drift,
                    '--petal-rot': petal.rotate,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* Soft sunlit diagonal shimmer ray sweeping gently across the ivory paper as doors open */}
        <div
          ref={sunSweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-[-20%] left-0 w-[42%] -skew-x-18 opacity-0 will-change-[transform,opacity]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,248,224,0) 0%, rgba(255,244,206,0.52) 48%, rgba(255,248,224,0) 100%)',
          }}
        />

        {/* Handwritten "Rahul / Weds / Oviya" calligraphy centered cleanly inside the heritage lotus halo */}
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <p
            ref={eyebrowRef}
            className="mb-2 font-sans text-[10px] font-semibold tracking-[0.28em] text-[#5B2720] uppercase opacity-0 sm:mb-3 sm:text-[11px]"
          >
            With the blessings of our families
          </p>

          <span
            ref={groomRef}
            className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16vw,7.4rem)] leading-[0.9] text-[#4A121D] opacity-0"
          >
            {couple.groomShort}
          </span>

          <div
            ref={wedsWrapRef}
            className="my-1.5 flex items-center justify-center gap-3 opacity-0 sm:my-2 sm:gap-5"
          >
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-[#9A7137]/65 sm:w-14"
            />
            <span
              ref={wedsRef}
              className="calligraphy-write block px-2 font-script text-[clamp(2rem,5.8vw,2.9rem)] leading-[1.1] text-[#9A7137] opacity-0"
            >
              Weds
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-[#9A7137]/65 sm:w-14"
            />
          </div>

          <span
            ref={brideRef}
            className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16vw,7.4rem)] leading-[0.92] text-[#4A121D] opacity-0"
          >
            {couple.brideShort}
          </span>

          <div ref={footerMetaRef} className="mt-5 flex flex-col items-center gap-1 opacity-0 sm:mt-6">
            <p className="font-sans text-[11px] font-semibold tracking-[0.26em] text-[#4A121D] uppercase sm:text-xs">
              18 February 2027
            </p>
            <p className="font-display text-[0.95rem] italic tracking-[0.03em] text-[#6E563B] sm:text-[1.1rem]">
              {opening.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Intricate scalloped cream-gold eyelet lace peeking across the top curved arch opening */}
      <div
        ref={laceWrapRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-[6] will-change-[transform,opacity]"
      >
        <TopEyeletLaceTrim />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* LEFT SCULPTURAL CURVED PETAL DOOR — pinned at x=0, swings outward (-Y)   */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={leftDoorRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '0% 50%',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(7px 2px 14px rgba(18,4,6,0.44))',
        }}
      >
        <div
          className="absolute inset-0 overflow-hidden bg-[#572A2C]"
          style={{
            borderTopRightRadius: '72% 25%',
            borderBottomRightRadius: '72% 21%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet="/images/gatefold/petal-left.avif" />
            <img
              src="/images/gatefold/petal-left.webp"
              alt=""
              width={384}
              height={1349}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-cover object-left md:w-auto md:max-w-full md:object-contain"
              style={{
                maskImage: 'linear-gradient(90deg, #000 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(90deg, #000 78%, transparent 100%)',
              }}
            />
          </picture>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 100% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(90deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[46.5%] right-0 z-[5] block w-[clamp(108px,26vw,172px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.42)]"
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

          <div
            ref={leftShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-l from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            borderTopLeftRadius: '72% 25%',
            borderBottomLeftRadius: '72% 21%',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(90deg, #4A1B20 0%, #341216 42%, #230A0D 100%)',
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* RIGHT SCULPTURAL CURVED PETAL DOOR — pinned at x=100%, swings out (+Y)   */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={rightDoorRef}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 will-change-transform"
        style={{
          transformOrigin: '100% 50%',
          transformStyle: 'preserve-3d',
          filter: 'drop-shadow(-7px 2px 14px rgba(18,4,6,0.44))',
        }}
      >
        <div
          className="absolute inset-0 overflow-hidden bg-[#572A2C]"
          style={{
            borderTopLeftRadius: '72% 25%',
            borderBottomLeftRadius: '72% 21%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <picture className="flex h-full w-full justify-end">
            <source type="image/avif" srcSet="/images/gatefold/petal-right.avif" />
            <img
              src="/images/gatefold/petal-right.webp"
              alt=""
              width={384}
              height={1349}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-cover object-right md:w-auto md:max-w-full md:object-contain"
              style={{
                maskImage: 'linear-gradient(270deg, #000 78%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(270deg, #000 78%, transparent 100%)',
              }}
            />
          </picture>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 70% at 0% 48%, rgba(124,54,57,0.18) 0%, transparent 62%), linear-gradient(270deg, rgba(16,4,6,0.22) 0%, transparent 18%, transparent 88%, rgba(16,4,6,0.22) 100%)',
            }}
          />

          <picture
            aria-hidden="true"
            className="pointer-events-none absolute top-[46.5%] left-0 z-[5] block w-[clamp(108px,26vw,172px)] -translate-y-1/2 drop-shadow-[0_4px_10px_rgba(18,4,6,0.42)]"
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

          <div
            ref={rightShadeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-r from-[#120406] via-[#1C0609]/62 to-transparent opacity-0 will-change-[opacity]"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#351317]"
          style={{
            borderTopRightRadius: '72% 25%',
            borderBottomRightRadius: '72% 21%',
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            backgroundImage: 'linear-gradient(270deg, #4A1B20 0%, #341216 42%, #230A0D 100%)',
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════════════════════ */}
      {/* IVORY-CREAM SCULPTED RO WAX SEAL (smooth silky dissolve, zero ghost!)    */}
      {/* ════════════════════════════════════════════════════════════════════════ */}
      <div
        ref={sealWrapRef}
        className="pointer-events-none fixed inset-x-0 top-[54%] z-30 flex -translate-y-1/2 items-center justify-center will-change-[opacity]"
      >
        <span
          ref={sealGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-[148px] w-[148px] rounded-full opacity-0 will-change-[transform,opacity]"
          style={{
            background:
              'radial-gradient(circle, rgba(252,212,151,0.58) 0%, rgba(252,212,151,0.16) 46%, transparent 72%)',
          }}
        />
        <button
          ref={sealBtnRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          aria-label="Tap anywhere or tap RO wax seal to open wedding invitation"
          className="pointer-events-auto relative flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 will-change-[transform,opacity] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#FCD497]"
          style={{ width: 'clamp(108px, 27vw, 136px)', height: 'clamp(108px, 27vw, 136px)' }}
        >
          <picture className="block h-full w-full drop-shadow-[0_10px_22px_rgba(20,5,7,0.55)]">
            <source type="image/avif" srcSet="/images/gatefold/wax-seal-ro.avif" />
            <img
              src="/images/gatefold/wax-seal-ro.webp"
              alt="RO Wax Seal"
              width={540}
              height={540}
              decoding="sync"
              draggable={false}
              className="h-full w-full object-contain"
            />
          </picture>
        </button>
      </div>

      {/* Subtle champagne-gold pulsing tap hint tucked cleanly in solid velvet just below the RO wax seal */}
      <div className="pointer-events-none fixed inset-x-0 top-[64.5%] z-30 flex justify-center">
        <p
          ref={hintRef}
          className="animate-pulse whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.22em] text-[#FCD497] uppercase drop-shadow-[0_2px_6px_rgba(18,4,6,0.65)] motion-reduce:animate-none sm:text-[10.5px]"
        >
          Tap the seal to open
        </p>
      </div>
    </div>
  );
}
