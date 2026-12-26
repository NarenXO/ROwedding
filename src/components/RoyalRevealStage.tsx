import type { CSSProperties, RefObject } from 'react';
import { SITE_CONTENT } from '@/data/content';

export interface RoyalRevealStageRefs {
  sunburstRef: RefObject<SVGSVGElement | null>;
  lotusRingRef: RefObject<SVGSVGElement | null>;
  innerHaloRef: RefObject<SVGSVGElement | null>;
  archFrameRef: RefObject<SVGPathElement | null>;
  archInnerRef: RefObject<SVGPathElement | null>;
  sunSweepRef: RefObject<HTMLDivElement | null>;
  cornerRefs: RefObject<(SVGSVGElement | null)[]>;
  eyebrowRef: RefObject<HTMLDivElement | null>;
  groomRef: RefObject<HTMLSpanElement | null>;
  wedsWrapRef: RefObject<HTMLDivElement | null>;
  wedsRef: RefObject<HTMLSpanElement | null>;
  brideRef: RefObject<HTMLSpanElement | null>;
  footerMetaRef: RefObject<HTMLDivElement | null>;
  bottomCrestRef: RefObject<HTMLDivElement | null>;
}

const CASCADING_PETALS = [
  { left: '4%', size: 11, delay: '-1.8s', duration: '9.5s', drift: '30px', color: '#E08229', rotate: '165deg' },
  { left: '11%', size: 8, delay: '-5.6s', duration: '11.2s', drift: '-22px', color: '#FFF7E2', rotate: '-130deg' },
  { left: '18%', size: 10, delay: '-3.1s', duration: '10.4s', drift: '26px', color: '#B4383F', rotate: '150deg' },
  { left: '25%', size: 7, delay: '-7.4s', duration: '12.1s', drift: '-20px', color: '#E5B24C', rotate: '-145deg' },
  { left: '32%', size: 9, delay: '-0.9s', duration: '10.8s', drift: '24px', color: '#FFF9EC', rotate: '135deg' },
  { left: '39%', size: 8, delay: '-4.9s', duration: '11.5s', drift: '-24px', color: '#D4752F', rotate: '-160deg' },
  { left: '46%', size: 10, delay: '-8.2s', duration: '10.2s', drift: '20px', color: '#C6473D', rotate: '140deg' },
  { left: '53%', size: 7, delay: '-2.4s', duration: '12.4s', drift: '-22px', color: '#F0BC58', rotate: '-125deg' },
  { left: '60%', size: 9, delay: '-6.1s', duration: '11.0s', drift: '26px', color: '#FFF6DE', rotate: '155deg' },
  { left: '67%', size: 10, delay: '-1.2s', duration: '10.6s', drift: '-26px', color: '#E29231', rotate: '-150deg' },
  { left: '74%', size: 8, delay: '-4.0s', duration: '11.8s', drift: '18px', color: '#B4383F', rotate: '130deg' },
  { left: '81%', size: 9, delay: '-7.9s', duration: '10.9s', drift: '-24px', color: '#FFF8E6', rotate: '-140deg' },
  { left: '88%', size: 11, delay: '-2.7s', duration: '9.8s', drift: '-28px', color: '#DA802B', rotate: '170deg' },
  { left: '94%', size: 8, delay: '-5.2s', duration: '12.0s', drift: '-18px', color: '#EBB652', rotate: '-135deg' },
] as const;

const SPARKLE_STARS = [
  { left: '12%', top: '24%', size: 12, delay: '-0.6s' },
  { left: '88%', top: '22%', size: 11, delay: '-2.1s' },
  { left: '19%', top: '42%', size: 9, delay: '-3.4s' },
  { left: '81%', top: '44%', size: 10, delay: '-1.3s' },
  { left: '15%', top: '65%', size: 11, delay: '-4.2s' },
  { left: '85%', top: '66%', size: 9, delay: '-2.7s' },
  { left: '34%', top: '18%', size: 10, delay: '-1.9s' },
  { left: '66%', top: '19%', size: 10, delay: '-3.8s' },
  { left: '28%', top: '76%', size: 9, delay: '-0.9s' },
  { left: '72%', top: '75%', size: 11, delay: '-2.9s' },
] as const;

