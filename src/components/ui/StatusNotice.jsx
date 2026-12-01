import { Badge } from './Badge.jsx';
import './StatusNotice.css';

export function StatusNotice({ variant = 'historical', children, className = '' }) {
  const isAwaiting = variant === 'awaiting';

  return (
    <div className={`status-notice status-notice--${variant} ${className}`.trim()} role="note">
      <Badge tone={isAwaiting ? 'orchid' : 'violet'}>{isAwaiting ? 'Awaiting confirmation' : 'Previous edition'}</Badge>
      <p className="status-notice__text">{children}</p>
    </div>
  );
}
