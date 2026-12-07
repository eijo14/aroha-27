import { ArrowUpRight } from 'lucide-react';
import { eventInfo } from '../../lib/eventConfig.js';
import './RegisterButton.css';

/**
 * The single Register control used on event cards and event pages.
 * It checks the site-wide registration status in `site.js`, then opens the
 * event's own registrationUrl in a new tab. Until both are ready it shows a
 * disabled button (never a dummy link).
 */
export function RegisterButton({ event, className = '', tabIndex }) {
  const classes = `btn btn--register ${className}`.trim();

  if (eventInfo.registration.open && event?.registrationUrl) {
    return (
      <a
        className={classes}
        href={event.registrationUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={tabIndex}
      >
        <span className="btn__label">Register now</span>
        <ArrowUpRight className="btn__icon" size={16} aria-hidden="true" />
        <span className="visually-hidden"> for {event.title} (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <button type="button" className={`${classes} btn--register--pending`} disabled>
      Registration opening soon
    </button>
  );
}
