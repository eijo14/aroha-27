import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import './AnnouncementStrip.css';

const STORAGE_KEY = 'aroha-announcement-dismissed';

export function AnnouncementStrip() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* storage can be unavailable; dismissal still applies for this view */
    }
  };

  return (
    <div className="announcement" role="region" aria-label="Festival announcement">
      <div className="container container--wide announcement__inner">
        <p className="announcement__text">
          <strong>AROHA 2027 dates are to be announced.</strong> The 2026 lineup is{' '}
          <Link to="/events">online to explore</Link>.
        </p>
        <button type="button" className="announcement__dismiss" onClick={dismiss} aria-label="Dismiss announcement">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
