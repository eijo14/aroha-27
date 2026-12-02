import { useSearchParams } from 'react-router-dom';
import { EVENT_CATEGORIES } from '../data/eventCategories.js';
import { EVENTS } from '../data/events.js';
import { EVENT_COUNT, filterEventsByCategory } from '../lib/events.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { CategoryFilter } from '../components/events/CategoryFilter.jsx';
import { EventTile } from '../components/events/EventTile.jsx';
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
  'The sixteen AROHA 2027 events across six organising departments, with registration fees, prize money and coordinators.';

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
        eyebrow="The lineup"
        title="Events"
        intro="The official AROHA 2027 competitions, grouped by the department organising each one. Fees, prize money and coordinators come from the committee listing and supplied arena updates."
        meta={
          <>
            <Badge tone="violet">2027 lineup</Badge>
            <span className="page-header__note">{EVENT_COUNT} events</span>
          </>
        }
      />

      <section className="section events-page" aria-label="Events">
        <div className="container">
          <CategoryFilter active={active} counts={COUNTS} onChange={setCategory} />

          <p className="events-page__count" aria-live="polite">
            {events.length} of {EVENT_COUNT} events
          </p>

          {events.length > 0 ? (
            <Reveal as="ul" className="events-page__grid" delay={1}>
              {events.map((event) => (
                <li key={event.id}>
                  <EventTile event={event} />
                </li>
              ))}
            </Reveal>
          ) : (
            <EmptyState
              eyebrow="No match"
              title="Nothing in this category yet."
              action={<Button onClick={() => setCategory('all')}>Clear filter</Button>}
            >
              No event sits in this department. Clear the filter to see all {EVENT_COUNT} events in the
              2027 lineup.
            </EmptyState>
          )}
        </div>
      </section>
    </>
  );
}
