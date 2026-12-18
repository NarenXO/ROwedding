import { HairlineDivider, LuxuryButton } from '@/components';
import { SITE_CONTENT } from '@/data/content';

export default function NotFoundPage() {
  const { notFound } = SITE_CONTENT;

  const handleReturnHome = () => {
    window.location.assign('/');
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative flex min-h-dvh w-full items-center justify-center px-6 py-16 sm:px-10"
    >
      <div className="mx-auto flex w-full max-w-[32rem] flex-col items-center text-center">
        <HairlineDivider variant="wide" />

        <p className="mt-12 font-sans text-[11px] font-light tracking-[0.28em] text-accent-primary uppercase sm:text-xs">
          {notFound.eyebrow}
        </p>

        <h1
          id="not-found-heading"
          className="mt-6 font-display text-[clamp(1.75rem,5vw,2.5rem)] leading-[1.2] font-normal tracking-[0.04em] text-text-primary"
        >
          {notFound.message}
        </h1>

        <div className="mt-10 sm:mt-12">
          <LuxuryButton label={notFound.ctaLabel} onClick={handleReturnHome} />
        </div>
      </div>
    </section>
  );
}
