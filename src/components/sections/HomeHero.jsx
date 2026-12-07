import { EVENTS } from '../../data/events.js';
import { CATEGORY_COUNT, EVENT_COUNT } from '../../lib/events.js';
import { eventInfo } from '../../lib/eventConfig.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { Marquee } from '../ui/Marquee.jsx';
import { KaleidoField } from '../ui/KaleidoField.jsx';
import arohaLogo from '../../images/aroha-2027.png';
import './HomeHero.css';

const TICKER = EVENTS.map((event) => event.title);

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <KaleidoField className="hero__field" />
      <div className="container hero__inner">
        <Eyebrow>SSTM Presents</Eyebrow>

        <div className="hero__mark">
          <h1 className="hero__title" id="hero-title">
            <img
              className="hero__logo"
              src={arohaLogo}
              alt={eventInfo.fullName}
            />
          </h1>
        </div>

        <div className="hero__actions">
          <ButtonLink to="/events">Explore events</ButtonLink>
          <ButtonLink to="/about" variant="secondary">
            About AROHA
          </ButtonLink>
        </div>

        <dl className="hero__meta">
          <div className="hero__meta-item">
            <dt>Edition</dt>
            <dd>{eventInfo.fullName}</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Lineup</dt>
            <dd>{EVENT_COUNT} events · {eventInfo.edition} lineup</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Categories</dt>
            <dd>{CATEGORY_COUNT} categories</dd>
          </div>
        </dl>
      </div>

      <div className="hero__ticker">
        <Marquee items={TICKER} />
      </div>
    </section>
  );
}
