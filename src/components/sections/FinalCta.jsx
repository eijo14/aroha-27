import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { EVENT_COUNT } from '../../lib/events.js';
import { eventInfo } from '../../lib/eventConfig.js';
import './FinalCta.css';

const EVENT_DETAILS = [
  eventInfo.datesConfirmed ? eventInfo.dateLabel : null,
  eventInfo.venue.confirmed ? eventInfo.venue.name : null,
]
  .filter(Boolean)
  .join(' · ');

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="final-cta__glow" aria-hidden="true">
        <span className="final-cta__orb final-cta__orb--a" />
        <span className="final-cta__orb final-cta__orb--b" />
      </div>
      <span className="final-cta__year" aria-hidden="true">
        {eventInfo.edition}
      </span>
      <Reveal className="container container--wide final-cta__inner">
        <Eyebrow tone="ink">The next chapter</Eyebrow>
        <h2 className="final-cta__title" id="final-cta-title">
          See you at {eventInfo.fullName}.
        </h2>
        <p className="final-cta__text">
          {EVENT_DETAILS ? `${EVENT_DETAILS}. ` : ''}Explore all {EVENT_COUNT} events in the{' '}
          {eventInfo.edition} lineup.
        </p>
        <ButtonLink to="/events" variant="ink">
          Explore events
        </ButtonLink>
      </Reveal>
    </section>
  );
}
