export type HairlineDividerVariant = 'short' | 'medium' | 'wide' | 'ornament';

export interface HairlineDividerProps {
  variant?: HairlineDividerVariant;
  className?: string;
}

const WIDTH_CLASSES: Record<Exclude<HairlineDividerVariant, 'ornament'>, string> = {
  short: 'w-12 sm:w-16',
  medium: 'w-16 sm:w-24',
  wide: 'w-28 sm:w-36',
};

export function HairlineDivider({ variant = 'medium', className = '' }: HairlineDividerProps) {
  if (variant === 'ornament') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center ${className}`}
      >
        <img
          src="/images/art/flourish-1.webp"
          alt=""
          loading="lazy"
          className="h-5 w-auto object-contain opacity-85"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`mx-auto h-px bg-accent-primary/25 ${WIDTH_CLASSES[variant]} ${className}`}
    />
  );
}
