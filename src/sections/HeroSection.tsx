import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, SectionCorners } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const TARGET_MS = new Date(SITE_CONTENT.countdown.targetIso).getTime();

const getTimeRemaining = () => {
  const diff = Math.max(0, TARGET_MS - Date.now());
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

const CountdownUnit = memo(function CountdownUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-w-[56px] flex-col items-center px-2.5 sm:min-w-[70px] sm:px-4">
      <span className="font-display text-2xl leading-none font-semibold text-[#FFF9EE] tabular-nums sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[10px] font-medium tracking-[0.2em] text-[#E4D1A8] uppercase">
        {label}
      </span>
    </div>
  );
});

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, countdown } = SITE_CONTENT;
  const templeArch = INVITATION_ASSETS.templeArchFrame;
  const [remaining, setRemaining] = useState(getTimeRemaining);
  const [heroRevealStarted, setHeroRevealStarted] = useState(() => {
    try {
      return window.sessionStorage.getItem('ro-wedding-envelope-opened') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleHeroReveal = () => setHeroRevealStarted(true);
    document.addEventListener('ro-wedding-hero-reveal', handleHeroReveal);
    return () => document.removeEventListener('ro-wedding-hero-reveal', handleHeroReveal);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        setRemaining(getTimeRemaining());
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Minutes', value: remaining.minutes },
    { label: 'Seconds', value: remaining.seconds },
  ];

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className={`hero-reveal-section relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip bg-[#38111B] px-2 py-4 text-[#F8F1E4] sm:px-5 sm:py-6 ${heroRevealStarted ? 'hero-reveal-visible' : 'hero-reveal-underlay'}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '300px 300px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(210,183,126,0.14)_0%,rgba(210,183,126,0.04)_44%,transparent_72%)]"
      />
      {/* Thin champagne-gold outer frame + subtle inner ivory keyline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-[#C7AA73]/45 sm:inset-3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#FBF4E4]/18 sm:inset-4"
      />
      <SectionCorners tone="light" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 zari-rail opacity-80"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center text-center">
        {/* Subtle temple-inspired ornamental divider above quote & artwork */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: CINEMATIC_EASE }}
          className="mb-2 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D2B77E]/75 sm:w-16" />
          <svg width="20" height="12" viewBox="0 0 24 14" fill="none" className="text-[#E4C78D]">
            <path d="M2 7L5 4L8 7L5 10Z" stroke="currentColor" strokeWidth="1" />
            <path d="M12 1.5C13.8 4 13.8 6.5 12 8.5C10.2 6.5 10.2 4 12 1.5Z" stroke="currentColor" strokeWidth="1" />
            <path d="M16 7L19 4L22 7L19 10Z" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D2B77E]/75 sm:w-16" />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.1, ease: CINEMATIC_EASE }}
          className="mb-2.5 max-w-[340px] font-display text-sm italic tracking-[0.08em] text-[#E4D1A8] sm:max-w-[420px] sm:text-base"
        >
          Two hearts. One promise. A lifetime together.
        </motion.p>

        {/* Integrated printed-invitation temple artwork (full crown, pillars, and base visible) */}
        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.1,
            ease: CINEMATIC_EASE,
          }}
          className="relative mx-auto aspect-[1200/2133] w-[min(93vw,calc(76svh*0.5625))] max-w-[490px] overflow-hidden border border-[#C7AA73]/35"
        >
          {/* Thin inner ivory keyline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 z-10 border border-[#FBF4E4]/25"
          />

          <picture className="block h-full w-full [mask-image:radial-gradient(ellipse_93%_95%_at_50%_50%,#000_78%,rgba(0,0,0,0.65)_90%,transparent_100%)]">
            <source
              type="image/avif"
              srcSet={templeArch.avifSrcSet}
              sizes="(min-width: 768px) 490px, 93vw"
            />
            <source
              type="image/webp"
              srcSet={templeArch.webpSrcSet}
              sizes="(min-width: 768px) 490px, 93vw"
            />
            <img
              src={templeArch.src}
              width={1200}
              height={2133}
              alt={templeArch.alt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </picture>

          {/* Subtle CSS-only parchment grain & soft edge vignette */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at 20% 30%, rgba(74,18,29,0.5) 0, transparent 1.5px), repeating-linear-gradient(0deg, rgba(154,113,55,0.22) 0 1px, transparent 1px 3px)',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_26px_rgba(56,17,27,0.48)]"
          />

          <div className="pointer-events-none absolute inset-x-0 top-[44.5%] z-20 flex -translate-y-1/2 items-center justify-center px-6">
            <h1 className="flex flex-col items-center justify-center text-center font-hero-names leading-[1.02] tracking-[0.015em] text-[#4A121D] [text-shadow:0_1px_12px_rgba(255,248,236,0.92)]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(1.42rem,5.2vw,2.25rem)] font-semibold"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.8,
                  delay: prefersReducedMotion ? 0 : 0.4,
                  ease: CINEMATIC_EASE,
                }}
                className="my-0.5 text-[clamp(0.9rem,2.6vw,1.18rem)] leading-none text-[#8F6526]"
              >
                ♡
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.52,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(1.42rem,5.2vw,2.25rem)] font-semibold"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </div>
        </motion.figure>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.65,
            ease: CINEMATIC_EASE,
          }}
          className="mt-3 flex flex-col items-center gap-0.5 text-center"
        >
          <p className="font-sans text-sm font-semibold tracking-[0.14em] text-[#FFF9EE] uppercase sm:text-base">
            18 February 2027
          </p>
          <p className="font-time text-base font-medium tracking-[0.03em] text-[#E4D1A8] sm:text-lg">
            9:00 AM – 10:00 AM
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.78,
            ease: CINEMATIC_EASE,
          }}
          className="mt-3.5 flex flex-col items-center text-center"
        >
          <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#DFC99B] uppercase">
            Our Celebration Begins In
          </p>

          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    boxShadow: [
                      '0 14px 38px rgba(20,5,9,0.3), 0 0 18px rgba(210,183,126,0.1)',
                      '0 14px 38px rgba(20,5,9,0.3), 0 0 32px rgba(210,183,126,0.22)',
                      '0 14px 38px rgba(20,5,9,0.3), 0 0 18px rgba(210,183,126,0.1)',
                    ],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            }
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="relative mt-2 flex items-center justify-center border border-[#C7AA73]/55 bg-[#2B0D14]/70 px-2.5 py-3"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 border border-[#C7AA73]/20"
            />
            {units.map((unit, index) => (
              <Fragment key={unit.label}>
                <CountdownUnit value={unit.value} label={unit.label} />
                {index < units.length - 1 && (
                  <span aria-hidden="true" className="h-7 w-px bg-[#C3A979]/40" />
                )}
              </Fragment>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
