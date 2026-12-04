// Festival-wide facts. Every 2027 value that the owner has not confirmed stays
// `confirmed: false`, and the UI renders it as "Awaiting official information".
// Nothing here may be invented: see docs/CONTENT_INVENTORY.md.

export const SITE = {
  name: 'AROHA',
  edition: '2027',
  fullName: 'AROHA 2027',
  // The 2027 identity is AROHA itself; no separate theme word is published.
  tagline: 'Every shade of you',
  // Tagline wording comes from the project brief and is pending owner sign-off (Q11).
  taglineConfirmed: false,
  description:
    'AROHA is a college cultural festival. The 2027 edition brings dance, music, image-making, technology and sport together on one campus.',
  intro:
    'AROHA 2027 is assembled from fragments — movement, sound, image, nerve — arranged side by side until a new pattern appears.',
  dates: {
    start: null,
    end: null,
    confirmed: false,
    label: 'To be announced',
  },
};

export const AWAITING = 'Awaiting official information';
