import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementStrip } from './AnnouncementStrip.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { SiteFooter } from './SiteFooter.jsx';
import { ErrorBoundary } from './ErrorBoundary.jsx';
import DarkVeil from '../sections/DarkVeil.jsx';
import './AppShell.css';

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previousLocation = useRef({ pathname, hash });

  useEffect(() => {
    const isInitialLocation =
      previousLocation.current.pathname === pathname && previousLocation.current.hash === hash;
    previousLocation.current = { pathname, hash };

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return undefined;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (isInitialLocation) return undefined;

    // Lazy routes mount their heading after this effect runs, so retry briefly.
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const focusHeading = () => {
      if (cancelled) return;
      const heading = document.querySelector('#main h1');
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
        return;
      }
      attempts += 1;
      if (attempts < 20) timer = window.setTimeout(focusHeading, 50);
    };

    timer = window.setTimeout(focusHeading, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}

function RouteLoading() {
  return (
    <div className="route-loading">
      <span className="visually-hidden">Loading page</span>
      <div className="container" aria-hidden="true">
        <span className="route-loading__block" />
      </div>
    </div>
  );
}

export function AppShell() {
  return (
    <div className="site">
      <div className="site__shader" aria-hidden="true">
        <DarkVeil
          color="#7c3aed"
          speed={0.16}
          variation={13}
          brightness={0.65}
          sheen={0.45}
          glow={0.4}
          quality={0.35}
          dpr={1}
          mouseInteraction={false}
          scroll={1}
        />
      </div>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <AnnouncementStrip />
      <SiteHeader />
      <main id="main" className="site-main" tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<RouteLoading />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <SiteFooter />
      <RouteEffects />
    </div>
  );
}
