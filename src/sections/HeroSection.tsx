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
      <span className="font-display text-2xl leading-none font-semibold text-[#4A121D] tabular-nums sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[10px] font-medium tracking-[0.2em] text-[#765523] uppercase">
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

  // Immediately visible when reduced motion is enabled or returning after opening the envelope
  const shouldShow = prefersReducedMotion || heroRevealStarted;
  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const dur = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip bg-[#FBF4E4] px-2 py-4 text-[#4A121D] sm:px-5 sm:py-6"
    >
      {/* Subtle cotton paper weave & warm golden vignette matching the invitation card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-multiply"
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle at 22% 30%, rgba(74,18,29,0.5) 0, transparent 1.5px), repeating-linear-gradient(0deg, rgba(154,113,55,0.22) 0 1px, transparent 1px 3px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,252,242,0.55)_0%,rgba(243,233,215,0.18)_55%,rgba(154,113,55,0.12)_100%)]"
      />
      {/* Delicate outer antique-gold hairline frame + inner rule matching the emerging card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-[#C7AA73]/55 sm:inset-3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#9A7137]/25 sm:inset-4"
      />
      <SectionCorners tone="gold" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 zari-rail opacity-55"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center text-center">
        {/* Temple-inspired ornamental divider above quote */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={shouldShow ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.78 }}
          transition={{ duration: dur(0.75), delay: d(0.15), ease: CINEMATIC_EASE }}
          className="mb-2 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9A7137]/70 sm:w-16" />
          <svg width="20" height="12" viewBox="0 0 24 14" fill="none" className="text-[#9A7137]">
            <path d="M2 7L5 4L8 7L5 10Z" stroke="currentColor" strokeWidth="1" />
            <path d="M12 1.5C13.8 4 13.8 6.5 12 8.5C10.2 6.5 10.2 4 12 1.5Z" stroke="currentColor" strokeWidth="1" />
            <path d="M16 7L19 4L22 7L19 10Z" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#9A7137]/70 sm:w-16" />
        </motion.div>

        <motion.p
          initial={false}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: dur(0.8), delay: d(0.25), ease: CINEMATIC_EASE }}
          className="mb-2 max-w-[340px] font-display text-sm italic tracking-[0.08em] text-[#765523] sm:max-w-[420px] sm:text-base"
        >
          Two hearts. One promise. A lifetime together.
        </motion.p>

        {/* Temple arch artwork printed seamlessly onto the warm ivory invitation paper */}
        <figure className="relative mx-auto aspect-[1200/2133] w-[min(92vw,calc(74svh*0.5625))] max-w-[475px]">
          <motion.div
            initial={false}
            animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
            transition={{ duration: dur(0.8), delay: d(0.05), ease: CINEMATIC_EASE }}
            className="h-full w-full will-change-[transform,opacity]"
          >
            <picture className="block h-full w-full [mask-image:radial-gradient(ellipse_92%_94%_at_50%_50%,#000_72%,rgba(0,0,0,0.6)_88%,transparent_100%)]">
              <source
                type="image/avif"
                srcSet={templeArch.avifSrcSet}
                sizes="(min-width: 768px) 475px, 92vw"
              />
              <source
                type="image/webp"
                srcSet={templeArch.webpSrcSet}
                sizes="(min-width: 768px) 475px, 92vw"
              />
              <img
                src={templeArch.src}
                width={1200}
                height={2133}
                alt={templeArch.alt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </picture>
          </motion.div>

          {/* Names animate onto the sunlit archway: Rahul R (left), ♡ (fade), Oviya S (right) */}
          <div className="pointer-events-none absolute inset-x-0 top-[42.5%] z-20 flex -translate-y-1/2 items-center justify-center px-6">
            <h1 className="flex flex-col items-center justify-center text-center font-hero-names leading-[1.04] tracking-[0.02em] text-[#4A121D] [text-shadow:0_1px_14px_rgba(255,251,240,0.92)]">
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: -38 }}
                transition={{
                  duration: dur(0.8),
                  delay: d(0.75),
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(1.42rem,5.2vw,2.2rem)] font-semibold will-change-[transform,opacity]"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                transition={{
                  duration: dur(0.65),
                  delay: d(0.95),
                  ease: CINEMATIC_EASE,
                }}
                className="my-0.5 text-[clamp(0.92rem,2.6vw,1.18rem)] leading-none text-[#9A7137] will-change-[transform,opacity]"
              >
                {couple.heartSymbol}
              </motion.span>
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: 38 }}
                transition={{
                  duration: dur(0.8),
                  delay: d(0.85),
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(1.42rem,5.2vw,2.2rem)] font-semibold will-change-[transform,opacity]"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </div>
        </figure>

        {/* Wedding date & time settle cleanly beneath the temple steps */}
        <motion.div
          initial={false}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: dur(0.8),
            delay: d(1.15),
            ease: CINEMATIC_EASE,
          }}
          className="mt-2.5 flex flex-col items-center gap-0.5 text-center"
        >
          <p className="font-sans text-sm font-semibold tracking-[0.16em] text-[#4A121D] uppercase sm:text-base">
            18 February 2027
          </p>
          <p className="font-time text-base font-medium tracking-[0.03em] text-[#7B1F18] sm:text-lg">
            9:00 AM – 10:00 AM
          </p>
        </motion.div>

        {/* Refined ivory-and-gold countdown timer */}
        <motion.div
          initial={false}
          animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{
            duration: dur(0.8),
            delay: d(1.3),
            ease: CINEMATIC_EASE,
          }}
          className="mt-3.5 flex flex-col items-center text-center"
        >
          <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#765523] uppercase">
            Our Celebration Begins In
          </p>

          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="relative mt-2 flex items-center justify-center border border-[#C7AA73]/65 bg-[#FFFCF5]/90 px-2.5 py-3 shadow-[0_12px_32px_rgba(74,18,29,0.08)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 border border-[#C7AA73]/25"
            />
            {units.map((unit, index) => (
              <Fragment key={unit.label}>
                <CountdownUnit value={unit.value} label={unit.label} />
                {index < units.length - 1 && (
                  <span aria-hidden="true" className="h-7 w-px bg-[#C3A979]/45" />
                )}
              </Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
