import { useSearchParams } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/eventCategories.js';
import { EVENTS } from '../data/events.js';
import { EVENT_COUNT, filterEventsByCategory } from '../lib/events.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';
import { CategoryFilter } from '../components/events/CategoryFilter.jsx';
import { EventCarousel } from '../components/events/EventCarousel.jsx';
import './Events.css';

const COUNTS = {
  all: EVENT_COUNT,
  ...Object.fromEntries(
    EVENT_CATEGORIES.map((category) => [
      category.id,
      EVENTS.filter((event) => event.categoryId === category.id).length,
    ]),
  ),
};

const DESCRIPTION =
  'Every competition at AROHA 2027, across eight categories. Explore the events, coordinators, registration fees and prize money.';

export default function EventsPage() {
  useDocumentMeta({ title: 'Events', description: DESCRIPTION });

  const [params, setParams] = useSearchParams();
  const requested = params.get('category') ?? 'all';
  const active = requested === 'all' || EVENT_CATEGORIES.some((item) => item.id === requested) ? requested : 'all';
  const events = filterEventsByCategory(active);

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
      />

      <section className="section events-page" aria-label="Events">
        <div className="container">
          <CategoryFilter active={active} counts={COUNTS} onChange={setCategory} />

          <p className="events-page__count" aria-live="polite">
            {events.length} of {EVENT_COUNT} events
          </p>

          {events.length > 0 ? (
            <>
              <p className="events-page__hint">
                Hover to pause. Swipe or drag through the lineup. Select an event to view its details.
              </p>
              <div className="events-page__stage">
                <EventCarousel events={events} />
              </div>
            </>
          ) : (
            <EmptyState
              eyebrow="No match"
              title="No events in this category."
              action={<Button onClick={() => setCategory('all')}>Clear filter</Button>}
            >
              Clear the filter to see all {EVENT_COUNT} events in the AROHA 2027 lineup.
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
