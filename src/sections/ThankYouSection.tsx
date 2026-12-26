import { SITE_CONTENT } from '@/data/content';

/**
 * Pure-SVG antique-gold L-shaped filigree corner brackets for the closing raw maroon footer.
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
          <path d="M4 82V14A10 10 0 0 1 14 4h68" stroke="#E9BE79" strokeWidth="1.35" strokeOpacity="0.68" />
          <path d="M10 74V18a8 8 0 0 1 8-8h56" stroke="#E9BE79" strokeWidth="0.85" strokeOpacity="0.32" />
          <path
            d="M16 16c4 0 9 2 11 7-5-2-7-7-7-11 0 4-2 9-7 11 2-5 7-7 11-7Z"
            fill="#E9BE79"
            fillOpacity="0.28"
            stroke="#F5D399"
            strokeWidth="0.95"
          />
          <circle cx="16" cy="16" r="2.2" fill="#F5D399" />
          <path d="M36 4l4 4-4 4-4-4 4-4Z" fill="#E9BE79" fillOpacity="0.62" />
          <path d="M4 36l4 4-4 4-4-4 4-4Z" fill="#E9BE79" fillOpacity="0.62" />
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
      {/* Flat solid gold top seam separating cleanly from ivory Family Contacts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#E9BE79]"
      />

      {/* Double antique-gold hairline border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] border border-[#E9BE79]/42 sm:inset-3.5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-[1] border border-[#E9BE79]/18 sm:inset-4.5"
      />

      {/* Vertical dashed antique-gold meridian rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 left-4 z-[1] hidden border-l border-dashed border-[#E9BE79]/40 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-24 right-4 z-[1] hidden border-l border-dashed border-[#E9BE79]/40 sm:block"
      />

      <FooterGoldCorners />

      {/* Flat raw lotus-diamond brocade weave across the outer solid #3D181A maroon background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-[0.1]"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="thankyou-outer-brocade" width="52" height="52" patternUnits="userSpaceOnUse">
            <path d="M26 2L50 26L26 50L2 26Z" fill="none" stroke="#E9BE79" strokeWidth="0.9" />
            <path d="M26 12L40 26L26 40L12 26Z" fill="none" stroke="#E9BE79" strokeWidth="0.55" strokeOpacity="0.8" />
            <circle cx="26" cy="26" r="2" fill="#E9BE79" />
            <circle cx="0" cy="0" r="1.4" fill="#E9BE79" />
            <circle cx="52" cy="0" r="1.4" fill="#E9BE79" />
            <circle cx="0" cy="52" r="1.4" fill="#E9BE79" />
            <circle cx="52" cy="52" r="1.4" fill="#E9BE79" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#thankyou-outer-brocade)" />
      </svg>

      {/* Brand-new raw flat maroon (#350D0F) engraved peacock & lotus card — zero gradient glow, zero shadow */}
      <div className="relative z-10 mx-auto flex w-full max-w-[780px] flex-col items-center justify-center overflow-hidden rounded-xl border border-[#E9BE79]/65 bg-[#350D0F] px-8 py-16 text-center sm:aspect-[16/9] sm:px-16 sm:py-12">
        {/* Flat matte antique-gold peacock & scalloped lotus engraving background (zero gradient/glow) */}
        <picture
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        >
          <source type="image/avif" srcSet="/images/art/thankyou-card-engraving.avif" />
          <img
            src="/images/art/thankyou-card-engraving.webp"
            alt=""
            width={1120}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center sm:object-fill"
          />
        </picture>

        {/* Solid flat royal maroon inner safe-plate on narrow mobile so center text never hits the engraved peacocks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[13%] inset-y-[15%] bg-[#350D0F]/82 sm:hidden"
        />

        {/* Pure-SVG sacred lotus emblem crowning the Thank You blessing */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 38"
          className="relative z-10 h-8 w-44 text-[#E9BE79] sm:h-9 sm:w-48"
          fill="none"
        >
          <path d="M8 19h66M146 19h66" stroke="#E9BE79" strokeWidth="1.05" strokeOpacity="0.78" />
          <path
            d="M110 5c4.5 5.5 7.5 10 7.5 14a7.5 7.5 0 0 1-15 0c0-4 3-8.5 7.5-14Z"
            stroke="#E9BE79"
            strokeWidth="1.25"
            fill="#E9BE79"
            fillOpacity="0.24"
          />
          <path
            d="M102 21c-7-1-11.5-4.5-13.5-9 6.5 1 11 3.5 13.5 9ZM118 21c7-1 11.5-4.5 13.5-9-6.5 1-11 3.5-13.5 9Z"
            stroke="#E9BE79"
            strokeWidth="1.15"
          />
          <circle cx="78" cy="19" r="1.8" fill="#E9BE79" />
          <circle cx="142" cy="19" r="1.8" fill="#E9BE79" />
          <circle cx="110" cy="30" r="1.9" fill="#E9BE79" />
        </svg>

        <h2 className="relative z-10 mt-3 font-display text-[clamp(2.35rem,6vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#E9BE79]">
          {thankYou.title}
        </h2>

        <p className="relative z-10 mt-3 max-w-[38ch] font-display text-[1.08rem] leading-relaxed italic text-[#FBF4E4] sm:text-[1.2rem]">
          {thankYou.line}
        </p>

        <p className="relative z-10 mt-4 font-script text-[2.3rem] leading-[1.22] text-[#E9BE79] sm:mt-5 sm:text-[2.75rem]">
          {thankYou.signOff}
        </p>

        <div aria-hidden="true" className="relative z-10 my-4 flex items-center gap-3 sm:my-5">
          <span className="h-px w-12 bg-[#E9BE79]/65 sm:w-14" />
          <span className="text-[11px] text-[#E9BE79]">❖</span>
          <span className="h-px w-12 bg-[#E9BE79]/65 sm:w-14" />
        </div>

        <p className="relative z-10 font-sans text-[10px] tracking-[0.24em] text-[#E9BE79] uppercase">
          {thankYou.credit}
        </p>
      </div>
    </footer>
  );
}
