import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

/**
 * Reusable gold lotus fan-mandala corner flourish sourced from the user's royal envelope border.
 * Set `tone="dark"` when stamped onto warm ivory paper so it reads as engraved antique bronze-gold.
 */
function LotusBorderCorners({
  sizeClass,
  insetClass,
  tone = 'gold',
}: {
  sizeClass: string;
  insetClass: string;
  tone?: 'gold' | 'dark';
}) {
  const toneClass =
    tone === 'dark'
      ? 'opacity-62 [filter:brightness(0.56)_sepia(0.36)_saturate(1.28)]'
      : 'opacity-95 drop-shadow-[0_2px_6px_rgba(24,5,9,0.45)]';

  const corners = [
    { key: 'tl', pos: `top-0 left-0 ${insetClass}`, flip: '' },
    { key: 'tr', pos: `top-0 right-0 ${insetClass}`, flip: '-scale-x-100' },
    { key: 'bl', pos: `bottom-0 left-0 ${insetClass}`, flip: '-scale-y-100' },
    { key: 'br', pos: `bottom-0 right-0 ${insetClass}`, flip: '-scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((corner) => (
        <picture
          key={corner.key}
          aria-hidden="true"
          className={`pointer-events-none absolute z-[3] block ${sizeClass} ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/gold-lotus-corner.avif" />
          <img
            src="/images/art/gold-lotus-corner.webp"
            alt=""
            width={560}
            height={494}
            loading="lazy"
            decoding="async"
            className={`h-auto w-full object-contain ${toneClass}`}
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Repeating slender vertical lotus-and-leaf vine side border matching the envelope artwork.
 */
function VineSideBorders({
  widthClass,
  insetClass,
  tone = 'gold',
}: {
  widthClass: string;
  insetClass: string;
  tone?: 'gold' | 'dark';
}) {
  const toneFilter =
    tone === 'dark'
      ? 'opacity-30 [filter:brightness(0.58)_sepia(0.32)_saturate(1.2)]'
      : 'opacity-72 drop-shadow-[0_1px_4px_rgba(24,5,9,0.4)]';

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-[2] ${widthClass} ${insetClass} ${toneFilter}`}
        style={{
          backgroundImage: 'url(/images/art/gold-vine-border.webp)',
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
        className={`pointer-events-none absolute inset-y-0 right-0 z-[2] -scale-x-100 ${widthClass} ${insetClass} ${toneFilter}`}
        style={{
          backgroundImage: 'url(/images/art/gold-vine-border.webp)',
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

export default function OpenCardSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, invitation, openCard } = SITE_CONTENT;

  return (
    <section
      id="open-card"
      aria-labelledby="revealed-invitation-heading"
      className="relative flex w-full justify-center overflow-x-clip bg-[#F3E9D7] px-4 py-10 sm:px-8 sm:py-14"
    >
      {/* Subtle heritage embroidery texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '240px 240px',
        }}
      />

      {/* Outer antique-gold double hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 z-[1] border border-[#B89252]/40 sm:inset-4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 z-[1] border border-[#9A7137]/20 sm:inset-5"
      />

      {/* Outer slide lotus corners & vertical vine borders matching the royal envelope */}
      <LotusBorderCorners
        sizeClass="w-[84px] sm:w-[138px] md:w-[162px]"
        insetClass="m-2.5 sm:m-4"
        tone="dark"
      />
      <VineSideBorders
        widthClass="hidden sm:block sm:w-[22px] md:w-[28px]"
        insetClass="mx-3.5 my-24 sm:mx-5 sm:my-36"
        tone="dark"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center justify-center">
        <CinematicReveal className="w-full max-w-[820px]">
          <article className="grid w-full overflow-hidden border border-[#B89252]/70 bg-[#FFFCF5] shadow-[0_28px_68px_rgba(74,18,29,0.22)] md:grid-cols-[0.86fr_1.14fr]">
            {/* ── TOP / LEFT VELVET MAROON MONOGRAM PANEL: Enlarged Cursive R & O with Handwriting Write-On ── */}
            <div
              className="relative flex min-h-[268px] flex-col items-center justify-center overflow-hidden px-8 py-12 sm:min-h-[300px] md:min-h-full"
              style={{
                background:
                  'radial-gradient(ellipse 85% 75% at 50% 48%, #5B2028 0%, #3E121A 60%, #2B0A11 100%)',
              }}
            >
              {/* Delicate fine gold inner hairline frame */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 z-[1] border border-[#D4B36E]/55 sm:inset-3"
              />

              {/* Ornate gold lotus-mandala corner flourishes (all 4 corners) */}
              <LotusBorderCorners
                sizeClass="w-[80px] sm:w-[98px] md:w-[104px]"
                insetClass="m-2 sm:m-2.5"
                tone="gold"
              />

              {/* Slender repeating gold lotus-and-leaf vine borders down left & right */}
              <VineSideBorders
                widthClass="w-[18px] sm:w-[22px] md:w-[24px]"
                insetClass="mx-2 my-14 sm:mx-2.5 sm:my-16 md:my-20"
                tone="gold"
              />

              {/* Softly breathing diamond sikku kolam & lotus crest behind R & O */}
              <picture
                aria-hidden="true"
                className={`pointer-events-none relative z-[2] block w-[198px] sm:w-[232px] md:w-[224px] ${
                  prefersReducedMotion ? 'opacity-45' : 'kolam-breathe'
                }`}
              >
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

              {/* Soft golden radial aura strictly behind the cursive monogram */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 z-[2] h-32 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(226,189,112,0.42) 0%, rgba(226,189,112,0) 72%)',
                }}
              />

              {/* Enlarged Cursive R & O with Authentic Handwriting Write-On + Shimmer + Traveling Nib Spark */}
              <div className="absolute inset-0 z-[5] flex items-center justify-center">
                <div className="relative px-3 py-1">
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                        : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.9 }
                    }
                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 2.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="will-change-[clip-path,opacity]"
                  >
                    <p
                      aria-label="R & O monogram"
                      className="select-none whitespace-nowrap font-script text-[4.5rem] leading-none tracking-[0.02em] sm:text-[5.25rem] md:text-[4.85rem] ro-foil-text"
                    >
                      R<span className="mx-1 text-[0.76em] align-[0.06em]">&amp;</span>O
                    </p>
                  </motion.div>

                  {/* Delicate glowing gold nib spark gliding smoothly across R & O as it writes */}
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ left: '4%', opacity: 0, scale: 0.5 }}
                      whileInView={{
                        left: ['4%', '50%', '96%'],
                        opacity: [0, 1, 0],
                        scale: [0.5, 1.15, 0.4],
                      }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 2.35,
                        delay: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                        opacity: { times: [0, 0.14, 1], duration: 2.35, delay: 0.25 },
                      }}
                      className="pointer-events-none absolute top-[52%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF5CF] shadow-[0_0_16px_5px_rgba(235,196,112,0.9)]"
                    />
                  )}
                </div>
              </div>

              {/* Small ornamental bottom diamond */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 z-[4] text-[10px] text-[#D4B36E]/80"
              >
                ❖
              </span>
            </div>

            {/* ── BOTTOM / RIGHT IVORY INVITATION CARD: Staggered Reveal + Gold Lotus Corners + Clean Ending ── */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden px-7 py-10 text-center sm:px-12 sm:py-12">
              {/* Fine double border inside the ivory panel */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-[#B89252]/35 sm:inset-3.5"
              />
              <LotusBorderCorners
                sizeClass="w-[54px] sm:w-[70px]"
                insetClass="m-2 sm:m-3"
                tone="dark"
              />
              <VineSideBorders
                widthClass="hidden sm:block sm:w-[14px]"
                insetClass="mx-3 my-16"
                tone="dark"
              />

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.75, delay: 0.1, ease: CINEMATIC_EASE }}
                className="relative z-10 font-sans text-[11px] font-medium tracking-[0.27em] text-accent-hover uppercase"
              >
                {openCard.eyebrow}
              </motion.p>

              <motion.h2
                id="revealed-invitation-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.22, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-2 font-display text-[2.1rem] font-semibold tracking-[-0.02em] text-text-primary sm:text-[2.6rem]"
              >
                {invitation.heading}
              </motion.h2>

              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.3, ease: CINEMATIC_EASE }}
                aria-hidden="true"
                className="relative z-10 my-3 flex items-center gap-2.5"
              >
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B89252]/75" />
                <span className="text-[10px] text-[#B89252]">❖</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B89252]/75" />
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.36, ease: CINEMATIC_EASE }}
                className="relative z-10 font-display text-[1.1875rem] italic text-text-secondary sm:text-[1.3125rem]"
              >
                {invitation.familiesLine}
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.46, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-2.5 max-w-[34ch] font-display text-[1.1875rem] leading-relaxed text-text-secondary sm:text-[1.3125rem]"
              >
                {invitation.traditionalLines.join(' ')}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.95, delay: 0.56, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-5 font-display text-[clamp(2rem,5.5vw,2.65rem)] leading-tight font-semibold text-maroon-primary"
              >
                <p>{couple.groomFull}</p>
                <span className="my-1 block font-script text-3xl text-accent-hover sm:text-[2.15rem]">
                  {couple.connector}
                </span>
                <p>{couple.brideFull}</p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.72, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-5 flex flex-col items-center gap-2"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-24 bg-gradient-to-r from-transparent via-[#B89252]/70 to-transparent"
                />
                <p className="font-sans text-xs font-medium tracking-[0.22em] text-text-muted uppercase">
                  17, 18 &amp; 21 February 2027
                </p>
              </motion.div>
            </div>
          </article>
        </CinematicReveal>
      </div>
    </section>
  );
}
