import { SITE } from '../../data/site.js';
import { EVENT_COUNT } from '../../lib/events.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { KaleidoMark } from '../ui/KaleidoMark.jsx';
import './HomeHero.css';

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__lines" aria-hidden="true" />
      <div className="container container--wide hero__inner">
        <div className="hero__copy">
          <Eyebrow>KALEIDOSCOPE · 2027 edition</Eyebrow>
          <h1 className="hero__title" id="hero-title">
            <span>AROHA</span> <span className="hero__year">2027</span>
          </h1>
          <p className="hero__theme">
            <span className="hero__theme-word">{SITE.theme}</span>
            <span className="hero__tagline">{SITE.tagline}</span>
          </p>
          <p className="hero__lede">
            A college cultural festival built from fragments — movement, sound, image and nerve, turned
            until a new pattern appears.
          </p>
          <div className="hero__actions">
            <ButtonLink to="/events">Explore events</ButtonLink>
          </div>
        </div>

        <div className="hero__mark">
          <KaleidoMark size={520} />
        </div>

        <dl className="hero__meta">
          <div className="hero__meta-item">
            <dt>Dates</dt>
            <dd>To be announced</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Lineup</dt>
            <dd>{EVENT_COUNT} events · 2026 edition</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Venue</dt>
            <dd>Awaiting confirmation</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
