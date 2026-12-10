import './FeeLabel.css';

/**
 * One event's registration fee with its unit. Both the card and the detail
 * table use this one component, so the fee text always comes from
 * `src/data/events.js`.
 */
export function FeeLabel({ event, className = '' }) {
  if (!event?.fee) return null;

  return <span className={`fee-label ${className}`.trim()}>{event.fee}</span>;
}
