import { Link } from 'react-router-dom';
import { getCategory, getEventInitials } from '../../lib/events.js';
import { ResponsiveImage } from '../ui/ResponsiveImage.jsx';
import './EventTile.css';

export function EventTile({ event }) {
  const category = getCategory(event.categoryId);

  return (
    <Link to={`/events/${event.id}`} className={`event-tile tone-${category.tone}`}>
      <span className="event-tile__media">
        {event.image ? (
          <ResponsiveImage
            src={event.image.src}
            alt={event.image.alt}
            ratio="4x5"
            sizes="(min-width: 1200px) 23vw, (min-width: 768px) 30vw, 45vw"
            tone={category.tone}
            width={event.image.width}
            height={event.image.height}
          />
        ) : (
          <span className="event-tile__initial" aria-hidden="true">
            {getEventInitials(event.title)}
          </span>
        )}
        <span className="event-tile__edition" aria-hidden="true">
          {event.edition}
        </span>
      </span>
      <span className="event-tile__body">
        <span className="event-tile__category">{category.label}</span>
        <span className="event-tile__title">{event.title}</span>
      </span>
    </Link>
  );
}
