import { Fragment, memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE, SectionCorners } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const TARGET_MS = new Date(SITE_CONTENT.countdown.targetIso).getTime();

const getTimeRemaining = () => {
  const diff = Math.max(0, TARGET_MS - Date.now());
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

// Warm marigold, jasmine & crimson petals drifting gracefully across the ivory temple card
const FLOATING_PETALS = [
  { left: '6%', size: 11, delay: '0s', duration: '14s', drift: '40px', color: '#E08229', rotate: '120deg' },
  { left: '15%', size: 9, delay: '3.0s', duration: '16s', drift: '-26px', color: '#F7E7C8', rotate: '-140deg' },
  { left: '24%', size: 10, delay: '6.2s', duration: '14.5s', drift: '44px', color: '#D4752F', rotate: '180deg' },
  { left: '38%', size: 8, delay: '1.8s', duration: '17s', drift: '-20px', color: '#A52B31', rotate: '90deg' },
  { left: '62%', size: 10, delay: '4.4s', duration: '15s', drift: '30px', color: '#E69232', rotate: '-160deg' },
  { left: '76%', size: 9, delay: '8.0s', duration: '16s', drift: '-34px', color: '#F7E7C8', rotate: '150deg' },
  { left: '85%', size: 11, delay: '2.4s', duration: '14.5s', drift: '-38px', color: '#D4752F', rotate: '110deg' },
  { left: '93%', size: 8, delay: '7.1s', duration: '16.5s', drift: '-24px', color: '#B4383F', rotate: '-120deg' },
] as const;

// Tiny rising sacred ember / incense motes floating up from the homam fire into the painted smoke
const FIRE_MOTES = [
  { left: '47.4%', delay: '0s', duration: '4.6s' },
  { left: '49.8%', delay: '1.4s', duration: '5.2s' },
  { left: '52.0%', delay: '2.8s', duration: '4.4s' },
  { left: '48.7%', delay: '2.1s', duration: '5.6s' },
  { left: '51.2%', delay: '3.7s', duration: '4.9s' },
] as const;

// Subtle glowing gold dust sparkles in the calm ivory light
const GOLD_SPARKLES = [
  { left: '11%', top: '30%', delay: '0s', duration: '5.2s' },
  { left: '19%', top: '64%', delay: '1.8s', duration: '6.0s' },
  { left: '9%', top: '78%', delay: '3.1s', duration: '5.4s' },
  { left: '89%', top: '34%', delay: '0.9s', duration: '5.8s' },
  { left: '81%', top: '68%', delay: '2.4s', duration: '6.2s' },
  { left: '91%', top: '78%', delay: '3.8s', duration: '5.0s' },
] as const;

// Delicate antique-gold lotus mandala gently rotating behind the carved yali crown
const SanctumMandala = memo(function SanctumMandala() {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      className="sky-sunbeams h-full w-full opacity-[0.26]"
    >
      <circle cx="180" cy="180" r="170" stroke="#B68B46" strokeWidth="1" strokeDasharray="3 7" />
      <circle cx="180" cy="180" r="150" stroke="#9A7137" strokeWidth="0.9" />
      <circle cx="180" cy="180" r="126" stroke="#C9A66B" strokeWidth="0.8" strokeDasharray="2 5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path
          key={i}
          d="M180 28 C192 52 192 72 180 90 C168 72 168 52 180 28 Z"
          stroke="#A87E3D"
          strokeWidth="0.9"
          fill="rgba(232,202,138,0.12)"
          transform={`rotate(${i * 22.5} 180 180)`}
        />
      ))}
    </svg>
  );
});

const StepCountdownUnit = memo(function StepCountdownUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center px-[1.5cqw]">
      <span className="font-time text-[4.9cqw] leading-none font-semibold text-[#FFF4D1] tabular-nums [text-shadow:0_1px_4px_rgba(28,10,4,0.96),0_2px_12px_rgba(28,10,4,0.85)]">
        {String(value).padStart(2, '0')}
      </span>
      <span className="mt-[0.55cqw] font-time text-[2.05cqw] font-medium italic tracking-[0.12em] text-[#FFF9EB] [text-shadow:0_1px_4px_rgba(28,10,4,0.96),0_2px_10px_rgba(28,10,4,0.82)]">
        {label}
      </span>
    </div>
  );
});

