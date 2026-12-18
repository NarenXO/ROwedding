import { Fragment } from 'react';
import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryImage,
} from '@/components';
import { SITE_CONTENT } from '@/data/content';
import { STORY_PHOTOS, STORY_QUOTE } from '@/data/story';

export default function CoupleStorySection() {
  const { couple } = SITE_CONTENT;

  return (
    <CinematicSectionFlow
      id="couple-story"
      ariaLabel="Couple Story"
      parallaxOffset={16}
      className="relative w-full px-6 py-20 sm:px-10 sm:py-28 md:py-36"
    >
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
        {/* Heart Ornament */}
        <CinematicReveal>
          <span
            aria-hidden="true"
            className="block text-base font-light text-accent-primary sm:text-lg"
          >
            {couple.heartSymbol}
          </span>
        </CinematicReveal>

        {/* Couple Names */}
        <CinematicReveal delay={0.08} className="mt-8 flex flex-col items-center sm:mt-10">
          <h2 className="flex flex-col items-center font-display font-normal text-text-primary">
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              {couple.groomFull}
            </span>
            <span className="my-2.5 text-sm italic tracking-[0.18em] text-text-muted sm:my-3 sm:text-base">
              {couple.connector}
            </span>
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              {couple.brideFull}
            </span>
          </h2>
        </CinematicReveal>

        {/* Editorial Quote */}
        <CinematicReveal delay={0.14} className="mt-10 max-w-[30rem] sm:mt-12">
          <blockquote className="font-display text-lg leading-[1.8] font-normal italic tracking-[0.03em] text-text-secondary sm:text-xl sm:leading-[1.85]">
            &ldquo;
            {STORY_QUOTE.lines.map((line, index) => (
              <Fragment key={line}>
                {line}
                {index < STORY_QUOTE.lines.length - 1 && (
                  <>
                    <br className="hidden sm:inline" />{' '}
                  </>
                )}
              </Fragment>
            ))}
            &rdquo;
          </blockquote>
        </CinematicReveal>

        {/* Subtle Divider */}
        <CinematicReveal delay={0.16} className="my-12 w-full sm:my-16">
          <HairlineDivider variant="medium" />
        </CinematicReveal>

        {/* Three Portrait Frames — Mobile: 1 col | Tablet: 2 + 1 | Desktop: 3 in a row */}
        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-9">
          {STORY_PHOTOS.map((photo, index) => (
            <CinematicReveal
              key={photo.id}
              delay={0.08 * index}
              className={
                index === 2
                  ? 'w-full sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.875rem)] lg:col-span-1 lg:w-full'
                  : 'w-full'
              }
            >
              <LuxuryImage
                src={photo.src}
                srcSet={photo.srcSet}
                webpSrcSet={photo.webpSrcSet}
                avifSrcSet={photo.avifSrcSet}
                sizes={photo.sizes}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                caption={photo.caption}
                priority={photo.priority}
                className={photo.className}
                fallbackLabel={photo.fallbackLabel}
              />
            </CinematicReveal>
          ))}
        </div>
      </div>
    </CinematicSectionFlow>
  );
}
