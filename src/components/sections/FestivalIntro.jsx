import { eventInfo } from '../../lib/eventConfig.js';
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
          <span className="intro__stack" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </Reveal>

        <Reveal className="intro__body" delay={2}>
          <p className="intro__lede">{eventInfo.intro}</p>
          <p className="intro__text">
            From the rhythm of the dance floor to the intensity of the stage, from creative expression to fierce competition — AROHA brings different worlds together under one roof.
          </p>
          <p className="intro__text">
            Different talents. Different passions. One celebration.
          </p>
          <TextLink to="/about">Why AROHA</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
