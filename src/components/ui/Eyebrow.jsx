import './Eyebrow.css';

export function Eyebrow({ children, tone = 'violet', className = '' }) {
  return (
    <p className={`eyebrow eyebrow--${tone} ${className}`.trim()}>
      <span className="kaleido-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="eyebrow__text">{children}</span>
    </p>
  );
}
