import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicReveal, CinematicSectionFlow, HairlineDivider } from '@/components';
import { useAnimationContext } from '@/providers';

interface JourneyEventData {
  id: string;
  title: string;
  date: string;
  time?: string;
  venueLines: readonly string[];
  hasDividerAfter?: boolean;
}

const JOURNEY_EVENTS: readonly JourneyEventData[] = [
  {
    id: 'engagement',
    title: 'Engagement',
    date: '17 February 2027',
    time: '5:00 PM – 6:30 PM',
    venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
    hasDividerAfter: true,
  },
  {
    id: 'wedding',
    title: 'Wedding',
    date: '18 February 2027',
    time: '10:00 AM – 12:00 PM',
    venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
    hasDividerAfter: true,
  },
  {
    id: 'reception',
    title: 'Reception',
    date: '21 February 2027',
    venueLines: ['Time & Venue', 'Coming Soon'],
    hasDividerAfter: false,
  },
];

interface JourneyEventStageProps {
  event: JourneyEventData;
}

function JourneyEventStage({ event }: JourneyEventStageProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    const contentEl = contentRef.current;
    if (!stageEl || !contentEl || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top 92%',
          end: 'bottom 8%',
          scrub: 0.9,
        },
      });

      tl.fromTo(
        contentEl,
        { opacity: 0, y: 28, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power2.out' },
      )
        .to(contentEl, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          ease: 'none',
        })
        .to(contentEl, {
          opacity: 0.12,
          y: -28,
          scale: 0.988,
          duration: 0.32,
          ease: 'power2.in',
        });
    }, stageRef);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <article
      ref={stageRef}
      aria-labelledby={`journey-event-${event.id}`}
      className="relative flex min-h-[82dvh] w-full flex-col items-center justify-center py-16 sm:min-h-[86dvh] sm:py-24"
    >
      <div
        ref={contentRef}
        className="flex w-full flex-col items-center text-center will-change-transform"
      >
        {/* 1. Event Title — Hero */}
        <h3
          id={`journey-event-${event.id}`}
          className="font-display text-[clamp(2.35rem,8vw,3.75rem)] leading-[1.1] font-normal tracking-[0.06em] text-text-primary"
        >
          {event.title}
        </h3>

        {/* 2. Date */}
        <p className="mt-7 font-sans text-xs font-light tracking-[0.26em] text-accent-hover uppercase sm:mt-8 sm:text-[13px]">
          {event.date}
        </p>

        {/* 3. Time */}
        {event.time && (
          <p className="mt-3 font-sans text-xs font-light tracking-[0.18em] text-text-secondary sm:text-[13px]">
            {event.time}
          </p>
        )}

        {/* 4. Venue */}
        <div className="mt-7 flex flex-col items-center space-y-1.5 font-display text-lg leading-relaxed tracking-[0.05em] text-text-secondary sm:mt-8 sm:text-xl">
          {event.venueLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        {/* Small Elegant Hairline Divider & Flourish */}
        {event.hasDividerAfter && <HairlineDivider variant="ornament" className="mt-16 sm:mt-20" />}
      </div>
    </article>
  );
}

export default function EventsSection() {
  return (
    <CinematicSectionFlow
      id="events"
      ariaLabelledBy="wedding-journey-heading"
      parallaxOffset={12}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
        {/* Section Header */}
        <CinematicReveal className="flex w-full flex-col items-center">
          <HairlineDivider variant="wide" />

          <h2
            id="wedding-journey-heading"
            className="mt-12 font-display text-[clamp(2rem,6vw,3rem)] leading-[1.15] font-normal tracking-[0.06em] text-text-primary sm:mt-14"
          >
            Our Wedding Journey
          </h2>

          <p className="mt-6 font-display text-base leading-[1.8] font-normal italic tracking-[0.04em] text-text-secondary sm:mt-7 sm:text-lg">
            Three beautiful moments.
            <br />
            One unforgettable celebration.
          </p>
        </CinematicReveal>

        {/* Generous Whitespace Before First Event */}
        <div className="mt-16 w-full sm:mt-24 md:mt-28">
          {JOURNEY_EVENTS.map((event) => (
            <JourneyEventStage key={event.id} event={event} />
          ))}
        </div>
      </div>
    </CinematicSectionFlow>
  );
}
