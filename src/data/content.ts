export interface EventDetails {
  id: string;
  title: string;
  date: string;
  time?: string;
  venueLines: readonly string[];
  hasDividerAfter?: boolean;
}

export interface VenueEventDetails {
  title: string;
  date: string;
  time: string;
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
    groomLabel: 'THE GROOM',
    brideLabel: 'THE BRIDE',
    groom: {
      role: 'Son of',
      parents: 'Mr. Ramesh & Mrs. Preetha Ramesh',
      place: 'Coimbatore',
    },
    bride: {
      role: 'Daughter of',
      parents: 'Mr. Sivakumar & Mrs. Chitra',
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
        time: '17 February · 6:30 PM',
        title: 'Engagement',
        icon: '❖',
      },
      {
        id: 'marriage',
        time: '18 February · 10:00 AM',
        title: 'Marriage',
        icon: '♡',
      },
      {
        id: 'reception',
        time: '21 February · 6:30 PM',
        title: 'Reception',
        icon: '✦',
      },
    ] as const,
  },

  reception: {
    eyebrow: 'The Reception',
    title: 'Evening Celebration',
    dateBadge: '21 / FEB',
    timeOnwards: '6:30 PM',
    venueLabel: 'VENUE',
    venueName: 'Sri Rama Kalyana Mandapam',
    venueAddress: 'Coimbatore',
    ctaLabel: 'Get Directions',
  },

  guestGuide: {
    eyebrow: 'GETTING HERE',
    title: 'Your Guest Guide',
    subtitle: 'Everything you need for a comfortable arrival.',
    travelTitle: 'Travel to Chennai',
    stations: [
      { name: 'Ambattur', distance: '10 mins' },
      { name: 'Central', distance: '35 mins' },
      { name: 'Airport', distance: '45 mins' },
    ] as const,
    trains: [
      { from: 'CENTRAL', route: 'Suburban EMU → Ambattur' },
      { from: 'AIRPORT', route: 'Metro → Thirumangalam + Cab' },
    ] as const,
    coimbatore: {
      title: 'Travel to Coimbatore',
      introduction: 'For guests joining us for the reception in Coimbatore.',
      venueName: 'Sri Rama Kalyana Mandapam',
      venueLocation: 'Coimbatore',
      directionsUrl: 'https://maps.app.goo.gl/95FHtJkUTVFVq3BeA',
      scheduleNote: 'Please check current train and flight schedules independently.',
      transport: [
        {
          mode: 'By train',
          details:
            'Coimbatore Junction (CBE) is a rail arrival point for the city. Check current services and availability from your departure city.',
        },
        {
          mode: 'By flight',
          details:
            'Coimbatore International Airport (CJB) serves the city. Confirm current routes and schedules directly with your airline.',
        },
        {
          mode: 'By road',
          details:
            'Plan your route with live navigation and check current road and traffic conditions before travelling.',
        },
      ] as const,
    },
    helpLabel: 'Need help planning?',
    whatsappLabel: 'Message us on WhatsApp',
    whatsappHref: 'https://wa.me/',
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
        date: '17 February',
        time: '6:30 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'marriage',
        title: 'Marriage',
        date: '18 February',
        time: '10:00 AM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February',
        time: '6:30 PM',
        venueLines: ['Sri Rama Kalyana Mandapam', 'Coimbatore'],
      },
    ] satisfies readonly EventDetails[],
  },

  countdown: {
    heading: 'The Celebration Begins In',
    targetIso: '2027-02-18T10:00:00+05:30',
    timerAriaLabel: 'Countdown to 18 February 2027, 10:00 AM IST',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'] as const,
    quoteLines: ['Every moment brings us', 'closer to forever.'] as const,
  },

  journey: {
    heading: 'Our Wedding Journey',
    subtitleLines: ['Three beautiful moments.', 'One unforgettable celebration.'] as const,
    events: [
      {
        id: 'engagement',
        title: 'Engagement',
        date: '17 February 2027',
        time: '6:30 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'marriage',
        title: 'Marriage',
        date: '18 February 2027',
        time: '10:00 AM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February 2027',
        time: '6:30 PM',
        venueLines: ['Sri Rama Kalyana Mandapam', 'Coimbatore'],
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
    weddingTime: '10:00 AM',
    mapsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sam+Mahal%2C+Ambattur%2C+Chennai',
    embedUrl: 'https://www.google.com/maps?q=Sam+Mahal+Ambattur+Chennai&output=embed',
    mapTitle: 'Google Map showing Sam Mahal, Ambattur, Chennai',
    calendarEvent: {
      text: 'Rahul R & Oviya S — Wedding',
      dates: '20270218T043000Z/20270218T063000Z',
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
          { title: 'Engagement', date: '17 February', time: '6:30 PM' },
          { title: 'Marriage', date: '18 February', time: '10:00 AM' },
        ],
      },
      {
        id: 'sri-rama-kalyana-mandapam',
        name: 'Sri Rama Kalyana Mandapam',
        location: 'Coimbatore',
        mapsUrl: 'https://maps.app.goo.gl/95FHtJkUTVFVq3BeA',
        embedUrl:
          'https://www.google.com/maps?q=Sri+Rama+Kalyana+Mandapam%2C+Coimbatore&output=embed',
        events: [{ title: 'Reception', date: '21 February', time: '6:30 PM' }],
      },
    ] satisfies readonly VenueDetails[],
  },

  audio: {
    // TODO: place invitation.mp3 in public/audio/ and set src to '/audio/invitation.mp3'
    src: null as string | null,
    defaultVolume: 0.6,
    loop: true,
  },

  seo: {
    title: 'Rahul R & Oviya S — Wedding Invitation',
    description:
      'Together with their families, Rahul R and Oviya S warmly invite you to celebrate their wedding on 18 February 2027 at Sam Mahal, Ambattur, Chennai.',
    canonicalUrl: 'https://rowedding.vercel.app',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Rahul R & Oviya S — Wedding Invitation, 18 February 2027',
    themeColor: '#0E0E10',
  },

  notFound: {
    eyebrow: '404',
    message: 'This page could not be found.',
    ctaLabel: 'Return Home',
  },
} as const;
