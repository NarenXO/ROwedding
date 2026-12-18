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
        className={`flex items-center justify-center gap-3 ${className}`}
      >
        <span className="h-px w-8 bg-accent-primary/25 sm:w-12" />
        <span className="text-[10px] font-light text-accent-primary/60">◇</span>
        <span className="h-px w-8 bg-accent-primary/25 sm:w-12" />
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
