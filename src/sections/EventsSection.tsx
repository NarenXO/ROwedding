import { useEffect, useRef } from 'react';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Distinct carved burgundy-and-gold South Indian temple pillar L-shaped corner brackets.
 * Rendered without heavy CSS masks or mix-blend modes for silky 60/120fps scrolling.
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
          className={`pointer-events-none absolute z-[2] block w-[72px] sm:w-[114px] md:w-[136px] ${corner.pos} ${corner.flip}`}
        >
          <source type="image/avif" srcSet="/images/art/journey-corner.avif" />
          <img
            src="/images/art/journey-corner.webp"
            alt=""
            width={520}
            height={502}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain opacity-90"
          />
        </picture>
      ))}
    </>
  );
}

/**
 * Slender vertical repeating Kanchipuram kalasam & lotus-chevron borders.
 * Zero maskImage / mix-blend-multiply so mobile scroll stays completely lag-free.
 */
function JourneyKalasamBorders() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-0 z-[1] mx-2 w-[13px] opacity-42 sm:inset-y-32 sm:mx-3.5 sm:w-[18px] md:w-[21px]"
        style={{
          backgroundImage: 'url(/images/art/journey-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-0 z-[1] mx-2 w-[13px] -scale-x-100 opacity-42 sm:inset-y-32 sm:mx-3.5 sm:w-[18px] md:w-[21px]"
        style={{
          backgroundImage: 'url(/images/art/journey-border.webp)',
          backgroundRepeat: 'repeat-y',
          backgroundPosition: 'center top',
          backgroundSize: '100% auto',
        }}
      />
    </>
  );
}

/**
 * Crisp pure-SVG sacred wedding illustrations replacing scrolling numbers:
 * - Engagement: interlocking rings crowned with tiny lotus diamond
 * - Marriage: auspicious brass sacred homam flame inside temple lotus petals
 * - Reception: glowing royal South Indian hanging diya lantern
 */
