import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

export default function OpenCardSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const [isOpened, setIsOpened] = useState(false);
  const { couple, invitation, openCard } = SITE_CONTENT;
  const duration = prefersReducedMotion ? 0.01 : 0.8;

  return (
    <section
      id="open-card"
      aria-label="Open Couple Invitation"
      className="relative flex min-h-[90svh] w-full justify-center overflow-hidden bg-[#F3E9D7] px-5 py-14 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '240px 240px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 z-10 border border-accent-primary/25 sm:inset-7"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center justify-center">
        <div className="relative flex min-h-[68svh] w-full items-center justify-center [perspective:1400px]">
          <AnimatePresence mode="wait" initial={false}>
            {!isOpened ? (
              <motion.button
                key="closed-invitation"
                type="button"
                onClick={() => setIsOpened(true)}
                aria-label="Open the wedding invitation"
                aria-expanded={false}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: -92, y: -14 }
                }
                transition={{ duration, ease: CINEMATIC_EASE }}
                style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                className="relative flex aspect-[3/4] w-full max-w-[330px] cursor-pointer flex-col items-center justify-center border border-accent-primary/65 bg-[#FFFCF5] px-8 text-center shadow-[0_26px_64px_rgba(74,18,29,0.22)] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-maroon-primary sm:max-w-[365px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-3 border border-accent-primary/30"
                />
                <span className="font-display text-4xl leading-[0.88] font-medium tracking-[0.08em] text-maroon-primary">
                  R
                  <br />
                  <span className="text-xl text-accent-hover">&amp;</span>
                  <br />O
                </span>
                <span className="mt-7 font-script text-5xl text-accent-hover">
                  {openCard.scriptWord}
                </span>
                <span className="mt-2 font-sans text-[9px] font-medium tracking-[0.26em] text-text-muted uppercase">
                  {openCard.tapHint}
                </span>
                <span aria-hidden="true" className="absolute bottom-7 text-xs text-accent-primary">
                  ❖
                </span>
              </motion.button>
            ) : (
              <motion.article
                key="revealed-invitation"
                aria-labelledby="revealed-invitation-heading"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 34, rotateX: -12, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: duration + 0.2, ease: CINEMATIC_EASE }}
                className="grid w-full max-w-[780px] overflow-hidden border border-accent-primary/60 bg-[#FFFCF5] shadow-[0_26px_64px_rgba(74,18,29,0.22)] md:grid-cols-[0.82fr_1.18fr]"
              >
                <div className="relative min-h-[230px] overflow-hidden md:min-h-full">
                  <img
                    src={INVITATION_ASSETS.coupleClose.src}
                    alt={INVITATION_ASSETS.coupleClose.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#3D161E]/50 via-transparent to-transparent md:bg-gradient-to-r"
                  />
                  <span className="absolute right-4 bottom-4 left-4 font-display text-2xl italic tracking-[0.04em] text-white drop-shadow">
                    {openCard.eyebrow}
                  </span>
                </div>

                <div className="relative flex flex-col items-center px-7 py-9 text-center sm:px-10 sm:py-12">
                  <span
                    aria-hidden="true"
                    className="absolute inset-3 border border-accent-primary/25 sm:inset-4"
                  />
                  <p className="font-sans text-[9px] font-medium tracking-[0.27em] text-accent-hover uppercase">
                    {openCard.eyebrow}
                  </p>
                  <h2
                    id="revealed-invitation-heading"
                    className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-text-primary sm:text-4xl"
                  >
                    {invitation.heading}
                  </h2>
                  <p className="mt-5 font-display text-base italic text-text-secondary sm:text-lg">
                    {invitation.familiesLine}
                  </p>
                  <p className="mt-3 font-display text-base leading-relaxed text-text-secondary sm:text-lg">
                    {invitation.traditionalLines.join(' ')}
                  </p>

                  <div className="mt-6 font-display text-[clamp(1.8rem,5vw,2.45rem)] leading-tight font-semibold text-maroon-primary">
                    <p>{couple.groomFull}</p>
                    <span className="my-1 block font-script text-2xl text-accent-hover">
                      {couple.connector}
                    </span>
                    <p>{couple.brideFull}</p>
                  </div>

                  <p className="mt-5 font-sans text-[10px] font-medium tracking-[0.2em] text-text-muted uppercase">
                    17, 18 &amp; 21 February 2027
                  </p>
                  <a
                    href="#events"
                    className="relative z-10 mt-6 inline-flex min-h-[44px] items-center border-b border-accent-primary/60 px-2 font-sans text-[10px] font-medium tracking-[0.2em] text-maroon-primary uppercase transition-colors hover:text-accent-hover"
                  >
                    View the celebrations <span aria-hidden="true" className="ml-2">→</span>
                  </a>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
