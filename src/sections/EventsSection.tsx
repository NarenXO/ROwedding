import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CINEMATIC_EASE } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const EVENT_ART = {
  engagement: {
    avif: '/images/art/journey-sketch-engagement.avif',
    webp: '/images/art/journey-sketch-engagement.webp',
    width: 720,
    height: 398,
    alt: 'Hand-drawn South Indian engagement thaambulam brass plate with rings, betel leaves, coconut, and jasmine flowers',
    chapter: 'Chapter I · The Promise',
    timeBadge: 'Evening Vows',
  },
  marriage: {
    avif: '/images/art/journey-sketch-marriage.avif',
    webp: '/images/art/journey-sketch-marriage.webp',
    width: 760,
    height: 710,
    alt: 'Hand-drawn sacred South Indian wedding mandapam with Ganesha arch, Agni homam fire, peacock lamps, and garlands',
    chapter: 'Chapter II · The Sacred Union',
    timeBadge: 'Muhurtham',
  },
  reception: {
    avif: '/images/art/journey-sketch-reception.avif',
    webp: '/images/art/journey-sketch-reception.webp',
    width: 760,
    height: 571,
    alt: 'Hand-drawn grand South Indian evening reception pavilion with crystal chandelier, temple pillars, lanterns, and garlands',
    chapter: 'Chapter III · The Grand Celebration',
    timeBadge: 'Evening Gala',
  },
} as const;

/**
 * Distinct carved burgundy-and-gold South Indian temple pillar L-shaped corner brackets
 * unique to Slide 4 (Our Wedding Journey).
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
 * Slender vertical repeating Kanchipuram kalasam & lotus-chevron borders framing Slide 4.
 */
function JourneyKalasamBorders() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] mx-2 my-20 w-[14px] opacity-55 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[19px] md:w-[23px]"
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
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] mx-2 my-20 w-[14px] -scale-x-100 opacity-55 mix-blend-multiply sm:mx-3.5 sm:my-28 sm:w-[19px] md:w-[23px]"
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
 * Ornate hand-drawn sacred lotus medallion node sitting on each event milestone.
 */
