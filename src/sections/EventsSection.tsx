import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { CinematicReveal, HairlineDivider, SectionCorners, SectionEmbellishment } from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

export default function EventsSection() {
  const { journey } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const eventRefs = useRef<Array<HTMLElement | null>>([]);
  const visibleEvents = useRef(new Map<HTMLElement, number>());
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 58%', 'end 58%'],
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
        rootMargin: '-40% 0px -40% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    eventRefs.current.forEach((event) => {
      if (event) observer.observe(event);
    });

    return () => {
      observer.disconnect();
      visibleEvents.current.clear();
    };
  }, []);

  const progressStyle = prefersReducedMotion
    ? { scaleY: activeIndex / Math.max(1, journey.events.length - 1) }
    : { scaleY: scrollYProgress };

  return (
    <section
      id="events"
      aria-labelledby="wedding-journey-heading"
      className="relative w-full overflow-x-clip bg-[#FBF4E4] px-4 py-9 sm:px-8 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F3E9D7] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-2 zari-rail opacity-55"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-10 left-2 w-2 zari-rail opacity-45 sm:left-4" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-10 right-2 w-2 zari-rail opacity-45 sm:right-4" />
      <SectionCorners tone="gold" />
      <SectionEmbellishment theme="pillars" tone="gold" />
      <div className="relative z-10 mx-auto w-full max-w-[920px]">
        <CinematicReveal className="flex flex-col items-center text-center">
          <p className="font-sans text-[11px] font-medium tracking-[0.28em] text-accent-hover uppercase">
            A celebration in three moments
          </p>
          <h2
            id="wedding-journey-heading"
            className="mt-2 font-display text-[clamp(2.4rem,6.2vw,3.75rem)] leading-tight font-semibold tracking-[-0.02em] text-text-primary"
          >
            {journey.heading}
          </h2>
          <p className="mt-2.5 font-display text-lg leading-relaxed italic text-text-secondary sm:text-xl">
            {journey.subtitleLines.join(' ')}
          </p>
          <HairlineDivider variant="ornament" className="mt-5" />
        </CinematicReveal>

        <div ref={timelineRef} className="relative mt-7 sm:mt-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-[17px] w-px bg-accent-primary/25 sm:left-1/2 sm:-translate-x-1/2"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-[17px] w-px origin-top bg-gradient-to-b from-maroon-primary via-accent-hover to-accent-primary sm:left-1/2 sm:-translate-x-1/2"
            style={progressStyle}
          />

          <div className="relative">
            {journey.events.map((event, index) => {
              const isActive = index === activeIndex;

              return (
                <article
                  key={event.id}
                  ref={(element) => {
                    eventRefs.current[index] = element;
                  }}
                  aria-labelledby={`journey-event-${event.id}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="relative grid grid-cols-[36px_minmax(0,1fr)] items-start gap-4 pb-5 last:pb-0 sm:min-h-[185px] sm:grid-cols-2 sm:items-center sm:gap-12 sm:pb-5"
                >
                  <span
                    aria-hidden="true"
                    className={`z-10 col-start-1 row-start-1 mt-6 flex h-5 w-5 items-center justify-center rounded-full border text-[9px] transition-all duration-500 sm:absolute sm:top-1/2 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2 sm:-translate-y-1/2 ${
                      isActive
                        ? 'scale-110 border-maroon-primary bg-maroon-primary text-[#FBF4E4] shadow-[0_0_0_5px_rgba(123,31,24,0.12)]'
                        : 'border-accent-primary/55 bg-[#FBF4E4] text-accent-hover'
                    }`}
                  >
                    {isActive ? '✦' : '◇'}
                  </span>

                  <div
                    className={`col-start-2 row-start-1 border px-5 py-5 text-left transition-all duration-500 sm:my-5 sm:px-7 sm:py-6 ${
                      index % 2 === 0
                        ? 'sm:col-start-2'
                        : 'sm:col-start-1 sm:text-right'
                    } ${
                      isActive
                        ? 'border-accent-primary/50 bg-[#FFFCF5] shadow-[var(--shadow-medium)]'
                        : 'border-accent-primary/20 bg-[#FFFCF5]/55 shadow-[var(--shadow-soft)]'
                    }`}
                  >
                    <p className="font-sans text-[11px] font-semibold tracking-[0.25em] text-[#765523] uppercase">
                      Event {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3
                      id={`journey-event-${event.id}`}
                      className={`mt-1 font-display text-[clamp(2rem,8vw,2.4rem)] leading-[1.12] font-semibold tracking-[-0.02em] transition-colors duration-500 sm:text-[2.75rem] lg:text-[3rem] ${
                        isActive ? 'text-maroon-primary' : 'text-[#4A121D]'
                      }`}
                    >
                      {event.title}
                    </h3>
                    <p className="mt-3 font-sans text-[1.0625rem] font-semibold tracking-[0.08em] text-[#4A121D] uppercase sm:text-[1.1875rem]">
                      {event.date}
                    </p>
                    {event.time && (
                      <p className="mt-1.5 font-time text-[1.125rem] font-medium tracking-[0.02em] text-[#531B26] sm:text-[1.3125rem]">
                        {event.time}
                      </p>
                    )}
                    <div className="mt-4 font-display text-[1.25rem] leading-relaxed font-medium text-[#4A121D]/90 sm:text-[1.375rem]">
                      {event.venueLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    {event.hasDividerAfter && (
                      <div
                        aria-hidden="true"
                        className={`mt-4 flex items-center gap-2 text-accent-primary/70 ${
                          index % 2 === 0 ? '' : 'sm:justify-end'
                        }`}
                      >
                        <span className="h-px w-8 bg-accent-primary/35" />
                        <span className="text-[9px]">❖</span>
                      </div>
                    )}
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
