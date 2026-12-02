import { ATTRACTIONS } from '../../data/attractions.js';
import { Badge } from '../ui/Badge.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './AttractionsStrip.css';

export function AttractionsStrip() {
  if (ATTRACTIONS.length === 0) return null;

  return (
    <section className="section attractions" aria-labelledby="attractions-title">
      <div className="container">
        <SectionHeading
          id="attractions-title"
          eyebrow="Around the festival"
          title="More than a stage."
          aside={<Badge tone="violet">Previous edition</Badge>}
        />

        <Reveal as="ol" className="attractions__list" delay={1}>
          {ATTRACTIONS.map((attraction, index) => (
            <li className="attraction" key={attraction.id}>
              <span className="attraction__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="attraction__name">{attraction.name}</h3>
              <p className="attraction__text">{attraction.description}</p>
            </li>
          ))}
        </Reveal>

        <p className="attractions__note">
          These attractions ran at the 2026 edition. The 2027 attractions have not been confirmed.
        </p>
      </div>
    </section>
  );
}
