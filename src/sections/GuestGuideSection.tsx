import { CinematicReveal } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function GuestGuideSection() {
  const { guestGuide } = SITE_CONTENT;

  return (
    <section
      id="guest-guide"
      aria-labelledby="guest-guide-heading"
      className="relative flex w-full justify-center px-4 py-12"
    >
      <div className="mx-auto flex w-full max-w-[478px] flex-col items-center rounded-3xl border border-accent-primary/30 bg-bg-elevated px-6 py-12 text-center shadow-[var(--shadow-soft)]">
        <CinematicReveal>
          <p className="font-sans text-[11px] font-medium tracking-[0.28em] text-accent-hover uppercase">
            {guestGuide.eyebrow}
          </p>
          <h2
            id="guest-guide-heading"
            className="mt-2 font-display text-3xl font-medium text-text-primary"
          >
            {guestGuide.title}
          </h2>
        </CinematicReveal>

        {/* Nearby Stations Card */}
        <CinematicReveal delay={0.08} className="mt-7 w-full">
          <div className="rounded-2xl border border-accent-primary/25 bg-bg-primary/80 p-5 text-left">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-maroon-primary uppercase">
              {guestGuide.stationsTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {guestGuide.stations.map((station) => (
                <li key={station.name} className="border-b border-border-subtle pb-2.5 last:border-b-0 last:pb-0">
                  <p className="font-display text-lg font-medium text-text-primary">
                    {station.name}
                  </p>
                  <p className="font-sans text-xs text-text-secondary">{station.distance}</p>
                </li>
              ))}
            </ul>
          </div>
        </CinematicReveal>

        {/* Train Options */}
        <CinematicReveal delay={0.14} className="mt-5 w-full">
          <div className="rounded-2xl border border-accent-primary/25 bg-bg-primary/80 p-5 text-left">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-maroon-primary uppercase">
              {guestGuide.trainsTitle}
            </h3>
            <ul className="mt-3 space-y-2 font-sans text-xs leading-relaxed text-text-secondary">
              {guestGuide.trains.map((option) => (
                <li key={option}>• {option}</li>
              ))}
            </ul>
          </div>
        </CinematicReveal>

        {/* Need help planning? WhatsApp row */}
        <CinematicReveal delay={0.18} className="mt-6 w-full">
          <a
            href={guestGuide.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-accent-primary/35 bg-bg-surface/70 px-5 py-3 text-left transition-colors duration-300 hover:bg-bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-primary"
          >
            <div>
              <p className="font-sans text-[10px] font-medium tracking-[0.2em] text-text-muted uppercase">
                {guestGuide.helpLabel}
              </p>
              <p className="font-display text-lg font-medium text-maroon-primary">
                {guestGuide.whatsappLabel}
              </p>
            </div>
            <span aria-hidden="true" className="font-sans text-sm text-maroon-primary">
              ↗
            </span>
          </a>
        </CinematicReveal>
      </div>
    </section>
  );
}
