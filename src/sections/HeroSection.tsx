import { memo, useEffect, useState } from 'react';
import { CinematicReveal } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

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

const CountdownBox = memo(function CountdownBox({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-accent-primary/35 bg-bg-elevated/90 px-3 py-2.5 shadow-[var(--shadow-soft)]">
      <span className="font-display text-2xl leading-none font-medium text-maroon-primary tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[9px] font-medium tracking-[0.2em] text-text-secondary uppercase">
        {label}
      </span>
    </div>
  );
});

export default function HeroSection() {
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

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-dvh w-full justify-center px-4 py-12"
    >
      {/* Carved wooden temple arch frame */}
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center rounded-t-[14rem] rounded-b-3xl border-2 border-accent-primary/45 bg-bg-elevated/95 px-6 pt-12 pb-10 text-center shadow-[var(--shadow-medium)]">
        {/* Leaf garland slot on top */}
        <CinematicReveal className="w-full">
          <div className="mx-auto flex h-12 w-4/5 items-center justify-center rounded-full border border-dashed border-accent-primary/45 bg-bg-surface/60">
            {INVITATION_ASSETS.leafGarland.src ? (
              <img
                src={INVITATION_ASSETS.leafGarland.src}
                alt={INVITATION_ASSETS.leafGarland.alt}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <span className="font-sans text-[10px] tracking-[0.2em] text-text-muted uppercase">
                {INVITATION_ASSETS.leafGarland.label}
              </span>
            )}
          </div>
        </CinematicReveal>

        {/* Tiny italic quote */}
        <CinematicReveal delay={0.08} className="mt-7">
          <p className="font-display text-sm italic tracking-[0.04em] text-text-secondary">
            &ldquo;{hero.quote}&rdquo;
          </p>
        </CinematicReveal>

        {/* Rahul R / Weds / Oviya S */}
        <CinematicReveal delay={0.14} className="mt-6 flex flex-col items-center">
          <h2 className="font-display text-4xl leading-tight font-medium tracking-[0.04em] text-text-primary">
            {couple.groomFull}
          </h2>
          <span className="my-2 font-script text-3xl text-maroon-primary">{hero.scriptWord}</span>
          <p className="font-display text-4xl leading-tight font-medium tracking-[0.04em] text-text-primary">
            {couple.brideFull}
          </p>
        </CinematicReveal>

        {/* Live countdown in small boxes */}
        <CinematicReveal delay={0.2} className="mt-8 w-full">
          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="grid grid-cols-4 gap-2.5"
          >
            <CountdownBox value={remaining.days} label="Days" />
            <CountdownBox value={remaining.hours} label="Hrs" />
            <CountdownBox value={remaining.minutes} label="Min" />
            <CountdownBox value={remaining.seconds} label="Sec" />
          </div>
        </CinematicReveal>

        {/* Mandapam illustration slot */}
        <CinematicReveal delay={0.26} className="mt-9 w-full">
          <div className="flex h-36 w-full items-center justify-center rounded-2xl border border-dashed border-accent-primary/45 bg-bg-surface/65">
            {INVITATION_ASSETS.mandapam.src ? (
              <img
                src={INVITATION_ASSETS.mandapam.src}
                alt={INVITATION_ASSETS.mandapam.alt}
                loading="lazy"
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <span className="font-sans text-[10px] tracking-[0.22em] text-text-muted uppercase">
                {INVITATION_ASSETS.mandapam.label}
              </span>
            )}
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
