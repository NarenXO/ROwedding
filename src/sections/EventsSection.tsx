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
  },
  marriage: {
    avif: '/images/art/journey-sketch-marriage.avif',
    webp: '/images/art/journey-sketch-marriage.webp',
    width: 760,
    height: 710,
    alt: 'Hand-tinted sacred South Indian wedding mandapam with Ganesha arch, Agni homam fire, peacock lamps, and garlands',
    chapter: 'Chapter II · The Sacred Union',
  },
  reception: {
    avif: '/images/art/journey-sketch-reception.avif',
    webp: '/images/art/journey-sketch-reception.webp',
    width: 760,
    height: 571,
    alt: 'Hand-tinted royal South Indian evening reception pavilion with golden chandelier, temple pillars, lit lanterns, and velvet chairs',
    chapter: 'Chapter III · The Grand Celebration',
  },
} as const;

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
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
 * Realistic deep velvet-RED blooming garden rose checkpoint.
 * NO outer circle, NO leaves — pure red rosebud morphing smoothly into a full open red rose as you scroll!
 * 100% bi-directionally reversible scrolling up and down.
 */
function RealRedRoseBloom({ bloom }: { bloom: number }) {
  const b = easeOutCubic(clamp01(bloom));
  // Smooth continuous morph: tight deep crimson bud -> lush fully opened red rose
  const budOpacity = clamp01(1 - b * 1.45);
  const budScale = 0.56 + b * 0.24;
  const budRotate = -18 + b * 22;

  const bloomOpacity = clamp01((b - 0.14) / 0.65);
  const bloomScale = 0.58 + b * 0.46;
  const bloomRotate = -34 + b * 34;

  return (
    <div
      className="relative flex h-[56px] w-[56px] items-center justify-center sm:h-[66px] sm:w-[66px]"
      aria-hidden="true"
    >
      {/* Tight deep-crimson watercolor rosebud */}
      <picture
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: budOpacity,
          transform: `scale(${budScale}) rotate(${budRotate}deg)`,
        }}
      >
        <source type="image/avif" srcSet="/images/art/rose-bud-red.avif" />
        <img
          src="/images/art/rose-bud-red.webp"
          alt=""
          width={220}
          height={220}
          decoding="async"
          className="h-full w-full object-contain drop-shadow-[0_2px_5px_rgba(80,35,37,0.18)]"
        />
      </picture>

      {/* Lush fully bloomed watercolor ruby-red garden rose */}
      <picture
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: bloomOpacity,
          transform: `scale(${bloomScale}) rotate(${bloomRotate}deg)`,
        }}
      >
        <source type="image/avif" srcSet="/images/art/rose-bloom-red.avif" />
        <img
          src="/images/art/rose-bloom-red.webp"
          alt=""
          width={220}
          height={219}
          decoding="async"
          className="h-full w-full object-contain drop-shadow-[0_3px_7px_rgba(80,35,37,0.22)]"
        />
      </picture>
    </div>
  );
}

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
    blooms: prefersReducedMotion ? [1, 1, 1] : [0.9, 0, 0],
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
        return clamp01((vh * 0.88 - centerY) / Math.max(1, vh * 0.34));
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

        {/* ── Deterministic Scroll-Driven Stem & Real Red Rose Bloom Timeline (ZERO leaves, ZERO circles, ZERO glitches!) ── */}
        <div ref={timelineRef} className="relative mt-10 sm:mt-14">
          {/* Desktop: Clean sweeping crimson-and-gold S-curve thread hitting all 3 red roses dead-center */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[13%] bottom-[13%] left-1/2 hidden h-[74%] w-[120px] -translate-x-1/2 md:block"
            fill="none"
          >
            <defs>
              <linearGradient id="roseThreadGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9E7432" />
                <stop offset="48%" stopColor="#9C1C28" />
                <stop offset="100%" stopColor="#9E7432" />
              </linearGradient>
            </defs>

            <path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="rgba(158,116,50,0.34)"
              strokeWidth="1.8"
              strokeDasharray="5 7"
            />
            <path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="url(#roseThreadGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - progress}
            />
          </svg>

          {/* Mobile: Clean slender left-rail crimson-and-gold thread (zero leaves!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 bottom-12 left-[28px] w-px border-l border-dashed border-[#9E7432]/45 md:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 bottom-12 left-[27px] w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#9E7432] via-[#9C1C28] to-[#9E7432] md:hidden"
            style={{ transform: `scaleY(${progress})` }}
          />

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
                  className="relative grid grid-cols-[56px_minmax(0,1fr)] items-start gap-2.5 sm:grid-cols-[66px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] md:items-center md:gap-4"
                >
                  {/* Realistic Deep Velvet-Red Rose Bloom Checkpoint (NO circle, NO leaves!) */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="relative z-20 col-start-1 row-start-1 flex justify-center pt-3 md:col-start-2 md:pt-0"
                  >
                    <RealRedRoseBloom bloom={bloom} />
                  </div>

                  {/* True-Alpha Watercolor Event Illustration (ZERO white background patches anywhere!) */}
                  <div
                    className={`col-start-2 row-start-1 flex flex-col items-center px-1 md:row-start-1 md:px-4 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div className="relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[395px]">
                      <picture
                        className="relative block w-full transition-transform duration-500"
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

                  {/* Open Editorial Event Typography (clean date, NO Muhurtham / Evening Gala badges!) */}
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

                    <p className="mt-3 font-sans text-[0.94rem] font-semibold tracking-[0.12em] text-[#502325] uppercase sm:text-[1.02rem]">
                      {event.date}
                    </p>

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
                      <span className="text-[11px] text-[#9C1C28]">✿</span>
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
