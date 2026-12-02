import { getCategory } from '../../lib/events.js';
import './EventFacts.css';

const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function formatPrize(prize) {
  if (!prize?.first) return null;
  const first = `First ${INR.format(prize.first)}`;
  return prize.second ? `${first} · Second ${INR.format(prize.second)}` : first;
}

function formatTeamSize(teamSize) {
  if (typeof teamSize === 'string') return teamSize;
  if (!teamSize) return null;
  if (teamSize.min === teamSize.max) return `${teamSize.min} people`;
  return `${teamSize.min}–${teamSize.max} people`;
}

function CoordinatorList({ people, detailed = false }) {
  return (
    <ul className="event-facts__people">
      {people.map((person) => (
        <li className="event-facts__person" key={`${person.name}-${person.detail ?? ''}`}>
          <span className="event-facts__person-name">{person.name}</span>
          {detailed && person.detail ? (
            <span className="event-facts__person-detail">{person.detail}</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function EventFacts({ event }) {
  const rows = [
    { label: 'Category', value: getCategory(event.categoryId).label },
    { label: 'Organising department', value: event.organisingDepartment },
    { label: 'Coordinators', value: event.coordinators?.join(', ') },
    { label: 'Eligibility', value: event.eligibility },
    { label: 'Team size', value: formatTeamSize(event.teamSize) },
    { label: 'Team limit', value: event.teamLimit },
    { label: 'Registration fee', value: event.fee ?? event.registrationFee },
    { label: 'Registration', value: event.registration?.note },
    { label: 'Prize money', value: formatPrize(event.prize) ?? event.prizeMoney },
  ].filter((row) => row.value !== undefined && row.value !== null && row.value !== '');

  const faculty = event.facultyCoordinators ?? [];
  const studentGroups = event.studentCoordinatorGroups ?? [];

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

      {faculty.length > 0 ? (
        <section className="event-facts__group" aria-labelledby={`faculty-${event.id}`}>
          <h3 className="event-facts__group-title" id={`faculty-${event.id}`}>
            Faculty coordinators
          </h3>
          <CoordinatorList people={faculty.map((name) => ({ name }))} />
        </section>
      ) : null}

      {studentGroups.length > 0 ? (
        <section className="event-facts__group" aria-labelledby={`students-${event.id}`}>
          <h3 className="event-facts__group-title" id={`students-${event.id}`}>
            Student coordinators
          </h3>
          {studentGroups.map((group) => (
            <div className="event-facts__subgroup" key={group.label ?? group.members[0]?.name}>
              {group.label && group.label !== 'Student coordinators' ? (
                <h4 className="event-facts__subgroup-title">{group.label}</h4>
              ) : null}
              <CoordinatorList people={group.members} detailed />
            </div>
          ))}
        </section>
      ) : null}

      {event.registration?.url ? (
        <a
          className="event-facts__register"
          href={event.registration.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Register for this event
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}
