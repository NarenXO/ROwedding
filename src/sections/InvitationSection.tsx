import { CinematicReveal, HairlineDivider } from '@/components';
import { GOUACHE_ART } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function InvitationSection() {
  const { couple } = SITE_CONTENT;

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#6E1F22] px-6 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#8A2B2B] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal>
          <p
            id="invitation-heading"
            className="font-sans text-[11px] font-medium tracking-[0.28em] text-[#C9A24B] uppercase"
          >
            WEDDING CELEBRATIONS OF
          </p>
        </CinematicReveal>

        <CinematicReveal delay={0.08} className="mt-8">
          <h1 className="font-display text-[44px] leading-[1.08] font-normal tracking-[0.03em] text-[#EADCC0]">
            {couple.groomFull}
          </h1>
          <span className="my-2 block font-script text-[28px] text-[#C9A24B]">and</span>
          <p className="font-display text-[44px] leading-[1.08] font-normal tracking-[0.03em] text-[#EADCC0]">
            {couple.brideFull}
          </p>
        </CinematicReveal>

        <CinematicReveal delay={0.14} className="mt-8">
          <p className="font-display text-[16px] italic tracking-[0.03em] text-[#CDBB9C]">
            we seek your presence and blessings
          </p>
        </CinematicReveal>

        <HairlineDivider variant="medium" className="my-10" />

        <CinematicReveal delay={0.2}>
          <img
            src={GOUACHE_ART.lampKolam.webp}
            alt={GOUACHE_ART.lampKolam.alt}
            loading="lazy"
            className="h-40 w-auto object-contain"
          />
        </CinematicReveal>
      </div>
    </section>
  );
}
