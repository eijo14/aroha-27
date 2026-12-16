import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import scmsSeal from '../../images/scms-seal.png';
import { institutionInfo } from '../../lib/eventConfig.js';
import { DarkVeil } from '../sections/DarkVeil.jsx';
import { Eyebrow } from '../ui/Eyebrow.jsx';
import { SHARED_LOGO_ID, useIntro } from './introContext.js';
import './Intro.css';

const EASE = [0.16, 1, 0.3, 1];
const SEAL_WIDTH = 440;
const SEAL_HEIGHT = 431;
// Four solid arcs in the site's spectrum, one per theme colour. No gradients:
// the ring picks up the same four tones as the kaleido bars.
const RING_ARCS = ['accent', 'purple', 'orchid', 'periwinkle'];

/**
 * Institutional title card. One seal, one label, one name, one hairline,
 * over the AROHA shader. The seal sits in the middle row of a three-row grid,
 * so it stays on the vertical centre of every viewport while the title hangs
 * from the row below.
 */
export function IntroOverlay() {
  const { show, phase, reduced, logoReady, skip } = useIntro();
  const overlayRef = useRef(null);

  const mounted = show && phase !== 'done';
  const travelling = phase === 'travel';
  const leaving = phase === 'exit' || travelling;
  // The seal stays mounted through `travel`. The header seal mounts at the
  // start of travel with the same layoutId; Motion can only glide it from the
  // intro seal's box if that element is still present at that moment.
  const showSeal = logoReady && (phase === 'enter' || phase === 'exit' || travelling);
  const showRing = logoReady && (phase === 'enter' || phase === 'exit' || travelling);
  const showTitle = phase === 'enter' || phase === 'exit';

  // Move focus into the overlay and keep it there while the intro is on
  // screen; the underlying page is held out of reach too. Keyboard shortcuts
  // can end the intro early, but pointer/touch input cannot.
  useEffect(() => {
    if (!mounted) return undefined;

    const overlay = overlayRef.current;
    overlay?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        skip();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        overlay?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (overlay?.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    };
  }, [mounted, skip]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className={`brand-intro${travelling ? ' brand-intro--travel' : ''}${reduced ? ' brand-intro--reduced' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${institutionInfo.name} introduction`}
      tabIndex={-1}
    >
      {/* The same shader as the homepage, tuned brighter and slower for the
          title card. It fades out as the seal starts to travel. */}
      <div className="brand-intro__shader" aria-hidden="true">
        <DarkVeil
          color="#7c3aed"
          speed={0.34}
          scale={1.1}
          flow={1.1}
          warp={0.25}
          variation={16}
          brightness={0.7}
          sheen={0.55}
          glow={0.55}
          grain={0.04}
          quality={0.3}
          dpr={1}
          mouseInteraction={false}
          scroll={0}
        />
      </div>
      <div className="brand-intro__shade" aria-hidden="true" />

      <div className="brand-intro__stage" aria-hidden={travelling ? 'true' : undefined}>
        <div className="brand-intro__seal">
          {showRing ? (
            <motion.span
              className="brand-intro__ring"
              aria-hidden="true"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.86 }}
              animate={
                travelling ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }
              }
              transition={
                travelling
                  ? { duration: 0.45, ease: EASE }
                  : { duration: 1.3, ease: EASE, delay: reduced ? 0 : 0.15 }
              }
            >
              <svg viewBox="0 0 200 200" fill="none">
                <circle
                  className="brand-intro__ring-track"
                  cx="100"
                  cy="100"
                  r="96"
                />
                <g className="brand-intro__ring-spin">
                  {RING_ARCS.map((tone, index) => (
                    <circle
                      key={tone}
                      className={`brand-intro__ring-arc brand-intro__ring-arc--${tone}`}
                      cx="100"
                      cy="100"
                      r="96"
                      pathLength="100"
                      strokeDasharray="17 83"
                      strokeDashoffset={-index * 25}
                    />
                  ))}
                </g>
              </svg>
            </motion.span>
          ) : null}

          {showSeal ? (
            reduced ? (
              <img
                className="brand-intro__logo"
                src={scmsSeal}
                width={SEAL_WIDTH}
                height={SEAL_HEIGHT}
                alt=""
                decoding="async"
              />
            ) : (
              <motion.img
                layoutId={SHARED_LOGO_ID}
                className="brand-intro__logo"
                src={scmsSeal}
                width={SEAL_WIDTH}
                height={SEAL_HEIGHT}
                alt=""
                decoding="async"
                initial={{ opacity: 0, scale: 0.9, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE }}
              />
            )
          ) : null}
        </div>

        {showTitle ? (
          <motion.div
            className="brand-intro__title"
            initial={{ opacity: 0, y: 0 }}
            animate={leaving ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <motion.span
              className="brand-intro__rule"
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 0.25 }}
            />

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: reduced ? 0 : 0.45 }}
            >
              <Eyebrow className="brand-intro__kicker">Presented by</Eyebrow>
            </motion.div>

            <motion.p
              className="brand-intro__name"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, letterSpacing: '0.18em' }
              }
              animate={{ opacity: 1, y: 0, letterSpacing: '0.12em' }}
              transition={{
                duration: reduced ? 0.3 : 1.1,
                ease: EASE,
                delay: reduced ? 0 : 0.6,
              }}
            >
              {institutionInfo.name}
            </motion.p>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}