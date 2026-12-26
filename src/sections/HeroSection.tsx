import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, SectionCorners } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

// Gentle marigold, jasmine & crimson petals drifting softly across the temple courtyard
const FLOATING_PETALS = [
  { left: '7%', size: 9, delay: '0s', duration: '14s', drift: '20px', color: '#E08229', rotate: '120deg' },
  { left: '19%', size: 7, delay: '3.6s', duration: '16s', drift: '-16px', color: '#F7E7C8', rotate: '-140deg' },
  { left: '33%', size: 8, delay: '7.2s', duration: '15s', drift: '18px', color: '#D4752F', rotate: '160deg' },
  { left: '67%', size: 8, delay: '4.8s', duration: '15.5s', drift: '-18px', color: '#E69232', rotate: '-150deg' },
  { left: '81%', size: 7, delay: '1.9s', duration: '16.5s', drift: '-16px', color: '#F7E7C8', rotate: '140deg' },
  { left: '93%', size: 9, delay: '6.4s', duration: '14.5s', drift: '-20px', color: '#B4383F', rotate: '-120deg' },
] as const;

// Tiny rising sacred ember / incense motes floating gently above the homam fire
const FIRE_MOTES = [
  { left: '46.6%', delay: '0s', duration: '4.6s' },
  { left: '49.8%', delay: '1.4s', duration: '5.2s' },
  { left: '53.0%', delay: '2.8s', duration: '4.4s' },
  { left: '48.2%', delay: '2.1s', duration: '5.6s' },
] as const;

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple } = SITE_CONTENT;
  const [heroRevealStarted, setHeroRevealStarted] = useState(() => {
    try {
      return window.sessionStorage.getItem('ro-wedding-envelope-opened') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleHeroReveal = () => setHeroRevealStarted(true);
    document.addEventListener('ro-wedding-hero-reveal', handleHeroReveal);
    return () => document.removeEventListener('ro-wedding-hero-reveal', handleHeroReveal);
  }, []);

  const shouldShow = prefersReducedMotion || heroRevealStarted;
  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const dur = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#F5EED9] text-[#4A121D] sm:h-[100svh] sm:min-h-[700px]"
    >
      {/* Pure warm cream-ivory stationery ground flowing seamlessly into #open-card (#F3E9D7) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(180deg, #F7F0DC 0%, #F5EED9 64%, #F4ECDA 84%, #F3E9D7 100%)',
        }}
      />

      {/* Regal upper temple background design: floral thoranam swags + faint champagne-gold scalloped arches & lotus vines */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        transition={{ duration: dur(1.2), delay: d(0.08), ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[0] h-[44%] w-full overflow-hidden sm:h-[46%] lg:-top-[2%]"
      >
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/art/hero-top-backdrop-640w.avif 720w, /images/art/hero-top-backdrop.avif 1440w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/art/hero-top-backdrop-640w.webp 720w, /images/art/hero-top-backdrop.webp 1440w"
            sizes="100vw"
          />
          <img
            src="/images/art/hero-top-backdrop.webp"
            alt=""
            width={1568}
            height={672}
            className="h-full w-full object-cover object-top"
          />
        </picture>
      </motion.div>

      {/* Unified warm sandstone floor plane connecting the twin mandapam wings & arch solidly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[0] h-[28%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(243,233,215,0) 0%, rgba(232,216,188,0.42) 44%, rgba(243,233,215,0.92) 90%, #F3E9D7 100%)',
        }}
      />

      {/* ── FULL-BLEED LEFT & RIGHT TEMPLE COURTYARD WINGS (gopurams, mandapam corridors, banana trees, lotuses, kolam floor) ── */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
        transition={{ duration: dur(1.3), delay: d(0.1), ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[72%] w-[52%] max-w-[680px] sm:h-[94%] sm:w-[44%] lg:w-[43%]"
      >
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/art/courtyard-wing-640w.avif 640w, /images/art/courtyard-wing.avif 800w"
            sizes="(min-width: 1024px) 43vw, 52vw"
          />
          <source
            type="image/webp"
            srcSet="/images/art/courtyard-wing-640w.webp 640w, /images/art/courtyard-wing.webp 800w"
            sizes="(min-width: 1024px) 43vw, 52vw"
          />
          <img
            src="/images/art/courtyard-wing.webp"
            alt=""
            width={800}
            height={1328}
            className="h-full w-full object-cover object-left-bottom sm:object-contain sm:object-left-bottom"
          />
        </picture>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
        transition={{ duration: dur(1.3), delay: d(0.1), ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute right-0 bottom-0 z-[1] h-[72%] w-[52%] max-w-[680px] -scale-x-100 sm:h-[94%] sm:w-[44%] lg:w-[43%]"
      >
        <picture className="block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/art/courtyard-wing-640w.avif 640w, /images/art/courtyard-wing.avif 800w"
            sizes="(min-width: 1024px) 43vw, 52vw"
          />
          <source
            type="image/webp"
            srcSet="/images/art/courtyard-wing-640w.webp 640w, /images/art/courtyard-wing.webp 800w"
            sizes="(min-width: 1024px) 43vw, 52vw"
          />
          <img
            src="/images/art/courtyard-wing.webp"
            alt=""
            width={800}
            height={1328}
            className="h-full w-full object-cover object-left-bottom sm:object-contain sm:object-left-bottom"
          />
        </picture>
      </motion.div>

      {/* ── LARGE SWAYING MARIGOLD, JASMINE, MANGO-LEAF & BRASS BELL GARLANDS AT BOTH CORNERS ── */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[-1px] left-[1%] z-[6] w-[15.5vw] max-w-[92px] sm:left-[2%] sm:w-[8.6vw] sm:max-w-[116px] ${
          prefersReducedMotion ? '' : 'garland-sway-left origin-top'
        }`}
      >
        <picture className="block w-full">
          <source type="image/avif" srcSet="/images/art/bell-garland.avif" />
          <img
            src="/images/art/bell-garland.webp"
            alt=""
            width={320}
            height={1022}
            className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(74,34,16,0.18)]"
          />
        </picture>
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[-1px] right-[1%] z-[6] w-[15.5vw] max-w-[92px] sm:right-[2%] sm:w-[8.6vw] sm:max-w-[116px] ${
          prefersReducedMotion ? '' : 'garland-sway-right origin-top'
        }`}
      >
        <picture className="block w-full -scale-x-100">
          <source type="image/avif" srcSet="/images/art/bell-garland.avif" />
          <img
            src="/images/art/bell-garland.webp"
            alt=""
            width={320}
            height={1022}
            className="h-auto w-full object-contain drop-shadow-[0_6px_12px_rgba(74,34,16,0.18)]"
          />
        </picture>
      </div>

      {/* Extra inner swaying bell drops on wider tablet/desktop screens */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[-1px] left-[14%] z-[5] hidden w-[5.8vw] max-w-[74px] md:block ${
          prefersReducedMotion ? '' : 'garland-sway-right origin-top'
        }`}
        style={{ animationDelay: '-2.2s' }}
      >
        <img
          src="/images/art/bell-garland.webp"
          alt=""
          width={320}
          height={1022}
          className="h-auto w-full object-contain opacity-95 drop-shadow-[0_4px_10px_rgba(74,34,16,0.15)]"
        />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[-1px] right-[14%] z-[5] hidden w-[5.8vw] max-w-[74px] md:block ${
          prefersReducedMotion ? '' : 'garland-sway-left origin-top'
        }`}
        style={{ animationDelay: '-1.6s' }}
      >
        <img
          src="/images/art/bell-garland.webp"
          alt=""
          width={320}
          height={1022}
          className="h-auto w-full -scale-x-100 object-contain opacity-95 drop-shadow-[0_4px_10px_rgba(74,34,16,0.15)]"
        />
      </div>

      {/* Subtle antique gold top rail & corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[12] h-1.5 zari-rail opacity-55"
      />
      <SectionCorners tone="gold" />

      {/* Gentle bottom fade joining seamlessly into OpenCardSection (#F3E9D7) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(243,233,215,0) 0%, rgba(243,233,215,0.62) 60%, #F3E9D7 100%)',
        }}
      />

      {/* Subtle localized cream cushion directly behind date & time so lotuses remain vivid on both sides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[14%]"
        style={{
          background:
            'radial-gradient(ellipse 58% 95% at 50% 80%, rgba(243,233,215,0.92) 0%, rgba(243,233,215,0.52) 56%, rgba(243,233,215,0) 100%)',
        }}
      />

      {/* Subtle drifting marigold, jasmine & rose petals */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[20] overflow-hidden"
        >
          {FLOATING_PETALS.map((petal, idx) => (
            <span
              key={idx}
              className="temple-petal absolute top-[-4%] rounded-full will-change-transform"
              style={
                {
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${Math.round(petal.size * 0.62)}px`,
                  backgroundColor: petal.color,
                  animationDelay: petal.delay,
                  animationDuration: petal.duration,
                  '--petal-drift': petal.drift,
                  '--petal-rot': petal.rotate,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* ── LOWERED, GRAND CENTER STAGE: Lord Murugan + Full Carved Wooden Arch (with both pillars) + Couple & Steps ── */}
      <div className="relative z-10 flex w-full flex-col items-center justify-end px-2 pt-14 sm:pt-12">
        <figure className="relative z-[4] mx-auto aspect-[1000/1524] w-[min(78vw,calc(62svh*1000/1524))] max-w-[395px] [container-type:inline-size] sm:w-[min(42vw,calc(67svh*1000/1524))] sm:max-w-[440px]">
          {/* Soft golden-sepia Lord Murugan anchored right above the carved arch crown */}
          <motion.div
            initial={false}
            animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: dur(1.1), delay: d(0.2), ease: CINEMATIC_EASE }}
            className="pointer-events-none absolute top-[-29%] left-1/2 z-[3] w-[39%] -translate-x-1/2 sm:top-[-29%] sm:w-[37%]"
          >
            <picture className="block w-full [mask-image:linear-gradient(180deg,#000_0%,#000_82%,transparent_100%)]">
              <source type="image/avif" srcSet="/images/art/murugan-bust.avif" />
              <img
                src="/images/art/murugan-bust.webp"
                alt="Lord Murugan blessing the wedding"
                width={640}
                height={935}
                fetchPriority="high"
                className="h-auto w-full object-contain drop-shadow-[0_0_24px_rgba(255,246,216,0.65)]"
              />
            </picture>
          </motion.div>

          {/* Grounded contact shadow anchoring the wooden pillars onto the sandstone courtyard floor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-10%] bottom-[-1.2%] z-[1] h-[4.5%] rounded-[100%]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(72,40,18,0.34) 0%, rgba(72,40,18,0.12) 56%, rgba(72,40,18,0) 82%)',
            }}
          />

          {/* Full carved wooden temple arch WITH both vertical pillars, couple, homam fire & clean stone kolam steps */}
          <motion.div
            initial={false}
            animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: dur(1.15), delay: d(0.32), ease: CINEMATIC_EASE }}
            className="relative z-[2] h-full w-full will-change-[transform,opacity]"
          >
            <picture className="block h-full w-full">
              <source type="image/avif" srcSet="/images/art/hero-arch-cutout.avif" />
              <source
                type="image/webp"
                srcSet="/images/art/hero-arch-cutout-640w.webp 640w, /images/art/hero-arch-cutout.webp 1000w"
                sizes="(min-width: 768px) 440px, 78vw"
              />
              <img
                src="/images/art/hero-arch-cutout.webp"
                width={1000}
                height={1524}
                alt={`Carved South Indian wooden temple arch with pillars framing ${couple.groomFull} and ${couple.brideFull} seated by the sacred homam fire`}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(74,34,16,0.2)]"
              />
            </picture>
          </motion.div>

          {/* Subtle warm flickering homam fire radiance & rising sacred ember motes */}
          {!prefersReducedMotion && (
            <>
              <span
                aria-hidden="true"
                className="homam-fire-glow pointer-events-none absolute top-[62.5%] left-1/2 z-[5] h-[14%] w-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[transform,opacity]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
                {FIRE_MOTES.map((mote, idx) => (
                  <span
                    key={idx}
                    className="homam-mote absolute top-[62%] h-[3px] w-[3px] rounded-full bg-[#FFE29E] shadow-[0_0_5px_rgba(255,204,96,0.9)] will-change-transform"
                    style={{
                      left: mote.left,
                      animationDelay: mote.delay,
                      animationDuration: mote.duration,
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Previous iconic font (Bodoni Moda / font-hero-names) set inside the sunlit archway */}
          <div className="pointer-events-none absolute top-[39.2%] left-1/2 z-20 flex w-[48%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <h1 className="flex flex-col items-center justify-center text-center font-hero-names leading-[1.06] tracking-[0.015em] text-[#4A121D] [text-shadow:0_1px_12px_rgba(255,251,240,0.96)]">
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ duration: dur(1.05), delay: d(0.95), ease: CINEMATIC_EASE }}
                className="whitespace-nowrap text-[7.8cqw] font-semibold will-change-[transform,opacity]"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                transition={{ duration: dur(0.85), delay: d(1.3), ease: CINEMATIC_EASE }}
                className="my-[0.7cqw] whitespace-nowrap font-display text-[5.0cqw] font-medium italic leading-none tracking-[0.08em] text-[#9A7137] will-change-[transform,opacity]"
              >
                Weds
              </motion.span>
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ duration: dur(1.05), delay: d(1.12), ease: CINEMATIC_EASE }}
                className="whitespace-nowrap text-[7.8cqw] font-semibold will-change-[transform,opacity]"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </div>
        </figure>
      </div>

      {/* ── CLEAN, SPACIOUS DATE & TIME BELOW THE ARCH (No Countdown, No "Wedding In") ── */}
      <motion.div
        initial={false}
        animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: dur(1.0), delay: d(1.7), ease: CINEMATIC_EASE }}
        className="relative z-20 flex w-full flex-col items-center gap-0.5 px-4 pt-3 pb-6 text-center sm:pt-3.5 sm:pb-6"
      >
        <p className="font-time text-[1.15rem] font-semibold italic tracking-[0.06em] text-[#4A121D] sm:text-[1.3rem]">
          18 February 2027
        </p>
        <p className="font-time text-[0.95rem] font-medium italic tracking-[0.05em] text-[#7B1F18] sm:text-[1.05rem]">
          9:00 AM – 10:00 AM
        </p>
      </motion.div>

      {/* Subtle antique-gold scroll connector hairline linking Hero cleanly into OpenCardSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center"
      >
        <span className="h-px w-full max-w-[920px] bg-gradient-to-r from-transparent via-[#C7AA73]/65 to-transparent" />
      </div>
    </section>
  );
}
