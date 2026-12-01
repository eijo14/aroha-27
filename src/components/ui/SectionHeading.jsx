import { Eyebrow } from './Eyebrow.jsx';
import './SectionHeading.css';

export function SectionHeading({ eyebrow, title, aside, id }) {
  return (
    <div className="section-heading">
      <div className="section-heading__main">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 className="section-heading__title" id={id}>
          {title}
        </h2>
      </div>
      {aside ? <div className="section-heading__aside">{aside}</div> : null}
    </div>
  );
}
