import { ArrowUpRight } from 'lucide-react';
import './RegisterButton.css';

/**
 * The single Register control used on event cards and event pages.
 * It reads `registrationUrl` from the central event data, opens an external
 * form in a new tab, and falls back to a disabled button (never a dummy link).
 */
export function RegisterButton({ event, className = '', tabIndex }) {
  const classes = `btn btn--register ${className}`.trim();

  if (event?.registrationUrl) {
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
