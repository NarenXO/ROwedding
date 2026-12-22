import { CinematicReveal, HairlineDivider, SectionCorners, SectionEmbellishment } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function ThankYouSection() {
  const { couple, thankYou } = SITE_CONTENT;

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className="relative flex w-full justify-center overflow-x-clip bg-[#F8F1E3] px-4 pt-8 pb-10 sm:pt-10 sm:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-2 zari-rail opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <SectionCorners tone="gold" />
      <SectionEmbellishment theme="wreath" tone="gold" />
      <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center border-y border-accent-primary/20 px-5 py-7 text-center sm:px-12 sm:py-8">
        <CinematicReveal>
          <span aria-hidden="true" className="text-xl text-accent-primary">
            {couple.heartSymbol}
          </span>
          <h2 className="mt-2.5 font-display text-[2.5rem] font-semibold tracking-[-0.02em] text-text-primary sm:text-[2.85rem]">
            {thankYou.title}
          </h2>
          <p className="mt-2 font-sans text-[0.9375rem] text-text-secondary sm:text-base">{thankYou.line}</p>
          <p className="mt-3.5 font-script text-[2.125rem] text-maroon-primary sm:text-[2.375rem]">{thankYou.signOff}</p>
        </CinematicReveal>

        <HairlineDivider variant="short" className="my-5" />

        <p className="font-sans text-[10px] tracking-[0.24em] text-text-muted uppercase">
          {thankYou.credit}
        </p>
      </div>
    </footer>
  );
}
