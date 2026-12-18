export interface GalleryItem {
  id: string;
  src: string;
  webpSrcSet: string;
  avifSrcSet: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fallbackLabel: string;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'couple-full',
    src: '/images/couple/couple-full.webp',
    webpSrcSet: '/images/couple/couple-full-640w.webp 640w, /images/couple/couple-full.webp 1200w',
    avifSrcSet: '/images/couple/couple-full-640w.avif 640w, /images/couple/couple-full.avif 1200w',
    alt: 'Rahul R and Oviya S standing together on the steps',
    width: 900,
    height: 1600,
    fallbackLabel: 'Moment 01',
  },
  {
    id: 'couple-close',
    src: '/images/couple/couple-close.webp',
    webpSrcSet:
      '/images/couple/couple-close-640w.webp 640w, /images/couple/couple-close.webp 1200w',
    avifSrcSet:
      '/images/couple/couple-close-640w.avif 640w, /images/couple/couple-close.avif 1200w',
    alt: 'Close portrait of Rahul R and Oviya S',
    width: 900,
    height: 1050,
    fallbackLabel: 'Moment 02',
  },
  {
    id: 'couple-stairs',
    src: '/images/couple/couple-stairs.webp',
    webpSrcSet:
      '/images/couple/couple-stairs-640w.webp 640w, /images/couple/couple-stairs.webp 1200w',
    avifSrcSet:
      '/images/couple/couple-stairs-640w.avif 640w, /images/couple/couple-stairs.avif 1200w',
    alt: 'Stone steps framed by palm leaves and sky',
    width: 1200,
    height: 900,
    fallbackLabel: 'Moment 03',
  },
  {
    id: 'couple-door',
    src: '/images/couple/couple-door.webp',
    webpSrcSet: '/images/couple/couple-door-640w.webp 640w, /images/couple/couple-door.webp 1200w',
    avifSrcSet: '/images/couple/couple-door-640w.avif 640w, /images/couple/couple-door.avif 1200w',
    alt: 'Textured heritage wooden door detail',
    width: 900,
    height: 1350,
    fallbackLabel: 'Moment 04',
  },
];
