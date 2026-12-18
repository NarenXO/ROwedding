export type GalleryCategory = 'all' | 'engagement' | 'prewedding' | 'wedding';

export interface GalleryCategoryOption {
  id: GalleryCategory;
  label: string;
}

export const GALLERY_CATEGORIES: readonly GalleryCategoryOption[] = [
  { id: 'all', label: 'All' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'prewedding', label: 'Pre-Wedding' },
  { id: 'wedding', label: 'Wedding' },
];

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  src?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fallbackLabel: string;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'eng-01',
    category: 'engagement',
    // TODO: add '/images/engagement/01.webp' when photo is ready
    alt: 'Rahul and Oviya — Engagement portrait 01',
    width: 900,
    height: 1200,
    fallbackLabel: 'Engagement 01',
  },
  {
    id: 'eng-02',
    category: 'engagement',
    // TODO: add '/images/engagement/02.webp' when photo is ready
    alt: 'Rahul and Oviya — Engagement ceremony 02',
    width: 1200,
    height: 900,
    fallbackLabel: 'Engagement 02',
  },
  {
    id: 'eng-03',
    category: 'engagement',
    // TODO: add '/images/engagement/03.webp' when photo is ready
    alt: 'Rahul and Oviya — Engagement rings 03',
    width: 960,
    height: 1200,
    fallbackLabel: 'Engagement 03',
  },
  {
    id: 'pre-01',
    category: 'prewedding',
    // TODO: add '/images/prewedding/01.webp' when photo is ready
    alt: 'Rahul and Oviya — Pre-wedding portrait 01',
    width: 900,
    height: 1350,
    fallbackLabel: 'Pre-Wedding 01',
  },
  {
    id: 'pre-02',
    category: 'prewedding',
    // TODO: add '/images/prewedding/02.webp' when photo is ready
    alt: 'Rahul and Oviya — Pre-wedding golden hour 02',
    width: 1080,
    height: 1080,
    fallbackLabel: 'Pre-Wedding 02',
  },
  {
    id: 'pre-03',
    category: 'prewedding',
    // TODO: add '/images/prewedding/03.webp' when photo is ready
    alt: 'Rahul and Oviya — Pre-wedding candid 03',
    width: 1200,
    height: 960,
    fallbackLabel: 'Pre-Wedding 03',
  },
  {
    id: 'wed-01',
    category: 'wedding',
    // TODO: add '/images/wedding/01.webp' when photo is ready
    alt: 'Rahul and Oviya — Wedding morning 01',
    width: 900,
    height: 1200,
    fallbackLabel: 'Wedding 01',
  },
  {
    id: 'wed-02',
    category: 'wedding',
    // TODO: add '/images/wedding/02.webp' when photo is ready
    alt: 'Rahul and Oviya — Wedding ceremony 02',
    width: 960,
    height: 1200,
    fallbackLabel: 'Wedding 02',
  },
  {
    id: 'wed-03',
    category: 'wedding',
    // TODO: add '/images/wedding/03.webp' when photo is ready
    alt: 'Rahul and Oviya — Wedding celebration 03',
    width: 900,
    height: 1200,
    fallbackLabel: 'Wedding 03',
  },
];
