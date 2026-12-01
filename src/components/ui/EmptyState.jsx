import { Eyebrow } from './Eyebrow.jsx';
import './EmptyState.css';

export function EmptyState({ eyebrow, title, children, action }) {
  return (
    <div className="empty-state">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__text">{children}</p>
      {action ? <div className="empty-state__action">{action}</div> : null}
    </div>
  );
}
