import { FOOTER_LINKS, SITE } from '../data/nav.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-name">{SITE.name}</span>
          <p className="footer-tagline">{SITE.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul className="footer-list">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href} className="footer-item">
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
