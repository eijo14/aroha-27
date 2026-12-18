import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { eventInfo, institutionInfo } from '../lib/eventConfig.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Eyebrow } from '../components/ui/Eyebrow.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { InstitutionalSeals } from '../components/ui/InstitutionalSeals.jsx';
import './About.css';

const DESCRIPTION = `AROHA is a Inter Collegiate International UG Fest. The ${eventInfo.edition} edition brings different fragments of campus talent together into one programme.`;

const PRINCIPLES = [
  {
    id: 'discover',
    title: 'Discover',
    text: 'Find new interests, new ideas and new ways to see the world, usually by wandering into a room you did not plan to visit.',
  },
  {
    id: 'create',
    title: 'Create',
    text: 'Give imagination room to become something real: a set, a reel, a routine, a prototype, a photograph.',
  },
  {
    id: 'belong',
    title: 'Belong',
    text: 'Celebrate individuality while being part of something shared. The pattern only appears because every fragment is there.',
  },
];

export default function AboutPage() {
  useDocumentMeta({ title: 'About', description: DESCRIPTION });

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A festival of fragments."
        intro={`AROHA is a Inter Collegiate International UG Fest. The ${eventInfo.edition} edition gathers movement, sound, image and nerve into one programme.`}
      />

      <section className="section about-story" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <div className="about-story__aside">
            <Eyebrow>The idea</Eyebrow>
            <h2 className="about-story__title" id="about-story-title">
              How the pieces fit together.
            </h2>
          </div>

          <div className="about-story__prose">
            <p className="about-story__lede">
              AROHA does not invent its colours; it gathers them. Move through the programme and the same
              fragments fall into a different pattern: familiar pieces, a new picture.
            </p>
            <p>
              That is the idea behind {eventInfo.fullName}. The festival is made of separate things: a dance floor
              and a console, a darkroom and a debate, a stage and a food court. None of them means much on its
              own. Held up together, they become the festival.
            </p>
            <p>
              The festival is also a way of describing the people in it. Every participant brings a different
              shade of themselves, and the programme only works because those shades sit side by side.
            </p>
            <p className="about-story__quote">“{eventInfo.tagline}”</p>
            <p className="about-story__attribution">{eventInfo.fullName}</p>
          </div>
        </div>
      </section>

      <section className="section section--ink-900 about-principles" aria-labelledby="principles-title">
        <div className="container">
          <SectionHeading id="principles-title" eyebrow="What it is for" title="Discover. Create. Belong." />
          <ol className="about-principles__list">
            {PRINCIPLES.map((principle, index) => (
              <li className="principle" key={principle.id}>
                <span className="principle__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="principle__title">{principle.title}</h3>
                <p className="principle__text">{principle.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Institutional credit. This is the page's one light surface, chosen so
          the original seals (dark ink) stay legible without a backing plate. */}
      <section
        className="section section--paper about-institution"
        aria-labelledby="about-institution-title"
      >
        <div className="container about-institution__grid">
          <div className="about-institution__lead">
            <Eyebrow>{institutionInfo.creditLabel}</Eyebrow>
            <h2 className="about-institution__title" id="about-institution-title">
              {institutionInfo.name}
            </h2>
            {institutionInfo.anniversary.active ? (
              <p className="about-institution__anniversary">
                {institutionInfo.anniversary.text}
              </p>
            ) : null}
          </div>

          <InstitutionalSeals
            variant="light"
            size="lg"
            className="about-institution__seals"
          />
        </div>
      </section>
    </>
  );
}
