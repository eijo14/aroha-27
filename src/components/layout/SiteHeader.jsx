import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PRIMARY_CTA } from '../../data/navigation.js';
import { eventInfo, institutionInfo } from '../../lib/eventConfig.js';
import { KaleidoMark } from '../ui/KaleidoMark.jsx';
import { ButtonLink } from '../ui/Button.jsx';
import { InstitutionalSeals } from '../ui/InstitutionalSeals.jsx';
import './SiteHeader.css';

const DESKTOP_QUERY = '(min-width: 1024px)';

export function SiteHeader() {
  const [menuPath, setMenuPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const lenis = useLenis();
  // The menu is tied to the route it was opened on, so navigation closes it
  // without a state-syncing effect.
  const open = menuPath === pathname;
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  const closeMenu = useCallback(() => {
    if (panelRef.current?.contains(document.activeElement)) {
      // The header is sticky, so the toggle is already on screen. Focusing it
      // without this would scroll to its static position further down the page
      // while the scroll lock is still in place.
      toggleRef.current?.focus({ preventScroll: true });
    }
    setMenuPath(null);
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
          ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
          : 0;

        headerRef.current?.style.setProperty('--scroll-progress', String(progress));
        setScrolled(window.scrollY > 8);
      });
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    document.body.classList.add('is-locked');
    // Lenis scrolls the window itself, so it pauses with the page.
    lenis?.stop();
    return () => {
      document.body.classList.remove('is-locked');
      lenis?.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return undefined;

    const header = headerRef.current;
    if (!header) return undefined;

    const fitPanel = () => {
      const viewportHeight = Math.min(window.innerHeight, document.documentElement.clientHeight);
      const headerBottom = header.getBoundingClientRect().bottom;
      // The panel is fixed to the viewport, so it starts where the bar ends on
      // screen; at the top of the page the bar sits below the announcement
      // strip, not at 0.
      header.style.setProperty('--panel-top', `${Math.max(0, Math.round(headerBottom))}px`);
      header.style.setProperty('--panel-height', `${Math.max(0, Math.round(viewportHeight - headerBottom))}px`);
    };

    const frame = window.requestAnimationFrame(fitPanel);
    window.addEventListener('resize', fitPanel);
    window.addEventListener('scroll', fitPanel, { passive: true });
    window.addEventListener('orientationchange', fitPanel);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', fitPanel);
      window.removeEventListener('scroll', fitPanel);
      window.removeEventListener('orientationchange', fitPanel);
      header.style.removeProperty('--panel-height');
      header.style.removeProperty('--panel-top');
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const panel = panelRef.current;
    const focusable = panel
      ? Array.from(panel.querySelectorAll('a[href], button:not([disabled])'))
      : [];
    focusable[0]?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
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
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeMenu]);

  // Growing past the breakpoint switches to the desktop nav; drop the panel.
  useEffect(() => {
    if (!open) return undefined;

    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => {
      if (event.matches) setMenuPath(null);
    };

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [open]);

  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
    <header
      ref={headerRef}
      className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
    >
      <div className="container container--wide site-header__inner">
        {/* Institutional identity: the event monogram first, then the
            presenting seals as a separate group behind a single hairline.
            The dark variant is the reversed (light-ink) artwork, so the seals
            sit straight on the bar without a backing plate. */}
        <div className="site-header__identity">
          <Link to="/" className="site-header__brand" aria-label={`${eventInfo.fullName} — home`}>
            <KaleidoMark variant="glyph" size={40} className="site-header__mark" />
          </Link>

          <InstitutionalSeals
            variant="dark"
            size="sm"
            className="site-header__institutions"
          />
        </div>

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
          onClick={() => (open ? closeMenu() : setMenuPath(pathname))}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div
        ref={panelRef}
        id="site-menu"
        className={`site-header__panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-lenis-prevent=""
        inert={!open}
      >
        <nav className="site-header__panel-nav" aria-label="Main menu">
          <ul className="site-header__panel-links">
            {NAV_LINKS.map((link, index) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="site-header__panel-link"
                  aria-current={isActive(link.to) ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="site-header__panel-link-label">{link.label}</span>
                  <span className="site-header__panel-link-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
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
            {eventInfo.fullName} · {eventInfo.dateLabel}
            {eventInfo.venue.confirmed ? ` · ${eventInfo.venue.name}` : ''}
          </p>
          <p className="site-header__panel-institution">
            <span className="site-header__panel-institution-label">
              {institutionInfo.creditLabel}
            </span>{' '}
            {institutionInfo.name}
            {institutionInfo.anniversary.active
              ? ` · ${institutionInfo.anniversary.text}`
              : ''}
          </p>
        </div>
      </div>
    </header>
      <div
        className={`site-header__scrim${open ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />
    </>
  );
}
