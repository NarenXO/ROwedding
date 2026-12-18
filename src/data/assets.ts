export interface AssetSlot {
  src: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  alt: string;
  label: string;
}

export interface MomentAssetSlot extends AssetSlot {
  id: string;
  category: string;
  title: string;
  subtitle: string;
}

export const INVITATION_ASSETS = {
  templeArchFrame: {
    src: '/images/illustrations/arch.webp',
    webpSrcSet: '/images/illustrations/arch-640w.webp 640w, /images/illustrations/arch.webp 1200w',
    avifSrcSet: '/images/illustrations/arch-640w.avif 640w, /images/illustrations/arch.avif 1200w',
    alt: 'Carved wooden temple arch frame with mango-leaf garland',
    label: 'Temple Arch Frame',
  },

  mandapam: {
    src: '/images/illustrations/mandapam.webp',
    webpSrcSet:
      '/images/illustrations/mandapam-640w.webp 640w, /images/illustrations/mandapam.webp 1200w',
    avifSrcSet:
      '/images/illustrations/mandapam-640w.avif 640w, /images/illustrations/mandapam.avif 1200w',
    alt: 'Traditional South Indian wedding mandapam illustration',
    label: 'Mandapam Illustration',
  },

  coupleFull: {
    src: '/images/couple/couple-full.webp',
    webpSrcSet: '/images/couple/couple-full-640w.webp 640w, /images/couple/couple-full.webp 1200w',
    avifSrcSet: '/images/couple/couple-full-640w.avif 640w, /images/couple/couple-full.avif 1200w',
    alt: 'Rahul R and Oviya S standing together on the steps',
    label: 'Couple Portrait',
  },

  coupleClose: {
    src: '/images/couple/couple-close.webp',
    webpSrcSet:
      '/images/couple/couple-close-640w.webp 640w, /images/couple/couple-close.webp 1200w',
    avifSrcSet:
      '/images/couple/couple-close-640w.avif 640w, /images/couple/couple-close.avif 1200w',
    alt: 'Close portrait of Rahul R and Oviya S',
    label: 'Close Portrait',
  },

  coupleStairs: {
    src: '/images/couple/couple-stairs.webp',
    webpSrcSet:
      '/images/couple/couple-stairs-640w.webp 640w, /images/couple/couple-stairs.webp 1200w',
    avifSrcSet:
      '/images/couple/couple-stairs-640w.avif 640w, /images/couple/couple-stairs.avif 1200w',
    alt: 'Stone steps framed by palm leaves and sky',
    label: 'Stairs & Palm',
  },

  coupleDoor: {
    src: '/images/couple/couple-door.webp',
    webpSrcSet: '/images/couple/couple-door-640w.webp 640w, /images/couple/couple-door.webp 1200w',
    avifSrcSet: '/images/couple/couple-door-640w.avif 640w, /images/couple/couple-door.avif 1200w',
    alt: 'Textured heritage wooden door detail',
    label: 'Heritage Door',
  },

  rangoli: {
    src: '/images/illustrations/rangoli.webp',
    webpSrcSet:
      '/images/illustrations/rangoli-640w.webp 640w, /images/illustrations/rangoli.webp 1200w',
    avifSrcSet:
      '/images/illustrations/rangoli-640w.avif 640w, /images/illustrations/rangoli.avif 1200w',
    alt: 'Traditional kolam rangoli on stone floor',
    label: 'Rangoli Illustration',
  },

  receptionCurtains: {
    src: '/images/illustrations/reception.webp',
    webpSrcSet:
      '/images/illustrations/reception-640w.webp 640w, /images/illustrations/reception.webp 1200w',
    avifSrcSet:
      '/images/illustrations/reception-640w.avif 640w, /images/illustrations/reception.avif 1200w',
    alt: 'Maroon theatre curtains, hanging brass lanterns, and marigold garlands',
    label: 'Curtain & Lantern Backdrop',
  },

  moments: [
    {
      id: 'moment-01',
      src: '/images/couple/couple-full.webp',
      webpSrcSet:
        '/images/couple/couple-full-640w.webp 640w, /images/couple/couple-full.webp 1200w',
      avifSrcSet:
        '/images/couple/couple-full-640w.avif 640w, /images/couple/couple-full.avif 1200w',
      category: 'Together',
      title: 'Rahul & Oviya',
      subtitle: 'A quiet moment on the steps',
      alt: 'Rahul R and Oviya S standing together on the steps',
      label: 'Moment 01',
    },
    {
      id: 'moment-02',
      src: '/images/couple/couple-close.webp',
      webpSrcSet:
        '/images/couple/couple-close-640w.webp 640w, /images/couple/couple-close.webp 1200w',
      avifSrcSet:
        '/images/couple/couple-close-640w.avif 640w, /images/couple/couple-close.avif 1200w',
      category: 'Portrait',
      title: 'Warmth & Smiles',
      subtitle: 'Before the celebrations begin',
      alt: 'Close portrait of Rahul R and Oviya S',
      label: 'Moment 02',
    },
    {
      id: 'moment-03',
      src: '/images/couple/couple-stairs.webp',
      webpSrcSet:
        '/images/couple/couple-stairs-640w.webp 640w, /images/couple/couple-stairs.webp 1200w',
      avifSrcSet:
        '/images/couple/couple-stairs-640w.avif 640w, /images/couple/couple-stairs.avif 1200w',
      category: 'Setting',
      title: 'Under the Palms',
      subtitle: 'Golden afternoon light',
      alt: 'Stone steps framed by palm leaves and sky',
      label: 'Moment 03',
    },
    {
      id: 'moment-04',
      src: '/images/couple/couple-door.webp',
      webpSrcSet:
        '/images/couple/couple-door-640w.webp 640w, /images/couple/couple-door.webp 1200w',
      avifSrcSet:
        '/images/couple/couple-door-640w.avif 640w, /images/couple/couple-door.avif 1200w',
      category: 'Detail',
      title: 'Heritage Doorway',
      subtitle: 'Timeless textures',
      alt: 'Textured heritage wooden door detail',
      label: 'Moment 04',
    },
  ] satisfies readonly MomentAssetSlot[],
} as const;
