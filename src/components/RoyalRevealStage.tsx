import type { CSSProperties, RefObject } from 'react';
import { SITE_CONTENT } from '@/data/content';

export interface RoyalRevealStageRefs {
  connectedFrameRef: RefObject<HTMLDivElement | null>;
  redHeartWrapRef: RefObject<HTMLDivElement | null>;
  redHeartRef: RefObject<SVGPathElement | null>;
  redHeartEchoRef: RefObject<SVGPathElement | null>;
  redHeartTintRef: RefObject<SVGEllipseElement | null>;
  paperLightRef: RefObject<HTMLDivElement | null>;
  eyebrowRef: RefObject<HTMLParagraphElement | null>;
  groomRef: RefObject<HTMLSpanElement | null>;
  wedsRuleLeftRef: RefObject<SVGPathElement | null>;
  wedsRuleRightRef: RefObject<SVGPathElement | null>;
  wedsRef: RefObject<HTMLSpanElement | null>;
  brideRef: RefObject<HTMLSpanElement | null>;
  metaRef: RefObject<HTMLDivElement | null>;
}

const WHISPER_PETALS = [
  {
    left: '26%',
    size: 9.5,
    delay: '-1.4s',
    duration: '14.5s',
    drift: '18px',
    rot: '110deg',
    color: 'rgba(196, 132, 138, 0.34)',
    d: 'M12 1 C6 5, 2 11, 5 17 C8 22, 16 19, 17 12 C18 6, 15 2, 12 1 Z',
  },
  {
    left: '72%',
    size: 9,
    delay: '-6.2s',
    duration: '15.8s',
    drift: '-20px',
    rot: '-120deg',
    color: 'rgba(205, 166, 102, 0.32)',
    d: 'M11 2 C4 7, 3 15, 9 20 C14 21, 19 14, 17 8 C16 4, 13 2, 11 2 Z',
  },
  {
    left: '40%',
    size: 8,
    delay: '-9.1s',
    duration: '16.4s',
    drift: '14px',
    rot: '92deg',
    color: 'rgba(232, 196, 198, 0.48)',
    d: 'M10 1 C5 6, 4 13, 8 19 C13 18, 17 11, 14 5 C13 3, 11 1, 10 1 Z',
  },
  {
    left: '59%',
    size: 8.5,
    delay: '-3.8s',
    duration: '15.2s',
    drift: '-16px',
    rot: '-102deg',
    color: 'rgba(205, 166, 102, 0.28)',
    d: 'M12 1 C7 4, 3 11, 6 18 C11 21, 18 16, 17 9 C16 5, 14 2, 12 1 Z',
  },
  {
    left: '48%',
    size: 7.5,
    delay: '-11.0s',
    duration: '17.0s',
    drift: '12px',
    rot: '125deg',
    color: 'rgba(182, 92, 104, 0.26)',
    d: 'M11 1 C5 5, 2 13, 7 19 C12 20, 18 13, 15 6 C14 3, 12 1, 11 1 Z',
  },
] as const;

const PAPER_FLECKS = [
  { left: '29%', top: '34%', size: 2.6, delay: '-0.8s' },
  { left: '71%', top: '31%', size: 2.4, delay: '-2.6s' },
  { left: '31%', top: '60%', size: 2.3, delay: '-4.1s' },
  { left: '69%', top: '58%', size: 2.8, delay: '-1.7s' },
  { left: '46%', top: '26%', size: 2.2, delay: '-3.3s' },
  { left: '54%', top: '68%', size: 2.5, delay: '-5.0s' },
] as const;

