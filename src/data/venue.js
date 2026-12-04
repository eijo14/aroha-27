// Venue recorded by the AROHA 2026 site. The 2027 venue is not confirmed (Q2),
// so the UI labels this as previous-edition information and adds no travel claims.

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
