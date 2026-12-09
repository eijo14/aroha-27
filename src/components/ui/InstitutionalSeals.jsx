import { institutionInfo } from '../../lib/eventConfig.js';
import scmsSeal from '../../images/scms-seal.png';
import anniversarySeal from '../../images/50th Anniversary.jpg-Photoroom.png';
import anniversarySealReversed from '../../images/scms-50th-seal-light.png';
import './InstitutionalSeals.css';

// `light` is the original artwork for light surfaces. `dark` is the reversed
// light-ink artwork for dark surfaces. Both keep the seal's own colours and
// proportions. The variant is always explicit at the call site.
//
// The SCMS logo supplied by the college is one file: transparent outside the
// gear, white face inside it. It reads on both dark and light surfaces, so both
// variants point to it. Only the anniversary seal needs two separate files.
const SEALS = {
  scms: {
    light: scmsSeal,
    dark: scmsSeal,
    width: 440,
    height: 431,
    alt: 'SCMS institutional seal',
  },
  anniversary: {
    light: anniversarySeal,
    dark: anniversarySealReversed,
    width: 225,
    height: 225,
    alt: 'SCMS 50th anniversary seal',
  },
};

/**
 * One institutional seal. Height comes from the `size` preset in CSS, so the
 * width follows the file's own aspect ratio.
 */
export function InstitutionalSeal({ seal, variant = 'dark', size = 'sm' }) {
  const asset = SEALS[seal];
  if (!asset) return null;

  return (
    <img
      className={`institutional-seal institutional-seal--${size}`}
      src={variant === 'light' ? asset.light : asset.dark}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      decoding="async"
    />
  );
}

/**
 * The two presenting seals as one group: the college seal, then the
 * anniversary seal while the anniversary is active in `src/data/site.js`.
 * The anniversary seal is never rendered without its configured text.
 */
export function InstitutionalSeals({
  variant = 'dark',
  size = 'sm',
  anniversary,
  label = 'Presenting institution',
  className = '',
}) {
  const showAnniversary = anniversary ?? institutionInfo.anniversary.active;

  return (
    <div
      className={`institutional-seals institutional-seals--${size} ${className}`.trim()}
      role="group"
      aria-label={label}
    >
      <InstitutionalSeal seal="scms" variant={variant} size={size} />
      {showAnniversary ? (
        <InstitutionalSeal seal="anniversary" variant={variant} size={size} />
      ) : null}
    </div>
  );
}
