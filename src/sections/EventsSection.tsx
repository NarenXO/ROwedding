import { useEffect, useRef } from 'react';
import { SITE_CONTENT } from '@/data/content';
import { useAnimationContext } from '@/providers';

const EVENT_META = {
  engagement: { chapter: 'Chapter I · The Promise', numeral: 'I' },
  marriage: { chapter: 'Chapter II · The Sacred Union', numeral: 'II' },
  reception: { chapter: 'Chapter III · The Grand Celebration', numeral: 'III' },
} as const;

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Distinct carved burgundy-and-gold South Indian temple pillar L-shaped corner brackets.
 * Rendered without heavy CSS masks or mix-blend modes for smooth 60/120fps mobile scrolling.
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
 * Crisp pure-SVG antique-gold & crimson brass sacred lotus-diamond checkpoint.
 * Replaces the rose with a featherlight geometric temple emblem (zero bitmaps, zero drop-shadows).
 */
function SacredEmblemNode({
  numeral,
  ringRef,
  glowRef,
}: {
  numeral: string;
  ringRef: (el: HTMLDivElement | null) => void;
  glowRef: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <div
      className="relative flex h-[48px] w-[48px] items-center justify-center sm:h-[58px] sm:w-[58px]"
      aria-hidden="true"
    >
      {/* Subtle GPU-only gold pulse halo */}
      <span
        ref={glowRef}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#D9A756]/25 will-change-transform"
        style={{ transform: 'scale(0.82)', opacity: 0.2 }}
      />

      {/* Rotating delicate scalloped gold lotus star */}
      <div
        ref={ringRef}
        className="relative flex h-full w-full items-center justify-center will-change-transform"
        style={{ transform: 'rotate(0deg) scale(0.92)' }}
      >
        <svg viewBox="0 0 64 64" className="h-full w-full" fill="none">
          {/* Outer rotated diamond square */}
          <rect
            x="14"
            y="14"
            width="36"
            height="36"
            rx="3"
            transform="rotate(45 32 32)"
            stroke="#9E7432"
            strokeWidth="1.4"
            fill="#FCF6E9"
          />
          {/* Inner crisp square */}
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="2"
            stroke="#7B1F18"
            strokeOpacity="0.65"
            strokeWidth="1.15"
            fill="#F6ECD8"
          />
          {/* Four delicate cardinal gold dots */}
          <circle cx="32" cy="5.5" r="2" fill="#9E7432" />
          <circle cx="58.5" cy="32" r="2" fill="#9E7432" />
          <circle cx="32" cy="58.5" r="2" fill="#9E7432" />
          <circle cx="5.5" cy="32" r="2" fill="#9E7432" />
        </svg>
      </div>

      {/* Stationary upright Roman numeral medallion center */}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[0.95rem] font-semibold tracking-[0.04em] text-[#502325] sm:text-[1.08rem]">
        {numeral}
      </span>
    </div>
  );
}

/**
 * Tiny antique-gold L-corner diamond flourishes framing each ornate Journey text box.
 */
function CardCornerOrnaments({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? '#F9CE8A' : '#9E7432';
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
          <path d="M2 24V6a4 4 0 0 1 4-4h18" stroke={stroke} strokeWidth="1.25" strokeOpacity="0.7" />
          <path d="M6.5 6.5l3 3-3 3-3-3 3-3Z" fill={stroke} fillOpacity="0.78" />
        </svg>
      ))}
    </>
  );
}

