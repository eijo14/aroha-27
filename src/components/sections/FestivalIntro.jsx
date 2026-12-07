import { eventInfo } from '../../lib/eventConfig.js';
import { CATEGORY_COUNT } from '../../lib/events.js';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { TextLink } from '../ui/TextLink.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import './FestivalIntro.css';

export function FestivalIntro() {
  return (
    <section className="section intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <Reveal className="intro__aside">
          <Eyebrow>The idea</Eyebrow>
          <h2 className="intro__title" id="intro-title">
            Many fragments.
            <br />
            One pattern.
          </h2>
        </Reveal>

        <Reveal className="intro__body" delay={2}>
          <p className="intro__lede">{eventInfo.intro}</p>
          <p className="intro__text">
            A dance floor and a darkroom. A console and a debate. For a few days AROHA holds them all
            in one programme.
          </p>
          <p className="intro__text">
            {CATEGORY_COUNT} categories, one pattern. Every entrant brings a different fragment, and the
            festival is what happens when they are held together.
          </p>
          <TextLink to="/about">Why AROHA</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
