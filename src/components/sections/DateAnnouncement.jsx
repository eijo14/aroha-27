import { SITE } from '../../data/site.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './DateAnnouncement.css';

export function DateAnnouncement() {
  const { dates } = SITE;

  return (
    <section className="section section--ink-900 date-band" aria-labelledby="date-title">
      <div className="container date-band__grid">
        <Reveal className="date-band__lead">
          <Eyebrow>Dates</Eyebrow>
          <h2 className="date-band__value" id="date-title">
            {dates.confirmed ? 'The dates are set' : 'To be announced'}
          </h2>
        </Reveal>

        <Reveal className="date-band__note" delay={2}>
          <p className="date-band__copy">
            The 2027 dates have not been confirmed. When the organisers announce them, they will appear
            here first. No countdown runs until then.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
