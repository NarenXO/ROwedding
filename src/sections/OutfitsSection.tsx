import { CinematicReveal } from '@/components';
import { GOUACHE_ART } from '@/data/assets';

export default function OutfitsSection() {
  return (
    <section
      id="outfits"
      aria-labelledby="outfits-heading"
      className="relative flex w-full justify-center overflow-hidden bg-[#6E1F22] px-6 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#8A2B2B] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal>
          <h2
            id="outfits-heading"
            className="font-sans text-[11px] font-medium tracking-[0.28em] text-[#C9A24B] uppercase"
          >
            Attire
          </h2>
        </CinematicReveal>

        <div className="mt-10 grid w-full grid-cols-2 items-end gap-6">
          <CinematicReveal delay={0.06}>
            <img
              src={GOUACHE_ART.groomOutfit.webp}
              alt={GOUACHE_ART.groomOutfit.alt}
              loading="lazy"
              className="mx-auto h-48 w-auto object-contain sm:h-56"
            />
          </CinematicReveal>
          <CinematicReveal delay={0.12}>
            <img
              src={GOUACHE_ART.brideOutfit.webp}
              alt={GOUACHE_ART.brideOutfit.alt}
              loading="lazy"
              className="mx-auto h-48 w-auto object-contain sm:h-56"
            />
          </CinematicReveal>
        </div>

        <CinematicReveal delay={0.16} className="mt-8">
          <p className="font-display text-[16px] italic text-[#CDBB9C]">
            Traditional South Indian silks and warm festive tones.
          </p>
        </CinematicReveal>
      </div>
    </section>
  );
}
