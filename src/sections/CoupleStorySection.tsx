import { CinematicReveal, CinematicSectionFlow, HairlineDivider } from '@/components';

interface PortraitPlaceholder {
  id: string;
  label: string;
  src?: string;
  alt?: string;
}

const PORTRAIT_PLACEHOLDERS: readonly PortraitPlaceholder[] = [
  { id: '01', label: 'Photo Placeholder 01' },
  { id: '02', label: 'Photo Placeholder 02' },
  { id: '03', label: 'Photo Placeholder 03' },
];

interface FramedPortraitProps {
  item: PortraitPlaceholder;
  delay: number;
}

function FramedPortrait({ item, delay }: FramedPortraitProps) {
  return (
    <CinematicReveal delay={delay} className="w-full">
      <figure className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-medium)] sm:p-3">
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-accent-primary/15 bg-bg-surface/60 shadow-[var(--shadow-inner)]">
          {item.src ? (
            <img
              src={item.src}
              alt={item.alt ?? item.label}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="px-4 text-center font-sans text-[11px] font-light tracking-[0.26em] text-text-muted uppercase">
              {item.label}
            </span>
          )}
        </div>
      </figure>
    </CinematicReveal>
  );
}

export default function CoupleStorySection() {
  return (
    <CinematicSectionFlow
      id="couple-story"
      ariaLabel="Couple Story"
      parallaxOffset={16}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
        {/* Heart Ornament */}
        <CinematicReveal>
          <span
            aria-hidden="true"
            className="block text-base font-light text-accent-primary sm:text-lg"
          >
            ♡
          </span>
        </CinematicReveal>

        {/* Couple Names */}
        <CinematicReveal delay={0.08} className="mt-8 flex flex-col items-center sm:mt-10">
          <h2 className="flex flex-col items-center font-display font-normal text-text-primary">
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              Rahul R
            </span>
            <span className="my-2.5 text-sm italic tracking-[0.18em] text-text-muted sm:my-3 sm:text-base">
              and
            </span>
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              Oviya S
            </span>
          </h2>
        </CinematicReveal>

        {/* Editorial Quote */}
        <CinematicReveal delay={0.14} className="mt-10 max-w-[30rem] sm:mt-12">
          <blockquote className="font-display text-lg leading-[1.8] font-normal italic tracking-[0.03em] text-text-secondary sm:text-xl sm:leading-[1.85]">
            &ldquo;Every beautiful journey begins with a single moment.
            <br className="hidden sm:inline" /> We invite you to celebrate ours.&rdquo;
          </blockquote>
        </CinematicReveal>

        {/* Subtle Divider */}
        <CinematicReveal delay={0.16} className="my-12 w-full sm:my-16">
          <HairlineDivider variant="medium" />
        </CinematicReveal>

        {/* Three Portrait Placeholders — Editorial Magazine Rhythm */}
        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-7 md:gap-9">
          {PORTRAIT_PLACEHOLDERS.map((item, index) => (
            <FramedPortrait key={item.id} item={item} delay={0.08 * index} />
          ))}
        </div>
      </div>
    </CinematicSectionFlow>
  );
}
