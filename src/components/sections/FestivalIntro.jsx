import { SITE } from '../../data/site.js';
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
          <p className="intro__lede">{SITE.intro}</p>
          <p className="intro__text">
            The competitions, stages and rooms of AROHA sit side by side: a dance floor next to a
            console, a darkroom next to a debate. Walk between them and the pattern changes each time.
          </p>
          <TextLink to="/about">Why KALEIDOSCOPE</TextLink>
        </Reveal>
      </div>
    </section>
  );
}
