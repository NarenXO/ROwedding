import { useRef } from 'react';
import { CinematicReveal, HairlineDivider, useScrubParallax } from '@/components';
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
      className="relative flex min-h-[100svh] w-full justify-center overflow-hidden bg-[#3A171D] px-5 py-20 text-[#FBF4E4] sm:px-8 sm:py-24"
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
        className="pointer-events-none absolute inset-3 border border-[#E8C547]/55 sm:inset-6"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col items-center justify-center text-center">
        <CinematicReveal>
          <p className="font-sans text-[10px] font-medium tracking-[0.3em] text-[#E8C547] uppercase">
            {families.eyebrow}
          </p>
          <h2
            id="families-heading"
            className="mt-2 font-display text-[clamp(2.4rem,6vw,3.8rem)] font-normal text-[#FBF4E4]"
          >
            {families.heading}
          </h2>
        </CinematicReveal>

        <HairlineDivider
          variant="ornament"
          className="my-8 [&_span]:bg-[#E8C547]/45 [&_span]:text-[#F3D28A]"
        />

        <div className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-6">
          <CinematicReveal delay={0.06}>
            <article className="h-full border border-[#E8C547]/45 bg-[#2A1118]/75 px-5 py-7 shadow-[0_18px_42px_rgba(12,4,8,0.28)] backdrop-blur-sm sm:px-8 sm:py-9">
              <p className="font-sans text-[9px] font-semibold tracking-[0.28em] text-[#F3D28A] uppercase">
                {families.groomLabel}
              </p>
              <p className="mt-4 font-display text-lg leading-relaxed text-[#FBF4E4] sm:text-xl">
                {families.groom.parents}
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.16em] text-[#F3D28A] uppercase">
                {families.groom.place}
              </p>
            </article>
          </CinematicReveal>

          <CinematicReveal delay={0.12} className="flex items-center justify-center">
            <span className="font-script text-3xl text-[#E8C547]">{families.connector}</span>
          </CinematicReveal>

          <CinematicReveal delay={0.18}>
            <article className="h-full border border-[#E8C547]/45 bg-[#2A1118]/75 px-5 py-7 shadow-[0_18px_42px_rgba(12,4,8,0.28)] backdrop-blur-sm sm:px-8 sm:py-9">
              <p className="font-sans text-[9px] font-semibold tracking-[0.28em] text-[#F3D28A] uppercase">
                {families.brideLabel}
              </p>
              <p className="mt-4 font-display text-lg leading-relaxed text-[#FBF4E4] sm:text-xl">
                {families.bride.parents}
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.16em] text-[#F3D28A] uppercase">
                {families.bride.place}
              </p>
            </article>
          </CinematicReveal>
        </div>

        <p className="mt-10 font-display text-sm italic tracking-[0.08em] text-[#FBF4E4]/85">
          {couple.groomFull} {couple.connector} {couple.brideFull}
        </p>
      </div>
    </section>
  );
}