export default function EventsSection() {
  const { journey } = SITE_CONTENT;
  const { prefersReducedMotion } = useAnimationContext();

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const desktopPathRef = useRef<SVGPathElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const ringRefs = useRef<Array<HTMLDivElement | null>>([]);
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
        const ring = ringRefs.current[idx];
        const glow = glowRefs.current[idx];
        if (ring) {
          ring.style.transform = `rotate(${Math.round(p * 45)}deg) scale(${(0.9 + p * 0.14).toFixed(3)})`;
        }
        if (glow) {
          glow.style.opacity = (0.12 + p * 0.52).toFixed(3);
          glow.style.transform = `scale(${(0.78 + p * 0.42).toFixed(3)})`;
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

      {/* Delicate sepia-gold lotus-temple crest behind heading (zero CSS filter!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 z-[1] flex justify-center px-10 opacity-[0.22] sm:top-7"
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

      {/* Sprawling Dravidian temple skyline reflected on water anchoring the bottom (no mix-blend-multiply!) */}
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

        {/* ── Ultra-Smooth Zero-Lag Ornate Timeline with Framed Event Text Boxes ── */}
        <div ref={timelineRef} className="relative mt-11 sm:mt-14">
          {/* Desktop: Clean sweeping gold-crimson S-curve thread linking all 3 sacred diamond emblems */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-[10%] bottom-[10%] left-1/2 hidden h-[80%] w-[120px] -translate-x-1/2 md:block"
            fill="none"
          >
            <defs>
              <linearGradient id="journeyThreadGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9E7432" />
                <stop offset="50%" stopColor="#7B1F18" />
                <stop offset="100%" stopColor="#9E7432" />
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
              stroke="url(#journeyThreadGrad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
            />
          </svg>

          {/* Mobile: Clean slender left-rail gold-crimson line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 bottom-8 left-[24px] w-px border-l border-dashed border-[#9E7432]/45 sm:left-[29px] md:hidden"
          />
          <div
            ref={mobileBarRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-8 bottom-8 left-[23px] w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#9E7432] via-[#7B1F18] to-[#9E7432] will-change-transform sm:left-[28px] md:hidden"
            style={{ transform: 'scaleY(0.08)' }}
          />

          <div className="relative space-y-8 sm:space-y-10 md:space-y-12">
            {journey.events.map((event, index) => {
              const isEven = index % 2 === 0;
              const meta = EVENT_META[event.id as keyof typeof EVENT_META] ?? EVENT_META.engagement;

              return (
                <article
                  key={event.id}
                  aria-labelledby={`journey-event-${event.id}`}
                  className="relative grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[58px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[minmax(0,1fr)_88px_minmax(0,1fr)] md:gap-4"
                >
                  {/* Crisp pure-SVG sacred lotus-diamond emblem node (zero rose, zero lag!) */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="relative z-20 col-start-1 row-start-1 flex justify-center md:col-start-2"
                  >
                    <SacredEmblemNode
                      numeral={meta.numeral}
                      ringRef={(el) => {
                        ringRefs.current[index] = el;
                      }}
                      glowRef={(el) => {
                        glowRefs.current[index] = el;
                      }}
                    />
                  </div>

                  {/* Ornate Framed Event Text Box with delicate temple-lotus filigree watermark */}
                  <div
                    className={`col-start-2 md:row-start-1 ${
                      isEven ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-[#9E7432]/58 bg-[#FCF6E9] px-5 pt-7 pb-6 text-center shadow-[0_10px_28px_rgba(80,35,37,0.08)] sm:px-7 sm:pt-8 sm:pb-7">
                      {/* Inner hairline double border */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[6px] rounded-[11px] border border-[#502325]/18"
                      />

                      {/* Ornate antique-gold corner brackets */}
                      <CardCornerOrnaments />

                      {/* Subtle top lotus-temple watermark crest inside each card */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1.5 flex justify-center px-6 opacity-[0.30]"
                      >
                        <picture className="block w-full max-w-[230px] sm:max-w-[270px]">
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

                      <div className="relative z-10 flex flex-col items-center">
                        <p className="font-sans text-[9.5px] font-semibold tracking-[0.28em] text-[#8B6225] uppercase sm:text-[10.5px]">
                          {meta.chapter}
                        </p>

                        <h3
                          id={`journey-event-${event.id}`}
                          className="mt-2 font-display text-[clamp(1.62rem,5.4vw,2.35rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#502325]"
                        >
                          {event.title}
                        </h3>

                        <div aria-hidden="true" className="mt-3 flex items-center gap-2.5">
                          <span className="h-px w-10 bg-[#9E7432]/55" />
                          <span className="text-[10px] text-[#7B1F18]">✦</span>
                          <span className="h-px w-10 bg-[#9E7432]/55" />
                        </div>

                        <p className="mt-3 font-sans text-[0.9rem] font-semibold tracking-[0.14em] text-[#502325] uppercase sm:text-[0.98rem]">
                          {event.date}
                        </p>

                        {'timings' in event && event.timings ? (
                          <div className="mt-2.5 flex w-full flex-col items-center gap-1.5 rounded-xl border border-[#9E7432]/28 bg-[#F6ECD8]/65 px-3 py-2.5">
                            {event.timings.map((item) => (
                              <p
                                key={item.label ?? item.time}
                                className="font-time text-[1.02rem] leading-snug font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.16rem]"
                              >
                                {item.label ? (
                                  <>
                                    <span className="font-sans text-[0.7rem] font-semibold tracking-[0.18em] text-[#502325] uppercase sm:text-[0.76rem]">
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
                            <p className="mt-2 rounded-full border border-[#9E7432]/30 bg-[#F6ECD8]/65 px-4 py-1.5 font-time text-[1.08rem] font-semibold tracking-[0.02em] text-[#7B1F18] sm:text-[1.22rem]">
                              {event.time}
                            </p>
                          )
                        )}

                        <div className="mt-3.5 font-display text-[1.08rem] leading-relaxed font-medium text-[#502325]/90 sm:text-[1.18rem]">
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
