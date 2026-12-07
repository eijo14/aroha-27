import { useCountdown } from '../../hooks/useCountdown.js';
import './Countdown.css';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];

/**
 * Counts down to the confirmed event start. The parent only mounts it while
 * the event is upcoming; values are clamped at zero and never go negative.
 */
export function Countdown({ target, label }) {
  const remaining = useCountdown(target);

  if (!remaining) return null;

  return (
    <ol className="countdown" aria-label={label ?? 'Time until the festival starts'} aria-live="off">
      {UNITS.map(([key, unit]) => (
        <li className="countdown__item" key={key}>
          <span className="countdown__value">{String(remaining[key]).padStart(2, '0')}</span>
          <span className="countdown__unit">{unit}</span>
        </li>
      ))}
    </ol>
  );
}
