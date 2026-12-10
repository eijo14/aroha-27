import { EVENTS } from '../data/events.js';
import { EVENT_CATEGORIES } from '../data/eventCategories.js';

const CATEGORY_BY_ID = new Map(EVENT_CATEGORIES.map((category) => [category.id, category]));

const PRIZE_PLACE_LABELS = {
  first: 'First prize',
  second: 'Second prize',
};

const REGISTRATION_TYPE_LABELS = {
  individual: 'Individual',
  team: 'Team',
};

export const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function getCategory(categoryId) {
  return CATEGORY_BY_ID.get(categoryId) ?? { id: categoryId, label: 'AROHA event', tone: 'violet' };
}

export function getEvent(eventId) {
  return EVENTS.find((event) => event.id === eventId) ?? null;
}

export function getPrize(event, place) {
  return event?.prizes?.find((prize) => prize.place === place) ?? null;
}

export function getPrizePlaceLabel(place) {
  return PRIZE_PLACE_LABELS[place] ?? place;
}

export function getRegistrationTypeLabel(event) {
  return REGISTRATION_TYPE_LABELS[event?.registrationType] ?? null;
}

/**
 * Every sponsor named on a prize, once each. The sponsors page reads this, so a
 * sponsor is written in `src/data/events.js` in one place only. A sponsor that
 * funds two prizes keeps both credits on one card.
 */
export function getPrizeSponsors() {
  const byName = new Map();

  for (const event of EVENTS) {
    for (const prize of event.prizes ?? []) {
      const sponsor = prize.sponsor;
      if (!sponsor?.name) continue;

      const name = sponsor.name.trim();
      const key = name.toLowerCase();
      const credit = { eventTitle: event.title, place: prize.place };

      if (byName.has(key)) {
        byName.get(key).credits.push(credit);
        continue;
      }

      byName.set(key, {
        id: key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        name,
        logo: sponsor.logo ?? null,
        url: sponsor.url ?? null,
        credits: [credit],
      });
    }
  }

  return [...byName.values()];
}

export function getFeaturedEvents(limit = 6) {
  const featured = EVENTS.filter((event) => event.featured);
  return (featured.length ? featured : EVENTS).slice(0, limit);
}

export function getRelatedEvents(event, limit = 3) {
  if (!event) return [];
  return EVENTS.filter((item) => item.id !== event.id && item.categoryId === event.categoryId).slice(0, limit);
}

export function filterEventsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return EVENTS;
  return EVENTS.filter((event) => event.categoryId === categoryId);
}

export function getEventInitials(title) {
  // Skip punctuation-only words, so a name such as "Scan & Seek" keeps its letters.
  const words = title.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
  if (words.length <= 1) return (words[0] ?? title).slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export const EVENT_COUNT = EVENTS.length;
export const CATEGORY_COUNT = EVENT_CATEGORIES.length;
