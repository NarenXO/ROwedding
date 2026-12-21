import { Fragment, memo, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal, useScrubParallax } from '@/components';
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
    <div className="flex flex-col items-center px-2">
      <span className="font-display text-2xl leading-none font-medium text-text-primary tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1 font-sans text-[9px] font-medium tracking-[0.2em] text-text-muted uppercase">
        {label}
      </span>
    </div>
  );
});

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, hero, countdown } = SITE_CONTENT;
  const [remaining, setRemaining] = useState(getTimeRemaining);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useScrubParallax(bgRef, { yPercent: 3 });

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
      className="relative flex min-h-[100svh] w-full justify-center overflow-hidden bg-[#F7EFDE]"
    >
      {/* Desktop only: blurred copy of the art fills the empty sides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          backgroundImage: 'url(/images/illustrations/hero-temple-640w.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          filter: 'blur(40px)',
          transform: 'scale(1.2)',
          opacity: 0.6,
        }}
      />
      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[478px] flex-col justify-end overflow-hidden bg-[#F7EFDE] text-center">
        {/* Stage: sized by WIDTH at the art's true ratio, so nothing is ever cropped.
            Taller phones get extra ivory above (same colour as the art's top edge). */}
        <div className="relative w-full" style={{ aspectRatio: '1200 / 2133' }}>
          <motion.div
            ref={bgRef}
            initial={prefersReducedMotion ? false : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.6, ease: CINEMATIC_EASE }}
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{ zIndex: 'var(--z-art)' }}
          >
            <picture className="block h-full w-full">
              <source
                type="image/avif"
                srcSet="/images/illustrations/hero-temple-640w.avif 640w, /images/illustrations/hero-temple.avif 1200w"
                sizes="(max-width: 478px) 100vw, 478px"
              />
              <source
                type="image/webp"
                srcSet="/images/illustrations/hero-temple-640w.webp 640w, /images/illustrations/hero-temple.webp 1200w"
                sizes="(max-width: 478px) 100vw, 478px"
              />
              <img
                src="/images/illustrations/hero-temple.webp"
                width={1200}
                height={2133}
                alt="Carved wooden South Indian temple arch framing the wedding mandapam and stone steps"
                fetchPriority="high"
                className="block h-full w-full object-contain"
              />
            </picture>
          </motion.div>

        {/* Foreground Content in upper-middle area */}
        <div
          className="absolute inset-x-0 top-[7%] flex w-full flex-col items-center px-6"
          style={{ zIndex: 'var(--z-content)' }}
        >
          {/* 3-line tiny italic quote */}
          <CinematicReveal>
            <p className="font-display text-sm leading-relaxed italic tracking-[0.03em] text-[#4A121D]">
              {hero.quoteLines.map((line, i) => (
                <Fragment key={line}>
                  {line}
                  {i < hero.quoteLines.length - 1 && <br />}
                </Fragment>
              ))}
            </p>
          </CinematicReveal>

          {/* Names with soft 55% radial ivory scrim behind names only */}
          <CinematicReveal delay={0.08} className="relative mt-5 flex flex-col items-center px-6 py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(251, 244, 228, 0.55) 45%, transparent 100%)',
              }}
            />
            <h1 className="font-display text-[2.65rem] leading-[1.02] font-medium tracking-[0.04em] text-[#4A121D]">
              {couple.groomFull}
            </h1>
            <span className="my-1.5 font-script text-3xl text-[#A87E22]">
              {hero.scriptWord}
            </span>
            <p className="font-display text-[2.65rem] leading-[1.02] font-medium tracking-[0.04em] text-[#4A121D]">
              {couple.brideFull}
            </p>
          </CinematicReveal>

          {/* 4 tiny numbers with micro labels & thin gold separators */}
          <CinematicReveal delay={0.14} className="mt-5">
            <div
              role="timer"
              aria-label={countdown.timerAriaLabel}
              className="flex items-center justify-center rounded-full bg-[#FBF4E4]/55 px-3 py-1.5"
            >
              {stats.map((stat, idx) => (
                <Fragment key={stat.label}>
                  <CountdownStat value={stat.value} label={stat.label} />
                  {idx < stats.length - 1 && (
                    <span aria-hidden="true" className="h-6 w-px bg-accent-primary/50" />
                  )}
                </Fragment>
              ))}
            </div>
          </CinematicReveal>
        </div>

        </div>

        {/* 14vh feather at bottom into Families */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[14vh] bg-gradient-to-t from-[#F5E8CE] to-transparent"
          style={{ zIndex: 'var(--z-content)' }}
        />
      </div>
    </section>
  );
}
