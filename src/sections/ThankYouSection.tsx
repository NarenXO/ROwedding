import { CinematicReveal, HairlineDivider } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function ThankYouSection() {
  const { couple, thankYou } = SITE_CONTENT;

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className="relative flex w-full justify-center px-4 pt-12 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[478px] flex-col items-center text-center">
        <CinematicReveal>
          <span aria-hidden="true" className="text-xl text-accent-primary">
            {couple.heartSymbol}
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium text-text-primary">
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
