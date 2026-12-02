import { SITE } from '../../data/site.js';
import { EVENTS } from '../../data/events.js';
import { DEPARTMENT_COUNT, EVENT_COUNT } from '../../lib/events.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { KaleidoMark } from '../ui/KaleidoMark.jsx';
import { Marquee } from '../ui/Marquee.jsx';
import './HomeHero.css';

const TICKER = EVENTS.map((event) => event.title);

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="aurora" aria-hidden="true">
        <span className="aurora__orb aurora__orb--a" />
        <span className="aurora__orb aurora__orb--b" />
        <span className="aurora__orb aurora__orb--c" />
      </div>
      <div className="grid-veil" aria-hidden="true" />

      <div className="container container--wide hero__inner">
        <div className="hero__copy">  
          <Eyebrow>SSTM Presents</Eyebrow>
          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line hero__title-line--spectrum">AROHA</span>
            <span className="hero__title-line hero__year">2027</span>
          </h1>
          <p className="hero__theme">
            <span className="hero__theme-word flicker-in">{SITE.theme}</span>
            <span className="hero__tagline">{SITE.tagline}</span>
          </p>
          <p className="hero__lede">
            A college cultural festival built from fragments — movement, sound, image and nerve, turned
            until a new pattern appears.
          </p>
          <div className="hero__actions">
            <ButtonLink to="/events">Explore events</ButtonLink>
            <ButtonLink to="/about" variant="secondary">
              About AROHA
            </ButtonLink>
          </div>
        </div>

        <div className="hero__mark kaleido-spin">
          <KaleidoMark size={520} />
        </div>

        <dl className="hero__meta">
          <div className="hero__meta-item">
            <dt>Edition</dt>
            <dd>AROHA 2027</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Lineup</dt>
            <dd>{EVENT_COUNT} events</dd>
          </div>
          <div className="hero__meta-item">
            <dt>Departments</dt>
            <dd>{DEPARTMENT_COUNT} organising departments</dd>
          </div>
        </dl>
      </div>

      <div className="hero__ticker">
        <Marquee items={TICKER} />
      </div>
    </section>
  );
}
