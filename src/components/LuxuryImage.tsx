import { useEffect, useState } from 'react';
import { useAnimationContext } from '@/providers';

export interface LuxuryImageProps {
  src?: string;
  srcSet?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
  aspectRatio?: string;
}

/**
 * Reusable luxury portrait frame with WebP/AVIF <picture> support,
 * lazy loading, async decoding, 600ms blur-to-sharp fade on load,
 * and graceful placeholder fallback.
 */
export function LuxuryImage({
  src,
  srcSet,
  webpSrcSet,
  avifSrcSet,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  width,
  height,
  alt,
  caption,
  priority = false,
  className = '',
  fallbackLabel,
  aspectRatio,
}: LuxuryImageProps) {
  const { prefersReducedMotion } = useAnimationContext();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src) && !hasError;
  const resolvedAspectRatio =
    aspectRatio ?? (width && height ? `${width} / ${height}` : '3 / 4');

  const imageElement = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:scale-[1.02] motion-reduce:transition-none"
      style={{
        opacity: isLoaded ? 1 : 0,
        filter: isLoaded || prefersReducedMotion ? 'blur(0px)' : 'blur(6px)',
        transition: prefersReducedMotion
          ? 'none'
          : 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), filter 600ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    />
  );

  return (
    <figure className={`group w-full ${className}`}>
      <div
        style={{ aspectRatio: resolvedAspectRatio }}
        className="relative w-full overflow-hidden rounded-xl border border-accent-primary/25 bg-bg-elevated p-2.5 shadow-[var(--shadow-medium)] sm:p-3"
      >
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-accent-primary/15 bg-bg-surface/60 shadow-[var(--shadow-inner)]">
          {showImage ? (
            avifSrcSet || webpSrcSet ? (
              <picture className="h-full w-full">
                {avifSrcSet && <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />}
                {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
                {imageElement}
              </picture>
            ) : (
              imageElement
            )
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
