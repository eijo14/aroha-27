import { Mail, MapPin, MessageCircle, Phone, Instagram } from 'lucide-react';
import './SharedPages.css';

export default function Contact() {
  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><MessageCircle size={14} /> LET'S CONNECT</p><h1>Every great thing<br /><span className="gradient-word">starts with a hello.</span></h1><p>Need help with an event or want to know more about AROHA? Reach out through the contact channels below.</p></div>
    <div className="contact-grid">
      <a className="info-card contact-card" href="mailto:aroha@scmsgroup.org"><Mail /><span className="card-kicker">EMAIL US</span><h2>aroha@scmsgroup.org</h2><p>Send your questions to the AROHA team.</p></a>
      <a className="info-card contact-card" href="tel:+919072702398"><Phone /><span className="card-kicker">CALL US</span><h2>+91 9072702398</h2><p>Get in touch by phone.</p></a>
      <a className="info-card contact-card" href="https://www.instagram.com/aroha_2k26/" target="_blank" rel="noreferrer"><Instagram /><span className="card-kicker">FOLLOW THE MAGIC</span><h2>Instagram</h2><p>Follow the previous AROHA account for festival updates.</p></a>
      <a className="info-card contact-card" href="https://discord.gg/WTA3xUtHwT" target="_blank" rel="noreferrer"><MessageCircle /><span className="card-kicker">JOIN THE COMMUNITY</span><h2>Discord</h2><p>Join the AROHA community server.</p></a>
    </div>
    <section className="contact-location"><MapPin /><div><p className="eyebrow">REFERENCE VENUE ADDRESS</p><h2>SCMS School of Technology and Management</h2><p>Prathap Nagar, Muttom, Kochi</p><small>Address shown on the previous edition website; confirm the 2027 venue before publishing travel information.</small></div></section>
  </main>;
}
