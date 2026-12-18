import { CinematicReveal, HairlineDivider } from '@/components';
import { GOUACHE_ART } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';

export default function ThankYouSection() {
  const { thankYou } = SITE_CONTENT;

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className="relative flex w-full justify-center overflow-hidden bg-[#6E1F22] px-6 pt-16 pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#8A2B2B] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal className="flex flex-col items-center">
          <img
            src={GOUACHE_ART.monogram.webp}
            alt={GOUACHE_ART.monogram.alt}
            loading="lazy"
            className="h-20 w-auto object-contain"
          />
          <p className="mt-6 font-display text-[28px] font-normal text-[#EADCC0]">
            {thankYou.title}
          </p>
          <p className="mt-2 font-script text-[28px] text-[#C9A24B]">{thankYou.signOff}</p>
        </CinematicReveal>

        <HairlineDivider variant="short" className="my-8" />

        <p className="font-sans text-[11px] tracking-[0.22em] text-[#CDBB9C] uppercase">
          {thankYou.credit}
        </p>
      </div>
    </footer>
  );
}
