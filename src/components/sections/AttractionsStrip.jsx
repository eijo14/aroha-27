import { ATTRACTIONS } from '../../data/attractions.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './AttractionsStrip.css';

export function AttractionsStrip() {
  if (ATTRACTIONS.length === 0) return null;

  return (
    <section className="section attractions" aria-labelledby="attractions-title">
      <div className="container attractions__inner">
        <Reveal className="attractions__head">
          <Eyebrow>Around the festival</Eyebrow>
          <h2 className="attractions__title" id="attractions-title">
            More than a stage.
          </h2>
          <p className="attractions__lead">
            Between competitions the campus keeps moving: games, a main stage and a food court held open
            for the length of the festival.
          </p>
        </Reveal>

        <Reveal as="ol" className="attractions__list" delay={1}>
          {ATTRACTIONS.map((attraction, index) => (
            <li className="attraction" key={attraction.id}>
              <span className="attraction__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="attraction__body">
                <h3 className="attraction__name">{attraction.name}</h3>
                <p className="attraction__text">{attraction.description}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
