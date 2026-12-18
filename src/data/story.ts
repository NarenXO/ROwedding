import type { LuxuryImageProps } from '@/components';

export interface StoryPhoto extends LuxuryImageProps {
  id: string;
}

export const STORY_QUOTE = {
  // TODO: final wording
  lines: [
    'Every beautiful journey begins with a single moment.',
    'We invite you to celebrate ours.',
  ] as const,
};

export const STORY_PHOTOS: readonly StoryPhoto[] = [
  {
    id: '01',
    // TODO: add '/images/prewedding/story-01.webp' when photo is ready
    alt: 'Rahul and Oviya — Portrait 01',
    width: 900,
    height: 1200,
    fallbackLabel: 'Photo Placeholder 01',
    priority: false,
  },
  {
    id: '02',
    // TODO: add '/images/prewedding/story-02.webp' when photo is ready
    alt: 'Rahul and Oviya — Portrait 02',
    width: 900,
    height: 1200,
    fallbackLabel: 'Photo Placeholder 02',
    priority: false,
  },
  {
    id: '03',
    // TODO: add '/images/prewedding/story-03.webp' when photo is ready
    alt: 'Rahul and Oviya — Portrait 03',
    width: 900,
    height: 1200,
    fallbackLabel: 'Photo Placeholder 03',
    priority: false,
  },
];
