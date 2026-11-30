import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Gamepad2, Music2, Utensils, MapPin, Mail, Phone, Ticket, Sparkles } from 'lucide-react';
import './Home.css';

const attractions = [
  { icon: Gamepad2, name: 'The Neon Midway', detail: 'Classic carnival games with a futuristic twist. Test your skill and win exclusive SCMS merch.' },
  { icon: Music2, name: 'Under the Big Top', detail: 'The main stage featuring student performances.' },
  { icon: Utensils, name: 'The Food Court', detail: 'From cotton candy clouds to spicy street food, fuel your day with the best eats in town.' },
];

export default function Home() {
  return <div className="home">
    <section className="hero">
      <div className="hero-grid" /><div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="hero-content">
        <div className="hero-kicker"><span className="live-dot" /> THE GRAND CARNIVAL AT SCMS <span className="kicker-line" /></div>
        <h1>WELCOME TO<br /><span className="gradient-word">AROHA 2027.</span></h1>
        <p className="hero-theme"><Sparkles size={17} /> KALEIDOSCOPE <span>— EVERY SHADE OF YOU</span></p>
        <p className="hero-copy">Welcome all to AROHA 2027! Hoping all will have an awesome experience while participating and watching the program. Wishing all the best for the participants!</p>
        <p className="hero-highlight">LET'S MAKE AROHA 2027 A MEMORABLE FEST OF ALL TIME</p>
        <div className="hero-actions"><Link to="/events" className="button-primary">View events <ArrowUpRight size={17} /></Link><a className="button-ghost" href="https://drive.google.com/file/d/1j2VPlR7Fvd2dPiph8XWNa4-BMPfuu10U/view?usp=drive_link" target="_blank" rel="noreferrer">View brochure <ArrowUpRight size={16} /></a></div>
        <div className="hero-footnote"><span>AROHA 2027 / KALEIDOSCOPE</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
      </div>
      <div className="prism-art" aria-hidden="true"><div className="prism-ring ring-one" /><div className="prism-ring ring-two" /><div className="prism-ring ring-three" /><div className="prism-core"><div className="core-star">✳</div><span>KALEIDO<br />SCOPE</span></div><div className="prism-chip chip-a">CREATE</div><div className="prism-chip chip-b">EXPRESS</div><div className="prism-chip chip-c">CELEBRATE</div><span className="sparkle s-one">✦</span><span className="sparkle s-two">✧</span><span className="sparkle s-three">✳</span></div>
      <div className="hero-bottom-line" />
    </section>

    <section className="event-date-section content-width">
      <div><p className="eyebrow">THE GRAND DAY BEGINS IN...</p><h2>Something unforgettable<br /><span className="gradient-word">is on the way.</span></h2></div>
      <div className="date-card"><span className="date-card-label">AROHA 2027 FESTIVAL DATE</span><strong>TO BE ANNOUNCED</strong><span className="date-card-note">Stay tuned for the official announcement</span></div>
    </section>

    <section className="attractions-section content-width">
      <div className="section-heading"><div><p className="eyebrow">OUR ATTRACTIONS</p><h2>Explore the <span className="gradient-word">carnival.</span></h2></div><p>Games, performances and food.<br />There's something for everyone.</p></div>
      <div className="attraction-grid">{attractions.map(({ icon: Icon, name, detail }, i) => <article className="attraction-card" key={name}><span className="attraction-number">0{i + 1}</span><Icon size={25} /><h3>{name}</h3><p>{detail}</p></article>)}</div>
    </section>

    <section className="carnival-pass-section content-width">
      <div className="pass-art"><div className="pass-top"><span>AROHA 2027</span><span>KALEIDOSCOPE</span></div><div className="pass-main"><Ticket size={34} /><p className="eyebrow">CARNIVAL PASS</p><h2>ADMIT<br /><span className="gradient-word">ONE.</span></h2><p>Many colours. One celebration.</p></div><div className="pass-bottom"><span>SCMS CAMPUS</span><span>KOCHI · INDIA</span></div></div>
      <div className="pass-copy"><p className="eyebrow">YOUR INVITATION</p><h2>Be part of<br /><span className="gradient-word">the celebration.</span></h2><p>Come participate, watch, cheer and experience the carnival. Your place in AROHA is waiting.</p><Link to="/events" className="button-primary">VIEW EVENTS <ArrowUpRight size={17} /></Link></div>
    </section>

    <section className="home-contact content-width">
      <div><p className="eyebrow">CONNECT WITH US</p><h2>Need to know<br /><span className="gradient-word">more?</span></h2><Link to="/contact" className="text-link">All contact details <ArrowUpRight size={16} /></Link></div>
      <div className="home-contact-details"><a href="mailto:aroha@scmsgroup.org"><Mail size={18} /><span><small>EMAIL</small>aroha@scmsgroup.org</span></a><a href="tel:+919072702398"><Phone size={18} /><span><small>PHONE</small>+91 9072702398</span></a><div><MapPin size={18} /><span><small>LOCATION — PREVIOUS EDITION</small>SCMS School of Technology and Management<br />Prathap Nagar, Muttom, Kochi</span></div></div>
    </section>
    <p className="home-source-note">Contact and campus details are carried forward from the previous AROHA website and should be reconfirmed for 2027.</p>
  </div>;
}
