import { Link } from 'react-router-dom';
import { getCategory, getEventInitials } from '../../lib/events.js';
import { ResponsiveImage } from '../ui/ResponsiveImage.jsx';
import { FeeLabel } from './FeeLabel.jsx';
import { RegisterButton } from './RegisterButton.jsx';
import './EventTile.css';

const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * `decorative` marks the repeated copies that make the mobile carousel loop:
 * they stay visible and clickable, but are kept out of the tab order and the
 * accessibility tree so the real set of events is announced only once.
 */
export function EventTile({ event, decorative = false }) {
  const category = getCategory(event.categoryId);
  const detailPath = `/events/${event.id}`;

  return (
    <article className={`event-tile tone-${category.tone}`} aria-hidden={decorative || undefined}>
      <Link to={detailPath} className="event-tile__media" tabIndex={-1} aria-hidden="true">
        {event.image ? (
          <ResponsiveImage
            src={event.image.src}
            alt=""
            ratio="3x2"
            sizes="(min-width: 1280px) 22vw, (min-width: 900px) 30vw, (min-width: 768px) 45vw, 80vw"
            tone={category.tone}
            width={event.image.width}
            height={event.image.height}
          />
        ) : (
          <span className="event-tile__initial">{getEventInitials(event.title)}</span>
        )}
      </Link>

      <div className="event-tile__body">
        <p className="event-tile__category">{category.label}</p>
        <h3 className="event-tile__title">
          <Link to={detailPath} className="event-tile__title-link" tabIndex={decorative ? -1 : undefined}>
            {event.title}
          </Link>
        </h3>
        {event.subtitle ? <p className="event-tile__subtitle">{event.subtitle}</p> : null}
        {event.description ? <p className="event-tile__description">{event.description}</p> : null}

        <dl className="event-tile__facts">
          {event.fee ? (
            <div className="event-tile__fact">
              <dt>Entry</dt>
              <dd>
                <FeeLabel event={event} />
              </dd>
            </div>
          ) : null}
          {event.prize?.first ? (
            <div className="event-tile__fact">
              <dt>First prize</dt>
              <dd>{INR.format(event.prize.first)}</dd>
            </div>
          ) : null}
        </dl>

        <RegisterButton event={event} className="event-tile__register" tabIndex={decorative ? -1 : undefined} />
      </div>
    </article>
  );
}
