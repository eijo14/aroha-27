import { getCategory } from '../../lib/events.js';
import { AWAITING } from '../../data/site.js';
import './EventFacts.css';

function formatTeamSize(teamSize) {
  if (!teamSize || !teamSize.min) return null;
  if (teamSize.min === teamSize.max) return `${teamSize.min} members`;
  return `${teamSize.min}–${teamSize.max} members`;
}

function Awaiting() {
  return <span className="event-facts__awaiting">{AWAITING}</span>;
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
    { label: 'Eligibility', value: event.eligibility },
    { label: 'Team size', value: formatTeamSize(event.teamSize) },
    { label: 'Registration', value: registrationLink ?? event.registration?.note },
    { label: 'Prizes', value: event.prizes },
    { label: 'Contact', value: event.contacts?.map((contact) => contact.name).join(', ') },
  ];

  return (
    <dl className="event-facts">
      {rows.map((row) => (
        <div className="event-facts__row" key={row.label}>
          <dt className="event-facts__label">{row.label}</dt>
          <dd className="event-facts__value">{row.value ? row.value : <Awaiting />}</dd>
        </div>
      ))}
    </dl>
  );
}
