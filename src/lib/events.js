import { EVENTS } from '../data/events.js';
import { EVENT_CATEGORIES } from '../data/eventCategories.js';

const CATEGORY_BY_ID = new Map(EVENT_CATEGORIES.map((category) => [category.id, category]));

export function getCategory(categoryId) {
  return CATEGORY_BY_ID.get(categoryId) ?? { id: categoryId, label: 'AROHA event', tone: 'violet' };
}

export function getCategoryTone(categoryId) {
  return getCategory(categoryId).tone;
}

export function getEvent(eventId) {
  return EVENTS.find((event) => event.id === eventId) ?? null;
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
