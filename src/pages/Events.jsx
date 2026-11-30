import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Sparkles } from 'lucide-react';
import { EVENTS } from '../data/events.js';
import './SharedPages.css';

export default function Events() {
  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><Sparkles size={14} /> THE LINEUP</p><h1>Made to be<br /><span className="gradient-word">experienced.</span></h1><p>From dance and music to gaming, photography and creative challenges, explore the competitions featured in the previous AROHA edition.</p></div>
    <div className="archive-note"><CalendarDays size={18} /><p><strong>Previous edition programme</strong><br />These 15 event names and descriptions are carried over from the AROHA 2026 reference website. The final AROHA 2027 lineup, registrations and event rules will be announced separately.</p></div>
    {EVENTS.length ? <div className="event-grid">{EVENTS.map(event => <Link className="info-card event-card" key={event.id} to={'/events/' + event.id}><span className="card-kicker">{event.category || 'AROHA EVENT'}</span><h2>{event.title}</h2><p>{event.description}</p><span className="card-link">Explore event <ArrowUpRight size={15} /></span></Link>)}</div> : <section className="empty-state"><div className="empty-icon"><CalendarDays size={26} /></div><p className="eyebrow">THE STAGE IS BEING SET</p><h2>The lineup is<br /><span className="gradient-word">taking shape.</span></h2><p>Confirmed event announcements will appear here. Check back soon for the full AROHA 2027 lineup.</p></section>}
  </main>;
}
