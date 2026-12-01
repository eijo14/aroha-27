import { useState } from 'react';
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
  const ratioClass = RATIOS[ratio] ?? RATIOS['4x5'];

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
      className={`media ${ratioClass} media__img ${className}`.trim()}
      src={src}
      alt={alt}
      sizes={sizes}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
    />
  );
}
