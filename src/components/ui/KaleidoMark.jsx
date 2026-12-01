import './KaleidoMark.css';

const WEDGES = Array.from({ length: 12 }, (_, index) => index);
const INNER = Array.from({ length: 6 }, (_, index) => index);
const TONES = ['violet', 'purple', 'periwinkle', 'orchid'];

export function KaleidoMark({ size = 520, variant = 'full', animated = true, className = '' }) {
  if (variant === 'glyph') {
    return (
      <svg
        className={`kaleido-glyph ${className}`.trim()}
        width={size}
        height={size}
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="kaleido-glyph__ring" cx="16" cy="16" r="15" />
        {TONES.map((tone, index) => (
          <path
            key={tone}
            className={`kaleido-wedge kaleido-wedge--${tone}`}
            d="M16 16 L16 1 A15 15 0 0 1 31 16 Z"
            transform={`rotate(${index * 90} 16 16)`}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      className={`kaleido ${animated ? 'kaleido--animated' : ''} ${className}`.trim()}
      viewBox="-100 -100 200 200"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <circle className="kaleido__ring" cx="0" cy="0" r="97" />
      <g className="kaleido__star">
        {WEDGES.map((index) => (
          <path
            key={`wedge-${index}`}
            className={`kaleido-wedge kaleido-wedge--${TONES[index % 4]} ${
              index % 2 === 0 ? '' : 'kaleido-wedge--soft'
            }`}
            d="M0 -10 L11 -40 L0 -94 L-11 -40 Z"
            transform={`rotate(${index * 30})`}
          />
        ))}
        {INNER.map((index) => (
          <path
            key={`inner-${index}`}
            className="kaleido-wedge--inner"
            d="M0 -8 L7 -26 L0 -56 L-7 -26 Z"
            transform={`rotate(${index * 60 + 30})`}
          />
        ))}
      </g>
      <circle className="kaleido__hub" cx="0" cy="0" r="12" />
      <circle className="kaleido__core" cx="0" cy="0" r="3.5" />
    </svg>
  );
}
