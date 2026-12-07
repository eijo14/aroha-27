import { useEffect, useMemo, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { cancelFrame, frame } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Smooth scrolling for the whole site.
 *
 * Lenis starts no loop of its own (`autoRaf: false`); instead Motion's frame
 * loop drives it from the `setup` step, which runs before Motion reads scroll
 * values for the frame. There is exactly one animation frame loop, and the
 * callback is removed when the component unmounts.
 *
 * Lenis stays mounted when the motion preference changes, so the app is never
 * remounted and the current page, filters and scroll position survive. Reduced
 * motion simply turns wheel smoothing off and skips the frame loop, which
 * leaves the browser's own scrolling in charge.
 */
export function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const options = useMemo(
    () => ({ autoRaf: false, smoothWheel: !reducedMotion }),
    [reducedMotion],
  );

  useEffect(() => {
    if (reducedMotion) return undefined;

    const update = ({ timestamp }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    frame.setup(update, true);

    return () => cancelFrame(update);
  }, [reducedMotion]);

  return (
    <ReactLenis root ref={lenisRef} options={options}>
      {children}
    </ReactLenis>
  );
}
