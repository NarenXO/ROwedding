import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { INVITATION_ASSETS } from '@/data/assets';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple } = SITE_CONTENT;
  const templeArch = INVITATION_ASSETS.templeArchFrame;

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip bg-[#38111B] px-5 py-12 text-[#F8F1E4] sm:px-8 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '300px 300px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 border border-[#C7AA73]/45 sm:inset-5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2 zari-rail opacity-80"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[540px] flex-col items-center text-center">
        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.1,
            ease: CINEMATIC_EASE,
          }}
          className="relative mx-auto flex h-[min(68svh,40rem)] w-fit max-w-full items-center justify-center overflow-hidden border border-[#C7AA73]/70 bg-[#F7F1E5] p-2 shadow-[0_22px_54px_rgba(20,5,9,0.38)] sm:h-[min(72svh,44rem)] sm:p-3"
        >
          <picture className="block h-full w-auto border border-[#C7AA73]/35 bg-[#F7F1E5] p-1">
            <source
              type="image/avif"
              srcSet={templeArch.avifSrcSet}
              sizes="(min-width: 768px) 440px, 84vw"
            />
            <source
              type="image/webp"
              srcSet={templeArch.webpSrcSet}
              sizes="(min-width: 768px) 440px, 84vw"
            />
            <img
              src={templeArch.src}
              width={1200}
              height={2133}
              alt={templeArch.alt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-auto max-w-[82vw] object-contain sm:max-w-[440px]"
            />
          </picture>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5">
            <h1 className="flex flex-col items-center justify-center rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,17,27,0.78)_0%,rgba(56,17,27,0.52)_58%,transparent_84%)] px-8 py-7 text-center font-display leading-[0.96] tracking-[0.01em] text-[#FFF9EE]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(2.1rem,7.5vw,3.5rem)] font-semibold"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.8,
                  delay: prefersReducedMotion ? 0 : 0.4,
                  ease: CINEMATIC_EASE,
                }}
                className="my-2 text-[clamp(1.25rem,3.5vw,1.75rem)] leading-none text-[#E4C78D]"
              >
                ♡
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.52,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(2.1rem,7.5vw,3.5rem)] font-semibold"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </div>
        </motion.figure>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.65,
            ease: CINEMATIC_EASE,
          }}
          className="mt-6 flex flex-col items-center gap-1.5 text-center"
        >
          <p className="font-sans text-sm font-semibold tracking-[0.14em] text-[#FFF9EE] uppercase sm:text-base">
            18 February 2027
          </p>
          <p className="font-time text-base font-medium tracking-[0.03em] text-[#E4D1A8] sm:text-lg">
            9:00 AM – 10:00 AM
          </p>
        </motion.div>
      </div>
    </section>
  );
}
