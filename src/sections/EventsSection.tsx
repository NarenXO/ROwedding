import { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const EVENT_ART = {
  engagement: {
    avif: '/images/art/journey-sketch-engagement.avif',
    webp: '/images/art/journey-sketch-engagement.webp',
    width: 720,
    height: 398,
    alt: 'Hand-tinted South Indian engagement thaambulam brass plate with rings, betel leaves, coconut, and blush lotus flowers',
    chapter: 'Chapter I · The Promise',
    timeBadge: 'Chennai',
  },
  marriage: {
    avif: '/images/art/journey-sketch-marriage.avif',
    webp: '/images/art/journey-sketch-marriage.webp',
    width: 760,
    height: 710,
    alt: 'Hand-tinted sacred South Indian wedding mandapam with Ganesha arch, Agni homam fire, peacock lamps, and garlands',
    chapter: 'Chapter II · The Sacred Union',
    timeBadge: 'Muhurtham',
  },
  reception: {
    avif: '/images/art/journey-sketch-reception.avif',
    webp: '/images/art/journey-sketch-reception.webp',
    width: 760,
    height: 571,
    alt: 'Hand-tinted grand South Indian evening reception pavilion with crystal chandelier, temple pillars, lanterns, and garlands',
    chapter: 'Chapter III · The Grand Celebration',
    timeBadge: 'Evening Gala',
  },
} as const;

/**
 * Clamp helper keeping scroll progress strictly deterministic between 0 and 1.
 */
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Smooth cubic ease-out for silky rose petal unfurling without overshoot or jitter.
 */
const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

/**
 * Distinct carved burgundy-and-gold South Indian temple pillar L-shaped corner brackets.
 */
function JourneyTempleCorners() {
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
          className={`pointer-events-none absolute z-[2] block w-[74px] sm:w-[116px] md:w-[138px] ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain opacity-92"
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Slender vertical repeating Kanchipuram kalasam & lotus-chevron borders.
 */
function JourneyKalasamBorders() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] mx-2 my-20 w-[14px] opacity-52 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[19px] md:w-[23px]"
        style={{
          backgroundImage: 'url(/images/art/journey-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] mx-2 my-20 w-[14px] -scale-x-100 opacity-52 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[19px] md:w-[23px]"
        style={{
          backgroundImage: 'url(/images/art/journey-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        }}
      />
    </>
  );
}

/**
 * Medium-sized layered garden rose bloom checkpoint.
 * Driven deterministically by continuous scroll bloom value [0..1] — 100% reversible scrolling up/down!
 */
function RoseBloomNode({ bloom, index }: { bloom: number; index: number }) {
  const b = easeOutCubic(clamp01(bloom));
  const outerScale = 0.42 + b * 0.62;
  const outerRot = -24 + b * 24;
  const midScale = 0.36 + b * 0.64;
  const midRot = 28 - b * 28;
  const coreScale = 0.48 + b * 0.56;
  const leafSpread = 0.25 + b * 0.78;
  const glowOpacity = Math.max(0, (b - 0.2) * 0.55);

  const outerAngles = [0, 72, 144, 216, 288];
  const midAngles = [36, 108, 180, 252, 324];

  return (
    <div
      className="relative flex h-[62px] w-[62px] items-center justify-center sm:h-[68px] sm:w-[68px]"
      aria-hidden="true"
    >
      {/* Warm golden-rose radial aura intensifying smoothly at full bloom */}
      <span
        className="pointer-events-none absolute -inset-2 rounded-full"
        style={{
          opacity: glowOpacity,
          background:
            'radial-gradient(circle, rgba(232,166,170,0.52) 0%, rgba(252,212,151,0.28) 46%, transparent 74%)',
        }}
      />

      {/* Parchment backing ring keeping rose silhouette crisp above the botanical stem */}
      <span className="pointer-events-none absolute inset-1.5 rounded-full bg-[#F6ECD8]/92 shadow-[0_3px_12px_rgba(80,35,37,0.14)] ring-1 ring-[#9E7432]/35" />

      <svg
        viewBox="0 0 80 80"
        className="relative h-[58px] w-[58px] sm:h-[64px] sm:w-[64px]"
        fill="none"
      >
        <defs>
          <radialGradient id={`roseOuter-${index}`} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F5CDD1" />
            <stop offset="68%" stopColor="#D7808A" />
            <stop offset="100%" stopColor="#A64250" />
          </radialGradient>
          <radialGradient id={`roseMid-${index}`} cx="50%" cy="40%" r="62%">
            <stop offset="0%" stopColor="#D97380" />
            <stop offset="65%" stopColor="#9C2E3F" />
            <stop offset="100%" stopColor="#611824" />
          </radialGradient>
        </defs>

        {/* Sage-emerald calyx leaves unfurling gently from beneath the rose */}
        <g
          style={{
            transformOrigin: '40px 40px',
            transform: `scale(${leafSpread})`,
            opacity: 0.35 + b * 0.65,
          }}
        >
          <path
            d="M40 42 C24 44, 14 54, 12 64 C24 62, 34 54, 40 44 Z"
            fill="#6D8A6B"
            stroke="#465D45"
            strokeWidth="0.8"
          />
          <path
            d="M40 42 C56 44, 66 54, 68 64 C56 62, 46 54, 40 44 Z"
            fill="#7B9878"
            stroke="#465D45"
            strokeWidth="0.8"
          />
          <path
            d="M40 38 C28 24, 24 14, 26 6 C34 14, 38 26, 40 36 Z"
            fill="#739070"
            stroke="#465D45"
            strokeWidth="0.7"
            opacity="0.8"
          />
        </g>

        {/* Outer blush-rose petal whorl blooming outward */}
        <g
          style={{
            transformOrigin: '40px 40px',
            transform: `rotate(${outerRot}deg) scale(${outerScale})`,
          }}
        >
          {outerAngles.map((deg) => (
            <path
              key={deg}
              d="M40 40 C27 32, 23 18, 40 12 C57 18, 53 32, 40 40 Z"
              transform={`rotate(${deg} 40 40)`}
              fill={`url(#roseOuter-${index})`}
              stroke="#7A2A35"
              strokeWidth="0.65"
            />
          ))}
        </g>

        {/* Middle dusty-crimson petal whorl counter-rotating open */}
        <g
          style={{
            transformOrigin: '40px 40px',
            transform: `rotate(${midRot}deg) scale(${midScale})`,
          }}
        >
          {midAngles.map((deg) => (
            <path
              key={deg}
              d="M40 40 C30 33, 28 23, 40 19 C52 23, 50 33, 40 40 Z"
              transform={`rotate(${deg} 40 40)`}
              fill={`url(#roseMid-${index})`}
              stroke="#521520"
              strokeWidth="0.6"
            />
          ))}
        </g>

        {/* Deep burgundy spiral rose heart + glowing antique-gold stamen flecks */}
        <g
          style={{
            transformOrigin: '40px 40px',
            transform: `scale(${coreScale})`,
          }}
        >
          <circle cx="40" cy="40" r="8.5" fill="#5B1622" />
          <path
            d="M40 34 C44.5 34, 46 39.5, 42.5 43 C38.5 46, 33.5 42.5, 34.5 38 C35.5 34.5, 39 34, 40 36"
            stroke="#E7B7BC"
            strokeWidth="1.05"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <circle cx="40" cy="40" r="2.2" fill="#FCD497" />
          <circle cx="37.2" cy="38.2" r="0.9" fill="#FFF1CF" opacity={0.5 + b * 0.5} />
          <circle cx="42.8" cy="38.8" r="0.9" fill="#FFF1CF" opacity={0.5 + b * 0.5} />
          <circle cx="40.3" cy="43.1" r="0.9" fill="#FFF1CF" opacity={0.5 + b * 0.5} />
        </g>
      </svg>
    </div>
  );
}

