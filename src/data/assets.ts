export interface AssetSlot {
  src?: string;
  alt: string;
  label: string;
}

export interface PlaceAssetSlot extends AssetSlot {
  id: string;
  category: string;
  title: string;
  subtitle: string;
}

/**
 * Swappable illustration & photography slots.
 * Drop real art/photos into public/images/ and set `src` here.
 */
export const INVITATION_ASSETS: {
  templeArchFrame: AssetSlot;
  leafGarland: AssetSlot;
  mandapam: AssetSlot;
  couplePhoto: AssetSlot;
  rangoli: AssetSlot;
  receptionCurtains: AssetSlot;
  places: readonly PlaceAssetSlot[];
} = {
  templeArchFrame: {
    src: '/images/illustrations/arch.webp',
    alt: 'Carved wooden temple arch frame',
    label: 'Temple Arch Frame',
  },

  leafGarland: {
    src: '/images/illustrations/arch.webp',
    alt: 'Fresh mango leaf and floral garland',
    label: 'Leaf Garland',
  },

  mandapam: {
    src: '/images/illustrations/mandapam.webp',
    alt: 'Traditional South Indian wedding mandapam illustration',
    label: 'Mandapam Illustration',
  },

  couplePhoto: {
    alt: 'Rahul R and Oviya S',
    label: 'Couple Portrait',
  },

  rangoli: {
    src: '/images/illustrations/rangoli.webp',
    alt: 'Traditional rangoli floor illustration',
    label: 'Rangoli Illustration',
  },

  receptionCurtains: {
    src: '/images/illustrations/reception.webp',
    alt: 'Maroon theatre curtains, hanging lanterns, and marigold garlands',
    label: 'Curtain & Lantern Backdrop',
  },

  places: [
    {
      id: 'place-01',
      category: 'Heritage',
      title: 'Kapaleeshwarar Temple',
      subtitle: 'Mylapore, Chennai',
      alt: 'Kapaleeshwarar Temple in Mylapore, Chennai',
      label: 'Place Photo 01',
    },
    {
      id: 'place-02',
      category: 'Coastline',
      title: 'Marina & Besant Nagar',
      subtitle: 'Morning Breeze & Filter Coffee',
      alt: 'Chennai coastline at sunrise',
      label: 'Place Photo 02',
    },
    {
      id: 'place-03',
      category: 'Culture',
      title: 'DakshinaChitra',
      subtitle: 'East Coast Road',
      alt: 'South Indian heritage architecture',
      label: 'Place Photo 03',
    },
  ],
};
