// The single source of truth for every event fact on the website.
//
// Edit only this file when the college confirms the dates or the venue.
// Every component reads the resolved values from `src/lib/eventConfig.js`,
// so no page needs a manual update.
//
// Dates are calendar dates in Asia/Kolkata (IST, UTC+05:30).
// `startDate` and `endDate` use YYYY-MM-DD; `startTime` is optional HH:mm
// (24-hour). A confirmed event without a start time begins at 00:00 IST.
//
// Confirmation rules:
// - datesConfirmed: true requires valid startDate and endDate, with endDate
//   on or after startDate. Anything else falls back to "Dates to be announced".
// - venue.confirmed: true requires a venue name and address. Anything else
//   falls back to "Venue to be announced", and no old venue is shown.
// - Never invent a date, venue or address. Leave the fields null and the
//   flags false until the organisers confirm them.

export const siteConfig = {
  event: {
    name: 'AROHA',
    edition: 2027,
    fullName: 'AROHA 2027',
    tagline: 'Every shade of you',
    taglineConfirmed: false,
    description:
      'AROHA is a college cultural festival. The 2027 edition brings dance, music, image-making, technology and sport together on one campus.',
    intro: 'One campus. Countless expressions. No two moments alike.',
    timezone: 'Asia/Kolkata',

    // Dates -----------------------------------------------------------------
    startDate: '2027-01-21',
    endDate: '2027-01-21',
    startTime: '09:00',
    datesConfirmed: true,

    // 'auto' follows the dates: upcoming, then live, then concluded.
    // Set 'upcoming', 'live' or 'concluded' only to publish a manual status;
    // the dates must be confirmed for a manual status to apply.
    status: 'auto',

    // Registration ----------------------------------------------------------
    // While `open` is false every event shows "Registration opening soon",
    // even if an event has its own registrationUrl.
    registration: {
      open: true,
    },

    // Venue -----------------------------------------------------------------
    venue: {
      name: 'SCMS School of Technology and Management (SSTM)',
      // A single string; line breaks become separate address lines.
      address: ' 42, Salem, Panvel - Kochi - Kanyakumari Hwy, Choornikkara, Kochi, Keralam 683106',
      // Optional short location line, e.g. "Muttom, Kochi, Kerala".
      location: 'Muttom, Kochi, Kerala',
      confirmed: true,
      // Optional Google Maps link. When omitted, a maps search is built from
      // the name and address.
      mapUrl: 'https://maps.app.goo.gl/gwD1GEf3LyyKujss9',
      areas: [],
      travel: ['Metro : Muttom Metro Station (5:50 AM - 9:57 PM)',
                'Road : Direct access via NH 544, Choornikara',
                'Parking: Free on-site parking at SSTM'
      ],
      accessibility: [],
    },
  },

  // Presenting institution ------------------------------------------------
  // AROHA is the festival; the college presents it. Edit the institutional
  // wording here only. The seals themselves live in src/images and are mapped
  // by key in src/components/ui/InstitutionalSeals.jsx.
  institution: {
    name: 'SCMS School of Technology and Management',
    shortName: 'SCMS',
    creditLabel: 'Presented by',

    // Anniversary ---------------------------------------------------------
    // `enabled: false` removes the anniversary text and its seal everywhere.
    // `text` is the only place the wording is written.
    anniversary: {
      enabled: true,
      text: '50th anniversary',
      // Asset key for the anniversary seal pair in InstitutionalSeals.jsx.
      seal: 'anniversary',
      // Validity years are NOT confirmed by the college. Both stay null until
      // SCMS states the period; the anniversary shows while they are unset.
      // Set both to hide it automatically outside that window.
      startYear: 1976,
      endYear: 2026,
    },
  },
};

// Backward compatibility for components using the older SITE import.
//export const SITE = siteConfig.event;

export const AWAITING = '';
export const DATES_TBA = 'Dates to be announced';
export const VENUE_TBA = 'Venue to be announced';
