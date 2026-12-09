import './FeeLabel.css';

/**
 * One event's registration fee with its unit. A fee the college has not
 * confirmed yet carries a quiet "Tentative" mark, so the amount is never read
 * as final. Both the card and the detail table use this one component, so the
 * fee text and the mark always come from `src/data/events.js`.
 */
export function FeeLabel({ event, className = '' }) {
  if (!event?.fee) return null;

  return (
    <span className={`fee-label ${className}`.trim()}>
      {event.fee}
      {event.feeTentative ? <span className="fee-label__tentative">Tentative</span> : null}
    </span>
  );
}
