import emblem from '../../images/monochrome_emblem.svg';
import './KaleidoMark.css';

export function KaleidoMark({ size = 520, variant = 'full', className = '' }) {
  const hoverEmblem = (event) => {
    if (event.pointerType === 'touch') return;
    event.currentTarget.dataset.hoverVariant = String(Math.floor(Math.random() * 3));
  };

  const resetEmblem = (event) => {
    delete event.currentTarget.dataset.hoverVariant;
  };

  return (
    <span
      className={`kaleido-emblem kaleido-emblem--${variant} ${className}`.trim()}
      style={{ '--kaleido-emblem-size': `${size}px` }}
      aria-hidden="true"
      onPointerEnter={hoverEmblem}
      onPointerLeave={resetEmblem}
    >
      <img
        className="kaleido-emblem__image"
        src={emblem}
        width={size}
        height={Math.round((size * 955) / 1100)}
        alt=""
        draggable="false"
      />
    </span>
  );
}
