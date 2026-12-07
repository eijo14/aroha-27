import { DATES_TBA } from '../../data/site.js';
import { eventInfo } from '../../lib/eventConfig.js';
import { useEventPhase } from '../../hooks/useEventPhase.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import { KaleidoField } from '../ui/KaleidoField.jsx';
import { Countdown } from './Countdown.jsx';
import './DateAnnouncement.css';

const HEADINGS = {
  live: `${eventInfo.fullName} is live`,
  concluded: `${eventInfo.fullName} has concluded`,
};

export function DateAnnouncement() {
  const phase = useEventPhase(eventInfo);
  const heading =
    phase === 'unconfirmed'
      ? DATES_TBA
      : phase === 'upcoming'
        ? eventInfo.dateLabel
        : HEADINGS[phase];

  return (
    <section className="section section--ink-900 date-band" aria-labelledby="date-title">
      <KaleidoField className="date-band__field" />
      <div className="container date-band__grid">
        <Reveal className="date-band__lead">
          <Eyebrow>Dates</Eyebrow>
          <h2
            className={`date-band__value${phase === 'upcoming' ? ' date-band__value--date' : ''}`}
            id="date-title"
          >
            {heading}
          </h2>
          {eventInfo.venue.confirmed ? (
            <p className="date-band__venue">{eventInfo.venue.name}</p>
          ) : null}
        </Reveal>

        <Reveal className="date-band__note" delay={2}>
          {phase === 'upcoming' ? (
            <>
              <Countdown
                target={eventInfo.startAt}
                label={`Time until ${eventInfo.fullName} starts`}
              />
              <p className="date-band__copy">
                Counting down to {eventInfo.dateLabel}
                {eventInfo.venue.confirmed ? ` at ${eventInfo.venue.name}` : ''}.
              </p>
            </>
          ) : null}

          {phase === 'unconfirmed' ? (
            <p className="date-band__copy">The countdown begins the moment the dates are announced.</p>
          ) : null}

          {phase === 'live' ? (
            <p className="date-band__copy">
              The festival is underway. <TextLink to="/events">Explore the lineup</TextLink>.
            </p>
          ) : null}

          {phase === 'concluded' ? (
            <p className="date-band__copy">
              The edition has wrapped. <TextLink to="/events">Browse the lineup</TextLink>.
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
