import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { AnnouncementStrip } from './AnnouncementStrip.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { SiteFooter } from './SiteFooter.jsx';
import { ErrorBoundary } from './ErrorBoundary.jsx';
import DarkVeil from '../sections/DarkVeil.jsx';
import { IntroOverlay } from '../intro/IntroOverlay.jsx';
import { useIntro } from '../intro/introContext.js';
import './AppShell.css';

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const previousLocation = useRef(null);

  useEffect(() => {
    const previous = previousLocation.current;
    previousLocation.current = { pathname, hash };

    // A new Lenis instance or a motion-preference change re-runs this effect
    // without changing page, so leave the reader where they are.
    const isFirstRun = previous === null;
    if (!isFirstRun && previous.pathname === pathname && previous.hash === hash) {
      return undefined;
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        // The browser makes the jump instantly; resetting Lenis afterwards
        // keeps its position in step instead of letting it animate toward a
        // target measured against the position before the jump.
        target.scrollIntoView();
        lenis?.reset();
        return undefined;
      }
    }

    // Lenis keeps its own scroll target, so route changes reset through it.
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (isFirstRun) return undefined;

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
  }, [pathname, hash, lenis]);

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
  const { hold, show } = useIntro();

  return (
    <div className={`site${hold ? ' site--intro-hold' : ''}`}>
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
      {/* A route that waits for the intro to leave has a short page under the
          transparent travel overlay, so the footer waits with it. */}
      {show ? null : <SiteFooter />}
      <RouteEffects />
      {/* The overlay lives inside the site shell so the sticky header can paint
          above its fading backdrop while the seal travels into place. */}
      <IntroOverlay />
    </div>
  );
}
