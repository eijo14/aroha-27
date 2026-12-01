import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENT_COUNT, getCategory, getEventInitials, getFeaturedEvents } from '../../lib/events.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './FeaturedEvents.css';

export function FeaturedEvents() {
  const events = getFeaturedEvents(6);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = events[activeIndex] ?? events[0];
  const activeCategory = getCategory(active.categoryId);

  return (
    <section className="section featured" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeading
          id="featured-title"
          eyebrow="Programme"
          title="Six from the 2026 lineup."
          aside={<TextLink to="/events">All {EVENT_COUNT} events</TextLink>}
        />

        <Reveal className="featured__grid" delay={1}>
          <ol className="featured__list">
            {events.map((event, index) => {
              const category = getCategory(event.categoryId);

              return (
                <li key={event.id}>
                  <Link
                    to={`/events/${event.id}`}
                    className="event-row"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                  >
                    <span className="event-row__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="event-row__title">{event.title}</span>
                    <span className="event-row__category">{category.label}</span>
                    <ArrowRight className="event-row__arrow" size={18} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>

          <div
            className={`featured__preview tone-${activeCategory.tone}`}
            aria-hidden="true"
            key={active.id}
          >
            <span className="featured__preview-initial">{getEventInitials(active.title)}</span>
            <span className="featured__preview-category">{activeCategory.label}</span>
            <span className="featured__preview-edition">Edition {active.edition}</span>
          </div>
        </Reveal>

        <p className="featured__note">
          Every event listed is from the 2026 edition and awaits confirmation for 2027. Rules, team sizes
          and prizes were not published and are shown as awaiting information on each event page.
        </p>
      </div>
    </section>
  );
}
