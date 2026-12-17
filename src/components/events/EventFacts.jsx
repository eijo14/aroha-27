import { Mail, Phone } from 'lucide-react';
import { INR, getPrizePlaceLabel, getRegistrationTypeLabel } from '../../lib/events.js';
import { FeeLabel } from './FeeLabel.jsx';
import './EventFacts.css';

function formatTeamSize(teamSize) {
  if (typeof teamSize === 'string') return teamSize;
  if (!teamSize) return null;
  if (teamSize.min === teamSize.max) return `${teamSize.min} people`;
  return `${teamSize.min}–${teamSize.max} people`;
}

function hasPerson(person) {
  return Boolean(person && (person.name || person.detail || person.phone || person.email));
}

// One coordinator row. The role heading stays visible, and the row is left out
// when the record is empty, so an unconfirmed role shows no blank card.
function Coordinator({ label, person }) {
  if (!hasPerson(person)) return null;

  const { name, detail, phone, email } = person;

  return (
    <div className="event-facts__person">
      <h4 className="event-facts__person-role">{label}</h4>
      {name || detail ? (
        <span className="event-facts__person-head">
          {name ? <span>{name}</span> : null}
          {detail ? <span className="event-facts__person-detail">{detail}</span> : null}
        </span>
      ) : null}
      {phone || email ? (
        <span className="event-facts__person-contact">
          {phone ? (
            <a className="event-facts__link" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
              <Phone size={13} aria-hidden="true" />
              {phone}
            </a>
          ) : null}
          {email ? (
            <a className="event-facts__link" href={`mailto:${email}`}>
              <Mail size={13} aria-hidden="true" />
              {email}
            </a>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}

function Prizes({ event }) {
  const prizes = event.prizes ?? [];
  if (prizes.length === 0) return null;

  return (
    <section className="event-facts__group" aria-labelledby={`prizes-${event.id}`}>
      <h3 className="event-facts__group-title" id={`prizes-${event.id}`}>
        Prizes
      </h3>
      <ul className="event-facts__prizes">
        {prizes.map((prize) => (
          <li className="event-facts__prize" key={prize.place}>
            <span className="event-facts__prize-place">{getPrizePlaceLabel(prize.place)}</span>
            <span className="event-facts__prize-amount">{INR.format(prize.amount)}</span>
            {prize.sponsor?.name ? (
              <span className="event-facts__prize-sponsor">
                {prize.sponsor.logo?.src ? (
                  <img
                    className="event-facts__prize-logo"
                    src={prize.sponsor.logo.src}
                    alt={prize.sponsor.logo.alt ?? ''}
                    width="120"
                    height="40"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                Sponsored by{' '}
                {prize.sponsor.url ? (
                  <a
                    className="event-facts__link"
                    href={prize.sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {prize.sponsor.name}
                  </a>
                ) : (
                  prize.sponsor.name
                )}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Coordinators({ event }) {
  if (!hasPerson(event.studentCoordinator) && !hasPerson(event.facultyCoordinator)) return null;

  return (
    <section className="event-facts__coordinators" aria-labelledby={`coordinators-${event.id}`}>
      <h3 className="event-facts__coordinators-title" id={`coordinators-${event.id}`}>
        Event coordinators
      </h3>
      <div className="event-facts__people">
        <Coordinator label="Student coordinator" person={event.studentCoordinator} />
        <Coordinator label="Faculty coordinator" person={event.facultyCoordinator} />
      </div>
    </section>
  );
}

export function EventFacts({ event }) {
  // The category is already the eyebrow and the media caption, so it is not
  // repeated here.
  const rows = [
    { label: 'Registration type', value: getRegistrationTypeLabel(event) },
    { label: 'Registration fee', value: event.fee ? <FeeLabel event={event} /> : null },
    { label: 'Eligibility', value: event.eligibility },
    { label: 'Team size', value: formatTeamSize(event.teamSize) },
    { label: 'Team limit', value: event.teamLimit },
  ].filter((row) => row.value !== undefined && row.value !== null && row.value !== '');

  return (
    <div className="event-facts">
      <dl className="event-facts__table">
        {rows.map((row) => (
          <div className="event-facts__row" key={row.label}>
            <dt className="event-facts__label">{row.label}</dt>
            <dd className="event-facts__value">{row.value}</dd>
          </div>
        ))}
      </dl>

      <Prizes event={event} />
      <Coordinators event={event} />
    </div>
  );
}
