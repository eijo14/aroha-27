import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/navigation.js';
import { EVENTS } from '../../data/events.js';
import { SITE } from '../../data/site.js';
import { CONTACT } from '../../data/contact.js';
import { KaleidoMark } from '../ui/KaleidoMark.jsx';
import { Marquee } from '../ui/Marquee.jsx';
import './SiteFooter.css';

const FOOTER_TICKER = EVENTS.map((event) => event.title);

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer__ticker">
        <Marquee items={FOOTER_TICKER} speed="slow" />
      </div>

      <div className="container container--wide site-footer__top">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__brand-link" aria-label="AROHA 2027 — home">
            <KaleidoMark variant="glyph" size={28} />
            <span>AROHA 2027</span>
          </Link>
          <p className="site-footer__theme">
            {SITE.theme} <span aria-hidden="true">·</span> {SITE.tagline}
          </p>
          <p className="site-footer__note">
            Explore the confirmed AROHA 2027 lineup, with supplied fees, prizes and coordinators. Festival
            dates and venue will be updated when officially announced.
          </p>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.title} className="site-footer__column" aria-label={`${column.title} navigation`}>
            <h2 className="site-footer__title">{column.title}</h2>
            <ul className="site-footer__links">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="site-footer__column">
          <h2 className="site-footer__title">Contact</h2>
          <ul className="site-footer__links">
            <li>
              <a className="site-footer__link" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a className="site-footer__link" href={`tel:${CONTACT.phoneHref}`}>
                {CONTACT.phone}
              </a>
            </li>
            {CONTACT.socials.map((social) => (
              <li key={social.id}>
                <a
                  className="site-footer__link site-footer__link--external"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.platform}
                  <ArrowUpRight size={13} aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="site-footer__caption">Contact channels are awaiting confirmation for 2027.</p>
        </div>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">
        <span>AROHA</span>
      </div>

      <div className="container container--wide site-footer__bottom">
        <p>© {year} AROHA.</p>
        <p className="site-footer__sig">KALEIDOSCOPE — every shade of you</p>
      </div>
    </footer>
  );
}
