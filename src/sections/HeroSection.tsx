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
      <span className="font-display text-2xl leading-none font-medium text-text-primary tabular-nums sm:text-3xl">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[9px] font-medium tracking-[0.2em] text-text-muted uppercase">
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
      className="relative flex min-h-[100svh] w-full justify-center overflow-hidden bg-[#F7EFDE] px-5 py-12 sm:px-8 md:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 74% 48%, rgba(218, 187, 132, 0.18), transparent 56%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1080px] grid-cols-1 items-center gap-8 md:grid-cols-[0.88fr_1.12fr] md:gap-10 lg:gap-16">
        <div className="order-1 flex flex-col items-center text-center md:items-start md:text-left">
          <CinematicReveal>
            <p className="font-display text-sm leading-[1.8] italic tracking-[0.03em] text-[#5D4740] sm:text-base">
              {hero.quoteLines.map((line, index) => (
                <Fragment key={line}>
                  {line}
                  {index < hero.quoteLines.length - 1 && <br />}
                </Fragment>
              ))}
            </p>
          </CinematicReveal>

          <CinematicReveal
            delay={0.08}
            className="relative mt-6 flex flex-col items-center px-5 py-3 md:items-start md:px-0"
          >
            <h1 className="font-display text-[clamp(2.65rem,6.4vw,5.25rem)] leading-[0.98] font-medium tracking-[0.025em] text-[#4A121D]">
              {couple.groomFull}
            </h1>
            <span className="my-2 font-script text-4xl text-[#A87E22] sm:text-5xl">
              {hero.scriptWord}
            </span>
            <p className="font-display text-[clamp(2.65rem,6.4vw,5.25rem)] leading-[0.98] font-medium tracking-[0.025em] text-[#4A121D]">
              {couple.brideFull}
            </p>
          </CinematicReveal>
        </div>

        <div className="order-2 flex flex-col items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.025, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1.25,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: CINEMATIC_EASE,
            }}
            className="relative h-[min(70svh,46rem)] w-full max-w-[430px] will-change-transform"
          >
            <picture className="block h-full w-full">
              <source
                type="image/avif"
                srcSet="/images/illustrations/hero-temple-640w.avif 640w, /images/illustrations/hero-temple.avif 1200w"
                sizes="(max-width: 767px) 90vw, 430px"
              />
              <source
                type="image/webp"
                srcSet="/images/illustrations/hero-temple-640w.webp 640w, /images/illustrations/hero-temple.webp 1200w"
                sizes="(max-width: 767px) 90vw, 430px"
              />
              <img
                src="/images/illustrations/hero-temple.webp"
                width={1200}
                height={2133}
                alt="Carved wooden South Indian temple arch framing the wedding mandapam and stone steps"
                fetchPriority="high"
                decoding="async"
                className="block h-full w-full object-contain drop-shadow-[0_20px_28px_rgba(74,18,29,0.12)]"
              />
            </picture>
          </motion.div>

          <CinematicReveal delay={0.12} className="mt-5">
            <div
              role="timer"
              aria-label={countdown.timerAriaLabel}
              className="flex items-center justify-center rounded-full border border-accent-primary/20 bg-[#FBF4E4]/85 px-1 py-2 shadow-[var(--shadow-soft)]"
            >
              {stats.map((stat, index) => (
                <Fragment key={stat.label}>
                  <CountdownStat value={stat.value} label={stat.label} />
                  {index < stats.length - 1 && (
                    <span aria-hidden="true" className="h-7 w-px bg-accent-primary/35" />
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
