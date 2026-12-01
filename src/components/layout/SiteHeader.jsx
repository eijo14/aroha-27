import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PRIMARY_CTA } from '../../data/navigation.js';
import { KaleidoMark } from '../ui/KaleidoMark.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import './SiteHeader.css';

export function SiteHeader() {
  const [menuPath, setMenuPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  // The menu is tied to the route it was opened on, so navigation closes it
  // without a state-syncing effect.
  const open = menuPath === pathname;
  const setOpen = (next) => setMenuPath(next ? pathname : null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    document.body.classList.add('is-locked');
    const panel = panelRef.current;
    const focusable = panel ? Array.from(panel.querySelectorAll('a[href], button:not([disabled])')) : [];
    focusable[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuPath(null);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setMenuPath(null);

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container container--wide site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="AROHA 2027 — home">
          <KaleidoMark variant="glyph" size={26} className="site-header__mark" />
          <span className="site-header__brand-text">
            AROHA <span>2027</span>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Main">
          <ul className="site-header__links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="site-header__link"
                  aria-current={isActive(link.to) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <ButtonLink to={PRIMARY_CTA.to} className="site-header__cta">
            {PRIMARY_CTA.label}
          </ButtonLink>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div className="site-header__panel" id="site-menu" ref={panelRef}>
          <nav className="site-header__panel-nav" aria-label="Main menu">
            <ul className="site-header__panel-links">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="site-header__panel-link"
                    aria-current={isActive(link.to) ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-header__panel-foot">
            <ButtonLink to={PRIMARY_CTA.to} onClick={closeMenu} className="site-header__panel-cta">
              {PRIMARY_CTA.label}
            </ButtonLink>
            <p className="site-header__panel-note">
              AROHA 2027 — KALEIDOSCOPE. Dates and venue await official confirmation.
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