const GOLD_MOTES = [
  { left: '10%', top: '52%', size: 4, delay: '-0.7s' },
  { left: '22%', top: '31%', size: 3.5, delay: '-2.3s' },
  { left: '30%', top: '62%', size: 4, delay: '-3.8s' },
  { left: '42%', top: '22%', size: 3, delay: '-1.4s' },
  { left: '58%', top: '23%', size: 3.5, delay: '-4.5s' },
  { left: '70%', top: '60%', size: 4, delay: '-2.8s' },
  { left: '78%', top: '33%', size: 3.5, delay: '-0.3s' },
  { left: '90%', top: '50%', size: 4, delay: '-3.2s' },
  { left: '46%', top: '80%', size: 3.5, delay: '-1.9s' },
  { left: '54%', top: '79%', size: 3, delay: '-4.1s' },
] as const;

const LAMP_EMBERS = [
  { left: '10%', delay: '-0.4s', duration: '3.2s' },
  { left: '11.4%', delay: '-1.9s', duration: '3.8s' },
  { left: '88.6%', delay: '-0.9s', duration: '3.4s' },
  { left: '90%', delay: '-2.3s', duration: '3.9s' },
] as const;

const TOP_SWAGS = [
  { left: '0%', width: 'w-[28vw] max-w-[230px]', flip: false, delay: '0s', sway: 'garland-sway-left' },
  { left: '24%', width: 'w-[22vw] max-w-[180px]', flip: true, delay: '-1.4s', sway: 'garland-sway-right' },
  { left: '41%', width: 'w-[20vw] max-w-[170px]', flip: false, delay: '-2.6s', sway: 'garland-sway-left' },
  { left: '58%', width: 'w-[22vw] max-w-[180px]', flip: true, delay: '-0.9s', sway: 'garland-sway-right' },
  { left: '76%', width: 'w-[28vw] max-w-[230px]', flip: true, delay: '-1.9s', sway: 'garland-sway-right' },
] as const;

