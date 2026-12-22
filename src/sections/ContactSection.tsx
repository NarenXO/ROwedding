import { CinematicReveal, HairlineDivider, SectionCorners, SectionEmbellishment } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function ContactSection() {
  const { contacts } = SITE_CONTENT;

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="relative w-full overflow-x-clip bg-[#2B0D16] px-4 py-9 text-[#FBF4E4] sm:px-8 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#34121D]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-2 zari-rail opacity-50 sm:w-3" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-2 zari-rail opacity-50 sm:w-3" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C7AA73]/35 sm:inset-5"
      />
      <SectionCorners tone="light" />
      <SectionEmbellishment theme="border" tone="light" />

      <div className="relative mx-auto w-full max-w-[980px]">
        <CinematicReveal className="flex flex-col items-center text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.28em] text-[#D8C297] uppercase">
            {contacts.eyebrow}
          </p>
          <h2
            id="contacts-heading"
            className="mt-2 font-display text-[clamp(2.4rem,6.2vw,3.6rem)] leading-tight font-semibold tracking-[-0.02em] text-[#FBF4E4]"
          >
            {contacts.heading}
          </h2>
          <HairlineDivider variant="ornament" className="mt-5 [&_span]:bg-[#C7AA73]/45 [&_span]:text-[#D8C297]" />
        </CinematicReveal>

        <div className="mt-6 grid grid-cols-1 gap-5 md:mt-8 md:grid-cols-2 md:gap-7">
          {contacts.groups.map((group, index) => (
            <CinematicReveal key={group.id} delay={0.08 * index}>
              <article className="h-full border border-[#C7AA73]/40 bg-[#431821]/90 p-5 shadow-[0_20px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-6">
                <p className="text-center font-sans text-[11px] font-semibold tracking-[0.26em] text-[#D8C297] uppercase">
                  {group.label}
                </p>
                <div className="mt-3.5 divide-y divide-[#C7AA73]/20 border-y border-[#C7AA73]/30">
                  {group.people.map((person) => (
                    <div
                      key={person.phone}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <p className="font-display text-[1.4375rem] text-[#FBF4E4] sm:text-[1.6875rem]">
                        {person.name}
                      </p>
                      <a
                        href={`tel:${person.phone}`}
                        aria-label={`Call ${person.name} at ${person.phone}`}
                        className="inline-flex min-h-[44px] items-center font-sans text-base font-medium tracking-[0.06em] text-[#E4D1A8] underline decoration-[#E4D1A8]/50 underline-offset-4 transition-colors hover:text-white focus-visible:outline-[#C7AA73] sm:text-[1.0625rem]"
                      >
                        {person.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </article>
            </CinematicReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
