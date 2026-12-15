import { motion } from 'motion/react';
import { institutionInfo } from '../../lib/eventConfig.js';
import { SHARED_LOGO_ID, useIntro } from '../intro/introContext.js';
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

const TRAVEL_TRANSITION = { layout: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } };

/**
 * One institutional seal. Height comes from the `size` preset in CSS, so the
 * width follows the file's own aspect ratio.
 */
export function InstitutionalSeal({ seal, variant = 'dark', size = 'sm' }) {
  const intro = useIntro();
  const asset = SEALS[seal];
  if (!asset) return null;

  const className = `institutional-seal institutional-seal--${size}`;
  const src = variant === 'light' ? asset.light : asset.dark;

  if (seal === 'scms' && intro.show) {
    // During the introduction the header slot keeps its space but stays empty;
    // the intro seal is the only visible copy.
    if (!intro.headerLogoLive) {
      return (
        <img
          className={className}
          src={src}
          alt=""
          aria-hidden="true"
          width={asset.width}
          height={asset.height}
          decoding="async"
          style={{ visibility: 'hidden' }}
        />
      );
    }

    // The travelling seal: same layout id as the intro seal, so Motion carries
    // it from the centre of the screen to this exact header slot.
    if (!intro.reduced) {
      return (
        <motion.img
          layoutId={SHARED_LOGO_ID}
          className={className}
          src={src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          decoding="async"
          transition={TRAVEL_TRANSITION}
        />
      );
    }
  }

  return (
    <img
      className={className}
      src={src}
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
