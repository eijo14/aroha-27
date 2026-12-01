import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getCategory, getEvent, getEventInitials, getRelatedEvents } from '../lib/events.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Eyebrow } from '../components/ui/Eyebrow.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { StatusNotice } from '../components/ui/StatusNotice.jsx';
import { EventFacts } from '../components/events/EventFacts.jsx';
import NotFoundPage from './NotFound.jsx';
import './EventDetails.css';

export default function EventDetailPage() {
  const { id } = useParams();
  const event = getEvent(id);
  const category = event ? getCategory(event.categoryId) : null;

  useDocumentMeta({
    title: event ? event.title : 'Event not found',
    description: event
      ? `${event.title} — ${category.label}. ${event.summary} From the AROHA 2026 edition.`
      : 'This event does not exist. Browse all events from the AROHA 2026 edition.',
  });

  if (!event) {
    return <NotFoundPage />;
  }

  const related = getRelatedEvents(event, 3);

  return (
    <article className="event-detail">
      <div className="container event-detail__back">
        <Link to="/events" className="event-detail__back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          All events
        </Link>
      </div>

      <header className={`container event-detail__header tone-${category.tone}`}>
        <Eyebrow>{category.label}</Eyebrow>
        <h1 className="event-detail__title">{event.title}</h1>
        <p className="event-detail__summary">{event.summary}</p>
        <div className="event-detail__tags">
          <Badge tone="violet">Previous edition</Badge>
          <Badge tone="periwinkle">Edition {event.edition}</Badge>
        </div>
      </header>

      <div className="container event-detail__grid">
        <div className={`event-detail__media tone-${category.tone}`}>
          <span className="event-detail__media-initial" aria-hidden="true">
            {getEventInitials(event.title)}
          </span>
          <span className="event-detail__media-caption">Typographic tile — no approved event photograph yet</span>
        </div>

        <div className="event-detail__panel">
          <h2 className="event-detail__panel-title">Event details</h2>
          <EventFacts event={event} />
          <StatusNotice variant="awaiting" className="event-detail__notice">
            Fields marked as awaiting will be published once the organisers confirm them for 2027.
          </StatusNotice>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="section section--ink-900" aria-labelledby="related-title">
          <div className="container">
            <h2 className="event-detail__related-title" id="related-title">
              More in {category.label}
            </h2>
            <ul className="event-detail__related-list">
              {related.map((item) => (
                <li key={item.id}>
                  <Link to={`/events/${item.id}`} className="related-row">
                    <span className="related-row__title">{item.title}</span>
                    <span className="related-row__summary">{item.summary}</span>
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
