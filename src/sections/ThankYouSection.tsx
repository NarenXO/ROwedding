import { CinematicReveal, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function ThankYouSection() {
  const { couple, thankYou } = SITE_CONTENT;

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className="relative flex w-full justify-center overflow-hidden bg-[#F8F1E3] px-4 pt-16 pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-2 zari-rail opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[14vh] bg-gradient-to-b from-[#FBF4E4] to-transparent"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center border-y border-accent-primary/20 px-5 py-10 text-center sm:px-12">
        <CinematicReveal>
          <span aria-hidden="true" className="text-xl text-accent-primary">
            {couple.heartSymbol}
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-text-primary">
            {thankYou.title}
          </h2>
          <p className="mt-2 font-sans text-xs text-text-secondary">{thankYou.line}</p>
          <p className="mt-4 font-script text-3xl text-maroon-primary">{thankYou.signOff}</p>
        </CinematicReveal>

        <HairlineDivider variant="short" className="my-8" />

        <p className="font-sans text-[9px] tracking-[0.24em] text-text-muted uppercase">
          {thankYou.credit}
        </p>
      </div>
    </footer>
  );
}