function HangingBell({
  className,
  delay,
  gradId,
}: {
  className: string;
  delay: string;
  gradId: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 62"
      fill="none"
      className={`pointer-events-none absolute top-0 origin-top ${className}`}
      style={{ animationDelay: delay }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A97C33" />
          <stop offset="35%" stopColor="#FCE0A2" />
          <stop offset="72%" stopColor="#D6A858" />
          <stop offset="100%" stopColor="#8E6424" />
        </linearGradient>
      </defs>
      <line x1="14" y1="0" x2="14" y2="28" stroke="#B68A41" strokeWidth="1.2" />
      <circle cx="14" cy="10" r="2.2" fill="#E8BF6E" stroke="#9E7432" strokeWidth="0.6" />
      <circle cx="14" cy="18" r="2.6" fill="#FFF7E2" stroke="#D1A659" strokeWidth="0.6" />
      <circle cx="14" cy="26" r="2.2" fill="#E08229" />
      {/* Brass temple bell dome */}
      <path
        d="M9 31 C9 27, 19 27, 19 31 L22 44 C22 47, 25 49, 25 51 L3 51 C3 49, 6 47, 6 44 Z"
        fill={`url(#${gradId})`}
        stroke="#8B6225"
        strokeWidth="0.9"
      />
      <circle cx="14" cy="54" r="2.4" fill="#9E7432" />
    </svg>
  );
}

/**
 * Brand-new richly animated royal wedding reveal stage (replaces sparse old TempleRevealDecor layout):
 * - Sunlit silk ivory canvas framed by self-drawing scalloped gold-foil mandapam arches
 * - Multi-layer counter-rotating gilded sunburst, sacred lotus ring, and breathing pearl halo
 * - Swaying top banana-leaf jasmine festoons & hanging antique brass temple bells
 * - Cascading marigold/jasmine/crimson flower petals, twinkling gold stars & drifting dust motes
 * - Twin standing brass oil lamps with live flickering flame tongues, glow pools & rising spark embers
 * - Diagonal warm golden god-ray sweep behind animated handwritten "Rahul / Weds / Oviya" calligraphy
 */
export function RoyalRevealStage({
  refs,
  prefersReducedMotion,
}: {
  refs: RoyalRevealStageRefs;
  prefersReducedMotion: boolean;
}) {
  const { couple, opening } = SITE_CONTENT;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 76% 62% at 50% 48%, #FFFBF0 0%, #F9EED7 52%, #EFE0BE 100%)',
      }}
    >
      {/* Subtle royal diamond-lotus silk brocade weave across entire viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '210px 210px',
          backgroundPosition: 'center',
        }}
      />

      {/* ── 1. Multi-Layer Rotating Celestial Sunburst + Counter-Rotating Sacred Lotus Ring ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Outer 24-ray gilded sunburst (warmest at center, dissolves softly into sunlit mist at outer edges) */}
        <svg
          ref={refs.sunburstRef}
          viewBox="0 0 600 600"
          fill="none"
          className="absolute h-[min(126vw,840px)] w-[min(126vw,840px)] will-change-transform"
        >
          <defs>
            <linearGradient id="rr-ray" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBF4E4" stopOpacity="0" />
              <stop offset="42%" stopColor="#E6BE6C" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#D4A24B" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          {Array.from({ length: 24 }, (_, i) => (
            <polygon
              key={i}
              points="300,300 288,0 312,0"
              fill="url(#rr-ray)"
              transform={`rotate(${i * 15} 300 300)`}
            />
          ))}
        </svg>

        {/* Middle counter-rotating 16-petal filigree lotus ring */}
        <svg
          ref={refs.lotusRingRef}
          viewBox="0 0 460 460"
          fill="none"
          className="absolute h-[min(96vw,600px)] w-[min(96vw,600px)] text-[#B8893D]/[0.32] will-change-transform"
        >
          <circle cx="230" cy="230" r="214" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" fill="none" />
          <circle cx="230" cy="230" r="198" stroke="currentColor" strokeWidth="0.9" fill="none" />
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 22.5} 230 230)`}>
              <path
                d="M230 20 Q247 68 230 102 Q213 68 230 20 Z"
                stroke="currentColor"
                strokeWidth="0.95"
                fill="#E8BE6E"
                fillOpacity="0.07"
              />
              <circle cx="230" cy="14" r="2.2" fill="currentColor" />
            </g>
          ))}
        </svg>

        {/* Inner breathing scalloped pearl halo */}
        <svg
          ref={refs.innerHaloRef}
          viewBox="0 0 340 340"
          fill="none"
          className={`absolute h-[min(72vw,420px)] w-[min(72vw,420px)] text-[#9E7432]/[0.3] ${
            prefersReducedMotion ? '' : 'kolam-breathe'
          }`}
        >
          <circle cx="170" cy="170" r="158" stroke="currentColor" strokeWidth="0.95" fill="none" />
          <circle cx="170" cy="170" r="144" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 5" fill="none" />
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={i}
              cx="170"
              cy="12"
              r="2"
              fill="#C79A4A"
              fillOpacity="0.55"
              transform={`rotate(${i * 15} 170 170)`}
            />
          ))}
        </svg>
      </div>

      {/* ── 2. Soft Warm Radial Sanctuary Cushion so Calligraphy Pops with Effortless Clarity ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 42% at 50% 49%, rgba(255,252,244,0.88) 0%, rgba(253,245,226,0.42) 58%, transparent 100%)',
        }}
      />

      {/* ── 3. Self-Drawing Royal Scalloped Gold-Foil Arch Frame & Blooming Corner Medallions ── */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)] sm:inset-4 sm:h-[calc(100%-32px)] sm:w-[calc(100%-32px)]"
      >
        <path
          ref={refs.archFrameRef}
          d="M12 708 V12 Q200 12 388 12 V708 Q200 708 12 708 Z"
          stroke="#B3863C"
          strokeOpacity="0.78"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          ref={refs.archInnerRef}
          d="M22 698 V96 C22 44 106 24 200 24 C294 24 378 44 378 96 V698 Z"
          stroke="#9E7432"
          strokeOpacity="0.52"
          strokeWidth="1.15"
          fill="none"
        />
      </svg>

      {/* 4 Animated Blooming Ornate Lotus Corner Medallions */}
      {(['tl', 'tr', 'br', 'bl'] as const).map((corner, idx) => {
        const cls = {
          tl: 'top-3 left-3 sm:top-5 sm:left-5 rotate-0',
          tr: 'top-3 right-3 sm:top-5 sm:right-5 rotate-90',
          br: 'bottom-3 right-3 sm:bottom-5 sm:right-5 rotate-180',
          bl: 'bottom-3 left-3 sm:bottom-5 sm:left-5 -rotate-90',
        }[corner];
        return (
          <svg
            key={corner}
            ref={(el) => {
              if (refs.cornerRefs.current) refs.cornerRefs.current[idx] = el;
            }}
            aria-hidden="true"
            viewBox="0 0 88 88"
            fill="none"
            className={`pointer-events-none absolute h-16 w-16 text-[#9E7432]/78 opacity-0 will-change-transform sm:h-24 sm:w-24 ${cls}`}
          >
            <path d="M4 72 V14 C4 8.5 8.5 4 14 4 H72" stroke="currentColor" strokeWidth="1.35" fill="none" />
            <path d="M12 58 V16 C12 13.8 13.8 12 16 12 H58" stroke="currentColor" strokeWidth="0.95" fill="none" />
            <path d="M12 12 C28 12 40 24 40 40 C24 40 12 28 12 12 Z" fill="#D4A44D" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.1" />
            <path d="M26 12 C34 18 38 26 38 34" stroke="currentColor" strokeWidth="0.8" fill="none" />
            <path d="M12 26 C18 34 26 38 34 38" stroke="currentColor" strokeWidth="0.8" fill="none" />
            <circle cx="22" cy="22" r="2.6" fill="#B3863C" />
            <circle cx="48" cy="10" r="2" fill="currentColor" />
            <circle cx="10" cy="48" r="2" fill="currentColor" />
          </svg>
        );
      })}

      {/* ── 4. Lush Top Festoon: Swaying Banana-Leaf Jasmine Garlands + Hanging Brass Temple Bells ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[-6px] h-[22vh] overflow-hidden">
        {TOP_SWAGS.map((swag, i) => (
          <img
            key={i}
            src="/images/art/leaves.webp"
            alt=""
            draggable={false}
            className={`absolute top-0 origin-top object-contain opacity-[0.86] ${swag.width} ${
              swag.flip ? '-scale-x-100' : ''
            } ${prefersReducedMotion ? '' : swag.sway} ${i === 1 || i === 3 ? 'hidden sm:block' : ''}`}
            style={{ left: swag.left, animationDelay: swag.delay }}
          />
        ))}
        <HangingBell
          gradId="rr-bell-1"
          className={`left-[11%] w-5 sm:left-[14%] sm:w-6 ${prefersReducedMotion ? '' : 'garland-sway-right'}`}
          delay="-0.7s"
        />
        <HangingBell
          gradId="rr-bell-2"
          className={`right-[11%] w-5 sm:right-[14%] sm:w-6 ${prefersReducedMotion ? '' : 'garland-sway-left'}`}
          delay="-1.5s"
        />
        <HangingBell
          gradId="rr-bell-3"
          className={`left-[28%] hidden w-5 md:block ${prefersReducedMotion ? '' : 'garland-sway-left'}`}
          delay="-2.2s"
        />
        <HangingBell
          gradId="rr-bell-4"
          className={`right-[28%] hidden w-5 md:block ${prefersReducedMotion ? '' : 'garland-sway-right'}`}
          delay="-0.4s"
        />
      </div>

      {/* ── 5. Twin Standing Brass Kuthuvilakku Oil Lamps with Living Dancing Flames & Rising Embers ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Left lamp */}
        <img
          src="/images/art/lamp-kolam.webp"
          alt=""
          draggable={false}
          className="absolute bottom-[3.5%] left-[3%] w-[24vw] max-w-[160px] object-contain opacity-[0.94] sm:bottom-[4%] sm:left-[6%] sm:w-[15vw]"
        />
        {/* Right lamp */}
        <img
          src="/images/art/lamp-kolam.webp"
          alt=""
          draggable={false}
          className="absolute right-[3%] bottom-[3.5%] w-[24vw] max-w-[160px] -scale-x-100 object-contain opacity-[0.94] sm:right-[6%] sm:bottom-[4%] sm:w-[15vw]"
        />

        {!prefersReducedMotion && (
          <>
            {/* Live flickering candlelight glow pools + dancing flame tongues anchored cleanly onto brass lamp wicks */}
            <span
              className="temple-lamp-glow absolute bottom-[14.5%] left-[12.8%] h-16 w-16 rounded-full sm:bottom-[17%] sm:left-[12.2%] sm:h-24 sm:w-24"
              style={{ '--lamp-duration': '2.1s', '--lamp-delay': '0s' } as CSSProperties}
            />
            <span
              className="temple-lamp-glow absolute right-[12.8%] bottom-[14.5%] h-16 w-16 rounded-full sm:right-[12.2%] sm:bottom-[17%] sm:h-24 sm:w-24"
              style={{ '--lamp-duration': '2.5s', '--lamp-delay': '-0.9s' } as CSSProperties}
            />
            <span className="temple-flame-tongue absolute bottom-[15.2%] left-[12.6%] h-4 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#E67E22] via-[#FFD770] to-[#FFFCE8] shadow-[0_0_10px_rgba(255,198,86,0.9)] sm:bottom-[17.8%] sm:left-[12.1%]" />
            <span className="temple-flame-tongue absolute right-[12.6%] bottom-[15.2%] h-4 w-2 translate-x-1/2 rounded-full bg-gradient-to-t from-[#E67E22] via-[#FFD770] to-[#FFFCE8] shadow-[0_0_10px_rgba(255,198,86,0.9)] sm:right-[12.1%] sm:bottom-[17.8%]" />

            {LAMP_EMBERS.map((e, i) => (
              <span
                key={i}
                className="homam-mote absolute bottom-[17%] h-[3.5px] w-[3.5px] rounded-full bg-[#FFE298] shadow-[0_0_6px_rgba(255,194,82,0.95)] will-change-transform"
                style={{ left: e.left, animationDelay: e.delay, animationDuration: e.duration }}
              />
            ))}
          </>
        )}
      </div>

      {/* ── 6. Lush Cascading Petals, Twinkling Four-Point Gold Stars & Rising Shimmer Motes ── */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SPARKLE_STARS.map((s, idx) => (
            <svg
              key={`star-${idx}`}
              viewBox="0 0 24 24"
              fill="#D4A24B"
              className="envelope-mote absolute"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: s.delay,
              }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
            </svg>
          ))}
          {GOLD_MOTES.map((m, idx) => (
            <span
              key={`mote-${idx}`}
              className="envelope-mote absolute rounded-full bg-[#DDA848] shadow-[0_0_10px_rgba(244,199,102,0.9)]"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
              }}
            />
          ))}
          {CASCADING_PETALS.map((petal, idx) => (
            <span
              key={`petal-${idx}`}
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
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Soft diagonal sunlit golden shimmer ray sweeping gracefully across the card */}
      <div
        ref={refs.sunSweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[-20%] left-0 w-[44%] -skew-x-18 opacity-0 will-change-[transform,opacity]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,248,224,0) 0%, rgba(255,242,196,0.58) 50%, rgba(255,248,224,0) 100%)',
        }}
      />

      {/* ── 7. Expressive Handwritten Calligraphy Centerpiece ── */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div
          ref={refs.eyebrowRef}
          className="mb-2 flex flex-col items-center gap-1.5 opacity-0 sm:mb-3"
        >
          <div aria-hidden="true" className="flex items-center gap-2 text-[#B3863C]">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#B3863C]/70 sm:w-12" />
            <span className="text-[10px]">✦</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#B3863C]/70 sm:w-12" />
          </div>
          <p className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#5B2720] uppercase sm:text-[11px]">
            With the blessings of our families
          </p>
        </div>

        <span
          ref={refs.groomRef}
          className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16.5vw,7.6rem)] leading-[0.9] text-[#4A121D] opacity-0 [text-shadow:0_2px_18px_rgba(255,250,236,0.92)]"
        >
          {couple.groomShort}
        </span>

        <div
          ref={refs.wedsWrapRef}
          className="my-1.5 flex items-center justify-center gap-3 opacity-0 sm:my-2 sm:gap-5"
        >
          <span aria-hidden="true" className="h-px w-9 bg-gradient-to-r from-transparent to-[#9E7432]/75 sm:w-16" />
          <span aria-hidden="true" className="text-[9px] text-[#B3863C]">❖</span>
          <span
            ref={refs.wedsRef}
            className="calligraphy-write block px-2 font-script text-[clamp(2rem,5.8vw,2.9rem)] leading-[1.1] text-[#9A7137] opacity-0"
          >
            Weds
          </span>
          <span aria-hidden="true" className="text-[9px] text-[#B3863C]">❖</span>
          <span aria-hidden="true" className="h-px w-9 bg-gradient-to-l from-transparent to-[#9E7432]/75 sm:w-16" />
        </div>

        <span
          ref={refs.brideRef}
          className="calligraphy-write block px-4 font-script text-[clamp(4.4rem,16.5vw,7.6rem)] leading-[0.92] text-[#4A121D] opacity-0 [text-shadow:0_2px_18px_rgba(255,250,236,0.92)]"
        >
          {couple.brideShort}
        </span>

        <div ref={refs.footerMetaRef} className="mt-5 flex flex-col items-center gap-1 opacity-0 sm:mt-6">
          <p className="font-sans text-[11px] font-semibold tracking-[0.26em] text-[#4A121D] uppercase sm:text-xs">
            18 February 2027
          </p>
          <p className="font-display text-[0.95rem] italic tracking-[0.03em] text-[#6E563B] sm:text-[1.1rem]">
            {opening.subtitle}
          </p>
        </div>

        {/* Breathing bottom antique-gold diamond kolam crest */}
        <div
          ref={refs.bottomCrestRef}
          aria-hidden="true"
          className="mt-4 flex items-center gap-2.5 text-[#9E7432]/75 opacity-0 sm:mt-5"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9E7432]/65 sm:w-16" />
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className={`h-5 w-5 ${prefersReducedMotion ? '' : 'kolam-breathe'}`}
          >
            <path d="M14 2 L26 14 L14 26 L2 14 Z" stroke="currentColor" strokeWidth="1" />
            <path d="M14 6 L22 14 L14 22 L6 14 Z" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="14" cy="14" r="2.2" fill="currentColor" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#9E7432]/65 sm:w-16" />
        </div>
      </div>
    </div>
  );
}
