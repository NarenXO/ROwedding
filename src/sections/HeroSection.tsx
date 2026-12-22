import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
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
  const templeArch = INVITATION_ASSETS.templeArchFrame;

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
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#38111B] px-5 py-10 text-[#F8F1E4] sm:px-8 md:py-12"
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
        className="pointer-events-none absolute inset-2 border border-[#C7AA73]/45 sm:inset-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 zari-rail opacity-80"
      />
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1180px] items-center gap-8 py-5 md:grid-cols-[minmax(0,0.95fr)_minmax(350px,1.05fr)] md:gap-10">
        <div className="order-1 flex flex-col items-center text-center md:items-start md:text-left">
          <CinematicReveal>
            <p className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#DFC99B] uppercase sm:text-xs">
              {hero.quoteLines[0]}
            </p>
          </CinematicReveal>
          <CinematicReveal delay={0.08} className="mt-5">
            <h1 className="flex flex-col items-center font-display leading-[0.94] tracking-[0.01em] md:items-start">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.2,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(2.8rem,6.2vw,5.5rem)] font-semibold"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.36,
                  ease: CINEMATIC_EASE,
                }}
                className="my-1 font-script text-[clamp(2rem,4vw,3.4rem)] leading-none text-[#D2B77E]"
              >
                {hero.scriptWord}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.5,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(2.8rem,6.2vw,5.5rem)] font-semibold"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </CinematicReveal>

          <CinematicReveal delay={0.14} className="mt-6">
            <p className="max-w-[34rem] font-sans text-sm leading-relaxed text-[#F8F1E4]/85 sm:text-base">
              {hero.quoteLines.slice(1).join(' ')}
            </p>
          </CinematicReveal>
          <CinematicReveal delay={0.18} className="mt-6 border-y border-[#D2B77E]/50 py-3">
            <p className="font-sans text-sm font-semibold tracking-[0.04em] text-[#FFF9EE] sm:text-base">
              18 February 2027 <span className="mx-2 text-[#D2B77E]">·</span> 9:00 AM to 10:00 AM
            </p>
          </CinematicReveal>
          <CinematicReveal delay={0.24} className="mt-5">
            <div
              role="timer"
              aria-label={countdown.timerAriaLabel}
              className="flex items-center justify-center border border-[#D2B77E]/45 bg-[#2B0D14]/70 px-1 py-3 shadow-[0_16px_48px_rgba(20,5,9,0.28)]"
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

        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.1, delay: prefersReducedMotion ? 0 : 0.24, ease: CINEMATIC_EASE }}
          className="order-2 mx-auto flex h-[min(48svh,27rem)] w-fit max-w-[86vw] items-center justify-center border border-[#C7AA73]/75 bg-[#F7F1E5] p-2 shadow-[0_18px_48px_rgba(20,5,9,0.32)] sm:h-[min(55svh,34rem)] md:h-[min(78svh,43rem)] md:max-w-[44vw] md:p-3"
        >
          <picture className="block h-full w-auto border border-[#C7AA73]/35 bg-[#F7F1E5] p-1">
            <source type="image/avif" srcSet={templeArch.avifSrcSet} sizes="(min-width: 768px) 42vw, 78vw" />
            <source type="image/webp" srcSet={templeArch.webpSrcSet} sizes="(min-width: 768px) 42vw, 78vw" />
            <img
              src={templeArch.src}
              width={1200}
              height={2133}
              alt={templeArch.alt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-auto max-w-[80vw] object-contain md:max-w-[40vw]"
            />
          </picture>
        </motion.figure>
      </div>
    </section>
  );
}
