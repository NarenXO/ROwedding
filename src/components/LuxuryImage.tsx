import { useEffect, useState } from 'react';
import { useAnimationContext } from '@/providers';

export interface LuxuryImageProps {
  src?: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
  aspectRatio?: string;
}

/**
 * Reusable luxury portrait frame with lazy loading, async decoding,
 * 600ms blur-to-sharp fade on load, and graceful placeholder fallback.
 */
export function LuxuryImage({
  src,
  alt,
  caption,
  priority = false,
  className = '',
  fallbackLabel,
  aspectRatio = '3 / 4',
}: LuxuryImageProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src) && !hasError;

  return (
    <figure className={`w-full ${className}`}>
      <div
        style={{ aspectRatio }}
        className="relative w-full overflow-hidden rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-medium)] sm:p-3"
      >
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-accent-primary/15 bg-bg-surface/60 shadow-[var(--shadow-inner)]">
          {showImage ? (
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className="h-full w-full object-cover"
              style={{
                opacity: isLoaded ? 1 : 0,
                filter: isLoaded || prefersReducedMotion ? 'blur(0px)' : 'blur(6px)',
                transition: prefersReducedMotion
                  ? 'none'
                  : 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), filter 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          ) : (
            <span className="px-4 text-center font-sans text-[11px] font-light tracking-[0.26em] text-text-muted uppercase">
              {fallbackLabel ?? alt}
            </span>
          )}
        </div>
      </div>

      {caption && (
        <figcaption className="mt-4 text-center font-display text-sm italic tracking-[0.04em] text-text-secondary">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
