import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import scmsSeal from '../../images/scms-seal.png';
import { institutionInfo } from '../../lib/eventConfig.js';
import { DarkVeil } from '../sections/DarkVeil.jsx';
import { SHARED_LOGO_ID, useIntro } from './introContext.js';
import './Intro.css';

const EASE = [0.16, 1, 0.3, 1];
const SEAL_WIDTH = 440;
const SEAL_HEIGHT = 431;

// Split the institution name into two balanced lines, as on the title card:
// "SCMS School of Technology" / "and Management".
const FULL_NAME = institutionInfo.name;
const SPLIT_AT = FULL_NAME.toLowerCase().lastIndexOf(' and ');
const NAME_LINES =
  SPLIT_AT > 0 ? [FULL_NAME.slice(0, SPLIT_AT), FULL_NAME.slice(SPLIT_AT + 1)] : [FULL_NAME];

/**
 * Crystal shards at the corners of the title card. Each cluster is a small
 * inline SVG with a slow transform-only drift, so the art stays cheap on
 * phones. All of them sit behind the seal and the title.
 */
function Shards() {
  return (
    <div className="brand-intro__facets" aria-hidden="true">
      {/* Top-left cluster */}
      <svg className="brand-intro__shard brand-intro__shard--tl" viewBox="0 0 460 340" fill="none">
        <defs>
          <linearGradient id="bi-tl-slab" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0.5" />
            <stop offset="1" stopColor="#3b0764" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="bi-tl-light" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9d5ff" stopOpacity="0.62" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="bi-tl-mid" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.55" />
            <stop offset="1" stopColor="#2e1065" stopOpacity="0.28" />
          </linearGradient>
          <radialGradient id="bi-tl-spark">
            <stop offset="0" stopColor="#f5f3ff" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#c4b5fd" stopOpacity="0.4" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <polygon points="0,0 320,44 74,236" fill="url(#bi-tl-slab)" />
        <polygon points="0,70 320,44 108,160" fill="url(#bi-tl-light)" />
        <polygon points="74,236 320,44 206,132" fill="url(#bi-tl-mid)" />
        <polygon points="0,0 0,70 108,160 74,236" fill="#1e0a3c" fillOpacity="0.55" />
        <polygon points="160,40 268,33 196,74" fill="#e9d5ff" fillOpacity="0.32" />
        <path
          d="M0 70 L320 44 M74 236 L320 44 M74 236 L108 160 L320 44"
          stroke="#d8b4fe"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="62" cy="118" r="26" fill="url(#bi-tl-spark)" opacity="0.7" />
        <circle cx="62" cy="118" r="2.5" fill="#f8f5ff" />
      </svg>

      {/* Bottom-right cluster */}
      <svg className="brand-intro__shard brand-intro__shard--br" viewBox="0 0 460 380" fill="none">
        <defs>
          <linearGradient id="bi-br-slab" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="1" stopColor="#3b0764" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="bi-br-light" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9d5ff" stopOpacity="0.58" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="bi-br-mid" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a855f7" stopOpacity="0.6" />
            <stop offset="1" stopColor="#2e1065" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="bi-br-core" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5f3ff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="bi-br-spark">
            <stop offset="0" stopColor="#f5f3ff" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#c4b5fd" stopOpacity="0.4" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <polygon points="460,380 246,280 396,128" fill="url(#bi-br-slab)" />
        <polygon points="460,380 396,128 460,104" fill="url(#bi-br-mid)" />
        <polygon points="396,128 246,280 286,144" fill="url(#bi-br-light)" />
        <polygon points="246,280 168,246 286,144" fill="url(#bi-br-light)" opacity="0.7" />
        <polygon points="396,128 460,214 416,252 460,380" fill="url(#bi-br-core)" />
        <polygon points="160,300 196,268 214,332" fill="url(#bi-br-light)" opacity="0.65" />
        <path
          d="M396 128 L246 280 M396 128 L460 104 M160 300 L196 268 L214 332 M246 280 L460 380"
          stroke="#d8b4fe"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <circle cx="396" cy="128" r="22" fill="url(#bi-br-spark)" opacity="0.6" />
      </svg>

      {/* Top-right small shard */}
      <svg className="brand-intro__shard brand-intro__shard--tr" viewBox="0 0 96 150" fill="none">
        <defs>
          <linearGradient id="bi-tr-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9d5ff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="bi-tr-mid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.65" />
            <stop offset="1" stopColor="#2e1065" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <polygon points="46,0 92,62 46,84" fill="url(#bi-tr-light)" />
        <polygon points="46,0 18,78 46,84" fill="url(#bi-tr-mid)" />
        <polygon points="92,62 46,84 46,150" fill="url(#bi-tr-mid)" />
        <polygon points="18,78 46,84 46,150" fill="url(#bi-tr-light)" opacity="0.6" />
        <path
          d="M46 0 L92 62 L46 150 L18 78 Z M46 0 L46 84 M18 78 L92 62"
          stroke="#d8b4fe"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
      </svg>

      {/* Left-middle small shard */}
      <svg className="brand-intro__shard brand-intro__shard--lm" viewBox="0 0 80 130" fill="none">
        <defs>
          <linearGradient id="bi-lm-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9d5ff" stopOpacity="0.66" />
            <stop offset="1" stopColor="#7c3aed" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="bi-lm-mid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0.6" />
            <stop offset="1" stopColor="#2e1065" stopOpacity="0.32" />
          </linearGradient>
        </defs>
        <polygon points="38,0 74,54 38,74" fill="url(#bi-lm-light)" />
        <polygon points="38,0 12,64 38,74" fill="url(#bi-lm-mid)" />
        <polygon points="74,54 38,74 38,130" fill="url(#bi-lm-mid)" />
        <polygon points="12,64 38,74 38,130" fill="url(#bi-lm-light)" opacity="0.55" />
        <path
          d="M38 0 L74 54 L38 130 L12 64 Z M38 0 L38 74 M12 64 L74 54"
          stroke="#d8b4fe"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
      </svg>

      {/* Right-middle tiny shard */}
      <svg className="brand-intro__shard brand-intro__shard--rm" viewBox="0 0 40 64" fill="none">
        <polygon points="18,0 38,26 18,36" fill="#c084fc" fillOpacity="0.55" />
        <polygon points="18,0 4,30 18,36" fill="#7c3aed" fillOpacity="0.55" />
        <polygon points="38,26 18,36 18,64" fill="#6d28d9" fillOpacity="0.5" />
        <path
          d="M18 0 L38 26 L18 64 L4 30 Z"
          stroke="#d8b4fe"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/**
 * Institutional title card. One seal inside a glowing ring, a small label
 * between two hairlines, the two-line name, and one hairline under it, over
 * drifting purple haze and crystal shards. The seal sits in the middle row of
 * a three-row grid, so it stays on the vertical centre of every viewport while
 * the title hangs from the row below.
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
      {/* Violet haze and the light beam that crosses the title card. */}
      <div className="brand-intro__aura" aria-hidden="true" />

      {/* The same shader as the homepage, tuned brighter and slower for the
          title card. It fades out as the seal starts to travel. */}
      <div className="brand-intro__shader" aria-hidden="true">
        <DarkVeil
          color="#7c3aed"
          speed={0.26}
          scale={1.15}
          flow={1.1}
          warp={0.22}
          variation={14}
          brightness={0.6}
          sheen={0.4}
          glow={0.55}
          grain={0.04}
          quality={0.3}
          dpr={1}
          mouseInteraction={false}
          scroll={0}
        />
      </div>
      <div className="brand-intro__veil" aria-hidden="true" />

      {/* <Shards /> */}

      <div className="brand-intro__stage" aria-hidden={travelling ? 'true' : undefined}>
        <div className="brand-intro__seal">
          {showRing ? (
            <motion.span
              className="brand-intro__ring"
              aria-hidden="true"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8, rotate: -16 }}
              animate={
                travelling ? { opacity: 0, scale: 1.14, rotate: 0 } : { opacity: 1, scale: 1, rotate: 0 }
              }
              transition={
                travelling
                  ? { duration: 0.45, ease: EASE }
                  : { duration: 1.3, ease: EASE, delay: reduced ? 0 : 0.1 }
              }
            >
              <span className="brand-intro__ring-halo" />
              <span className="brand-intro__beam" />
              <svg
                className="brand-intro__ring-svg"
                viewBox="0 0 200 200"
                fill="none"
                focusable="false"
              >
                <defs>
                  <linearGradient id="bi-ring-arc" x1="0.15" y1="0.1" x2="0.95" y2="0.95">
                    <stop offset="0" stopColor="#f5f3ff" />
                    <stop offset="0.3" stopColor="#c4b5fd" />
                    <stop offset="0.7" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="bi-ring-soft" x1="0.2" y1="0" x2="0.9" y2="1">
                    <stop offset="0" stopColor="#c4b5fd" stopOpacity="0.85" />
                    <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.25" />
                    <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <circle className="brand-intro__ring-track" cx="100" cy="100" r="95" />
                <g className="brand-intro__ring-orbit">
                  <circle
                    className="brand-intro__ring-glow"
                    cx="100"
                    cy="100"
                    r="95"
                    pathLength="100"
                    strokeDasharray="34 66"
                    stroke="url(#bi-ring-soft)"
                  />
                  <circle
                    className="brand-intro__ring-arc"
                    cx="100"
                    cy="100"
                    r="95"
                    pathLength="100"
                    strokeDasharray="34 66"
                    stroke="url(#bi-ring-arc)"
                  />
                </g>
              </svg>
              <span className="brand-intro__flare brand-intro__flare--a" />
              <span className="brand-intro__flare brand-intro__flare--b" />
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
                initial={{ opacity: 0, scale: 0.78, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.05 }}
              />
            )
          ) : null}
        </div>

        {showTitle ? (
          <motion.div
            className="brand-intro__title"
            initial={{ opacity: 0, y: 0 }}
            animate={leaving ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="brand-intro__kicker-row">
              <motion.span
                className="brand-intro__rule brand-intro__rule--left"
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: reduced ? 0 : 0.4 }}
              />
              <motion.span
                className="brand-intro__kicker"
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: reduced ? 0 : 0.55 }}
              >
                {institutionInfo.creditLabel}
              </motion.span>
              <motion.span
                className="brand-intro__rule brand-intro__rule--right"
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: reduced ? 0 : 0.4 }}
              />
            </div>

            <p className="brand-intro__name">
              {NAME_LINES.map((line, index) => (
                <motion.span
                  key={line}
                  className="brand-intro__name-line"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 22, scale: 1.04 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: reduced ? 0.3 : 1.05,
                    ease: EASE,
                    delay: reduced ? 0 : 0.68 + index * 0.14,
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </p>

            <motion.span
              className="brand-intro__underline"
              aria-hidden="true"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 1.1 }}
            />
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
