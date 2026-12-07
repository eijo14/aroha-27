import { eventInfo } from '../../lib/eventConfig.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './AboutPreview.css';

export function AboutPreview() {
  return (
    <section className="section section--paper about-preview" aria-labelledby="about-preview-title">
      <div className="container about-preview__grid">
        <Reveal className="about-preview__mark">
          <span className="about-preview__word" aria-hidden="true">
            EVERY
            <br />
            SHADE
          </span>
          <span className="about-preview__stack" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </Reveal>

        <Reveal className="about-preview__copy" delay={2}>
          <Eyebrow tone="ink">About AROHA</Eyebrow>
          <h2 className="about-preview__title" id="about-preview-title">
            Different by nature. Brilliant together.
          </h2>
          <p>
            AROHA is a college cultural festival: a few days when the campus gives itself over to
            competitions, stages, rooms and noise. The {eventInfo.edition} edition brings all of it together
            under one identity.
          </p>
          <p>
            No two perspectives are the same. No two creative journeys look alike. The festival is a space
            to bring those differences together.
          </p>
          <TextLink to="/about">Read the festival story</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
