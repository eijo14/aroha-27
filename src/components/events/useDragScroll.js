import { useEffect, useRef } from 'react';

const DRAG_THRESHOLD_PX = 2;
const IDLE_RECENTER_MS = 160;
const VELOCITY_WINDOW_MS = 90;
const VELOCITY_MAX_PX_PER_MS = 3;
const PROJECTION_MS = 140;
const GLIDE_MIN_MS = 160;
const GLIDE_MAX_MS = 420;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/** Scroll offset that puts the card nearest `from` against the track's padding. */
function nearestCardLeft(track, from) {
  const trackLeft = track.getBoundingClientRect().left;
  const padding = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  const scrollLeft = track.scrollLeft;

  let nearest = from;
  let best = Infinity;

  for (const card of track.children) {
    const left = card.getBoundingClientRect().left - trackLeft + scrollLeft - padding;
    const distance = Math.abs(left - from);
    if (distance < best) {
      best = distance;
      nearest = left;
    }
  }

  return best === Infinity ? from : nearest;
}

/**
 * Mouse dragging, mouse flicks and endless looping for the native horizontal
 * card scroller.
 *
 * Touch is left entirely to the browser, so mobile keeps its real momentum,
 * snapping and overscroll. A drag never activates a link or button: once the
 * pointer has really moved, the click that follows is cancelled in the capture
 * phase and a fresh pointerdown clears the flag, so taps stay taps.
 *
 * Looping is coordinate maths, not a wrapper: the caller renders the event list
 * three times, and this hook keeps the track inside the middle copy by shifting
 * `scrollLeft` by exactly one copy's width. Every copy is identical, so the
 * shift is invisible. It is applied while the scroller is idle (where native
 * momentum has finished) or mid-drag (where snapping is off), so it never fights
 * the browser's own scrolling.
 */