function SacredEventIllustration({
  eventId,
  iconRef,
  glowRef,
}: {
  eventId: string;
  iconRef: (el: HTMLDivElement | null) => void;
  glowRef: (el: HTMLSpanElement | null) => void;
}) {
  const accent =
    eventId === 'engagement'
      ? { bg: '#3D181A', stroke: '#F9CE8A', inner: '#FCD497', halo: 'rgba(123,31,24,0.28)' }
      : eventId === 'marriage'
        ? { bg: '#FCF6E9', stroke: '#9E7432', inner: '#7B1F18', halo: 'rgba(158,116,50,0.28)' }
        : { bg: '#193A34', stroke: '#F9CE8A', inner: '#FCD497', halo: 'rgba(25,58,52,0.28)' };

  return (
    <div
      className="relative flex h-[54px] w-[54px] items-center justify-center sm:h-[62px] sm:w-[62px]"
      aria-hidden="true"
    >
      <span
        ref={glowRef}
        className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
        style={{ backgroundColor: accent.halo, transform: 'scale(0.84)', opacity: 0.25 }}
      />

      <div
        ref={iconRef}
        className="relative flex h-full w-full items-center justify-center rounded-full border will-change-transform"
        style={{
          backgroundColor: accent.bg,
          borderColor: accent.stroke,
          transform: 'scale(0.94)',
        }}
      >
        <svg viewBox="0 0 48 48" className="h-[34px] w-[34px] sm:h-[38px] sm:w-[38px]" fill="none">
          {/* Inner hairline scalloped frame */}
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke={accent.stroke}
            strokeOpacity="0.38"
            strokeWidth="0.9"
            strokeDasharray="2 3"
          />

          {eventId === 'engagement' ? (
            <>
              {/* Interlocking sacred wedding rings */}
              <circle cx="19" cy="26.5" r="8.2" stroke={accent.inner} strokeWidth="1.9" />
              <circle cx="29" cy="26.5" r="8.2" stroke={accent.stroke} strokeWidth="1.9" />
              {/* Tiny sparkling lotus diamond atop rings */}
              <path
                d="M24 9.5l3 4.2-3 4.2-3-4.2 3-4.2Z"
                fill={accent.inner}
                fillOpacity="0.9"
              />
              <circle cx="24" cy="6.8" r="1.1" fill={accent.stroke} />
            </>
          ) : eventId === 'marriage' ? (
            <>
              {/* Sacred brass homam flame & lotus pedestal */}
              <path
                d="M24 9.5c3.5 5 6.8 8.7 6.8 13a6.8 6.8 0 1 1-13.6 0c0-4.3 3.3-8 6.8-13Z"
                stroke={accent.inner}
                strokeWidth="1.8"
                fill={accent.inner}
                fillOpacity="0.2"
              />
              <path
                d="M24 15.8c1.7 2.4 3.2 4.3 3.2 6.5a3.2 3.2 0 1 1-6.4 0c0-2.2 1.5-4.1 3.2-6.5Z"
                fill={accent.stroke}
              />
              <path
                d="M12.5 32h23l-3 5.5h-17l-3-5.5Z"
                stroke={accent.stroke}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M16.5 32h15" stroke={accent.inner} strokeWidth="1.2" />
            </>
          ) : (
            <>
              {/* Royal brass evening hanging diya / star lantern */}
              <path d="M24 7v5" stroke={accent.stroke} strokeWidth="1.5" strokeLinecap="round" />
              <path
                d="M24 12l5.8 6.2L24 31l-5.8-12.8L24 12Z"
                stroke={accent.inner}
                strokeWidth="1.65"
                fill={accent.stroke}
                fillOpacity="0.16"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="21" r="2.6" fill={accent.inner} />
              <path d="M24 31v4.5M20 35.5h8" stroke={accent.stroke} strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="13.5" cy="18.5" r="1.1" fill={accent.inner} />
              <circle cx="34.5" cy="18.5" r="1.1" fill={accent.inner} />
              <circle cx="15" cy="29" r="0.9" fill={accent.stroke} />
              <circle cx="33" cy="29" r="0.9" fill={accent.stroke} />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

/**
 * Tiny L-corner diamond flourishes framing each ornate Journey card.
 */
function CardCornerOrnaments({ color }: { color: string }) {
  const corners = [
    'top-2 left-2',
    'top-2 right-2 -scale-x-100',
    'bottom-2 left-2 -scale-y-100',
    'bottom-2 right-2 -scale-x-100 -scale-y-100',
  ] as const;

  return (
    <>
      {corners.map((cls) => (
        <svg
          key={cls}
          aria-hidden="true"
          viewBox="0 0 28 28"
          className={`pointer-events-none absolute h-5 w-5 sm:h-6 sm:w-6 ${cls}`}
          fill="none"
        >
          <path d="M2 24V6a4 4 0 0 1 4-4h18" stroke={color} strokeWidth="1.25" strokeOpacity="0.72" />
          <path d="M6.5 6.5l3 3-3 3-3-3 3-3Z" fill={color} fillOpacity="0.82" />
        </svg>
      ))}
    </>
  );
}

/**
 * Subtle geometric Kanchipuram diamond lattice watermark pattern inside every text box.
 * Pure inline SVG — ultra-crisp, zero network fetch, zero GPU lag!
 */
function CardInnerPattern({ color }: { color: string }) {
  const pid = `j-lat-${color.replace('#', '')}`;
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={pid} width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M22 2L42 22L22 42L2 22Z" fill="none" stroke={color} strokeWidth="0.9" />
          <path d="M22 10L34 22L22 34L10 22Z" fill="none" stroke={color} strokeWidth="0.6" strokeOpacity="0.8" />
          <circle cx="22" cy="22" r="1.9" fill={color} />
          <circle cx="0" cy="0" r="1.4" fill={color} />
          <circle cx="44" cy="0" r="1.4" fill={color} />
          <circle cx="0" cy="44" r="1.4" fill={color} />
          <circle cx="44" cy="44" r="1.4" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
}

/**
 * Contrastive South Indian royal silk palette across the 3 Journey cards:
 * Maroon -> Sandalwood Ivory -> Peacock Emerald
 */
const CARD_THEMES = {
  engagement: {
    cardBg: 'bg-[#3D181A]',
    outerBorder: 'border-[#F9CE8A]/58',
    innerBorder: 'border-[#F9CE8A]/24',
    cornerColor: '#F9CE8A',
    patternColor: '#F9CE8A',
    crestAvif: '/images/art/venue-card-crest.avif',
    crestWebp: '/images/art/venue-card-crest.webp',
    crestOpacity: 'opacity-[0.30]',
    title: 'text-[#FCD497]',
    dividerLine: 'bg-[#F9CE8A]/45',
    dividerStar: 'text-[#FCD497]',
    date: 'text-[#F9CE8A]',
    timeBox: 'border-[#F9CE8A]/30 bg-[#321215]/75',
    timeLabel: 'text-[#FBF4E4]',
    timeDot: 'text-[#F9CE8A]/70',
    timeText: 'text-[#FCD497]',
    venue: 'text-[#FBF4E4]/92',
    shadow: 'shadow-[0_14px_34px_rgba(61,24,26,0.22)]',
  },
  marriage: {
    cardBg: 'bg-[#FCF6E9]',
    outerBorder: 'border-[#9E7432]/65',
    innerBorder: 'border-[#502325]/20',
    cornerColor: '#9E7432',
    patternColor: '#8B6225',
    crestAvif: '/images/art/journey-card-filigree.avif',
    crestWebp: '/images/art/journey-card-filigree.webp',
    crestOpacity: 'opacity-[0.30]',
    title: 'text-[#502325]',
    dividerLine: 'bg-[#9E7432]/55',
    dividerStar: 'text-[#7B1F18]',
    date: 'text-[#502325]',
    timeBox: 'border-[#9E7432]/32 bg-[#F3E6CC]/75',
    timeLabel: 'text-[#502325]',
    timeDot: 'text-[#9E7432]',
    timeText: 'text-[#7B1F18]',
    venue: 'text-[#502325]/92',
    shadow: 'shadow-[0_12px_30px_rgba(80,35,37,0.10)]',
  },
  reception: {
    cardBg: 'bg-[#193A34]',
    outerBorder: 'border-[#F9CE8A]/58',
    innerBorder: 'border-[#F9CE8A]/24',
    cornerColor: '#F9CE8A',
    patternColor: '#F9CE8A',
    crestAvif: '/images/art/venue-card-crest.avif',
    crestWebp: '/images/art/venue-card-crest.webp',
    crestOpacity: 'opacity-[0.30]',
    title: 'text-[#FCD497]',
    dividerLine: 'bg-[#F9CE8A]/45',
    dividerStar: 'text-[#FCD497]',
    date: 'text-[#F9CE8A]',
    timeBox: 'border-[#F9CE8A]/30 bg-[#122B27]/80',
    timeLabel: 'text-[#FBF4E4]',
    timeDot: 'text-[#F9CE8A]/70',
    timeText: 'text-[#FCD497]',
    venue: 'text-[#FBF4E4]/92',
    shadow: 'shadow-[0_14px_34px_rgba(25,58,52,0.24)]',
  },
} as const;

export default function EventsSection() {
  const { journey } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const iconRefs = useRef<Array<HTMLDivElement | null>>([]);
  const glowRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Zero React setState inside scroll! Direct GPU DOM writes = buttery 60/120fps scrolling.
  useEffect(() => {
    const applyProgress = (progress: number, activates: number[]) => {
      if (desktopPathRef.current) {
        desktopPathRef.current.style.strokeDashoffset = String(1 - progress);
      }
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = `scaleY(${progress})`;
      }
      activates.forEach((p, idx) => {
        const icon = iconRefs.current[idx];
        const glow = glowRefs.current[idx];
        if (icon) {
          icon.style.transform = `scale(${(0.92 + p * 0.14).toFixed(3)})`;
        }
        if (glow) {
          glow.style.opacity = (0.14 + p * 0.45).toFixed(3);
          glow.style.transform = `scale(${(0.8 + p * 0.42).toFixed(3)})`;
        }
      });
    };

    if (prefersReducedMotion) {
      applyProgress(1, [1, 1, 1]);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const timeline = timelineRef.current;
      if (!timeline) return;

      const vh = window.innerHeight || 720;
      const rect = timeline.getBoundingClientRect();
      const progress = clamp01((vh * 0.68 - rect.top) / Math.max(1, rect.height));

      const activates = nodeRefs.current.map((node, idx) => {
        if (!node) return idx === 0 ? 1 : 0;
        const nr = node.getBoundingClientRect();
        const centerY = nr.top + nr.height / 2;
        return clamp01((vh * 0.88 - centerY) / Math.max(1, vh * 0.36));
      });

      applyProgress(progress, activates);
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

  return (
    <section
      id="events"
      aria-labelledby="wedding-journey-heading"
      className="relative w-full overflow-x-clip bg-[#F6ECD8] px-4 pt-16 pb-20 text-[#502325] sm:px-10 sm:pt-20 sm:pb-24 md:pb-28"
    >
      {/* Subtle antique-gold top seam separating cleanly from Slide 3 */}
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

      {/* Carved temple pillar corners & kalasam vertical borders (zero blend/mask lag) */}
      <JourneyTempleCorners />
      <JourneyKalasamBorders />

      {/* Delicate sepia-gold lotus-temple crest behind heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 z-[1] flex justify-center px-10 opacity-[0.24] sm:top-7"
      >
        <picture className="block w-full max-w-[290px] sm:max-w-[380px]">
          <source type="image/avif" srcSet="/images/art/journey-card-filigree.avif" />
          <img
            src="/images/art/journey-card-filigree.webp"
            alt=""
            width={760}
            height={380}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-contain"
          />
        </picture>
      </div>

      {/* Sprawling Dravidian temple skyline reflected on water anchoring the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 z-[1] flex justify-center px-4 opacity-[0.34] sm:bottom-3 sm:px-10 sm:opacity-[0.38]"
      >
        <picture className="block w-full max-w-[1140px]">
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

      <div className="relative z-10 mx-auto w-full max-w-[1000px]">
        {/* Editorial Heading */}
        <div className="flex flex-col items-center text-center">
          <h2
            id="wedding-journey-heading"
            className="font-display text-[clamp(2.4rem,6.6vw,3.9rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-[#502325]"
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

        {/* ── Zero-Lag Timeline with Pure-SVG Wedding Illustrations & Contrastive Silk Text Boxes ── */}
        <div ref={timelineRef} className="relative mt-11 sm:mt-14">
          {/* Desktop: Clean sweeping gold-crimson-emerald S-curve thread */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[10%] bottom-[10%] left-1/2 hidden h-[80%] w-[120px] -translate-x-1/2 md:block"
            fill="none"
          >
            <defs>
              <linearGradient id="journeySilkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3D181A" />
                <stop offset="50%" stopColor="#9E7432" />
                <stop offset="100%" stopColor="#193A34" />
              </linearGradient>
            </defs>
            <path
              d="M60 0 C96 115, 96 335, 60 450 C24 565, 24 785, 60 900"
              stroke="rgba(158,116,50,0.34)"
              strokeWidth="1.6"
              strokeDasharray="5 7"
            />
            <path
              ref={desktopPathRef}
              d="M60 0 C96 115, 96 335, 60 450 C24 565, 24 785, 60 900"
              stroke="url(#journeySilkGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Mobile: Clean slender left-rail line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 bottom-9 left-[27px] w-px border-l border-dashed border-[#9E7432]/45 sm:left-[31px] md:hidden"
          />
          <div
            ref={mobileBarRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-9 bottom-9 left-[26px] w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#3D181A] via-[#9E7432] to-[#193A34] will-change-transform sm:left-[30px] md:hidden"
            style={{ transform: 'scaleY(0.08)' }}
          />

          <div className="relative space-y-8 sm:space-y-10 md:space-y-12">
            {journey.events.map((event, index) => {
              const isEven = index % 2 === 0;
              const theme =
                CARD_THEMES[event.id as keyof typeof CARD_THEMES] ?? CARD_THEMES.marriage;

              return (
                <article
                  key={event.id}
                  aria-labelledby={`journey-event-${event.id}`}
                  className="relative grid grid-cols-[54px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[62px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[minmax(0,1fr)_92px_minmax(0,1fr)] md:gap-4"
                >
                  {/* Pure-SVG sacred wedding illustration node (NO numbers, NO rose!) */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="relative z-20 col-start-1 row-start-1 flex justify-center md:col-start-2"
                  >
                    <SacredEventIllustration
                      eventId={event.id}
                      iconRef={(el) => {
                        iconRefs.current[index] = el;
                      }}
                      glowRef={(el) => {
                        glowRefs.current[index] = el;
                      }}
                    />
                  </div>

                  {/* Contrastive Royal Silk Framed Text Box (NO chapter labels!) */}
                  <div
                    className={`col-start-2 md:row-start-1 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-2xl border px-5 pt-7 pb-6 text-center sm:px-7 sm:pt-8 sm:pb-7 ${theme.cardBg} ${theme.outerBorder} ${theme.shadow}`}
                    >
                      {/* Subtle repeating Kanchipuram diamond lattice inside card */}
                      <CardInnerPattern color={theme.patternColor} />

                      {/* Double inner hairline border */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-[6px] rounded-[11px] border ${theme.innerBorder}`}
                      />

                      {/* Corner diamond brackets */}
                      <CardCornerOrnaments color={theme.cornerColor} />

                      {/* Lotus-temple filigree crown watermark inside card */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 top-1.5 flex justify-center px-6 ${theme.crestOpacity}`}
                      >
                        <picture className="block w-full max-w-[230px] sm:max-w-[270px]">
                          <source type="image/avif" srcSet={theme.crestAvif} />
                          <img
                            src={theme.crestWebp}
                            alt=""
                            width={760}
                            height={380}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full object-contain"
                          />
                        </picture>
                      </div>

                      <div className="relative z-10 flex flex-col items-center">
                        <h3
                          id={`journey-event-${event.id}`}
                          className={`mt-1 font-display text-[clamp(1.62rem,5.4vw,2.35rem)] leading-[1.12] font-semibold tracking-[-0.02em] ${theme.title}`}
                        >
                          {event.title}
                        </h3>

                        <div aria-hidden="true" className="mt-3 flex items-center gap-2.5">
                          <span className={`h-px w-10 ${theme.dividerLine}`} />
                          <span className={`text-[10px] ${theme.dividerStar}`}>✦</span>
                          <span className={`h-px w-10 ${theme.dividerLine}`} />
                        </div>

                        <p
                          className={`mt-3 font-sans text-[0.9rem] font-semibold tracking-[0.14em] uppercase sm:text-[0.98rem] ${theme.date}`}
                        >
                          {event.date}
                        </p>

                        {'timings' in event && event.timings ? (
                          <div
                            className={`mt-2.5 flex w-full flex-col items-center gap-1.5 rounded-xl border px-3 py-2.5 ${theme.timeBox}`}
                          >
                            {event.timings.map((item) => (
                              <p
                                key={item.label ?? item.time}
                                className={`font-time text-[1.02rem] leading-snug font-semibold tracking-[0.02em] sm:text-[1.16rem] ${theme.timeText}`}
                              >
                                {item.label ? (
                                  <>
                                    <span
                                      className={`font-sans text-[0.7rem] font-semibold tracking-[0.18em] uppercase sm:text-[0.76rem] ${theme.timeLabel}`}
                                    >
                                      {item.label}
                                    </span>
                                    <span className={`mx-2 ${theme.timeDot}`}>·</span>
                                  </>
                                ) : null}
                                {item.time}
                              </p>
                            ))}
                          </div>
                        ) : (
                          'time' in event &&
                          event.time && (
                            <p
                              className={`mt-2 rounded-full border px-4 py-1.5 font-time text-[1.08rem] font-semibold tracking-[0.02em] sm:text-[1.22rem] ${theme.timeBox} ${theme.timeText}`}
                            >
                              {event.time}
                            </p>
                          )
                        )}

                        <div
                          className={`mt-3.5 font-display text-[1.08rem] leading-relaxed font-medium sm:text-[1.18rem] ${theme.venue}`}
                        >
                          {event.venueLines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>
                      </div>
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
