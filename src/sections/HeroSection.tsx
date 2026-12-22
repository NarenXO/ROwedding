import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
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
    <div className="flex min-w-[54px] flex-col items-center px-2.5 sm:min-w-[68px] sm:px-4">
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
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip bg-[#38111B] px-2 py-4 text-[#F8F1E4] sm:px-5 sm:py-6"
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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(210,183,126,0.14)_0%,transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-[#C7AA73]/40 sm:inset-3"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 zari-rail opacity-80"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-center text-center">
        {/* Subtle temple-inspired ornamental divider above artwork */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.9, ease: CINEMATIC_EASE }}
          className="mb-3 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D2B77E]/75 sm:w-16" />
          <span className="text-[11px] leading-none text-[#E4C78D]">❖</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D2B77E]/75 sm:w-16" />
        </motion.div>

        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.1,
            ease: CINEMATIC_EASE,
          }}
          className="relative mx-auto aspect-[1200/2133] w-[min(93vw,calc(78svh*0.5625))] max-w-[490px] overflow-hidden border border-[#C7AA73]/65 bg-[#F7F1E5] shadow-[0_22px_54px_rgba(20,5,9,0.4),0_0_32px_rgba(210,183,126,0.12)]"
        >
          <picture className="block h-full w-full">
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

          <div className="pointer-events-none absolute inset-x-0 top-[44.5%] flex -translate-y-1/2 items-center justify-center px-6">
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
          className="mt-3.5 flex flex-col items-center gap-1 text-center"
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
          className="mt-4 flex flex-col items-center text-center"
        >
          <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#DFC99B] uppercase">
            Our Celebration Begins In
          </p>
          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="mt-2.5 flex items-center justify-center border border-[#C7AA73]/50 bg-[#2B0D14]/65 px-2 py-3 shadow-[0_14px_38px_rgba(20,5,9,0.28),0_0_24px_rgba(210,183,126,0.12)]"
          >
            {units.map((unit, index) => (
              <Fragment key={unit.label}>
                <CountdownUnit value={unit.value} label={unit.label} />
                {index < units.length - 1 && (
                  <span aria-hidden="true" className="h-7 w-px bg-[#C3A979]/40" />
                )}
              </Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
