import { SCHEDULE } from '../data/schedule.js';
import { EVENTS } from '../data/events.js';
import { getEvent } from '../lib/events.js';
import { eventInfo } from '../lib/eventConfig.js';
import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import './Schedule.css';

const DESCRIPTION = eventInfo.datesConfirmed
  ? `The ${eventInfo.fullName} timetable for ${eventInfo.dateLabel}. Only confirmed sessions are listed.`
  : `The ${eventInfo.fullName} timetable is published once dates and venues are confirmed. The page currently lists no sessions.`;

function formatDay(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function groupByDay(entries) {
  const sorted = [...entries].sort((a, b) =>
    a.date === b.date ? a.start.localeCompare(b.start) : a.date.localeCompare(b.date),
  );
  const groups = [];

  sorted.forEach((entry) => {
    const last = groups[groups.length - 1];
    if (last && last.date === entry.date) {
      last.entries.push(entry);
    } else {
      groups.push({ date: entry.date, entries: [entry] });
    }
  });

  return groups;
}

export default function SchedulePage() {
  useDocumentMeta({ title: 'Schedule', description: DESCRIPTION });

  const groups = groupByDay(SCHEDULE);

  return (
    <>
      <PageHeader
        eyebrow="Running order"
        title="Schedule"
        intro={
          eventInfo.datesConfirmed
            ? `Days, times and venues appear here as the ${eventInfo.dateLabel} timetable is published.`
            : 'Days, times and venues appear here once the organisers publish the confirmed timetable.'
        }
      />

      <section className="section schedule-page" aria-label="Festival schedule">
        <div className="container">
          {SCHEDULE.length === 0 ? (
            <EmptyState
              eyebrow="Not published"
              title="The timetable isn't out yet."
              action={<ButtonLink to="/events">Explore events</ButtonLink>}
            >
              {eventInfo.datesConfirmed
                ? `The ${eventInfo.fullName} timetable is being finalised. Every session will show its day, start time and venue here.`
                : `The timetable is published once the ${eventInfo.edition} dates are confirmed. Every session will show its day, start time and venue here.`}
            </EmptyState>
          ) : (
            <>
              <div className="schedule-page__days">
                {groups.map((group) => (
                  <section className="schedule-day" key={group.date} aria-label={formatDay(group.date)}>
                    <h2 className="schedule-day__date">{formatDay(group.date)}</h2>
                    <ol className="schedule-day__rows">
                      {group.entries.map((entry) => {
                        const event = getEvent(entry.eventId);
                        return (
                          <li className="schedule-row" key={entry.id}>
                            <span className="schedule-row__time">
                              {entry.start}
                              {entry.end ? `–${entry.end}` : ''}
                            </span>
                            <span className="schedule-row__title">
                              {event ? event.title : 'Event to be confirmed'}
                            </span>
                            <span className="schedule-row__venue">
                              {entry.stage ? `${entry.venueId} · ${entry.stage}` : entry.venueId}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                ))}
              </div>
              <p className="schedule-page__note">
                {EVENTS.length} events are published in the lineup; only sessions with a confirmed date, time
                and venue are listed here.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
