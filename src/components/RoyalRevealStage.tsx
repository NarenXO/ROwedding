import type { CSSProperties, RefObject } from 'react';
import { SITE_CONTENT } from '@/data/content';

export interface RoyalRevealStageRefs {
  outerFrameRef: RefObject<SVGRectElement | null>;
  innerFrameRef: RefObject<SVGRectElement | null>;
  topSketchRef: RefObject<HTMLDivElement | null>;
  sideSketchRef: RefObject<HTMLDivElement | null>;
  bottomSketchRef: RefObject<HTMLDivElement | null>;
  paperLightRef: RefObject<HTMLDivElement | null>;
  eyebrowRef: RefObject<HTMLParagraphElement | null>;
  groomRef: RefObject<HTMLSpanElement | null>;
  wedsRuleLeftRef: RefObject<SVGPathElement | null>;
  wedsRuleRightRef: RefObject<SVGPathElement | null>;
  wedsRef: RefObject<HTMLSpanElement | null>;
  brideRef: RefObject<HTMLSpanElement | null>;
  flourishRef: RefObject<SVGPathElement | null>;
  metaRef: RefObject<HTMLDivElement | null>;
}

// Sparse, varied organic curved petal silhouettes (NOT circles or ovals)
const WHISPER_PETALS = [
  {
    left: '14%',
    size: 11,
    delay: '-1.5s',
    duration: '13.5s',
    drift: '22px',
    rot: '115deg',
    color: 'rgba(205, 166, 102, 0.34)',
    d: 'M12 1 C6 5, 2 11, 5 17 C8 22, 16 19, 17 12 C18 6, 15 2, 12 1 Z',
  },
  {
    left: '79%',
    size: 10,
    delay: '-5.8s',
    duration: '14.8s',
    drift: '-24px',
    rot: '-125deg',
    color: 'rgba(244, 232, 206, 0.72)',
    d: 'M11 2 C4 7, 3 15, 9 20 C14 21, 19 14, 17 8 C16 4, 13 2, 11 2 Z',
  },
  {
    left: '31%',
    size: 8.5,
    delay: '-8.9s',
    duration: '16.0s',
    drift: '18px',
    rot: '95deg',
    color: 'rgba(182, 136, 70, 0.28)',
    d: 'M10 1 C5 6, 4 13, 8 19 C13 18, 17 11, 14 5 C13 3, 11 1, 10 1 Z',
  },
  {
    left: '64%',
    size: 9.5,
    delay: '-3.6s',
    duration: '15.2s',
    drift: '-19px',
    rot: '-105deg',
    color: 'rgba(235, 219, 186, 0.62)',
    d: 'M12 1 C7 4, 3 11, 6 18 C11 21, 18 16, 17 9 C16 5, 14 2, 12 1 Z',
  },
  {
    left: '88%',
    size: 9,
    delay: '-10.2s',
    duration: '14.4s',
    drift: '-20px',
    rot: '130deg',
    color: 'rgba(196, 152, 86, 0.26)',
    d: 'M11 1 C5 5, 2 13, 7 19 C12 20, 18 13, 15 6 C14 3, 12 1, 11 1 Z',
  },
  {
    left: '7%',
    size: 8.5,
    delay: '-6.7s',
    duration: '15.6s',
    drift: '20px',
    rot: '-90deg',
    color: 'rgba(241, 228, 200, 0.65)',
    d: 'M12 2 C6 5, 4 13, 9 19 C14 19, 18 12, 15 6 C14 3, 13 2, 12 2 Z',
  },
] as const;

// Tiny delicate gold-leaf paper flecks (sparse & calm)
const PAPER_FLECKS = [
  { left: '19%', top: '34%', size: 2.8, delay: '-0.8s' },
  { left: '83%', top: '30%', size: 2.5, delay: '-2.6s' },
  { left: '24%', top: '63%', size: 2.4, delay: '-4.1s' },
  { left: '76%', top: '60%', size: 3.0, delay: '-1.7s' },
  { left: '42%', top: '26%', size: 2.2, delay: '-3.3s' },
  { left: '58%', top: '71%', size: 2.6, delay: '-5.0s' },
] as const;

