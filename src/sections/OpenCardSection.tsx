import { CinematicReveal, SectionCorners, SectionEmbellishment } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function OpenCardSection() {
  const { couple, invitation, openCard } = SITE_CONTENT;

  return (
    <section
      id="open-card"
      aria-labelledby="revealed-invitation-heading"
      className="relative flex w-full justify-center overflow-x-clip bg-[#F3E9D7] px-4 py-8 sm:px-8 sm:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '240px 240px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 border border-accent-primary/25 sm:inset-5"
      />
      <SectionCorners tone="gold" />
      <SectionEmbellishment theme="vines" tone="gold" />
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center justify-center">
        <CinematicReveal className="w-full max-w-[780px]">
          <article className="grid w-full overflow-hidden border border-accent-primary/60 bg-[#FFFCF5] shadow-[0_26px_64px_rgba(74,18,29,0.22)] md:grid-cols-[0.82fr_1.18fr]">
            <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden bg-[#3A1019] px-8 py-10 md:min-h-full">
              <span
                aria-hidden="true"
                className="absolute inset-3 border border-[#C7AA73]/65 sm:inset-4"
              />
              <img
                src={INVITATION_ASSETS.monogram.src}
                alt={INVITATION_ASSETS.monogram.alt}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-full max-w-[240px] object-contain"
              />
              <span aria-hidden="true" className="absolute bottom-6 text-xs text-[#D2B77E]">
                ❖
              </span>
            </div>

            <div className="relative flex flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10">
              <span
                aria-hidden="true"
                className="absolute inset-3 border border-accent-primary/25 sm:inset-4"
              />
              <p className="font-sans text-[11px] font-medium tracking-[0.27em] text-accent-hover uppercase">
                {openCard.eyebrow}
              </p>
              <h2
                id="revealed-invitation-heading"
                className="mt-2 font-display text-[2.1rem] font-semibold tracking-[-0.02em] text-text-primary sm:text-[2.6rem]"
              >
                {invitation.heading}
              </h2>
              <p className="mt-3.5 font-display text-[1.1875rem] italic text-text-secondary sm:text-[1.3125rem]">
                {invitation.familiesLine}
              </p>
              <p className="mt-2.5 font-display text-[1.1875rem] leading-relaxed text-text-secondary sm:text-[1.3125rem]">
                {invitation.traditionalLines.join(' ')}
              </p>

              <div className="mt-4 font-display text-[clamp(2rem,5.5vw,2.65rem)] leading-tight font-semibold text-maroon-primary">
                <p>{couple.groomFull}</p>
                <span className="my-1 block font-script text-3xl text-accent-hover">
                  {couple.connector}
                </span>
                <p>{couple.brideFull}</p>
              </div>

              <p className="mt-4 font-sans text-xs font-medium tracking-[0.2em] text-text-muted uppercase">
                17, 18 &amp; 21 February 2027
              </p>
              <a
                href="#events"
                className="relative z-10 mt-4 inline-flex min-h-[44px] items-center border-b border-accent-primary/60 px-2 font-sans text-xs font-medium tracking-[0.2em] text-maroon-primary uppercase transition-colors hover:text-accent-hover"
              >
                View the celebrations <span aria-hidden="true" className="ml-2">→</span>
              </a>
            </div>
          </article>
        </CinematicReveal>
      </div>
    </section>
  );
}
