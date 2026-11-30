import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../data/nav.js';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (href) => location.pathname === href;

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" aria-label="AROHA 2027 — KALEIDOSCOPE home">
          AROHA 2027
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
        </button>

        <div
          id="navbar-menu"
          className={`navbar-menu ${isOpen ? 'navbar-menu--open' : ''}`}
        >
          <ul className="navbar-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="navbar-item">
                <Link
                  to={link.href}
                  className={`navbar-link ${isActive(link.href) ? 'navbar-link--active' : ''}`}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar-spacer" />

          <button
            type="button"
            className="navbar-theme-toggle"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <Sun size={18} strokeWidth={2} />
            <Moon size={18} strokeWidth={2} />
          </button>
        </div>
      </div>
    </nav>
  );
}