/**
 * Heirloom fine-art wedding stationery reveal stage:
 * - Warm cotton ivory paper (#FFFDF7 -> #FBF4E4 -> #F3E7CE) with zero repeating background tiles
 * - 3 unique, bespoke hand-inked antique-sepia & gold wedding sketches (no reused assets):
 *   1) Top South Indian temple mandapam arch with perched peacocks & jasmine garlands
 *   2) Single asymmetric mango-leaf & jasmine botanical stem on the right margin
 *   3) Bottom serene lotus blossoms, slender kuthuvilakku oil lamp & swirling ink curves
 * - Subtle, refined animations: self-drawing double hairline frame, ink-unfurl clip reveals,
 *   soft diagonal window-light drift, slow whisper petals, calligraphic underlines, and
 *   calm, natural usual-paced fountain-pen calligraphy writing for "Rahul / Weds / Oviya"
 */
export function RoyalRevealStage({
  refs,
  prefersReducedMotion,
}: {
  refs: RoyalRevealStageRefs;
  prefersReducedMotion: boolean;
}) {
  const { couple } = SITE_CONTENT;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 84% 72% at 50% 47%, #FFFDF8 0%, #FBF4E4 56%, #F2E5CA 100%)',
      }}
    >
      {/* Subtle cotton paper grain warmth — non-repeating soft corner vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(196,158,98,0.08) 0%, transparent 38%), radial-gradient(circle at 100% 100%, rgba(182,140,82,0.11) 0%, transparent 42%)',
        }}
      />

      {/* ── 1. Self-Drawing Double Hairline Stationery Border ── */}
      <svg
        aria-hidden="true"
        viewBox="0 0 390 844"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <rect
          ref={refs.outerFrameRef}
          x="12"
          y="12"
          width="366"
          height="820"
          rx="2"
          stroke="#B58D4E"
          strokeOpacity="0.48"
          strokeWidth="0.9"
          vectorEffect="non-scaling-stroke"
        />
        <rect
          ref={refs.innerFrameRef}
          x="18"
          y="18"
          width="354"
          height="808"
          rx="1"
          stroke="#B58D4E"
          strokeOpacity="0.28"
          strokeWidth="0.65"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* ── 2. Top Bespoke Mandapam Arch & Jasmine Garland Fine-Line Ink Sketch ── */}
      <div
        ref={refs.topSketchRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[3.4%] flex justify-center px-6 opacity-0 will-change-[clip-path,opacity,transform] sm:top-[2.8%] sm:px-10"
        style={{ clipPath: 'inset(0% 50% 0% 50%)' }}
      >
        <picture className="block w-full max-w-[460px] sm:max-w-[520px]">
          <source type="image/avif" srcSet="/images/reveal/mandapam-arch.avif" />
          <img
            src="/images/reveal/mandapam-arch.webp"
            alt=""
            width={1000}
            height={457}
            decoding="async"
            draggable={false}
            className="h-auto w-full object-contain opacity-[0.84]"
          />
        </picture>
      </div>

      {/* ── 3. Asymmetric Right-Margin Mango-Leaf & Jasmine Botanical Stem Sketch ── */}
      <div
        ref={refs.sideSketchRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[23%] right-[-14px] w-[28vw] max-w-[144px] opacity-0 will-change-[clip-path,opacity,transform] sm:top-[22%] sm:right-[3%] sm:w-[20vw] sm:max-w-[168px]"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      >
        <picture
          className={`block origin-bottom ${prefersReducedMotion ? '' : 'garland-sway-right'}`}
          style={{ animationDuration: '11s' }}
        >
          <source type="image/avif" srcSet="/images/reveal/jasmine-sprig.avif" />
          <img
            src="/images/reveal/jasmine-sprig.webp"
            alt=""
            width={480}
            height={1209}
            decoding="async"
            draggable={false}
            className="h-auto w-full object-contain opacity-[0.36]"
          />
        </picture>
      </div>

      {/* ── 4. Bottom Bespoke Lotus & Slender Kuthuvilakku Fine-Line Ink Sketch ── */}
      <div
        ref={refs.bottomSketchRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3%] flex justify-center px-4 opacity-0 will-change-[opacity,transform] sm:bottom-[3.2%]"
      >
        <picture className="block w-full max-w-[330px] sm:max-w-[400px]">
          <source type="image/avif" srcSet="/images/reveal/lotus-lamp.avif" />
          <img
            src="/images/reveal/lotus-lamp.webp"
            alt=""
            width={820}
            height={267}
            decoding="async"
            draggable={false}
            className="h-auto w-full object-contain opacity-[0.86]"
          />
        </picture>
      </div>

      {/* ── 5. Whisper-Soft Floating Petals & Tiny Gold-Leaf Flecks ── */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PAPER_FLECKS.map((f, idx) => (
            <span
              key={`fleck-${idx}`}
              className="envelope-mote absolute rounded-full bg-[#C89A4B]/70"
              style={{
                left: f.left,
                top: f.top,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDelay: f.delay,
              }}
            />
          ))}
          {WHISPER_PETALS.map((p, idx) => (
            <svg
              key={`petal-${idx}`}
              viewBox="0 0 24 24"
              fill={p.color}
              className="temple-petal absolute top-[-4%] will-change-transform"
              style={
                {
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  '--petal-drift': p.drift,
                  '--petal-rot': p.rot,
                } as CSSProperties
              }
            >
              <path d={p.d} />
            </svg>
          ))}
        </div>
      )}

      {/* Soft lazy diagonal afternoon window light drifting subtly across the cotton paper */}
      <div
        ref={refs.paperLightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[-18%] left-0 w-[48%] -skew-x-18 opacity-0 will-change-[transform,opacity]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,253,246,0) 0%, rgba(255,248,225,0.42) 50%, rgba(255,253,246,0) 100%)',
        }}
      />

      {/* ── 6. Calm, Warm Centerpiece Highlighting Couple's Names & Heartfelt Invite ── */}
      <div className="relative z-10 -mt-[4vh] flex w-full max-w-[440px] flex-col items-center px-6 text-center sm:-mt-[2vh]">
        <p
          ref={refs.eyebrowRef}
          className="mb-3 font-sans text-[9.5px] font-medium tracking-[0.28em] text-[#7D5B34] uppercase opacity-0 sm:mb-4 sm:text-[10.5px]"
        >
          Together with our families
        </p>

        <span
          ref={refs.groomRef}
          className="calligraphy-write block px-5 font-script text-[clamp(4.4rem,17vw,6.8rem)] leading-[0.94] text-[#4A121D] opacity-0"
        >
          {couple.groomShort}
        </span>

        {/* Delicate self-drawing ink hairline scroll flanking "Weds" */}
        <div className="my-1.5 flex items-center justify-center gap-3 sm:my-2 sm:gap-4">
          <svg aria-hidden="true" viewBox="0 0 64 12" fill="none" className="h-3 w-12 sm:w-16">
            <path
              ref={refs.wedsRuleLeftRef}
              d="M2 6 H50 C55 6, 57 3, 61 6"
              stroke="#A37A3C"
              strokeOpacity="0.72"
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          </svg>
          <span
            ref={refs.wedsRef}
            className="calligraphy-write block px-3 font-script text-[clamp(1.85rem,5.4vw,2.55rem)] leading-[1.15] text-[#9A7137] opacity-0"
          >
            Weds
          </span>
          <svg aria-hidden="true" viewBox="0 0 64 12" fill="none" className="h-3 w-12 sm:w-16">
            <path
              ref={refs.wedsRuleRightRef}
              d="M62 6 H14 C9 6, 7 3, 3 6"
              stroke="#A37A3C"
              strokeOpacity="0.72"
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span
          ref={refs.brideRef}
          className="calligraphy-write block px-5 font-script text-[clamp(4.4rem,17vw,6.8rem)] leading-[0.95] text-[#4A121D] opacity-0"
        >
          {couple.brideShort}
        </span>

        {/* Bespoke hand-drawn calligraphic ink flourish underline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 22"
          fill="none"
          className="mt-2 h-5 w-44 sm:mt-3 sm:w-52"
        >
          <path
            ref={refs.flourishRef}
            d="M14 11 C46 11, 74 17, 102 11 C107 10, 110 5, 110 5 C110 5, 113 10, 118 11 C146 17, 174 11, 206 11"
            stroke="#A47B3E"
            strokeOpacity="0.78"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
        </svg>

        {/* Warm personal invitation */}
        <div
          ref={refs.metaRef}
          className="mt-3 flex max-w-[290px] flex-col items-center gap-2 opacity-0 sm:mt-4 sm:max-w-[330px]"
        >
          <p className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#5B2720] uppercase sm:text-[11px]">
            18 February 2027 · Chennai
          </p>
          <p className="font-display text-[0.98rem] leading-[1.58] italic text-[#5F4830] sm:text-[1.08rem]">
            We warmly invite you to share in our joy and celebrate the beginning of our forever.
          </p>
        </div>
      </div>
    </div>
  );
}
