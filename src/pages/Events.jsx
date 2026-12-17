import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/eventCategories.js';
import { EVENTS } from '../data/events.js';
import { EVENT_COUNT, filterEventsByCategory } from '../lib/events.js';
import { eventInfo } from '../lib/eventConfig.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';
import { CategoryFilter } from '../components/events/CategoryFilter.jsx';
import { EventTile } from '../components/events/EventTile.jsx';
import { useDragScroll } from '../components/events/useDragScroll.js';
import { useIntro } from '../components/intro/introContext.js';
import './Events.css';

const CAROUSEL_QUERY = '(max-width: 767.98px)';

const COUNTS = {
  all: EVENT_COUNT,
  ...Object.fromEntries(
    EVENT_CATEGORIES.map((category) => [
      category.id,
      EVENTS.filter((event) => event.categoryId === category.id).length,
    ]),
  ),
};

const DESCRIPTION = `Every competition at ${eventInfo.fullName}, across ${EVENT_CATEGORIES.length} categories. Explore the events, coordinators, registration fees and prize money.`;

/**
 * Below 768px the list becomes a native horizontal scroller, repeated three
 * times so it can be dragged endlessly in both directions. The outer copies are
 * visual only (`decorative`), so the keyboard and assistive technology still see
 * a single set of events.
 */
function buildCards(events, loop) {
  if (!loop) return events.map((event) => ({ event, key: event.id, decorative: false }));

  return [...events, ...events, ...events].map((event, index) => ({
    event,
    key: `${event.id}-${index}`,
    decorative: index < events.length || index >= events.length * 2,
  }));
}

export default function EventsPage() {
  useDocumentMeta({ title: 'Events', description: DESCRIPTION });

  const [params, setParams] = useSearchParams();
  const requested = params.get('category') ?? 'all';
  const active = requested === 'all' || EVENT_CATEGORIES.some((item) => item.id === requested) ? requested : 'all';
  const events = filterEventsByCategory(active);

  // Below 768px the same list becomes a native horizontal scroller, so the
  // track is focusable and mouse-draggable only there.
  const isCarousel = useMediaQuery(CAROUSEL_QUERY);
  const loop = isCarousel && active === 'all' && events.length > 1;

  const [track, setTrack] = useState(null);
  useDragScroll(track, { loop, count: events.length, resetKey: active });

  // This page is the heaviest route: on phones it mounts three copies of the
  // list (48 cards and images). Mounting that while the intro animates stalled
  // the intro on phones, so the page waits until the intro has left. The lazy
  // route chunk still loads during the intro, and the page-in animation then
  // plays as the page appears.
  const { show: introShowing } = useIntro();
  if (introShowing) return null;

  const cards = buildCards(events, loop);

  const setCategory = (categoryId) => {
    const next = new URLSearchParams(params);
    if (categoryId === 'all') {
      next.delete('category');
    } else {
      next.set('category', categoryId);
    }
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHeader
        eyebrow="THE LINEUP"
        title="Events"
        intro={DESCRIPTION}
        meta={<span className="page-header__note">{EVENT_COUNT} events</span>}
        wide
      />

      <section className="section events-page" aria-label="Events">
        <div className="container container--wide">
          <CategoryFilter active={active} counts={COUNTS} onChange={setCategory} />

          <div className="events-page__bar">
            <p className="events-page__count" aria-live="polite">
              {events.length} of {EVENT_COUNT} events
            </p>
            <p className="events-page__hint">
              {isCarousel
                ? 'Swipe through the cards, then select one for coordinators and full details.'
                : 'Select an event to see its coordinators and full details.'}
            </p>
          </div>

          {events.length > 0 ? (
            <ul
              className="events-grid"
              ref={setTrack}
              tabIndex={isCarousel ? 0 : undefined}
              aria-label={isCarousel ? 'Event cards, scroll horizontally' : undefined}
            >
              {cards.map(({ event, key, decorative }) => (
                <li key={key}>
                  <EventTile event={event} decorative={decorative} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              eyebrow="No match"
              title="No events in this category."
              action={<Button onClick={() => setCategory('all')}>Clear filter</Button>}
            >
              Clear the filter to see all {EVENT_COUNT} events in the {eventInfo.fullName} lineup.
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
