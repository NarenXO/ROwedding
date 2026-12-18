import { CinematicReveal, HairlineDivider } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function FamiliesSection() {
  const { couple, families } = SITE_CONTENT;

  return (
    <section
      id="families"
      aria-labelledby="families-heading"
      className="relative flex w-full justify-center px-4 py-12"
    >
      <div className="relative mx-auto flex w-full max-w-[478px] flex-col items-center overflow-hidden rounded-3xl border border-accent-primary/30 bg-bg-elevated px-8 py-12 text-center shadow-[var(--shadow-soft)]">
        {/* Side garland strips */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-2 w-1.5 border-x border-accent-primary/25 bg-accent-subtle"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-2 bottom-0 w-1.5 border-x border-accent-primary/25 bg-accent-subtle"
        />

        <CinematicReveal>
          <h2
            id="families-heading"
            className="font-sans text-[11px] font-medium tracking-[0.28em] text-accent-hover uppercase"
          >
            {families.eyebrow}
          </h2>
        </CinematicReveal>

        {/* Groom Block */}
        <CinematicReveal delay={0.08} className="mt-8">
          <p className="font-display text-3xl font-medium text-text-primary">{couple.groomFull}</p>
          <p className="mt-2 font-sans text-[10px] font-medium tracking-[0.24em] text-text-muted uppercase">
            {families.groom.role}
          </p>
          <p className="mt-1.5 font-display text-lg text-text-secondary">
            {families.groom.parents}
          </p>
          <p className="mt-1 font-sans text-xs text-text-muted">{families.groom.place}</p>
        </CinematicReveal>

        {/* — And — */}
        <CinematicReveal delay={0.14} className="my-7 flex items-center gap-3">
          <span className="h-px w-8 bg-accent-primary/40" />
          <span className="font-script text-2xl text-maroon-primary">{families.connector}</span>
          <span className="h-px w-8 bg-accent-primary/40" />
        </CinematicReveal>

        {/* Bride Block */}
        <CinematicReveal delay={0.18}>
          <p className="font-display text-3xl font-medium text-text-primary">{couple.brideFull}</p>
          <p className="mt-2 font-sans text-[10px] font-medium tracking-[0.24em] text-text-muted uppercase">
            {families.bride.role}
          </p>
          <p className="mt-1.5 font-display text-lg text-text-secondary">
            {families.bride.parents}
          </p>
          <p className="mt-1 font-sans text-xs text-text-muted">{families.bride.place}</p>
        </CinematicReveal>

        <HairlineDivider variant="short" className="my-8" />

        {/* Rangoli floor illustration slot */}
        <CinematicReveal delay={0.22} className="w-full">
          <div className="mx-auto flex h-28 w-44 items-center justify-center rounded-2xl border border-dashed border-accent-primary/45 bg-bg-surface/65">
            {INVITATION_ASSETS.rangoli.src ? (
              <img
                src={INVITATION_ASSETS.rangoli.src}
                alt={INVITATION_ASSETS.rangoli.alt}
                loading="lazy"
                className="h-full w-full rounded-2xl object-contain"
              />
            ) : (
              <span className="font-sans text-[10px] tracking-[0.2em] text-text-muted uppercase">
                {INVITATION_ASSETS.rangoli.label}
              </span>
            )}
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
