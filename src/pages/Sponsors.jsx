import { Handshake, Sparkles } from 'lucide-react';
import './SharedPages.css';

export default function Sponsors() {
  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><Sparkles size={14} /> THE PEOPLE BEHIND THE POSSIBILITIES</p><h1>Good things<br /><span className="gradient-word">come together.</span></h1><p>AROHA is made possible by people and organisations who believe in creativity, culture and community.</p></div>
    <section className="empty-state"><div className="empty-icon"><Handshake size={26} /></div><p className="eyebrow">PARTNERS & SUPPORTERS</p><h2>Our partners will<br /><span className="gradient-word">be announced soon.</span></h2><p>The previous edition website did not expose sponsor details. Official AROHA 2027 partner names and logos will appear here once confirmed.</p></section>
  </main>;
}
