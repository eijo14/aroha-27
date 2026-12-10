// Single source of truth for header, footer and 404 navigation.

export const NAV_LINKS = [
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'Venue', to: '/venue' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Events', to: '/events' },
      { label: 'Schedule', to: '/schedule' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'About', to: '/about' },
    ],
  },
  {
    title: 'Festival',
    links: [
      { label: 'Venue', to: '/venue' },
      { label: 'Sponsors', to: '/sponsors' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export const PRIMARY_CTA = { label: 'Explore events', to: '/events' };
