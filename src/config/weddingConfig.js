/**
 * Centralized wedding configuration.
 * Update couple names, wedding date, schedule, gallery photos, dress code,
 * venue map coordinates, and your deployed Google Apps Script Web App URL here.
 */
export const weddingConfig = {
  couple: {
    groomFirst: 'Julian',
    groomFull: 'Julian Vance',
    brideFirst: 'Clara',
    brideFull: 'Clara Beaumont',
    monogram: 'J & C',
    envelopeKicker: 'You are invited',
    invitationLead: 'You are invited',
    welcomeNote:
      'Together with our families, we joyfully invite you to share in an afternoon of vows, golden light, candlelit dinner, and dancing beneath the olive trees as we begin our next chapter together.',
    groomParents: 'Son of Arthur & Evelyn Vance',
    brideParents: 'Daughter of Henri & Camille Beaumont',
  },

  event: {
    // ISO 8601 date string in local/target timezone for the live countdown timer
    isoDate: '2027-06-19T16:00:00-07:00',
    displayDate: 'Saturday, June 19, 2027',
    shortDate: '06 · 19 · 2027',
    displayTime: 'Four O’Clock in the Afternoon',
    rsvpDeadline: 'May 1, 2027',
    locationSummary: 'Santa Ynez Valley, California',
  },

  schedule: [
    {
      time: '4:00 PM',
      title: 'Garden Ceremony',
      location: 'Cypress Stone Courtyard',
      description: 'Guests arrive at 3:30 PM for chilled botanical refreshments prior to the processional.',
    },
    {
      time: '5:00 PM',
      title: 'Aperitivo & Champagne',
      location: 'West Vineyard Terrace',
      description: 'Seasonal hors d’oeuvres, estate vintages, and acoustic strings overlooking the hills.',
    },
    {
      time: '6:30 PM',
      title: 'Alfresco Reception Dinner',
      location: 'The Olive Grove Loggia',
      description: 'A family-style Tuscan-inspired harvest dinner by candlelight, followed by toasts.',
    },
    {
      time: '9:00 PM',
      title: 'Dancing Under the Stars',
      location: 'Lantern Courtyard',
      description: 'First dance, espresso martinis, late-night gelato, and music until midnight.',
    },
  ],

  hero: {
    image: '/images/hero.jpg',
    alt: 'Julian and Clara walking hand in hand along a sunlit cypress stone garden path',
  },

  gallery: [
    {
      id: 'archway',
      src: '/images/gallery-archway.jpg',
      alt: 'Julian and Clara embracing beneath a stone archway draped in climbing white roses',
      caption: 'Beneath the Rose Archway',
      span: 'tall',
    },
    {
      id: 'toast',
      src: '/images/gallery-toast.jpg',
      alt: 'Julian and Clara toasting with champagne coupes overlooking golden vineyard hills',
      caption: 'Golden Hour on the Terrace',
      span: 'wide',
    },
    {
      id: 'balcony',
      src: '/images/gallery-balcony.jpg',
      alt: 'Julian and Clara standing close on an antique stone balcony at sunset',
      caption: 'Quiet Moments at Dusk',
      span: 'tall',
    },
    {
      id: 'dance',
      src: '/images/gallery-dance.jpg',
      alt: 'Julian and Clara dancing slowly beneath warm string lights in a candlelit stone courtyard',
      caption: 'Evening in the Courtyard',
      span: 'wide',
    },
    {
      id: 'table',
      src: '/images/gallery-table.jpg',
      alt: 'Candlelit alfresco reception table set with white garden roses, olive sprigs, and crystal glassware',
      caption: 'The Olive Grove Table',
      span: 'standard',
    },
  ],

  dressCode: {
    title: 'Garden Formal · Black-Tie Optional',
    summary:
      'We kindly invite our guests to celebrate in refined garden formal attire inspired by warm Tuscan twilight and soft botanical hues.',
    guidelines: [
      {
        label: 'For Her',
        detail:
          'Floor-length or midi evening gowns in silk, chiffon, or structured satin. Block heels or wedges are thoughtfully recommended for our historic stone pathways.',
      },
      {
        label: 'For Him',
        detail:
          'Classic dark tuxedo or tailored suit in charcoal, espresso, olive, or warm stone with a silk tie or bow tie.',
      },
      {
        label: 'Kindly Note',
        detail:
          'We gently ask that guests reserve white, ivory, and cream tones exclusively for the bride.',
      },
    ],
    palette: [
      { name: 'Emerald Velvet', hex: '#0B4631', note: 'Deep jewel emerald' },
      { name: 'Eucalyptus Mist', hex: '#6B8A7B', note: 'Soft muted botanical' },
      { name: 'Champagne Silk', hex: '#D8C7AE', note: 'Warm champagne' },
      { name: 'Antique Gold', hex: '#B89862', note: 'Brushed heirloom gold' },
      { name: 'Forest Noir', hex: '#14261E', note: 'Classic evening dark' },
    ],
  },

  venue: {
    name: 'Sunstone Villa & Conservatory',
    addressLine1: '125 N Refugio Road',
    addressLine2: 'Santa Ynez, CA 93460',
    coordinates: '34.6022,-120.0886',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sunstone+Winery+125+N+Refugio+Rd+Santa+Ynez+CA+93460',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sunstone+Winery,+125+N+Refugio+Rd,+Santa+Ynez,+CA+93460&t=&z=14&ie=UTF8&iwloc=&output=embed',
    parkingNote:
      'Complimentary valet parking is available at the main limestone gate beginning at 3:15 PM. Shuttle service departs Hotel Ynez at 3:20 PM.',
    travelNote:
      'Located 35 minutes north of Santa Barbara and 2 hours from Los Angeles along scenic Highway 154.',
  },

  rsvp: {
    // Set via .env as VITE_RSVP_APPS_SCRIPT_URL or paste your deployed Google Apps Script Web App URL directly below:
    appsScriptUrl: import.meta.env.VITE_RSVP_APPS_SCRIPT_URL || '',
    maxAttendees: 10,
    contactEmail: 'rsvp@julianandclara.example',
  },
};
