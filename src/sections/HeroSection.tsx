import { Fragment, memo, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal, useScrubParallax } from '@/components';
import { GOUACHE_ART, INVITATION_ASSETS } from '@/data/assets';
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
  const archRef = useRef<HTMLImageElement | null>(null);
  const mandapamRef = useRef<HTMLImageElement | null>(null);

  useScrubParallax(archRef, { yPercent: 4 });
  useScrubParallax(mandapamRef, { yPercent: -8 });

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
      className="relative flex min-h-dvh w-full justify-center overflow-hidden bg-[#FBF4E4]"
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden bg-[#FBF4E4] text-center">
        {/* Wood arch fills full width edge to edge with leaf garland across top */}
        <div className="relative w-full">
          <img
            ref={archRef}
            src={INVITATION_ASSETS.templeArchFrame.src}
            alt={INVITATION_ASSETS.templeArchFrame.alt}
            className="h-56 w-full object-cover object-top will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-primary to-transparent"
          />
        </div>

        {/* 3-line tiny italic quote */}
        <CinematicReveal className="px-6 pt-2">
          <p className="font-display text-sm leading-relaxed italic tracking-[0.03em] text-text-secondary">
            {hero.quoteLines.map((line, i) => (
              <Fragment key={line}>
                {line}
                {i < hero.quoteLines.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        </CinematicReveal>

        {/* Rahul R / script Weds in gold / Oviya S */}
        <CinematicReveal delay={0.08} className="mt-6 flex flex-col items-center px-6">
          <h2 className="font-display text-[2.65rem] leading-[1.02] font-medium tracking-[0.04em] text-text-primary">
            {couple.groomFull}
          </h2>
          <span className="my-1.5 font-script text-3xl text-accent-primary">
            {hero.scriptWord}
          </span>
          <p className="font-display text-[2.65rem] leading-[1.02] font-medium tracking-[0.04em] text-text-primary">
            {couple.brideFull}
          </p>
        </CinematicReveal>

        {/* 4 tiny numbers with micro labels & thin gold separators, no boxes */}
        <CinematicReveal delay={0.14} className="mt-7 px-6">
          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="flex items-center justify-center"
          >
            {stats.map((stat, idx) => (
              <Fragment key={stat.label}>
                <CountdownStat value={stat.value} label={stat.label} />
                {idx < stats.length - 1 && (
                  <span aria-hidden="true" className="h-6 w-px bg-accent-primary/40" />
                )}
              </Fragment>
            ))}
          </div>
        </CinematicReveal>

        {/* Subtle palm accent at left edge */}
        <motion.img
          src={GOUACHE_ART.palms.webp}
          alt=""
          aria-hidden="true"
          loading="lazy"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -32 }}
          whileInView={{ opacity: 0.24, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.0, ease: CINEMATIC_EASE }}
          className="pointer-events-none absolute bottom-10 -left-4 h-44 w-auto object-contain"
        />

        {/* Mandapam anchored bottom, steps fade into next screen */}
        <div className="relative mt-8 w-full flex-1">
          <img
            ref={mandapamRef}
            src={GOUACHE_ART.mandapam.webp}
            alt={GOUACHE_ART.mandapam.alt}
            loading="lazy"
            className="h-64 w-full object-contain object-bottom will-change-transform"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-bg-primary to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-bg-primary to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
