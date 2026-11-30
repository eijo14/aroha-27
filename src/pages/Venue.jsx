import { MapPin } from 'lucide-react';
import './SharedPages.css';

export default function Venue() {
  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><MapPin size={14} /> FIND YOUR WAY</p><h1>All roads lead<br /><span className="gradient-word">to the celebration.</span></h1><p>Venue and travel information for AROHA will be collected here.</p></div>
    <section className="story-panel venue-panel"><div className="story-symbol"><MapPin size={56} /></div><div><p className="eyebrow">PREVIOUS EDITION LOCATION</p><h2>SCMS School of Technology and Management</h2><p>Prathap Nagar, Muttom, Kochi</p><p>The 2026 reference website listed this campus as the festival location. The AROHA 2027 venue is not confirmed here yet, so please wait for the official announcement before planning travel.</p></div></section>
  </main>;
}
