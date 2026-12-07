import { useEffect, useState } from 'react';

/**
 * Keeps the date section in step with the calendar while the page stays open.
 * It schedules one timer per phase boundary instead of polling every second;
 * the clock is read inside those callbacks, never during render.
 */
export function useEventPhase(eventInfo) {
  const { datesConfirmed, endAt, startAt, status, statusPinned } = eventInfo;
  const [phase, setPhase] = useState(status);

  useEffect(() => {
    if (!datesConfirmed || statusPinned || startAt === null || endAt === null) return undefined;

    let timer = 0;

    const phaseAt = (now) => {
      if (now < startAt) return 'upcoming';
      if (now <= endAt) return 'live';
      return 'concluded';
    };

    const schedule = (now) => {
      const boundary = now < startAt ? startAt : now <= endAt ? endAt + 1 : null;
      if (boundary === null) return;

      timer = window.setTimeout(
        onBoundary,
        Math.min(Math.max(boundary - now, 0), 2147483647),
      );
    };

    function onBoundary() {
      const now = Date.now();
      setPhase(phaseAt(now));
      schedule(now);
    }

    timer = window.setTimeout(onBoundary, 0);

    return () => window.clearTimeout(timer);
  }, [datesConfirmed, endAt, startAt, statusPinned]);

  return datesConfirmed ? phase : 'unconfirmed';
}
