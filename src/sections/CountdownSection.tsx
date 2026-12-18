import { Fragment, memo, useEffect, useState } from 'react';
import { CinematicReveal } from '@/components';
import { GOUACHE_ART } from '@/data/assets';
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

const CountdownStat = memo(function CountdownStat({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center px-3">
      <span className="font-display text-[28px] leading-none font-normal text-[#EADCC0] tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-1.5 font-sans text-[11px] font-light tracking-[0.2em] text-[#CDBB9C] uppercase">
        {label}
      </span>
    </div>
  );
});

export default function CountdownSection() {
  const { venue, countdown } = SITE_CONTENT;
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
      id="countdown"
      aria-label="Wedding Date and Countdown"
      className="relative flex w-full justify-center overflow-hidden bg-[#8A2B2B] px-6 py-20"
      style={{
        backgroundImage: "url('/images/art/paper.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '512px 512px',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#6E1F22] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal className="w-full">
          <img
            src={GOUACHE_ART.mandapam.webp}
            alt={GOUACHE_ART.mandapam.alt}
            loading="lazy"
            className="mx-auto h-52 w-auto object-contain"
          />
        </CinematicReveal>

        <CinematicReveal delay={0.08} className="mt-8">
          <p className="font-display text-[28px] leading-tight font-normal text-[#EADCC0]">
            {venue.weddingDate}
          </p>
          <p className="mt-2 font-sans text-[13px] tracking-[0.12em] text-[#CDBB9C]">
            {venue.addressLines.join(', ')}
          </p>
        </CinematicReveal>

        <CinematicReveal delay={0.14} className="mt-8">
          <div
            role="timer"
            aria-label={countdown.timerAriaLabel}
            className="flex items-center justify-center"
          >
            {stats.map((stat, idx) => (
              <Fragment key={stat.label}>
                <CountdownStat value={stat.value} label={stat.label} />
                {idx < stats.length - 1 && (
                  <span aria-hidden="true" className="h-7 w-px bg-[#C9A24B]/60" />
                )}
              </Fragment>
            ))}
          </div>
        </CinematicReveal>

        <CinematicReveal delay={0.2} className="mt-10">
          <button
            type="button"
            onClick={() => window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer')}
            className="min-h-[44px] cursor-pointer rounded-full border border-[#EADCC0] bg-transparent px-8 py-3 font-sans text-[11px] font-medium tracking-[0.22em] text-[#EADCC0] uppercase transition-colors duration-300 hover:bg-[#EADCC0]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24B]"
          >
            {venue.actions.directions}
          </button>
        </CinematicReveal>
      </div>
    </section>
  );
}
