import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal, CinematicSectionFlow, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const TARGET_TIMESTAMP_MS = new Date(SITE_CONTENT.countdown.targetIso).getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeRemaining = (): TimeRemaining => {
  const diff = Math.max(0, TARGET_TIMESTAMP_MS - Date.now());
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
};

const padUnit = (value: number): string => String(value).padStart(2, '0');

interface CountdownUnitProps {
  value: number;
  label: string;
  prefersReducedMotion: boolean;
}

const CountdownUnit = memo(function CountdownUnit({
  value,
  label,
  prefersReducedMotion,
}: CountdownUnitProps) {
  const formatted = padUnit(value);

  return (
    <div className="flex min-w-[4.25rem] flex-col items-center sm:min-w-[5.5rem]">
      <div className="relative flex h-14 items-center justify-center overflow-hidden sm:h-18">
        <motion.span
          key={formatted}
          initial={prefersReducedMotion ? false : { opacity: 0.3, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.45,
            ease: CINEMATIC_EASE,
          }}
          className="font-display text-[clamp(2.5rem,8vw,3.75rem)] leading-none font-normal tracking-[0.04em] text-text-primary tabular-nums"
        >
          {formatted}
        </motion.span>
      </div>
      <span className="mt-3 font-sans text-[10px] font-light tracking-[0.26em] text-text-muted uppercase sm:text-[11px]">
        {label}
      </span>
    </div>
  );
});

export default function CountdownSection() {
  const { countdown } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const [remaining, setRemaining] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    let intervalId: number | null = null;

    const startTimer = () => {
      if (intervalId !== null) return;
      setRemaining(getTimeRemaining());
      intervalId = window.setInterval(() => {
        setRemaining(getTimeRemaining());
      }, 1000);
    };

    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopTimer();
      } else {
        startTimer();
      }
    };

    if (document.visibilityState !== 'hidden') {
      startTimer();
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const units = [
    { label: countdown.units[0], value: remaining.days },
    { label: countdown.units[1], value: remaining.hours },
    { label: countdown.units[2], value: remaining.minutes },
    { label: countdown.units[3], value: remaining.seconds },
  ] as const;

  return (
    <CinematicSectionFlow
      id="countdown"
      ariaLabelledBy="countdown-heading"
      parallaxOffset={16}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[700px] flex-col items-center text-center">
        {/* Top Hairline Divider */}
        <CinematicReveal className="w-full">
          <HairlineDivider variant="wide" />
        </CinematicReveal>

        {/* Heading */}
        <CinematicReveal delay={0.08} className="mt-12 sm:mt-14">
          <h2
            id="countdown-heading"
            className="font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs"
          >
            {countdown.heading}
          </h2>
        </CinematicReveal>

        {/* Countdown Timer */}
        <CinematicReveal delay={0.14} className="mt-12 w-full sm:mt-14">
          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="grid grid-cols-2 items-center justify-items-center gap-y-10 sm:flex sm:flex-row sm:justify-center sm:gap-y-0"
          >
            {units.map((unit, index) => (
              <Fragment key={unit.label}>
                <CountdownUnit
                  value={unit.value}
                  label={unit.label}
                  prefersReducedMotion={prefersReducedMotion}
                />
                {index < units.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden h-10 w-px bg-accent-primary/20 sm:mx-6 sm:block md:mx-8"
                  />
                )}
              </Fragment>
            ))}
          </div>
        </CinematicReveal>

        {/* Bottom Hairline Divider */}
        <CinematicReveal delay={0.2} className="mt-12 w-full sm:mt-14">
          <HairlineDivider variant="medium" />
        </CinematicReveal>

        {/* Closing Quote */}
        <CinematicReveal delay={0.26} className="mt-10 sm:mt-12">
          <p className="font-display text-lg leading-[1.75] font-normal italic tracking-[0.04em] text-text-secondary sm:text-xl">
            {countdown.quoteLines.map((line, index) => (
              <Fragment key={line}>
                {line}
                {index < countdown.quoteLines.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        </CinematicReveal>
      </div>
    </CinematicSectionFlow>
  );
}
