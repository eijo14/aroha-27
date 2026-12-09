import { DATES_TBA, VENUE_TBA, siteConfig } from '../data/site.js';

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// Asia/Kolkata is UTC+05:30 all year, so calendar dates can be resolved
// without depending on the visitor's device timezone.
const IST_OFFSET_MS = (5 * 60 + 30) * 60 * 1000;
const END_OF_DAY_MS = 23 * 60 * 60 * 1000 + 59 * 60 * 1000 + 59 * 1000 + 999;

function cleanString(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function list(value) {
  return Array.isArray(value) ? value.map(cleanString).filter(Boolean) : [];
}

/** Only real strings become address lines; anything else counts as missing. */
function addressLinesFor(value) {
  if (Array.isArray(value)) return list(value);
  if (typeof value === 'string') return list(value.split('\n'));
  return [];
}

/** Parse a strict YYYY-MM-DD calendar date. Returns null for anything invalid. */
export function parseEventDate(value) {
  const match = typeof value === 'string' ? DATE_PATTERN.exec(value) : null;
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));

  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

/** Parse an optional 24-hour HH:mm time. Midnight is the default. */
export function parseEventTime(value) {
  if (value === null || value === undefined || value === '') {
    return { hours: 0, minutes: 0, valid: true };
  }
  if (typeof value !== 'string') return { valid: false };

  const match = TIME_PATTERN.exec(value);
  if (!match) return { valid: false };

  return { hours: Number(match[1]), minutes: Number(match[2]), valid: true };
}

/** The absolute instant (ms) of a date and time in Asia/Kolkata. */
export function istInstant(parts, hours = 0, minutes = 0) {
  return Date.UTC(parts.year, parts.month - 1, parts.day, hours, minutes) - IST_OFFSET_MS;
}

/** "21–23 January 2027" for a range, "21 January 2027" for one day. */
export function formatEventDateRange(startParts, endParts) {
  if (!startParts) return DATES_TBA;
  if (!endParts) return `${startParts.day} ${MONTHS[startParts.month - 1]} ${startParts.year}`;

  if (
    startParts.year === endParts.year &&
    startParts.month === endParts.month &&
    startParts.day === endParts.day
  ) {
    return `${startParts.day} ${MONTHS[startParts.month - 1]} ${startParts.year}`;
  }

  if (startParts.year === endParts.year && startParts.month === endParts.month) {
    return `${startParts.day}–${endParts.day} ${MONTHS[startParts.month - 1]} ${startParts.year}`;
  }

  if (startParts.year === endParts.year) {
    return (
      `${startParts.day} ${MONTHS[startParts.month - 1]} – ` +
      `${endParts.day} ${MONTHS[endParts.month - 1]} ${startParts.year}`
    );
  }

  return (
    `${startParts.day} ${MONTHS[startParts.month - 1]} ${startParts.year} – ` +
    `${endParts.day} ${MONTHS[endParts.month - 1]} ${endParts.year}`
  );
}

