import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLenis } from 'lenis/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import scmsSeal from '../../images/scms-seal.png';
import { IntroContext } from './introContext.js';

const STORAGE_KEY = 'aroha-intro-seen';
const LOGO_FALLBACK_MS = 2000;

// Phases: loading -> enter -> exit -> travel -> done.
// `loading` waits for the seal image; `enter` holds the centred composition;
// `exit` fades the name; `travel` hands the seal to the header; `done`
// removes the overlay.
const TIMELINE = {
  enter: { delay: 2400, next: 'exit' },
  exit: { delay: 450, next: 'travel' },
  travel: { delay: 850, next: 'done' },
};

const REDUCED_TIMELINE = {
  enter: { delay: 1500, next: 'travel' },
  travel: { delay: 280, next: 'done' },
};

function shouldShowIntro() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export function IntroProvider({ children }) {
  const [introEnabled] = useState(shouldShowIntro);
  const [phase, setPhase] = useState(() => (introEnabled ? 'loading' : 'done'));
  const show = introEnabled && phase !== 'done';
  const [logoReady, setLogoReady] = useState(false);
  const reduced = useReducedMotion();
  const lenis = useLenis();

  // Mark the intro as seen for this browser session as soon as it starts.
  useEffect(() => {
    if (!introEnabled) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* storage can be unavailable; the intro still plays once per page load */
    }
  }, [introEnabled]);

  // Preload the official seal so the reveal never starts on a blank box.
  useEffect(() => {
    if (!introEnabled) return undefined;

    let cancelled = false;
    const ready = () => {
      if (cancelled) return;
      setLogoReady(true);
      // Start the entrance only once the seal is ready, so a slow image never
      // shortens the visible introduction.
      setPhase((current) => (current === 'loading' ? 'enter' : current));
    };
    const image = new Image();
    image.onload = ready;
    image.onerror = ready;
    image.src = scmsSeal;
    if (image.complete) ready();
    const failSafe = window.setTimeout(ready, LOGO_FALLBACK_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(failSafe);
    };
  }, [introEnabled]);

  // Advance through the phases on a fixed timeline.
  useEffect(() => {
    if (phase === 'loading' || phase === 'done') return undefined;

    const timeline = reduced ? REDUCED_TIMELINE : TIMELINE;
    const step = timeline[phase];
    if (!step) return undefined;

    const timer = window.setTimeout(() => setPhase(step.next), step.delay);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  // Hold the page still and out of reach while the overlay owns the screen.
  const hold = show && (phase === 'loading' || phase === 'enter' || phase === 'exit');

  useEffect(() => {
    if (!show || phase === 'done') return undefined;

    document.body.classList.add('is-locked');
    lenis?.stop();
    return () => {
      document.body.classList.remove('is-locked');
      lenis?.start();
    };
  }, [show, phase, lenis]);

  const skip = useCallback(() => {
    setPhase((current) => {
      if (current === 'loading') return 'done';
      if (current === 'enter' || current === 'exit') return 'travel';
      return current;
    });
  }, []);

  const headerLogoLive = !show || phase === 'travel' || phase === 'done';

  const value = useMemo(
    () => ({
      show,
      phase,
      reduced,
      logoReady,
      headerLogoLive,
      // `hold` keeps the homepage hidden until the seal starts to travel.
      hold,
      skip,
    }),
    [show, phase, reduced, logoReady, headerLogoLive, hold, skip],
  );

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}
