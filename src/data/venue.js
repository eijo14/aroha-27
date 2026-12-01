// Venue recorded by the AROHA 2026 site. The 2027 venue is not confirmed (Q2),
// so the UI keeps the "Previous edition" notice and adds no travel claims.

const MAP_QUERY = 'SCMS School of Technology and Management, Prathap Nagar, Muttom, Kochi';

export const VENUE = {
  edition: '2026',
  confirmed: false,
  name: 'SCMS School of Technology and Management',
  addressLines: ['Prathap Nagar, Muttom', 'Kochi, Kerala', 'India'],
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
  areas: [],
  travel: [],
  accessibility: [],
};

export const VENUE_NOTICE =
  'The campus below is the location listed by the previous edition of AROHA. The 2027 venue and festival areas have not been confirmed, so please wait for the official announcement before planning travel.';
