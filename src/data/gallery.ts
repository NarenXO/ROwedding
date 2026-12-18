export interface GalleryItem {
  id: string;
  src?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  fallbackLabel: string;
}

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: '01',
    alt: 'Rahul and Oviya — Engagement portrait 01',
    width: 900,
    height: 1200,
    fallbackLabel: 'Moment 01',
  },
  {
    id: '02',
    alt: 'Rahul and Oviya — Editorial portrait 02',
    width: 1000,
    height: 1250,
    fallbackLabel: 'Moment 02',
  },
  {
    id: '03',
    alt: 'Rahul and Oviya — Celebration detail 03',
    width: 1200,
    height: 900,
    fallbackLabel: 'Moment 03',
  },
  {
    id: '04',
    alt: 'Rahul and Oviya — Candid portrait 04',
    width: 900,
    height: 1350,
    fallbackLabel: 'Moment 04',
  },
  {
    id: '05',
    alt: 'Rahul and Oviya — Quiet evening 05',
    width: 1080,
    height: 1080,
    fallbackLabel: 'Moment 05',
  },
  {
    id: '06',
    alt: 'Rahul and Oviya — Heritage frame 06',
    width: 900,
    height: 1200,
    fallbackLabel: 'Moment 06',
  },
  {
    id: '07',
    alt: 'Rahul and Oviya — Architectural light 07',
    width: 1200,
    height: 960,
    fallbackLabel: 'Moment 07',
  },
  {
    id: '08',
    alt: 'Rahul and Oviya — Classic portrait 08',
    width: 960,
    height: 1200,
    fallbackLabel: 'Moment 08',
  },
  {
    id: '09',
    alt: 'Rahul and Oviya — Together forever 09',
    width: 900,
    height: 1200,
    fallbackLabel: 'Moment 09',
  },
];
