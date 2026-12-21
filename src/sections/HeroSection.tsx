import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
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

const CountdownStat = memo(function CountdownStat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center px-3 sm:px-5">
      <span className="font-display text-2xl leading-none font-semibold text-[#FFF9EE] tabular-nums sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[9px] font-medium tracking-[0.2em] text-[#E4D1A8] uppercase">
        {label}
      </span>
    </div>
  );
});

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, hero, countdown } = SITE_CONTENT;
  const [remaining, setRemaining] = useState(getTimeRemaining);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        setRemaining(getTimeRemaining());
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const stats = [
    { label: 'Days', value: remaining.days },
    { label: 'Hrs', value: remaining.hours },
    { label: 'Min', value: remaining.minutes },
    { label: 'Sec', value: remaining.seconds },
  ];

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[#260E14] px-5 pt-[max(3.75rem,8svh)] pb-[max(2rem,env(safe-area-inset-bottom))] text-[#FFF9EE] sm:px-8"
    >
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 1.8, ease: CINEMATIC_EASE }}
        className="absolute inset-0"
      >
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/couple/couple-close-640w.avif 640w, /images/couple/couple-close.avif 1200w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/couple/couple-close-640w.webp 640w, /images/couple/couple-close.webp 1200w"
            sizes="100vw"
          />
          <img
            src="/images/couple/couple-close.webp"
            width={1200}
            height={1800}
            alt="Rahul and Oviya together outdoors"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_38%] md:object-[50%_35%]"
          />
        </picture>
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(31,8,15,0.7)_0%,rgba(36,10,16,0.15)_45%,rgba(31,8,15,0.76)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-2 zari-rail opacity-70"
      />
      <div
        aria-hidden="true"
        className="zari-sweep pointer-events-none absolute inset-x-0 top-2 z-10 h-px bg-[#E4D1A8]/65"
      />
      <div className="relative z-10 flex min-h-[72svh] w-full max-w-[1120px] flex-col items-center justify-between text-center sm:min-h-[78svh]">
        <div className="flex flex-col items-center">
          <CinematicReveal>
            <p className="font-sans text-[10px] font-semibold tracking-[0.32em] text-[#E4D1A8] uppercase sm:text-xs">
              {hero.quoteLines[0]}
            </p>
          </CinematicReveal>
          <CinematicReveal
            delay={0.08}
            className="mt-8 flex flex-col items-center border-y border-[#E1C993]/55 px-7 py-5 sm:px-12 sm:py-7"
          >
            <h1 className="flex flex-col items-center font-display leading-[0.84] tracking-[0.01em]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.24,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(3.25rem,9vw,7.25rem)] font-semibold drop-shadow-[0_3px_16px_rgba(24,5,10,0.65)]"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.4,
                  ease: CINEMATIC_EASE,
                }}
                className="my-3 font-script text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-[#E4D1A8] drop-shadow-[0_2px_8px_rgba(24,5,10,0.75)]"
              >
                {hero.scriptWord}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.56,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(3.25rem,9vw,7.25rem)] font-semibold drop-shadow-[0_3px_16px_rgba(24,5,10,0.65)]"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </CinematicReveal>
        </div>

        <div className="mb-14 flex w-full flex-col items-center pb-2 sm:mb-0">
          <CinematicReveal delay={0.14}>
            <p className="max-w-full px-1 font-sans text-xs font-semibold leading-relaxed tracking-[0.08em] text-[#FFF9EE] sm:text-base sm:tracking-[0.12em]">
              18 February 2027 <span className="mx-2 text-[#E4D1A8]">·</span> 9:00 AM to 10:00 AM
            </p>
          </CinematicReveal>
          <CinematicReveal delay={0.2} className="mt-5">
            <div
              role="timer"
              aria-label={countdown.timerAriaLabel}
              className="flex items-center justify-center border border-[#E1C993]/45 bg-[#2D1118]/75 px-1 py-3 shadow-[0_16px_48px_rgba(20,5,9,0.28)] backdrop-blur-sm"
            >
              {stats.map((stat, index) => (
                <Fragment key={stat.label}>
                  <CountdownStat value={stat.value} label={stat.label} />
                  {index < stats.length - 1 && (
                    <span aria-hidden="true" className="h-7 w-px bg-[#C3A979]/45" />
                  )}
                </Fragment>
              ))}
            </div>
          </CinematicReveal>
        </div>
      </div>
    </section>
  );
}
