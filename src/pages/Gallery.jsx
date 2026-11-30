import { Camera, Image as ImageIcon } from 'lucide-react';
import { GALLERY } from '../data/gallery.js';
import './SharedPages.css';

export default function Gallery() {
  return <main className="inner-page">
    <div className="page-hero"><p className="eyebrow"><Camera size={14} /> THROUGH THE LENS</p><h1>Memories of<br /><span className="gradient-word">AROHA.</span></h1><p>Relive the magic of the grand carnival. A place for the colour, creativity and moments that stay with us.</p></div>
    {GALLERY.length ? <div className="gallery-grid">{GALLERY.map(item => <figure className="gallery-item" key={item.id}><img src={item.image} alt={item.alt || item.title} /><figcaption>{item.title}</figcaption></figure>)}</div> : <section className="empty-state"><div className="empty-icon"><ImageIcon size={26} /></div><p className="eyebrow">FRAME BY FRAME</p><h2>The next chapter<br /><span className="gradient-word">is waiting to be captured.</span></h2><p>Festival photographs and highlights will be added here as official AROHA 2027 media becomes available.</p></section>}
  </main>;
}
