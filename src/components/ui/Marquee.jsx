import './Marquee.css';

/**
 * Decorative scrolling word band. The track is duplicated so the loop is
 * seamless, and the whole band is hidden from assistive technology because it
 * only repeats words that appear elsewhere on the page.
 */
export function Marquee({ items, speed = 'normal', className = '' }) {
  const group = (
    <div className="marquee__group">
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <span className="marquee__dot" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee marquee--${speed} ${className}`.trim()} aria-hidden="true">
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
