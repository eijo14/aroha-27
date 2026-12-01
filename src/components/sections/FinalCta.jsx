import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import './FinalCta.css';

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <span className="final-cta__year" aria-hidden="true">
        2027
      </span>
      <div className="container container--wide final-cta__inner">
        <Eyebrow tone="ink">The next chapter</Eyebrow>
        <h2 className="final-cta__title" id="final-cta-title">
          See you in the kaleidoscope.
        </h2>
        <p className="final-cta__text">
          The 2027 dates, venue and lineup are announced as they are confirmed. The festival programme is
          already here to explore.
        </p>
        <ButtonLink to="/events" variant="ink">
          Explore events
        </ButtonLink>
      </div>
    </section>
  );
}
