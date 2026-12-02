import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { EVENT_COUNT } from '../../lib/events.js';
import './FinalCta.css';

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="final-cta__glow" aria-hidden="true">
        <span className="final-cta__orb final-cta__orb--a" />
        <span className="final-cta__orb final-cta__orb--b" />
      </div>
      <span className="final-cta__year" aria-hidden="true">
        2027
      </span>
      <Reveal className="container container--wide final-cta__inner">
        <Eyebrow tone="ink">The next chapter</Eyebrow>
        <h2 className="final-cta__title" id="final-cta-title">
          See you in the kaleidoscope.
        </h2>
        <p className="final-cta__text">
          The 2027 dates and venue will be shared when confirmed. In the meantime, explore all {EVENT_COUNT}{' '}
          events in the announced lineup.
        </p>
        <ButtonLink to="/events" variant="ink">
          Explore events
        </ButtonLink>
      </Reveal>
    </section>
  );
}
