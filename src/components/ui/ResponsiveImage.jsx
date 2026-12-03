import { useEffect, useRef, useState } from 'react';
import './ResponsiveImage.css';

const RATIOS = {
  '4x5': 'media--4x5',
  '16x9': 'media--16x9',
  '3x2': 'media--3x2',
  '1x1': 'media--1x1',
};

export function ResponsiveImage({
  src,
  alt,
  ratio = '4x5',
  sizes = '100vw',
  width,
  height,
  loading = 'lazy',
  fetchPriority,
  tone = 'violet',
  initial,
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef(null);
  const ratioClass = RATIOS[ratio] ?? RATIOS['4x5'];

  // A cached image can finish before React attaches its load handler.
  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
  }, [src]);

  if (!src || failed) {
    const label = initial || (alt ? alt.slice(0, 2) : 'AR');

    return (
      <div
        className={`media ${ratioClass} media--fallback tone-${tone} ${className}`.trim()}
        role="img"
        aria-label={`${alt || 'Image'} (image unavailable)`}
      >
        <span className="media__initial" aria-hidden="true">
          {label.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imageRef}
      className={`media ${ratioClass} media__img${loaded ? ' is-loaded' : ''} ${className}`.trim()}
      src={src}
      alt={alt}
      sizes={sizes}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}
