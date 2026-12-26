import { forwardRef } from 'react';

export interface RoyalGoldSealProps {
  /** Ref for the warm radiant aura behind the floating gold initials */
  glowRef?: React.RefObject<HTMLDivElement | null>;
  /** Ref for the bright one-shot shine sweep triggered on tap */
  burstShineRef?: React.RefObject<HTMLSpanElement | null>;
}

/**
 * Floating shiny metallic Royal Gold cursive initials ("R & O") with NO circle.
 * Placed directly over the embossed kolam medallion so guests tap right on the
 * glowing gold foil monogram to open the envelope.
 */
export const RoyalGoldSeal = forwardRef<HTMLDivElement, RoyalGoldSealProps>(
  function RoyalGoldSeal({ glowRef, burstShineRef }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="royal-initials-root pointer-events-none absolute top-1/2 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center will-change-transform"
      >
        {/* Soft radiant gold aura (no hard circle edge) */}
        <div
          ref={glowRef}
          className="royal-initials-aura pointer-events-none absolute inset-[-48%_-34%] rounded-full opacity-45 will-change-[transform,opacity]"
        />

        {/* Stacked hot-stamped gold foil cursive monogram */}
        <div className="royal-initials-stack relative flex items-center justify-center font-script leading-none select-none">
          {/* Dimensional bronze drop-shadow base */}
          <span className="royal-initials-shadow flex items-center justify-center">
            <span className="royal-initials-r">R</span>
            <span className="royal-initials-amp">&amp;</span>
            <span className="royal-initials-o">O</span>
          </span>

          {/* Rich metallic royal gold foil fill */}
          <span className="royal-initials-gold absolute inset-0 flex items-center justify-center">
            <span className="royal-initials-r">R</span>
            <span className="royal-initials-amp">&amp;</span>
            <span className="royal-initials-o">O</span>
          </span>

          {/* Ambient moving glossy glint across the gold strokes */}
          <span className="royal-initials-sheen absolute inset-0 flex items-center justify-center">
            <span className="royal-initials-r">R</span>
            <span className="royal-initials-amp">&amp;</span>
            <span className="royal-initials-o">O</span>
          </span>

          {/* Bright one-shot shine sweep triggered right on tap */}
          <span
            ref={burstShineRef}
            className="royal-initials-burst absolute inset-0 flex items-center justify-center opacity-0 will-change-[background-position,opacity]"
          >
            <span className="royal-initials-r">R</span>
            <span className="royal-initials-amp">&amp;</span>
            <span className="royal-initials-o">O</span>
          </span>
        </div>
      </div>
    );
  },
);
