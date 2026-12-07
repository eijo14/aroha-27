// Schedule entries. No 2027 timetable exists and none may be invented (Q1).
// The schedule page renders an honest empty state while this is empty.
//
// Shape:
// {
//   id: string,
//   eventId: string,    // must exist in EVENTS
//   date: string,       // 'YYYY-MM-DD'
//   start: string,      // 'HH:mm' 24-hour
//   end?: string,
//   venueId: string,    // must exist in the site config venue areas (or 'main')
//   stage?: string,
//   confirmed: boolean,
// }

export const SCHEDULE = [];
