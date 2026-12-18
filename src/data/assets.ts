export interface ArtAsset {
  src: string;
  webp: string;
  avif: string;
  alt: string;
}

const art = (name: string, alt: string): ArtAsset => ({
  src: `/images/art/${name}.png`,
  webp: `/images/art/${name}.webp`,
  avif: `/images/art/${name}.avif`,
  alt,
});

export const GOUACHE_ART = {
  coupleWindow: art(
    'couple-window',
    'South Indian bride and groom seated in an arched sandstone temple window',
  ),
  gopuram: art('gopuram', 'Tiered South Indian temple gopuram facade'),
  mandapam: art('mandapam', 'Pillared South Indian wedding mandapam with banana trees'),
  palms: art('palms', 'South Indian coconut and areca palm cluster'),
  leaves: art('leaves', 'Banana leaf and hanging jasmine flower strands'),
  lampKolam: art('lamp-kolam', 'Brass kuthuvilakku oil lamp standing over a kolam strip'),
  arches: art('arches', 'Sandstone arched window with brick-red interior'),
  groomOutfit: art('groom-outfit', 'South Indian groom cream silk veshti and gold angavastram'),
  brideOutfit: art('bride-outfit', 'South Indian bride terracotta and antique gold kanjivaram saree'),
  flourish1: art('flourish-1', 'Decorative antique gold vine flourish'),
  flourish2: art('flourish-2', 'Decorative antique gold wave flourish'),
  monogram: art('monogram-ro', 'Cream script monogram R & O'),
} as const;

export const COUPLE_CROPS = [
  {
    id: 'couple-full',
    src: '/images/couple/couple-full.webp',
    webpSrcSet: '/images/couple/couple-full-640w.webp 640w, /images/couple/couple-full.webp 1200w',
    avifSrcSet: '/images/couple/couple-full-640w.avif 640w, /images/couple/couple-full.avif 1200w',
    alt: 'Rahul R and Oviya S standing together on the steps',
    width: 900,
    height: 1600,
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
  },
  {
    id: 'couple-door',
    src: '/images/couple/couple-door.webp',
    webpSrcSet: '/images/couple/couple-door-640w.webp 640w, /images/couple/couple-door.webp 1200w',
    avifSrcSet: '/images/couple/couple-door-640w.avif 640w, /images/couple/couple-door.avif 1200w',
    alt: 'Textured heritage wooden door detail',
    width: 900,
    height: 1350,
  },
] as const;
