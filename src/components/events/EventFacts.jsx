import { getCategory } from '../../lib/events.js';
import './EventFacts.css';

function formatTeamSize(teamSize) {
  if (!teamSize || !teamSize.min) return null;
  if (teamSize.min === teamSize.max) return `${teamSize.min} members`;
  return `${teamSize.min}–${teamSize.max} members`;
}

export function EventFacts({ event }) {
  const registrationLink = event.registration?.url ? (
    <a
      className="event-facts__link"
      href={event.registration.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      Registration link
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  ) : null;

  const rows = [
    { label: 'Category', value: getCategory(event.categoryId).label },
    { label: 'Coordinators', value: event.coordinators?.join(', ') },
    { label: 'Eligibility', value: event.eligibility },
    { label: 'Team size', value: formatTeamSize(event.teamSize) },
    { label: 'Registration fee', value: event.registrationFee },
    { label: 'Registration', value: registrationLink ?? event.registration?.note },
    { label: 'Prize money', value: event.prizeMoney },
  ];

  return (
    <dl className="event-facts">
      {rows.filter((row) => row.value !== undefined && row.value !== null && row.value !== '').map((row) => (
        <div className="event-facts__row" key={row.label}>
          <dt className="event-facts__label">{row.label}</dt>
          <dd className="event-facts__value">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
