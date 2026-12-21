import { useRef } from 'react';
import { CinematicReveal, HairlineDivider, useScrubParallax } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function GuestGuideSection() {
  const { guestGuide } = SITE_CONTENT;
  const textileRef = useRef<HTMLDivElement | null>(null);
  useScrubParallax(textileRef, { yPercent: -3, scaleFrom: 1.04 });

  return (
    <section
      id="guest-guide"
      aria-labelledby="guest-guide-heading"
      className="relative w-full overflow-hidden bg-[#2B0D16] px-5 py-20 text-[#FBF4E4] sm:px-8 sm:py-28"
    >
      <div
        ref={textileRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-4%] opacity-35 will-change-transform"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 50% 40%, rgba(116,48,57,0.55), transparent 68%), url(/images/art/embroidery-pattern.svg)',
          backgroundSize: 'cover, min(100vw, 780px) auto',
          backgroundPosition: 'center, center',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#D2BA4F]/30 sm:inset-7"
      />

      <div className="relative mx-auto w-full max-w-[1120px]">
        <CinematicReveal className="flex flex-col items-center text-center">
          <p className="font-sans text-[10px] font-medium tracking-[0.3em] text-[#D2BA4F] uppercase">
            {guestGuide.eyebrow}
          </p>
          <h2
            id="guest-guide-heading"
            className="mt-3 font-display text-[clamp(2.4rem,6vw,3.8rem)] leading-tight font-normal text-[#FBF4E4]"
          >
            {guestGuide.title}
          </h2>
          <p className="mt-3 max-w-xl font-display text-base italic leading-relaxed text-[#FBF4E4]/80 sm:text-lg">
            {guestGuide.subtitle}
          </p>
          <HairlineDivider
            variant="ornament"
            className="mt-7 [&_span]:bg-[#D2BA4F]/40 [&_span]:text-[#D2BA4F]"
          />
        </CinematicReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <CinematicReveal>
            <article className="h-full border border-[#D2BA4F]/35 bg-[#3B1520]/90 p-5 shadow-[0_20px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-7">
              <p className="font-sans text-[9px] font-medium tracking-[0.24em] text-[#E0BD83] uppercase">
                CITY GUIDE · 01
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FBF4E4]">
                {guestGuide.travelTitle}
              </h3>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {guestGuide.stations.map((station) => (
                  <div
                    key={station.name}
                    className="border border-[#D2BA4F]/25 bg-[#2B0D16]/55 px-2 py-3 text-center"
                  >
                    <p className="font-display text-base text-[#FBF4E4] sm:text-lg">
                      {station.name}
                    </p>
                    <p className="mt-1 font-sans text-[10px] text-[#E0BD83]">{station.distance}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 divide-y divide-[#D2BA4F]/15 border-y border-[#D2BA4F]/25">
                {guestGuide.trains.map((item) => (
                  <div
                    key={item.from}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
                  >
                    <span className="font-sans text-[9px] font-semibold tracking-[0.2em] text-[#E0BD83] uppercase">
                      From {item.from}
                    </span>
                    <span className="font-sans text-xs text-[#FBF4E4]/85">{item.route}</span>
                  </div>
                ))}
              </div>
            </article>
          </CinematicReveal>

          <CinematicReveal delay={0.08}>
            <article className="h-full border border-[#D2BA4F]/35 bg-[#3B1520]/90 p-5 shadow-[0_20px_48px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-7">
              <p className="font-sans text-[9px] font-medium tracking-[0.24em] text-[#E0BD83] uppercase">
                CITY GUIDE · 02
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#FBF4E4]">
                {guestGuide.coimbatore.title}
              </h3>
              <p className="mt-2 font-display text-sm italic text-[#FBF4E4]/80">
                {guestGuide.coimbatore.introduction}
              </p>

              <div className="mt-5 divide-y divide-[#D2BA4F]/15 border-y border-[#D2BA4F]/25">
                {guestGuide.coimbatore.transport.map((option) => (
                  <div key={option.mode} className="py-3">
                    <h4 className="font-display text-lg text-[#F3D28A]">{option.mode}</h4>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#FBF4E4]/85">
                      {option.details}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm font-sans text-[11px] leading-relaxed text-[#FBF4E4]/75">
                  {guestGuide.coimbatore.scheduleNote}
                  <span className="mt-2 block font-display text-base text-[#FBF4E4]">
                    {guestGuide.coimbatore.venueName}, {guestGuide.coimbatore.venueLocation}
                  </span>
                </p>
                <a
                  href={guestGuide.coimbatore.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center border border-[#D2BA4F]/65 bg-[#D2BA4F] px-5 py-3 font-sans text-[10px] font-medium tracking-[0.18em] text-[#35131B] uppercase transition-colors hover:bg-[#F3D28A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D28A]"
                >
                  Directions <span aria-hidden="true" className="ml-2">↗</span>
                </a>
              </div>
            </article>
          </CinematicReveal>
        </div>

        <CinematicReveal delay={0.14} className="mt-8 flex justify-center">
          <a
            href={guestGuide.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center border border-[#D2BA4F]/35 px-6 py-3 font-sans text-[10px] font-medium tracking-[0.18em] text-[#FBF4E4] uppercase transition-colors hover:border-[#D2BA4F]/75 hover:text-[#F3D28A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2BA4F]"
          >
            {guestGuide.helpLabel} <span className="mx-2 opacity-50">·</span>
            {guestGuide.whatsappLabel}
          </a>
        </CinematicReveal>
      </div>
    </section>
  );
}
