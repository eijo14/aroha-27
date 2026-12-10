import { Link, useParams } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { getCategory, getEvent, getEventInitials, getRelatedEvents } from '../lib/events.js';
import { eventInfo } from '../lib/eventConfig.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { Eyebrow } from '../components/ui/Eyebrow.jsx';
import { ResponsiveImage } from '../components/ui/ResponsiveImage.jsx';
import { KaleidoField } from '../components/ui/KaleidoField.jsx';
import { EventFacts } from '../components/events/EventFacts.jsx';
import { EventRules } from '../components/events/EventRules.jsx';
import { RegisterButton } from '../components/events/RegisterButton.jsx';
import NotFoundPage from './NotFound.jsx';
import './EventDetails.css';

const DESCRIPTION_SUFFIX = `${eventInfo.fullName}.`;

export default function EventDetailPage() {
  const { id } = useParams();
  const event = getEvent(id);

  useDocumentMeta({
    title: event ? event.title : 'Event not found',
    description: event
      ? `${event.title} — ${getCategory(event.categoryId).label}. ${DESCRIPTION_SUFFIX}`
      : `This event is not part of the ${eventInfo.fullName} lineup. Browse all events.`,
  });

  if (!event) {
    return <NotFoundPage />;
  }

  const category = getCategory(event.categoryId);
  const related = getRelatedEvents(event, 3);
  const hasRules =
    Boolean(event.rules?.introduction) || (event.rules?.sections?.length ?? 0) > 0;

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
        {event.description || event.subtitle ? (
          <p className="event-detail__summary">{event.description ?? event.subtitle}</p>
        ) : null}
        <div className="event-detail__actions">
          <RegisterButton event={event} />
          {hasRules ? (
            <a className="event-detail__rules-link" href="#event-rules-title">
              Read the rules before you register
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </header>

      <div className="container event-detail__grid">
        <div
          className={`event-detail__media${event.image ? ' event-detail__media--photo' : ''} tone-${category.tone}`}
        >
          {event.image ? (
            <ResponsiveImage
              src={event.image.src}
              alt={event.image.alt}
              ratio="16x9"
              sizes="(min-width: 1024px) 58vw, 100vw"
              width={event.image.width}
              height={event.image.height}
              tone={category.tone}
            />
          ) : (
            <>
              <KaleidoField className="event-detail__media-field" />
              <span className="event-detail__media-initial" aria-hidden="true">
                {getEventInitials(event.title)}
              </span>
            </>
          )}
          <span className="event-detail__media-caption">{category.label}</span>
        </div>

        <div className="event-detail__panel">
          <h2 className="event-detail__panel-title">Event details</h2>
          <EventFacts event={event} />
        </div>
      </div>

      <EventRules event={event} />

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
                    {item.subtitle || item.description || item.fee ? (
                      <span className="related-row__summary">
                        {item.subtitle ?? item.description ?? item.fee}
                      </span>
                    ) : null}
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
