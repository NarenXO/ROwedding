import { useRef } from 'react';
import { CinematicReveal, HairlineDivider, SectionCorners, SectionEmbellishment, useScrubParallax } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function FamiliesSection() {
  const { couple, families } = SITE_CONTENT;
  const rangoliRef = useRef<HTMLImageElement | null>(null);
  useScrubParallax(rangoliRef, { yPercent: -5 });

  return (
    <section
      id="families"
      aria-labelledby="families-heading"
      className="relative flex w-full justify-center overflow-x-clip bg-[#3A171D] px-4 py-10 text-[#FBF4E4] sm:px-8 sm:py-14"
    >
      <div
        ref={rangoliRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-5%] will-change-transform"
      >
        <img
          src={INVITATION_ASSETS.rangoli.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_48%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(37,13,20,0.7),rgba(47,17,25,0.48)_48%,rgba(37,13,20,0.78))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C7AA73]/65 sm:inset-5"
      />
      <SectionCorners tone="light" />
      <SectionEmbellishment theme="lotus" tone="light" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center justify-center text-center">
        <CinematicReveal>
          <p className="font-sans text-[11px] font-semibold tracking-[0.3em] text-[#E3C994] uppercase">
            {families.eyebrow}
          </p>
          <h2
            id="families-heading"
            className="mt-2 font-display text-[clamp(2.5rem,6.5vw,4rem)] font-semibold tracking-[-0.02em] text-[#FBF4E4]"
          >
            {families.heading}
          </h2>
        </CinematicReveal>

        <HairlineDivider
          variant="ornament"
          className="my-5 [&_span]:bg-[#C7AA73]/55 [&_span]:text-[#E3C994]"
        />

        <div className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-6">
          <CinematicReveal delay={0.06}>
            <article className="relative h-full border border-[#C7AA73]/55 bg-[#261018]/85 px-5 py-5 shadow-[0_18px_42px_rgba(12,4,8,0.34)] backdrop-blur-sm sm:px-8 sm:py-6">
              <p className="font-sans text-[11px] font-semibold tracking-[0.28em] text-[#E3C994] uppercase">
                {families.groomLabel}
              </p>
              <p className="mt-2.5 font-display text-[1.3125rem] leading-relaxed text-[#FBF4E4] sm:text-[1.5rem]">
                {families.groom.parents}
              </p>
              <p className="mt-2 font-sans text-[0.9375rem] font-medium tracking-[0.16em] text-[#E3C994] uppercase sm:text-base">
                {families.groom.place}
              </p>
            </article>
          </CinematicReveal>

          <CinematicReveal delay={0.12} className="flex items-center justify-center">
            <span className="font-script text-3xl text-[#E3C994]">{families.connector}</span>
          </CinematicReveal>

          <CinematicReveal delay={0.18}>
            <article className="relative h-full border border-[#C7AA73]/55 bg-[#261018]/85 px-5 py-5 shadow-[0_18px_42px_rgba(12,4,8,0.34)] backdrop-blur-sm sm:px-8 sm:py-6">
              <p className="font-sans text-[11px] font-semibold tracking-[0.28em] text-[#E3C994] uppercase">
                {families.brideLabel}
              </p>
              <p className="mt-2.5 font-display text-[1.3125rem] leading-relaxed text-[#FBF4E4] sm:text-[1.5rem]">
                {families.bride.parents}
              </p>
              <p className="mt-2 font-sans text-[0.9375rem] font-medium tracking-[0.16em] text-[#E3C994] uppercase sm:text-base">
                {families.bride.place}
              </p>
            </article>
          </CinematicReveal>
        </div>

        <p className="mt-5 font-display text-[1.0625rem] italic tracking-[0.08em] text-[#FBF4E4]/85 sm:text-lg">
          {couple.groomFull} {couple.connector} {couple.brideFull}
        </p>
      </div>
    </section>
  );
}