/**
 * Heirloom connected watercolor-pencil wedding reveal stage:
 * - ONE unbroken continuous hand-drawn frame illustration (public/images/reveal/connected-suite.*)
 *   connecting the carved peacock mandapam arch -> asymmetric shaded floral vines -> bottom lit lamps & kalash
 * - Live single-stroke hand-drawn crimson-red line heart in the exact center cradling "Rahul / Weds / Oviya"
 * - Calm, natural, usual-paced fountain-pen calligraphy writing + warm personal invitation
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
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#FAF3E2]">
      {/* ── 1. Seamless Connected Watercolor-Pencil Wedding Frame Illustration (immediately visible — no top slide) ── */}
      <div
        ref={refs.connectedFrameRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <picture className="flex h-full w-full items-center justify-center">
          <source type="image/avif" srcSet="/images/reveal/connected-suite.avif" />
          <img
            src="/images/reveal/connected-suite.webp"
            alt=""
            width={900}
            height={1599}
            decoding="sync"
            draggable={false}
            className="h-full w-full object-cover object-center md:w-auto md:max-w-[540px] md:object-contain"
            style={{
              // Softly melt edges on wide desktop screens so the cotton ivory card extends seamlessly
              maskImage: 'radial-gradient(ellipse 98% 98% at 50% 50%, #000 84%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 98% 98% at 50% 50%, #000 84%, transparent 100%)',
            }}
          />
        </picture>
      </div>

      {/* ── 2. Soft Whisper Petals & Tiny Gold-Leaf Flecks ── */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PAPER_FLECKS.map((f, idx) => (
            <span
              key={`fleck-${idx}`}
              className="envelope-mote absolute rounded-full bg-[#C89A4B]/65"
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

      {/* Lazy diagonal warm sunlight drift across the cotton paper */}
      <div
        ref={refs.paperLightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[-18%] left-0 w-[48%] -skew-x-18 opacity-0 will-change-[transform,opacity]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,253,246,0) 0%, rgba(255,248,225,0.4) 50%, rgba(255,253,246,0) 100%)',
        }}
      />

      {/* ── 3 & 4. Aligned Stack: Eyebrow strictly ABOVE heart, Names INSIDE heart, Date & Invite strictly BELOW heart ── */}
      <div className="relative z-10 flex w-full max-w-[330px] flex-col items-center px-2 text-center sm:max-w-[410px]">
        <p
          ref={refs.eyebrowRef}
          className="mb-4 whitespace-nowrap font-sans text-[9.5px] font-semibold tracking-[0.17em] text-[#7D5B34] uppercase opacity-0 sm:mb-5 sm:text-[11px] sm:tracking-[0.22em]"
        >
          Together with our families
        </p>

        {/* Dedicated tight heart container (viewBox trimmed closely to heart bounds) guarantees zero overlap with text above/below */}
        <div className="relative flex h-[clamp(242px,33.5vh,316px)] w-[clamp(278px,76vw,372px)] items-center justify-center">
          <div
            ref={refs.redHeartWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <svg
              viewBox="0 30 320 280"
              fill="none"
              className={`h-full w-full overflow-visible ${
                prefersReducedMotion ? '' : 'kolam-breathe'
              }`}
              style={{ animationDuration: '6.5s' }}
            >
              <defs>
                <radialGradient id="rr-heart-blush" cx="50%" cy="46%" r="52%">
                  <stop offset="0%" stopColor="#D46B7A" stopOpacity="0.14" />
                  <stop offset="68%" stopColor="#E69AA4" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#FAF3E2" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Whisper-soft rose blush wash settling delicately inside the drawn heart */}
              <ellipse
                ref={refs.redHeartTintRef}
                cx="160"
                cy="152"
                rx="116"
                ry="112"
                fill="url(#rr-heart-blush)"
                opacity="0"
              />

              {/* Primary continuous hand-drawn crimson-red line heart */}
              <path
                ref={refs.redHeartRef}
                d="M160 72 C142 30, 62 24, 38 88 C16 148, 66 226, 160 302 C254 226, 304 148, 282 88 C258 24, 178 30, 160 72 Z"
                stroke="#A82032"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.88"
              />

              {/* Delicate secondary fine-line echo curve for organic hand-sketched warmth */}
              <path
                ref={refs.redHeartEchoRef}
                d="M160 79 C144 40, 72 34, 48 93 C28 148, 74 220, 160 291 C246 220, 292 148, 272 93 C248 34, 176 40, 160 79 Z"
                stroke="#C24254"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeOpacity="0.42"
              />
            </svg>
          </div>

          <div className="relative z-10 flex -translate-y-[4%] flex-col items-center">
            <span
              ref={refs.groomRef}
              className="calligraphy-write block px-4 font-script text-[clamp(3.1rem,11.6vw,4.55rem)] leading-[0.94] text-[#4A121D] opacity-0"
            >
              {couple.groomShort}
            </span>

            {/* Delicate self-drawing ink hairline scroll flanking "Weds" */}
            <div className="my-1 flex items-center justify-center gap-2 sm:my-1.5 sm:gap-3">
              <svg aria-hidden="true" viewBox="0 0 48 12" fill="none" className="h-3 w-10 sm:w-12">
                <path
                  ref={refs.wedsRuleLeftRef}
                  d="M2 6 H36 C40 6, 42 3, 45 6"
                  stroke="#A82032"
                  strokeOpacity="0.52"
                  strokeWidth="0.95"
                  strokeLinecap="round"
                />
              </svg>
              <span
                ref={refs.wedsRef}
                className="calligraphy-write block px-2 font-script text-[clamp(1.6rem,4.9vw,2.1rem)] leading-[1.15] text-[#9A7137] opacity-0"
              >
                Weds
              </span>
              <svg aria-hidden="true" viewBox="0 0 48 12" fill="none" className="h-3 w-10 sm:w-12">
                <path
                  ref={refs.wedsRuleRightRef}
                  d="M46 6 H12 C8 6, 6 3, 3 6"
                  stroke="#A82032"
                  strokeOpacity="0.52"
                  strokeWidth="0.95"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <span
              ref={refs.brideRef}
              className="calligraphy-write block px-4 font-script text-[clamp(3.1rem,11.6vw,4.55rem)] leading-[0.95] text-[#4A121D] opacity-0"
            >
              {couple.brideShort}
            </span>
          </div>
        </div>

        {/* Enlarged warm invitation date & heartfelt line strictly below the bottom tip of the red heart */}
        <div
          ref={refs.metaRef}
          className="mt-4 flex max-w-[228px] flex-col items-center gap-1.5 px-1 text-center opacity-0 sm:mt-5 sm:max-w-[300px] sm:gap-2"
        >
          <p className="font-sans text-[10px] font-semibold tracking-[0.2em] text-[#5B2720] uppercase sm:text-[12px] sm:tracking-[0.21em]">
            18 February 2027 · Chennai
          </p>
          <p className="font-display text-[0.98rem] leading-[1.42] italic text-[#5F4830] sm:text-[1.14rem] sm:leading-[1.44]">
            We warmly invite you to share in our joy and celebrate the beginning of our forever.
          </p>
        </div>
      </div>
    </div>
  );
}