/**
 * Scroll-linked leaf sprigs unfurling cleanly along the desktop S-curve rose vine.
 */
const VINE_LEAVES = [
  { t: 0.14, x: 76, y: 126, rot: 42, flip: 1 },
  { t: 0.24, x: 86, y: 216, rot: 14, flip: -1 },
  { t: 0.36, x: 72, y: 324, rot: 56, flip: 1 },
  { t: 0.58, x: 44, y: 522, rot: -48, flip: -1 },
  { t: 0.72, x: 34, y: 648, rot: -16, flip: 1 },
  { t: 0.86, x: 48, y: 774, rot: -52, flip: -1 },
] as const;

const MOBILE_LEAVES = [
  { t: 0.16, y: '16%', side: 1 },
  { t: 0.34, y: '34%', side: -1 },
  { t: 0.54, y: '54%', side: 1 },
  { t: 0.74, y: '74%', side: -1 },
  { t: 0.90, y: '90%', side: 1 },
] as const;

export default function EventsSection() {
  const { journey } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [scrollState, setScrollState] = useState<{
    progress: number;
    blooms: number[];
    activeIndex: number;
  }>(() => ({
    progress: prefersReducedMotion ? 1 : 0.1,
    blooms: prefersReducedMotion ? [1, 1, 1] : [0.85, 0, 0],
    activeIndex: 0,
  }));

  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollState({ progress: 1, blooms: [1, 1, 1], activeIndex: 0 });
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const timeline = timelineRef.current;
      if (!timeline) return;

      const vh = window.innerHeight || 720;
      const triggerY = vh * 0.62;
      const rect = timeline.getBoundingClientRect();
      const progress = clamp01((triggerY - rect.top) / Math.max(1, rect.height));

      const blooms = nodeRefs.current.map((node, idx) => {
        if (!node) return idx === 0 ? 1 : 0;
        const nr = node.getBoundingClientRect();
        const centerY = nr.top + nr.height / 2;
        // Smooth bloom window: starts opening at 88% viewport height, fully open by 54%
        const raw = clamp01((vh * 0.88 - centerY) / Math.max(1, vh * 0.34));
        return raw;
      });

      let active = 0;
      let bestDist = Infinity;
      nodeRefs.current.forEach((node, idx) => {
        if (!node) return;
        const nr = node.getBoundingClientRect();
        const dist = Math.abs(nr.top + nr.height / 2 - vh * 0.5);
        if (dist < bestDist) {
          bestDist = dist;
          active = idx;
        }
      });

      setScrollState((prev) => {
        const sameProgress = Math.abs(prev.progress - progress) < 0.002;
        const sameBlooms = prev.blooms.every((b, i) => Math.abs(b - (blooms[i] ?? 0)) < 0.004);
        if (sameProgress && sameBlooms && prev.activeIndex === active) return prev;
        return { progress, blooms, activeIndex: active };
      });
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    // Initial deterministic measure
    update();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [prefersReducedMotion]);

  const { progress, blooms, activeIndex } = scrollState;

  return (
    <section
      id="events"
      aria-labelledby="wedding-journey-heading"
      className="relative w-full overflow-x-clip bg-[#F6ECD8] px-4 pt-16 pb-20 text-[#502325] sm:px-10 sm:pt-20 sm:pb-24 md:pb-28"
    >
      {/* Subtle antique-gold top seam separating from Slide 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#9E7432]/55"
      />

      {/* Double antique-gold hairline border inside carved temple pillars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#9E7432]/40 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#502325]/15 sm:inset-4.5"
      />

      {/* Distinct Slide 4 temple pillar corners & kalasam vertical borders */}
      <JourneyTempleCorners />
      <JourneyKalasamBorders />

      {/* Subtle header kolam medallion sketch behind title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 z-[1] flex justify-center px-12 opacity-[0.12] sm:top-8"
      >
        <picture className="block w-full max-w-[230px] sm:max-w-[300px]">
          <source type="image/avif" srcSet="/images/art/maroon-bg-sketch.avif" />
          <img
            src="/images/art/maroon-bg-sketch.webp"
            alt=""
            width={960}
            height={388}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain brightness-[0.58] sepia-[0.65]"
          />
        </picture>
      </div>

      {/* Sprawling Dravidian temple skyline reflected on water anchoring the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 z-[1] flex justify-center px-4 opacity-[0.44] mix-blend-multiply sm:bottom-3 sm:px-10 sm:opacity-[0.50]"
      >
        <picture className="block w-full max-w-[1160px]">
          <source type="image/avif" srcSet="/images/art/journey-bg-heritage.avif" />
          <img
            src="/images/art/journey-bg-heritage.webp"
            alt=""
            width={1100}
            height={412}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1040px]">
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-[10.5px] font-semibold tracking-[0.32em] text-[#8B6225] uppercase sm:text-[11px]">
            A celebration in three sacred moments
          </p>
          <h2
            id="wedding-journey-heading"
            className="mt-2 font-display text-[clamp(2.4rem,6.6vw,3.9rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#502325]"
          >
            {journey.heading}
          </h2>
          <p className="mt-2.5 max-w-[36ch] font-display text-[1.125rem] leading-relaxed italic text-[#6D473A] sm:text-[1.28rem]">
            {journey.subtitleLines.join(' ')}
          </p>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#9E7432]/75 sm:w-20" />
            <span className="text-[12px] text-[#502325]">❖</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#9E7432]/75 sm:w-20" />
          </div>
        </div>

        {/* ── Deterministic Scroll-Driven Rose Vine Timeline (ZERO glitches, 100% reversible!) ── */}
        <div ref={timelineRef} className="relative mt-10 sm:mt-14">
          {/* Desktop: Winding hand-crafted golden & burgundy rose-vine SVG spline hitting all 3 rose nodes dead-center */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[13%] bottom-[13%] left-1/2 hidden h-[74%] w-[120px] -translate-x-1/2 md:block"
            fill="none"
          >
            <defs>
              <linearGradient id="roseVineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D8A6B" />
                <stop offset="48%" stopColor="#8F4C54" />
                <stop offset="100%" stopColor="#9E7432" />
              </linearGradient>
            </defs>

            {/* Delicate dashed antique-gold guide stem */}
            <path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="rgba(158,116,50,0.34)"
              strokeWidth="2"
              strokeDasharray="5 7"
            />

            {/* Continuously scroll-drawn rose vine stem (exact deterministic pathLength) */}
            <path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="url(#roseVineGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - progress}
            />

            {/* Sage-emerald & antique-gold leaves unfurling progressively along the stem */}
            {VINE_LEAVES.map((leaf, idx) => {
              const show = clamp01((progress - leaf.t + 0.08) / 0.14);
              const s = easeOutCubic(show);
              return (
                <g
                  key={idx}
                  transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.flip * s} ${s})`}
                  opacity={s * 0.9}
                >
                  <path
                    d="M0 0 C8 -10, 18 -10, 24 -2 C18 6, 8 8, 0 0 Z"
                    fill="#739070"
                    stroke="#465D45"
                    strokeWidth="0.9"
                  />
                  <path d="M0 0 L19 -2" stroke="#DCE3CF" strokeWidth="0.7" />
                </g>
              );
            })}
          </svg>

          {/* Mobile: Ornamental left-rail botanical stem with unfurling sage leaves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-12 left-[31px] w-px border-l border-dashed border-[#9E7432]/45 md:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-12 left-[30px] w-[3px] origin-top rounded-full bg-gradient-to-b from-[#6D8A6B] via-[#8F4C54] to-[#9E7432] md:hidden"
            style={{ transform: `scaleY(${progress})` }}
          >
            {MOBILE_LEAVES.map((leaf, idx) => {
              const show = easeOutCubic(clamp01((progress - leaf.t + 0.08) / 0.14));
              return (
                <svg
                  key={idx}
                  viewBox="0 0 20 14"
                  className="pointer-events-none absolute h-3.5 w-5"
                  style={{
                    top: leaf.y,
                    left: leaf.side > 0 ? '2px' : '-19px',
                    opacity: show * 0.92,
                    transform: `scaleX(${leaf.side * show}) scaleY(${show})`,
                    transformOrigin: leaf.side > 0 ? 'left center' : 'right center',
                  }}
                >
                  <path
                    d="M0 7 C6 1, 14 1, 19 7 C14 13, 6 13, 0 7 Z"
                    fill="#739070"
                    stroke="#465D45"
                    strokeWidth="0.8"
                  />
                </svg>
              );
            })}
          </div>

          <div className="relative space-y-12 sm:space-y-16 md:space-y-20">
            {journey.events.map((event, index) => {
              const isActive = index === activeIndex;
              const isEven = index % 2 === 0;
              const bloom = blooms[index] ?? 0;
              const art = EVENT_ART[event.id as keyof typeof EVENT_ART] ?? EVENT_ART.engagement;

              return (
                <article
                  key={event.id}
                  aria-labelledby={`journey-event-${event.id}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="relative grid grid-cols-[62px_minmax(0,1fr)] items-start gap-2.5 sm:grid-cols-[68px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] md:items-center md:gap-4"
                >
                  {/* Medium-Sized Layered Garden Rose Bloom Checkpoint Node */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="relative z-20 col-start-1 row-start-1 flex justify-center pt-3 md:col-start-2 md:pt-0"
                  >
                    <RoseBloomNode bloom={bloom} index={index} />
                  </div>

                  {/* Hand-Tinted Vintage Watercolor Event Illustration (seamless multiply blend, zero stuck opacity!) */}
                  <div
                    className={`col-start-2 row-start-1 flex flex-col items-center px-1 md:row-start-1 md:px-4 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div className="relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[395px]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 rounded-full transition-opacity duration-500"
                        style={{
                          opacity: bloom * 0.72,
                          background:
                            'radial-gradient(ellipse 68% 60% at 50% 52%, rgba(252,212,151,0.42) 0%, rgba(215,128,138,0.14) 48%, transparent 78%)',
                        }}
                      />
                      <picture
                        className="relative block w-full mix-blend-multiply transition-transform duration-500"
                        style={{
                          transform: `scale(${0.97 + easeOutCubic(bloom) * 0.05})`,
                        }}
                      >
                        <source type="image/avif" srcSet={art.avif} />
                        <img
                          src={art.webp}
                          alt={art.alt}
                          width={art.width}
                          height={art.height}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full object-contain"
                        />
                      </picture>
                    </div>
                  </div>

                  {/* Open Editorial Event Typography (ALWAYS crisp, visible & readable!) */}
                  <div
                    className={`col-start-2 row-start-2 flex flex-col px-1.5 pt-2 text-left md:row-start-1 md:px-6 md:pt-0 ${
                      isEven
                        ? 'md:col-start-3 md:items-start md:text-left'
                        : 'md:col-start-1 md:items-end md:text-right'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2.5 ${
                        isEven ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <span className="font-sans text-[10px] font-semibold tracking-[0.28em] text-[#8B6225] uppercase sm:text-[10.5px]">
                        {art.chapter}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-[#9E7432]/50" />
                    </div>

                    <h3
                      id={`journey-event-${event.id}`}
                      className={`mt-2 font-display text-[clamp(1.95rem,7vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                        isActive ? 'text-[#502325]' : 'text-[#502325]/82'
                      }`}
                    >
                      {event.title}
                    </h3>

                    <div
                      className={`mt-3 flex flex-wrap items-center gap-2 ${
                        isEven ? '' : 'md:justify-end'
                      }`}
                    >
                      <span className="font-sans text-[0.94rem] font-semibold tracking-[0.12em] text-[#502325] uppercase sm:text-[1.02rem]">
                        {event.date}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-block h-1 w-1 rounded-full bg-[#9E7432]"
                      />
                      <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-[#8B6225] uppercase">
                        {art.timeBadge}
                      </span>
                    </div>

                    {/* Explicit dual timings for Chapter I (Engagement 4:00 PM & Reception 6:30 PM) OR single time */}
                    {'timings' in event && event.timings ? (
                      <div
                        className={`mt-2.5 flex flex-col gap-1.5 ${
                          isEven ? 'md:items-start' : 'md:items-end'
                        }`}
                      >
                        {event.timings.map((item) => (
                          <p
                            key={item.label ?? item.time}
                            className="font-time text-[1.1rem] leading-snug font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.24rem]"
                          >
                            {item.label ? (
                              <>
                                <span className="font-sans text-[0.72rem] font-semibold tracking-[0.18em] text-[#502325] uppercase sm:text-[0.78rem]">
                                  {item.label}
                                </span>
                                <span className="mx-2 text-[#9E7432]">·</span>
                              </>
                            ) : null}
                            {item.time}
                          </p>
                        ))}
                      </div>
                    ) : (
                      'time' in event &&
                      event.time && (
                        <p className="mt-1.5 font-time text-[1.18rem] font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.32rem]">
                          {event.time}
                        </p>
                      )
                    )}

                    <div className="mt-3.5 font-display text-[1.15rem] leading-relaxed font-medium text-[#502325]/90 sm:text-[1.26rem]">
                      {event.venueLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>

                    <div
                      aria-hidden="true"
                      className={`mt-4 flex items-center gap-2 text-[#9E7432] ${
                        isEven ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <span
                        className="h-px bg-[#502325]/55 transition-all duration-300"
                        style={{ width: `${38 + easeOutCubic(bloom) * 44}px` }}
                      />
                      <span className="text-[11px] text-[#9C2E3F]">✿</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
