import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import scmsSeal from '../../images/scms-seal.png';
import { institutionInfo } from '../../lib/eventConfig.js';
import { SHARED_LOGO_ID, useIntro } from './introContext.js';
import './Intro.css';

const EASE = [0.16, 1, 0.3, 1];
const SEAL_WIDTH = 440;
const SEAL_HEIGHT = 431;
const NAME_WORDS = institutionInfo.name.toUpperCase().split(' ');

export function IntroOverlay() {
  const { show, phase, reduced, logoReady, skip } = useIntro();
  const overlayRef = useRef(null);
  const skipRef = useRef(null);

  const mounted = show && phase !== 'done';
  const travelling = phase === 'travel';
  const entering = phase === 'enter';
  const leaving = phase === 'exit' || travelling;

  // Move focus into the overlay and keep Tab on the skip control while the
  // intro is on screen; the underlying page is held out of reach too.
  useEffect(() => {
    if (!mounted) return undefined;

    const overlay = overlayRef.current;
    overlay?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        skip();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        skipRef.current?.focus({ preventScroll: true });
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

  const showSeal = logoReady && (entering || phase === 'exit');
  const showDecor = logoReady && (entering || phase === 'exit' || travelling);
  const showName = entering || phase === 'exit';

  return (
    <div
      ref={overlayRef}
      className={`brand-intro${travelling ? ' brand-intro--travel' : ''}${reduced ? ' brand-intro--reduced' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${institutionInfo.name} introduction`}
      tabIndex={-1}
      onClick={skip}
    >
      <div className="brand-intro__stage" aria-hidden={travelling ? 'true' : undefined}>
        {showDecor ? (
          <div className="brand-intro__logo-slot">
            {/* Soft violet halo and a slow spectrum ring, both from the site's
                accent palette. They fade before the seal travels. */}
            <motion.span
              className="brand-intro__glow"
              aria-hidden="true"
              initial={reduced ? { opacity: 0.8 } : { opacity: 0, scale: 0.7 }}
              animate={
                travelling
                  ? { opacity: 0, scale: 1.2 }
                  : reduced
                    ? { opacity: 0.8 }
                    : { opacity: [0.65, 1, 0.65], scale: 1 }
              }
              transition={
                travelling || reduced
                  ? { duration: 0.45, ease: EASE }
                  : {
                      opacity: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                      scale: { duration: 1.1, ease: EASE },
                    }
              }
            />

            {!reduced ? (
              <motion.span
                className="brand-intro__ring"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.82, rotate: 0 }}
                animate={
                  travelling
                    ? { opacity: 0, scale: 1.12, rotate: 120 }
                    : { opacity: 0.75, scale: 1, rotate: 360 }
                }
                transition={
                  travelling
                    ? { duration: 0.5, ease: EASE }
                    : {
                        opacity: { duration: 1.2, ease: EASE, delay: 0.2 },
                        scale: { duration: 1.4, ease: EASE, delay: 0.1 },
                        rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                      }
                }
              />
            ) : null}

            {/* Outward ripples that keep the centre alive while the seal holds. */}
            {!reduced ? (
              <motion.span
                className="brand-intro__ripples"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={travelling ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {[0, 1].map((index) => (
                  <motion.span
                    key={index}
                    className="brand-intro__ripple"
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: [0.94, 1.48], opacity: [0, 0.5, 0] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: 'easeOut',
                      times: [0, 0.25, 1],
                      delay: 0.6 + index * 1.4,
                    }}
                  />
                ))}
              </motion.span>
            ) : null}

            {/* Four small spectrum markers drift around the seal. */}
            {!reduced ? (
              <span className="brand-intro__orbit" aria-hidden="true">
                <span className="brand-intro__dot brand-intro__dot--1" />
                <span className="brand-intro__dot brand-intro__dot--2" />
                <span className="brand-intro__dot brand-intro__dot--3" />
                <span className="brand-intro__dot brand-intro__dot--4" />
              </span>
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
                  initial={{ opacity: 0, scale: 0.82, y: 18, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.2, ease: EASE }}
                />
              )
            ) : null}
          </div>
        ) : null}

        {showName ? (
          <div className="brand-intro__name-wrap">
            {/* Kicker in the same style as the site eyebrow labels. */}
            <motion.div
              className="brand-intro__kicker"
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={leaving ? { opacity: 0, y: reduced ? 0 : -8 } : { opacity: 1, y: 0 }}
              transition={{
                duration: leaving ? 0.35 : 0.7,
                ease: EASE,
                delay: leaving ? 0 : reduced ? 0.1 : 0.35,
              }}
            >
              <span className="brand-intro__bars" aria-hidden="true">
                {[0, 1, 2, 3].map((index) => (
                  <motion.span
                    key={index}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.5,
                      ease: EASE,
                      delay: reduced ? 0 : 0.4 + index * 0.07,
                    }}
                  />
                ))}
              </span>
              Presented by
            </motion.div>

            <motion.p
              className="brand-intro__name"
              initial={reduced ? { opacity: 0 } : false}
              animate={leaving ? { opacity: 0, y: reduced ? 0 : -10 } : { opacity: 1, y: 0 }}
              transition={{ duration: leaving ? 0.45 : 0.4, ease: EASE }}
            >
              {NAME_WORDS.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <motion.span
                    className="brand-intro__word"
                    initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '0.55em' }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: EASE,
                      delay: reduced ? 0 : 0.5 + index * 0.09,
                    }}
                  >
                    {word}
                  </motion.span>
                  {index < NAME_WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </motion.p>

            {/* A short spectrum rule, the same accent used on header links. */}
            <motion.span
              className="brand-intro__rule"
              aria-hidden="true"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={leaving ? { opacity: 0, scaleX: 1 } : { opacity: 1, scaleX: 1 }}
              transition={{
                duration: leaving ? 0.35 : 0.9,
                ease: EASE,
                delay: leaving ? 0 : reduced ? 0.2 : 1.15,
              }}
            />
          </div>
        ) : null}
      </div>

      <button
        ref={skipRef}
        type="button"
        className="brand-intro__skip"
        onClick={(event) => {
          event.stopPropagation();
          skip();
        }}
      >
        Skip introduction
      </button>
    </div>
  );
}
