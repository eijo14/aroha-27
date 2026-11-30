// Individual event details page. Event copy is sourced from the previous-edition reference list.
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { EVENTS } from '../data/events.js';
import './SharedPages.css';

export default function EventDetails() {
  const { id } = useParams();
  const event = EVENTS.find((item) => item.id === id);

  if (!event) {
    return <main className="inner-page"><section className="empty-state"><p className="eyebrow">AROHA EVENTS</p><h2>Event not found.</h2><Link to="/events" className="text-link"><ArrowLeft size={16} /> Back to all events</Link></section></main>;
  }

  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><Sparkles size={14} /> {event.category}</p><h1>{event.title}</h1><p>{event.description}</p></div>
    <div className="archive-note"><Sparkles size={18} /><p>This description is from the previous AROHA edition. Dates, rules, venue and registration details for AROHA 2027 will be added after official confirmation.</p></div>
    <Link to="/events" className="text-link"><ArrowLeft size={16} /> Back to all events</Link>
  </main>;
}
