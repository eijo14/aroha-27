// Data validator: required fields, unique kebab-case ids, valid category references,
// valid schedule references and existing image files. No dependencies.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { EVENTS } from '../src/data/events.js';
import { EVENT_CATEGORIES } from '../src/data/eventCategories.js';
import { SCHEDULE } from '../src/data/schedule.js';
import { GALLERY } from '../src/data/gallery.js';
import { SPONSORS, SPONSOR_TIERS } from '../src/data/sponsors.js';
import { ATTRACTIONS } from '../src/data/attractions.js';
import { NAV_LINKS } from '../src/data/navigation.js';
import { CONTACT } from '../src/data/contact.js';
import { siteConfig } from '../src/data/site.js';
import { eventInfo } from '../src/lib/eventConfig.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROUTES = new Set(['/', ...NAV_LINKS.map((link) => link.to)]);

function fail(message) {
  errors.push(message);
}

function uniqueIds(records, label) {
  const seen = new Set();
  for (const record of records) {
    if (!record.id) {
      fail(`${label}: record without an id`);
      continue;
    }
    if (!KEBAB.test(record.id)) fail(`${label}: id "${record.id}" is not kebab-case`);
    if (seen.has(record.id)) fail(`${label}: duplicate id "${record.id}"`);
    seen.add(record.id);
  }
}

