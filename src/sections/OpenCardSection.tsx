import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CINEMATIC_EASE, CinematicReveal } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

/**
 * Reusable gold lotus fan-mandala corner flourish sourced from the royal envelope border.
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
      : 'opacity-76 drop-shadow-[0_1px_4px_rgba(24,5,9,0.4)]';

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
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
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
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
        }}
      />
    </>
  );
}

export default function OpenCardSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, invitation, openCard } = SITE_CONTENT;
  // Observe the visible outer maroon rectangle (NOT the clipped text node) so write-on ALWAYS triggers reliably!
  const panelRef = useRef<HTMLDivElement>(null);
  const panelInView = useInView(panelRef, { once: true, amount: 0.15 });
  const shouldWrite = prefersReducedMotion || panelInView;

  return (
    <section
      id="open-card"
      aria-labelledby="revealed-invitation-heading"
      className="relative flex w-full justify-center overflow-x-clip bg-[#F3E9D7] px-4 py-8 sm:px-8 sm:py-12"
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
        sizeClass="w-[74px] sm:w-[126px] md:w-[152px]"
        insetClass="m-2.5 sm:m-4"
        tone="dark"
      />
      <VineSideBorders
        widthClass="hidden sm:block sm:w-[20px] md:w-[26px]"
        insetClass="mx-3.5 my-24 sm:mx-5 sm:my-32"
        tone="dark"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[620px] flex-col items-center justify-center">
        <CinematicReveal className="w-full">
          <article className="flex w-full flex-col overflow-hidden border border-[#B89252]/75 bg-[#FFFCF5] shadow-[0_24px_60px_rgba(74,18,29,0.22)]">
            {/* ── COMPACT HORIZONTAL VELVET-MAROON RECTANGLE: Enlarged Cursive R & O Centered Dead-On ── */}
            <div
              ref={panelRef}
              className="relative flex h-[204px] w-full items-center justify-center overflow-hidden sm:h-[230px] md:h-[248px]"
              style={{
                background:
                  'radial-gradient(ellipse 72% 85% at 50% 50%, #5B2028 0%, #3E121A 60%, #2B0A11 100%)',
              }}
            >
              {/* Delicate fine gold inner hairline frame */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 z-[1] border border-[#F9CE8A]/45 sm:inset-2.5"
              />

              {/* Ornate gold lotus-mandala corner flourishes (all 4 corners) */}
              <LotusBorderCorners
                sizeClass="w-[62px] sm:w-[80px] md:w-[92px]"
                insetClass="m-1.5 sm:m-2"
                tone="gold"
              />

              {/* Slender repeating gold lotus-and-leaf vine borders down left & right */}
              <VineSideBorders
                widthClass="w-[15px] sm:w-[18px] md:w-[20px]"
                insetClass="mx-2 my-11 sm:mx-2.5 sm:my-14"
                tone="gold"
              />

              {/* Subtle wide symmetrical lotus & sikku kolam sketch dead-center behind R & O (no spotlight glow) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center px-6 sm:px-10"
              >
                <picture className="block w-full max-w-[340px] opacity-[0.22] sm:max-w-[420px]">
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

              {/* Enlarged Centered Cursive R & O matching EXACT border gold (#F9CE8A / #FCD497 / #FFDAA0) — zero top clipping! */}
              <div className="relative z-[5] flex items-center justify-center px-4">
                <div className="relative">
                  <motion.div
                    initial={false}
                    animate={
                      shouldWrite
                        ? { clipPath: 'inset(-28% -6% -28% -6%)', opacity: 1 }
                        : { clipPath: 'inset(-28% 104% -28% -6%)', opacity: 0.9 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 2.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="will-change-[clip-path,opacity]"
                  >
                    <p
                      aria-label="R & O monogram"
                      className="ro-foil-text select-none whitespace-nowrap px-4 pt-6 pb-4 text-center font-script text-[5.4rem] leading-[1.35] tracking-[0.045em] text-[#FCD497] sm:text-[6.4rem] md:text-[6.9rem]"
                    >
                      R<span className="mx-2.5 text-[0.74em] align-[0.05em] sm:mx-3">&amp;</span>O
                    </p>
                  </motion.div>

                  {/* Delicate glowing gold nib spark gliding smoothly across R & O as it writes */}
                  {!prefersReducedMotion && shouldWrite && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ left: '4%', opacity: 0, scale: 0.5 }}
                      animate={{
                        left: ['4%', '50%', '96%'],
                        opacity: [0, 1, 0],
                        scale: [0.5, 1.15, 0.4],
                      }}
                      transition={{
                        duration: 2.15,
                        delay: 0.15,
                        ease: [0.22, 1, 0.36, 1],
                        opacity: { times: [0, 0.16, 1], duration: 2.15, delay: 0.15 },
                      }}
                      className="pointer-events-none absolute top-[54%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF5DA] shadow-[0_0_14px_4px_rgba(252,212,151,0.9)]"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* ── IVORY INVITATION CARD: All Headings Dead-Center, Compact Balanced Size, Clean Ending ── */}
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden px-6 py-8 text-center sm:px-10 sm:py-10">
              {/* Fine double border inside the ivory panel */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-[#B89252]/35 sm:inset-3"
              />
              <LotusBorderCorners
                sizeClass="w-[52px] sm:w-[66px]"
                insetClass="m-2 sm:m-2.5"
                tone="dark"
              />
              <VineSideBorders
                widthClass="hidden sm:block sm:w-[14px]"
                insetClass="mx-2.5 my-16"
                tone="dark"
              />

              {/* Subtle delicate gopuram, bell, kolam & lotus wreath sketch framing the couple's names */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] flex -translate-y-1/2 items-center justify-center px-3 sm:px-8"
              >
                <picture className="block w-full max-w-[330px] opacity-[0.42] sm:max-w-[400px]">
                  <source type="image/avif" srcSet="/images/art/couple-bg-sketch.avif" />
                  <img
                    src="/images/art/couple-bg-sketch.webp"
                    alt=""
                    width={720}
                    height={959}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-contain"
                  />
                </picture>
              </div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.75, delay: 0.1, ease: CINEMATIC_EASE }}
                className="relative z-10 w-full text-center font-sans text-[10.5px] font-medium tracking-[0.26em] text-accent-hover uppercase sm:text-[11px]"
              >
                {openCard.eyebrow}
              </motion.p>

              <motion.h2
                id="revealed-invitation-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.2, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-2 w-full text-center font-display text-[1.95rem] font-semibold tracking-[-0.02em] text-text-primary sm:text-[2.45rem]"
              >
                {invitation.heading}
              </motion.h2>

              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.28, ease: CINEMATIC_EASE }}
                aria-hidden="true"
                className="relative z-10 my-2.5 flex items-center justify-center gap-2.5"
              >
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B89252]/75" />
                <span className="text-[10px] text-[#B89252]">❖</span>
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B89252]/75" />
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.34, ease: CINEMATIC_EASE }}
                className="relative z-10 w-full text-center font-display text-[1.125rem] italic text-text-secondary sm:text-[1.25rem]"
              >
                {invitation.familiesLine}
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.85, delay: 0.44, ease: CINEMATIC_EASE }}
                className="relative z-10 mx-auto mt-2 max-w-[36ch] text-center font-display text-[1.125rem] leading-relaxed text-text-secondary sm:text-[1.25rem]"
              >
                {invitation.traditionalLines.join(' ')}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.54, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-4 flex w-full flex-col items-center text-center font-display text-[clamp(1.9rem,5vw,2.5rem)] leading-tight font-semibold text-maroon-primary"
              >
                <p>{couple.groomFull}</p>
                <span className="my-0.5 block font-script text-3xl text-accent-hover sm:text-[2.1rem]">
                  {couple.connector}
                </span>
                <p>{couple.brideFull}</p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: 0.68, ease: CINEMATIC_EASE }}
                className="relative z-10 mt-4 flex w-full flex-col items-center gap-2 text-center"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-24 bg-gradient-to-r from-transparent via-[#B89252]/70 to-transparent"
                />
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] text-text-muted uppercase sm:text-xs">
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