export default function HeroSection() {
  const { prefersReducedMotion } = useAnimationContext();
  const { couple, countdown } = SITE_CONTENT;
  const [remaining, setRemaining] = useState(getTimeRemaining);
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

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        setRemaining(getTimeRemaining());
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Mins', value: remaining.minutes },
    { label: 'Secs', value: remaining.seconds },
  ];

  const shouldShow = prefersReducedMotion || heroRevealStarted;
  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);
  const dur = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <section
      id="hero"
      aria-label="Wedding Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip overflow-y-clip bg-[#FBF4E4] px-1 py-4 text-[#4A121D] sm:px-4 sm:py-6"
    >
      {/* Crisp royal silk-ivory luminous base matching the rest of the wedding invitation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 66% at 50% 46%, #FFFDF8 0%, #FBF4E4 56%, #F3E6CD 100%)',
        }}
      />

      {/* Whisper-subtle South Indian temple weaving pattern on pure cotton ivory */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.045] mix-blend-multiply"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '210px 210px',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Delicate outer antique-gold hairline double frame matching the rest of the site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[2] border border-[#C7AA73]/55 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[2] border border-[#9A7137]/25 sm:inset-5"
      />
      <SectionCorners tone="gold" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-2 zari-rail opacity-55"
      />

      {/* Faint antique-gold diamond side rails echoing traditional South Indian saree borders (tablet/desktop) */}
      <div
        aria-hidden="true"
        className="temple-side-rail pointer-events-none absolute inset-y-8 left-6 z-[2] hidden w-3 opacity-35 md:block"
      />
      <div
        aria-hidden="true"
        className="temple-side-rail pointer-events-none absolute inset-y-8 right-6 z-[2] hidden w-3 opacity-35 md:block"
      />

      {/* Slow rotating golden lotus-mandala sanctum halo behind the carved yali crown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 z-[2] h-[min(78vw,460px)] w-[min(78vw,460px)] -translate-x-1/2 -translate-y-1/2"
      >
        <SanctumMandala />
      </div>

      {/* Hanging banana-leaf & jasmine garlands swaying delicately at upper outer corners */}
      <img
        src="/images/art/leaves.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="garland-sway-left pointer-events-none absolute top-[-1%] left-[-11%] z-[6] w-[42vw] max-w-[270px] object-contain opacity-[0.86] will-change-transform sm:left-[-2%] sm:w-[24vw]"
      />
      <img
        src="/images/art/leaves.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="garland-sway-right pointer-events-none absolute top-[-1%] right-[-11%] z-[6] w-[42vw] max-w-[270px] -scale-x-100 object-contain opacity-[0.86] will-change-transform sm:right-[-2%] sm:w-[24vw]"
      />

      {/* Twin gleaming brass Kuthu Vilakku oil lamps flanking the enlarged wooden arch on desktop */}
      {[
        { side: 'left', pos: 'left-[4%] xl:left-[10%]' },
        { side: 'right', pos: 'right-[4%] xl:right-[10%]' },
      ].map((lamp) => (
        <div
          key={lamp.side}
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[6%] z-[6] hidden aspect-[675/900] h-[min(42svh,340px)] lg:block ${lamp.pos}`}
        >
          {!prefersReducedMotion && (
            <>
              <span
                className="temple-lamp-glow pointer-events-none absolute top-[26%] left-[33%] h-[22%] w-[26%] rounded-full"
                style={
                  {
                    '--lamp-delay': lamp.side === 'left' ? '0s' : '-0.9s',
                    '--lamp-duration': '2.3s',
                  } as React.CSSProperties
                }
              />
              <span
                className="temple-lamp-glow pointer-events-none absolute top-[28%] left-[50%] h-[26%] w-[30%] rounded-full"
                style={
                  {
                    '--lamp-delay': lamp.side === 'left' ? '-0.6s' : '-1.4s',
                    '--lamp-duration': '2.7s',
                  } as React.CSSProperties
                }
              />
              <span
                className="temple-lamp-glow pointer-events-none absolute top-[26%] left-[67%] h-[22%] w-[26%] rounded-full"
                style={
                  {
                    '--lamp-delay': lamp.side === 'left' ? '-1.1s' : '-0.3s',
                    '--lamp-duration': '2.5s',
                  } as React.CSSProperties
                }
              />
            </>
          )}
          <img
            src="/images/art/lamp-kolam.webp"
            alt=""
            draggable={false}
            className="relative z-[1] h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(74,18,29,0.12)]"
          />
        </div>
      ))}

      {/* Subtle floating warm gold sparkles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
          {GOLD_SPARKLES.map((s, idx) => (
            <span
              key={idx}
              className="murugan-halo-pulse absolute h-1.5 w-1.5 rounded-full bg-[#DFB462] shadow-[0_0_8px_rgba(204,158,72,0.75)]"
              style={{
                left: s.left,
                top: s.top,
                animationDelay: s.delay,
                animationDuration: s.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* Drifting marigold, jasmine & crimson petals flowing softly across the ivory background */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] overflow-hidden"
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

      {/* ── ENLARGED CENTERPIECE: Lord Murugan Sketch + Massive Carved Temple Arch Holding ALL Contents ── */}
      <div className="relative z-10 flex w-full flex-col items-center justify-center">
        {/* Small-to-medium Lord Murugan sketch crowning the wooden yali arch */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={shouldShow ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: dur(1.15), delay: d(0.1), ease: CINEMATIC_EASE }}
          className="relative -mb-4 flex items-center justify-center sm:-mb-5"
        >
          {!prefersReducedMotion && (
            <span className="murugan-halo-pulse pointer-events-none absolute top-[46%] left-1/2 h-[145%] w-[165%] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[transform,opacity]" />
          )}
          <img
            src="/images/art/murugar-sketch.webp"
            alt=""
            draggable={false}
            className="relative z-[1] h-[78px] w-auto object-contain opacity-[0.95] mix-blend-multiply sm:h-[96px] md:h-[106px]"
          />
        </motion.div>

        {/* HUGE commanding carved wooden arch — ALL typography, couple, fire, date, time & countdown sit directly inside */}
        <figure className="relative mx-auto aspect-[1000/1524] w-[min(97vw,calc(86svh*1000/1524))] max-w-[600px] [container-type:inline-size]">
          {/* Soft warm contact shadow grounding the carved base on the ivory silk */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[2%] bottom-[-1.4%] z-0 h-[4.5%] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(56,26,12,0.28) 0%, rgba(92,50,24,0.12) 55%, transparent 82%)',
            }}
          />

          <motion.div
            initial={false}
            animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.975 }}
            transition={{ duration: dur(1.25), delay: d(0.05), ease: CINEMATIC_EASE }}
            className="relative z-[1] h-full w-full will-change-[transform,opacity]"
          >
            <picture className="block h-full w-full">
              <source type="image/avif" srcSet="/images/art/hero-arch-cutout.avif" />
              <source
                type="image/webp"
                srcSet="/images/art/hero-arch-cutout-640w.webp 640w, /images/art/hero-arch-cutout.webp 1000w"
                sizes="(min-width: 768px) 600px, 97vw"
              />
              <img
                src="/images/art/hero-arch-cutout.webp"
                width={1000}
                height={1524}
                alt={`${couple.groomFull} and ${couple.brideFull} seated beneath a carved South Indian temple wedding arch by the sacred homam fire`}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(58,28,12,0.18)]"
              />
            </picture>
          </motion.div>

          {/* Subtle warm flickering homam fire radiance & rising sacred ember motes */}
          {!prefersReducedMotion && (
            <>
              <span
                aria-hidden="true"
                className="homam-fire-glow pointer-events-none absolute top-[61.5%] left-1/2 z-[2] h-[11%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[transform,opacity]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
                {FIRE_MOTES.map((mote, idx) => (
                  <span
                    key={idx}
                    className="homam-mote absolute top-[60%] h-[3px] w-[3px] rounded-full bg-[#FFE29E] shadow-[0_0_6px_rgba(255,204,96,0.95)] will-change-transform"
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

          {/* ── INSIDE ARCH (Upper Sky): Full Cursive "Rahul R Weds Oviya S" ── */}
          <div className="pointer-events-none absolute top-[39.6%] left-1/2 z-20 flex w-[44%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <h1 className="flex flex-col items-center justify-center text-center font-script leading-[0.98] [text-shadow:0_1px_12px_rgba(255,250,236,0.96),0_0_4px_rgba(255,252,244,0.88)]">
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: dur(1.1), delay: d(0.95), ease: CINEMATIC_EASE }}
                className="whitespace-nowrap text-[9.4cqw] font-normal text-[#4A121D] will-change-[transform,opacity]"
              >
                {couple.groomFull}
              </motion.span>
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.78 }}
                transition={{ duration: dur(0.9), delay: d(1.3), ease: CINEMATIC_EASE }}
                className="my-[0.12cqw] whitespace-nowrap text-[5.7cqw] leading-none text-[#8A4E14] will-change-[transform,opacity]"
              >
                Weds
              </motion.span>
              <motion.span
                initial={false}
                animate={shouldShow ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ duration: dur(1.1), delay: d(1.12), ease: CINEMATIC_EASE }}
                className="whitespace-nowrap text-[9.4cqw] font-normal text-[#4A121D] will-change-[transform,opacity]"
              >
                {couple.brideFull}
              </motion.span>
            </h1>
          </div>

          {/* ── INSIDE ARCH (Lower Stone Steps): Pure Text — NO Textbox ──────── */}
          <motion.div
            initial={false}
            animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: dur(1.05), delay: d(1.8), ease: CINEMATIC_EASE }}
            className="pointer-events-none absolute top-[82.6%] left-1/2 z-20 flex w-[45%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
          >
            <p className="whitespace-nowrap font-time text-[3.2cqw] font-medium italic tracking-[0.04em] text-[#FFF9EB] [text-shadow:0_1px_4px_rgba(28,10,4,0.96),0_2px_14px_rgba(28,10,4,0.86)]">
              18 February 2027
            </p>
            <p className="mt-[0.25cqw] whitespace-nowrap font-time text-[2.6cqw] font-normal italic tracking-[0.03em] text-[#FFE8B0] [text-shadow:0_1px_4px_rgba(28,10,4,0.96),0_2px_12px_rgba(28,10,4,0.84)]">
              9:00 AM – 10:00 AM
            </p>

            <div className="my-[1.05cqw] flex w-[76%] items-center justify-center gap-[1.4cqw]">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFE29E]/80 shadow-[0_1px_4px_rgba(28,10,4,0.8)]" />
              <span className="whitespace-nowrap font-time text-[2.1cqw] font-medium italic tracking-[0.14em] text-[#FFF4D1] [text-shadow:0_1px_4px_rgba(28,10,4,0.95),0_2px_10px_rgba(28,10,4,0.82)]">
                Wedding In
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFE29E]/80 shadow-[0_1px_4px_rgba(28,10,4,0.8)]" />
            </div>

            <div
              role="timer"
              aria-label={countdown.timerAriaLabel}
              className="flex items-center justify-center"
            >
              {units.map((unit, index) => (
                <Fragment key={unit.label}>
                  <StepCountdownUnit value={unit.value} label={unit.label} />
                  {index < units.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-[4.2cqw] w-px bg-[#FFE29E]/55 shadow-[0_1px_4px_rgba(28,10,4,0.8)]"
                    />
                  )}
                </Fragment>
              ))}
            </div>
          </motion.div>
        </figure>
      </div>
    </section>
  );
}
