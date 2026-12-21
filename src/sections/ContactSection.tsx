import { CinematicReveal, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function ContactSection() {
  const { contacts } = SITE_CONTENT;

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="relative w-full overflow-hidden bg-[#2B0D16] px-5 py-20 text-[#FBF4E4] sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(43,13,22,0.12), rgba(43,13,22,0.56)), url(/images/art/embroidery-pattern.svg)',
          backgroundSize: 'cover, min(100vw, 780px) auto',
          backgroundPosition: 'center, center',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#D2BA4F]/30 sm:inset-7"
      />

      <div className="relative mx-auto w-full max-w-[980px]">
        <CinematicReveal className="flex flex-col items-center text-center">
          <p className="font-sans text-[10px] font-medium tracking-[0.28em] text-[#D2BA4F] uppercase">
            {contacts.eyebrow}
          </p>
          <h2
            id="contacts-heading"
            className="mt-3 font-display text-[clamp(2.2rem,6vw,3.4rem)] leading-tight font-normal text-[#FBF4E4]"
          >
            {contacts.heading}
          </h2>
          <HairlineDivider variant="ornament" className="mt-6 [&_span]:bg-[#D2BA4F]/40 [&_span]:text-[#D2BA4F]" />
        </CinematicReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-7">
          {contacts.groups.map((group, index) => (
            <CinematicReveal key={group.id} delay={0.08 * index}>
              <article className="h-full border border-[#D2BA4F]/35 bg-[#431821]/90 p-5 shadow-[0_20px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-7">
                <p className="text-center font-sans text-[10px] font-medium tracking-[0.26em] text-[#E0BD83] uppercase">
                  {group.label}
                </p>
                <div className="mt-4 divide-y divide-[#D2BA4F]/20 border-y border-[#D2BA4F]/25">
                  {group.people.map((person) => (
                    <div
                      key={person.phone}
                      className="flex flex-wrap items-center justify-between gap-3 py-4"
                    >
                      <p className="font-display text-xl text-[#FBF4E4] sm:text-2xl">
                        {person.name}
                      </p>
                      <a
                        href={`tel:${person.phone}`}
                        aria-label={`Call ${person.name} at ${person.phone}`}
                        className="inline-flex min-h-[44px] items-center font-sans text-sm tracking-[0.1em] text-[#E0BD83] underline decoration-[#E0BD83]/40 underline-offset-4 transition-colors hover:text-white focus-visible:outline-[#D2BA4F]"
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
