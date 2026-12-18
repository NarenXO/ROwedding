import { CinematicReveal } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function ReceptionSection() {
  const { reception, venue } = SITE_CONTENT;

  return (
    <section
      id="reception"
      aria-labelledby="reception-heading"
      className="relative flex w-full justify-center px-4 py-12"
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden rounded-3xl bg-maroon-deep px-6 py-12 text-center text-bg-primary shadow-[var(--shadow-elevated)]">
        {/* Theatre curtains / lanterns / marigold garlands backdrop slot */}
        <div className="mb-6 flex h-16 w-full items-center justify-center rounded-2xl border border-dashed border-gold-warm/35 bg-black/15">
          {INVITATION_ASSETS.receptionCurtains.src ? (
            <img
              src={INVITATION_ASSETS.receptionCurtains.src}
              alt={INVITATION_ASSETS.receptionCurtains.alt}
              loading="lazy"
              className="h-full w-full rounded-2xl object-cover"
            />
          ) : (
            <span className="font-sans text-[10px] tracking-[0.22em] text-gold-warm/80 uppercase">
              {INVITATION_ASSETS.receptionCurtains.label}
            </span>
          )}
        </div>

        <CinematicReveal>
          <p className="font-sans text-[11px] font-medium tracking-[0.28em] text-gold-warm uppercase">
            {reception.eyebrow}
          </p>
          <h2
            id="reception-heading"
            className="mt-3 font-display text-3xl font-normal tracking-[0.04em] text-bg-primary"
          >
            {reception.title}
          </h2>
        </CinematicReveal>

        {/* Lavender/pink date badge pill */}
        <CinematicReveal delay={0.08} className="mt-5">
          <span className="inline-block rounded-full bg-[#E9D5E8] px-5 py-1.5 font-sans text-[11px] font-medium tracking-[0.18em] text-maroon-deep uppercase">
            {reception.dateBadge}
          </span>
        </CinematicReveal>

        <CinematicReveal delay={0.14} className="mt-7 w-full">
          <div className="rounded-2xl border border-gold-warm/25 bg-white/8 px-5 py-6">
            <p className="font-display text-xl text-bg-primary">{reception.venueName}</p>
            <p className="mt-1 font-sans text-xs text-bg-surface/80">{reception.venueAddress}</p>
          </div>
        </CinematicReveal>

        <CinematicReveal delay={0.18} className="mt-8">
          <button
            type="button"
            onClick={() => window.open(venue.mapsUrl, '_blank', 'noopener,noreferrer')}
            className="min-h-[44px] cursor-pointer rounded-full bg-gold-warm px-8 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-maroon-deep uppercase shadow-[var(--shadow-glow)] transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-warm"
          >
            {reception.ctaLabel}
          </button>
        </CinematicReveal>
      </div>
    </section>
  );
}
