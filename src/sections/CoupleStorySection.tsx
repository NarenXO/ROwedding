import {
  CinematicReveal,
  CinematicSectionFlow,
  HairlineDivider,
  LuxuryImage,
} from '@/components';
import type { LuxuryImageProps } from '@/components';

interface StoryPhoto extends LuxuryImageProps {
  id: string;
}

const STORY_PHOTOS: readonly StoryPhoto[] = [
  {
    id: '01',
    alt: 'Rahul and Oviya — Portrait 01',
    fallbackLabel: 'Photo Placeholder 01',
    priority: false,
  },
  {
    id: '02',
    alt: 'Rahul and Oviya — Portrait 02',
    fallbackLabel: 'Photo Placeholder 02',
    priority: false,
  },
  {
    id: '03',
    alt: 'Rahul and Oviya — Portrait 03',
    fallbackLabel: 'Photo Placeholder 03',
    priority: false,
  },
];

export default function CoupleStorySection() {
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
            ♡
          </span>
        </CinematicReveal>

        {/* Couple Names */}
        <CinematicReveal delay={0.08} className="mt-8 flex flex-col items-center sm:mt-10">
          <h2 className="flex flex-col items-center font-display font-normal text-text-primary">
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              Rahul R
            </span>
            <span className="my-2.5 text-sm italic tracking-[0.18em] text-text-muted sm:my-3 sm:text-base">
              and
            </span>
            <span className="text-[clamp(2.125rem,6.5vw,3.125rem)] leading-[1.15] tracking-[0.06em]">
              Oviya S
            </span>
          </h2>
        </CinematicReveal>

        {/* Editorial Quote */}
        <CinematicReveal delay={0.14} className="mt-10 max-w-[30rem] sm:mt-12">
          <blockquote className="font-display text-lg leading-[1.8] font-normal italic tracking-[0.03em] text-text-secondary sm:text-xl sm:leading-[1.85]">
            &ldquo;Every beautiful journey begins with a single moment.
            <br className="hidden sm:inline" /> We invite you to celebrate ours.&rdquo;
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
