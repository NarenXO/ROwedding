import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

/**
 * Reusable royal champagne-gold lotus-mandala corner flourishes matching Slide 2.
 */
function FamilyLotusCorners() {
  const corners = [
    { key: 'tl', pos: 'top-0 left-0 m-2.5 sm:m-4', flip: '' },
    { key: 'tr', pos: 'top-0 right-0 m-2.5 sm:m-4', flip: '-scale-x-100' },
    { key: 'bl', pos: 'bottom-0 left-0 m-2.5 sm:m-4', flip: '-scale-y-100' },
    { key: 'br', pos: 'bottom-0 right-0 m-2.5 sm:m-4', flip: '-scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((corner) => (
        <picture
          key={corner.key}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[2] block w-[74px] sm:w-[116px] md:w-[140px] ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
          <img
            src="/images/art/gold-lotus-corner.webp"
            alt=""
            width={560}
            height={494}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain opacity-88"
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Slender vertical repeating gold lotus-and-leaf vine borders framing Slide 3.
 */
function FamilyVineBorders() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] mx-2.5 my-20 w-[16px] opacity-60 sm:mx-4 sm:my-28 sm:w-[22px] md:w-[26px]"
        style={{
          backgroundImage: 'url(/images/art/gold-vine-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] mx-2.5 my-20 w-[16px] -scale-x-100 opacity-60 sm:mx-4 sm:my-28 sm:w-[22px] md:w-[26px]"
        style={{
          backgroundImage: 'url(/images/art/gold-vine-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
        }}
      />
    </>
  );
}

export default function FamiliesSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, families } = SITE_CONTENT;

  return (
    <section
      id="families"
      aria-labelledby="families-heading"
      className="relative flex w-full justify-center overflow-x-clip px-6 py-16 text-[#FBF4E4] sm:px-12 sm:py-20 md:py-24"
      style={{
        background:
          'radial-gradient(ellipse 85% 70% at 50% 42%, #521A23 0%, #3A1018 62%, #290A10 100%)',
      }}
    >
      {/* Fine royal champagne-gold outer hairline borders matching Slide 2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 z-[1] border border-[#F9CE8A]/42 sm:inset-4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 z-[1] border border-[#F9CE8A]/18 sm:inset-5"
      />

      {/* Matching gold lotus corners & repeating lotus-vine borders (zero background photo) */}
      <FamilyLotusCorners />
      <FamilyVineBorders />

      {/* Whisper-subtle symmetrical lotus-kolam filigree behind the open editorial layout */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 z-[1] flex justify-center px-10 opacity-[0.14] sm:bottom-8"
      >
        <picture className="block w-full max-w-[280px] sm:max-w-[380px]">
          <source type="image/avif" srcSet="/images/art/maroon-bg-sketch.avif" />
          <img
            src="/images/art/maroon-bg-sketch.webp"
            alt=""
            width={960}
            height={388}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* ── OPEN, BOX-FREE ROYAL EDITORIAL LINEAGE ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center text-center">
        {/* Eyebrow + Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: CINEMATIC_EASE }}
          className="flex flex-col items-center"
        >
          <p className="font-sans text-[10.5px] font-medium tracking-[0.3em] text-[#F9CE8A] uppercase sm:text-[11px]">
            {families.eyebrow}
          </p>
          <h2
            id="families-heading"
            className="mt-2 font-display text-[clamp(2.3rem,6.5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#FBF4E4]"
          >
            {families.heading}
          </h2>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F9CE8A]/70 sm:w-16" />
            <span className="text-[11px] text-[#FCD497]">❖</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#F9CE8A]/70 sm:w-16" />
          </div>
        </motion.div>

        {/* Open Lineage Flow: Vertical on Mobile, Symmetrical Hairline-Split Two-Column on Desktop (ZERO boxes!) */}
        <div className="mt-10 grid w-full grid-cols-1 items-center gap-8 md:mt-12 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-10">
          {/* Groom's Side */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.12, ease: CINEMATIC_EASE }}
            className="flex flex-col items-center px-3"
          >
            <h3 className="font-hero-names text-[clamp(1.85rem,5vw,2.45rem)] leading-tight font-semibold tracking-[0.015em] text-[#FCD497]">
              {couple.groomFull}
            </h3>
            <p className="mt-2 font-display text-[0.95rem] italic tracking-[0.14em] text-[#F9CE8A]/85 sm:text-base">
              {families.groomLabel}
            </p>
            <p className="mt-3 max-w-[26ch] font-display text-[1.28rem] leading-[1.45] font-medium text-[#FBF4E4] sm:text-[1.45rem]">
              {families.groom.parents}
            </p>
            <p className="mt-2.5 flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.24em] text-[#F9CE8A]/80 uppercase">
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/45" />
              {families.groom.place}
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/45" />
            </p>
          </motion.div>

          {/* Graceful Open Divider: Horizontal on Mobile, Vertical Hairline on Desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.22, ease: CINEMATIC_EASE }}
            aria-hidden="true"
            className="flex items-center justify-center gap-4 md:flex-col md:gap-3"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F9CE8A]/55 md:h-14 md:w-px md:bg-gradient-to-b" />
            <span className="font-script text-[2.2rem] leading-none text-[#FCD497] md:text-[2.4rem]">
              &amp;
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#F9CE8A]/55 md:h-14 md:w-px md:bg-gradient-to-t" />
          </motion.div>

          {/* Bride's Side */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.28, ease: CINEMATIC_EASE }}
            className="flex flex-col items-center px-3"
          >
            <h3 className="font-hero-names text-[clamp(1.85rem,5vw,2.45rem)] leading-tight font-semibold tracking-[0.015em] text-[#FCD497]">
              {couple.brideFull}
            </h3>
            <p className="mt-2 font-display text-[0.95rem] italic tracking-[0.14em] text-[#F9CE8A]/85 sm:text-base">
              {families.brideLabel}
            </p>
            <p className="mt-3 max-w-[26ch] font-display text-[1.28rem] leading-[1.45] font-medium text-[#FBF4E4] sm:text-[1.45rem]">
              {families.bride.parents}
            </p>
            <p className="mt-2.5 flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.24em] text-[#F9CE8A]/80 uppercase">
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/45" />
              {families.bride.place}
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/45" />
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
