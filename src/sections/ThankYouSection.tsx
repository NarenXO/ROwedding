import { SITE_CONTENT } from '@/data/content';

/**
 * Pure-SVG champagne-gold L-shaped filigree corner brackets for the closing dark maroon footer.
 */
function FooterGoldCorners() {
  const corners = [
    { key: 'tl', cls: 'top-2.5 left-2.5 sm:top-4 sm:left-4' },
    { key: 'tr', cls: 'top-2.5 right-2.5 sm:top-4 sm:right-4 -scale-x-100' },
    { key: 'bl', cls: 'bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 -scale-y-100' },
    { key: 'br', cls: 'bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 -scale-x-100 -scale-y-100' },
  ] as const;

  return (
    <>
      {corners.map((c) => (
        <svg
          key={c.key}
          aria-hidden="true"
          viewBox="0 0 88 88"
          className={`pointer-events-none absolute z-[2] h-14 w-14 sm:h-20 sm:w-20 ${c.cls}`}
          fill="none"
        >
          <path d="M4 82V14A10 10 0 0 1 14 4h68" stroke="#F9CE8A" strokeWidth="1.35" strokeOpacity="0.68" />
          <path d="M10 74V18a8 8 0 0 1 8-8h56" stroke="#F9CE8A" strokeWidth="0.85" strokeOpacity="0.32" />
          <path
            d="M16 16c4 0 9 2 11 7-5-2-7-7-7-11 0 4-2 9-7 11 2-5 7-7 11-7Z"
            fill="#F9CE8A"
            fillOpacity="0.28"
            stroke="#FCD497"
            strokeWidth="0.95"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FCD497" />
          <path d="M36 4l4 4-4 4-4-4 4-4Z" fill="#F9CE8A" fillOpacity="0.62" />
          <path d="M4 36l4 4-4 4-4-4 4-4Z" fill="#F9CE8A" fillOpacity="0.62" />
        </svg>
      ))}
    </>
  );
}

/**
 * Miniature gold corner brackets placed inside the Thank You framed card.
 */
function FooterCardCorners() {
  const corners = [
    'top-2.5 left-2.5',
    'top-2.5 right-2.5 -scale-x-100',
    'bottom-2.5 left-2.5 -scale-y-100',
    'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100',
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
          <path d="M2 24V6a4 4 0 0 1 4-4h18" stroke="#F9CE8A" strokeWidth="1.25" strokeOpacity="0.72" />
          <path d="M6.5 6.5l3 3-3 3-3-3 3-3Z" fill="#FCD497" fillOpacity="0.82" />
        </svg>
      ))}
    </>
  );
}

