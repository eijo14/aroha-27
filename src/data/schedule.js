// Schedule data file for AROHA 2027 — KALEIDOSCOPE.
// Keep all festival content in separate data files.
// Do NOT invent event times, dates, venues, or slots.
// Populate this array with real schedule details only when they are confirmed.
export const SCHEDULE = [];

// Shape of a single schedule entry (for reference when content is added):
// {
//   id: string,
//   day: string,           // do not invent; use confirmed day only
//   date: string,
//   time: string,
//   eventId: string,       // references EVENTS[id]
//   venue: string,
//   category: string,
// }
