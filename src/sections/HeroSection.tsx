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
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip bg-[#38111B] px-3 py-6 text-[#F8F1E4] sm:px-6 sm:py-8"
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
        className="pointer-events-none absolute inset-2 border border-[#C7AA73]/45 sm:inset-4"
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
          className="relative mx-auto aspect-[1200/2133] w-[min(84vw,calc(78svh*0.5625))] max-w-[460px] overflow-hidden border border-[#C7AA73]/70 bg-[#F7F1E5] p-1.5 shadow-[0_22px_54px_rgba(20,5,9,0.38)] sm:w-[min(78vw,calc(78svh*0.5625))] sm:max-w-[480px] sm:p-2"
        >
          <picture className="block h-full w-full border border-[#C7AA73]/35 bg-[#F7F1E5] p-0.5">
            <source
              type="image/avif"
              srcSet={templeArch.avifSrcSet}
              sizes="(min-width: 768px) 480px, 84vw"
            />
            <source
              type="image/webp"
              srcSet={templeArch.webpSrcSet}
              sizes="(min-width: 768px) 480px, 84vw"
            />
            <img
              src={templeArch.src}
              width={1200}
              height={2133}
              alt={templeArch.alt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </picture>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
            <h1 className="flex flex-col items-center justify-center text-center font-display leading-[0.95] tracking-[0.01em] text-[#FFF9EE] [text-shadow:0_2px_14px_rgba(28,7,12,0.82),0_1px_3px_rgba(28,7,12,0.9)]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.9,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: CINEMATIC_EASE,
                }}
                className="text-[clamp(2.2rem,8vw,3.6rem)] font-semibold"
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
                className="my-2 text-[clamp(1.25rem,3.5vw,1.75rem)] leading-none text-[#E8CF99]"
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
                className="text-[clamp(2.2rem,8vw,3.6rem)] font-semibold"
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
          className="mt-4 flex flex-col items-center gap-1 text-center"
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
