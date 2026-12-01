import { useDocumentMeta } from '../hooks/useDocumentMeta.js';
import { SITE } from '../data/site.js';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Eyebrow } from '../components/ui/Eyebrow.jsx';
import { SectionHeading } from '../components/ui/SectionHeading.jsx';
import { StatusNotice } from '../components/ui/StatusNotice.jsx';
import './About.css';

const DESCRIPTION =
  'AROHA is a college cultural festival. The 2027 edition takes KALEIDOSCOPE as its identity: fragments of talent arranged into one pattern.';

const PRINCIPLES = [
  {
    id: 'discover',
    title: 'Discover',
    text: 'Find new interests, new ideas and new ways to see the world — usually by wandering into the room you did not plan to visit.',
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
        intro="AROHA is a college cultural festival. The 2027 edition borrows its identity from the kaleidoscope: different pieces, held to the light, rearranged into something you have not seen before."
      />

      <section className="section about-story" aria-labelledby="about-story-title">
        <div className="container about-story__grid">
          <div className="about-story__aside">
            <Eyebrow>The idea</Eyebrow>
            <h2 className="about-story__title" id="about-story-title">
              What a kaleidoscope actually does.
            </h2>
            <span className="about-story__stack" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </span>
          </div>

          <div className="about-story__prose">
            <p className="about-story__lede">
              A kaleidoscope does not invent its colours. It rearranges them. Turn the tube and the same
              fragments fall into a different pattern — familiar pieces, unrecognisable picture.
            </p>
            <p>
              That is the idea behind {SITE.fullName}. The festival is made of separate things: a dance floor
              and a console, a darkroom and a debate, a stage and a food court. None of them means much on its
              own. Held up together, they become the festival.
            </p>
            <p>
              {SITE.theme} is also a way of describing the people in it. Every participant brings a different
              shade of themselves — and the programme only works because those shades sit side by side.
            </p>
            <p className="about-story__quote">“{SITE.tagline}”</p>
            <p className="about-story__attribution">{SITE.theme}, 2027</p>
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

      <section className="section about-status" aria-label="Programme status">
        <div className="container">
          <StatusNotice variant="awaiting">
            Organiser names, the 2027 dates, venue and programme details are published once the committee
            confirms them. This page describes the festival's identity only — no dates, results or figures are
            claimed here.
          </StatusNotice>
        </div>
      </section>
    </>
  );
}
