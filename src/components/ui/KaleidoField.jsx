import './KaleidoField.css';

/**
 * Static kaleidoscope geometry drawn from the AROHA emblem's twelve-fold
 * symmetry. It is a single inline SVG with no filters, so a section can carry
 * the festival mark at almost no paint cost; colour comes from `currentColor`
 * and the consumer decides size, placement and opacity.
 */
const ANGLES = Array.from({ length: 12 }, (_, index) => index * 30);

export function KaleidoField({ className = '' }) {
  return (
    <svg
      className={`kaleido-field ${className}`.trim()}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="0.6">
        <circle cx="100" cy="100" r="94" />
        <circle cx="100" cy="100" r="46" strokeOpacity="0.7" />
        <circle cx="100" cy="100" r="12" strokeOpacity="0.5" />
        {ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 100 100)`}>
            <path d="M100 100 L100 6 L119 13 Z" fill="currentColor" fillOpacity="0.14" stroke="none" />
            <path d="M100 100 L100 6 L108 9 Z" fill="currentColor" fillOpacity="0.3" stroke="none" />
            <path d="M100 6 L177 55" strokeOpacity="0.45" />
            <line x1="100" y1="54" x2="100" y2="88" strokeOpacity="0.3" />
          </g>
        ))}
      </g>
    </svg>
  );
}
