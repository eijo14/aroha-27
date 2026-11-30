import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import './SharedPages.css';
export default function NotFound(){return <main className="inner-page not-found-page"><section className="empty-state"><div className="empty-icon"><Sparkles size={26}/></div><p className="eyebrow">404 / WRONG TURN</p><h1>Looks like this<br/><span className="gradient-word">colour doesn't exist.</span></h1><p>The page you're looking for may have moved or doesn't exist.</p><Link to="/" className="button-primary"><ArrowLeft size={16}/> Back to home</Link></section></main>}