import { motion } from 'framer-motion';
import { useAnimationContext } from '@/providers';

export type OrnamentCorner = 'tl' | 'tr' | 'bl' | 'br';
export type SectionTheme = 'lotus' | 'vines' | 'pillars' | 'compass' | 'border' | 'wreath';

const CORNER_ROTATION: Record<OrnamentCorner, string> = {
  tl: 'top-3 left-3 sm:top-5 sm:left-5 rotate-0',
  tr: 'top-3 right-3 sm:top-5 sm:right-5 rotate-90',
  br: 'bottom-3 right-3 sm:bottom-5 sm:right-5 rotate-180',
  bl: 'bottom-3 left-3 sm:bottom-5 sm:left-5 -rotate-90',
};

export function CornerOrnament({
  corner,
  tone = 'gold',
}: {
  corner: OrnamentCorner;
  tone?: 'gold' | 'light';
}) {
  const stroke = tone === 'light' ? '#E4C78D' : '#9A7137';

  return (
    <svg
      aria-hidden="true"
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none absolute z-10 opacity-35 ${CORNER_ROTATION[corner]}`}
    >
      <path d="M2 22V6C2 3.79 3.79 2 6 2H22" stroke={stroke} strokeWidth="1" />
      <path d="M6 16V7C6 6.45 6.45 6 7 6H16" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.7" />
      <path
        d="M6 6C9.5 6 11.5 8 11.5 11.5C8 11.5 6 9.5 6 6Z"
        stroke={stroke}
        strokeWidth="0.85"
      />
      <circle cx="2" cy="24" r="1" fill={stroke} />
      <circle cx="24" cy="2" r="1" fill={stroke} />
    </svg>
  );
}

export function SectionCorners({ tone = 'gold' }: { tone?: 'gold' | 'light' }) {
  return (
    <>
      <CornerOrnament corner="tl" tone={tone} />
      <CornerOrnament corner="tr" tone={tone} />
      <CornerOrnament corner="bl" tone={tone} />
      <CornerOrnament corner="br" tone={tone} />
    </>
  );
}

export function SectionEmbellishment({
  theme,
  tone = 'gold',
}: {
  theme: SectionTheme;
  tone?: 'gold' | 'light';
}) {
  const { prefersReducedMotion } = useAnimationContext();
  const stroke = tone === 'light' ? '#E8CF99' : '#8A6128';

  const wrapperClass =
    'pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.055]';

  const motionProps = prefersReducedMotion
    ? {}
    : {
        animate: { opacity: [0.045, 0.068, 0.045] },
        transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' as const },
      };

  if (theme === 'lotus') {
    return (
      <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
        <svg width="460" height="460" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="102" stroke={stroke} strokeWidth="0.7" strokeDasharray="3 4" />
          <circle cx="120" cy="120" r="76" stroke={stroke} strokeWidth="0.7" />
          <path d="M120 44C136 74 136 102 120 120C104 102 104 74 120 44Z" stroke={stroke} strokeWidth="0.85" />
          <path d="M120 196C136 166 136 138 120 120C104 138 104 166 120 196Z" stroke={stroke} strokeWidth="0.85" />
          <path d="M44 120C74 104 102 104 120 120C102 136 74 136 44 120Z" stroke={stroke} strokeWidth="0.85" />
          <path d="M196 120C166 104 138 104 120 120C138 136 166 136 196 120Z" stroke={stroke} strokeWidth="0.85" />
          <path d="M66 66C94 74 112 94 120 120C94 112 74 94 66 66Z" stroke={stroke} strokeWidth="0.75" />
          <path d="M174 66C146 74 128 94 120 120C146 112 166 94 174 66Z" stroke={stroke} strokeWidth="0.75" />
          <path d="M66 174C94 166 112 146 120 120C94 128 74 146 66 174Z" stroke={stroke} strokeWidth="0.75" />
          <path d="M174 174C146 166 128 146 120 120C146 128 166 146 174 174Z" stroke={stroke} strokeWidth="0.75" />
        </svg>
      </motion.div>
    );
  }

  if (theme === 'vines') {
    return (
      <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
        <svg width="560" height="420" viewBox="0 0 320 240" fill="none">
          <path
            d="M24 210C54 150 96 118 160 118C224 118 266 150 296 210"
            stroke={stroke}
            strokeWidth="0.85"
          />
          <path
            d="M44 36C74 88 112 114 160 114C208 114 246 88 276 36"
            stroke={stroke}
            strokeWidth="0.7"
            strokeDasharray="2 4"
          />
          <circle cx="160" cy="116" r="22" stroke={stroke} strokeWidth="0.8" />
          <circle cx="90" cy="134" r="10" stroke={stroke} strokeWidth="0.75" />
          <circle cx="230" cy="134" r="10" stroke={stroke} strokeWidth="0.75" />
        </svg>
      </motion.div>
    );
  }

  if (theme === 'pillars') {
    return (
      <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
        <svg width="560" height="560" viewBox="0 0 300 300" fill="none">
          <rect x="26" y="24" width="20" height="252" stroke={stroke} strokeWidth="0.8" />
          <rect x="254" y="24" width="20" height="252" stroke={stroke} strokeWidth="0.8" />
          <path d="M46 82C46 38 254 38 254 82" stroke={stroke} strokeWidth="0.9" />
          <path d="M62 92C62 56 238 56 238 92" stroke={stroke} strokeWidth="0.65" strokeDasharray="3 4" />
        </svg>
      </motion.div>
    );
  }

  if (theme === 'compass') {
    return (
      <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
        <svg width="460" height="460" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="96" stroke={stroke} strokeWidth="0.75" strokeDasharray="3 4" />
          <circle cx="120" cy="120" r="64" stroke={stroke} strokeWidth="0.75" />
          <path d="M120 14L130 110L226 120L130 130L120 226L110 130L14 120L110 110Z" stroke={stroke} strokeWidth="0.85" />
          <circle cx="120" cy="120" r="8" stroke={stroke} strokeWidth="0.85" />
        </svg>
      </motion.div>
    );
  }

  if (theme === 'border') {
    return (
      <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
        <svg width="520" height="360" viewBox="0 0 300 210" fill="none">
          <rect x="18" y="18" width="264" height="174" stroke={stroke} strokeWidth="0.8" />
          <rect x="28" y="28" width="244" height="154" stroke={stroke} strokeWidth="0.65" strokeDasharray="3 4" />
          <path d="M150 18L162 30L150 42L138 30Z" stroke={stroke} strokeWidth="0.8" />
          <path d="M150 168L162 180L150 192L138 180Z" stroke={stroke} strokeWidth="0.8" />
        </svg>
      </motion.div>
    );
  }

  return (
    <motion.div aria-hidden="true" className={wrapperClass} {...motionProps}>
      <svg width="380" height="380" viewBox="0 0 240 240" fill="none">
        <circle cx="120" cy="120" r="88" stroke={stroke} strokeWidth="0.8" />
        <circle cx="120" cy="120" r="72" stroke={stroke} strokeWidth="0.65" strokeDasharray="2 4" />
        <path d="M74 62C94 46 146 46 166 62" stroke={stroke} strokeWidth="0.9" />
        <path d="M74 178C94 194 146 194 166 178" stroke={stroke} strokeWidth="0.9" />
      </svg>
    </motion.div>
  );
}
