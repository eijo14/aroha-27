import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, AudioLines, Camera, Drama, Palette, Sparkles, Star, Ticket } from 'lucide-react';
import './Home.css';

const attractions = [
  { icon: Sparkles, name: 'The Neon Midway', detail: 'Classic carnival games with a futuristic twist. Test your skill and win exclusive SCMS merch.' },
  { icon: Drama, name: 'Under the Big Top', detail: 'The main stage, featuring student performances and the energy of the festival.' },
  { icon: Ticket, name: 'The Food Court', detail: 'From cotton candy clouds to spicy street food, fuel your day with the best eats around.' },
];
const pillars = [
  { icon: AudioLines, name: 'Sound', detail: 'Find your rhythm. Own the stage.' },
  { icon: Drama, name: 'Performance', detail: 'Stories, movement and expression.' },
  { icon: Palette, name: 'Creation', detail: 'Make something only you can.' },
  { icon: Camera, name: 'Moments', detail: 'The memories behind the magic.' },
];

export default function Home() {
  return <div className="home">
    <section className="hero">
      <div className="hero-grid" /><div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="hero-content">
        <div className="hero-kicker"><span className="live-dot" /> THE CULTURAL CELEBRATION <span className="kicker-line" /></div>
        <h1>EVERY SHADE<br />OF <span className="gradient-word">YOU.</span></h1>
        <p className="hero-theme"><Sparkles size={17} /> AROHA 2027 <span>presents</span> KALEIDOSCOPE</p>
        <p className="hero-copy">Welcome to AROHA. A thousand colours, a thousand stories, one place to let it all shine. Come to participate, perform, explore and cheer. Let's make it a celebration to remember.</p>
        <div className="hero-actions"><Link to="/events" className="button-primary">Explore the events <ArrowUpRight size={17} /></Link><a className="button-ghost" href="https://drive.google.com/file/d/1j2VPlR7Fvd2dPiph8XWNa4-BMPfuu10U/view?usp=drive_link" target="_blank" rel="noreferrer">View previous brochure <ArrowUpRight size={16} /></a></div>
        <div className="hero-footnote"><span>01 / A NEW PERSPECTIVE</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
      </div>
      <div className="prism-art" aria-hidden="true"><div className="prism-ring ring-one" /><div className="prism-ring ring-two" /><div className="prism-ring ring-three" /><div className="prism-core"><div className="core-star">✳</div><span>KALEIDO<br />SCOPE</span></div><div className="prism-chip chip-a">CREATE</div><div className="prism-chip chip-b">EXPRESS</div><div className="prism-chip chip-c">CELEBRATE</div><span className="sparkle s-one">✦</span><span className="sparkle s-two">✧</span><span className="sparkle s-three">✳</span></div>
      <div className="hero-bottom-line" />
    </section>

    <section className="intro-section content-width">
      <div className="section-index">01 <span>— THE WELCOME</span></div>
      <div className="intro-copy"><p className="eyebrow">LET'S MAKE IT MEMORABLE</p><h2>One festival.<br /><span className="muted-heading">Infinite perspectives.</span></h2><p>AROHA brings together students, talents and ideas for a shared celebration. Whether you're on stage, behind the scenes or cheering from the crowd, there's a place for you here. Wishing every participant the very best!</p><Link to="/about" className="text-link">The story behind AROHA <ArrowUpRight size={16} /></Link></div>
      <div className="intro-stamp"><Star size={22} /><span>MAKE<br />YOUR<br />MOMENT</span></div>
    </section>

    <section className="attractions-section content-width">
      <div className="section-heading"><div><p className="eyebrow">OUR ATTRACTIONS</p><h2>More than a <span className="gradient-word">stage.</span></h2></div><p>Games, performances and food.<br />There's a little something for everyone.</p></div>
      <div className="attraction-grid">{attractions.map(({ icon: Icon, name, detail }, i) => <article className="attraction-card" key={name}><span className="attraction-number">0{i + 1}</span><Icon size={25} /><h3>{name}</h3><p>{detail}</p></article>)}</div>
    </section>

    <section className="pillars-section content-width">
      <div className="section-heading"><div><p className="eyebrow">A WORLD OF POSSIBILITIES</p><h2>Find your <span className="gradient-word">colour.</span></h2></div><p>Different forms of expression.<br />One unforgettable canvas.</p></div>
      <div className="pillar-grid">{pillars.map(({ icon: Icon, name, detail }, i) => <article className={'pillar-card pillar-' + (i + 1)} key={name}><div className="pillar-top"><span>0{i + 1}</span><Icon size={23} /></div><h3>{name}</h3><p>{detail}</p><span className="pillar-arrow">↗</span></article>)}</div>
    </section>

    <section className="home-cta"><div className="cta-orbit" /><p className="eyebrow">YOUR MOMENT STARTS HERE</p><h2>Ready to see<br /><span className="gradient-word">every colour?</span></h2><p>Explore the events and discover your place in AROHA.</p><Link to="/events" className="button-primary">Discover the events <ArrowUpRight size={17} /></Link></section>
  </div>;
}
