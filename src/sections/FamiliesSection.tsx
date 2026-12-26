import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

/**
 * Distinct South Indian mango-paisley (maangai) & jasmine-bell L-shaped corner brackets
 * crafted specifically for Slide 3 so the borders feel fresh yet harmonious with Slide 2.
 */
function FamilyPaisleyCorners() {
  const corners = [
    { key: 'tl', pos: 'top-0 left-0 m-2 sm:m-3.5', flip: '' },
    { key: 'tr', pos: 'top-0 right-0 m-2 sm:m-3.5', flip: '-scale-x-100' },
    { key: 'bl', pos: 'bottom-0 left-0 m-2 sm:m-3.5', flip: '-scale-y-100' },
    { key: 'br', pos: 'bottom-0 right-0 m-2 sm:m-3.5', flip: '-scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((corner) => (
        <picture
          key={corner.key}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[2] block w-[74px] sm:w-[112px] md:w-[134px] ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/families-paisley-corner.avif" />
          <img
            src="/images/art/families-paisley-corner.webp"
            alt=""
            width={560}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain opacity-90"
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Slender vertical diamond-kolam, paisley & hanging-bell temple lace side borders
 * framing Slide 3 without repeating Slide 2's lotus vine.
 */
function FamilyLaceBorders() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] mx-2 my-20 w-[13px] opacity-65 sm:mx-3.5 sm:my-28 sm:w-[18px] md:w-[20px]"
        style={{
          backgroundImage: 'url(/images/art/families-lace-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] mx-2 my-20 w-[13px] -scale-x-100 opacity-65 sm:mx-3.5 sm:my-28 sm:w-[18px] md:w-[20px]"
        style={{
          backgroundImage: 'url(/images/art/families-lace-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 10%, #000 90%, transparent 100%)',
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
      className="relative flex w-full justify-center overflow-x-clip bg-[#502325] px-5 py-16 text-[#FBF4E4] sm:px-10 sm:py-20 md:py-24"
    >
      {/* Fine royal champagne-gold outer hairline borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#F9CE8A]/40 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#F9CE8A]/18 sm:inset-4.5"
      />

      {/* Fresh paisley corners & beaded diamond temple-lace borders */}
      <FamilyPaisleyCorners />
      <FamilyLaceBorders />

      {/* Rich hand-drawn background sketch: mirrored peacocks, kolam rosette, hanging bells & kutthu vilakku lamps */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center px-3 sm:px-8"
      >
        <picture className="block w-full max-w-[390px] opacity-[0.20] sm:max-w-[760px] sm:opacity-[0.22] md:max-w-[900px]">
          <source type="image/avif" srcSet="/images/art/families-bg-arch.avif" />
          <img
            src="/images/art/families-bg-arch.webp"
            alt=""
            width={960}
            height={636}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* Secondary subtle lotus-kolam filigree grounding the lower margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-5 z-[1] flex justify-center px-12 opacity-[0.16] sm:bottom-7"
      >
        <picture className="block w-full max-w-[240px] sm:max-w-[340px]">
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

      {/* Delicate top lotus-kolam accent behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 z-[1] flex justify-center px-14 opacity-[0.11] sm:top-7"
      >
        <picture className="block w-full max-w-[190px] sm:max-w-[250px]">
          <source type="image/avif" srcSet="/images/art/gold-kolam-crest.avif" />
          <img
            src="/images/art/gold-kolam-crest.webp"
            alt=""
            width={560}
            height={617}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* ── OPEN, BOX-FREE ROYAL EDITORIAL LINEAGE ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-col items-center text-center">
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
            className="mt-2 font-display text-[clamp(2.35rem,6.6vw,3.85rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#FBF4E4]"
          >
            {families.heading}
          </h2>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F9CE8A]/70 sm:w-16" />
            <span className="text-[11px] text-[#FCD497]">❖</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#F9CE8A]/70 sm:w-16" />
          </div>
        </motion.div>

        {/* Open Lineage Flow: Vertical on Mobile, Symmetrical Hairline-Split Two-Column on Desktop */}
        <div className="mt-10 grid w-full grid-cols-1 items-center gap-8 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-8 lg:gap-12">
          {/* Groom's Side */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.12, ease: CINEMATIC_EASE }}
            className="flex flex-col items-center px-1 sm:px-3"
          >
            <h3 className="font-hero-names text-[clamp(2.55rem,8vw,3.35rem)] leading-[1.08] font-semibold tracking-[0.015em] text-[#FCD497]">
              {couple.groomFull}
            </h3>
            <p className="mt-2.5 font-display text-[0.98rem] italic tracking-[0.14em] text-[#F9CE8A]/90 sm:text-[1.05rem]">
              {families.groomLabel}
            </p>
            <p className="mt-3 whitespace-nowrap font-display text-[clamp(0.84rem,3.35vw,1.32rem)] leading-snug font-medium text-[#FBF4E4] sm:text-[1.24rem] lg:text-[1.34rem]">
              {families.groom.parents}
            </p>
            <p className="mt-2.5 flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.24em] text-[#F9CE8A]/82 uppercase">
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/48" />
              {families.groom.place}
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/48" />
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
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F9CE8A]/58 md:h-16 md:w-px md:bg-gradient-to-b" />
            <span className="font-script text-[2.35rem] leading-none text-[#FCD497] md:text-[2.6rem]">
              &amp;
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#F9CE8A]/58 md:h-16 md:w-px md:bg-gradient-to-t" />
          </motion.div>

          {/* Bride's Side */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.28, ease: CINEMATIC_EASE }}
            className="flex flex-col items-center px-1 sm:px-3"
          >
            <h3 className="font-hero-names text-[clamp(2.55rem,8vw,3.35rem)] leading-[1.08] font-semibold tracking-[0.015em] text-[#FCD497]">
              {couple.brideFull}
            </h3>
            <p className="mt-2.5 font-display text-[0.98rem] italic tracking-[0.14em] text-[#F9CE8A]/90 sm:text-[1.05rem]">
              {families.brideLabel}
            </p>
            <p className="mt-3 whitespace-nowrap font-display text-[clamp(0.84rem,3.35vw,1.32rem)] leading-snug font-medium text-[#FBF4E4] sm:text-[1.24rem] lg:text-[1.34rem]">
              {families.bride.parents}
            </p>
            <p className="mt-2.5 flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.24em] text-[#F9CE8A]/82 uppercase">
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/48" />
              {families.bride.place}
              <span aria-hidden="true" className="h-px w-4 bg-[#F9CE8A]/48" />
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
