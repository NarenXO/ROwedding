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
          viewBox="0 0 72 72"
          className={`pointer-events-none absolute z-[2] h-12 w-12 sm:h-16 sm:w-16 ${c.cls}`}
          fill="none"
        >
          <path d="M4 66V12A8 8 0 0 1 12 4h54" stroke="#F9CE8A" strokeWidth="1.3" strokeOpacity="0.62" />
          <path d="M9 58V16a7 7 0 0 1 7-7h42" stroke="#F9CE8A" strokeWidth="0.8" strokeOpacity="0.28" />
          <path d="M14 14l4 4-4 4-4-4 4-4Z" fill="#FCD497" fillOpacity="0.78" />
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
        className="pointer-events-none absolute inset-2 z-[1] border border-[#F9CE8A]/38 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#F9CE8A]/16 sm:inset-4.5"
      />

      <FooterGoldCorners />

      {/* Subtle repeating champagne-gold diamond silk weave across the footer background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-[0.04]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="thankyou-weave" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M20 3L37 20L20 37L3 20Z" fill="none" stroke="#F9CE8A" strokeWidth="0.8" />
            <circle cx="20" cy="20" r="1.4" fill="#FCD497" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#thankyou-weave)" />
      </svg>

      {/* Ornate Framed Closing Blessing Card */}
      <div className="relative z-10 mx-auto flex w-full max-w-[740px] flex-col items-center rounded-2xl border border-[#F9CE8A]/42 bg-[#321215]/88 px-6 py-10 text-center shadow-[0_14px_34px_rgba(12,3,5,0.34)] sm:px-12 sm:py-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] rounded-[11px] border border-[#F9CE8A]/20"
        />

        {/* Delicate pure-SVG sacred lotus emblem crowning the Thank You blessing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 34"
          className="relative z-10 h-8 w-40 text-[#FCD497]"
          fill="none"
        >
          <path d="M6 17h54M120 17h54" stroke="#F9CE8A" strokeWidth="1" strokeOpacity="0.58" />
          <path
            d="M90 5c4 5 7 9 7 13a7 7 0 0 1-14 0c0-4 3-8 7-13Z"
            stroke="#FCD497"
            strokeWidth="1.25"
            fill="#F9CE8A"
            fillOpacity="0.2"
          />
          <path
            d="M83 19c-6-1-10-4-12-8 6 1 10 3 12 8ZM97 19c6-1 10-4 12-8-6 1-10 3-12 8Z"
            stroke="#F9CE8A"
            strokeWidth="1.1"
          />
          <circle cx="90" cy="27" r="1.8" fill="#FCD497" />
        </svg>

        <h2 className="relative z-10 mt-3 font-display text-[clamp(2.45rem,6.5vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#FCD497]">
          {thankYou.title}
        </h2>

        <p className="relative z-10 mt-3 max-w-[44ch] font-display text-[1.12rem] leading-relaxed italic text-[#FBF4E4]/90 sm:text-[1.24rem]">
          {thankYou.line}
        </p>

        <p className="relative z-10 mt-5 font-script text-[2.35rem] leading-tight text-[#F9CE8A] sm:text-[2.75rem]">
          {thankYou.signOff}
        </p>

        <div aria-hidden="true" className="relative z-10 my-5 flex items-center gap-3">
          <span className="h-px w-12 bg-[#F9CE8A]/45" />
          <span className="text-[11px] text-[#FCD497]">❖</span>
          <span className="h-px w-12 bg-[#F9CE8A]/45" />
        </div>

        <p className="relative z-10 font-sans text-[10px] tracking-[0.26em] text-[#F9CE8A]/78 uppercase">
          {thankYou.credit}
        </p>
      </div>
    </footer>
  );
}