export default function ThankYouSection() {
  const { thankYou } = SITE_CONTENT;

  return (
    <footer
      id="thank-you"
      aria-label="Thank You"
      className="relative flex w-full justify-center overflow-x-clip bg-[#3D181A] px-4 py-14 text-[#FBF4E4] sm:px-10 sm:py-16 md:py-20"
    >
      {/* Subtle champagne-gold top seam separating cleanly from ivory Family Contacts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#F9CE8A]/45"
      />

      {/* Double champagne-gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#F9CE8A]/42 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#F9CE8A]/18 sm:inset-4.5"
      />

      {/* Vertical dashed antique-gold meridian rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-4 z-[1] hidden border-l border-dashed border-[#F9CE8A]/40 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-4 z-[1] hidden border-l border-dashed border-[#F9CE8A]/40 sm:block"
      />

      <FooterGoldCorners />

      {/* Rich champagne-gold lotus-diamond silk brocade pattern across the outer dark maroon background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-[0.11]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="thankyou-outer-brocade" width="52" height="52" patternUnits="userSpaceOnUse">
            <path d="M26 2L50 26L26 50L2 26Z" fill="none" stroke="#F9CE8A" strokeWidth="0.9" />
            <path d="M26 12L40 26L26 40L12 26Z" fill="none" stroke="#FCD497" strokeWidth="0.55" strokeOpacity="0.8" />
            <circle cx="26" cy="26" r="2" fill="#FCD497" />
            <circle cx="0" cy="0" r="1.4" fill="#F9CE8A" />
            <circle cx="52" cy="0" r="1.4" fill="#F9CE8A" />
            <circle cx="0" cy="52" r="1.4" fill="#F9CE8A" />
            <circle cx="52" cy="52" r="1.4" fill="#F9CE8A" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#thankyou-outer-brocade)" />
      </svg>

      {/* Ornate Framed Closing Blessing Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-[740px] flex-col items-center overflow-hidden rounded-2xl border border-[#F9CE8A]/55 bg-[#321215] px-6 py-11 text-center shadow-[0_16px_38px_rgba(12,3,5,0.42)] sm:px-12 sm:py-13">
        {/* Soft radial gold sunburst & concentric dotted mandala halo (replaces diamond grid!) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 380"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <radialGradient id="ty-halo" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#F9CE8A" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#F9CE8A" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#F9CE8A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="380" fill="url(#ty-halo)" />
          {/* Graceful delicate concentric mandala rings centered behind blessing */}
          <circle cx="300" cy="190" r="142" fill="none" stroke="#F9CE8A" strokeOpacity="0.16" strokeWidth="0.9" strokeDasharray="3 7" />
          <circle cx="300" cy="190" r="112" fill="none" stroke="#FCD497" strokeOpacity="0.13" strokeWidth="0.8" />
          <circle cx="300" cy="190" r="176" fill="none" stroke="#F9CE8A" strokeOpacity="0.10" strokeWidth="0.8" />
          {/* Airy radial temple rays */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="300"
              y1="44"
              x2="300"
              y2="16"
              stroke="#F9CE8A"
              strokeOpacity="0.22"
              strokeWidth="0.9"
              transform={`rotate(${deg} 300 190)`}
            />
          ))}
          {/* Soft symmetrical curved vine arcs framing the lower corners */}
          <path
            d="M36 330 C110 318, 152 272, 178 212"
            stroke="#F9CE8A"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <path
            d="M564 330 C490 318, 448 272, 422 212"
            stroke="#F9CE8A"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <circle cx="178" cy="212" r="2.2" fill="#FCD497" fillOpacity="0.34" />
          <circle cx="422" cy="212" r="2.2" fill="#FCD497" fillOpacity="0.34" />
        </svg>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-[11px] border border-[#F9CE8A]/26"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[13px] rounded-[8px] border border-dashed border-[#F9CE8A]/18"
        />

        <FooterCardCorners />

        {/* Delicate gold lotus-temple watermark crest crowning the card interior */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 flex justify-center px-8 opacity-[0.30]"
        >
          <picture className="block w-full max-w-[270px] sm:max-w-[320px]">
            <source type="image/avif" srcSet="/images/art/venue-card-crest.avif" />
            <img
              src="/images/art/venue-card-crest.webp"
              alt=""
              width={760}
              height={380}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </picture>
        </div>

        {/* Pure-SVG sacred lotus emblem crowning the Thank You blessing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 38"
          className="relative z-10 h-9 w-48 text-[#FCD497]"
          fill="none"
        >
          <path d="M8 19h66M146 19h66" stroke="#F9CE8A" strokeWidth="1.05" strokeOpacity="0.68" />
          <path
            d="M110 5c4.5 5.5 7.5 10 7.5 14a7.5 7.5 0 0 1-15 0c0-4 3-8.5 7.5-14Z"
            stroke="#FCD497"
            strokeWidth="1.25"
            fill="#F9CE8A"
            fillOpacity="0.22"
          />
          <path
            d="M102 21c-7-1-11.5-4.5-13.5-9 6.5 1 11 3.5 13.5 9ZM118 21c7-1 11.5-4.5 13.5-9-6.5 1-11 3.5-13.5 9Z"
            stroke="#F9CE8A"
            strokeWidth="1.15"
          />
          <circle cx="78" cy="19" r="1.8" fill="#F9CE8A" />
          <circle cx="142" cy="19" r="1.8" fill="#F9CE8A" />
          <circle cx="110" cy="30" r="1.9" fill="#FCD497" />
        </svg>

        <h2 className="relative z-10 mt-3 font-display text-[clamp(2.45rem,6.5vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#FCD497]">
          {thankYou.title}
        </h2>

        <p className="relative z-10 mt-3 max-w-[44ch] font-display text-[1.12rem] leading-relaxed italic text-[#FBF4E4]/92 sm:text-[1.24rem]">
          {thankYou.line}
        </p>

        <p className="relative z-10 mt-5 font-script text-[2.45rem] leading-[1.24] text-[#F9CE8A] sm:text-[2.85rem]">
          {thankYou.signOff}
        </p>

        <div aria-hidden="true" className="relative z-10 my-5 flex items-center gap-3">
          <span className="h-px w-14 bg-[#F9CE8A]/50" />
          <span className="text-[11px] text-[#FCD497]">❖</span>
          <span className="h-px w-14 bg-[#F9CE8A]/50" />
        </div>

        <p className="relative z-10 font-sans text-[10px] tracking-[0.26em] text-[#F9CE8A]/82 uppercase">
          {thankYou.credit}
        </p>

        {/* Delicate closing bottom diamond flourish */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 16"
          className="relative z-10 mt-4 h-4 w-32 text-[#F9CE8A]/65"
          fill="none"
        >
          <path d="M6 8h48M86 8h48" stroke="currentColor" strokeWidth="0.9" />
          <path d="M70 2l6 6-6 6-6-6 6-6Z" stroke="currentColor" strokeWidth="0.9" fill="#FCD497" fillOpacity="0.45" />
          <circle cx="58" cy="8" r="1.4" fill="currentColor" />
          <circle cx="82" cy="8" r="1.4" fill="currentColor" />
        </svg>
      </div>
    </footer>
  );
}