function checkImage(path, label) {
  if (!path) return;
  if (path.startsWith('file://')) {
    if (!existsSync(fileURLToPath(path))) {
      fail(`${label}: image file not found at "${path}"`);
    }
    return;
  }
  if (!path.startsWith('/')) {
    fail(`${label}: image path "${path}" must be site-absolute`);
    return;
  }
  if (!existsSync(join(root, 'public', path.replace(/^\//, '')))) {
    fail(`${label}: image file not found in public${path}`);
  }
}

// Site configuration: the single edit point for dates, venue and registration.
if (!siteConfig.event.name) fail('site: event.name is required');
if (!siteConfig.event.edition) fail('site: event.edition is required');
if (typeof siteConfig.event.datesConfirmed !== 'boolean') fail('site: datesConfirmed must be a boolean');
if (typeof siteConfig.event.venue.confirmed !== 'boolean') fail('site: venue.confirmed must be a boolean');
if (!siteConfig.institution?.name) fail('site: institution.name is required');
if (typeof siteConfig.institution?.anniversary?.enabled !== 'boolean') {
  fail('site: institution.anniversary.enabled must be a boolean');
}
if (siteConfig.institution?.anniversary?.enabled && !siteConfig.institution?.anniversary?.text) {
  fail('site: institution.anniversary.text is required while the anniversary is enabled');
}
for (const key of ['startYear', 'endYear']) {
  const value = siteConfig.institution?.anniversary?.[key];
  if (value !== null && value !== undefined && !Number.isInteger(value)) {
    fail(`site: institution.anniversary.${key} must be a four-digit year or null`);
  }
}
for (const issue of eventInfo.issues) fail(`site: ${issue}`);

// Categories
uniqueIds(EVENT_CATEGORIES, 'categories');
const categoryIds = new Set(EVENT_CATEGORIES.map((category) => category.id));

// Events
uniqueIds(EVENTS, 'events');
if (EVENTS.length === 0) fail('events: list is empty');
if (EVENTS.length !== 16) fail(`events: expected 16 confirmed 2027 events, found ${EVENTS.length}`);
if (EVENTS.filter((event) => event.featured).length > 6) fail('events: more than 6 featured events');
const REGISTRATION_TYPES = new Set(['individual', 'team']);
const PRIZE_PLACES = new Set(['first', 'second']);
const rulesOwners = new Set();

function checkCoordinator(eventId, kind, person) {
  if (person === null) return;
  if (typeof person !== 'object') {
    fail(`events/${eventId}: ${kind} must be an object or null`);
    return;
  }
  if (!person.name && !person.phone && !person.email) {
    fail(`events/${eventId}: ${kind} needs a name, phone or email, or set the whole record to null`);
  }
  for (const key of ['name', 'detail', 'phone', 'email']) {
    const value = person[key];
    if (value !== null && value !== undefined && typeof value !== 'string') {
      fail(`events/${eventId}: ${kind} ${key} must be a string or null`);
    }
  }
  if (person.phone && !/^\d{7,15}$/.test(person.phone)) {
    fail(`events/${eventId}: ${kind} phone must be 7 to 15 digits, without spaces`);
  }
  if (person.email && !EMAIL.test(person.email)) {
    fail(`events/${eventId}: ${kind} email "${person.email}" is invalid`);
  }
}

for (const event of EVENTS) {
  if (!event.title) fail(`events/${event.id}: missing title`);
  if (event.title && event.title.length > 40) fail(`events/${event.id}: title over 40 characters`);
  if (!categoryIds.has(event.categoryId)) fail(`events/${event.id}: unknown category "${event.categoryId}"`);
  if (event.summary && event.summary.length > 140) fail(`events/${event.id}: summary over 140 characters`);
  if (event.image) {
    checkImage(event.image.src, `events/${event.id}`);
    if (!event.image.alt) fail(`events/${event.id}: image without alt text`);
  }
  if (event.teamSize && event.teamSize.min > event.teamSize.max) {
    fail(`events/${event.id}: teamSize min is greater than max`);
  }
  if (event.teamLimit !== undefined && typeof event.teamLimit !== 'string') {
    fail(`events/${event.id}: teamLimit must be a display string such as "Maximum 5 teams"`);
  }
  if ('organisingDepartment' in event) {
    fail(`events/${event.id}: organisingDepartment was removed from the event model`);
  }

  if (!REGISTRATION_TYPES.has(event.registrationType)) {
    fail(`events/${event.id}: registrationType must be "individual" or "team"`);
  }
  if (typeof event.fee !== 'string' || !event.fee) {
    fail(`events/${event.id}: fee must be a display string with its unit`);
  } else if (event.registrationType === 'individual' && !/per individual$/.test(event.fee)) {
    fail(`events/${event.id}: individual event fee must end with "per individual"`);
  } else if (event.registrationType === 'team' && !/per team$/.test(event.fee)) {
    fail(`events/${event.id}: team event fee must end with "per team"`);
  }

  if (!Array.isArray(event.prizes) || event.prizes.length === 0) {
    fail(`events/${event.id}: prizes must be a non-empty list`);
  }
  const seenPlaces = new Set();
  for (const prize of event.prizes ?? []) {
    if (!PRIZE_PLACES.has(prize.place)) fail(`events/${event.id}: unknown prize place "${prize.place}"`);
    if (seenPlaces.has(prize.place)) fail(`events/${event.id}: duplicate ${prize.place} prize`);
    seenPlaces.add(prize.place);
    if (!Number.isInteger(prize.amount) || prize.amount <= 0) {
      fail(`events/${event.id}: ${prize.place} prize amount must be a positive whole number`);
    }
    if (prize.place === 'second') {
      const first = event.prizes.find((item) => item.place === 'first');
      if (first && prize.amount > first.amount) {
        fail(`events/${event.id}: second prize is larger than the first prize`);
      }
    }
    if (prize.sponsor) {
      if (!prize.sponsor.name) fail(`events/${event.id}: ${prize.place} prize sponsor needs a name`);
      if (prize.sponsor.url && !/^https:\/\//.test(prize.sponsor.url)) {
        fail(`events/${event.id}: ${prize.place} prize sponsor url must be https`);
      }
      if (prize.sponsor.logo) {
        if (!prize.sponsor.logo.alt) fail(`events/${event.id}: ${prize.place} prize sponsor logo needs alt text`);
        checkImage(prize.sponsor.logo.src, `events/${event.id}`);
      }
    }
  }

  if ('studentCoordinators' in event || 'facultyCoordinators' in event) {
    fail(`events/${event.id}: use one studentCoordinator and one facultyCoordinator record`);
  }
  if (!('studentCoordinator' in event)) {
    fail(`events/${event.id}: studentCoordinator is required (use null when empty)`);
  }
  checkCoordinator(event.id, 'student coordinator', event.studentCoordinator ?? null);
  if (!('facultyCoordinator' in event)) {
    fail(`events/${event.id}: facultyCoordinator is required (use null when empty)`);
  }
  checkCoordinator(event.id, 'faculty coordinator', event.facultyCoordinator ?? null);

  if (!event.rules || typeof event.rules !== 'object') {
    fail(`events/${event.id}: rules object is required`);
  } else {
    if (typeof event.rules.introduction !== 'string' || !event.rules.introduction.trim()) {
      fail(`events/${event.id}: rules.introduction must be a non-empty string`);
    }
    if (!Array.isArray(event.rules.sections) || event.rules.sections.length === 0) {
      fail(`events/${event.id}: rules.sections must be a non-empty list`);
    }
    if (rulesOwners.has(event.rules)) {
      fail(`events/${event.id}: rules object is shared with another event`);
    }
    rulesOwners.add(event.rules);
    for (const section of event.rules.sections ?? []) {
      if (typeof section.heading !== 'string' || !section.heading.trim()) {
        fail(`events/${event.id}: rules section needs a heading`);
      }
      if (!Array.isArray(section.items)) {
        fail(`events/${event.id}: rules section "${section.heading ?? ''}" needs an items list`);
        continue;
      }
      for (const item of section.items) {
        if (typeof item !== 'string' || !item.trim()) {
          fail(`events/${event.id}: rules section "${section.heading ?? ''}" has an empty rule`);
        }
      }
    }
  }

  if (!('registrationUrl' in event)) {
    fail(`events/${event.id}: missing registrationUrl (use null until a form exists)`);
  }
  if (event.registrationUrl !== null && event.registrationUrl !== undefined) {
    if (typeof event.registrationUrl !== 'string' || !/^https:\/\//.test(event.registrationUrl)) {
      fail(`events/${event.id}: registrationUrl must be an https link or null`);
    }
  }
}

// Schedule
uniqueIds(SCHEDULE, 'schedule');
const eventIds = new Set(EVENTS.map((event) => event.id));
const venueIds = new Set(
  ['main', ...eventInfo.venue.areas.map((area) => area.id ?? area)].filter(Boolean),
);
for (const entry of SCHEDULE) {
  if (!eventIds.has(entry.eventId)) fail(`schedule/${entry.id}: unknown eventId "${entry.eventId}"`);
  if (!ISO_DATE.test(entry.date ?? '')) fail(`schedule/${entry.id}: date must be YYYY-MM-DD`);
  if (!TIME.test(entry.start ?? '')) fail(`schedule/${entry.id}: start must be HH:mm`);
  if (entry.end && !TIME.test(entry.end)) fail(`schedule/${entry.id}: end must be HH:mm`);
  if (!entry.venueId) fail(`schedule/${entry.id}: missing venueId`);
  if (entry.venueId && !venueIds.has(entry.venueId)) {
    fail(`schedule/${entry.id}: venueId "${entry.venueId}" is not listed on the venue page`);
  }
}

// Gallery
uniqueIds(GALLERY, 'gallery');
for (const image of GALLERY) {
  if (!image.src) fail(`gallery/${image.id}: missing src`);
  checkImage(image.src, `gallery/${image.id}`);
  if (!image.alt) fail(`gallery/${image.id}: missing alt text`);
  if (!['2026', '2027'].includes(image.edition)) fail(`gallery/${image.id}: invalid edition`);
  if (!image.width || !image.height) fail(`gallery/${image.id}: width and height are required`);
}

// Sponsors
uniqueIds(SPONSORS, 'sponsors');
const tierIds = new Set(SPONSOR_TIERS.map((tier) => tier.id));
for (const sponsor of SPONSORS) {
  if (!sponsor.name) fail(`sponsors/${sponsor.id}: missing name`);
  if (!tierIds.has(sponsor.tier)) fail(`sponsors/${sponsor.id}: unknown tier "${sponsor.tier}"`);
  if (!sponsor.logo?.alt) fail(`sponsors/${sponsor.id}: logo needs alt text`);
  checkImage(sponsor.logo?.src, `sponsors/${sponsor.id}`);
  if (sponsor.url && !/^https:\/\//.test(sponsor.url)) fail(`sponsors/${sponsor.id}: url must be https`);
}

// Attractions
uniqueIds(ATTRACTIONS, 'attractions');

// Navigation
for (const link of NAV_LINKS) {
  if (!ROUTES.has(link.to)) fail(`navigation: "${link.to}" is not a known route`);
}

// Contact & venue
if (CONTACT.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT.email)) fail('contact: invalid email');
for (const social of CONTACT.socials) {
  if (!/^https:\/\//.test(social.url)) fail(`contact/${social.id}: url must be https`);
}
if (errors.length > 0) {
  console.error(`Data validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

console.log(
  `Data OK: ${EVENTS.length} events, ${EVENT_CATEGORIES.length} categories, ${SCHEDULE.length} schedule entries, ` +
    `${GALLERY.length} gallery images, ${SPONSORS.length} sponsors, ${ATTRACTIONS.length} attractions.`,
);
