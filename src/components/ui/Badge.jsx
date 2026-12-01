import './Badge.css';

export function Badge({ children, tone = 'violet', filled = false, className = '' }) {
  return (
    <span
      className={`badge tone-${tone}${filled ? ' badge--filled' : ''} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
