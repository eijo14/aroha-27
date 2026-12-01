// Festival-wide facts. Every 2027 value that the owner has not confirmed stays
// `confirmed: false`, and the UI renders it as "Awaiting official information".
// Nothing here may be invented: see docs/CONTENT_INVENTORY.md.

export const SITE = {
  name: 'AROHA',
  edition: '2027',
  fullName: 'AROHA 2027',
  theme: 'KALEIDOSCOPE',
  tagline: 'Every shade of you',
  // Tagline wording comes from the project brief and is pending owner sign-off (Q11).
  taglineConfirmed: false,
  description:
    'AROHA is a college cultural festival. The 2027 edition takes the KALEIDOSCOPE as its identity: dance, music, image-making, technology and sport, held up to the light together.',
  intro:
    'A kaleidoscope does not invent its colours. It rearranges them. AROHA 2027 borrows that idea: the same fragments — movement, sound, image, nerve — turned until a new pattern appears.',
  dates: {
    start: null,
    end: null,
    confirmed: false,
    label: 'To be announced',
  },
  previousEdition: {
    year: '2026',
    dateISO: '2026-01-21',
    dateLabel: '21 January 2026',
  },
};

export const AWAITING = 'Awaiting official information';