function LotusMilestoneNode({ isActive, index }: { isActive: boolean; index: number }) {
  return (
    <div className="relative flex h-11 w-11 items-center justify-center sm:h-12 sm:w-12">
      {isActive && (
        <span
          aria-hidden="true"
          className="journey-node-pulse absolute inset-0 rounded-full border border-[#9E7432]/65 bg-[#FCD497]/28"
        />
      )}
      <div
        className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 sm:h-10 sm:w-10 ${
          isActive
            ? 'scale-110 border-[#502325] bg-[#502325] text-[#FCD497] shadow-[0_6px_18px_rgba(80,35,37,0.28)]'
            : 'border-[#9E7432]/55 bg-[#F6ECD8] text-[#7A5622]'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M16 4C18.8 8.4 18.8 12.6 16 16C13.2 12.6 13.2 8.4 16 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
            fill={isActive ? 'rgba(252,212,151,0.22)' : 'none'}
          />
          <path
            d="M16 16C12.2 13.6 8.2 13.2 5 15C7.6 18 11.4 19.6 16 18.8C20.6 19.6 24.4 18 27 15C23.8 13.2 19.8 13.6 16 16Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill={isActive ? 'rgba(252,212,151,0.16)' : 'none'}
          />
          <circle cx="16" cy="23.5" r="2.2" fill="currentColor" />
        </svg>
        <span className="sr-only">Milestone {index + 1}</span>
      </div>
    </div>
  );
}

export default function EventsSection() {
  const { journey } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const eventRefs = useRef<Array<HTMLElement | null>>([]);
  const visibleEvents = useRef(new Map<HTMLElement, number>());
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 62%', 'end 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleEvents.current.set(entry.target as HTMLElement, entry.intersectionRatio);
          } else {
            visibleEvents.current.delete(entry.target as HTMLElement);
          }
        });

        const mostVisible = [...visibleEvents.current.entries()].sort(
          (a, b) => b[1] - a[1],
        )[0]?.[0];
        const index = eventRefs.current.indexOf(mostVisible ?? null);
        if (index >= 0) setActiveIndex(index);
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: [0, 0.12, 0.3, 0.5, 0.75],
      },
    );

    eventRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      visibleEvents.current.clear();
    };
  }, []);

  const lineProgress = prefersReducedMotion
    ? activeIndex / Math.max(1, journey.events.length - 1)
    : smoothProgress;

  return (
    <section
      id="events"
      aria-labelledby="wedding-journey-heading"
      className="relative w-full overflow-x-clip bg-[#F6ECD8] px-4 pt-16 pb-20 text-[#502325] sm:px-10 sm:pt-20 sm:pb-24 md:pb-28"
    >
      {/* Smooth warm transition band from Slide 3 (#502325 velvet edge hairline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#9E7432]/55"
      />

      {/* Double antique-gold hairline border inside the carved temple pillars */}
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

      {/* Sprawling delicate Dravidian temple skyline reflected on water anchoring the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 z-[1] flex justify-center px-4 opacity-[0.44] mix-blend-multiply sm:bottom-3 sm:px-10 sm:opacity-[0.52]"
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
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: CINEMATIC_EASE }}
          className="flex flex-col items-center text-center"
        >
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
        </motion.div>

        {/* ── Scroll-Driven Animated Journey Timeline ── */}
        <div ref={timelineRef} className="relative mt-10 sm:mt-14">
          {/* Desktop: Winding hand-crafted golden S-curve SVG scroll spline hitting all 3 lotus nodes dead-center */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[14%] bottom-[14%] left-1/2 hidden h-[72%] w-[120px] -translate-x-1/2 md:block"
            fill="none"
          >
            {/* Dashed delicate guide track */}
            <path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="rgba(158,116,50,0.38)"
              strokeWidth="2"
              strokeDasharray="6 7"
            />
            {/* Secondary hairline outer echo */}
            <path
              d="M60 0 C110 105, 110 345, 60 450 C10 555, 10 795, 60 900"
              stroke="rgba(80,35,37,0.12)"
              strokeWidth="1"
            />
            {/* Animated scroll-drawn royal burgundy-gold ribbon */}
            <motion.path
              d="M60 0 C106 105, 106 345, 60 450 C14 555, 14 795, 60 900"
              stroke="url(#journeySplineGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              pathLength={
                prefersReducedMotion
                  ? activeIndex / Math.max(1, journey.events.length - 1)
                  : undefined
              }
              style={prefersReducedMotion ? undefined : { pathLength: smoothProgress }}
            />
            <defs>
              <linearGradient id="journeySplineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9E7432" />
                <stop offset="48%" stopColor="#502325" />
                <stop offset="100%" stopColor="#9E7432" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mobile: Ornamental left-rail dashed track + smooth scroll-drawn burgundy/gold vine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-14 left-[22px] w-px border-l border-dashed border-[#9E7432]/45 md:hidden"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-14 left-[21.5px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#9E7432] via-[#502325] to-[#9E7432] md:hidden"
            style={{ scaleY: lineProgress }}
          />

          <div className="relative space-y-12 sm:space-y-16 md:space-y-20">
            {journey.events.map((event, index) => {
              const isActive = index === activeIndex;
              const isEven = index % 2 === 0;
              const art = EVENT_ART[event.id as keyof typeof EVENT_ART] ?? EVENT_ART.engagement;

              return (
                <article
                  key={event.id}
                  ref={(el) => {
                    eventRefs.current[index] = el;
                  }}
                  aria-labelledby={`journey-event-${event.id}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 sm:gap-5 md:grid-cols-[minmax(0,1fr)_92px_minmax(0,1fr)] md:items-center md:gap-4"
                >
                  {/* Milestone Lotus Medallion Node */}
                  <div className="relative z-20 col-start-1 row-start-1 flex justify-center pt-5 md:col-start-2 md:pt-0">
                    <LotusMilestoneNode isActive={isActive} index={index} />
                  </div>

                  {/* Hand-Drawn Detailed Event Illustration Sketch (alternating sides on desktop, stacked above copy on mobile!) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.95,
                      delay: 0.08,
                      ease: CINEMATIC_EASE,
                    }}
                    className={`col-start-2 row-start-1 flex flex-col items-center px-1 md:row-start-1 md:px-4 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div className="relative flex w-full max-w-[330px] items-center justify-center sm:max-w-[390px]">
                      {/* Soft warm parchment halo behind active sketch */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-3 rounded-full transition-opacity duration-700 ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{
                          background:
                            'radial-gradient(ellipse 68% 60% at 50% 52%, rgba(252,212,151,0.42) 0%, rgba(158,116,50,0.12) 48%, transparent 78%)',
                        }}
                      />
                      <picture
                        className={`relative block w-full mix-blend-multiply transition-all duration-700 ${
                          isActive ? 'journey-sketch-float scale-[1.03] opacity-100' : 'scale-100 opacity-85'
                        }`}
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
                  </motion.div>

                  {/* Open Editorial Event Typography (NO heavy box!) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.85,
                      delay: 0.16,
                      ease: CINEMATIC_EASE,
                    }}
                    className={`col-start-2 row-start-2 flex flex-col px-2 pt-2 text-left md:row-start-1 md:px-6 md:pt-0 ${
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
                      className={`mt-2 font-display text-[clamp(2rem,7.2vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] transition-colors duration-500 ${
                        isActive ? 'text-[#502325]' : 'text-[#502325]/80'
                      }`}
                    >
                      {event.title}
                    </h3>

                    <div
                      className={`mt-3 flex flex-wrap items-center gap-2.5 ${
                        isEven ? '' : 'md:justify-end'
                      }`}
                    >
                      <span className="font-sans text-[0.95rem] font-semibold tracking-[0.12em] text-[#502325] uppercase sm:text-[1.02rem]">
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

                    {event.time && (
                      <p className="mt-1.5 font-time text-[1.18rem] font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.32rem]">
                        {event.time}
                      </p>
                    )}

                    <div className="mt-3.5 font-display text-[1.15rem] leading-relaxed font-medium text-[#502325]/88 sm:text-[1.26rem]">
                      {event.venueLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>

                    {/* Subtle open antique-gold flourish rule below event details */}
                    <div
                      aria-hidden="true"
                      className={`mt-4 flex items-center gap-2 text-[#9E7432] ${
                        isEven ? '' : 'md:flex-row-reverse'
                      }`}
                    >
                      <span
                        className={`h-px w-12 transition-all duration-500 ${
                          isActive ? 'w-20 bg-[#502325]/65' : 'bg-[#9E7432]/45'
                        }`}
                      />
                      <span className="text-[10px]">{isActive ? '✦' : '◇'}</span>
                    </div>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