export function useDragScroll(track, { loop = false, count = 0, resetKey } = {}) {
  const lastKey = useRef();

  useEffect(() => {
    if (!track) return undefined;

    const reducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const canScroll = () => track.scrollWidth > track.clientWidth + 1;
    const jumpTo = (left) => track.scrollTo({ left, behavior: 'instant' });

    let period = 0;
    let observedWidth = track.clientWidth;
    let idleTimer = 0;
    let glideFrame = 0;
    let glideTimer = 0;
    let pointerId = null;
    let dragging = false;
    let suppressClick = false;
    let startX = 0;
    let startLeft = 0;
    let samples = [];

    /** Distance between the start of two identical copies, or 0 without loop. */
    const measure = () => {
      const cards = track.children;
      if (!loop || count < 2 || cards.length < count * 3) {
        period = 0;
        return period;
      }

      const first = cards[0].getBoundingClientRect().left;
      const next = cards[count].getBoundingClientRect().left;
      period = next - first > 0 ? next - first : 0;
      return period;
    };

    /** Fold any offset back into the middle copy's range. */
    const wrapAround = (left) => {
      if (!period) return left;
      return period + ((((left - period) % period) + period) % period);
    };

    /** `null` releases the track; a phase also turns snapping and smoothing off. */
    const setPhase = (phase) => {
      track.classList.toggle('is-dragging', phase === 'dragging');
      track.classList.toggle('is-coasting', phase === 'coasting');
    };

    const recenter = () => {
      if (!period) return;
      const left = track.scrollLeft;
      if (left < period) jumpTo(left + period);
      else if (left >= period * 2) jumpTo(left - period);
    };

    const keyboardFocusInTrack = () => {
      const active = document.activeElement;
      if (!active || active === track || !track.contains(active)) return false;
      // Recentring moves the focused card out of view, so leave keyboard users
      // where their focus already scrolled the track to.
      return active.matches(':focus-visible');
    };

    const onScroll = () => {
      if (!period || dragging || glideFrame) return;
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        idleTimer = 0;
        if (!dragging && !glideFrame && !keyboardFocusInTrack()) recenter();
      }, IDLE_RECENTER_MS);
    };

    const endInteraction = () => {
      // Recentre while snapping is still off, so re-enabling it cannot pull the
      // track away from the card it just landed on.
      recenter();
      dragging = false;
      setPhase(null);
    };

    const stopGlide = () => {
      if (glideFrame) {
        cancelAnimationFrame(glideFrame);
        glideFrame = 0;
      }
      if (glideTimer) {
        clearTimeout(glideTimer);
        glideTimer = 0;
      }
    };

    const glideTo = (target) => {
      // The pointer is already up, so the cards must stay clickable here.
      setPhase('coasting');
      const start = track.scrollLeft;
      const distance = target - start;

      if (Math.abs(distance) < 0.5) {
        endInteraction();
        return;
      }

      const duration = clamp(GLIDE_MIN_MS + Math.abs(distance) * 0.4, GLIDE_MIN_MS, GLIDE_MAX_MS);
      const startedAt = performance.now();

      const finish = () => {
        stopGlide();
        track.scrollLeft = target;
        endInteraction();
      };

      const step = (now) => {
        const progress = clamp((now - startedAt) / duration, 0, 1);
        const eased = 1 - (1 - progress) ** 3;
        track.scrollLeft = start + distance * eased;

        if (progress < 1) {
          glideFrame = requestAnimationFrame(step);
          return;
        }

        finish();
      };

      glideFrame = requestAnimationFrame(step);
      // Frames stop in a background tab; land on the card anyway so the track
      // can never be left between two cards with snapping still off.
      glideTimer = window.setTimeout(finish, duration + 400);
    };

    const cancelInteraction = () => {
      stopGlide();
      if (dragging) {
        track.scrollLeft = nearestCardLeft(track, track.scrollLeft);
        endInteraction();
      }
    };

    const recordSample = (x, time) => {
      samples.push({ x, time });
      while (samples.length > 2 && time - samples[0].time > VELOCITY_WINDOW_MS) {
        samples.shift();
      }
    };

    /** Pointer speed on release, in track px per ms (positive moves right). */
    const readVelocity = () => {
      const now = performance.now();
      while (samples.length > 2 && now - samples[0].time > VELOCITY_WINDOW_MS) {
        samples.shift();
      }
      if (samples.length < 2) return 0;

      const first = samples[0];
      const last = samples[samples.length - 1];
      const elapsed = last.time - first.time;
      // A pointer held still before release should not throw the track.
      if (elapsed <= 0 || now - last.time > 100) return 0;

      return clamp(-(last.x - first.x) / elapsed, -VELOCITY_MAX_PX_PER_MS, VELOCITY_MAX_PX_PER_MS);
    };

    const onMove = (event) => {
      if (event.pointerId !== pointerId) return;

      const delta = event.clientX - startX;

      if (!dragging) {
        if (Math.abs(delta) < DRAG_THRESHOLD_PX) return;
        dragging = true;
        setPhase('dragging');
      }

      event.preventDefault();
      recordSample(event.clientX, event.timeStamp);

      let next = startLeft - delta;
      if (period) {
        const wrapped = wrapAround(next);
        if (wrapped !== next) {
          // Rebase the drag origin so the gesture keeps following the pointer
          // while the track silently hops a copy.
          startLeft += wrapped - next;
          next = wrapped;
        }
      }
      track.scrollLeft = next;
    };

    const onPointerUp = (event) => {
      if (pointerId === null) return;
      if (event.pointerId !== pointerId) return;

      pointerId = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      if (!dragging) return;

      suppressClick = true;
      const velocity = event.type === 'pointercancel' ? 0 : readVelocity();

      if (reducedMotion()) {
        track.scrollLeft = nearestCardLeft(track, track.scrollLeft);
        endInteraction();
        return;
      }

      // Fling: the release speed projects how far the flick carries, and the
      // coast always finishes exactly on a card, so nothing snaps afterwards.
      glideTo(nearestCardLeft(track, track.scrollLeft + velocity * PROJECTION_MS));
    };

    const onPointerDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      if (!canScroll()) return;

      cancelInteraction();
      clearTimeout(idleTimer);
      idleTimer = 0;
      samples = [];
      suppressClick = false;
      pointerId = event.pointerId;
      startX = event.clientX;
      startLeft = track.scrollLeft;
      recordSample(event.clientX, event.timeStamp);

      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    };

    const onClick = (event) => {
      if (!suppressClick) return;

      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const onResize = () => {
      const width = track.clientWidth;
      const widthChanged = width !== observedWidth;
      observedWidth = width;
      const previous = period;
      const progress = previous ? clamp((track.scrollLeft - previous) / previous, 0, 1) : 0;
      measure();

      if (!widthChanged || !period || dragging || glideFrame) return;
      // Keep the same place in the list when the card width changes.
      jumpTo(period + progress * period);
    };

    const observer = new ResizeObserver(onResize);

    track.addEventListener('pointerdown', onPointerDown);
    track.addEventListener('click', onClick, true);
    track.addEventListener('scroll', onScroll, { passive: true });
    observer.observe(track);

    // The list is different when the category filter changes, so open it on its
    // first card again; a freshly mounted track also starts at the middle copy.
    const keyChanged = lastKey.current !== resetKey;
    lastKey.current = resetKey;
    measure();
    if (keyChanged) jumpTo(period);
    else if (period && !track.scrollLeft) jumpTo(period);

    return () => {
      cancelInteraction();
      clearTimeout(idleTimer);
      if (pointerId !== null) {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        pointerId = null;
      }
      observer.disconnect();
      setPhase(null);
      track.removeEventListener('pointerdown', onPointerDown);
      track.removeEventListener('click', onClick, true);
      track.removeEventListener('scroll', onScroll);
    };
  }, [track, loop, count, resetKey]);
}
