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
for (const event of EVENTS) {
  if (!event.title) fail(`events/${event.id}: missing title`);
  if (event.title && event.title.length > 40) fail(`events/${event.id}: title over 40 characters`);
  if (!categoryIds.has(event.categoryId)) fail(`events/${event.id}: unknown category "${event.categoryId}"`);
  if (event.summary && event.summary.length > 140) fail(`events/${event.id}: summary over 140 characters`);
  if (event.prize?.first && event.prize.first <= 0) fail(`events/${event.id}: first prize must be positive`);
  if (event.prize?.second && (!event.prize.first || event.prize.second <= 0 || event.prize.second > event.prize.first)) {
    fail(`events/${event.id}: second prize is larger than the first prize`);
  }
  if (event.image) {
    checkImage(event.image.src, `events/${event.id}`);
    if (!event.image.alt) fail(`events/${event.id}: image without alt text`);
  }
  if (event.teamSize && event.teamSize.min > event.teamSize.max) {
    fail(`events/${event.id}: teamSize min is greater than max`);
  }
  for (const group of event.studentCoordinatorGroups ?? []) {
    if (!group.members?.length) fail(`events/${event.id}: student coordinator group without members`);
    for (const member of group.members ?? []) {
      if (!member.name) fail(`events/${event.id}: student coordinator without a name`);
    }
  }
  if (event.fee !== undefined && typeof event.fee !== 'string') {
    fail(`events/${event.id}: fee must be a display string with its unit`);
  }
  if (event.feeTentative !== undefined && typeof event.feeTentative !== 'boolean') {
    fail(`events/${event.id}: feeTentative must be a boolean`);
  }
  if (event.feeTentative && !event.fee) {
    fail(`events/${event.id}: feeTentative needs a fee`);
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
