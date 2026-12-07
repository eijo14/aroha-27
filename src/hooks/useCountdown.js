import { useEffect, useState } from 'react';

/** Split the remaining milliseconds into whole days, hours, minutes and seconds. */
export function getRemainingTime(target, now = Date.now()) {
  const total = Math.max(0, target - now);
  const seconds = Math.floor(total / 1000);

  return {
    total,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

/**
 * One shared one-second timer per countdown. State only changes when a numeral
 * changes, so the component does not re-render needlessly between ticks.
 */
export function useCountdown(target) {
  const [remaining, setRemaining] = useState(() =>
    target === null || target === undefined ? null : getRemainingTime(target),
  );

  useEffect(() => {
    if (target === null || target === undefined) return undefined;

    const tick = () => {
      setRemaining((previous) => {
        const next = getRemainingTime(target);
        // `total` changes every millisecond, so compare the numerals that are
        // actually rendered instead.
        if (
          previous &&
          previous.days === next.days &&
          previous.hours === next.hours &&
          previous.minutes === next.minutes &&
          previous.seconds === next.seconds
        ) {
          return previous;
        }
        return next;
      });
    };

    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return remaining;
}
