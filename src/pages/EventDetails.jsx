import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getCategory, getEvent, getEventInitials, getRelatedEvents } from '../lib/events.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Eyebrow } from '../components/ui/Eyebrow.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { EventFacts } from '../components/events/EventFacts.jsx';
import NotFoundPage from './NotFound.jsx';
import './EventDetails.css';

const DESCRIPTION_SUFFIX = 'AROHA 2027, KALEIDOSCOPE.';

export default function EventDetailPage() {
  const { id } = useParams();
  const event = getEvent(id);

  useDocumentMeta({
    title: event ? event.title : 'Event not found',
    description: event
      ? `${event.title} — ${getCategory(event.categoryId).label}, ${event.fee}. ${DESCRIPTION_SUFFIX}`
      : 'This event is not part of the AROHA 2027 lineup. Browse all events.',
  });

  if (!event) {
    return <NotFoundPage />;
  }

  const department = getCategory(event.categoryId);
  const related = getRelatedEvents(event, 3);

  return (
    <article className="event-detail">
      <div className="container event-detail__back">
        <Link to="/events" className="event-detail__back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          All events
        </Link>
      </div>

      <header className={`container event-detail__header tone-${department.tone}`}>
        <Eyebrow>{department.label}</Eyebrow>
        <h1 className="event-detail__title">{event.title}</h1>
        {event.description ? <p className="event-detail__summary">{event.description}</p> : null}
        <div className="event-detail__tags">
          <Badge tone="violet">2027 edition</Badge>
          <Badge tone="periwinkle">{event.fee}</Badge>
        </div>
      </header>

      <div className="container event-detail__grid">
        <div className={`event-detail__media tone-${department.tone}`}>
          <span className="event-detail__media-initial" aria-hidden="true">
            {getEventInitials(event.title)}
          </span>
          <span className="event-detail__media-caption">
            {department.label} · AROHA 2027
          </span>
        </div>

        <div className="event-detail__panel">
          <h2 className="event-detail__panel-title">Event details</h2>
          <EventFacts event={event} />
        </div>
      </div>

      {related.length > 0 ? (
        <section className="section section--ink-900" aria-labelledby="related-title">
          <div className="container">
            <h2 className="event-detail__related-title" id="related-title">
              More in {department.label}
            </h2>
            <ul className="event-detail__related-list">
              {related.map((item) => (
                <li key={item.id}>
                  <Link to={`/events/${item.id}`} className="related-row">
                    <span className="related-row__title">{item.title}</span>
                    <span className="related-row__summary">{item.fee}</span>
                    <ArrowRight className="related-row__arrow" size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </article>
  );
}
