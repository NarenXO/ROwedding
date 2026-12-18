export interface EventDetails {
  id: string;
  title: string;
  date: string;
  time?: string;
  venueLines: readonly string[];
  hasDividerAfter?: boolean;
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
    dateRow: '17 – 21 February 2027 · Chennai',
    subtitle: 'Request the honour of your presence',
    ctaLabel: 'Open Invitation',
  },

  hero: {
    quote: 'Two souls, one sacred journey, blessed by tradition.',
    scriptWord: 'Weds',
  },

  openCard: {
    scriptWord: 'Open',
    tapHint: 'Tap to reveal',
    heading: 'A moment made complete by you',
    subheading: 'With Grateful Hearts',
  },

  families: {
    eyebrow: 'Our Families',
    groom: {
      role: 'Son of',
      // TODO: final parent names
      parents: 'Mr. & Mrs. R. Family',
      place: 'Chennai',
    },
    bride: {
      role: 'Daughter of',
      // TODO: final parent names
      parents: 'Mr. & Mrs. S. Family',
      place: 'Chennai',
    },
    connector: 'And',
  },

  weddingSection: {
    eyebrow: 'The Wedding',
    dateBadgeDay: '18',
    dateBadgeMonth: 'FEB',
    events: [
      {
        id: 'engagement',
        time: '17 Feb · 5:00 PM',
        title: 'Engagement',
        icon: '❖',
      },
      {
        id: 'muhurtham',
        time: '18 Feb · 10:00 AM',
        title: 'Muhurtham & Wedding',
        icon: '♡',
      },
      {
        id: 'feast',
        time: '18 Feb · 12:00 PM',
        title: 'Wedding Feast',
        icon: '✦',
      },
    ] as const,
  },

  reception: {
    eyebrow: 'The Reception',
    title: 'Evening Celebration',
    dateBadge: '21 February 2027',
    // TODO: final reception venue and time
    venueName: 'Venue & Time Coming Soon',
    venueAddress: 'Chennai',
    ctaLabel: 'Get Directions',
  },

  guestGuide: {
    eyebrow: 'Guest Guide',
    title: 'Travel to Chennai',
    stationsTitle: 'Nearby Stations',
    stations: [
      { name: 'Ambattur Railway Station', distance: '10 mins from Sam Mahal' },
      { name: 'Chennai Central (MAS)', distance: '35 mins via suburban / cab' },
      { name: 'Chennai International Airport (MAA)', distance: '45 mins via bypass' },
    ] as const,
    trainsTitle: 'Train Options',
    trains: [
      'Suburban EMU from Chennai Central to Ambattur',
      'Metro to Thirumangalam + 15 min cab',
    ] as const,
    helpLabel: 'Need help planning?',
    whatsappLabel: 'Message on WhatsApp',
    whatsappHref: 'https://wa.me/',
  },

  places: {
    eyebrow: 'Places to Explore',
    title: 'While in Chennai',
  },

  thankYou: {
    title: 'Thank You',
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
        time: '5:00 PM – 6:30 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'wedding',
        title: 'Wedding',
        date: '18 February 2027',
        time: '10:00 AM – 12:00 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February 2027',
        // TODO: final reception venue and time
        venueLines: ['Venue & Time', 'Coming Soon'],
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
        time: '5:00 PM – 6:30 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'wedding',
        title: 'Wedding',
        date: '18 February 2027',
        time: '10:00 AM – 12:00 PM',
        venueLines: ['Sam Mahal', 'Ambattur', 'Chennai'],
        hasDividerAfter: true,
      },
      {
        id: 'reception',
        title: 'Reception',
        date: '21 February 2027',
        // TODO: final reception venue and time
        venueLines: ['Time & Venue', 'Coming Soon'],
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
    weddingTime: '10:00 AM – 12:00 PM',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sam+Mahal,+Ambattur,+Chennai',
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
  },

  gallery: {
    heading: 'Gallery',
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
