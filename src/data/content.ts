export interface EventTimingItem {
  label?: string;
  time: string;
}

export interface EventDetails {
  id: string;
  title: string;
  date: string;
  time?: string;
  timings?: readonly EventTimingItem[];
  venueLines: readonly string[];
  hasDividerAfter?: boolean;
}

export interface VenueEventDetails {
  title: string;
  date: string;
  time?: string;
  timings?: readonly EventTimingItem[];
}

export interface VenueDetails {
  id: string;
  name: string;
  location: string;
  mapsUrl: string;
  embedUrl: string;
  events: readonly VenueEventDetails[];
}

export const SITE_CONTENT = {
  couple: {
    groomShort: 'Rahul',
    brideShort: 'Oviya',
    groomFull: 'Rahul R',
    brideFull: 'Oviya S',
    heartSymbol: '♡',
    connector: 'and',
  },

  opening: {
    ariaLabel: 'Opening Invitation',
    heading: 'With all our hearts',
    eyebrow: 'You are invited',
    dateRow: '18 · 02 · 2027',
    subtitle: 'Request the honour of your presence',
    ctaLabel: 'Open Invitation',
  },

  hero: {
    quoteLines: [
      'Two souls, one sacred journey,',
      'blessed by tradition,',
      'held together in love.',
    ] as const,
    scriptWord: 'Weds',
  },

  openCard: {
    scriptWord: 'Open',
    tapHint: 'Tap to reveal',
    heading: 'With Grateful Hearts',
    eyebrow: 'A moment made complete by you',
  },

  families: {
    eyebrow: 'WITH THE BLESSINGS OF',
    heading: 'Our Families',
    groomLabel: 'Son of',
    brideLabel: 'Daughter of',
    groom: {
      role: 'Son of',
      parents: 'Mr. Ramesh & Mrs. Preetha Ramesh',
      place: 'Coimbatore',
    },
    bride: {
      role: 'Daughter of',
      parents: 'Mr. Sivakumar & Mrs. Chitra Sivakumar',
      place: 'Chennai',
    },
    connector: 'And',
  },

  weddingSection: {
    eyebrow: 'The Wedding',
    cityLine: 'Chennai, India',
    dateBadgeDay: '18',
    dateBadgeMonth: 'FEB',
    events: [
      {
        id: 'engagement',
        time: '17 February · 4:00 PM onwards',
        title: 'Engagement',
        icon: '❖',
      },
      {
        id: 'marriage',
        time: '18 February · 9:00 AM to 10:00 AM',
        title: 'Marriage',
        icon: '♡',
      },
      {
        id: 'reception',
        time: '21 February · 6:30 PM onwards',
        title: 'Reception',
        icon: '✦',
      },
    ] as const,
  },

  reception: {
    eyebrow: 'The Reception',
    title: 'Evening Celebration',
    dateBadge: '21 / FEB',
    timeOnwards: '6:30 PM onwards',
    venueLabel: 'VENUE',
    venueName: 'Sri Rama Kalyana Mandapam',
    venueAddress: 'Sai Baba Colony, Coimbatore',
    ctaLabel: 'Get Directions',
  },

  contacts: {
    eyebrow: 'HERE FOR YOU',
    heading: 'Family Contacts',
    groups: [
      {
        id: 'groom-side',
        label: "GROOM'S SIDE",
        people: [
          { name: 'Ramesh', phone: '9442735010' },
          { name: 'Preetha Ramesh', phone: '9442735020' },
        ],
      },
      {
        id: 'bride-side',
        label: "BRIDE'S SIDE",
        people: [
          { name: 'Chitra Sivakumar', phone: '9789977595' },
          { name: 'Naren S', phone: '6382463115' },
        ],
      },
    ] as const,
  },

  thankYou: {
    title: 'Thank You',
    line: 'We cannot wait to celebrate with you.',
    signOff: 'With love, Rahul & Oviya',
    credit: 'Crafted with warmth for our family & friends',
  },

  invitation: {
    heading: 'Wedding Invitation',
    // TODO: final wording
    familiesLine: 'Together with our families,',
    // TODO: final wording
    traditionalLines: [
      'we warmly invite you',
      'to celebrate our wedding',
      'and share in our joy.',
    ],
    eventsHeading: 'Wedding Events',
    events: [
      {
        id: 'engagement',
        title: 'Engagement',
        date: '17 February 2027',
        time: '4:00 PM onwards',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'marriage',
        title: 'Marriage',
        date: '18 February 2027',
        time: '9:00 AM to 10:00 AM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February 2027',
        time: '6:30 PM onwards',
        venueLines: ['Sri Rama Kalyana Mandapam', 'Sai Baba Colony', 'Coimbatore'],
      },
    ] satisfies readonly EventDetails[],
  },

  countdown: {
    heading: 'The Celebration Begins In',
    targetIso: '2027-02-18T09:00:00+05:30',
    timerAriaLabel: 'Countdown to 18 February 2027, 9:00 AM IST',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'] as const,
    quoteLines: ['Every moment brings us', 'closer to forever.'] as const,
  },

  journey: {
    heading: 'Our Wedding Journey',
    subtitleLines: ['Three beautiful moments.', 'One unforgettable celebration.'] as const,
    events: [
      {
        id: 'engagement',
        title: 'Engagement / Reception',
        date: '17 February 2027',
        timings: [
          { label: 'Engagement', time: '4:00 PM onwards' },
          { label: 'Reception', time: '6:30 PM onwards' },
        ],
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'marriage',
        title: 'Marriage',
        date: '18 February 2027',
        time: '9:00 AM to 10:00 AM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February 2027',
        time: '6:30 PM onwards',
        venueLines: ['Sri Rama Kalyana Mandapam', 'Sai Baba Colony', 'Coimbatore'],
        hasDividerAfter: false,
      },
    ] satisfies readonly EventDetails[],
  },

  venue: {
    heading: 'Join Us',
    subtitle: 'We look forward to celebrating with you.',
    venueLabel: 'Venue',
    addressLines: ['Sam Mahal', 'Ambattur', 'Chennai'] as const,
    weddingLabel: 'Wedding',
    weddingDate: '18 February 2027',
    weddingTime: '9:00 AM to 10:00 AM',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sam+Mahal%2C+Ambattur%2C+Chennai',
    embedUrl: 'https://www.google.com/maps?q=Sam+Mahal+Ambattur+Chennai&output=embed',
    mapTitle: 'Google Map showing Sam Mahal, Ambattur, Chennai',
    calendarEvent: {
      text: 'Rahul R & Oviya S — Wedding',
      dates: '20270218T033000Z/20270218T043000Z',
      location: 'Sam Mahal, Ambattur, Chennai',
      details: 'Together with our families, we warmly invite you to celebrate our wedding.',
    },
    share: {
      title: 'Rahul R & Oviya S — Wedding Invitation',
      text: 'Join us in celebrating the wedding of Rahul R & Oviya S on 18 February 2027 at Sam Mahal, Ambattur, Chennai.',
      copiedFeedback: 'Invitation link copied to clipboard.',
      manualFeedback: 'Copy this page link from your browser address bar to share.',
    },
    actions: {
      directions: 'Get Directions',
      calendar: 'Add to Calendar',
      share: 'Share Invitation',
    },
    qrAriaLabel: 'QR code to open Sam Mahal, Ambattur, Chennai on Google Maps',
    qrTitle: 'Scan for Google Maps directions to Sam Mahal, Ambattur, Chennai',
    qrCaption: 'Scan for Directions',
    destinations: [
      {
        id: 'sam-mahal',
        name: 'Sam Mahal',
        location: 'Ambattur, Chennai',
        mapsUrl:
          'https://www.google.com/maps/dir/?api=1&destination=Sam+Mahal%2C+Ambattur%2C+Chennai',
        embedUrl: 'https://www.google.com/maps?q=Sam+Mahal%2C+Ambattur%2C+Chennai&output=embed',
        events: [
          {
            title: 'Engagement / Reception',
            date: '17 February 2027',
            timings: [
              { label: 'Engagement', time: '4:00 PM onwards' },
              { label: 'Reception', time: '6:30 PM onwards' },
            ],
          },
          { title: 'Wedding', date: '18 February 2027', time: '9:00 AM – 10:00 AM' },
        ],
      },
      {
        id: 'sri-rama-kalyana-mandapam',
        name: 'Sri Rama Kalyana Mandapam',
        location: 'Sai Baba Colony, Coimbatore',
        mapsUrl: 'https://maps.app.goo.gl/YaPLPSHsffMfQt947?g_st=iw',
        embedUrl:
          'https://www.google.com/maps?q=Royal+Palms+Rama+Kalyanamandapam+Kuppakonam+Pudur+Coimbatore+Tamil+Nadu+641043&output=embed',
        events: [{ title: 'Reception', date: '21 February 2027', time: '6:30 PM onwards' }],
      },
    ] satisfies readonly VenueDetails[],
  },

  seo: {
    title: 'Rahul R & Oviya S — Wedding Invitation',
    description:
      'Together with their families, Rahul R and Oviya S warmly invite you to celebrate their wedding on 18 February 2027 at Sam Mahal, Ambattur, Chennai.',
    canonicalUrl: 'https://rowedding.vercel.app',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Traditional South Indian temple arch and wedding invitation details',
    themeColor: '#38111B',
  },

  notFound: {
    eyebrow: '404',
    message: 'This page could not be found.',
    ctaLabel: 'Return Home',
  },
} as const;
