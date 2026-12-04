import { Eyebrow } from './Eyebrow.jsx';
import './PageHeader.css';

export function PageHeader({ eyebrow, title, intro, meta, children, wide = false }) {
  return (
    <header className="page-header">
      <div className={wide ? 'container container--wide' : 'container'}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="page-header__title">{title}</h1>
        <div className="page-header__body">
          {intro ? <p className="page-header__intro">{intro}</p> : null}
          {meta ? <div className="page-header__meta">{meta}</div> : null}
        </div>
        {children}
      </div>
    </header>
  );
}
