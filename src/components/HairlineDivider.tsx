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
        <span className="h-px w-10 bg-accent-primary/35 sm:w-16" />
        <svg
          width="24"
          height="14"
          viewBox="0 0 24 14"
          fill="none"
          className="shrink-0 text-accent-primary/75"
        >
          <path d="M2 7L5 4L8 7L5 10Z" stroke="currentColor" strokeWidth="0.9" />
          <path d="M12 1.5C13.8 4 13.8 6.5 12 8.5C10.2 6.5 10.2 4 12 1.5Z" stroke="currentColor" strokeWidth="0.9" />
          <path d="M12 12.5C13.5 10.5 13.5 9 12 7.5C10.5 9 10.5 10.5 12 12.5Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M16 7L19 4L22 7L19 10Z" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <span className="h-px w-10 bg-accent-primary/35 sm:w-16" />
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