function resolveVenue(venue = {}, issues) {
  const name = cleanString(venue.name);
  const addressLines = addressLinesFor(venue.address);
  const confirmedFlag = venue.confirmed === true;

  if (confirmedFlag && !name) {
    issues.push('venue.confirmed is true but venue.name is missing');
  }
  if (confirmedFlag && addressLines.length === 0) {
    issues.push('venue.confirmed is true but venue.address is missing');
  }

  const confirmed = confirmedFlag && Boolean(name) && addressLines.length > 0;

  let mapUrl = cleanString(venue.mapUrl);
  if (mapUrl && !/^https:\/\//.test(mapUrl)) {
    issues.push('venue.mapUrl must be an https link');
    mapUrl = null;
  }
  if (!mapUrl && confirmed) {
    const query = [name, ...addressLines].join(', ');
    mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  return {
    confirmed,
    name: confirmed ? name : null,
    addressLines: confirmed ? addressLines : [],
    location: confirmed ? cleanString(venue.location) : null,
    mapUrl: confirmed ? mapUrl : null,
    areas: confirmed ? list(venue.areas) : [],
    travel: confirmed ? list(venue.travel) : [],
    accessibility: confirmed ? list(venue.accessibility) : [],
    label: confirmed ? name : VENUE_TBA,
  };
}

function stateAt(startAt, endAt, now) {
  if (now < startAt) return 'upcoming';
  if (now <= endAt) return 'live';
  return 'concluded';
}

/**
 * Validate the raw configuration and return only facts that are safe to show.
 * Incomplete or invalid information resolves to an announcement state instead
 * of throwing, so one bad field never breaks the website.
 */
export function resolveEvent(event = siteConfig.event, now = Date.now()) {
  const dateIssues = [];
  const startParts = event.datesConfirmed === true ? parseEventDate(event.startDate) : null;
  const endParts = event.datesConfirmed === true ? parseEventDate(event.endDate) : null;
  const time = parseEventTime(event.startTime);

  if (event.datesConfirmed === true) {
    if (!startParts) {
      dateIssues.push('datesConfirmed is true but startDate is missing or not a valid YYYY-MM-DD date');
    }
    if (!endParts) {
      dateIssues.push('datesConfirmed is true but endDate is missing or not a valid YYYY-MM-DD date');
    }
    if (!time.valid) {
      dateIssues.push('startTime must be a valid HH:mm time (24-hour)');
    }
    if (startParts && endParts && istInstant(endParts) < istInstant(startParts)) {
      dateIssues.push(`endDate (${event.endDate}) is before startDate (${event.startDate})`);
    }
  }

  // Only a problem with the dates may suppress the dates. A venue or status
  // problem must not take the confirmed dates and the countdown down with it.
  const datesConfirmed =
    event.datesConfirmed === true &&
    Boolean(startParts) &&
    Boolean(endParts) &&
    time.valid &&
    dateIssues.length === 0;

  const issues = [...dateIssues];

  const startAt = datesConfirmed ? istInstant(startParts, time.hours, time.minutes) : null;
  const endAt = datesConfirmed ? istInstant(endParts) + END_OF_DAY_MS : null;

  const venue = resolveVenue(event.venue, issues);

  const manualStatus =
    event.status && event.status !== 'auto' ? cleanString(event.status) : null;
  if (manualStatus && !['upcoming', 'live', 'concluded'].includes(manualStatus)) {
    issues.push('event.status must be "auto", "upcoming", "live" or "concluded"');
  }
  if (manualStatus && ['upcoming', 'live', 'concluded'].includes(manualStatus) && !datesConfirmed) {
    issues.push(`event.status is "${manualStatus}" but the dates are not confirmed`);
  }

  const statusPinned =
    datesConfirmed && Boolean(manualStatus) && ['upcoming', 'live', 'concluded'].includes(manualStatus);
  const status = datesConfirmed ? (statusPinned ? manualStatus : stateAt(startAt, endAt, now)) : 'unconfirmed';

  const name = cleanString(event.name) ?? 'AROHA';
  const edition = event.edition ?? '';
  const fullName = cleanString(event.fullName) ?? `${name} ${edition}`.trim();

  return {
    name,
    edition,
    fullName,
    tagline: cleanString(event.tagline),
    taglineConfirmed: event.taglineConfirmed === true,
    description: cleanString(event.description),
    intro: cleanString(event.intro),
    timezone: cleanString(event.timezone) ?? 'Asia/Kolkata',
    startDate: datesConfirmed ? event.startDate : null,
    endDate: datesConfirmed ? event.endDate : null,
    startTime: datesConfirmed ? event.startTime ?? null : null,
    datesConfirmed,
    dateLabel: datesConfirmed ? formatEventDateRange(startParts, endParts) : DATES_TBA,
    startAt,
    endAt,
    status,
    statusPinned,
    venue,
    venueLabel: venue.label,
    registration: {
      open: event.registration?.open === true,
      pendingLabel: 'Registration opening soon',
    },
    issues,
  };
}

/**
 * Resolve the presenting institution and its anniversary block. The anniversary
 * stays active while its validity years are unset, and hides itself once both
 * years are configured in `site.js` and the current year is outside them.
 */
export function resolveInstitution(institution = siteConfig.institution, now = Date.now()) {
  const anniversary = institution?.anniversary ?? {};
  const startYear = Number.isInteger(anniversary.startYear) ? anniversary.startYear : null;
  const endYear = Number.isInteger(anniversary.endYear) ? anniversary.endYear : null;
  const text = cleanString(anniversary.text);
  const year = new Date(now).getFullYear();
  const inWindow =
    (startYear === null || year >= startYear) && (endYear === null || year <= endYear);
  const active = anniversary.enabled === true && Boolean(text) && inWindow;

  return {
    name: cleanString(institution?.name) ?? 'SCMS School of Technology and Management',
    shortName: cleanString(institution?.shortName) ?? 'SCMS',
    creditLabel: cleanString(institution?.creditLabel) ?? 'Presented by',
    anniversary: {
      enabled: anniversary.enabled === true,
      active,
      text: active ? text : null,
      startYear,
      endYear,
      validityConfirmed: startYear !== null && endYear !== null,
      seal: cleanString(anniversary.seal),
    },
  };
}

export const institutionInfo = resolveInstitution();

export const eventInfo = resolveEvent();

if (import.meta.env?.DEV && eventInfo.issues.length > 0) {
  console.warn(
    `[site.js] Event configuration needs attention:\n - ${eventInfo.issues.join('\n - ')}`,
  );
}

if (import.meta.env?.DEV && !institutionInfo.anniversary.validityConfirmed) {
  console.warn(
    '[site.js] Institution configuration needs confirmation:\n - institution.anniversary.startYear/endYear are not set, so the anniversary shows at every visit until SCMS confirms its validity years',
  );
}
